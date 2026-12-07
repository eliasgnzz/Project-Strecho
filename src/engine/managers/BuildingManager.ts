import { EventManager } from '../EventBus';
import { ISaveable, ISystem, SystemInitPhase, TickContext } from '../types';
import { AudioManager } from './AudioManager';
import { DataManager } from './DataManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { WorldManager } from './WorldManager';

export interface PlacedStructure {
  id: string;
  blueprintId: string;
  kind: 'campfire' | 'barricade' | 'wall' | 'turret' | 'storage' | 'beacon';
  x: number;
  y: number;
  radius: number;
  health: number;
  maxHealth: number;
  blocksMovement: boolean;
  turretCooldown: number;
}

export interface BuildingSaveState {
  structures: PlacedStructure[];
}

/**
 * BuildingManager (Gestor de Construcción v1.1)
 * -----------------------------------------------------------------------------
 * Handles tactical base-building blueprints (`campfire`, `barricade`, `wall`,
 * `beacon`, `turret`), resource cost deduction, placement validation, and
 * campfire aura healing.
 */
export class BuildingManager implements ISystem, ISaveable<BuildingSaveState> {
  public readonly systemId = 'BuildingManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'DataManager',
    'InventoryManager',
    'PlayerManager',
    'WorldManager',
    'AudioManager',
  ];
  public readonly saveKey = 'buildings';
  public readonly schemaVersion = 1;

  private structures: PlacedStructure[] = [];
  private activeBlueprintId: string | null = null;

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager,
    private readonly inventoryManager: InventoryManager,
    private readonly playerManager: PlayerManager,
    private readonly worldManager: WorldManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    if (this.structures.length === 0) {
      this.seedInitialOutpostStructures();
    }
  }

  public shutdown(): void {
    this.structures = [];
    this.activeBlueprintId = null;
  }

  private seedInitialOutpostStructures(): void {
    this.structures = [
      {
        id: 'struct_base_campfire',
        blueprintId: 'bp_campfire',
        kind: 'campfire',
        x: 735,
        y: 2335,
        radius: 22,
        health: 100,
        maxHealth: 100,
        blocksMovement: false,
        turretCooldown: 0,
      },
      {
        id: 'struct_base_beacon',
        blueprintId: 'bp_beacon',
        kind: 'beacon',
        x: 760,
        y: 2280,
        radius: 18,
        health: 180,
        maxHealth: 180,
        blocksMovement: true,
        turretCooldown: 0,
      },
    ];
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    const dt = context.deltaTime;
    const player = this.playerManager.getState();

    for (const s of this.structures) {
      if (s.turretCooldown > 0) {
        s.turretCooldown = Math.max(0, s.turretCooldown - dt);
      }
      // Campfire gentle warmth/health regeneration when standing near
      if (s.kind === 'campfire' && Math.hypot(player.x - s.x, player.y - s.y) < 110) {
        this.playerManager.heal(dt * 1.8);
      }
    }
  }

  public getActiveBlueprintId(): string | null {
    return this.activeBlueprintId;
  }

  public setActiveBlueprintId(blueprintId: string | null): void {
    this.activeBlueprintId = blueprintId;
  }

  public isNearCampfire(x: number, y: number): boolean {
    return this.structures.some(
      (s) => s.kind === 'campfire' && Math.hypot(x - s.x, y - s.y) <= 130
    );
  }

  public canAffordBlueprint(blueprintId: string): boolean {
    const bp = this.dataManager.getBlueprint(blueprintId);
    if (!bp) return false;
    return bp.cost.every((c) => this.inventoryManager.getItemCount(c.itemId) >= c.quantity);
  }

  public canPlaceAt(blueprintId: string, x: number, y: number): boolean {
    const bp = this.dataManager.getBlueprint(blueprintId);
    if (!bp) return false;
    if (!this.canAffordBlueprint(blueprintId)) return false;
    if (this.worldManager.isWaterAt(x, y)) return false;

    const player = this.playerManager.getState();
    if (Math.hypot(x - player.x, y - player.y) > 220) return false;
    if (Math.hypot(x - player.x, y - player.y) < 34 && bp.blocksMovement) return false;

    for (const s of this.structures) {
      if (Math.hypot(x - s.x, y - s.y) < bp.radius + s.radius) return false;
    }
    return true;
  }

  public placeStructure(blueprintId: string, x: number, y: number): PlacedStructure | null {
    const bp = this.dataManager.getBlueprint(blueprintId);
    if (!bp || !this.canPlaceAt(blueprintId, x, y)) {
      this.audioManager.playUICue('error');
      return null;
    }

    for (const cost of bp.cost) {
      this.inventoryManager.removeItem(cost.itemId, cost.quantity);
    }

    const structure: PlacedStructure = {
      id: `struct_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      blueprintId: bp.id,
      kind: bp.kind,
      x,
      y,
      radius: bp.radius,
      health: bp.maxHealth,
      maxHealth: bp.maxHealth,
      blocksMovement: bp.blocksMovement,
      turretCooldown: 0,
    };

    this.structures.push(structure);
    this.audioManager.playGameplaySfx('build');
    this.eventBus.emit('building:placed', {
      structureId: structure.id,
      blueprintId: bp.id,
      x,
      y,
    });
    return structure;
  }

  public getStructures(): ReadonlyArray<PlacedStructure> {
    return this.structures;
  }

  public captureSaveState(): BuildingSaveState {
    return { structures: structuredClone(this.structures) };
  }

  public restoreSaveState(state: BuildingSaveState): void {
    this.structures = Array.isArray(state?.structures)
      ? structuredClone(state.structures)
      : [];
    if (this.structures.length === 0) {
      this.seedInitialOutpostStructures();
    }
  }

  public resetToNewSession(): void {
    this.activeBlueprintId = null;
    this.seedInitialOutpostStructures();
  }
}
