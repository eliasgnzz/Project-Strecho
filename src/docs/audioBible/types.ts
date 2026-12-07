export type AudioPartId =
  | 'au_part_1_vision_identity'
  | 'au_part_2_music_adaptive'
  | 'au_part_3_world_soundscapes'
  | 'au_part_4_foley_combat_vehicles'
  | 'au_part_5_mix_spatial_comms'
  | 'au_part_6_radio_voice_ui'
  | 'au_part_7_optimization_pipeline'
  | 'au_part_8_liveops_governance';

export interface AudioBiblePartMeta {
  readonly id: AudioPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface AudioBibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: AudioPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objectives: readonly string[];
  readonly artisticIntent: string;
  readonly emotionalIntent: string;
  readonly mandatoryRules: readonly string[];
  readonly qualityStandards: readonly string[];
  readonly gameplayIntegration: string;
  readonly narrativeIntegration: string;
  readonly artIntegration: string;
  readonly technicalIntegration: string;
  readonly gdbDependencies: readonly string[];
  readonly tbDependencies: readonly string[];
  readonly abDependencies: readonly string[];
  readonly nbDependencies: readonly string[];
  readonly affectedBiblesOnChange: readonly string[];
  readonly risks: string;
  readonly mitigationStrategies: string;
  readonly approvalCriteria: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface MusicalLeitmotifSpec {
  readonly id: string;
  readonly code: string;
  readonly subject: string;
  readonly tonalCenter: string;
  readonly instrumentation: string;
  readonly emotionalArc: string;
  readonly adaptiveVariations: string;
}

export interface FactionSonicIdentity {
  readonly id: string;
  readonly faction: string;
  readonly sonicPalette: string;
  readonly percussionAndRhythm: string;
  readonly foleyAndRadioSignature: string;
  readonly combatStinger: string;
}

export interface RegionSoundscapeProfile {
  readonly id: string;
  readonly region: string;
  readonly releasePhase: 'Lanzamiento Base' | 'Expansión Anual';
  readonly keyBedLayers: string;
  readonly spotEmitters: string;
  readonly acousticCharacter: string;
  readonly recognitionSignature: string;
}

export interface DynamicMixBusSpec {
  readonly busName: string;
  readonly parentBus: string;
  readonly defaultLufsTarget: string;
  readonly sidechainTriggers: string;
  readonly duckingBehavior: string;
  readonly voiceLimitMobile: string;
}

export interface RadioStationSpec {
  readonly id: string;
  readonly frequencyOrName: string;
  readonly factionAffiliation: string;
  readonly programmingFocus: string;
  readonly sonicProcessing: string;
}

export interface AudioDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly sonicConsequences: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface AudioNamingConvention {
  readonly prefix: string;
  readonly category: string;
  readonly pattern: string;
  readonly example: string;
  readonly folderPath: string;
}

export interface AudioGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly discipline: 'Diseño Sonoro' | 'Música Adaptativa' | 'Ingeniería de Audio' | 'Voz y Radio' | 'Mix & QA';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface AudioDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly version: string;
  readonly status: string;
  readonly precedenceRank: string;
  readonly releaseDate: string;
  readonly authoringRoles: readonly string[];
  readonly masterReferences: readonly string[];
  readonly coreSonicPhilosophy: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
