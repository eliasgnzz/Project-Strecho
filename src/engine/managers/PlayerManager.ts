import { EventManager } from '../EventBus';
import {
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  PlayerMovementState,
  SystemInitPhase,
  TickContext,
} from '../types';
import { DataManager } from './DataManager';
import { InventoryManager } from './InventoryManager';

export const HOTBAR_WEAPON_ORDER = ['knife', 'pistol', 'shotgun', 'rifle', 'sniper'] as const;

export interface PlayerSessionState {
  playerId: string;
  x: number;
  y: number;
  aimAngle: number;
  health: number;
  maxHealth: number;
  stamina: number;
  maxStamina: number;
  hunger: number;
  thirst: number;
  infectionExposure: number;
  credits: number;
  xp: number;
  level: number;
  equippedWeaponId: string;
  activeHotbarSlot: number | null;
  magazines: Record<string, number>;
  flashlightOn: boolean;
  activeVehicleId: string | null;
  kills: number;
  distanceMeters: number;
  movementState: PlayerMovementState;
  isCrouching: boolean;
  verticalHeight: number;
  verticalVelocity: number;
  currentSectorKey: string;
}

/**
 * PlayerManager (Gestor del Jugador v1.1)
 * -----------------------------------------------------------------------------
 * Owns survival RPG vitals (health, stamina, hunger, thirst, infection),
 * leveling & credits, weapon equipment/magazines, and flashlight state.
 */
export class PlayerManager
  implements ISystem, ISaveable<PlayerSessionState>, IReplicable<PlayerSessionState>
{
  public readonly systemId = 'PlayerManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'WorldManager',
    'DataManager',
    'InventoryManager',
  ];
  public readonly saveKey = 'player';
  public readonly schemaVersion = 2;
  public readonly replicationChannel = 'entity.local_player';

  private state: PlayerSessionState = this.createStarterState();
  private vitalsEmitAccumulator = 0;
  private reloadTimerMs = 0;
  private vaultTimerMs = 0;

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager,
    private readonly inventoryManager: InventoryManager
  ) {}

  public initialize(): void {
    // Prepared for player spawn/possession
  }

  public shutdown(): void {
    this.state = this.createStarterState();
    this.vaultTimerMs = 0;
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    if (this.state.health <= 0) {
      this.setMovementState('DEAD');
      return;
    }

    // Jump / vault vertical kinematics
    if (this.vaultTimerMs > 0) {
      this.vaultTimerMs = Math.max(0, this.vaultTimerMs - context.deltaTime * 1000);
    }

    if (this.state.verticalHeight > 0 || this.state.verticalVelocity > 0) {
      this.state.verticalVelocity -= 15.5 * context.deltaTime;
      this.state.verticalHeight += this.state.verticalVelocity * context.deltaTime;
      if (this.state.verticalHeight <= 0) {
        this.state.verticalHeight = 0;
        this.state.verticalVelocity = 0;
      }
    }

    // Reload timer progression
    if (this.reloadTimerMs > 0) {
      this.reloadTimerMs -= context.deltaTime * 1000;
      if (this.reloadTimerMs <= 0) {
        this.reloadTimerMs = 0;
        this.completeReload();
      }
    }

    // Gradual survival metabolism decay (hunger & thirst)
    this.state.hunger = Math.max(0, this.state.hunger - context.deltaTime * 0.28);
    this.state.thirst = Math.max(0, this.state.thirst - context.deltaTime * 0.38);

    // Starvation / dehydration / high infection damage
    if (this.state.hunger <= 0 || this.state.thirst <= 0) {
      this.applyDamage(context.deltaTime * 1.4, 'Inanición / Deshidratación');
    }
    if (this.state.infectionExposure >= 80) {
      this.applyDamage(context.deltaTime * 1.2, 'Infección severa');
    }

    // Natural stamina recovery when grounded
    if (this.state.verticalHeight === 0 && this.vaultTimerMs === 0) {
      const recoveryRate = this.state.isCrouching ? 13 : 16;
      this.state.stamina = Math.min(
        this.state.maxStamina,
        this.state.stamina + context.deltaTime * recoveryRate
      );
    }

    this.vitalsEmitAccumulator += context.deltaTime;
    if (this.vitalsEmitAccumulator >= 0.4) {
      this.vitalsEmitAccumulator = 0;
      this.eventBus.queue('player:vitals_changed', {
        health: this.state.health,
        stamina: this.state.stamina,
        hunger: this.state.hunger,
        thirst: this.state.thirst,
      });
    }
  }

  public spawnPlayerSession(authority: NetworkAuthorityMode): void {
    this.eventBus.emit('player:spawned', {
      playerId: this.state.playerId,
      authority,
    });
  }

  public getState(): PlayerSessionState {
    return this.state;
  }

  public getStateSnapshot(): Readonly<PlayerSessionState> {
    return structuredClone(this.state);
  }

  public setPosition(x: number, y: number, deltaDist = 0): void {
    this.state.x = x;
    this.state.y = y;
    this.state.distanceMeters += deltaDist / 20;
  }

  public setAimAngle(angle: number): void {
    this.state.aimAngle = angle;
  }

  public setMovementState(next: PlayerMovementState): void {
    if (this.state.movementState === next) return;
    const previous = this.state.movementState;
    this.state.movementState = next;
    this.eventBus.emit('player:state_changed', { previous, current: next });
  }

  public setCrouching(crouch: boolean): boolean {
    if (this.state.activeVehicleId || this.state.health <= 0) return false;
    this.state.isCrouching = crouch;
    return this.state.isCrouching;
  }

  public toggleCrouch(): boolean {
    return this.setCrouching(!this.state.isCrouching);
  }

  public isAirborne(): boolean {
    return this.state.verticalHeight > 0.01 || this.state.verticalVelocity > 0;
  }

  public isVaulting(): boolean {
    return this.vaultTimerMs > 0;
  }

  public triggerJump(): boolean {
    if (this.state.health <= 0 || this.state.activeVehicleId) return false;
    if (this.isAirborne() || this.vaultTimerMs > 0) return false;
    if (!this.consumeStamina(12)) return false;

    this.state.isCrouching = false;
    this.state.verticalVelocity = 5.4;
    this.state.verticalHeight = 0.05;
    this.setMovementState('AIRBORNE_JUMP');
    return true;
  }

  public triggerVault(): boolean {
    if (this.state.health <= 0 || this.state.activeVehicleId) return false;
    if (this.vaultTimerMs > 0) return false;
    if (!this.consumeStamina(16)) return false;

    this.state.isCrouching = false;
    this.vaultTimerMs = 420;
    this.state.verticalVelocity = 4.1;
    this.state.verticalHeight = 0.12;
    this.setMovementState('VAULT_CLIMB');
    return true;
  }

  public setCurrentSectorKey(sectorKey: string): void {
    this.state.currentSectorKey = sectorKey;
  }

  public consumeStamina(amount: number): boolean {
    if (this.state.stamina < amount) return false;
    this.state.stamina = Math.max(0, this.state.stamina - amount);
    return true;
  }

  public heal(amount: number): void {
    this.state.health = Math.min(this.state.maxHealth, this.state.health + amount);
  }

  public applyDamage(amount: number, cause: string, infectionAdd = 0): void {
    if (this.state.health <= 0) return;
    this.state.health = Math.max(0, this.state.health - amount);
    if (infectionAdd > 0) {
      this.state.infectionExposure = Math.min(100, this.state.infectionExposure + infectionAdd);
    }
    if (this.state.health <= 0) {
      this.setMovementState('DEAD');
      this.eventBus.emit('player:died', { cause, daysSurvived: 1 });
    }
  }

  public useInventoryItem(itemId: string): boolean {
    const def = this.dataManager.getItem(itemId);
    if (!def) return false;

    if (def.category === 'weapon' && def.weaponId) {
      this.equipWeapon(def.weaponId);
      return true;
    }

    if (def.category === 'medical' || def.category === 'food') {
      if (!this.inventoryManager.removeItem(itemId, 1)) return false;
      if (def.healAmount) this.heal(def.healAmount);
      if (def.hungerRestore) {
        this.state.hunger = Math.min(100, this.state.hunger + def.hungerRestore);
      }
      if (def.thirstRestore) {
        this.state.thirst = Math.min(100, this.state.thirst + def.thirstRestore);
      }
      if (def.infectionCure) {
        this.state.infectionExposure = Math.max(
          0,
          this.state.infectionExposure - def.infectionCure
        );
      }
      return true;
    }

    return false;
  }

  public equipWeapon(weaponId: string): boolean {
    const weapon = this.dataManager.getWeapon(weaponId);
    if (!weapon) return false;
    if (this.inventoryManager.getItemCount(weapon.itemId) <= 0) return false;
    this.state.equippedWeaponId = weaponId;
    const slotIndex = HOTBAR_WEAPON_ORDER.indexOf(
      weaponId as (typeof HOTBAR_WEAPON_ORDER)[number]
    );
    this.state.activeHotbarSlot = slotIndex >= 0 ? slotIndex + 1 : null;
    this.reloadTimerMs = 0;
    this.eventBus.emit('player:hotbar_changed', {
      slot: this.state.activeHotbarSlot,
      weaponId,
    });
    return true;
  }

  public unequipWeapon(): void {
    this.state.equippedWeaponId = '';
    this.state.activeHotbarSlot = null;
    this.reloadTimerMs = 0;
    this.eventBus.emit('player:hotbar_changed', {
      slot: null,
      weaponId: null,
    });
  }

  public selectHotbarSlot(slot: number): boolean {
    if (slot === 0) {
      this.unequipWeapon();
      return true;
    }
    const weaponId = HOTBAR_WEAPON_ORDER[slot - 1];
    if (!weaponId) return false;
    if (this.state.equippedWeaponId === weaponId) {
      this.unequipWeapon();
      return true;
    }
    return this.equipWeapon(weaponId);
  }

  public isReloading(): boolean {
    return this.reloadTimerMs > 0;
  }

  public startReload(): boolean {
    if (this.reloadTimerMs > 0) return false;
    const weapon = this.dataManager.getWeapon(this.state.equippedWeaponId);
    if (!weapon || !weapon.ammoItemId || weapon.magazineSize <= 0) return false;

    const currentInMag = this.state.magazines[weapon.id] ?? 0;
    if (currentInMag >= weapon.magazineSize) return false;
    if (this.inventoryManager.getItemCount(weapon.ammoItemId) <= 0) return false;

    this.reloadTimerMs = weapon.reloadTimeMs;
    return true;
  }

  private completeReload(): void {
    const weapon = this.dataManager.getWeapon(this.state.equippedWeaponId);
    if (!weapon || !weapon.ammoItemId) return;
    const currentInMag = this.state.magazines[weapon.id] ?? 0;
    const needed = weapon.magazineSize - currentInMag;
    if (needed <= 0) return;

    const available = this.inventoryManager.getItemCount(weapon.ammoItemId);
    const toLoad = Math.min(needed, available);
    if (toLoad > 0 && this.inventoryManager.removeItem(weapon.ammoItemId, toLoad)) {
      this.state.magazines[weapon.id] = currentInMag + toLoad;
    }
  }

  public consumeMagRound(weaponId: string): boolean {
    const current = this.state.magazines[weaponId] ?? 0;
    if (current <= 0) return false;
    this.state.magazines[weaponId] = current - 1;
    return true;
  }

  public toggleFlashlight(): boolean {
    this.state.flashlightOn = !this.state.flashlightOn;
    return this.state.flashlightOn;
  }

  public setActiveVehicle(vehicleId: string | null): void {
    this.state.activeVehicleId = vehicleId;
  }

  public addCredits(delta: number): void {
    this.state.credits = Math.max(0, this.state.credits + delta);
  }

  public spendCredits(amount: number): boolean {
    if (!Number.isFinite(amount) || amount <= 0 || this.state.credits < amount) return false;
    this.state.credits -= amount;
    return true;
  }

  public addXp(amount: number): void {
    this.state.xp += amount;
    while (this.state.xp >= this.state.level * 120) {
      this.state.xp -= this.state.level * 120;
      this.state.level += 1;
      this.state.maxHealth += 10;
      this.state.health = this.state.maxHealth;
    }
  }

  public recordKill(): void {
    this.state.kills += 1;
  }

  public captureSaveState(): PlayerSessionState {
    return structuredClone(this.state);
  }

  public restoreSaveState(saved: unknown): void {
    const starter = this.createStarterState();
    const raw = (saved && typeof saved === 'object' ? saved : {}) as Partial<PlayerSessionState> & {
      transform?: { x?: number; y?: number };
    };

    const num = (val: unknown, fallback: number): number =>
      typeof val === 'number' && Number.isFinite(val) ? val : fallback;

    const hasValidV11Coords =
      typeof raw.x === 'number' &&
      Number.isFinite(raw.x) &&
      typeof raw.y === 'number' &&
      Number.isFinite(raw.y);

    this.state = {
      playerId: typeof raw.playerId === 'string' && raw.playerId ? raw.playerId : starter.playerId,
      x: hasValidV11Coords ? (raw.x as number) : starter.x,
      y: hasValidV11Coords ? (raw.y as number) : starter.y,
      aimAngle: num(raw.aimAngle, starter.aimAngle),
      health: num(raw.health, starter.health),
      maxHealth: num(raw.maxHealth, starter.maxHealth),
      stamina: num(raw.stamina, starter.stamina),
      maxStamina: num(raw.maxStamina, starter.maxStamina),
      hunger: num(raw.hunger, starter.hunger),
      thirst: num(raw.thirst, starter.thirst),
      infectionExposure: num(raw.infectionExposure, starter.infectionExposure),
      credits: num(raw.credits, starter.credits),
      xp: num(raw.xp, starter.xp),
      level: Math.max(1, Math.floor(num(raw.level, starter.level))),
      equippedWeaponId:
        typeof raw.equippedWeaponId === 'string'
          ? raw.equippedWeaponId
          : starter.equippedWeaponId,
      activeHotbarSlot:
        typeof raw.activeHotbarSlot === 'number' || raw.activeHotbarSlot === null
          ? raw.activeHotbarSlot
          : starter.activeHotbarSlot,
      magazines: {
        ...starter.magazines,
        ...(raw.magazines && typeof raw.magazines === 'object' ? raw.magazines : {}),
      },
      flashlightOn:
        typeof raw.flashlightOn === 'boolean' ? raw.flashlightOn : starter.flashlightOn,
      activeVehicleId:
        typeof raw.activeVehicleId === 'string' ? raw.activeVehicleId : null,
      kills: Math.max(0, Math.floor(num(raw.kills, starter.kills))),
      distanceMeters: Math.max(0, num(raw.distanceMeters, starter.distanceMeters)),
      movementState:
        typeof raw.movementState === 'string' ? raw.movementState : starter.movementState,
      isCrouching:
        typeof raw.isCrouching === 'boolean' ? raw.isCrouching : starter.isCrouching,
      verticalHeight: Math.max(0, num(raw.verticalHeight, 0)),
      verticalVelocity: num(raw.verticalVelocity, 0),
      currentSectorKey:
        typeof raw.currentSectorKey === 'string' && raw.currentSectorKey
          ? raw.currentSectorKey
          : starter.currentSectorKey,
    };
    this.reloadTimerMs = 0;
    this.vaultTimerMs = 0;
  }

  public resetToNewSession(): void {
    this.state = this.createStarterState();
    this.reloadTimerMs = 0;
    this.vaultTimerMs = 0;
  }

  public captureReplicationSnapshot(): PlayerSessionState {
    return structuredClone(this.state);
  }

  public applyReplicationSnapshot(snapshot: PlayerSessionState): void {
    this.state = structuredClone(snapshot);
  }

  private createStarterState(): PlayerSessionState {
    return {
      playerId: 'local_operator_01',
      x: 720,
      y: 2380,
      aimAngle: -Math.PI / 4,
      health: 100,
      maxHealth: 100,
      stamina: 100,
      maxStamina: 100,
      hunger: 92,
      thirst: 88,
      infectionExposure: 0,
      credits: 140,
      xp: 0,
      level: 1,
      equippedWeaponId: 'pistol',
      activeHotbarSlot: 2,
      magazines: {
        pistol: 15,
        shotgun: 0,
        rifle: 0,
        sniper: 0,
      },
      flashlightOn: true,
      activeVehicleId: null,
      kills: 0,
      distanceMeters: 0,
      movementState: 'IDLE',
      isCrouching: false,
      verticalHeight: 0,
      verticalVelocity: 0,
      currentSectorKey: 'S_1_5',
    };
  }
}
