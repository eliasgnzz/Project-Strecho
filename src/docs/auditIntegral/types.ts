export type AuditPartId =
  | 'ai_part_1_scope_governance'
  | 'ai_part_2_domains_architecture'
  | 'ai_part_3_lifecycle_operations'
  | 'ai_part_4_risks_readiness'
  | 'ai_part_5_findings_verdict_appendix';

export type AuditResultScale =
  | 'Cumple'
  | 'Cumple con observaciones'
  | 'Requiere seguimiento'
  | 'No cumple';

export type AuditMaturityLevel =
  | 'Inicial'
  | 'Gestionado'
  | 'Definido'
  | 'Cuantitativamente Gestionado'
  | 'Optimizado';

export type AuditRiskLevel = 'Bajo' | 'Medio' | 'Alto' | 'Crítico';

export type AuditCertificationVerdict =
  | 'CERTIFICADO PARA PRODUCCIÓN'
  | 'CERTIFICADO PARA PRODUCCIÓN CON OBSERVACIONES'
  | 'PRODUCCIÓN CONDICIONADA'
  | 'NO APTO PARA PRODUCCIÓN';

export interface AuditPartMeta {
  readonly id: AuditPartId;
  readonly numeral: string;
  readonly title: string;
  readonly sectionRange: string;
}

export interface AuditSection {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: AuditPartId;
  readonly title: string;
  readonly objective: string;
  readonly documentaryEvidence: readonly string[];
  readonly evaluatedDocuments: readonly string[];
  readonly resultStatus: AuditResultScale;
  readonly compliancePercentage: number;
  readonly maturityLevel: AuditMaturityLevel;
  readonly riskLevel: AuditRiskLevel;
  readonly developmentImpact: string;
  readonly approvalState: string;
  readonly risksNarrative: string;
  readonly recommendations: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface AuditedDocumentScorecardRow {
  readonly id: string;
  readonly code: string;
  readonly documentTitle: string;
  readonly unitCount: string;
  readonly resultStatus: AuditResultScale;
  readonly compliancePercentage: number;
  readonly maturityLevel: AuditMaturityLevel;
  readonly riskLevel: AuditRiskLevel;
  readonly developmentImpact: string;
  readonly approvalState: string;
  readonly evidenceNote: string;
}

export interface AuditRaciRow {
  readonly id: string;
  readonly auditWorkstream: string;
  readonly ceoExecProd: 'R' | 'A' | 'C' | 'I';
  readonly governanceLead: 'R' | 'A' | 'C' | 'I';
  readonly creativeGame: 'R' | 'A' | 'C' | 'I';
  readonly techDir: 'R' | 'A' | 'C' | 'I';
  readonly artNarrAudio: 'R' | 'A' | 'C' | 'I';
  readonly prodDir: 'R' | 'A' | 'C' | 'I';
  readonly qaLiveOps: 'R' | 'A' | 'C' | 'I';
  readonly securityDir: 'R' | 'A' | 'C' | 'I';
}

export interface AuditFindingRecord {
  readonly id: string;
  readonly kind: 'HALLAZGO' | 'OBSERVACIÓN' | 'RECOMENDACIÓN';
  readonly severity: AuditRiskLevel;
  readonly affectedDocs: readonly string[];
  readonly evidence: string;
  readonly detail: string;
  readonly nonMandatoryAction: string;
  readonly targetGate: string;
}

export interface AuditDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'CERTIFICADA' | 'VIGENTE';
  readonly context: string;
  readonly auditDetermination: string;
  readonly evidenceBasis: string;
  readonly relatedSections: readonly number[];
}

export interface AuditReadinessChecklistItem {
  readonly id: string;
  readonly code: string;
  readonly domain: string;
  readonly verificationStatement: string;
  readonly evidenceSource: string;
  readonly status: AuditResultScale;
}

export interface AuditGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly area:
    | 'Gobernanza y Certificación'
    | 'Evidencia y Trazabilidad'
    | 'Riesgos y Madurez'
    | 'Preparación Operativa';
  readonly definition: string;
  readonly relatedSections: readonly number[];
}

export interface AuditChangeLogEntry {
  readonly id: string;
  readonly version: string;
  readonly date: string;
  readonly author: string;
  readonly summary: string;
  readonly outcome: string;
}

export interface AuditDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly auditDate: string;
  readonly nonBibleMandate: string;
  readonly finalVerdict: AuditCertificationVerdict;
  readonly overallCompliancePct: number;
  readonly overallMaturity: AuditMaturityLevel;
  readonly overallRisk: AuditRiskLevel;
  readonly executiveSummary: string;
  readonly committeeComposition: readonly string[];
  readonly auditPhilosophy: readonly string[];
  readonly evaluationScale: readonly string[];
  readonly versionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly scope: string;
    readonly committeeAction: string;
  }>;
}
