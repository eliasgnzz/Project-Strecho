import { ISystem } from './types';

export class ServiceRegistry {
  private services = new Map<string, ISystem>();

  public register<T extends ISystem>(token: string, instance: T): T {
    if (this.services.has(token)) {
      throw new Error(`[ServiceRegistry] Duplicate system registration: "${token}"`);
    }
    this.services.set(token, instance);
    return instance;
  }

  public resolve<T extends ISystem>(token: string): T {
    const instance = this.services.get(token);
    if (!instance) {
      throw new Error(`[ServiceRegistry] System "${token}" is not registered.`);
    }
    return instance as T;
  }

  public has(token: string): boolean {
    return this.services.has(token);
  }

  public getAllSystemsSortedByPhase(): ISystem[] {
    return Array.from(this.services.values()).sort((a, b) => a.phase - b.phase);
  }

  public clear(): void {
    this.services.clear();
  }
}

export const SYSTEM_TOKENS = {
  EVENT: 'EventManager',
  DATA: 'DataManager',
  SETTINGS: 'SettingsManager',
  INPUT: 'InputManager',
  AUDIO: 'AudioManager',
  SAVE: 'SaveManager',
  UI: 'UIManager',
  DAY_NIGHT: 'DayNightManager',
  WEATHER: 'WeatherManager',
  WORLD: 'WorldManager',
  WORLD_STREAMING: 'WorldStreamingManager',
  PLAYER: 'PlayerManager',
  INVENTORY: 'InventoryManager',
  FACTION_ECONOMY: 'FactionEconomyManager',
  COMBAT: 'CombatManager',
  VEHICLE: 'VehicleManager',
  BUILDING: 'BuildingManager',
  QUEST: 'QuestManager',
  AI: 'AIManager',
  CHARACTER_FRAMEWORK: 'CharacterFrameworkManager',
  SURVIVAL: 'SurvivalManager',
  LIVE_OPS: 'LiveOpsManager',
  GAME: 'GameManager',
} as const;
