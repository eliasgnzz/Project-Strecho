import {
  S0_DOCUMENT_CONTROL,
  S0_GIT_REPO_TREE,
  S0_NAMESPACES_ASMDEF,
  S0_PARTS,
  S0_SECTIONS_PART_1,
  S0_UNITY_FOLDER_TREE,
} from './sprintZero/part1_scope_unity_git';
import { S0_SECTIONS_PART_2 } from './sprintZero/part2_kernel_core_scenes';
import {
  S0_ADR_RECORDS,
  S0_DOD_CHECKLIST,
  S0_DOR_CHECKLIST,
  S0_INITIAL_BACKLOG,
  S0_PLATFORM_PROFILES,
  S0_SECTIONS_PART_3,
  S0_VALIDATION_CHECKLIST,
} from './sprintZero/part3_pipelines_qa_dod_closure';
import { SprintZeroSection } from './sprintZero/types';

export * from './sprintZero/types';
export {
  S0_ADR_RECORDS,
  S0_DOCUMENT_CONTROL,
  S0_DOD_CHECKLIST,
  S0_DOR_CHECKLIST,
  S0_GIT_REPO_TREE,
  S0_INITIAL_BACKLOG,
  S0_NAMESPACES_ASMDEF,
  S0_PARTS,
  S0_PLATFORM_PROFILES,
  S0_UNITY_FOLDER_TREE,
  S0_VALIDATION_CHECKLIST,
};

export const SPRINT_ZERO_SECTIONS: readonly SprintZeroSection[] = [
  ...S0_SECTIONS_PART_1,
  ...S0_SECTIONS_PART_2,
  ...S0_SECTIONS_PART_3,
];
