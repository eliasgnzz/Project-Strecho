import {
  TB_CHAPTERS_PART_1,
  TB_DOCUMENT_CONTROL,
  TECH_BIBLE_PARTS,
} from './techBible/part1_arch_unity';
import { TB_CHAPTERS_PART_2 } from './techBible/part2_memory_gameplay';
import { TB_CHAPTERS_PART_3 } from './techBible/part3_physics_render_online';
import {
  ARCHITECTURE_DECISION_RECORDS,
  SYSTEM_DEPENDENCY_MATRIX,
  TB_CHAPTERS_PART_4,
  TECH_GLOSSARY,
} from './techBible/part4_pipeline_qa_evolution';
import { TechBibleChapter } from './techBible/types';

export * from './techBible/types';
export {
  TB_DOCUMENT_CONTROL,
  TECH_BIBLE_PARTS,
  ARCHITECTURE_DECISION_RECORDS,
  SYSTEM_DEPENDENCY_MATRIX,
  TECH_GLOSSARY,
};

export const TECHNICAL_BIBLE_CHAPTERS: readonly TechBibleChapter[] = [
  ...TB_CHAPTERS_PART_1,
  ...TB_CHAPTERS_PART_2,
  ...TB_CHAPTERS_PART_3,
  ...TB_CHAPTERS_PART_4,
];
