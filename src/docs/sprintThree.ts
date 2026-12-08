export * from './sprintThree/types';
export * from './sprintThree/part1_core_entities_stats';
export * from './sprintThree/part2_locomotion_anim_interaction';
export * from './sprintThree/part3_ai_persist_gates_closure';

import {
  S3_CHAPTERS_PART_1,
  S3_CSHARP_CONTRACTS,
} from './sprintThree/part1_core_entities_stats';
import {
  S3_MORE_CSHARP_CONTRACTS,
  S3_PART2_CHAPTERS,
} from './sprintThree/part2_locomotion_anim_interaction';
import { S3_PART3_CHAPTERS } from './sprintThree/part3_ai_persist_gates_closure';
import { SprintThreeChapter, SprintThreeContractSnippet } from './sprintThree/types';

export const S3_ALL_CHAPTERS: readonly SprintThreeChapter[] = [
  ...S3_CHAPTERS_PART_1,
  ...S3_PART2_CHAPTERS,
  ...S3_PART3_CHAPTERS,
];

export const S3_ALL_CSHARP_CONTRACTS: readonly SprintThreeContractSnippet[] = [
  ...S3_CSHARP_CONTRACTS,
  ...S3_MORE_CSHARP_CONTRACTS,
];
