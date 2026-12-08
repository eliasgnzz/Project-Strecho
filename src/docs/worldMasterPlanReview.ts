export * from './worldMasterPlanReview/types';
export {
  OFFICIAL_WMP_MAP_ASSET,
  WMPR_DOCUMENT_CONTROL,
  WMPR_PARTS,
  WMPR_ITEMS_PART_1,
} from './worldMasterPlanReview/part1_geo_regions_biomes';
export { WMPR_ITEMS_PART_2 } from './worldMasterPlanReview/part2_infra_navigation_gameplay';
export {
  WMPR_ITEMS_PART_3,
  WMPR_SPECIFIC_ANALYSES,
  WMPR_MAP_PINS,
  WMPR_MINOR_ADJUSTMENTS,
  WMPR_FINAL_VERDICT,
  WMP_OFFICIAL_CHARTER,
} from './worldMasterPlanReview/part3_loops_streaming_verdict_wmp';

import { WMPR_ITEMS_PART_1 } from './worldMasterPlanReview/part1_geo_regions_biomes';
import { WMPR_ITEMS_PART_2 } from './worldMasterPlanReview/part2_infra_navigation_gameplay';
import { WMPR_ITEMS_PART_3 } from './worldMasterPlanReview/part3_loops_streaming_verdict_wmp';
import { WorldReviewItem } from './worldMasterPlanReview/types';

export const WORLD_MASTER_PLAN_REVIEW_ITEMS: readonly WorldReviewItem[] = [
  ...WMPR_ITEMS_PART_1,
  ...WMPR_ITEMS_PART_2,
  ...WMPR_ITEMS_PART_3,
];
