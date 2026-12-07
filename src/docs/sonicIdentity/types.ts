export type SonicPartId =
  | 'sim_part_1_dna_palette'
  | 'sim_part_2_music_motifs'
  | 'sim_part_3_regions_cast'
  | 'sim_part_4_nature_spaces'
  | 'sim_part_5_machines_mobility'
  | 'sim_part_6_emotions_silence'
  | 'sim_part_7_longevity_brand'
  | 'sim_part_8_coherence_manifesto';

export interface SonicIdentityPartMeta {
  readonly id: SonicPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface SonicIdentityChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SonicPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly emotionalIntent: string;
  readonly soughtIdentity: string;
  readonly mandatoryPrinciples: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly consistencyRules: readonly string[];
  readonly risks: string;
  readonly approvalCriteria: readonly string[];
  readonly crossBibleAlignment: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface InstrumentationLawEntry {
  readonly id: string;
  readonly tier: 'Principal' | 'Secundaria' | 'Prohibida / Restringida';
  readonly instrumentOrSource: string;
  readonly sonicRole: string;
  readonly timbreRules: string;
  readonly contextBoundary: string;
}

export interface CharacterSonicSignature {
  readonly id: string;
  readonly character: string;
  readonly factionOrRole: string;
  readonly musicalColor: string;
  readonly personalFoleyAndVoiceTone: string;
  readonly acousticPresence: string;
}

export interface EmotionalSoundFamilyEntry {
  readonly id: string;
  readonly familyOrState: string;
  readonly coreEmotion: string;
  readonly primaryElements: string;
  readonly forbiddenPatterns: string;
  readonly silhouetteRule: string;
}

export interface SonicDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly brandProtectionImpact: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface SonicGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly pillar: 'ADN y Timbre' | 'Paisaje y Espacio' | 'Psicología y Silencio' | 'Marca y Gobernanza';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface SonicDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly version: string;
  readonly status: string;
  readonly precedenceRank: string;
  readonly releaseDate: string;
  readonly coreMotto: string;
  readonly nonRedundancyRule: string;
  readonly complementaryBoundary: string;
  readonly authoringRoles: readonly string[];
  readonly masterReferences: readonly string[];
  readonly tenYearPillars: readonly string[];
}
