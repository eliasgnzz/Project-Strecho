import { EventManager } from '../EventBus';
import { worldMetersToQuadrant } from '../kernel/SceneStreamContract';
import { ServiceRegistry, SYSTEM_TOKENS } from '../ServiceRegistry';
import {
  Disposable,
  EngineLifecycleState,
  ISystem,
  NetworkAuthorityMode,
  SystemInitPhase,
  TickContext,
} from '../types';
import { AIManager } from './AIManager';
import { AudioManager } from './AudioManager';
import { BuildingManager } from './BuildingManager';
import { DayNightManager } from './DayNightManager';
import { InputManager } from './InputManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { SaveManager } from './SaveManager';
import { SettingsManager } from './SettingsManager';
import { UIManager } from './UIManager';
import { VehicleManager } from './VehicleManager';
import { WeatherManager } from './WeatherManager';
import { WorldManager } from './WorldManager';
import { WorldStreamingManager } from './WorldStreamingManager';
import { CharacterFrameworkManager } from './CharacterFrameworkManager';
import { SurvivalManager } from './SurvivalManager';

export interface NewSessionConfig {
  slotName: string;
  worldSeed: string;
  authorityMode: NetworkAuthorityMode;
}

export interface NearbyPromptInfo {
  kind: 'npc' | 'crate' | 'vehicle';
  targetId: string;
  label: string;
}

/**
 * GameManager (Gestor Principal del Juego v1.1)
 * -----------------------------------------------------------------------------
 * Master orchestrator driving the 60fps simulation tick, player WASD locomotion,
 * contextual interaction (`E`), weapon/panel shortcuts, and lifecycle transitions.
 */
export class GameManager implements ISystem {
  public readonly systemId = 'GameManager';
  public readonly phase = SystemInitPhase.FOUNDATION;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];

  private lifecycleState: EngineLifecycleState = EngineLifecycleState.BOOTING;
  private rafId: number | null = null;
  private lastFrameTimeMs = 0;
  private tickCount = 0;
  private playTimeSeconds = 0;
  private stateSubscribers = new Set<() => void>();
  private eventSubs: Disposable[] = [];
  private currentSessionName = 'Nueva Expedición';

  constructor(
    private readonly registry: ServiceRegistry,
    private readonly eventBus: EventManager
  ) {}

  public async initialize(): Promise<void> {
    const systems = this.registry
      .getAllSystemsSortedByPhase()
      .filter((sys) => sys.systemId !== this.systemId);

    for (const system of systems) {
      await system.initialize();
      this.eventBus.emit('engine:system_initialized', {
        systemId: system.systemId,
        phase: system.phase,
      });
    }

    const saveManager = this.registry.resolve<SaveManager>(SYSTEM_TOKENS.SAVE);
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const dayNightManager = this.registry.resolve<DayNightManager>(SYSTEM_TOKENS.DAY_NIGHT);
    const weatherManager = this.registry.resolve<WeatherManager>(SYSTEM_TOKENS.WEATHER);

    saveManager.setSessionSummaryProvider({
      getPlayTimeSeconds: () => this.playTimeSeconds,
      getWorldSeed: () => worldManager.getWorldSeed(),
      getAuthorityMode: () => worldManager.getAuthorityMode(),
      getDayCount: () => dayNightManager.getDayCount(),
      getTimeOfDayHours: () => dayNightManager.getTimeOfDayHours(),
      getWeatherCondition: () => weatherManager.getCurrentCondition(),
    });

    this.bindInputActions();
    this.eventSubs.push(
      this.eventBus.subscribe('player:died', () => {
        const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
        inputManager.setContext('MENU');
        this.setLifecycleState(EngineLifecycleState.GAME_OVER);
      })
    );

    this.setLifecycleState(EngineLifecycleState.MAIN_MENU);
    this.startLoop();
  }

  public async shutdown(): Promise<void> {
    this.stopLoop();
    this.eventSubs.forEach((s) => s.dispose());
    this.eventSubs = [];

    const systems = this.registry
      .getAllSystemsSortedByPhase()
      .filter((sys) => sys.systemId !== this.systemId)
      .reverse();

    for (const system of systems) {
      await system.shutdown();
    }
  }

  public getLifecycleState(): EngineLifecycleState {
    return this.lifecycleState;
  }

  public getPlayTimeSeconds(): number {
    return this.playTimeSeconds;
  }

  public getCurrentSessionName(): string {
    return this.currentSessionName;
  }

  public startNewGame(config: NewSessionConfig): void {
    const saveManager = this.registry.resolve<SaveManager>(SYSTEM_TOKENS.SAVE);
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const playerManager = this.registry.resolve<PlayerManager>(SYSTEM_TOKENS.PLAYER);
    const aiManager = this.registry.resolve<AIManager>(SYSTEM_TOKENS.AI);
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);

    this.setLifecycleState(EngineLifecycleState.LOADING);
    this.playTimeSeconds = 0;
    this.currentSessionName = config.slotName.trim() || 'Expedición 01';

    saveManager.resetAllParticipantsForNewGame(config.worldSeed);
    worldManager.initializeWorldInstance(config.worldSeed, config.authorityMode);
    aiManager.spawnWorldPopulation();
    playerManager.spawnPlayerSession(config.authorityMode);
    const streamingManager = this.registry.resolve<WorldStreamingManager>(
      SYSTEM_TOKENS.WORLD_STREAMING
    );
    streamingManager.buildQuadrantRegistry();
    const spawnedPlayer = playerManager.getState();
    streamingManager.recomputeStreamingImmediate(spawnedPlayer.x, spawnedPlayer.y, 'ring');
    this.registry
      .resolve<CharacterFrameworkManager>(SYSTEM_TOKENS.CHARACTER_FRAMEWORK)
      .rebuildUniverseEntities();
    this.registry.resolve<SurvivalManager>(SYSTEM_TOKENS.SURVIVAL).syncEntityRegistry();
    saveManager.saveToSlot(null, this.currentSessionName);

    uiManager.closePanel();
    inputManager.setContext('GAMEPLAY');
    audioManager.playUICue('confirm');
    this.setLifecycleState(EngineLifecycleState.IN_GAME);
  }

  public continueMostRecentGame(): boolean {
    const saveManager = this.registry.resolve<SaveManager>(SYSTEM_TOKENS.SAVE);
    const latest = saveManager.getMostRecentSlot();
    if (!latest) return false;
    return this.loadGameSlot(latest.slotId);
  }

  public loadGameSlot(slotId: string): boolean {
    const saveManager = this.registry.resolve<SaveManager>(SYSTEM_TOKENS.SAVE);
    const aiManager = this.registry.resolve<AIManager>(SYSTEM_TOKENS.AI);
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);

    this.setLifecycleState(EngineLifecycleState.LOADING);
    const loaded = saveManager.loadFromSlot(slotId);
    if (!loaded) {
      this.setLifecycleState(EngineLifecycleState.MAIN_MENU);
      audioManager.playUICue('error');
      return false;
    }

    aiManager.spawnWorldPopulation();
    this.registry
      .resolve<CharacterFrameworkManager>(SYSTEM_TOKENS.CHARACTER_FRAMEWORK)
      .rebuildUniverseEntities();
    this.registry.resolve<SurvivalManager>(SYSTEM_TOKENS.SURVIVAL).syncEntityRegistry();
    this.playTimeSeconds = loaded.metadata.playTimeSeconds;
    this.currentSessionName = loaded.metadata.slotName;
    uiManager.closePanel();
    inputManager.setContext('GAMEPLAY');
    audioManager.playUICue('confirm');
    this.setLifecycleState(EngineLifecycleState.IN_GAME);
    return true;
  }

  public saveCurrentSession(targetSlotId?: string | null, customName?: string): void {
    const saveManager = this.registry.resolve<SaveManager>(SYSTEM_TOKENS.SAVE);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);
    const slotId = targetSlotId === undefined ? saveManager.getActiveSlotId() : targetSlotId;
    saveManager.saveToSlot(slotId, customName ?? this.currentSessionName);
    audioManager.playUICue('save');
  }

  public togglePause(): void {
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);

    if (this.lifecycleState === EngineLifecycleState.IN_GAME) {
      this.setLifecycleState(EngineLifecycleState.PAUSED);
      inputManager.setContext('MENU');
      audioManager.playUICue('back');
    } else if (this.lifecycleState === EngineLifecycleState.PAUSED) {
      this.setLifecycleState(EngineLifecycleState.IN_GAME);
      inputManager.setContext(uiManager.getActivePanel() ? 'UI_PANEL' : 'GAMEPLAY');
      audioManager.playUICue('confirm');
    }
  }

  public returnToMainMenu(): void {
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);

    uiManager.closePanel();
    inputManager.setContext('MENU');
    audioManager.playUICue('back');
    this.setLifecycleState(EngineLifecycleState.MAIN_MENU);
  }

  public exitApplication(): void {
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);

    uiManager.closePanel();
    inputManager.setContext('MENU');
    audioManager.playUICue('back');
    this.setLifecycleState(EngineLifecycleState.EXIT_STANDBY);
  }

  public rebootToMainMenu(): void {
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);
    audioManager.playUICue('confirm');
    this.setLifecycleState(EngineLifecycleState.MAIN_MENU);
  }

  public getNearestInteractionPrompt(): NearbyPromptInfo | null {
    const player = this.registry.resolve<PlayerManager>(SYSTEM_TOKENS.PLAYER).getState();
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const vehicleManager = this.registry.resolve<VehicleManager>(SYSTEM_TOKENS.VEHICLE);
    const lang = this.registry.resolve<SettingsManager>(SYSTEM_TOKENS.SETTINGS).getSettingsSnapshot().language;

    if (player.activeVehicleId) {
      return {
        kind: 'vehicle',
        targetId: player.activeVehicleId,
        label: lang === 'es' ? 'Salir del vehículo' : 'Exit vehicle',
      };
    }

    for (const npc of worldManager.getNpcs()) {
      if (Math.hypot(npc.x - player.x, npc.y - player.y) <= 68) {
        return {
          kind: 'npc',
          targetId: npc.id,
          label: lang === 'es' ? `Hablar con ${npc.name}` : `Talk to ${npc.name}`,
        };
      }
    }

    for (const crate of worldManager.getCrates()) {
      if (!crate.looted && Math.hypot(crate.x - player.x, crate.y - player.y) <= 56) {
        return {
          kind: 'crate',
          targetId: crate.id,
          label: lang === 'es' ? 'Saquear suministro' : 'Loot supply crate',
        };
      }
    }

    const veh = vehicleManager.findNearestVehicle(player.x, player.y, 70);
    if (veh) {
      return {
        kind: 'vehicle',
        targetId: veh.id,
        label: lang === 'es' ? `Conducir ${veh.name.es}` : `Drive ${veh.name.en}`,
      };
    }

    return null;
  }

  public triggerContextInteraction(): void {
    const prompt = this.getNearestInteractionPrompt();
    if (!prompt) return;

    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const inventoryManager = this.registry.resolve<InventoryManager>(SYSTEM_TOKENS.INVENTORY);
    const vehicleManager = this.registry.resolve<VehicleManager>(SYSTEM_TOKENS.VEHICLE);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);

    if (prompt.kind === 'npc') {
      audioManager.playUICue('confirm');
      uiManager.openNpcDialogue(prompt.targetId);
      inputManager.setContext('UI_PANEL');
    } else if (prompt.kind === 'crate') {
      const looted = worldManager.lootCrate(prompt.targetId);
      if (looted) {
        for (const item of looted) {
          inventoryManager.addItem(item.itemId, item.quantity);
        }
        audioManager.playGameplaySfx('loot');
      }
    } else if (prompt.kind === 'vehicle') {
      vehicleManager.toggleEnterExitNearest(70);
    }
  }

  public subscribeState(listener: () => void): Disposable {
    this.stateSubscribers.add(listener);
    return {
      dispose: () => {
        this.stateSubscribers.delete(listener);
      },
    };
  }

  private setLifecycleState(next: EngineLifecycleState): void {
    if (this.lifecycleState === next) return;
    const previous = this.lifecycleState;
    this.lifecycleState = next;
    this.eventBus.emit('engine:lifecycle_changed', { previous, current: next });
    for (const listener of this.stateSubscribers) {
      listener();
    }
  }

  private bindInputActions(): void {
    const uiManager = this.registry.resolve<UIManager>(SYSTEM_TOKENS.UI);
    const audioManager = this.registry.resolve<AudioManager>(SYSTEM_TOKENS.AUDIO);
    const playerManager = this.registry.resolve<PlayerManager>(SYSTEM_TOKENS.PLAYER);
    const buildingManager = this.registry.resolve<BuildingManager>(SYSTEM_TOKENS.BUILDING);
    const inputManager = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);

    this.eventSubs.push(
      this.eventBus.subscribe('ui:panel_toggled', ({ panelId }) => {
        if (this.lifecycleState === EngineLifecycleState.IN_GAME) {
          inputManager.setContext(panelId ? 'UI_PANEL' : 'GAMEPLAY');
        }
      }),
      this.eventBus.subscribe('input:action_triggered', ({ action }) => {
        if (
          this.lifecycleState !== EngineLifecycleState.IN_GAME &&
          this.lifecycleState !== EngineLifecycleState.PAUSED
        ) {
          return;
        }

        if (action === 'PAUSE_MENU') {
          if (buildingManager.getActiveBlueprintId() && this.lifecycleState === EngineLifecycleState.IN_GAME) {
            buildingManager.setActiveBlueprintId(null);
            audioManager.playUICue('back');
            return;
          }
          if (uiManager.getActivePanel() !== null && this.lifecycleState === EngineLifecycleState.IN_GAME) {
            uiManager.closePanel();
            audioManager.playUICue('back');
          } else {
            this.togglePause();
          }
          return;
        }

        if (this.lifecycleState !== EngineLifecycleState.IN_GAME) return;

        switch (action) {
          case 'TOGGLE_INVENTORY':
            uiManager.togglePanel('inventory');
            audioManager.playUICue('confirm');
            break;
          case 'TOGGLE_QUESTS':
            uiManager.togglePanel('quests');
            audioManager.playUICue('confirm');
            break;
          case 'TOGGLE_MAP':
            uiManager.togglePanel('map');
            audioManager.playUICue('confirm');
            break;
          case 'TOGGLE_PLAYER_STATUS':
            uiManager.togglePanel('player_status');
            audioManager.playUICue('confirm');
            break;
          case 'TOGGLE_BUILDING':
            uiManager.togglePanel('building');
            audioManager.playUICue('confirm');
            break;
          case 'INTERACT':
            if (uiManager.getActivePanel() === null) {
              this.triggerContextInteraction();
            }
            break;
          case 'RELOAD':
            if (playerManager.startReload()) {
              audioManager.playGameplaySfx('reload');
            }
            break;
          case 'FLASHLIGHT':
            playerManager.toggleFlashlight();
            audioManager.playUICue('hover');
            break;
          case 'CROUCH':
            if (uiManager.getActivePanel() === null) {
              playerManager.toggleCrouch();
              audioManager.playUICue('hover');
            }
            break;
          case 'JUMP':
            if (uiManager.getActivePanel() === null) {
              if (this.hasVaultableObstacleAhead()) {
                if (playerManager.triggerVault()) {
                  audioManager.playUICue('confirm');
                }
              } else if (playerManager.triggerJump()) {
                audioManager.playUICue('hover');
              }
            }
            break;
          case 'QUICK_SAVE':
            this.saveCurrentSession();
            break;
          default:
            break;
        }
      })
    );
  }

  private hasVaultableObstacleAhead(): boolean {
    const player = this.registry.resolve<PlayerManager>(SYSTEM_TOKENS.PLAYER).getState();
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const probeX = player.x + Math.cos(player.aimAngle) * 26;
    const probeY = player.y + Math.sin(player.aimAngle) * 26;

    for (const obs of worldManager.getObstacles()) {
      if (obs.kind !== 'wall' && obs.kind !== 'rock') continue;
      if (
        probeX + 12 > obs.x &&
        probeX - 12 < obs.x + obs.w &&
        probeY + 12 > obs.y &&
        probeY - 12 < obs.y + obs.h
      ) {
        return true;
      }
    }
    return false;
  }

  private stepPlayerAndVehicleLocomotion(dt: number): void {
    const input = this.registry.resolve<InputManager>(SYSTEM_TOKENS.INPUT);
    if (input.getContext() !== 'GAMEPLAY') return;

    const playerManager = this.registry.resolve<PlayerManager>(SYSTEM_TOKENS.PLAYER);
    const vehicleManager = this.registry.resolve<VehicleManager>(SYSTEM_TOKENS.VEHICLE);
    const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
    const buildingManager = this.registry.resolve<BuildingManager>(SYSTEM_TOKENS.BUILDING);
    const settingsManager = this.registry.resolve<SettingsManager>(SYSTEM_TOKENS.SETTINGS);
    const player = playerManager.getState();

    if (player.health <= 0) {
      playerManager.setMovementState('DEAD');
      return;
    }

    const up = input.isActionHeld('MOVE_FORWARD') ? 1 : 0;
    const down = input.isActionHeld('MOVE_BACKWARD') ? 1 : 0;
    const left = input.isActionHeld('MOVE_LEFT') ? 1 : 0;
    const right = input.isActionHeld('MOVE_RIGHT') ? 1 : 0;

    if (player.activeVehicleId) {
      playerManager.setMovementState('IN_VEHICLE');
      vehicleManager.driveActiveVehicle(up - down, right - left, dt);
    } else {
      let vx = right - left;
      let vy = down - up;
      const isMoving = vx !== 0 || vy !== 0;

      // Forward boost while vaulting over a low wall or rock
      if (playerManager.isVaulting() && !isMoving) {
        vx = Math.cos(player.aimAngle);
        vy = Math.sin(player.aimAngle);
      }

      if (vx !== 0 || vy !== 0) {
        const len = Math.hypot(vx, vy);
        vx /= len;
        vy /= len;

        const wantsSprint = input.isActionHeld('SPRINT') && !playerManager.isVaulting();
        const sprinting = wantsSprint && playerManager.consumeStamina(dt * 26);
        if (sprinting && player.isCrouching) {
          playerManager.setCrouching(false);
        }

        const survivalMultiplier =
          this.registry
            .resolve<SurvivalManager>(SYSTEM_TOKENS.SURVIVAL)
            .getPlayerSurvivalState()?.progressivePenalties.moveSpeedMultiplier ?? 1;

        const baseSpeed = playerManager.isVaulting()
          ? 205
          : sprinting
            ? 235
            : player.isCrouching
              ? 92
              : 155;
        const speed = baseSpeed * survivalMultiplier;

        const nextX = Math.max(
          455,
          Math.min(worldManager.worldWidth - 40, player.x + vx * speed * dt)
        );
        const nextY = Math.max(
          40,
          Math.min(worldManager.worldHeight - 40, player.y + vy * speed * dt)
        );

        let finalX = player.x;
        let finalY = player.y;
        const canClearLowObstacle = playerManager.isVaulting() || player.verticalHeight >= 0.45;

        if (!this.isPlayerBlocked(nextX, player.y, worldManager, buildingManager, canClearLowObstacle)) {
          finalX = nextX;
        }
        if (!this.isPlayerBlocked(finalX, nextY, worldManager, buildingManager, canClearLowObstacle)) {
          finalY = nextY;
        }

        const movedDist = Math.hypot(finalX - player.x, finalY - player.y);
        playerManager.setPosition(finalX, finalY, movedDist);

        if (playerManager.isVaulting()) {
          playerManager.setMovementState('VAULT_CLIMB');
        } else if (playerManager.isAirborne()) {
          playerManager.setMovementState('AIRBORNE_JUMP');
        } else if (sprinting) {
          playerManager.setMovementState('SPRINT');
        } else if (player.isCrouching) {
          playerManager.setMovementState('CROUCH_WALK');
        } else {
          playerManager.setMovementState('WALK');
        }
      } else if (playerManager.isVaulting()) {
        playerManager.setMovementState('VAULT_CLIMB');
      } else if (playerManager.isAirborne()) {
        playerManager.setMovementState('AIRBORNE_JUMP');
      } else if (player.isCrouching) {
        playerManager.setMovementState('CROUCH_IDLE');
      } else {
        playerManager.setMovementState('IDLE');
      }
    }

    const sector = worldMetersToQuadrant(player.x, player.y);
    if (sector.sectorKey !== player.currentSectorKey) {
      playerManager.setCurrentSectorKey(sector.sectorKey);
      this.eventBus.emit('world:sector_requested', {
        sectorX: sector.gridX,
        sectorZ: sector.gridZ,
      });
    }

    const lang = settingsManager.getSettingsSnapshot().language;
    worldManager.checkPoiDiscovery(player.x, player.y, lang);
  }

  private isPlayerBlocked(
    x: number,
    y: number,
    worldManager: WorldManager,
    buildingManager: BuildingManager,
    canClearLowObstacle = false
  ): boolean {
    if (worldManager.isWaterAt(x, y)) return true;
    for (const s of buildingManager.getStructures()) {
      if (s.blocksMovement && Math.hypot(x - s.x, y - s.y) < s.radius + 13) return true;
    }
    for (const obs of worldManager.getObstacles()) {
      if (canClearLowObstacle && (obs.kind === 'wall' || obs.kind === 'rock')) {
        continue;
      }
      if (x + 12 > obs.x && x - 12 < obs.x + obs.w && y + 12 > obs.y && y - 12 < obs.y + obs.h) {
        return true;
      }
    }
    return false;
  }

  private startLoop(): void {
    if (typeof window === 'undefined' || this.rafId !== null) return;
    this.lastFrameTimeMs = performance.now();

    const step = (nowMs: number) => {
      const rawDt = (nowMs - this.lastFrameTimeMs) / 1000;
      this.lastFrameTimeMs = nowMs;
      const unscaledDeltaTime = Math.min(Math.max(rawDt, 0), 0.1);
      const isPaused = this.lifecycleState !== EngineLifecycleState.IN_GAME;
      const deltaTime = isPaused ? 0 : unscaledDeltaTime;

      if (!isPaused) {
        this.playTimeSeconds += deltaTime;
        this.tickCount += 1;
        this.stepPlayerAndVehicleLocomotion(deltaTime);
      }

      const worldManager = this.registry.resolve<WorldManager>(SYSTEM_TOKENS.WORLD);
      const context: TickContext = {
        deltaTime,
        unscaledDeltaTime,
        tickCount: this.tickCount,
        authority: worldManager.getAuthorityMode(),
        isPaused,
      };

      for (const system of this.registry.getAllSystemsSortedByPhase()) {
        if (system.systemId !== this.systemId && system.update) {
          system.update(context);
        }
      }

      this.eventBus.flushQueue();
      this.rafId = window.requestAnimationFrame(step);
    };

    this.rafId = window.requestAnimationFrame(step);
  }

  private stopLoop(): void {
    if (typeof window !== 'undefined' && this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
