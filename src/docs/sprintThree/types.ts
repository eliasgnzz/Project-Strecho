export type SprintThreePartId =
  | 's3_part_1_core_entities_stats'
  | 's3_part_2_locomotion_anim_interaction'
  | 's3_part_3_ai_persist_gates_closure';

export type SprintThreeStatus =
  | 'IMPLEMENTADO BASE COMPONENTE'
  | 'VALIDADO QA + GATES'
  | 'LISTO SPRINT 4';

export interface SprintThreePartMeta {
  readonly id: SprintThreePartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface SprintThreeChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SprintThreePartId;
  readonly title: string;
  readonly status: SprintThreeStatus;
  readonly objectives: readonly string[];
  readonly functionalDescription: string;
  readonly architecture: string;
  readonly involvedClasses: readonly string[];
  readonly interfaces: readonly string[];
  readonly events: readonly string[];
  readonly technicalFlow: readonly string[];
  readonly dependencies: readonly string[];
  readonly risks: readonly string[];
  readonly mitigations: readonly string[];
  readonly owners: readonly string[];
  readonly testCases: readonly string[];
  readonly metrics: readonly string[];
  readonly pcCompatibility: string;
  readonly tabletCompatibility: string;
  readonly mobileCompatibility: string;
}

export interface SprintThreeNamespaceSpec {
  readonly id: string;
  readonly assemblyName: string;
  readonly rootNamespace: string;
  readonly folderPath: string;
  readonly allowedDependencies: readonly string[];
  readonly purpose: string;
}

export interface SprintThreeDiagramSpec {
  readonly id: string;
  readonly title: string;
  readonly kind: 'UML' | 'Mermaid';
  readonly caption: string;
  readonly source: string;
}

export interface SprintThreeContractSnippet {
  readonly id: string;
  readonly title: string;
  readonly filePath: string;
  readonly category: 'Base' | 'Component' | 'Registry' | 'Animation' | 'Network';
  readonly summary: string;
  readonly codeCSharp: string;
}

export interface SprintThreeAssetSpec {
  readonly id: string;
  readonly kind: 'ScriptableObject' | 'Prefab' | 'TestScene' | 'DebugTool';
  readonly assetName: string;
  readonly folderOrShortcut: string;
  readonly details: string;
  readonly purpose: string;
}

export type SprintThreeDepartment =
  | 'Ingeniería'
  | 'Arte'
  | 'Animación'
  | 'Audio'
  | 'IA'
  | 'QA'
  | 'Producción';

export interface SprintThreeBacklogTask {
  readonly id: string;
  readonly department: SprintThreeDepartment;
  readonly epic: string;
  readonly title: string;
  readonly owner: string;
  readonly estimatePoints: number;
  readonly targetChapter: string;
  readonly platformScope: 'Multiplataforma' | 'PC / Desktop' | 'Tablet / iPadOS' | 'Mobile / 6GB';
  readonly definitionOfDone: string;
  readonly status: 'COMPLETADO MOTOR TS + UNITY' | 'VALIDADO GATES A–E';
}

export interface SprintThreeChecklistItem {
  readonly id: string;
  readonly category: 'DoR' | 'DoD';
  readonly code: string;
  readonly criterion: string;
  readonly verificationMethod: string;
  readonly targetOwner: string;
}

export interface SprintThreeAdrRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADO' | 'VIGENTE';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly alignmentRef: string;
  readonly relatedChapters: readonly number[];
}

export interface SprintThreeClosureReport {
  readonly sprintIdentifier: string;
  readonly officialState: 'COMPLETADO' | 'EN PROGRESO';
  readonly progressPercent: number;
  readonly complianceStatement: string;
  readonly openRisks: readonly string[];
  readonly technicalDebtStatus: string;
  readonly qaStatus: string;
  readonly qualityGatesStatus: string;
  readonly sprint4Readiness: string;
  readonly executiveSummary: string;
}

export interface SprintThreeDocumentControl {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly sprintWindow: string;
  readonly baselineDependencies: readonly string[];
  readonly governanceRule: string;
  readonly newStudioReusabilityRule: string;
  readonly philosophyPillars: readonly string[];
  readonly leadershipTeam: readonly string[];
  readonly executiveSummary: string;
}
