import {
  AI_DOCUMENT_CONTROL,
  AI_PARTS,
  AI_RACI_MATRIX,
  AI_SECTIONS_PART_1,
  AUDITED_DOCUMENTS_SCORECARD,
} from './auditIntegral/part1_scope_doc_coherence';
import { AI_SECTIONS_PART_2 } from './auditIntegral/part2_domains_lifecycle_risks';
import {
  AI_CHANGE_LOG,
  AI_DECISION_RECORDS,
  AI_FINDINGS,
  AI_GLOSSARY,
  AI_READINESS_CHECKLIST,
  AI_SECTIONS_PART_3,
} from './auditIntegral/part3_readiness_findings_verdict';
import { AuditSection } from './auditIntegral/types';

export * from './auditIntegral/types';
export {
  AI_CHANGE_LOG,
  AI_DECISION_RECORDS,
  AI_DOCUMENT_CONTROL,
  AI_FINDINGS,
  AI_GLOSSARY,
  AI_PARTS,
  AI_RACI_MATRIX,
  AI_READINESS_CHECKLIST,
  AUDITED_DOCUMENTS_SCORECARD,
};

export const AUDIT_INTEGRAL_SECTIONS: readonly AuditSection[] = [
  ...AI_SECTIONS_PART_1,
  ...AI_SECTIONS_PART_2,
  ...AI_SECTIONS_PART_3,
];
