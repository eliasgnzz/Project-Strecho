import {
  AU_CHAPTERS_PART_1,
  AU_DOCUMENT_CONTROL,
  AUDIO_BIBLE_PARTS,
  FACTION_SONIC_IDENTITIES,
  MUSICAL_LEITMOTIFS,
} from './audioBible/part1_vision_music';
import {
  AU_CHAPTERS_PART_2,
  REGION_SOUNDSCAPE_PROFILES,
} from './audioBible/part2_world_foley_combat';
import {
  AU_CHAPTERS_PART_3,
  DYNAMIC_MIX_BUS_MAP,
  RADIO_STATIONS_CATALOG,
} from './audioBible/part3_mix_radio_vo_opt';
import {
  AU_CHAPTERS_PART_4,
  AUDIO_DECISION_RECORDS,
  AUDIO_GLOSSARY,
  AUDIO_NAMING_CONVENTIONS,
} from './audioBible/part4_pipeline_qa_governance';
import { AudioBibleChapter } from './audioBible/types';

export * from './audioBible/types';
export {
  AU_DOCUMENT_CONTROL,
  AUDIO_BIBLE_PARTS,
  MUSICAL_LEITMOTIFS,
  FACTION_SONIC_IDENTITIES,
  REGION_SOUNDSCAPE_PROFILES,
  DYNAMIC_MIX_BUS_MAP,
  RADIO_STATIONS_CATALOG,
  AUDIO_DECISION_RECORDS,
  AUDIO_NAMING_CONVENTIONS,
  AUDIO_GLOSSARY,
};

export const AUDIO_BIBLE_CHAPTERS: readonly AudioBibleChapter[] = [
  ...AU_CHAPTERS_PART_1,
  ...AU_CHAPTERS_PART_2,
  ...AU_CHAPTERS_PART_3,
  ...AU_CHAPTERS_PART_4,
];
