import { EventManager } from '../EventBus';
import {
  DEFAULT_SURVIVAL_BALANCE_CONFIG,
  SURVIVAL_BALANCE_PRESETS,
  SURVIVAL_CONSUMABLES_CATALOG,
  SurvivalBalancePresetId,
} from '../survival/SurvivalBalanceConfig';
import {
  AlteredConditionId,
  InjuryBodyZone,
  InjuryKind,
  InjuryRecord,
  InjurySeverity,
  ShelterKind,
  SurvivalBalanceConfig,
  SurvivalComponentState,
  SurvivalConsumableProfile,
  clamp01,
  clamp100,
  computeAmbientTemperatureC,
  computeProgressivePenalties,
} from '../survival/SurvivalComponents';
import {
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  SystemInitPhase,
  TickContext,
} from '../types';
import { BuildingManager } from './BuildingManager';
import { CharacterEntityState, CharacterFrameworkManager } from './CharacterFrameworkManager';
import { DataManager } from './DataManager';
import { DayNightManager } from './DayNightManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { SettingsManager } from './SettingsManager';
import { WeatherManager } from './WeatherManager';
import { WorldManager } from './WorldManager';

export interface SurvivalSaveState {
  readonly schemaVersion: number;
  readonly activePresetId: SurvivalBalancePresetId;
  readonly playerSurvival: {
    energy: number;
    fatigue: number;
    painLevel: number;
    illnessLevel: number;
    intoxicationLevel: number;
    bodyTempC: number;
    isResting: boolean;
    activeInjuries: InjuryRecord[];
  };
}

export interface SurvivalReplicationSnapshot {
  readonly entityId: string;
  readonly hunger: number;
  readonly thirst: number;
  readonly energy: number;
  readonly bodyTempC: number;
  readonly bleedRatePerSec: number;
  readonly painLevel: number;
  readonly infectionLevel: number;
  readonly tier: SurvivalComponentState['progressivePenalties']['tier'];
  readonly conditionMask: number;
}

export interface SurvivalArchitectureMetrics {
  readonly trackedEntitiesCount: number;
  readonly playerInShelter: boolean;
  readonly playerShelterKind: ShelterKind;
  readonly playerBodyTempC: number;
  readonly playerTier: SurvivalComponentState['progressivePenalties']['tier'];
  readonly activeDigestionCount: number;
  readonly activeInjuryCount: number;
  readonly activeConditionCount: number;
  readonly replicationSnapshotBytes: number;
  readonly reusableAcrossArchetypes: boolean;
}

const CONDITION_BIT_ORDER: readonly AlteredConditionId[] = [
  'BLEEDING',
  'HYPOTHERMIA',
  'HYPERTHERMIA',
  'INFECTION',
  'INTOXICATION',
  'ILLNESS',
  'EXHAUSTION',
  'OVERWEIGHT',
];

/**
 * SurvivalManager (#23 ISystem — Sprint 4 PE-S4-1.0)
 * -----------------------------------------------------------------------------
 * Universal, data-driven Survival Framework orchestrator (`Intermedio con
 * Profundidad`: Survival with Purpose). Evaluates shared `SurvivalComponentState`
 * across Player, NPCs, Wildlife/Fauna, and future entities with zero circular
 * dependencies, Zero-GC hot-path calculations, accessibility multipliers,
 * ISaveable persistence, and compact IReplicable network snapshots.
 */
export class SurvivalManager
  implements
    ISystem,
    ISaveable<SurvivalSaveState>,
    IReplicable<SurvivalReplicationSnapshot>
{
  public readonly systemId = 'SurvivalManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.0.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'DataManager',
    'SettingsManager',
    'WeatherManager',
    'DayNightManager',
    'WorldManager',
    'InventoryManager',
    'BuildingManager',
    'PlayerManager',
    'CharacterFrameworkManager',
  ];
  public readonly saveKey = 'survival_framework';
  public readonly schemaVersion = 1;
  public readonly replicationChannel = 'survival.vitals_snapshot';

  private balanceConfig: SurvivalBalanceConfig = { ...DEFAULT_SURVIVAL_BALANCE_CONFIG };
  private activePresetId: SurvivalBalancePresetId = 'INTERMEDIATE_CANON';
  private components = new Map<string, SurvivalComponentState>();
  private emitAccumulator = 0;
  private npcAccumulator = 0;

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager,
    private readonly settingsManager: SettingsManager,
    private readonly weatherManager: WeatherManager,
    private readonly dayNightManager: DayNightManager,
    private readonly worldManager: WorldManager,
    private readonly inventoryManager: InventoryManager,
    private readonly buildingManager: BuildingManager,
    private readonly playerManager: PlayerManager,
    private readonly characterFrameworkManager: CharacterFrameworkManager
  ) {}

  public initialize(): void {
    this.syncEntityRegistry();
  }

  public shutdown(): void {
    this.components.clear();
  }

  public syncEntityRegistry(): void {
    const entities = this.characterFrameworkManager.getAllEntities();
    for (const entity of entities) {
      if (!this.components.has(entity.entityId)) {
        this.components.set(entity.entityId, this.createInitialComponentState(entity));
      }
    }
    // Initial sync for local player
    this.updateLocalPlayerSurvival(0);
  }

  private createInitialComponentState(entity: CharacterEntityState): SurvivalComponentState {
    const c = entity.components;
    const isPlayer = entity.entityId === 'char_local_player';
    const supportsMetabolism =
      c.identity.category !== 'INFECTED_ENEMY' && c.identity.category !== 'FUTURE_EXTENSIBLE';

    const baseState: SurvivalComponentState = {
      entityId: entity.entityId,
      category: c.identity.category,
      supportsMetabolism,
      hunger: isPlayer ? this.playerManager.getState().hunger : c.stats.hunger,
      thirst: isPlayer ? this.playerManager.getState().thirst : c.stats.thirst,
      energy: 92,
      fatigue: c.stats.fatigue,
      health: c.health.current,
      maxHealth: c.health.max,
      bleedRatePerSec: c.health.bleedRatePerSec,
      painLevel: 0,
      infectionLevel: c.stats.infectionExposure,
      illnessLevel: 0,
      intoxicationLevel: 0,
      bodyTempC: 36.8,
      restReadiness01: 0.9,
      isResting: false,
      isPreparingSleep: false,
      carryWeightKg: c.stats.carryWeightKg,
      activeInjuries: [],
      digestionQueue: [],
      activeConditions: [],
      shelterContext: {
        inShelter: false,
        shelterKind: 'OPEN_AIR',
        ambientTempC: 20,
        effectiveFeelsLikeC: 20,
        protectionBonusC: 0,
        windChillDeltaC: 0,
        wetFactor01: 0,
      },
      equipmentProtection: {
        insulationRating01: c.identity.category === 'MILITARY' ? 0.55 : 0.35,
        waterproofRating01: c.identity.category === 'MILITARY' ? 0.5 : 0.25,
        carryCapacityBonusKg: c.equipment.slots.backpack ? 8 : 0,
        protectiveGearTag: c.equipment.slots.torso ?? 'jacket_coastal_standard',
      },
      progressivePenalties: {
        tier: 'OPTIMAL',
        moveSpeedMultiplier: 1,
        staminaRegenMultiplier: 1,
        carryCapacityRatio: 0,
        effectiveMaxCarryKg: this.balanceConfig.baseCarryCapacityKg,
        aimStabilityPenalty01: 0,
        nonFatalVitalFloorActive: false,
      },
      lastTelemetryTick: 0,
    };

    baseState.progressivePenalties = computeProgressivePenalties(baseState, this.balanceConfig);
    return baseState;
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    if (context.authority === NetworkAuthorityMode.CLIENT) return;

    this.syncEntityRegistry();
    this.updateLocalPlayerSurvival(context.deltaTime);

    this.npcAccumulator += context.deltaTime;
    if (this.npcAccumulator >= 1.0) {
      const stepDt = this.npcAccumulator;
      this.npcAccumulator = 0;
      this.updateUniverseEntitiesSurvival(stepDt);
    }

    this.emitAccumulator += context.deltaTime;
    if (this.emitAccumulator >= 0.5) {
      this.emitAccumulator = 0;
      const p = this.getPlayerSurvivalState();
      if (p) {
        this.eventBus.queue('survival:state_updated', {
          entityId: p.entityId,
          tier: p.progressivePenalties.tier,
          bodyTempC: p.bodyTempC,
          inShelter: p.shelterContext.inShelter,
        });
      }
    }
  }

  private evaluateShelterContext(
    x: number,
    y: number,
    insulationRating01: number,
    waterproofRating01: number
  ): SurvivalComponentState['shelterContext'] {
    const dayPhase = this.dayNightManager.getCurrentPhase();
    const weather = this.weatherManager.getCurrentCondition();
    const intensity = this.weatherManager.getIntensity();
    const inWater = this.worldManager.isWaterAt(x, y);

    const { ambientTempC, windChillDeltaC, wetFactor01 } = computeAmbientTemperatureC(
      dayPhase,
      weather,
      intensity,
      y,
      inWater
    );

    const nearCampfire = this.buildingManager.isNearCampfire(x, y);
    const inSafeBase = Math.hypot(x - 710, y - 2360) <= 210 || Math.hypot(x - 2450, y - 760) <= 190;
    const nearStructuralRoof = this.worldManager
      .getObstacles()
      .some(
        (obs) =>
          (obs.kind === 'bunker' || obs.kind === 'house') &&
          x >= obs.x - 45 &&
          x <= obs.x + obs.w + 45 &&
          y >= obs.y - 45 &&
          y <= obs.y + obs.h + 45
      );

    let shelterKind: ShelterKind = 'OPEN_AIR';
    let inShelter = false;
    let protectionBonusC = insulationRating01 * 5.2;

    if (inSafeBase && nearCampfire) {
      shelterKind = 'SAFE_BASE_OUTPOST';
      inShelter = true;
      protectionBonusC += 9.5;
    } else if (nearCampfire) {
      shelterKind = 'CAMPFIRE_AURA';
      inShelter = true;
      protectionBonusC += 7.5;
    } else if (nearStructuralRoof) {
      shelterKind = 'STRUCTURAL_SHELTER';
      inShelter = true;
      protectionBonusC += 5.5;
    }

    const mitigatedWind = windChillDeltaC * (inShelter ? 0.15 : 1 - insulationRating01 * 0.45);
    const mitigatedWet = inShelter ? 0 : wetFactor01 * (1 - waterproofRating01 * 0.65);
    const effectiveFeelsLikeC = Number(
      (ambientTempC + protectionBonusC + mitigatedWind - mitigatedWet * 3.5).toFixed(1)
    );

    return {
      inShelter,
      shelterKind,
      ambientTempC,
      effectiveFeelsLikeC,
      protectionBonusC: Number(protectionBonusC.toFixed(1)),
      windChillDeltaC: Number(mitigatedWind.toFixed(1)),
      wetFactor01: Number(mitigatedWet.toFixed(2)),
    };
  }

  private updateLocalPlayerSurvival(dt: number): void {
    const state = this.components.get('char_local_player');
    if (!state) return;

    const pSession = this.playerManager.getState();
    const charEntity = this.characterFrameworkManager.getEntityById('char_local_player');
    const access = this.settingsManager.getSettingsSnapshot().accessibility;
    const accessRelief =
      access.reducedMotion || access.highContrast
        ? this.balanceConfig.accessibilityStressReliefMultiplier
        : 1.0;

    // Sync baseline vitals & carry weight from live simulation
    state.health = pSession.health;
    state.maxHealth = pSession.maxHealth;
    state.hunger = pSession.hunger;
    state.thirst = pSession.thirst;
    state.infectionLevel = pSession.infectionExposure;
    state.carryWeightKg = this.inventoryManager.getTotalWeightKg();

    if (charEntity) {
      state.equipmentProtection.carryCapacityBonusKg = charEntity.components.equipment.slots.backpack
        ? 8
        : 0;
    }

    state.shelterContext = this.evaluateShelterContext(
      pSession.x,
      pSession.y,
      state.equipmentProtection.insulationRating01,
      state.equipmentProtection.waterproofRating01
    );

    if (dt > 0 && state.health > 0) {
      // 1. Body thermoregulation toward target comfort/effective temp
      const feels = state.shelterContext.effectiveFeelsLikeC;
      const targetBodyTemp =
        feels < 12
          ? 35.1 + Math.max(0, feels) * 0.12
          : feels > 30
          ? 37.3 + (feels - 30) * 0.15
          : 36.8;
      state.bodyTempC = Number(
        (state.bodyTempC + (targetBodyTemp - state.bodyTempC) * Math.min(1, dt * 0.25)).toFixed(2)
      );

      // 2. Fatigue / Energy metabolism linked to movement state & shelter rest
      const isSprinting = pSession.movementState === 'SPRINT';
      if (state.isResting && state.shelterContext.inShelter) {
        state.fatigue = clamp100(
          state.fatigue - this.balanceConfig.fatigueRecoveryRestPerSec * dt
        );
        state.energy = clamp100(state.energy + dt * 2.2);
      } else if (isSprinting) {
        state.fatigue = clamp100(
          state.fatigue + this.balanceConfig.fatigueGainSprintPerSec * accessRelief * dt
        );
        state.energy = clamp100(state.energy - dt * 0.85 * accessRelief);
      } else {
        state.fatigue = clamp100(state.fatigue - dt * 0.18);
        state.energy = clamp100(state.energy + dt * 0.22);
      }

      // 3. Process simplified digestion queue (gradual nutrient absorption & slow heal)
      for (let i = state.digestionQueue.length - 1; i >= 0; i--) {
        const slot = state.digestionQueue[i];
        const slice = Math.min(dt, slot.remainingSeconds);
        slot.remainingSeconds -= slice;

        if (slot.hungerPerSec > 0) {
          pSession.hunger = clamp100(pSession.hunger + slot.hungerPerSec * slice);
        }
        if (slot.thirstPerSec > 0) {
          pSession.thirst = clamp100(pSession.thirst + slot.thirstPerSec * slice);
        }
        if (slot.energyPerSec > 0) {
          state.energy = clamp100(state.energy + slot.energyPerSec * slice);
        }
        if (slot.healthRegenPerSec > 0 && state.intoxicationLevel < 40) {
          this.playerManager.heal(slot.healthRegenPerSec * slice);
        }
        if (slot.remainingSeconds <= 0.01) {
          state.digestionQueue.splice(i, 1);
        }
      }

      // 4. Thermal stress & injury bleeding/pain/infection progression
      const coldThermalStrain =
        state.bodyTempC < this.balanceConfig.hypothermiaThresholdC ? 0.35 * accessRelief : 0;
      if (coldThermalStrain > 0) {
        pSession.hunger = clamp100(pSession.hunger - coldThermalStrain * dt);
      }
      const heatThermalStrain =
        state.bodyTempC > this.balanceConfig.hyperthermiaThresholdC ? 0.45 * accessRelief : 0;
      if (heatThermalStrain > 0) {
        pSession.thirst = clamp100(pSession.thirst - heatThermalStrain * dt);
      }

      let bleedRate = 0;
      let painTarget = 0;
      for (let i = state.activeInjuries.length - 1; i >= 0; i--) {
        const inj = state.activeInjuries[i];
        if (!inj.treated) {
          bleedRate += inj.bleedingPerSec;
          painTarget += inj.painContribution;
          if (inj.kind === 'LACERATION') {
            pSession.infectionExposure = clamp100(pSession.infectionExposure + dt * 0.25);
          }
        } else {
          painTarget += inj.painContribution * this.balanceConfig.painSuppressionFloor01;
          inj.recoveryProgress01 = clamp01(
            inj.recoveryProgress01 + dt * (state.isResting ? 0.05 : 0.012)
          );
          if (inj.recoveryProgress01 >= 1) {
            state.activeInjuries.splice(i, 1);
          }
        }
      }

      state.bleedRatePerSec = Number(bleedRate.toFixed(2));
      if (bleedRate > 0) {
        this.playerManager.applyDamage(
          bleedRate * this.balanceConfig.bleedDamageMultiplier * dt,
          'Hemorragia no tratada'
        );
      }

      state.painLevel = Number(
        clamp100(
          state.painLevel + (clamp100(painTarget) - state.painLevel) * Math.min(1, dt * 1.4)
        ).toFixed(1)
      );

      // 5. Intoxication & illness decay + natural health recovery when well-nourished
      if (state.intoxicationLevel > 0) {
        pSession.thirst = clamp100(pSession.thirst - dt * 0.32);
        state.intoxicationLevel = clamp100(state.intoxicationLevel - dt * 0.75);
      }
      if (state.illnessLevel > 0) {
        state.energy = clamp100(state.energy - dt * 0.2);
        if (state.shelterContext.inShelter && state.isResting) {
          state.illnessLevel = clamp100(state.illnessLevel - dt * 0.9);
        }
      }

      const wellNourished =
        pSession.hunger >= this.balanceConfig.naturalHealThreshold01 * 100 &&
        pSession.thirst >= this.balanceConfig.naturalHealThreshold01 * 100;
      if (
        wellNourished &&
        bleedRate === 0 &&
        state.infectionLevel < 35 &&
        state.intoxicationLevel < 20 &&
        pSession.health < pSession.maxHealth
      ) {
        this.playerManager.heal(dt * (state.shelterContext.inShelter ? 1.4 : 0.45));
      }
    }

    // Always keep instantaneous bleedRate synchronized with active untreated injuries (even on dt=0 actions)
    let syncBleedRate = 0;
    for (const inj of state.activeInjuries) {
      if (!inj.treated) {
        syncBleedRate += inj.bleedingPerSec;
      }
    }
    state.bleedRatePerSec = Number(syncBleedRate.toFixed(2));

    // Recompute active condition tags & progressive penalties
    this.refreshActiveConditions(state);
    state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
    state.restReadiness01 = Number(
      clamp01(
        (state.shelterContext.inShelter ? 0.55 : 0.15) +
          (state.bleedRatePerSec === 0 ? 0.25 : 0) +
          (state.thirst > 30 && state.hunger > 30 ? 0.2 : 0)
      ).toFixed(2)
    );

    // Push back into PlayerManager state and CharacterFramework component seamlessly
    state.health = pSession.health;
    state.hunger = pSession.hunger;
    state.thirst = pSession.thirst;
    state.infectionLevel = pSession.infectionExposure;

    if (charEntity) {
      charEntity.components.health.bleedRatePerSec = state.bleedRatePerSec;
      charEntity.components.stats.fatigue = Number(state.fatigue.toFixed(1));
      charEntity.components.stats.carryWeightKg = state.carryWeightKg;
      charEntity.components.stats.maxCarryWeightKg =
        state.progressivePenalties.effectiveMaxCarryKg;
    }
  }

  private updateUniverseEntitiesSurvival(dt: number): void {
    for (const state of this.components.values()) {
      if (state.entityId === 'char_local_player') continue;
      const charEntity = this.characterFrameworkManager.getEntityById(state.entityId);
      if (!charEntity) continue;

      state.health = charEntity.components.health.current;
      state.maxHealth = charEntity.components.health.max;
      if (!state.supportsMetabolism || charEntity.lifecyclePhase !== 'ACTIVE') {
        state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
        continue;
      }

      const scale =
        state.category === 'WILDLIFE'
          ? this.balanceConfig.wildlifeMetabolismScale
          : this.balanceConfig.npcMetabolismScale;

      state.hunger = clamp100(state.hunger - this.balanceConfig.hungerDecayPerSec * scale * 0.12 * dt);
      state.thirst = clamp100(state.thirst - this.balanceConfig.thirstDecayPerSec * scale * 0.12 * dt);

      if (state.hunger < 25) state.hunger = 65;
      if (state.thirst < 25) state.thirst = 70;

      state.shelterContext = this.evaluateShelterContext(
        charEntity.components.movement.x,
        charEntity.components.movement.y,
        state.equipmentProtection.insulationRating01,
        state.equipmentProtection.waterproofRating01
      );
      this.refreshActiveConditions(state);
      state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
      charEntity.components.stats.hunger = Number(state.hunger.toFixed(1));
      charEntity.components.stats.thirst = Number(state.thirst.toFixed(1));
    }
  }

  private refreshActiveConditions(state: SurvivalComponentState): void {
    const prevSet = new Set(state.activeConditions);
    const next: AlteredConditionId[] = [];

    if (state.bleedRatePerSec > 0) next.push('BLEEDING');
    if (state.bodyTempC < this.balanceConfig.hypothermiaThresholdC) next.push('HYPOTHERMIA');
    if (state.bodyTempC > this.balanceConfig.hyperthermiaThresholdC) next.push('HYPERTHERMIA');
    if (state.infectionLevel >= 35) next.push('INFECTION');
    if (state.intoxicationLevel >= 20) next.push('INTOXICATION');
    if (state.illnessLevel >= 20) next.push('ILLNESS');
    if (state.fatigue >= 72 || state.energy <= 20) next.push('EXHAUSTION');

    const effectiveMaxCarry =
      this.balanceConfig.baseCarryCapacityKg + state.equipmentProtection.carryCapacityBonusKg;
    if (effectiveMaxCarry > 0 && state.carryWeightKg / effectiveMaxCarry > this.balanceConfig.overweightSoftRatio) {
      next.push('OVERWEIGHT');
    }

    state.activeConditions = next;

    if (state.entityId === 'char_local_player') {
      const nextSet = new Set(next);
      for (const cond of nextSet) {
        if (!prevSet.has(cond)) {
          this.eventBus.queue('survival:condition_changed', {
            entityId: state.entityId,
            conditionId: cond,
            active: true,
          });
        }
      }
      for (const cond of prevSet) {
        if (!nextSet.has(cond)) {
          this.eventBus.queue('survival:condition_changed', {
            entityId: state.entityId,
            conditionId: cond,
            active: false,
          });
        }
      }
    }
  }

  public consumeSurvivalItem(
    itemId: string,
    entityId = 'char_local_player',
    bypassInventory = false
  ): boolean {
    const profile = SURVIVAL_CONSUMABLES_CATALOG.find((c) => c.linkedItemId === itemId);
    const state = this.components.get(entityId);
    if (!profile || !state) return false;

    if (entityId === 'char_local_player' && !bypassInventory) {
      if (!this.inventoryManager.removeItem(itemId, 1)) return false;
    }

    const pSession = this.playerManager.getState();

    // Enqueue progressive digestion benefits & apply acute medical/hydration responses
    if (profile.hungerRestore > 0 || profile.thirstRestore > 0 || profile.slowHealRatePerSec > 0) {
      const dur = Math.max(1, profile.digestionDurationSec || this.balanceConfig.digestionDurationSec);
      state.digestionQueue.push({
        consumableId: profile.id,
        remainingSeconds: dur,
        totalSeconds: dur,
        hungerPerSec: (profile.hungerRestore * 0.65) / dur,
        thirstPerSec: (profile.thirstRestore * 0.5) / dur,
        energyPerSec: (profile.energyRestore * 0.7) / dur,
        healthRegenPerSec: profile.slowHealRatePerSec,
      });
    }

    if (entityId === 'char_local_player') {
      pSession.hunger = clamp100(pSession.hunger + profile.hungerRestore * 0.35);
      pSession.thirst = clamp100(pSession.thirst + profile.thirstRestore * 0.5);
      pSession.infectionExposure = clamp100(pSession.infectionExposure - profile.infectionCure);
      if (profile.immediateHealthRestore > 0) {
        this.playerManager.heal(profile.immediateHealthRestore);
      }
    } else {
      state.hunger = clamp100(state.hunger + profile.hungerRestore);
      state.thirst = clamp100(state.thirst + profile.thirstRestore);
      state.infectionLevel = clamp100(state.infectionLevel - profile.infectionCure);
      state.health = Math.min(state.maxHealth, state.health + profile.immediateHealthRestore);
    }

    state.energy = clamp100(state.energy + profile.energyRestore * 0.3);
    state.painLevel = clamp100(state.painLevel - profile.painReduction);
    state.illnessLevel = clamp100(state.illnessLevel - profile.illnessCure);
    state.intoxicationLevel = clamp100(state.intoxicationLevel - profile.intoxicationCure);

    if (profile.intoxicationRisk01 > 0) {
      state.intoxicationLevel = clamp100(state.intoxicationLevel + profile.intoxicationRisk01 * 48);
    }

    if (profile.stopsBleeding) {
      for (const inj of state.activeInjuries) {
        if (inj.kind === 'LACERATION' || profile.treatsFractureOrSprain) {
          inj.treated = true;
          inj.bleedingPerSec = 0;
        }
      }
    }
    if (profile.treatsFractureOrSprain) {
      for (const inj of state.activeInjuries) {
        inj.treated = true;
        inj.bleedingPerSec = 0;
      }
    }

    if (entityId === 'char_local_player') {
      this.updateLocalPlayerSurvival(0);
    } else {
      state.bleedRatePerSec = Number(
        state.activeInjuries
          .reduce((acc, inj) => acc + (inj.treated ? 0 : inj.bleedingPerSec), 0)
          .toFixed(2)
      );
      this.refreshActiveConditions(state);
      state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
    }
    this.eventBus.emit('survival:consumable_used', {
      entityId,
      consumableId: profile.id,
      itemId,
    });
    return true;
  }

  public addInjury(
    entityId: string,
    kind: InjuryKind,
    bodyZone: InjuryBodyZone,
    severity: InjurySeverity
  ): InjuryRecord | null {
    const state = this.components.get(entityId);
    if (!state) return null;

    const sevFactor = severity === 'SEVERE' ? 1.8 : severity === 'MODERATE' ? 1.2 : 0.7;
    const bleedingPerSec =
      kind === 'LACERATION' ? Number((0.45 * sevFactor).toFixed(2)) : kind === 'BURN' ? 0.15 : 0;
    const painContribution = Math.round((kind === 'FRACTURE' ? 38 : 22) * sevFactor);

    const injury: InjuryRecord = {
      id: `inj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      kind,
      bodyZone,
      severity,
      bleedingPerSec,
      painContribution,
      treated: false,
      recoveryProgress01: 0,
    };

    state.activeInjuries.push(injury);
    if (!injury.treated) {
      state.bleedRatePerSec = Number((state.bleedRatePerSec + injury.bleedingPerSec).toFixed(2));
      state.painLevel = clamp100(state.painLevel + injury.painContribution);
    }
    if (entityId === 'char_local_player') {
      this.updateLocalPlayerSurvival(0);
    } else {
      this.refreshActiveConditions(state);
      state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
    }
    return injury;
  }

  public triggerDebugCondition(
    condition: 'BLEEDING' | 'FRACTURE' | 'INTOXICATION' | 'HYPOTHERMIA' | 'INFECTION' | 'ILLNESS',
    entityId = 'char_local_player'
  ): void {
    const state = this.components.get(entityId);
    if (!state) return;

    if (condition === 'BLEEDING') {
      this.addInjury(entityId, 'LACERATION', 'ARM', 'MODERATE');
    } else if (condition === 'FRACTURE') {
      this.addInjury(entityId, 'FRACTURE', 'LEG', 'MODERATE');
    } else if (condition === 'INTOXICATION') {
      state.intoxicationLevel = clamp100(state.intoxicationLevel + 45);
    } else if (condition === 'HYPOTHERMIA') {
      state.bodyTempC = 34.6;
    } else if (condition === 'INFECTION') {
      if (entityId === 'char_local_player') {
        this.playerManager.getState().infectionExposure = clamp100(
          this.playerManager.getState().infectionExposure + 45
        );
      } else {
        state.infectionLevel = clamp100(state.infectionLevel + 45);
      }
    } else if (condition === 'ILLNESS') {
      state.illnessLevel = clamp100(state.illnessLevel + 42);
    }

    if (entityId === 'char_local_player') {
      this.updateLocalPlayerSurvival(0);
    } else {
      this.refreshActiveConditions(state);
      state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
    }
  }

  public clearAllConditionsForDebug(entityId = 'char_local_player'): void {
    const state = this.components.get(entityId);
    if (!state) return;
    state.activeInjuries = [];
    state.digestionQueue = [];
    state.bleedRatePerSec = 0;
    state.painLevel = 0;
    state.illnessLevel = 0;
    state.intoxicationLevel = 0;
    state.bodyTempC = 36.8;
    state.fatigue = 12;
    state.energy = 95;
    if (entityId === 'char_local_player') {
      const p = this.playerManager.getState();
      p.health = p.maxHealth;
      p.hunger = 92;
      p.thirst = 92;
      p.infectionExposure = 0;
      this.updateLocalPlayerSurvival(0);
    } else {
      state.infectionLevel = 0;
      this.refreshActiveConditions(state);
      state.progressivePenalties = computeProgressivePenalties(state, this.balanceConfig);
    }
  }

  public toggleShelterRest(entityId = 'char_local_player'): boolean {
    const state = this.components.get(entityId);
    if (!state) return false;
    state.isResting = !state.isResting;
    if (entityId === 'char_local_player') {
      this.updateLocalPlayerSurvival(0);
    }
    return state.isResting;
  }

  public executeSleepRecoveryPrep(entityId = 'char_local_player'): {
    success: boolean;
    hoursRested: number;
    fatigueRecovered: number;
  } {
    const state = this.components.get(entityId);
    if (!state || !state.shelterContext.inShelter || state.bleedRatePerSec > 0) {
      return { success: false, hoursRested: 0, fatigueRecovered: 0 };
    }
    state.isPreparingSleep = true;
    const beforeFatigue = state.fatigue;
    state.fatigue = Math.max(0, state.fatigue - 65);
    state.energy = clamp100(state.energy + 45);
    state.painLevel = Math.max(0, state.painLevel - 15);
    state.bodyTempC = 36.8;
    if (entityId === 'char_local_player') {
      this.playerManager.heal(25);
      this.dayNightManager.advanceHours(4.5);
      this.updateLocalPlayerSurvival(0);
    }
    state.isPreparingSleep = false;
    return {
      success: true,
      hoursRested: 4.5,
      fatigueRecovered: Math.round(beforeFatigue - state.fatigue),
    };
  }

  public applyBalancePreset(presetId: SurvivalBalancePresetId): void {
    this.activePresetId = presetId;
    this.balanceConfig = { ...SURVIVAL_BALANCE_PRESETS[presetId] };
    this.updateLocalPlayerSurvival(0);
    this.eventBus.emit('survival:balance_updated', {
      presetId,
      configId: this.balanceConfig.configId,
    });
  }

  public updateBalanceConfig(patch: Partial<SurvivalBalanceConfig>): void {
    this.balanceConfig = {
      ...this.balanceConfig,
      ...patch,
    };
    this.updateLocalPlayerSurvival(0);
    this.eventBus.emit('survival:balance_updated', {
      presetId: this.activePresetId,
      configId: this.balanceConfig.configId,
    });
  }

  public getBalanceConfig(): Readonly<SurvivalBalanceConfig> {
    return this.balanceConfig;
  }

  public getActivePresetId(): SurvivalBalancePresetId {
    return this.activePresetId;
  }

  public getConsumablesCatalog(): readonly SurvivalConsumableProfile[] {
    return SURVIVAL_CONSUMABLES_CATALOG;
  }

  public getPlayerSurvivalState(): SurvivalComponentState | undefined {
    return this.components.get('char_local_player');
  }

  public getEntitySurvivalState(entityId: string): SurvivalComponentState | undefined {
    return this.components.get(entityId);
  }

  public getAllSurvivalStates(): SurvivalComponentState[] {
    return Array.from(this.components.values());
  }

  public getArchitectureMetrics(): SurvivalArchitectureMetrics {
    const p = this.getPlayerSurvivalState();
    const snapBytes = JSON.stringify(this.captureReplicationSnapshot()).length;
    const all = this.getAllSurvivalStates();
    const categories = new Set(all.map((s) => s.category));

    return {
      trackedEntitiesCount: all.length,
      playerInShelter: p?.shelterContext.inShelter ?? false,
      playerShelterKind: p?.shelterContext.shelterKind ?? 'OPEN_AIR',
      playerBodyTempC: p?.bodyTempC ?? 36.8,
      playerTier: p?.progressivePenalties.tier ?? 'OPTIMAL',
      activeDigestionCount: p?.digestionQueue.length ?? 0,
      activeInjuryCount: p?.activeInjuries.length ?? 0,
      activeConditionCount: p?.activeConditions.length ?? 0,
      replicationSnapshotBytes: snapBytes,
      reusableAcrossArchetypes: categories.has('PLAYER') && categories.has('WILDLIFE'),
    };
  }

  public captureSaveState(): SurvivalSaveState {
    const p = this.getPlayerSurvivalState();
    return {
      schemaVersion: this.schemaVersion,
      activePresetId: this.activePresetId,
      playerSurvival: {
        energy: p?.energy ?? 92,
        fatigue: p?.fatigue ?? 8,
        painLevel: p?.painLevel ?? 0,
        illnessLevel: p?.illnessLevel ?? 0,
        intoxicationLevel: p?.intoxicationLevel ?? 0,
        bodyTempC: p?.bodyTempC ?? 36.8,
        isResting: p?.isResting ?? false,
        activeInjuries: structuredClone(p?.activeInjuries ?? []),
      },
    };
  }

  public restoreSaveState(state: SurvivalSaveState): void {
    this.syncEntityRegistry();
    if (!state) return;
    if (state.activePresetId && SURVIVAL_BALANCE_PRESETS[state.activePresetId]) {
      this.activePresetId = state.activePresetId;
      this.balanceConfig = { ...SURVIVAL_BALANCE_PRESETS[state.activePresetId] };
    }
    const p = this.getPlayerSurvivalState();
    if (p && state.playerSurvival) {
      p.energy = clamp100(state.playerSurvival.energy ?? 92);
      p.fatigue = clamp100(state.playerSurvival.fatigue ?? 8);
      p.painLevel = clamp100(state.playerSurvival.painLevel ?? 0);
      p.illnessLevel = clamp100(state.playerSurvival.illnessLevel ?? 0);
      p.intoxicationLevel = clamp100(state.playerSurvival.intoxicationLevel ?? 0);
      p.bodyTempC = state.playerSurvival.bodyTempC ?? 36.8;
      p.isResting = Boolean(state.playerSurvival.isResting);
      p.activeInjuries = Array.isArray(state.playerSurvival.activeInjuries)
        ? structuredClone(state.playerSurvival.activeInjuries)
        : [];
      this.updateLocalPlayerSurvival(0);
    }
  }

  public resetToNewSession(): void {
    this.components.clear();
    this.activePresetId = 'INTERMEDIATE_CANON';
    this.balanceConfig = { ...DEFAULT_SURVIVAL_BALANCE_CONFIG };
    this.syncEntityRegistry();
  }

  public captureReplicationSnapshot(): SurvivalReplicationSnapshot {
    const p = this.getPlayerSurvivalState();
    let conditionMask = 0;
    if (p) {
      CONDITION_BIT_ORDER.forEach((cond, idx) => {
        if (p.activeConditions.includes(cond)) {
          conditionMask |= 1 << idx;
        }
      });
    }
    return {
      entityId: p?.entityId ?? 'char_local_player',
      hunger: Math.round(p?.hunger ?? 100),
      thirst: Math.round(p?.thirst ?? 100),
      energy: Math.round(p?.energy ?? 100),
      bodyTempC: Number((p?.bodyTempC ?? 36.8).toFixed(1)),
      bleedRatePerSec: Number((p?.bleedRatePerSec ?? 0).toFixed(2)),
      painLevel: Math.round(p?.painLevel ?? 0),
      infectionLevel: Math.round(p?.infectionLevel ?? 0),
      tier: p?.progressivePenalties.tier ?? 'OPTIMAL',
      conditionMask,
    };
  }

  public applyReplicationSnapshot(snapshot: SurvivalReplicationSnapshot): void {
    const p = this.getPlayerSurvivalState();
    if (!p) return;
    p.hunger = snapshot.hunger;
    p.thirst = snapshot.thirst;
    p.energy = snapshot.energy;
    p.bodyTempC = snapshot.bodyTempC;
    p.bleedRatePerSec = snapshot.bleedRatePerSec;
    p.painLevel = snapshot.painLevel;
    p.infectionLevel = snapshot.infectionLevel;
    p.activeConditions = CONDITION_BIT_ORDER.filter(
      (_cond, idx) => (snapshot.conditionMask & (1 << idx)) !== 0
    );
    p.progressivePenalties = computeProgressivePenalties(p, this.balanceConfig);
  }
}
