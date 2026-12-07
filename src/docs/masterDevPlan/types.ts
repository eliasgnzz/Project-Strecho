export type MdpPartId =
  | 'mdp_part_1_executive_gov'
  | 'mdp_part_2_backlog_roadmap_risk'
  | 'mdp_part_3_repo_unity_cicd'
  | 'mdp_part_4_milestones_launch'
  | 'mdp_part_5_liveops_scaling_assets'
  | 'mdp_part_6_metrics_audits_appendix';

export interface MdpPartMeta {
  readonly id: MdpPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface MdpChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: MdpPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly objectives: readonly string[];
  readonly methodology: readonly string[];
  readonly processes: readonly string[];
  readonly deliverables: readonly string[];
  readonly owners: readonly string[];
  readonly acceptanceCriteria: readonly string[];
  readonly risks: string;
  readonly mitigations: string;
  readonly metrics: readonly string[];
  readonly dependencies: readonly string[];
  readonly bibleRelations: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface MdpDevelopmentPhase {
  readonly id: string;
  readonly order: number;
  readonly phaseName: string;
  readonly windowEstimate: string;
  readonly objectives: readonly string[];
  readonly deliverables: readonly string[];
  readonly dependencies: readonly string[];
  readonly risks: string;
  readonly entryCriteria: readonly string[];
  readonly exitCriteria: readonly string[];
  readonly successMetrics: readonly string[];
  readonly owners: readonly string[];
  readonly bibleRelations: readonly string[];
}

export interface MdpRaciRow {
  readonly id: string;
  readonly workstream: string;
  readonly execProd: 'R' | 'A' | 'C' | 'I';
  readonly studioDir: 'R' | 'A' | 'C' | 'I';
  readonly ctoTech: 'R' | 'A' | 'C' | 'I';
  readonly creativeGame: 'R' | 'A' | 'C' | 'I';
  readonly artNarrAudio: 'R' | 'A' | 'C' | 'I';
  readonly headProd: 'R' | 'A' | 'C' | 'I';
  readonly qaRelease: 'R' | 'A' | 'C' | 'I';
  readonly liveOps: 'R' | 'A' | 'C' | 'I';
}

export interface MdpGanttMilestone {
  readonly id: string;
  readonly code: string;
  readonly milestone: string;
  readonly phaseTrack: string;
  readonly timelineWindow: string;
  readonly primaryGateOwner: string;
  readonly coreArtifacts: string;
  readonly blockingDependencies: string;
}

export interface MdpDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADA' | 'OBLIGATORIA';
  readonly context: string;
  readonly decision: string;
  readonly executionImpact: string;
  readonly crossBibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface MdpNamingConvention {
  readonly prefix: string;
  readonly domain: string;
  readonly pattern: string;
  readonly example: string;
  readonly owner: string;
}

export interface MdpGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly area:
    | 'Gobierno y Backlog'
    | 'Ingeniería, Git y CI'
    | 'Hitos VS → Gold Master'
    | 'Live Ops, KPIs y Certificación';
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface MdpChangeLogEntry {
  readonly id: string;
  readonly version: string;
  readonly date: string;
  readonly author: string;
  readonly summary: string;
  readonly committeeOutcome: string;
}

export interface MdpDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly releaseDate: string;
  readonly scope: string;
  readonly nonBibleBridgeStatement: string;
  readonly canonRule: string;
  readonly authoringRoles: readonly string[];
  readonly approvedBiblesAligned: readonly string[];
  readonly tenExecutionPillars: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly versionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly owner: string;
    readonly milestone: string;
  }>;
}
