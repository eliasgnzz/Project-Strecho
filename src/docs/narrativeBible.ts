import {
  EIGHT_REGIONS_LORE,
  NARRATIVE_BIBLE_PARTS,
  NARRATIVE_TIMELINE,
  NB_CHAPTERS_PART_1,
  NB_DOCUMENT_CONTROL,
  SEVEN_FACTIONS_LORE,
} from './narrativeBible/part1_vision_world_factions';
import {
  CHARACTER_DOSSIERS,
  FIFTY_MAIN_MISSIONS,
  NB_CHAPTERS_PART_2,
} from './narrativeBible/part2_characters_campaign_missions';
import { NB_CHAPTERS_PART_3 } from './narrativeBible/part3_emergent_mp_craft';
import {
  NARRATIVE_DECISION_RECORDS,
  NARRATIVE_GLOSSARY,
  NARRATIVE_NAMING_CONVENTIONS,
  NB_CHAPTERS_PART_4,
} from './narrativeBible/part4_governance_traceability';
import { NarrativeBibleChapter } from './narrativeBible/types';

export * from './narrativeBible/types';
export {
  NB_DOCUMENT_CONTROL,
  NARRATIVE_BIBLE_PARTS,
  NARRATIVE_TIMELINE,
  EIGHT_REGIONS_LORE,
  SEVEN_FACTIONS_LORE,
  CHARACTER_DOSSIERS,
  FIFTY_MAIN_MISSIONS,
  NARRATIVE_DECISION_RECORDS,
  NARRATIVE_NAMING_CONVENTIONS,
  NARRATIVE_GLOSSARY,
};

export const NARRATIVE_BIBLE_CHAPTERS: readonly NarrativeBibleChapter[] = [
  ...NB_CHAPTERS_PART_1,
  ...NB_CHAPTERS_PART_2,
  ...NB_CHAPTERS_PART_3,
  ...NB_CHAPTERS_PART_4,
];
