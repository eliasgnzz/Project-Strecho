import { EventManager } from '../EventBus';
import { worldMetersToQuadrant } from '../kernel/SceneStreamContract';
import {
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  PlayerMovementState,
  SystemInitPhase,
  TickContext,
} from '../types';
import {
  ALL_CHARACTER_COMPONENT_KINDS,
  CharacterArchetypeCategory,
  CharacterComponentBundle,
  CharacterComponentKind,
  CharacterLifecyclePhase,
} from '../character/CharacterComponents';
import {
  CHARACTER_DEFINITIONS,
  createDefaultComponentBundle,
} from '../character/CharacterRegistry';
import { AIManager } from './AIManager';
import { FactionEconomyManager } from './FactionEconomyManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { WorldManager } from './WorldManager';
import { WorldStreamingManager } from './WorldStreamingManager';

export interface CharacterEntityState {
  readonly entityId: string;
  readonly components: CharacterComponentBundle;
  lifecyclePhase: CharacterLifecyclePhase;
  componentCount: number;
}

export interface CharacterFrameworkSaveState {
  readonly schemaVersion: number;
  readonly entitySectorMap: Record<string, string>;
  readonly entityHealthOverrides: Record<string, number>;
}

export interface CharacterFrameworkReplicationSnapshot {
  readonly totalEntities: number;
  readonly activeHydratedCount: number;
  readonly playerEntityState: {
    readonly health: number;
    readonly movementState: PlayerMovementState;
    readonly weaponId: string;
    readonly sectorKey: string;
  };
}

export interface CharacterArchitectureMetrics {
  readonly totalRegisteredEntities: number;
  readonly activeEntitiesCount: number;
  readonly streamedOutEntitiesCount: number;
  readonly deadEntitiesCount: number;
  readonly totalComponentInstances: number;
  readonly avgComponentsPerEntity: number;
  readonly supportedArchetypesCount: number;
  readonly playerSharesSameBase: boolean;
}

/**
 * CharacterFrameworkManager (#22 ISystem — Sprint 3 PE-S3-1.0)
 * -----------------------------------------------------------------------------
 * Component-based universal Character & Entity orchestrator unifying Player,
 * Civilian NPCs, Merchants, Police, Military, 7 Factions, Infected, Wildlife,
 * Special VIPs, and extensible future entities under one shared architecture.
 * Zero code duplication: reads/syncs live state from PlayerManager, AIManager,
 * WorldManager, InventoryManager, FactionEconomyManager, and WorldStreamingManager.
 */
export class CharacterFrameworkManager
  implements
    ISystem,
    ISaveable<CharacterFrameworkSaveState>,
    IReplicable<CharacterFrameworkReplicationSnapshot>
{
  public readonly systemId = 'CharacterFrameworkManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.0.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'PlayerManager',
    'InventoryManager',
    'WorldManager',
    'WorldStreamingManager',
    'FactionEconomyManager',
    'AIManager',
  ];
  public readonly saveKey = 'character_framework';
  public readonly schemaVersion = 1;
  public readonly replicationChannel = 'character.framework_snapshot';

  private entities = new Map<string, CharacterEntityState>();
  private nextNetId = 1000;
  private syncAccumulator = 0;

  constructor(
    private readonly eventBus: EventManager,
    private readonly playerManager: PlayerManager,
    private readonly inventoryManager: InventoryManager,
    private readonly worldManager: WorldManager,
    private readonly worldStreamingManager: WorldStreamingManager,
    private readonly factionManager: FactionEconomyManager,
    private readonly aiManager: AIManager
  ) {}

  public initialize(): void {
    this.rebuildUniverseEntities();
  }

  public shutdown(): void {
    this.entities.clear();
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    this.syncPlayerEntityFromManager(context.deltaTime);
    this.syncAccumulator += context.deltaTime;
    if (this.syncAccumulator >= 0.25) {
      this.syncAccumulator = 0;
      this.syncWorldAgentsAndStreamingState();
    }
  }

  public rebuildUniverseEntities(): void {
    this.entities.clear();
    this.nextNetId = 1000;

    // 1. Local Player built on exact same CharacterEntity component model
    const pState = this.playerManager.getState();
    this.spawnEntityFromDefinition('char_local_player', 'def_player_main', pState.x, pState.y, true);

    // 2. Outpost NPCs from WorldManager
    for (const npc of this.worldManager.getNpcs()) {
      const defId =
        npc.canTrade
          ? 'def_npc_merchant_port'
          : npc.factionId === 'guardia'
          ? 'def_npc_military_guard'
          : 'def_npc_civilian_fisher';
      const entity = this.spawnEntityFromDefinition(`npc_${npc.id}`, defId, npc.x, npc.y, false);
      entity.components.identity = {
        ...entity.components.identity,
        displayName: npc.name,
      };
      entity.components.interaction.canTrade = npc.canTrade;
      entity.components.interaction.dialogueId = npc.dialogueId;
      entity.components.faction.factionId = npc.factionId;
    }

    // 3. AI Population (Infected, Wildlife, Cartel, Guardia)
    for (const agent of this.aiManager.getAgents()) {
      const defId =
        agent.archetypeId === 'infected_colossus'
          ? 'def_enemy_infected_colossus'
          : agent.archetypeId === 'infected_walker' || agent.archetypeId === 'infected_runner'
          ? 'def_enemy_infected_walker'
          : agent.archetypeId === 'animal_deer'
          ? 'def_fauna_deer'
          : agent.archetypeId === 'animal_wolf'
          ? 'def_fauna_wolf'
          : agent.archetypeId === 'cartel_raider'
          ? 'def_npc_faction_cartel'
          : 'def_npc_military_guard';
      const entity = this.spawnEntityFromDefinition(`ai_${agent.id}`, defId, agent.x, agent.y, false);
      entity.components.health.current = agent.health;
      entity.components.health.max = agent.maxHealth;
      entity.components.stats.baseMoveSpeed = agent.speed;
      entity.components.faction.factionId = agent.faction;
    }

    // 4. Canonical Faction/Police/Special & Extensible Showcase Entities (Dormant/Active Registry)
    const sampleShowcase: Array<[string, string, number, number]> = [
      ['char_police_frontier', 'def_npc_police_customs', 2280, 2660],
      ['char_medic_ceuta', 'def_npc_faction_medical', 2420, 2240],
      ['char_scientist_hacho', 'def_npc_faction_scientific', 2840, 2680],
      ['char_radio_vip_144', 'def_special_radio_host', 760, 2360],
      ['char_future_extensible', 'def_future_amphibious_drone_or_merc', 1600, 1600],
    ];
    for (const [id, defId, x, y] of sampleShowcase) {
      if (!this.entities.has(id)) {
        this.spawnEntityFromDefinition(id, defId, x, y, false);
      }
    }

    this.syncPlayerEntityFromManager(0);
    this.syncWorldAgentsAndStreamingState();
  }

  private spawnEntityFromDefinition(
    entityId: string,
    definitionId: string,
    x: number,
    y: number,
    isActiveForce: boolean
  ): CharacterEntityState {
    const def =
      CHARACTER_DEFINITIONS.find((d) => d.definitionId === definitionId) ?? CHARACTER_DEFINITIONS[0];
    const quad = worldMetersToQuadrant(x, y);
    const netId = this.nextNetId++;
    const components = createDefaultComponentBundle(def, entityId, x, y, quad.sectorKey, netId);
    const inRing = isActiveForce || this.worldStreamingManager.isPointInActiveStreamingRing(x, y);

    const entity: CharacterEntityState = {
      entityId,
      components,
      lifecyclePhase: inRing ? 'ACTIVE' : 'STREAMED_OUT',
      componentCount: ALL_CHARACTER_COMPONENT_KINDS.length,
    };
    this.entities.set(entityId, entity);
    return entity;
  }

  private syncPlayerEntityFromManager(deltaTime: number): void {
    const playerEntity = this.entities.get('char_local_player');
    if (!playerEntity) return;

    const p = this.playerManager.getState();
    const c = playerEntity.components;

    const prevX = c.movement.x;
    const prevY = c.movement.y;
    const dt = Math.max(0.001, deltaTime || 0.016);

    c.movement.x = p.x;
    c.movement.y = p.y;
    c.movement.zHeight = p.verticalHeight;
    c.movement.aimAngleRad = p.aimAngle;
    c.movement.velocityX = deltaTime > 0 ? (p.x - prevX) / dt : 0;
    c.movement.velocityY = deltaTime > 0 ? (p.y - prevY) / dt : 0;
    c.movement.isCrouching = p.isCrouching;
    c.movement.isVaulting = this.playerManager.isVaulting();
    c.movement.isSwimming = this.worldManager.isWaterAt(p.x, p.y);

    c.health.current = p.health;
    c.health.max = p.maxHealth;
    c.health.isDead = p.health <= 0;

    c.stamina.current = p.stamina;
    c.stamina.max = p.maxStamina;
    c.stamina.exhausted = p.stamina < 8;

    c.stats.hunger = p.hunger;
    c.stats.thirst = p.thirst;
    c.stats.infectionExposure = p.infectionExposure;
    c.stats.fatigue = Math.max(0, Math.min(100, 100 - p.stamina * 0.85));
    c.stats.carryWeightKg = this.inventoryManager.getTotalWeightKg();
    c.stats.maxCarryWeightKg = this.inventoryManager.getMaxWeightKg();

    c.inventory.occupiedSlots = this.inventoryManager.getSlots().length;
    c.inventory.totalWeightKg = c.stats.carryWeightKg;

    c.equipment.activeWeaponId = p.equippedWeaponId;
    c.animation.activeLocomotionState = p.movementState;
    c.animation.ikHandWeaponAimEnabled = p.equippedWeaponId.length > 0;
    const speedMag = Math.hypot(c.movement.velocityX, c.movement.velocityY);
    c.animation.blendTreeSpeedNormalized = Math.min(1, Number((speedMag / 260).toFixed(2)));
    c.animation.blendTreeDirectionDeg = Math.round((p.aimAngle * 180) / Math.PI);

    c.audio.footstepSurfaceTag = c.movement.isSwimming ? 'water' : 'asphalt';
    c.save.lastSavedSectorKey = p.currentSectorKey;
    playerEntity.lifecyclePhase = c.health.isDead ? 'DOWNED_OR_DEAD' : 'ACTIVE';
  }

  private syncWorldAgentsAndStreamingState(): void {
    const activeAgentsById = new Map(this.aiManager.getAgents().map((a) => [`ai_${a.id}`, a]));

    for (const entity of this.entities.values()) {
      if (entity.entityId === 'char_local_player') continue;

      if (entity.entityId.startsWith('ai_')) {
        const agent = activeAgentsById.get(entity.entityId);
        if (!agent) {
          entity.components.health.current = 0;
          entity.components.health.isDead = true;
          entity.components.animation.activeLocomotionState = 'DEAD';
          entity.lifecyclePhase = 'DOWNED_OR_DEAD';
          continue;
        }
        entity.components.movement.x = agent.x;
        entity.components.movement.y = agent.y;
        entity.components.movement.aimAngleRad = agent.angle;
        entity.components.health.current = agent.health;
        entity.components.health.isDead = agent.health <= 0;
        entity.components.animation.activeLocomotionState =
          agent.health <= 0 ? 'DEAD' : agent.alertedUntilMs > Date.now() ? 'SPRINT' : 'WALK';
      }

      // Sync standing from FactionEconomyManager
      const factionId = entity.components.faction.factionId;
      if (factionId === 'guardia' || factionId === 'hermandad' || factionId === 'cartel') {
        entity.components.reputation.playerStandingScore =
          this.factionManager.getReputation(factionId);
      }

      const inRing = this.worldStreamingManager.isPointInActiveStreamingRing(
        entity.components.movement.x,
        entity.components.movement.y
      );
      if (entity.components.health.isDead) {
        entity.lifecyclePhase = 'DOWNED_OR_DEAD';
      } else {
        entity.lifecyclePhase = inRing ? 'ACTIVE' : 'STREAMED_OUT';
      }
      const quad = worldMetersToQuadrant(entity.components.movement.x, entity.components.movement.y);
      entity.components.save.lastSavedSectorKey = quad.sectorKey;
    }
  }

  public getAllEntities(): ReadonlyArray<CharacterEntityState> {
    return Array.from(this.entities.values());
  }

  public getEntitiesByCategory(
    category: CharacterArchetypeCategory | 'ALL'
  ): ReadonlyArray<CharacterEntityState> {
    const all = this.getAllEntities();
    if (category === 'ALL') return all;
    return all.filter((e) => e.components.identity.category === category);
  }

  public getEntityById(entityId: string): CharacterEntityState | undefined {
    return this.entities.get(entityId);
  }

  public setEntityLocomotionForDebug(
    entityId: string,
    nextState: PlayerMovementState
  ): void {
    const entity = this.entities.get(entityId);
    if (!entity) return;
    const prev = entity.components.animation.activeLocomotionState;
    entity.components.animation.activeLocomotionState = nextState;
    entity.components.movement.isCrouching =
      nextState === 'CROUCH_IDLE' || nextState === 'CROUCH_WALK';
    entity.components.movement.isVaulting = nextState === 'VAULT_CLIMB';
    this.eventBus.emit('character:component_updated', {
      entityId,
      componentKind: 'AnimationComponent',
      summary: `${prev} -> ${nextState}`,
    });
  }

  public toggleEntityIkForDebug(entityId: string): void {
    const entity = this.entities.get(entityId);
    if (!entity) return;
    entity.components.animation.ikFootPlacementEnabled =
      !entity.components.animation.ikFootPlacementEnabled;
    this.eventBus.emit('character:component_updated', {
      entityId,
      componentKind: 'AnimationComponent',
      summary: `IK Foot=${entity.components.animation.ikFootPlacementEnabled}`,
    });
  }

  public applyTestHealToEntity(entityId: string, amount: number): void {
    const entity = this.entities.get(entityId);
    if (!entity || entity.components.health.isDead) return;
    if (entityId === 'char_local_player') {
      this.playerManager.heal(amount);
      this.syncPlayerEntityFromManager(0);
    } else {
      entity.components.health.current = Math.min(
        entity.components.health.max,
        entity.components.health.current + amount
      );
    }
    this.eventBus.emit('character:component_updated', {
      entityId,
      componentKind: 'HealthComponent',
      summary: `Heal +${amount} (${Math.round(entity.components.health.current)}/${entity.components.health.max})`,
    });
  }

  public getComponentKinds(): readonly CharacterComponentKind[] {
    return ALL_CHARACTER_COMPONENT_KINDS;
  }

  public getArchitectureMetrics(): CharacterArchitectureMetrics {
    const all = this.getAllEntities();
    const activeEntitiesCount = all.filter((e) => e.lifecyclePhase === 'ACTIVE').length;
    const streamedOutEntitiesCount = all.filter((e) => e.lifecyclePhase === 'STREAMED_OUT').length;
    const deadEntitiesCount = all.filter((e) => e.lifecyclePhase === 'DOWNED_OR_DEAD').length;
    const totalComponentInstances = all.reduce((sum, e) => sum + e.componentCount, 0);
    const avgComponentsPerEntity =
      all.length > 0 ? Number((totalComponentInstances / all.length).toFixed(1)) : 0;

    return {
      totalRegisteredEntities: all.length,
      activeEntitiesCount,
      streamedOutEntitiesCount,
      deadEntitiesCount,
      totalComponentInstances,
      avgComponentsPerEntity,
      supportedArchetypesCount: CHARACTER_DEFINITIONS.length,
      playerSharesSameBase:
        Boolean(this.entities.get('char_local_player')) &&
        this.entities.get('char_local_player')?.componentCount === ALL_CHARACTER_COMPONENT_KINDS.length,
    };
  }

  public captureSaveState(): CharacterFrameworkSaveState {
    const entitySectorMap: Record<string, string> = {};
    const entityHealthOverrides: Record<string, number> = {};
    for (const entity of this.entities.values()) {
      entitySectorMap[entity.entityId] = entity.components.save.lastSavedSectorKey;
      entityHealthOverrides[entity.entityId] = Math.round(entity.components.health.current);
    }
    return {
      schemaVersion: this.schemaVersion,
      entitySectorMap,
      entityHealthOverrides,
    };
  }

  public restoreSaveState(state: CharacterFrameworkSaveState): void {
    this.rebuildUniverseEntities();
    if (!state) return;
    for (const [id, hp] of Object.entries(state.entityHealthOverrides ?? {})) {
      const e = this.entities.get(id);
      if (e && id !== 'char_local_player') {
        e.components.health.current = Math.min(e.components.health.max, Math.max(0, hp));
      }
    }
  }

  public resetToNewSession(): void {
    this.rebuildUniverseEntities();
  }

  public captureReplicationSnapshot(): CharacterFrameworkReplicationSnapshot {
    const playerEntity = this.entities.get('char_local_player');
    const all = this.getAllEntities();
    return {
      totalEntities: all.length,
      activeHydratedCount: all.filter((e) => e.lifecyclePhase === 'ACTIVE').length,
      playerEntityState: {
        health: Math.round(playerEntity?.components.health.current ?? 100),
        movementState: playerEntity?.components.animation.activeLocomotionState ?? 'IDLE',
        weaponId: playerEntity?.components.equipment.activeWeaponId ?? '',
        sectorKey: playerEntity?.components.save.lastSavedSectorKey ?? 'S_1_5',
      },
    };
  }

  public applyReplicationSnapshot(snapshot: CharacterFrameworkReplicationSnapshot): void {
    const playerEntity = this.entities.get('char_local_player');
    if (!playerEntity) return;
    playerEntity.components.health.current = snapshot.playerEntityState.health;
    playerEntity.components.animation.activeLocomotionState =
      snapshot.playerEntityState.movementState;
    playerEntity.components.equipment.activeWeaponId = snapshot.playerEntityState.weaponId;
    playerEntity.components.save.lastSavedSectorKey = snapshot.playerEntityState.sectorKey;
  }

  public getAuthorityInfo(): { mode: NetworkAuthorityMode; sharedComponentCount: number } {
    return {
      mode: this.worldManager.getAuthorityMode(),
      sharedComponentCount: ALL_CHARACTER_COMPONENT_KINDS.length,
    };
  }
}
