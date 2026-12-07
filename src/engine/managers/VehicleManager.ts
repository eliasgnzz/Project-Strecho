import { EventManager } from '../EventBus';
import { ISaveable, ISystem, LanguageCode, SystemInitPhase, TickContext } from '../types';
import { AudioManager } from './AudioManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { WorldManager } from './WorldManager';

export interface VehicleInstance {
  id: string;
  name: Record<LanguageCode, string>;
  kind: 'jeep' | 'truck';
  x: number;
  y: number;
  angle: number;
  speed: number;
  maxSpeed: number;
  fuel: number;
  maxFuel: number;
  health: number;
  maxHealth: number;
  headlightsOn: boolean;
}

export interface VehicleSaveState {
  vehicles: VehicleInstance[];
}

/**
 * VehicleManager (Gestor de Vehículos v1.1)
 * -----------------------------------------------------------------------------
 * Simulates drivable open-world vehicles with fuel consumption, steering
 * physics, headlights, refueling via jerrycans, and ramming speed metrics.
 */
export class VehicleManager implements ISystem, ISaveable<VehicleSaveState> {
  public readonly systemId = 'VehicleManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'PlayerManager',
    'WorldManager',
    'InventoryManager',
    'AudioManager',
  ];
  public readonly saveKey = 'vehicles';
  public readonly schemaVersion = 1;

  private vehicles: VehicleInstance[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly playerManager: PlayerManager,
    private readonly worldManager: WorldManager,
    private readonly inventoryManager: InventoryManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    if (this.vehicles.length === 0) {
      this.spawnStarterVehicles();
    }
  }

  public shutdown(): void {
    this.vehicles = [];
  }

  private spawnStarterVehicles(): void {
    this.vehicles = [
      {
        id: 'veh_jeep_sur',
        name: { es: 'Todoterreno 4x4 "Bruma"', en: '4x4 Off-Roader "Mist"' },
        kind: 'jeep',
        x: 840,
        y: 2470,
        angle: -Math.PI / 2,
        speed: 0,
        maxSpeed: 340,
        fuel: 72,
        maxFuel: 100,
        health: 260,
        maxHealth: 260,
        headlightsOn: true,
      },
      {
        id: 'veh_truck_puente',
        name: { es: 'Camioneta de Suministros', en: 'Supply Pickup' },
        kind: 'truck',
        x: 1740,
        y: 1360,
        angle: 0.2,
        speed: 0,
        maxSpeed: 280,
        fuel: 55,
        maxFuel: 120,
        health: 360,
        maxHealth: 360,
        headlightsOn: false,
      },
    ];
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    const dt = context.deltaTime;
    const player = this.playerManager.getState();

    for (const v of this.vehicles) {
      if (player.activeVehicleId !== v.id) {
        // Natural coasting friction when unoccupied
        v.speed *= Math.max(0, 1 - dt * 4);
        if (Math.abs(v.speed) < 2) v.speed = 0;
      }

      if (Math.abs(v.speed) > 0.5) {
        const nextX = v.x + Math.cos(v.angle) * v.speed * dt;
        const nextY = v.y + Math.sin(v.angle) * v.speed * dt;

        const clampedX = Math.max(460, Math.min(this.worldManager.worldWidth - 60, nextX));
        const clampedY = Math.max(60, Math.min(this.worldManager.worldHeight - 60, nextY));

        let blocked = this.worldManager.isWaterAt(clampedX, clampedY);
        if (!blocked) {
          for (const obs of this.worldManager.getObstacles()) {
            if (
              clampedX + 20 > obs.x &&
              clampedX - 20 < obs.x + obs.w &&
              clampedY + 20 > obs.y &&
              clampedY - 20 < obs.y + obs.h
            ) {
              blocked = true;
              break;
            }
          }
        }

        if (blocked) {
          v.speed = -v.speed * 0.25;
        } else {
          const dist = Math.hypot(clampedX - v.x, clampedY - v.y);
          v.x = clampedX;
          v.y = clampedY;
          if (player.activeVehicleId === v.id) {
            this.playerManager.setPosition(v.x, v.y, dist);
          }
        }
      } else if (player.activeVehicleId === v.id) {
        this.playerManager.setPosition(v.x, v.y, 0);
      }
    }
  }

  public driveActiveVehicle(
    throttle: number,
    steer: number,
    dt: number
  ): void {
    const activeId = this.playerManager.getState().activeVehicleId;
    if (!activeId) return;
    const v = this.vehicles.find((veh) => veh.id === activeId);
    if (!v || v.health <= 0) return;

    if (v.fuel <= 0 && throttle !== 0) {
      v.speed *= Math.max(0, 1 - dt * 3);
      return;
    }

    if (throttle > 0) {
      v.speed = Math.min(v.maxSpeed, v.speed + 240 * dt);
      v.fuel = Math.max(0, v.fuel - dt * 1.4);
    } else if (throttle < 0) {
      v.speed = Math.max(-v.maxSpeed * 0.45, v.speed - 210 * dt);
      v.fuel = Math.max(0, v.fuel - dt * 1.0);
    } else {
      v.speed *= Math.max(0, 1 - dt * 2.5);
    }

    if (Math.abs(v.speed) > 12) {
      const steerDir = v.speed >= 0 ? 1 : -1;
      v.angle += steer * steerDir * 2.4 * dt;
    }
  }

  public toggleEnterExitNearest(maxRange = 70): boolean {
    const player = this.playerManager.getState();
    if (player.activeVehicleId) {
      const v = this.vehicles.find((veh) => veh.id === player.activeVehicleId);
      if (v) {
        this.playerManager.setPosition(v.x + Math.cos(v.angle + Math.PI / 2) * 38, v.y + Math.sin(v.angle + Math.PI / 2) * 38, 0);
      }
      this.playerManager.setActiveVehicle(null);
      this.audioManager.playUICue('back');
      this.eventBus.emit('vehicle:state_changed', { vehicleId: null, occupied: false });
      return true;
    }

    const nearest = this.findNearestVehicle(player.x, player.y, maxRange);
    if (!nearest) return false;
    this.playerManager.setActiveVehicle(nearest.id);
    this.playerManager.setPosition(nearest.x, nearest.y, 0);
    this.audioManager.playUICue('confirm');
    this.eventBus.emit('vehicle:state_changed', { vehicleId: nearest.id, occupied: true });
    return true;
  }

  public refuelNearestVehicle(maxRange = 80): boolean {
    const player = this.playerManager.getState();
    const target =
      (player.activeVehicleId
        ? this.vehicles.find((v) => v.id === player.activeVehicleId)
        : this.findNearestVehicle(player.x, player.y, maxRange)) ?? null;
    if (!target || target.fuel >= target.maxFuel) return false;
    if (!this.inventoryManager.removeItem('res_fuel', 1)) return false;

    target.fuel = Math.min(target.maxFuel, target.fuel + 50);
    this.audioManager.playGameplaySfx('loot');
    return true;
  }

  public findNearestVehicle(x: number, y: number, maxRange: number): VehicleInstance | null {
    let best: VehicleInstance | null = null;
    let bestDist = maxRange;
    for (const v of this.vehicles) {
      const d = Math.hypot(v.x - x, v.y - y);
      if (d <= bestDist) {
        bestDist = d;
        best = v;
      }
    }
    return best;
  }

  public getVehicles(): ReadonlyArray<VehicleInstance> {
    return this.vehicles;
  }

  public getActiveVehicle(): VehicleInstance | null {
    const id = this.playerManager.getState().activeVehicleId;
    return id ? this.vehicles.find((v) => v.id === id) ?? null : null;
  }

  public captureSaveState(): VehicleSaveState {
    return { vehicles: structuredClone(this.vehicles) };
  }

  public restoreSaveState(state: VehicleSaveState): void {
    const valid = Array.isArray(state?.vehicles)
      ? state.vehicles.filter(
          (v) =>
            v &&
            typeof v.id === 'string' &&
            Number.isFinite(v.x) &&
            Number.isFinite(v.y) &&
            Number.isFinite(v.fuel) &&
            Number.isFinite(v.health)
        )
      : [];
    this.vehicles = valid.length > 0 ? structuredClone(valid) : [];
    if (this.vehicles.length === 0) {
      this.spawnStarterVehicles();
    }
  }

  public resetToNewSession(): void {
    this.spawnStarterVehicles();
  }
}
