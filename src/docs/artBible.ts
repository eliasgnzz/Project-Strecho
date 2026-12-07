import {
  AB_CHAPTERS_PART_1,
  AB_DOCUMENT_CONTROL,
  ART_BIBLE_PARTS,
  ART_COLOR_MATRICES,
} from './artBible/part1_vision_color_materials';
import { AB_CHAPTERS_PART_2 } from './artBible/part2_architecture_world';
import { AB_CHAPTERS_PART_3 } from './artBible/part3_characters_assets_ui';
import {
  AB_CHAPTERS_PART_4,
  ART_DECISION_RECORDS,
  ART_GLOSSARY,
  ART_NAMING_CONVENTIONS,
} from './artBible/part4_vfx_optimization_governance';
import { ArtBibleChapter } from './artBible/types';

export * from './artBible/types';
export {
  AB_DOCUMENT_CONTROL,
  ART_BIBLE_PARTS,
  ART_COLOR_MATRICES,
  ART_DECISION_RECORDS,
  ART_NAMING_CONVENTIONS,
  ART_GLOSSARY,
};

export const ART_BIBLE_CHAPTERS: readonly ArtBibleChapter[] = [
  ...AB_CHAPTERS_PART_1,
  ...AB_CHAPTERS_PART_2,
  ...AB_CHAPTERS_PART_3,
  ...AB_CHAPTERS_PART_4,
];
