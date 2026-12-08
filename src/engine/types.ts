/**
 * PROJECT ESTRECHO — Core Architectural Contracts (v1.1)
 * -----------------------------------------------------------------------------
 * Defines engine-wide interfaces for decoupled subsystems, deterministic ticks,
 * save-state serialization, combat, survival RPG state, and multiplayer replication.
 */

export enum EngineLifecycleState {
  BOOTING = 'BOOTING',
  MAIN_MENU = 'MAIN_MENU',
  LOADING = 'LOADING',
  IN_GAME = 'IN_GAME',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
  EXIT_STANDBY = 'EXIT_STANDBY',
}

export enum SystemInitPhase {
  FOUNDATION = 0,
  PLATFORM = 1,
  SIMULATION = 2,
  DOMAIN = 3,
}

export enum NetworkAuthorityMode {
  LOCAL = 'LOCAL',
  HOST = 'HOST',
  CLIENT = 'CLIENT',
}

export interface TickContext {
  readonly deltaTime: number;
  readonly unscaledDeltaTime: number;
  readonly tickCount: number;
  readonly authority: NetworkAuthorityMode;
  readonly isPaused: boolean;
}

export interface Disposable {
  dispose(): void;
}

export interface ISystem {
  readonly systemId: string;
  readonly phase: SystemInitPhase;
  readonly version: string;
  readonly dependencies: readonly string[];

  initialize(): Promise<void> | void;
  update?(context: TickContext): void;
  shutdown(): Promise<void> | void;
}

export interface ISaveable<TState = unknown> {
  readonly saveKey: string;
  readonly schemaVersion: number;

  captureSaveState(): TState;
  restoreSaveState(state: TState, fromVersion: number): void;
  resetToNewSession(seed?: string): void;
}

export interface IReplicable<TSnapshot = unknown> {
  readonly replicationChannel: string;
  captureReplicationSnapshot(): TSnapshot;
  applyReplicationSnapshot(snapshot: TSnapshot): void;
}

export type LanguageCode = 'es' | 'en';
export type HudScale = 'small' | 'normal' | 'large';
export type ColorblindMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type QualityPreset = 'low' | 'medium' | 'high' | 'ultra';

export interface GraphicsSettings {
  resolutionScale: number;
  shadowQuality: QualityPreset;
  viewDistance: QualityPreset;
  antiAliasing: 'off' | 'fxaa' | 'taa';
  frameRateLimit: 30 | 60 | 120 | 144 | 0;
  displayMode: 'windowed' | 'borderless' | 'fullscreen';
}

export interface AudioSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  ambientVolume: number;
  spatialAudio: boolean;
  muted: boolean;
}

export interface ControlSettings {
  mouseSensitivity: number;
  invertY: boolean;
  bindings: Record<InputAction, string>;
}

export interface AccessibilitySettings {
  hudScale: HudScale;
  highContrast: boolean;
  reducedMotion: boolean;
  subtitlesEnabled: boolean;
  colorblindMode: ColorblindMode;
}

export interface GameSettings {
  schemaVersion: number;
  language: LanguageCode;
  graphics: GraphicsSettings;
  audio: AudioSettings;
  controls: ControlSettings;
  accessibility: AccessibilitySettings;
}

export type PlayerMovementState =
  | 'IDLE'
  | 'WALK'
  | 'SPRINT'
  | 'CROUCH_IDLE'
  | 'CROUCH_WALK'
  | 'AIRBORNE_JUMP'
  | 'VAULT_CLIMB'
  | 'IN_VEHICLE'
  | 'DEAD';

export type InputAction =
  | 'PAUSE_MENU'
  | 'TOGGLE_INVENTORY'
  | 'TOGGLE_QUESTS'
  | 'TOGGLE_MAP'
  | 'TOGGLE_PLAYER_STATUS'
  | 'TOGGLE_BUILDING'
  | 'QUICK_SAVE'
  | 'INTERACT'
  | 'RELOAD'
  | 'FLASHLIGHT'
  | 'MOVE_FORWARD'
  | 'MOVE_BACKWARD'
  | 'MOVE_LEFT'
  | 'MOVE_RIGHT'
  | 'SPRINT'
  | 'CROUCH'
  | 'JUMP';

export type InputContext = 'MENU' | 'GAMEPLAY' | 'UI_PANEL' | 'REBINDING';

export type UIPanelId =
  | 'inventory'
  | 'quests'
  | 'map'
  | 'player_status'
  | 'notifications'
  | 'dialogue'
  | 'trade'
  | 'building'
  | 'liveops';

export type DayPhase = 'DAWN' | 'DAY' | 'DUSK' | 'NIGHT';
export type WeatherCondition = 'CLEAR' | 'OVERCAST' | 'FOG' | 'RAIN' | 'STORM';

export type FactionId = 'guardia' | 'hermandad' | 'cartel' | 'infected' | 'wildlife' | 'player';

export type ItemCategory = 'weapon' | 'ammo' | 'medical' | 'food' | 'resource' | 'fuel';

export interface ItemDefinition {
  id: string;
  name: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  category: ItemCategory;
  weightKg: number;
  maxStack: number;
  baseValue: number;
  healAmount?: number;
  hungerRestore?: number;
  thirstRestore?: number;
  infectionCure?: number;
  weaponId?: string;
}

export interface WeaponDefinition {
  id: string;
  itemId: string;
  name: Record<LanguageCode, string>;
  kind: 'melee' | 'pistol' | 'shotgun' | 'rifle' | 'sniper';
  damage: number;
  fireRateMs: number;
  magazineSize: number;
  reloadTimeMs: number;
  ammoItemId: string | null;
  pellets: number;
  spreadRad: number;
  range: number;
  projectileSpeed: number;
  noiseRadius: number;
}

export interface CraftingRecipeDefinition {
  id: string;
  outputItemId: string;
  outputQuantity: number;
  ingredients: Array<{ itemId: string; quantity: number }>;
  requiresCampfire?: boolean;
}

export interface BuildingBlueprintDefinition {
  id: string;
  name: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  kind: 'campfire' | 'barricade' | 'wall' | 'turret' | 'storage' | 'beacon';
  maxHealth: number;
  radius: number;
  blocksMovement: boolean;
  cost: Array<{ itemId: string; quantity: number }>;
}

export interface FactionDefinition {
  id: FactionId;
  name: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  color: string;
}

export interface NotificationEntry {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'alert';
  timestamp: number;
  sourceSystem: string;
}

export interface SaveSlotMetadata {
  slotId: string;
  slotName: string;
  createdAt: string;
  updatedAt: string;
  playTimeSeconds: number;
  worldSeed: string;
  authorityMode: NetworkAuthorityMode;
  dayCount: number;
  timeOfDayHours: number;
  weather: WeatherCondition;
  engineVersion: string;
  schemaVersion: number;
}

export interface SaveGamePayload {
  metadata: SaveSlotMetadata;
  subsystems: Record<string, { schemaVersion: number; data: unknown }>;
  checksum: string;
}

export type SectorLifecyclePhase = 'UNLOADED' | 'QUEUED' | 'LOADING' | 'READY' | 'UNLOADING';

export interface ISectorStreamable {
  readonly sectorKey: string;
  readonly gridX: number;
  readonly gridZ: number;
  readonly lifecyclePhase: SectorLifecyclePhase;
  onSectorLoadRequested(): Promise<void> | void;
  onSectorActivated(): void;
  onSectorUnloadRequested(): Promise<void> | void;
}

export interface EngineEventMap {
  'engine:lifecycle_changed': {
    previous: EngineLifecycleState;
    current: EngineLifecycleState;
  };
  'engine:system_initialized': {
    systemId: string;
    phase: SystemInitPhase;
  };
  'engine:error': {
    systemId: string;
    message: string;
    recoverable: boolean;
  };
  'settings:updated': {
    settings: GameSettings;
    changedSection?: keyof GameSettings | 'all';
  };
  'input:action_triggered': {
    action: InputAction;
    context: InputContext;
    key: string;
  };
  'input:context_changed': {
    previous: InputContext;
    current: InputContext;
  };
  'input:rebind_completed': {
    action: InputAction;
    newKey: string;
  };
  'save:completed': {
    slotId: string;
    metadata: SaveSlotMetadata;
  };
  'save:loaded': {
    slotId: string;
    metadata: SaveSlotMetadata;
  };
  'save:deleted': {
    slotId: string;
  };
  'world:initialized': {
    seed: string;
    authority: NetworkAuthorityMode;
  };
  'world:sector_requested': {
    sectorX: number;
    sectorZ: number;
  };
  'streaming:quadrant_state_changed': {
    sectorKey: string;
    previous: SectorLifecyclePhase;
    current: SectorLifecyclePhase;
    reason: 'ring' | 'predictive' | 'hysteresis_unload' | 'manual_debug';
  };
  'streaming:region_changed': {
    sectorKey: string;
    regionId: string;
    regionName: string;
  };
  'streaming:budget_warning': {
    profileId: string;
    metric: 'ram' | 'vram' | 'concurrent_loads';
    currentValue: number;
    budgetLimit: number;
  };
  'streaming:debug_toggled': {
    enabled: boolean;
  };
  'world:poi_discovered': {
    poiId: string;
    name: string;
  };
  'world:loot_collected': {
    crateId: string;
    items: Array<{ itemId: string; quantity: number }>;
  };
  'time:phase_changed': {
    previous: DayPhase;
    current: DayPhase;
    dayCount: number;
  };
  'weather:changed': {
    previous: WeatherCondition;
    current: WeatherCondition;
    intensity: number;
  };
  'player:spawned': {
    playerId: string;
    authority: NetworkAuthorityMode;
  };
  'player:vitals_changed': {
    health: number;
    stamina: number;
    hunger: number;
    thirst: number;
  };
  'player:state_changed': {
    previous: PlayerMovementState;
    current: PlayerMovementState;
  };
  'player:hotbar_changed': {
    slot: number | null;
    weaponId: string | null;
  };
  'player:died': {
    cause: string;
    daysSurvived: number;
  };
  'inventory:schema_ready': {
    containerId: string;
    maxSlots: number;
  };
  'inventory:updated': {
    containerId: string;
  };
  'inventory:item_added': {
    itemId: string;
    quantity: number;
  };
  'crafting:completed': {
    recipeId: string;
    outputItemId: string;
    quantity: number;
  };
  'combat:weapon_fired': {
    shooterId: string;
    weaponId: string;
    x: number;
    y: number;
    angle: number;
    noiseRadius: number;
  };
  'combat:entity_killed': {
    entityId: string;
    archetypeId: string;
    faction: FactionId;
    killerId: string;
    x: number;
    y: number;
  };
  'vehicle:state_changed': {
    vehicleId: string | null;
    occupied: boolean;
  };
  'building:placed': {
    structureId: string;
    blueprintId: string;
    x: number;
    y: number;
  };
  'faction:reputation_changed': {
    factionId: FactionId;
    delta: number;
    newValue: number;
  };
  'quest:registry_ready': {
    registeredCount: number;
  };
  'quest:updated': {
    questId: string;
    status: string;
  };
  'dialogue:started': {
    npcId: string;
  };
  'trade:opened': {
    npcId: string;
    factionId: FactionId;
  };
  'ai:director_ready': {
    tickBudgetMs: number;
  };
  'ui:panel_toggled': {
    panelId: UIPanelId | null;
    previousPanelId: UIPanelId | null;
  };
  'ui:notification_pushed': NotificationEntry;
  'ui:notifications_cleared': { count: number };
  'liveops:world_event_changed': { eventId: string | null };
  'liveops:state_updated': {
    passLevel: number;
    farosBalance: number;
    loyaltyStreakDays: number;
  };
  'quality:gates_evaluated': {
    sprintId: 'SPRINT_0' | 'SPRINT_1' | 'SPRINT_2' | 'SPRINT_3' | 'SPRINT_4';
    overallPassed: boolean;
    passedGates: number;
    totalGates: number;
  };
  'character:component_updated': {
    entityId: string;
    componentKind: string;
    summary: string;
  };
  'survival:state_updated': {
    entityId: string;
    tier: 'OPTIMAL' | 'STRESSED' | 'IMPAIRED' | 'CRITICAL';
    bodyTempC: number;
    inShelter: boolean;
  };
  'survival:condition_changed': {
    entityId: string;
    conditionId: string;
    active: boolean;
  };
  'survival:consumable_used': {
    entityId: string;
    consumableId: string;
    itemId: string;
  };
  'survival:balance_updated': {
    presetId: string;
    configId: string;
  };
}

export type EngineEventName = keyof EngineEventMap;
