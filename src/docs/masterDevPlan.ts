import {
  MDP_CHAPTERS_PART_1,
  MDP_DEVELOPMENT_PHASES,
  MDP_DOCUMENT_CONTROL,
  MDP_PARTS,
  MDP_RACI_MATRIX,
} from './masterDevPlan/part1_vision_org_backlog';
import { MDP_CHAPTERS_PART_2 } from './masterDevPlan/part2_architecture_milestones_liveops';
import {
  MDP_CHANGE_LOG,
  MDP_CHAPTERS_PART_3,
  MDP_DECISION_RECORDS,
  MDP_GANTT_MILESTONES,
  MDP_GLOSSARY,
  MDP_NAMING_CONVENTIONS,
} from './masterDevPlan/part3_scaling_kpis_appendix';
import { MdpChapter } from './masterDevPlan/types';

export * from './masterDevPlan/types';
export {
  MDP_DOCUMENT_CONTROL,
  MDP_PARTS,
  MDP_DEVELOPMENT_PHASES,
  MDP_RACI_MATRIX,
  MDP_GANTT_MILESTONES,
  MDP_DECISION_RECORDS,
  MDP_NAMING_CONVENTIONS,
  MDP_GLOSSARY,
  MDP_CHANGE_LOG,
};

export const MASTER_DEV_PLAN_CHAPTERS: readonly MdpChapter[] = [
  ...MDP_CHAPTERS_PART_1,
  ...MDP_CHAPTERS_PART_2,
  ...MDP_CHAPTERS_PART_3,
].map((ch) => ({
  ...ch,
  code: ch.code || `MDP-${String(ch.number).padStart(2, '0')}`,
}));
