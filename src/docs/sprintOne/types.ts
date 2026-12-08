export type SprintOnePartId =
  | 's1_part_1_arch_player_camera'
  | 's1_part_2_camera_raycast_interaction'
  | 's1_part_3_inventory_hotbar_ui_input'
  | 's1_part_4_save_streaming_perf_qa'
  | 's1_part_5_risks_backlogs_dod_closure';

export type SprintOneStatus = 'IMPLEMENTADO PLAYABLE' | 'VALIDADO QA' | 'LISTO SPRINT 2';

export interface SprintOnePartMeta {
  readonly id: SprintOnePartId;
  readonly numeral: string;
  readonly title: string;
  readonly sectionRange: string;
}

export interface SprintOneSection {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: SprintOnePartId;
  readonly title: string;
  readonly status: SprintOneStatus;
  readonly objectives: readonly string[];
  readonly functionalDescription: string;
  readonly architecture: string;
  readonly technicalFlow: readonly string[];
  readonly involvedClasses: readonly string[];
  readonly interfaces: readonly string[];
  readonly events: readonly string[];
  readonly dependencies: readonly string[];
  readonly risks: readonly string[];
  readonly mitigations: readonly string[];
  readonly owners: readonly string[];
  readonly acceptanceCriteria: readonly string[];
  readonly testCases: readonly string[];
  readonly metrics: readonly string[];
  readonly multiplatformCompatibility: string;
}

export interface SprintOneNamespaceSpec {
  readonly id: string;
  readonly assemblyName: string;
  readonly rootNamespace: string;
  readonly folderPath: string;
  readonly allowedDependencies: readonly string[];
  readonly purpose: string;
}

export interface SprintOneContractSnippet {
  readonly id: string;
  readonly title: string;
  readonly filePath: string;
  readonly category: 'Interface' | 'FSM' | 'Contract' | 'ScriptableObject' | 'System';
  readonly summary: string;
  readonly codeCSharp: string;
}

export interface SprintOneDiagramSpec {
  readonly id: string;
  readonly title: string;
  readonly kind: 'UML' | 'Mermaid';
  readonly caption: string;
  readonly source: string;
}

export interface SprintOneScriptableObjectSpec {
  readonly id: string;
  readonly assetName: string;
  readonly className: string;
  readonly folderPath: string;
  readonly fields: readonly string[];
  readonly purpose: string;
}

export interface SprintOnePrefabSpec {
  readonly id: string;
  readonly prefabName: string;
  readonly folderPath: string;
  readonly requiredComponents: readonly string[];
  readonly variants: readonly string[];
  readonly purpose: string;
}

export interface SprintOneSceneSpec {
  readonly id: string;
  readonly sceneName: string;
  readonly scenePath: string;
  readonly buildIndex: string;
  readonly activeSystems: readonly string[];
  readonly verificationFocus: string;
}

export type SprintOneDepartment = 'Técnico' | 'QA' | 'Arte' | 'UX' | 'Audio' | 'Producción';

export interface SprintOneBacklogTask {
  readonly id: string;
  readonly department: SprintOneDepartment;
  readonly epic: string;
  readonly title: string;
  readonly owner: string;
  readonly estimatePoints: number;
  readonly targetSection: string;
  readonly platformScope: 'Multiplataforma' | 'PC / Ratón' | 'Tablet / Táctil' | 'Móvil / 6GB';
  readonly definitionOfDone: string;
  readonly status: 'COMPLETADO EN KERNEL TS + UNITY' | 'VALIDADO EN BUILD';
}

export interface SprintOneChecklistItem {
  readonly id: string;
  readonly category: 'DoR' | 'DoD';
  readonly code: string;
  readonly criterion: string;
  readonly verificationMethod: string;
  readonly targetOwner: string;
}

export interface SprintOneAdrRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'APROBADO' | 'VIGENTE';
  readonly context: string;
  readonly decision: string;
  readonly consequences: string;
  readonly alignmentRef: string;
  readonly relatedSections: readonly number[];
}

export interface SprintOneClosureReport {
  readonly sprintIdentifier: string;
  readonly officialState: 'COMPLETADO' | 'EN PROGRESO';
  readonly progressPercent: number;
  readonly bibleAndWmpCompliance: string;
  readonly openRisks: readonly string[];
  readonly technicalDebtStatus: string;
  readonly qaStatus: string;
  readonly sprint2Readiness: string;
  readonly executiveSummary: string;
}

export interface SprintOneDocumentControl {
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
