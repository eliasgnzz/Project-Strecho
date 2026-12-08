export type SprintZeroPartId =
  | 's0_part_1_foundations_unity_git'
  | 's0_part_2_cicd_packages_input_config'
  | 's0_part_3_kernel_core_scenes'
  | 's0_part_4_profiles_telemetry_pipelines'
  | 's0_part_5_qa_security_dod_backlog_closure';

export type SprintZeroStatus = 'IMPLEMENTADO BASE' | 'LISTO PARA VALIDACIÓN' | 'BLOQUEANTE VS';

export interface SprintZeroPartMeta {
  readonly id: SprintZeroPartId;
  readonly numeral: string;
  readonly title: string;
  readonly sectionRange: string;
}

export interface SprintZeroSection {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SprintZeroPartId;
  readonly title: string;
  readonly owners: readonly string[];
  readonly status: SprintZeroStatus;
  readonly objectives: readonly string[];
  readonly deliverables: readonly string[];
  readonly technicalTasks: readonly string[];
  readonly dependencies: readonly string[];
  readonly acceptanceCriteria: readonly string[];
  readonly risks: readonly string[];
  readonly mitigations: readonly string[];
  readonly bibleRelations: readonly string[];
  readonly codeExampleTitle?: string;
  readonly codeExampleCSharp?: string;
  readonly diagramAscii?: string;
  readonly mermaidDiagram?: string;
}

export interface SprintZeroNamespaceSpec {
  readonly id: string;
  readonly assemblyName: string;
  readonly rootNamespace: string;
  readonly folderPath: string;
  readonly allowedDependencies: readonly string[];
  readonly purpose: string;
}

export interface SprintZeroBacklogTask {
  readonly id: string;
  readonly epic: string;
  readonly title: string;
  readonly owner: string;
  readonly estimatePoints: number;
  readonly targetSection: string;
  readonly platformScope: 'Multiplataforma' | 'PC / CI' | 'Móvil / Tablet' | 'Backend / Remote';
  readonly definitionOfDone: string;
  readonly status: 'COMPLETADO EN KERNEL TS / LISTO UNITY' | 'EN PROGRESO M1' | 'LISTO PARA SPRINT';
}

export interface SprintZeroChecklistItem {
  readonly id: string;
  readonly category: 'DoR' | 'DoD' | 'Validación Técnica';
  readonly code: string;
  readonly criterion: string;
  readonly verificationMethod: string;
  readonly targetOwner: string;
}

export interface SprintZeroPlatformBudget {
  readonly profileId: 'PC_DESKTOP' | 'TABLET_HIGH' | 'MOBILE_6GB';
  readonly label: string;
  readonly targetFps: number;
  readonly maxActiveRamMb: number;
  readonly maxGcAllocPerFrameBytes: number;
  readonly maxDrawCalls: number;
  readonly maxAudioChannels: number;
  readonly renderScaleRange: string;
  readonly textureCompression: string;
  readonly streamingGridMode: string;
}

export interface SprintZeroAdrRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADO' | 'VIGENTE';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly bibleAlignment: string;
  readonly relatedSections: readonly number[];
}

export interface SprintZeroDocumentControl {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly sprintWindow: string;
  readonly unityVersion: string;
  readonly governanceRule: string;
  readonly philosophyPillars: readonly string[];
  readonly leadershipTeam: readonly string[];
  readonly executiveSummary: string;
  readonly closureStatement: string;
}
