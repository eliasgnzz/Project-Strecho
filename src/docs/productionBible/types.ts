export type ProductionPartId =
  | 'pr_part_1_vision_org'
  | 'pr_part_2_governance_control'
  | 'pr_part_3_roadmap_milestones'
  | 'pr_part_4_liveops_resources'
  | 'pr_part_5_pipeline_tools_cicd'
  | 'pr_part_6_quality_coordination'
  | 'pr_part_7_evolution_adrs_glossary';

export interface ProductionBiblePartMeta {
  readonly id: ProductionPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface ProductionBibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: ProductionPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objectives: readonly string[];
  readonly responsibilities: readonly string[];
  readonly processes: readonly string[];
  readonly mandatoryStandards: readonly string[];
  readonly workflows: readonly string[];
  readonly dependencies: readonly string[];
  readonly risks: string;
  readonly mitigationStrategies: string;
  readonly approvalCriteria: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly bibleRelations: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface StudioRaciRow {
  readonly id: string;
  readonly processOrGate: string;
  readonly production: 'R' | 'A' | 'C' | 'I';
  readonly design: 'R' | 'A' | 'C' | 'I';
  readonly engineering: 'R' | 'A' | 'C' | 'I';
  readonly art: 'R' | 'A' | 'C' | 'I';
  readonly narrative: 'R' | 'A' | 'C' | 'I';
  readonly audio: 'R' | 'A' | 'C' | 'I';
  readonly qa: 'R' | 'A' | 'C' | 'I';
  readonly liveOps: 'R' | 'A' | 'C' | 'I';
}

export interface ProductionMilestoneGate {
  readonly id: string;
  readonly code: string;
  readonly stage: string;
  readonly primaryGoal: string;
  readonly exitCriteria: string;
  readonly platformScope: string;
  readonly gateSignOffOwners: string;
}

export interface FiveYearProductionCadence {
  readonly id: string;
  readonly yearLabel: string;
  readonly majorExpansion: string;
  readonly studioFocus: string;
  readonly seasonalAndEventRhythm: string;
  readonly technicalAndQualityGate: string;
}

export interface ProductionDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly productionImpact: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface ProductionNamingConvention {
  readonly prefix: string;
  readonly domain: string;
  readonly pattern: string;
  readonly example: string;
  readonly owner: string;
}

export interface ProductionGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly area: 'Organización y Gobierno' | 'Hitos y Releases' | 'Pipeline y CI/CD' | 'Live Ops y Riesgos';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface ProductionDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly version: string;
  readonly status: string;
  readonly precedenceRank: string;
  readonly releaseDate: string;
  readonly nonRedundancyBoundary: string;
  readonly authoringRoles: readonly string[];
  readonly masterReferences: readonly string[];
  readonly tenProductionPillars: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
