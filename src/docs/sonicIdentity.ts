import {
  CHARACTER_SONIC_SIGNATURES,
  INSTRUMENTATION_LAWS,
  SIM_CHAPTERS_PART_1,
  SIM_DOCUMENT_CONTROL,
  SONIC_IDENTITY_PARTS,
} from './sonicIdentity/part1_dna_palette_characters';
import { SIM_CHAPTERS_PART_2 } from './sonicIdentity/part2_world_weather_vehicles';
import {
  EMOTIONAL_SOUND_FAMILIES,
  SIM_CHAPTERS_PART_3,
} from './sonicIdentity/part3_emotions_silence_brand';
import {
  SIM_CHAPTERS_PART_4,
  SONIC_DECISION_RECORDS,
  SONIC_GLOSSARY,
} from './sonicIdentity/part4_protection_governance_manifesto';
import { SonicIdentityChapter } from './sonicIdentity/types';

export * from './sonicIdentity/types';
export {
  SIM_DOCUMENT_CONTROL,
  SONIC_IDENTITY_PARTS,
  INSTRUMENTATION_LAWS,
  CHARACTER_SONIC_SIGNATURES,
  EMOTIONAL_SOUND_FAMILIES,
  SONIC_DECISION_RECORDS,
  SONIC_GLOSSARY,
};

export const SONIC_IDENTITY_CHAPTERS: readonly SonicIdentityChapter[] = [
  ...SIM_CHAPTERS_PART_1,
  ...SIM_CHAPTERS_PART_2,
  ...SIM_CHAPTERS_PART_3,
  ...SIM_CHAPTERS_PART_4,
];
