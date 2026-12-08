import {
  S4_CHAPTERS_PART1,
  S4_CSHARP_CONTRACTS,
  S4_DIAGRAMS,
  S4_DOCUMENT_CONTROL,
  S4_FOLDER_TREE,
  S4_NAMESPACES_ASMDEF,
  S4_PARTS,
} from './sprintFour/part1_architecture_core_vitals';
import {
  S4_ASSETS_AND_TOOLS,
  S4_CHAPTERS_PART2,
  S4_MORE_CSHARP_CONTRACTS,
} from './sprintFour/part2_medical_nutrition_thermal';
import {
  S4_ADR_RECORDS,
  S4_BACKLOG_TASKS,
  S4_CHAPTERS_PART3,
  S4_CLOSURE_STATUS,
  S4_DOD_CHECKLIST,
  S4_DOR_CHECKLIST,
} from './sprintFour/part3_integration_balance_closure';
import { SprintFourChapter, SprintFourContractSnippet } from './sprintFour/types';

export * from './sprintFour/types';
export {
  S4_ADR_RECORDS,
  S4_ASSETS_AND_TOOLS,
  S4_BACKLOG_TASKS,
  S4_CLOSURE_STATUS,
  S4_DIAGRAMS,
  S4_DOD_CHECKLIST,
  S4_DOCUMENT_CONTROL,
  S4_DOR_CHECKLIST,
  S4_FOLDER_TREE,
  S4_NAMESPACES_ASMDEF,
  S4_PARTS,
};

export const S4_ALL_CHAPTERS: readonly SprintFourChapter[] = [
  ...S4_CHAPTERS_PART1,
  ...S4_CHAPTERS_PART2,
  ...S4_CHAPTERS_PART3,
];

export const S4_ALL_CSHARP_CONTRACTS: readonly SprintFourContractSnippet[] = [
  ...S4_CSHARP_CONTRACTS,
  ...S4_MORE_CSHARP_CONTRACTS,
];
