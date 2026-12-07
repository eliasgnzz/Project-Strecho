import {
  BUG_SEVERITY_MATRIX,
  QA_BIBLE_PARTS,
  QA_CHAPTERS_PART_1,
  QA_DOCUMENT_CONTROL,
  QA_RACI_MATRIX,
} from './qaLiveOpsBible/part1_vision_org_triage';
import {
  LIVEOPS_DEPLOYMENT_RINGS,
  PLATFORM_COMPATIBILITY_MATRIX,
  QA_CHAPTERS_PART_2,
} from './qaLiveOpsBible/part2_platforms_security_release';
import {
  INCIDENT_RESPONSE_PLAYBOOKS,
  QA_CHAPTERS_PART_3,
} from './qaLiveOpsBible/part3_observability_liveops_audits';
import {
  QA_CHAPTERS_PART_4,
  QA_DECISION_RECORDS,
  QA_GLOSSARY,
  QA_NAMING_CONVENTIONS,
  QA_STANDARD_OPERATING_PROCEDURES,
} from './qaLiveOpsBible/part4_adrs_glossary_sops';
import { QaLiveOpsChapter } from './qaLiveOpsBible/types';

export * from './qaLiveOpsBible/types';
export {
  QA_DOCUMENT_CONTROL,
  QA_BIBLE_PARTS,
  QA_RACI_MATRIX,
  BUG_SEVERITY_MATRIX,
  PLATFORM_COMPATIBILITY_MATRIX,
  LIVEOPS_DEPLOYMENT_RINGS,
  INCIDENT_RESPONSE_PLAYBOOKS,
  QA_DECISION_RECORDS,
  QA_NAMING_CONVENTIONS,
  QA_STANDARD_OPERATING_PROCEDURES,
  QA_GLOSSARY,
};

export const QA_LIVEOPS_BIBLE_CHAPTERS: readonly QaLiveOpsChapter[] = [
  ...QA_CHAPTERS_PART_1,
  ...QA_CHAPTERS_PART_2,
  ...QA_CHAPTERS_PART_3,
  ...QA_CHAPTERS_PART_4,
].map((ch) => ({
  ...ch,
  code: ch.code || `QA-${String(ch.number).padStart(2, '0')}`,
}));
