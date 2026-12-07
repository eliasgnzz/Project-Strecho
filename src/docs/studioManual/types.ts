export type StudioPartId =
  | 'sm_part_1_constitution_org'
  | 'sm_part_2_knowledge_comms_governance'
  | 'sm_part_3_ethics_ip_ai_assets'
  | 'sm_part_4_people_growth_audits'
  | 'sm_part_5_adrs_traceability_glossary';

export interface StudioManualPartMeta {
  readonly id: StudioPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface StudioManualChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: StudioPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objectives: readonly string[];
  readonly principles: readonly string[];
  readonly mandatoryRules: readonly string[];
  readonly responsibilities: readonly string[];
  readonly processes: readonly string[];
  readonly standards: readonly string[];
  readonly risks: string;
  readonly mitigationStrategies: string;
  readonly complianceCriteria: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly bibleRelations: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface StudioOrgRaciRow {
  readonly id: string;
  readonly governanceProcess: string;
  readonly ceoStudio: 'R' | 'A' | 'C' | 'I';
  readonly peopleHr: 'R' | 'A' | 'C' | 'I';
  readonly creative: 'R' | 'A' | 'C' | 'I';
  readonly tech: 'R' | 'A' | 'C' | 'I';
  readonly artNarrAudio: 'R' | 'A' | 'C' | 'I';
  readonly production: 'R' | 'A' | 'C' | 'I';
  readonly qaLiveOps: 'R' | 'A' | 'C' | 'I';
  readonly securityLegal: 'R' | 'A' | 'C' | 'I';
}

export interface ContinuousImprovementStage {
  readonly id: string;
  readonly stepOrder: number;
  readonly stage: string;
  readonly cadence: string;
  readonly mechanism: string;
  readonly accountableOwner: string;
  readonly outputArtifact: string;
}

export interface TenYearStudioEvolutionPhase {
  readonly id: string;
  readonly horizon: string;
  readonly studioStage: string;
  readonly organizationalFocus: string;
  readonly talentAndCultureGoal: string;
  readonly documentationAndGovernanceGate: string;
}

export interface StudioDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly studioImpact: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface StudioNamingConvention {
  readonly prefix: string;
  readonly domain: string;
  readonly pattern: string;
  readonly example: string;
  readonly owner: string;
}

export interface StudioGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly area: 'Constitución y Gobierno' | 'Cultura y Talento' | 'Seguridad, IP e IA' | 'Mejora y Escalado 10 Años';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface StudioManualControl {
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
  readonly fifteenStudioPillars: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
