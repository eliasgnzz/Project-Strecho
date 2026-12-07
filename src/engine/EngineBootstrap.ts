import { EventManager } from './EventBus';
import { ServiceRegistry, SYSTEM_TOKENS } from './ServiceRegistry';
import { AIManager } from './managers/AIManager';
import { AudioManager } from './managers/AudioManager';
import { BuildingManager } from './managers/BuildingManager';
import { CombatManager } from './managers/CombatManager';
import { DataManager } from './managers/DataManager';
import { DayNightManager } from './managers/DayNightManager';
import { FactionEconomyManager } from './managers/FactionEconomyManager';
import { GameManager } from './managers/GameManager';
import { InputManager } from './managers/InputManager';
import { InventoryManager } from './managers/InventoryManager';
import { LiveOpsManager } from './managers/LiveOpsManager';
import { PlayerManager } from './managers/PlayerManager';
import { QuestManager } from './managers/QuestManager';
import { SaveManager } from './managers/SaveManager';
import { SettingsManager } from './managers/SettingsManager';
import { UIManager } from './managers/UIManager';
import { VehicleManager } from './managers/VehicleManager';
import { WeatherManager } from './managers/WeatherManager';
import { WorldManager } from './managers/WorldManager';

export interface EngineContainer {
  readonly registry: ServiceRegistry;
  readonly eventBus: EventManager;
  readonly dataManager: DataManager;
  readonly settingsManager: SettingsManager;
  readonly inputManager: InputManager;
  readonly audioManager: AudioManager;
  readonly saveManager: SaveManager;
  readonly uiManager: UIManager;
  readonly dayNightManager: DayNightManager;
  readonly weatherManager: WeatherManager;
  readonly worldManager: WorldManager;
  readonly inventoryManager: InventoryManager;
  readonly playerManager: PlayerManager;
  readonly factionManager: FactionEconomyManager;
  readonly combatManager: CombatManager;
  readonly vehicleManager: VehicleManager;
  readonly buildingManager: BuildingManager;
  readonly questManager: QuestManager;
  readonly aiManager: AIManager;
  readonly liveOpsManager: LiveOpsManager;
  readonly gameManager: GameManager;
}

let singletonEngine: EngineContainer | null = null;
let initializationPromise: Promise<EngineContainer> | null = null;

/**
 * Composition Root for PROJECT ESTRECHO (v1.1).
 * Instantiates all core & domain subsystems cleanly with topological dependencies.
 */
export function getOrCreateEngine(): Promise<EngineContainer> {
  if (singletonEngine) {
    return Promise.resolve(singletonEngine);
  }
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    const registry = new ServiceRegistry();

    const eventBus = registry.register(SYSTEM_TOKENS.EVENT, new EventManager());
    const dataManager = registry.register(SYSTEM_TOKENS.DATA, new DataManager(eventBus));
    const settingsManager = registry.register(
      SYSTEM_TOKENS.SETTINGS,
      new SettingsManager(eventBus)
    );
    const inputManager = registry.register(
      SYSTEM_TOKENS.INPUT,
      new InputManager(eventBus, settingsManager)
    );
    const audioManager = registry.register(
      SYSTEM_TOKENS.AUDIO,
      new AudioManager(eventBus, settingsManager)
    );
    const saveManager = registry.register(SYSTEM_TOKENS.SAVE, new SaveManager(eventBus));
    const uiManager = registry.register(
      SYSTEM_TOKENS.UI,
      new UIManager(eventBus, dataManager)
    );

    const dayNightManager = registry.register(
      SYSTEM_TOKENS.DAY_NIGHT,
      new DayNightManager(eventBus)
    );
    const weatherManager = registry.register(
      SYSTEM_TOKENS.WEATHER,
      new WeatherManager(eventBus)
    );
    const worldManager = registry.register(
      SYSTEM_TOKENS.WORLD,
      new WorldManager(eventBus)
    );

    const inventoryManager = registry.register(
      SYSTEM_TOKENS.INVENTORY,
      new InventoryManager(eventBus, dataManager)
    );
    const playerManager = registry.register(
      SYSTEM_TOKENS.PLAYER,
      new PlayerManager(eventBus, dataManager, inventoryManager)
    );
    const factionManager = registry.register(
      SYSTEM_TOKENS.FACTION_ECONOMY,
      new FactionEconomyManager(eventBus, dataManager, inventoryManager, playerManager)
    );
    const combatManager = registry.register(
      SYSTEM_TOKENS.COMBAT,
      new CombatManager(eventBus, dataManager, playerManager, worldManager, audioManager)
    );
    const vehicleManager = registry.register(
      SYSTEM_TOKENS.VEHICLE,
      new VehicleManager(eventBus, playerManager, worldManager, inventoryManager, audioManager)
    );
    const buildingManager = registry.register(
      SYSTEM_TOKENS.BUILDING,
      new BuildingManager(
        eventBus,
        dataManager,
        inventoryManager,
        playerManager,
        worldManager,
        audioManager
      )
    );
    const questManager = registry.register(
      SYSTEM_TOKENS.QUEST,
      new QuestManager(eventBus, playerManager, factionManager, audioManager)
    );
    const aiManager = registry.register(
      SYSTEM_TOKENS.AI,
      new AIManager(
        eventBus,
        worldManager,
        playerManager,
        combatManager,
        buildingManager,
        vehicleManager,
        inventoryManager,
        audioManager
      )
    );
    const liveOpsManager = registry.register(
      SYSTEM_TOKENS.LIVE_OPS,
      new LiveOpsManager(
        eventBus,
        weatherManager,
        playerManager,
        inventoryManager,
        audioManager
      )
    );
    const gameManager = registry.register(
      SYSTEM_TOKENS.GAME,
      new GameManager(registry, eventBus)
    );

    saveManager.registerParticipant(dayNightManager);
    saveManager.registerParticipant(weatherManager);
    saveManager.registerParticipant(worldManager);
    saveManager.registerParticipant(inventoryManager);
    saveManager.registerParticipant(playerManager);
    saveManager.registerParticipant(factionManager);
    saveManager.registerParticipant(vehicleManager);
    saveManager.registerParticipant(buildingManager);
    saveManager.registerParticipant(questManager);
    saveManager.registerParticipant(liveOpsManager);

    await gameManager.initialize();

    singletonEngine = {
      registry,
      eventBus,
      dataManager,
      settingsManager,
      inputManager,
      audioManager,
      saveManager,
      uiManager,
      dayNightManager,
      weatherManager,
      worldManager,
      inventoryManager,
      playerManager,
      factionManager,
      combatManager,
      vehicleManager,
      buildingManager,
      questManager,
      aiManager,
      liveOpsManager,
      gameManager,
    };

    return singletonEngine;
  })();

  return initializationPromise;
}
