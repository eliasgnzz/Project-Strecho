import {
  SM_CHAPTERS_PART_1,
  SM_DOCUMENT_CONTROL,
  STUDIO_MANUAL_PARTS,
  STUDIO_ORG_RACI_MATRIX,
} from './studioManual/part1_constitution_org';
import { SM_CHAPTERS_PART_2 } from './studioManual/part2_comms_ethics_ai';
import {
  CONTINUOUS_IMPROVEMENT_SYSTEM,
  SM_CHAPTERS_PART_3,
  SM_DECISION_RECORDS,
  SM_GLOSSARY,
  SM_NAMING_CONVENTIONS,
  TEN_YEAR_STUDIO_EVOLUTION,
} from './studioManual/part3_wellbeing_growth_appendix';
import { StudioManualChapter } from './studioManual/types';

export * from './studioManual/types';
export {
  SM_DOCUMENT_CONTROL,
  STUDIO_MANUAL_PARTS,
  STUDIO_ORG_RACI_MATRIX,
  CONTINUOUS_IMPROVEMENT_SYSTEM,
  TEN_YEAR_STUDIO_EVOLUTION,
  SM_DECISION_RECORDS,
  SM_NAMING_CONVENTIONS,
  SM_GLOSSARY,
};

export const STUDIO_MANUAL_CHAPTERS: readonly StudioManualChapter[] = [
  ...SM_CHAPTERS_PART_1,
  ...SM_CHAPTERS_PART_2,
  ...SM_CHAPTERS_PART_3,
].map((ch) => ({
  ...ch,
  code: ch.code || `SM-${String(ch.number).padStart(2, '0')}`,
}));
