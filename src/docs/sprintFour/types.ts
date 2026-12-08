export type SprintFourPartId =
  | 's4_part_1_arch_vitals_recovery'
  | 's4_part_2_medical_nutrition_thermal'
  | 's4_part_3_integration_balance_closure';

export type SprintFourStatus =
  | 'IMPLEMENTADO BASE SURVIVAL'
  | 'VALIDADO QA + GATES'
  | 'LISTO SPRINT 5';

export interface SprintFourPartMeta {
  readonly id: SprintFourPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface SprintFourChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SprintFourPartId;
  readonly title: string;
  readonly status: SprintFourStatus;
  readonly objectives: readonly string[];
  readonly functionalDescription: string;
  readonly architecture: string;
  readonly involvedComponents: readonly string[];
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

export interface SprintFourNamespaceSpec {
  readonly id: string;
  readonly assemblyName: string;
  readonly rootNamespace: string;
  readonly folderPath: string;
  readonly allowedDependencies: readonly string[];
  readonly purpose: string;
}

export interface SprintFourDiagramSpec {
  readonly id: string;
  readonly title: string;
  readonly kind: 'UML' | 'Mermaid';
  readonly caption: string;
  readonly source: string;
}

export interface SprintFourContractSnippet {
  readonly id: string;
  readonly title: string;
  readonly filePath: string;
  readonly category: 'Core' | 'Component' | 'Config' | 'Medical' | 'Network';
  readonly summary: string;
  readonly codeCSharp: string;
}

export interface SprintFourAssetSpec {
  readonly id: string;
  readonly kind: 'ScriptableObject' | 'Prefab' | 'TestScene' | 'DebugTool';
  readonly assetName: string;
  readonly folderOrShortcut: string;
  readonly details: string;
  readonly purpose: string;
}

export type SprintFourDepartment =
  | 'Ingeniería'
  | 'Diseño'
  | 'Arte'
  | 'Audio'
  | 'QA'
  | 'Producción';

export interface SprintFourBacklogTask {
  readonly id: string;
  readonly department: SprintFourDepartment;
  readonly epic: string;
  readonly title: string;
  readonly owner: string;
  readonly estimatePoints: number;
  readonly targetChapter: string;
  readonly platformScope: 'Multiplataforma' | 'PC / Desktop' | 'Tablet / iPadOS' | 'Mobile / 6GB';
  readonly definitionOfDone: string;
  readonly status: 'COMPLETADO MOTOR TS + UNITY' | 'VALIDADO GATES A–E';
}

export interface SprintFourChecklistItem {
  readonly id: string;
  readonly category: 'DoR' | 'DoD';
  readonly code: string;
  readonly criterion: string;
  readonly verificationMethod: string;
  readonly targetOwner: string;
}

export interface SprintFourAdrRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADO' | 'VIGENTE';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly alignmentRef: string;
  readonly relatedChapters: readonly number[];
}

export interface SprintFourClosureReport {
  readonly sprintIdentifier: string;
  readonly officialState: 'COMPLETADO' | 'EN PROGRESO';
  readonly progressPercent: number;
  readonly complianceStatement: string;
  readonly openRisks: readonly string[];
  readonly technicalDebtStatus: string;
  readonly qaStatus: string;
  readonly qualityGatesStatus: string;
  readonly sprint5Readiness: string;
  readonly executiveSummary: string;
}

export interface SprintFourDocumentControl {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly sprintWindow: string;
  readonly baselineDependencies: readonly string[];
  readonly governanceRule: string;
  readonly permanentReusabilityRule: string;
  readonly philosophyPillars: readonly string[];
  readonly leadershipTeam: readonly string[];
  readonly executiveSummary: string;
}
