import { CharacterArchetypeCategory } from '../character/CharacterComponents';
import { DayPhase, LanguageCode, WeatherCondition } from '../types';

export type SurvivalTier = 'OPTIMAL' | 'STRESSED' | 'IMPAIRED' | 'CRITICAL';

export type InjuryKind = 'LACERATION' | 'FRACTURE' | 'BURN' | 'SPRAIN';
export type InjuryBodyZone = 'HEAD' | 'TORSO' | 'ARM' | 'LEG';
export type InjurySeverity = 'MINOR' | 'MODERATE' | 'SEVERE';

export type AlteredConditionId =
  | 'BLEEDING'
  | 'HYPOTHERMIA'
  | 'HYPERTHERMIA'
  | 'INFECTION'
  | 'INTOXICATION'
  | 'ILLNESS'
  | 'EXHAUSTION'
  | 'OVERWEIGHT';

export type ConsumableKind = 'FOOD' | 'DRINK' | 'MEDICATION' | 'MEDKIT';
export type ShelterKind =
  | 'OPEN_AIR'
  | 'CAMPFIRE_AURA'
  | 'STRUCTURAL_SHELTER'
  | 'SAFE_BASE_OUTPOST';

export interface InjuryRecord {
  readonly id: string;
  readonly kind: InjuryKind;
  readonly bodyZone: InjuryBodyZone;
  severity: InjurySeverity;
  bleedingPerSec: number;
  painContribution: number;
  treated: boolean;
  recoveryProgress01: number;
}

export interface DigestionSlot {
  readonly consumableId: string;
  remainingSeconds: number;
  readonly totalSeconds: number;
  readonly hungerPerSec: number;
  readonly thirstPerSec: number;
  readonly energyPerSec: number;
  readonly healthRegenPerSec: number;
}

export interface ShelterThermalContext {
  inShelter: boolean;
  shelterKind: ShelterKind;
  ambientTempC: number;
  effectiveFeelsLikeC: number;
  protectionBonusC: number;
  windChillDeltaC: number;
  wetFactor01: number;
}

export interface EquipmentThermalProtection {
  insulationRating01: number;
  waterproofRating01: number;
  carryCapacityBonusKg: number;
  protectiveGearTag: string;
}

export interface ProgressivePenaltyState {
  tier: SurvivalTier;
  moveSpeedMultiplier: number;
  staminaRegenMultiplier: number;
  carryCapacityRatio: number;
  effectiveMaxCarryKg: number;
  aimStabilityPenalty01: number;
  nonFatalVitalFloorActive: boolean;
}

export interface SurvivalBalanceConfig {
  readonly configId: string;
  readonly presetName: string;
  readonly hungerDecayPerSec: number;
  readonly thirstDecayPerSec: number;
  readonly fatigueGainSprintPerSec: number;
  readonly fatigueRecoveryRestPerSec: number;
  readonly digestionDurationSec: number;
  readonly baseCarryCapacityKg: number;
  readonly overweightSoftRatio: number;
  readonly overweightHardRatio: number;
  readonly baseComfortTempC: number;
  readonly hypothermiaThresholdC: number;
  readonly hyperthermiaThresholdC: number;
  readonly naturalHealThreshold01: number;
  readonly bleedDamageMultiplier: number;
  readonly painSuppressionFloor01: number;
  readonly accessibilityStressReliefMultiplier: number;
  readonly npcMetabolismScale: number;
  readonly wildlifeMetabolismScale: number;
}

export interface SurvivalConsumableProfile {
  readonly id: string;
  readonly linkedItemId: string;
  readonly kind: ConsumableKind;
  readonly name: Record<LanguageCode, string>;
  readonly description: Record<LanguageCode, string>;
  readonly hungerRestore: number;
  readonly thirstRestore: number;
  readonly energyRestore: number;
  readonly immediateHealthRestore: number;
  readonly slowHealRatePerSec: number;
  readonly digestionDurationSec: number;
  readonly painReduction: number;
  readonly stopsBleeding: boolean;
  readonly treatsFractureOrSprain: boolean;
  readonly infectionCure: number;
  readonly illnessCure: number;
  readonly intoxicationCure: number;
  readonly intoxicationRisk01: number;
}

export interface AlteredConditionDescriptor {
  readonly id: AlteredConditionId;
  readonly label: Record<LanguageCode, string>;
  readonly symptomSummary: Record<LanguageCode, string>;
  readonly primaryTreatment: Record<LanguageCode, string>;
  readonly severityColor: string;
}

export interface SurvivalComponentState {
  readonly entityId: string;
  readonly category: CharacterArchetypeCategory;
  readonly supportsMetabolism: boolean;
  hunger: number;
  thirst: number;
  energy: number;
  fatigue: number;
  health: number;
  maxHealth: number;
  bleedRatePerSec: number;
  painLevel: number;
  infectionLevel: number;
  illnessLevel: number;
  intoxicationLevel: number;
  bodyTempC: number;
  restReadiness01: number;
  isResting: boolean;
  isPreparingSleep: boolean;
  carryWeightKg: number;
  activeInjuries: InjuryRecord[];
  digestionQueue: DigestionSlot[];
  activeConditions: AlteredConditionId[];
  shelterContext: ShelterThermalContext;
  equipmentProtection: EquipmentThermalProtection;
  progressivePenalties: ProgressivePenaltyState;
  lastTelemetryTick: number;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function clamp100(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function computeAmbientTemperatureC(
  dayPhase: DayPhase,
  weather: WeatherCondition,
  weatherIntensity: number,
  worldY: number,
  isInWater: boolean
): { ambientTempC: number; windChillDeltaC: number; wetFactor01: number } {
  const phaseBaseC =
    dayPhase === 'DAY'
      ? 24.5
      : dayPhase === 'DAWN'
      ? 16.5
      : dayPhase === 'DUSK'
      ? 18.0
      : 10.5;

  // Northern Alcornocales/Tarifa ridge slightly cooler, Gibraltar/Ceuta strait breezy
  const altitudeOffset = worldY < 900 ? -2.2 : 0.4;
  const weatherOffset =
    weather === 'CLEAR'
      ? 2.0
      : weather === 'OVERCAST'
      ? -1.2
      : weather === 'FOG'
      ? -2.8
      : weather === 'RAIN'
      ? -4.5 * weatherIntensity
      : -7.2 * weatherIntensity;

  const windChillDeltaC =
    weather === 'STORM'
      ? -4.5 * weatherIntensity
      : weather === 'RAIN'
      ? -2.0 * weatherIntensity
      : weather === 'FOG'
      ? -0.8
      : 0;

  const wetFactor01 = isInWater
    ? 1.0
    : weather === 'STORM'
    ? clamp01(0.65 * weatherIntensity)
    : weather === 'RAIN'
    ? clamp01(0.45 * weatherIntensity)
    : 0;

  const ambientTempC = Number((phaseBaseC + altitudeOffset + weatherOffset).toFixed(1));
  return { ambientTempC, windChillDeltaC, wetFactor01 };
}

export function computeSurvivalTier(state: SurvivalComponentState): SurvivalTier {
  const minCoreVital = Math.min(state.hunger, state.thirst, state.energy);
  const maxThreat = Math.max(
    state.painLevel,
    state.infectionLevel,
    state.illnessLevel,
    state.intoxicationLevel,
    state.bleedRatePerSec * 20
  );

  if (state.health < 30 || minCoreVital < 15 || maxThreat >= 70 || state.bodyTempC < 34.8) {
    return 'CRITICAL';
  }
  if (state.health < 55 || minCoreVital < 35 || maxThreat >= 42 || state.bodyTempC < 35.6) {
    return 'IMPAIRED';
  }
  if (state.health < 80 || minCoreVital < 65 || maxThreat >= 18 || state.activeConditions.length > 0) {
    return 'STRESSED';
  }
  return 'OPTIMAL';
}

export function computeProgressivePenalties(
  state: SurvivalComponentState,
  config: SurvivalBalanceConfig
): ProgressivePenaltyState {
  const effectiveMaxCarryKg =
    config.baseCarryCapacityKg + state.equipmentProtection.carryCapacityBonusKg;
  const carryCapacityRatio =
    effectiveMaxCarryKg > 0 ? Number((state.carryWeightKg / effectiveMaxCarryKg).toFixed(2)) : 0;

  const tier = computeSurvivalTier(state);

  let moveSpeedMultiplier = 1.0;
  let staminaRegenMultiplier = 1.0;
  let aimStabilityPenalty01 = 0;

  // Carry-weight progressive curves (soft penalty -> heavy -> encumbered)
  if (carryCapacityRatio > config.overweightHardRatio) {
    moveSpeedMultiplier *= 0.62;
    staminaRegenMultiplier *= 0.55;
  } else if (carryCapacityRatio > config.overweightSoftRatio) {
    const t =
      (carryCapacityRatio - config.overweightSoftRatio) /
      Math.max(0.05, config.overweightHardRatio - config.overweightSoftRatio);
    moveSpeedMultiplier *= 1.0 - t * 0.25;
    staminaRegenMultiplier *= 1.0 - t * 0.3;
  }

  // Fatigue & Injury progressive penalties
  if (state.fatigue > 60) {
    staminaRegenMultiplier *= Math.max(0.45, 1 - (state.fatigue - 60) / 100);
  }
  if (state.painLevel > 25) {
    aimStabilityPenalty01 = clamp01((state.painLevel - 25) / 100);
    moveSpeedMultiplier *= Math.max(0.76, 1 - state.painLevel / 420);
  }
  if (state.activeInjuries.some((inj) => inj.bodyZone === 'LEG' && !inj.treated)) {
    moveSpeedMultiplier *= 0.82;
  }

  // Hunger/Thirst progressive non-fatal penalties
  if (state.thirst < 30) {
    staminaRegenMultiplier *= 0.72;
  }
  if (state.hunger < 25) {
    moveSpeedMultiplier *= 0.9;
  }

  const nonFatalVitalFloorActive = state.hunger <= 5 || state.thirst <= 5;

  return {
    tier,
    moveSpeedMultiplier: Number(Math.max(0.45, moveSpeedMultiplier).toFixed(2)),
    staminaRegenMultiplier: Number(Math.max(0.3, staminaRegenMultiplier).toFixed(2)),
    carryCapacityRatio,
    effectiveMaxCarryKg,
    aimStabilityPenalty01: Number(aimStabilityPenalty01.toFixed(2)),
    nonFatalVitalFloorActive,
  };
}
