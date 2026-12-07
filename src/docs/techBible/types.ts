export type TechPartId =
  | 'tb_part_1_vision'
  | 'tb_part_2_project_core'
  | 'tb_part_3_world_data'
  | 'tb_part_4_gameplay_systems'
  | 'tb_part_5_vehicles_physics'
  | 'tb_part_6_render_platforms'
  | 'tb_part_7_audio_online'
  | 'tb_part_8_security_liveops'
  | 'tb_part_9_pipelines_qa'
  | 'tb_part_10_evolution_glossary';

export interface TechBiblePartMeta {
  readonly id: TechPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface TechBibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: TechPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objective: string;
  readonly architecture: string;
  readonly diagramAscii?: string;
  readonly responsibilities: readonly string[];
  readonly dependencies: readonly string[];
  readonly dataFlow: string;
  readonly mandatoryRules: readonly string[];
  readonly implementationStandards: readonly string[];
  readonly bestPractices: readonly string[];
  readonly commonMistakes: readonly string[];
  readonly advantages: readonly string[];
  readonly limitations: readonly string[];
  readonly impactOnOtherAreas: string;
  readonly maintenanceCriteria: string;
  readonly practicalExample: string;
  readonly technicalRisks: string;
  readonly mitigationStrategies: string;
  readonly gdbRelations: readonly string[];
  readonly crossReferences: readonly string[];
}

export interface ArchitectureDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'ACEPTADA' | 'OBLIGATORIA' | 'EN EVOLUCIÓN';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly relatedChapters: readonly number[];
}

export interface SystemDependencyRow {
  readonly systemId: string;
  readonly phase: string;
  readonly directDependencies: readonly string[];
  readonly publishedEvents: readonly string[];
  readonly subscribedEvents: readonly string[];
  readonly memoryAndThreadBudget: string;
}

export interface TechGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly domain: string;
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface TechDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly version: string;
  readonly status: string;
  readonly masterReference: string;
  readonly targetEngine: string;
  readonly targetPlatforms: readonly string[];
  readonly authoringRoles: readonly string[];
  readonly maintenanceNorms: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
  }>;
}
