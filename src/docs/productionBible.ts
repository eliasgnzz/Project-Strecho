import {
  PR_CHAPTERS_PART_1,
  PR_DOCUMENT_CONTROL,
  PRODUCTION_BIBLE_PARTS,
  STUDIO_RACI_MATRIX,
} from './productionBible/part1_vision_org_governance';
import {
  FIVE_YEAR_PRODUCTION_CADENCE,
  PR_CHAPTERS_PART_2,
  PRODUCTION_MILESTONE_GATES,
} from './productionBible/part2_risks_milestones_liveops';
import { PR_CHAPTERS_PART_3 } from './productionBible/part3_resources_pipelines_coord';
import {
  PR_CHAPTERS_PART_4,
  PRODUCTION_DECISION_RECORDS,
  PRODUCTION_GLOSSARY,
  PRODUCTION_NAMING_CONVENTIONS,
} from './productionBible/part4_evolution_governance_appendix';
import { ProductionBibleChapter } from './productionBible/types';

export * from './productionBible/types';
export {
  PR_DOCUMENT_CONTROL,
  PRODUCTION_BIBLE_PARTS,
  STUDIO_RACI_MATRIX,
  PRODUCTION_MILESTONE_GATES,
  FIVE_YEAR_PRODUCTION_CADENCE,
  PRODUCTION_DECISION_RECORDS,
  PRODUCTION_NAMING_CONVENTIONS,
  PRODUCTION_GLOSSARY,
};

export const PRODUCTION_BIBLE_CHAPTERS: readonly ProductionBibleChapter[] = [
  ...PR_CHAPTERS_PART_1,
  ...PR_CHAPTERS_PART_2,
  ...PR_CHAPTERS_PART_3,
  ...PR_CHAPTERS_PART_4,
].map((ch) => ({
  ...ch,
  code: ch.code || `PR-${String(ch.number).padStart(2, '0')}`,
}));
