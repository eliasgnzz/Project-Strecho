import {
  BIBLE_PARTS,
  CHAPTERS_PART_1,
  GDB_DOCUMENT_CONTROL,
} from './bible/part1_foundations';
import { CHAPTERS_PART_2 } from './bible/part2_survival_systems';
import { CHAPTERS_PART_3 } from './bible/part3_world_multiplayer';
import {
  BIBLE_GLOSSARY,
  CHAPTERS_PART_4,
  CROSS_BIBLE_MATRIX,
} from './bible/part4_ux_liveops_governance';
import { BibleChapter } from './bible/types';

export * from './bible/types';
export {
  BIBLE_GLOSSARY,
  BIBLE_PARTS,
  CROSS_BIBLE_MATRIX,
  GDB_DOCUMENT_CONTROL,
};

export const GAME_DESIGN_BIBLE_CHAPTERS: readonly BibleChapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
  ...CHAPTERS_PART_4,
];
