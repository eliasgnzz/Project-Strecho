export * from './sprintTwo/types';
export {
  S2_DOCUMENT_CONTROL,
  S2_PARTS,
  S2_FOLDER_TREE,
  S2_NAMESPACES_ASMDEF,
  S2_DIAGRAMS,
  S2_CSHARP_CONTRACTS,
  S2_CHAPTERS_PART_1,
} from './sprintTwo/part1_arch_divisions_load';
export {
  S2_PLATFORM_BUDGETS,
  S2_SCRIPTABLE_OBJECTS,
  S2_PREFABS,
  S2_SCENES,
  S2_DEBUG_TOOLS,
  S2_CHAPTERS_PART_2,
} from './sprintTwo/part2_entities_culling_memory';
export {
  S2_CHAPTERS_PART_3,
  S2_BACKLOG_TASKS,
  S2_DOR_CHECKLIST,
  S2_DOD_CHECKLIST,
  S2_ADR_RECORDS,
  S2_CLOSURE_STATUS,
} from './sprintTwo/part3_perf_qa_backlogs_closure';

import { S2_CHAPTERS_PART_1 } from './sprintTwo/part1_arch_divisions_load';
import { S2_CHAPTERS_PART_2 } from './sprintTwo/part2_entities_culling_memory';
import { S2_CHAPTERS_PART_3 } from './sprintTwo/part3_perf_qa_backlogs_closure';
import { SprintTwoChapter } from './sprintTwo/types';

export const S2_ALL_CHAPTERS: readonly SprintTwoChapter[] = [
  ...S2_CHAPTERS_PART_1,
  ...S2_CHAPTERS_PART_2,
  ...S2_CHAPTERS_PART_3,
];
