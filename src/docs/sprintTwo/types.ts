export type SprintTwoPartId =
  | 's2_part_1_arch_divisions_load'
  | 's2_part_2_entities_culling_memory'
  | 's2_part_3_perf_qa_backlogs_closure';

export type SprintTwoStatus = 'IMPLEMENTADO MOTOR TS + UNITY' | 'VALIDADO QA' | 'LISTO SPRINT 3';

export interface SprintTwoPartMeta {
  readonly id: SprintTwoPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface SprintTwoChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SprintTwoPartId;
  readonly title: string;
  readonly status: SprintTwoStatus;
  readonly objectives: readonly string[];
  readonly technicalDescription: string;
  readonly architecture: string;
  readonly involvedClasses: readonly string[];
  readonly interfaces: readonly string[];
  readonly events: readonly string[];
  readonly executionFlow: readonly string[];
  readonly dependencies: readonly string[];
  readonly risks: readonly string[];
  readonly mitigations: readonly string[];
  readonly owners: readonly string[];
  readonly acceptanceCriteria: readonly string[];
  readonly testCases: readonly string[];
  readonly performanceMetrics: readonly string[];
  readonly multiplatformCompatibility: string;
}

export interface SprintTwoNamespaceSpec {
  readonly id: string;
  readonly assemblyName: string;
  readonly rootNamespace: string;
  readonly folderPath: string;
  readonly allowedDependencies: readonly string[];
  readonly purpose: string;
}

export interface SprintTwoContractSnippet {
  readonly id: string;
  readonly title: string;
  readonly filePath: string;
  readonly category: 'Interface' | 'Contract' | 'Scheduler' | 'ScriptableObject' | 'System';
  readonly summary: string;
  readonly codeCSharp: string;
}

export interface SprintTwoDiagramSpec {
  readonly id: string;
  readonly title: string;
  readonly kind: 'UML' | 'Mermaid';
  readonly caption: string;
  readonly source: string;
}

export interface SprintTwoPlatformBudget {
  readonly id: 'PC_DESKTOP' | 'TABLET_HIGH' | 'MOBILE_6GB';
  readonly platformLabel: string;
  readonly hardwareBaseline: string;
  readonly targetFps: string;
  readonly maxQuadrantLoadTimeMs: number;
  readonly maxRamMb: number;
  readonly maxVramMb: number;
  readonly maxActiveObjects: number;
  readonly maxDrawCalls: number;
  readonly maxTriangles: string;
  readonly maxParticles: number;
  readonly maxAudioChannels: number;
  readonly maxStreamingLatencyMs: number;
  readonly activeRingTopology: string;
  readonly justification: string;
}

export interface SprintTwoScriptableObjectSpec {
  readonly id: string;
  readonly assetName: string;
  readonly className: string;
  readonly folderPath: string;
  readonly fields: readonly string[];
  readonly purpose: string;
}

export interface SprintTwoPrefabSpec {
  readonly id: string;
  readonly prefabName: string;
  readonly folderPath: string;
  readonly requiredComponents: readonly string[];
  readonly variants: readonly string[];
  readonly purpose: string;
}

export interface SprintTwoSceneSpec {
  readonly id: string;
  readonly sceneName: string;
  readonly scenePath: string;
  readonly buildIndex: string;
  readonly activeSystems: readonly string[];
  readonly verificationFocus: string;
}

export interface SprintTwoDebugToolSpec {
  readonly id: string;
  readonly toolName: string;
  readonly menuOrShortcut: string;
  readonly platformSupport: string;
  readonly capabilities: readonly string[];
}

export type SprintTwoDepartment =
  | 'Ingeniería'
  | 'QA'
  | 'Arte'
  | 'Producción'
  | 'Live Operations';

export interface SprintTwoBacklogTask {
  readonly id: string;
  readonly department: SprintTwoDepartment;
  readonly epic: string;
  readonly title: string;
  readonly owner: string;
  readonly estimatePoints: number;
  readonly targetChapter: string;
  readonly platformScope: 'Multiplataforma' | 'PC / Desktop' | 'Tablet / iPadOS' | 'Mobile / 6GB';
  readonly definitionOfDone: string;
  readonly status: 'COMPLETADO EN MOTOR TS + UNITY' | 'VALIDADO QA';
}

export interface SprintTwoChecklistItem {
  readonly id: string;
  readonly category: 'DoR' | 'DoD';
  readonly code: string;
  readonly criterion: string;
  readonly verificationMethod: string;
  readonly targetOwner: string;
}

export interface SprintTwoAdrRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADO' | 'VIGENTE';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly alignmentRef: string;
  readonly relatedChapters: readonly number[];
}

export interface SprintTwoClosureReport {
  readonly sprintIdentifier: string;
  readonly officialState: 'COMPLETADO' | 'EN PROGRESO';
  readonly progressPercent: number;
  readonly bibleAndWmpCompliance: string;
  readonly openRisks: readonly string[];
  readonly technicalDebtStatus: string;
  readonly qaStatus: string;
  readonly sprint3Readiness: string;
  readonly executiveSummary: string;
}

export interface SprintTwoDocumentControl {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly sprintWindow: string;
  readonly baselineDependencies: readonly string[];
  readonly governanceRule: string;
  readonly philosophyPillars: readonly string[];
  readonly leadershipTeam: readonly string[];
  readonly executiveSummary: string;
}
