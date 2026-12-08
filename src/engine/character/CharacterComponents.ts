import { FactionId, LanguageCode, PlayerMovementState } from '../types';

export type CharacterArchetypeCategory =
  | 'PLAYER'
  | 'CIVILIAN_NPC'
  | 'MERCHANT'
  | 'FACTION_MEMBER'
  | 'POLICE'
  | 'MILITARY'
  | 'INFECTED_ENEMY'
  | 'WILDLIFE'
  | 'SPECIAL_CHARACTER'
  | 'FUTURE_EXTENSIBLE';

export const ALL_CHARACTER_ARCHETYPES: readonly CharacterArchetypeCategory[] = [
  'PLAYER',
  'CIVILIAN_NPC',
  'MERCHANT',
  'FACTION_MEMBER',
  'POLICE',
  'MILITARY',
  'INFECTED_ENEMY',
  'WILDLIFE',
  'SPECIAL_CHARACTER',
  'FUTURE_EXTENSIBLE',
] as const;

export type CharacterComponentKind =
  | 'IdentityComponent'
  | 'HealthComponent'
  | 'StatsComponent'
  | 'InventoryComponent'
  | 'EquipmentComponent'
  | 'InteractionComponent'
  | 'AnimationComponent'
  | 'MovementComponent'
  | 'StaminaComponent'
  | 'ReputationComponent'
  | 'FactionComponent'
  | 'SaveComponent'
  | 'NetworkComponent'
  | 'AudioComponent'
  | 'VFXComponent';

export const ALL_CHARACTER_COMPONENT_KINDS: readonly CharacterComponentKind[] = [
  'IdentityComponent',
  'HealthComponent',
  'StatsComponent',
  'InventoryComponent',
  'EquipmentComponent',
  'InteractionComponent',
  'AnimationComponent',
  'MovementComponent',
  'StaminaComponent',
  'ReputationComponent',
  'FactionComponent',
  'SaveComponent',
  'NetworkComponent',
  'AudioComponent',
  'VFXComponent',
] as const;

export type EquipmentSlotId =
  | 'head'
  | 'torso'
  | 'legs'
  | 'backpack'
  | 'primary_weapon'
  | 'secondary_weapon'
  | 'melee_tool'
  | 'tactical_accessory';

export type CharacterLifecyclePhase =
  | 'POOLED_DORMANT'
  | 'HYDRATED'
  | 'ACTIVE'
  | 'STREAMED_OUT'
  | 'DOWNED_OR_DEAD'
  | 'RECYCLED';

export type AnimationLayerId =
  | 'BaseLocomotionLayer'
  | 'UpperBodyActionLayer'
  | 'AdditiveRecoilHitLayer'
  | 'FacialVoiceOverrideLayer';

export interface ICharacterComponent {
  readonly componentKind: CharacterComponentKind;
  readonly entityId: string;
  readonly enabled: boolean;
  onAttach(): void;
  onDetach(): void;
  onTick(deltaTime: number): void;
}

export interface IdentityComponentState {
  readonly componentKind: 'IdentityComponent';
  readonly entityId: string;
  readonly definitionId: string;
  readonly displayName: string;
  readonly category: CharacterArchetypeCategory;
  readonly isPlayerControlled: boolean;
  readonly persistentGuid: string;
}

export interface HealthComponentState {
  readonly componentKind: 'HealthComponent';
  current: number;
  max: number;
  isDead: boolean;
  invulnerable: boolean;
  bleedRatePerSec: number;
  lastDamageSource: string | null;
}

export interface StatsComponentState {
  readonly componentKind: 'StatsComponent';
  hunger: number;
  thirst: number;
  fatigue: number;
  infectionExposure: number;
  carryWeightKg: number;
  maxCarryWeightKg: number;
  baseMoveSpeed: number;
  damageMultiplier: number;
}

export interface InventoryComponentState {
  readonly componentKind: 'InventoryComponent';
  maxSlots: number;
  maxWeightKg: number;
  occupiedSlots: number;
  totalWeightKg: number;
  lootTableId: string | null;
}

export interface EquipmentComponentState {
  readonly componentKind: 'EquipmentComponent';
  slots: Record<EquipmentSlotId, string | null>;
  activeWeaponId: string;
  modularAppearanceIds: readonly string[];
}

export interface InteractionComponentState {
  readonly componentKind: 'InteractionComponent';
  interactable: boolean;
  interactionRadiusMeters: number;
  promptVerb: Record<LanguageCode, string>;
  dialogueId: string | null;
  canTrade: boolean;
}

export interface AnimationComponentState {
  readonly componentKind: 'AnimationComponent';
  animatorControllerId: string;
  activeLocomotionState: PlayerMovementState;
  blendTreeSpeedNormalized: number;
  blendTreeDirectionDeg: number;
  activeLayers: readonly AnimationLayerId[];
  ikFootPlacementEnabled: boolean;
  ikHandWeaponAimEnabled: boolean;
  rootMotionEnabled: boolean;
}

export interface MovementComponentState {
  readonly componentKind: 'MovementComponent';
  x: number;
  y: number;
  zHeight: number;
  aimAngleRad: number;
  velocityX: number;
  velocityY: number;
  isCrouching: boolean;
  isVaulting: boolean;
  canClimb: boolean;
  canSwim: boolean;
  isSwimming: boolean;
}

export interface StaminaComponentState {
  readonly componentKind: 'StaminaComponent';
  current: number;
  max: number;
  regenPerSec: number;
  exhausted: boolean;
}

export interface ReputationComponentState {
  readonly componentKind: 'ReputationComponent';
  playerStandingScore: number;
  hostileThreshold: number;
  alliedThreshold: number;
}

export interface FactionComponentState {
  readonly componentKind: 'FactionComponent';
  factionId: FactionId;
  subUnitTag: string;
  aggressionStance: 'HOSTILE' | 'NEUTRAL' | 'DEFENSIVE' | 'FRIENDLY';
}

export interface SaveComponentState {
  readonly componentKind: 'SaveComponent';
  saveSchemaVersion: number;
  lastSavedSectorKey: string;
  persistAcrossStreams: boolean;
}

export interface NetworkComponentState {
  readonly componentKind: 'NetworkComponent';
  netId: number;
  ownerAuthority: 'LOCAL' | 'SERVER_AI' | 'REMOTE_CLIENT';
  snapshotChannel: string;
  lastSnapshotBytes: number;
}

export interface AudioComponentState {
  readonly componentKind: 'AudioComponent';
  footstepSurfaceTag: 'asphalt' | 'sand' | 'wood' | 'water' | 'stone';
  voiceProfileId: string;
  acousticRangeMeters: number;
}

export interface VFXComponentState {
  readonly componentKind: 'VFXComponent';
  activeEffectIds: readonly string[];
  surfaceImpactPreset: string;
  muzzleOrFootDustEnabled: boolean;
}

export interface CharacterProfile {
  readonly profileId: string;
  readonly category: CharacterArchetypeCategory;
  readonly label: Record<LanguageCode, string>;
  readonly defaultFaction: FactionId;
  readonly maxHealth: number;
  readonly maxStamina: number;
  readonly baseMoveSpeed: number;
  readonly maxCarryWeightKg: number;
  readonly maxInventorySlots: number;
  readonly animatorControllerId: string;
  readonly supportsSurvivalMetabolism: boolean;
  readonly supportsVaultAndClimb: boolean;
  readonly supportsSwimming: boolean;
}

export interface CharacterDefinition {
  readonly definitionId: string;
  readonly profileId: string;
  readonly archetypeCode: string;
  readonly defaultDisplayName: string;
  readonly subUnitTag: string;
  readonly requiredComponents: readonly CharacterComponentKind[];
  readonly defaultEquipment: Partial<Record<EquipmentSlotId, string | null>>;
  readonly modularAppearanceIds: readonly string[];
  readonly voiceProfileId: string;
  readonly canTrade: boolean;
  readonly dialogueId: string | null;
}

export interface CharacterComponentBundle {
  identity: IdentityComponentState;
  health: HealthComponentState;
  stats: StatsComponentState;
  inventory: InventoryComponentState;
  equipment: EquipmentComponentState;
  interaction: InteractionComponentState;
  animation: AnimationComponentState;
  movement: MovementComponentState;
  stamina: StaminaComponentState;
  reputation: ReputationComponentState;
  faction: FactionComponentState;
  save: SaveComponentState;
  network: NetworkComponentState;
  audio: AudioComponentState;
  vfx: VFXComponentState;
}
