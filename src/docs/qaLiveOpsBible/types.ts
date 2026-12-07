export type QaPartId =
  | 'qa_part_1_vision_org_triage'
  | 'qa_part_2_core_qa_platforms'
  | 'qa_part_3_automation_release_rollouts'
  | 'qa_part_4_observability_live_ops'
  | 'qa_part_5_resilience_evolution_audits'
  | 'qa_part_6_adrs_glossary_sops';

export interface QaBiblePartMeta {
  readonly id: QaPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface QaLiveOpsChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: QaPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objectives: readonly string[];
  readonly responsibilities: readonly string[];
  readonly processes: readonly string[];
  readonly mandatoryStandards: readonly string[];
  readonly metrics: readonly string[];
  readonly risks: string;
  readonly mitigationStrategies: string;
  readonly approvalCriteria: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly bibleIntegrations: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface QaRaciRow {
  readonly id: string;
  readonly processOrGate: string;
  readonly qa: 'R' | 'A' | 'C' | 'I';
  readonly qe: 'R' | 'A' | 'C' | 'I';
  readonly release: 'R' | 'A' | 'C' | 'I';
  readonly liveOps: 'R' | 'A' | 'C' | 'I';
  readonly backendOnline: 'R' | 'A' | 'C' | 'I';
  readonly devOps: 'R' | 'A' | 'C' | 'I';
  readonly supportCommunity: 'R' | 'A' | 'C' | 'I';
  readonly prodEng: 'R' | 'A' | 'C' | 'I';
}

export interface BugSeverityTier {
  readonly id: string;
  readonly severity: 'Sev-0 · Blocker' | 'Sev-1 · Crítica' | 'Sev-2 · Mayor' | 'Sev-3 · Menor';
  readonly triageSla: string;
  readonly resolutionSla: string;
  readonly releasePolicy: string;
  readonly criteria: string;
  readonly studioExamples: string;
}

export interface PlatformCompatibilityProfile {
  readonly id: string;
  readonly platform: string;
  readonly targetProfile: string;
  readonly frameTimeAndFps: string;
  readonly memoryCeiling: string;
  readonly thermalAndBatteryPolicy: string;
  readonly storeCertificationChecklist: string;
}

export interface LiveOpsDeploymentRing {
  readonly id: string;
  readonly ringCode: string;
  readonly audience: string;
  readonly trafficShare: string;
  readonly bakeWindow: string;
  readonly automaticAbortThresholds: string;
  readonly verificationOwners: string;
}

export interface IncidentPlaybookEntry {
  readonly id: string;
  readonly code: string;
  readonly severity: 'SEV-0' | 'SEV-1' | 'SEV-2';
  readonly scenario: string;
  readonly detectionTrigger: string;
  readonly mttdTarget: string;
  readonly mttrTarget: string;
  readonly immediateContainment: string;
  readonly externalCommsProtocol: string;
}

export interface QaDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly qaAndLiveImpact: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface QaNamingConvention {
  readonly prefix: string;
  readonly domain: string;
  readonly pattern: string;
  readonly example: string;
  readonly owner: string;
}

export interface QaStandardOperatingProcedure {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly trigger: string;
  readonly owners: string;
  readonly executionSteps: readonly string[];
  readonly verificationChecklist: readonly string[];
}

export interface QaGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly area: 'QA y Testing' | 'Builds y Releases' | 'Live Ops y Telemetría' | 'Incidentes y Resiliencia';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface QaDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly version: string;
  readonly status: string;
  readonly precedenceRank: string;
  readonly releaseDate: string;
  readonly nonRedundancyBoundary: string;
  readonly authoringRoles: readonly string[];
  readonly governedDepartments: readonly string[];
  readonly masterReferences: readonly string[];
  readonly nineQualityPillars: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
