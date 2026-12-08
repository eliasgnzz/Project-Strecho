import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSearch,
  Layers,
  Scale,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  AI_CHANGE_LOG,
  AI_DECISION_RECORDS,
  AI_DOCUMENT_CONTROL,
  AI_FINDINGS,
  AI_GLOSSARY,
  AI_PARTS,
  AI_RACI_MATRIX,
  AI_READINESS_CHECKLIST,
  AUDIT_INTEGRAL_SECTIONS,
  AUDITED_DOCUMENTS_SCORECARD,
  AuditFindingRecord,
  AuditGlossaryTerm,
  AuditResultScale,
  AuditRiskLevel,
} from '../docs/auditIntegral';
import { EngineSnapshot } from '../engine/useEngine';

interface AuditIntegralViewProps {
  snapshot: EngineSnapshot;
}

type AiSubView =
  | 'sections'
  | 'scorecard'
  | 'committee_checklist'
  | 'findings'
  | 'traceability'
  | 'adrs_glossary';

type FindingFilter = 'ALL' | AuditFindingRecord['kind'];
type GlossaryAreaFilter = 'ALL' | AuditGlossaryTerm['area'];

const RESULT_BADGE: Record<AuditResultScale, string> = {
  Cumple: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
  'Cumple con observaciones': 'bg-amber-500/15 border-amber-500/40 text-amber-300',
  'Requiere seguimiento': 'bg-orange-500/15 border-orange-500/40 text-orange-300',
  'No cumple': 'bg-rose-500/15 border-rose-500/40 text-rose-300',
};

const RISK_BADGE: Record<AuditRiskLevel, string> = {
  Bajo: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
  Medio: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
  Alto: 'bg-orange-500/15 border-orange-500/40 text-orange-300',
  Crítico: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
};

const FINDING_BADGE: Record<AuditFindingRecord['kind'], string> = {
  HALLAZGO: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
  OBSERVACIÓN: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
  RECOMENDACIÓN: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
};

const RACI_BADGE_STYLE: Record<'R' | 'A' | 'C' | 'I', { cls: string; label: string }> = {
  A: { cls: 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold', label: 'A · Accountable' },
  R: { cls: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-semibold', label: 'R · Responsible' },
  C: { cls: 'bg-sky-500/15 border-sky-500/40 text-sky-300', label: 'C · Consulted' },
  I: { cls: 'bg-[#161B23] border-[#28303D] text-[#8B94A3]', label: 'I · Informed' },
};

const DetailListBlock: React.FC<{
  title: string;
  tone: 'amber' | 'emerald' | 'sky' | 'slate';
  items: readonly string[];
}> = ({ title, tone, items }) => {
  const toneClass =
    tone === 'amber'
      ? 'text-amber-400'
      : tone === 'emerald'
      ? 'text-emerald-400'
      : tone === 'sky'
      ? 'text-sky-400'
      : 'text-[#C7CFD9]';
  return (
    <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2">
      <div className={`text-xs font-semibold ${toneClass}`}>{title}</div>
      <ul className="space-y-1.5 text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="text-[#6B7482] shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const AuditIntegralView: React.FC<AuditIntegralViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<AiSubView>('sections');
  const [selectedSectionNum, setSelectedSectionNum] = useState<number>(49);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [findingFilter, setFindingFilter] = useState<FindingFilter>('ALL');
  const [glossaryArea, setGlossaryArea] = useState<GlossaryAreaFilter>('ALL');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return AUDIT_INTEGRAL_SECTIONS;
    return AUDIT_INTEGRAL_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.code.toLowerCase().includes(normalizedQuery) ||
        s.objective.toLowerCase().includes(normalizedQuery) ||
        s.risksNarrative.toLowerCase().includes(normalizedQuery) ||
        s.documentaryEvidence.some((e) => e.toLowerCase().includes(normalizedQuery)) ||
        s.evaluatedDocuments.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        s.recommendations.some((r) => r.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredScorecard = useMemo(() => {
    if (!normalizedQuery) return AUDITED_DOCUMENTS_SCORECARD;
    return AUDITED_DOCUMENTS_SCORECARD.filter(
      (r) =>
        r.code.toLowerCase().includes(normalizedQuery) ||
        r.documentTitle.toLowerCase().includes(normalizedQuery) ||
        r.evidenceNote.toLowerCase().includes(normalizedQuery) ||
        r.resultStatus.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredFindings = useMemo(() => {
    return AI_FINDINGS.filter((f) => {
      if (findingFilter !== 'ALL' && f.kind !== findingFilter) return false;
      if (!normalizedQuery) return true;
      return (
        f.id.toLowerCase().includes(normalizedQuery) ||
        f.detail.toLowerCase().includes(normalizedQuery) ||
        f.evidence.toLowerCase().includes(normalizedQuery) ||
        f.nonMandatoryAction.toLowerCase().includes(normalizedQuery) ||
        f.affectedDocs.some((d) => d.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [findingFilter, normalizedQuery]);

  const filteredChecklist = useMemo(() => {
    if (!normalizedQuery) return AI_READINESS_CHECKLIST;
    return AI_READINESS_CHECKLIST.filter(
      (c) =>
        c.code.toLowerCase().includes(normalizedQuery) ||
        c.domain.toLowerCase().includes(normalizedQuery) ||
        c.verificationStatement.toLowerCase().includes(normalizedQuery) ||
        c.evidenceSource.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return AI_DECISION_RECORDS;
    return AI_DECISION_RECORDS.filter(
      (a) =>
        a.id.toLowerCase().includes(normalizedQuery) ||
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.context.toLowerCase().includes(normalizedQuery) ||
        a.auditDetermination.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return AI_GLOSSARY.filter((g) => {
      if (glossaryArea !== 'ALL' && g.area !== glossaryArea) return false;
      if (!normalizedQuery) return true;
      return (
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.area.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [glossaryArea, normalizedQuery]);

  const activeSection =
    filteredSections.find((s) => s.number === selectedSectionNum) ??
    filteredSections[0] ??
    AUDIT_INTEGRAL_SECTIONS[0];

  const activeSectionIndex = filteredSections.findIndex(
    (s) => s.number === activeSection.number
  );

  const openSectionByCode = (code: string) => {
    const num = Number(code.replace('AI-', ''));
    if (!Number.isNaN(num) && num >= 1 && num <= 50) {
      setSelectedSectionNum(num);
      setSubView('sections');
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Certification Banner */}
      <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300 font-semibold">
                {AI_DOCUMENT_CONTROL.documentId}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold">
                {AI_DOCUMENT_CONTROL.finalVerdict}
              </span>
              <span className="text-[#8B94A3]">v{AI_DOCUMENT_CONTROL.version}</span>
              <span className="text-[#8B94A3]">·</span>
              <span className="text-[#8B94A3]">{AI_DOCUMENT_CONTROL.auditDate}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FA]">
              {AI_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#A9B3C2] leading-relaxed">
              {AI_DOCUMENT_CONTROL.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular">
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">
                {isEs ? 'Cumplimiento' : 'Compliance'}
              </div>
              <div className="text-lg font-bold text-emerald-300">
                {AI_DOCUMENT_CONTROL.overallCompliancePct}%
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">
                {isEs ? 'Madurez' : 'Maturity'}
              </div>
              <div className="text-sm font-bold text-[#F5F7FA] mt-0.5">
                {AI_DOCUMENT_CONTROL.overallMaturity}
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">
                {isEs ? 'Riesgo Global' : 'Overall Risk'}
              </div>
              <div className="text-lg font-bold text-emerald-300">
                {AI_DOCUMENT_CONTROL.overallRisk}
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Sev-0 / Obs.</div>
              <div className="text-lg font-bold text-amber-300">0 / 5</div>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded border border-amber-500/30 bg-amber-500/5 text-xs text-amber-200 leading-relaxed flex items-start gap-2.5">
          <Scale className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>{AI_DOCUMENT_CONTROL.nonBibleMandate}</span>
        </div>

        {/* Sub-navigation + Live Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#0B0D10] border border-[#242B35]">
            {[
              { id: 'sections' as const, icon: FileSearch, label: isEs ? 'Secciones (50)' : 'Sections (50)' },
              { id: 'scorecard' as const, icon: Layers, label: isEs ? 'Cuadro de Mando (12 Docs)' : 'Scorecard (12 Docs)' },
              { id: 'committee_checklist' as const, icon: Users, label: isEs ? 'Comité, RACI y Checklist' : 'Committee, RACI & Checklist' },
              { id: 'findings' as const, icon: AlertTriangle, label: isEs ? 'Hallazgos, Obs. y Rec.' : 'Findings, Obs. & Rec.' },
              { id: 'traceability' as const, icon: ClipboardCheck, label: isEs ? 'Trazabilidad 50/50' : 'Traceability 50/50' },
              { id: 'adrs_glossary' as const, icon: ShieldCheck, label: isEs ? 'ADR-AI, Glosario y Cambios' : 'ADR-AI, Glossary & Log' },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubView(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                    subView === tab.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[240px] flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#8B94A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEs ? 'Buscar sección, OBS, ADR, doc...' : 'Search section, OBS, ADR...'}
              className="w-full pl-8 pr-3 py-1.5 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </section>

      {/* VIEW 1: 50 AUDIT SECTIONS READER */}
      {subView === 'sections' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Index */}
          <aside className="lg:col-span-4 rounded-md border border-[#242B35] bg-[#11151B] p-4 space-y-4 max-h-[760px] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#242B35] pb-2.5">
              <span className="text-xs font-semibold text-[#C7CFD9]">
                {isEs ? 'Índice de Auditoría' : 'Audit Index'}
              </span>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">
                {filteredSections.length} / 50
              </span>
            </div>

            {filteredSections.length === 0 ? (
              <div className="p-4 text-center space-y-2">
                <p className="text-xs text-[#8B94A3]">
                  {isEs ? 'Ninguna sección coincide con el filtro.' : 'No sections match the search.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1 rounded border border-[#28303D] bg-[#161B23] text-xs text-amber-300 cursor-pointer"
                >
                  {isEs ? 'Limpiar búsqueda' : 'Clear search'}
                </button>
              </div>
            ) : (
              AI_PARTS.map((part) => {
                const items = filteredSections.filter((s) => s.partId === part.id);
                if (items.length === 0) return null;
                return (
                  <div key={part.id} className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-amber-400 px-1 pt-1">
                      Parte {part.numeral} · {part.title}
                    </div>
                    {items.map((sec) => {
                      const isActive = activeSection.number === sec.number;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setSelectedSectionNum(sec.number)}
                          className={`w-full text-left px-3 py-2 rounded border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isActive
                              ? 'border-amber-500/60 bg-amber-500/10 text-[#F5F7FA]'
                              : 'border-transparent hover:border-[#242B35] hover:bg-[#161B23]/70 text-[#A9B3C2]'
                          }`}
                        >
                          <div className="min-w-0 truncate">
                            <span className="font-mono-tabular text-[#8B94A3] mr-2">
                              {sec.code}
                            </span>
                            <span className="font-medium">{sec.title}</span>
                          </div>
                          <span className="font-mono-tabular text-[11px] text-emerald-300 shrink-0">
                            {sec.compliancePercentage}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </aside>

          {/* Right Detail Panel */}
          <article className="lg:col-span-8 rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span className="px-2 py-0.5 rounded border border-amber-500/40 bg-amber-500/15 text-amber-300 font-semibold">
                    {activeSection.code}
                  </span>
                  <span className={`px-2 py-0.5 rounded border ${RESULT_BADGE[activeSection.resultStatus]}`}>
                    {activeSection.resultStatus}
                  </span>
                  <span className={`px-2 py-0.5 rounded border ${RISK_BADGE[activeSection.riskLevel]}`}>
                    Riesgo: {activeSection.riskLevel}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                  {activeSection.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeSectionIndex <= 0}
                  onClick={() => {
                    if (activeSectionIndex > 0) {
                      setSelectedSectionNum(filteredSections[activeSectionIndex - 1].number);
                    }
                  }}
                  className="p-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] disabled:opacity-40 cursor-pointer"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono-tabular text-[#8B94A3]">
                  {activeSection.number} / 50
                </span>
                <button
                  type="button"
                  disabled={activeSectionIndex >= filteredSections.length - 1}
                  onClick={() => {
                    if (activeSectionIndex < filteredSections.length - 1) {
                      setSelectedSectionNum(filteredSections[activeSectionIndex + 1].number);
                    }
                  }}
                  className="p-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] disabled:opacity-40 cursor-pointer"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section KPI Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10]">
                <div className="text-[#8B94A3]">Cumplimiento / Madurez</div>
                <div className="font-mono-tabular text-sm font-semibold text-[#F5F7FA] mt-0.5">
                  {activeSection.compliancePercentage}% · {activeSection.maturityLevel}
                </div>
              </div>
              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10]">
                <div className="text-[#8B94A3]">Estado de Aprobación</div>
                <div className="text-sm font-semibold text-emerald-300 mt-0.5">
                  {activeSection.approvalState}
                </div>
              </div>
              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10]">
                <div className="text-[#8B94A3]">Impacto en Desarrollo</div>
                <div className="text-xs text-[#D3D9E2] mt-0.5 leading-snug">
                  {activeSection.developmentImpact}
                </div>
              </div>
            </div>

            <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
              <div className="text-xs font-semibold text-amber-400">Objetivo de la Auditoría</div>
              <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                {activeSection.objective}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title="Evidencia Documental Verificada"
                tone="emerald"
                items={activeSection.documentaryEvidence}
              />
              <DetailListBlock
                title="Documentos Evaluados"
                tone="sky"
                items={activeSection.evaluatedDocuments}
              />
            </div>

            <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
              <div className="text-xs font-semibold text-amber-400">Riesgos o Brechas Identificadas</div>
              <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                {activeSection.risksNarrative}
              </p>
            </div>

            <DetailListBlock
              title="Recomendaciones No Obligatorias"
              tone="slate"
              items={activeSection.recommendations}
            />

            {activeSection.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] overflow-x-auto">
                <pre className="text-xs font-mono-tabular text-[#C7CFD9] leading-relaxed whitespace-pre">
                  {activeSection.diagramAscii}
                </pre>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#242B35]">
              <span className="text-xs text-[#8B94A3]">Referencias cruzadas:</span>
              {activeSection.crossReferences.map((ref) => (
                <button
                  key={ref}
                  type="button"
                  onClick={() => openSectionByCode(ref)}
                  className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/50 text-xs font-mono-tabular text-amber-300 cursor-pointer"
                >
                  {ref}
                </button>
              ))}
            </div>
          </article>
        </div>
      )}

      {/* VIEW 2: 12 DOCUMENT SCORECARD & AUDIT PRINCIPLES */}
      {subView === 'scorecard' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Cuadro de Mando por Documento Oficial ({filteredScorecard.length} / 12)
              </h3>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">
                Media Ponderada: {AI_DOCUMENT_CONTROL.overallCompliancePct}% · 0 Sev-0
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2.5 pr-3">Código</th>
                    <th className="py-2.5 pr-3">Documento</th>
                    <th className="py-2.5 pr-3">Resultado</th>
                    <th className="py-2.5 pr-3 text-right">%</th>
                    <th className="py-2.5 pr-3">Madurez</th>
                    <th className="py-2.5 pr-3">Riesgo</th>
                    <th className="py-2.5">Evidencia Principal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {filteredScorecard.map((row) => (
                    <tr key={row.id} className="hover:bg-[#161B23]/40 align-top">
                      <td className="py-3 pr-3 font-mono-tabular text-amber-300 whitespace-nowrap">
                        {row.code}
                      </td>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-[#F5F7FA]">{row.documentTitle}</div>
                        <div className="text-[11px] text-[#8B94A3]">{row.unitCount}</div>
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded border text-[11px] ${RESULT_BADGE[row.resultStatus]}`}>
                          {row.resultStatus}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-right font-mono-tabular font-semibold text-emerald-300">
                        {row.compliancePercentage}%
                      </td>
                      <td className="py-3 pr-3 text-[#D3D9E2] whitespace-nowrap">
                        {row.maturityLevel}
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded border text-[11px] ${RISK_BADGE[row.riskLevel]}`}>
                          {row.riskLevel}
                        </span>
                      </td>
                      <td className="py-3 text-[#A9B3C2] leading-relaxed">
                        {row.evidenceNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-[#F5F7FA]">
              9 Principios Rectores de la Auditoría Integral
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {AI_DOCUMENT_CONTROL.auditPhilosophy.map((p, i) => (
                <div
                  key={p}
                  className="p-3 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#D3D9E2] flex items-center gap-2.5"
                >
                  <span className="font-mono-tabular text-amber-400 font-bold">
                    0{i + 1}
                  </span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* VIEW 3: COMMITTEE, RACI & READINESS CHECKLIST */}
      {subView === 'committee_checklist' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Comité Ejecutivo de Auditoría (12 Direcciones Firmantes)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {AI_DOCUMENT_CONTROL.committeeComposition.map((role) => (
                <div
                  key={role}
                  className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#E6E8EC] flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Matriz RACI de Auditoría Independiente
              </h3>
              <div className="flex flex-wrap gap-2 text-[11px]">
                {(['A', 'R', 'C', 'I'] as const).map((code) => (
                  <span key={code} className={`px-2 py-0.5 rounded border ${RACI_BADGE_STYLE[code].cls}`}>
                    {RACI_BADGE_STYLE[code].label}
                  </span>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2 pr-3">Frente Auditado</th>
                    <th className="py-2 px-2 text-center">CEO/EP</th>
                    <th className="py-2 px-2 text-center">Gob.</th>
                    <th className="py-2 px-2 text-center">Creat.</th>
                    <th className="py-2 px-2 text-center">Tech</th>
                    <th className="py-2 px-2 text-center">Art/Nar/Aud</th>
                    <th className="py-2 px-2 text-center">Prod.</th>
                    <th className="py-2 px-2 text-center">QA/Live</th>
                    <th className="py-2 px-2 text-center">Sec.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {AI_RACI_MATRIX.map((row) => (
                    <tr key={row.id} className="hover:bg-[#161B23]/40">
                      <td className="py-2.5 pr-3 font-medium text-[#E6E8EC]">
                        {row.auditWorkstream}
                      </td>
                      {[
                        row.ceoExecProd,
                        row.governanceLead,
                        row.creativeGame,
                        row.techDir,
                        row.artNarrAudio,
                        row.prodDir,
                        row.qaLiveOps,
                        row.securityDir,
                      ].map((val, idx) => (
                        <td key={idx} className="py-2.5 px-2 text-center font-mono-tabular">
                          <span className={`inline-block w-6 py-0.5 rounded border text-[11px] ${RACI_BADGE_STYLE[val].cls}`}>
                            {val}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Checklist Final de Preparación ({filteredChecklist.length} / 12)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredChecklist.map((chk) => (
                <div
                  key={chk.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-semibold text-amber-300">
                      {chk.code} · {chk.domain}
                    </span>
                    <span className={`px-2 py-0.5 rounded border text-[11px] ${RESULT_BADGE[chk.status]}`}>
                      {chk.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">
                    {chk.verificationStatement}
                  </p>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    Evidencia: {chk.evidenceSource}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* VIEW 4: FINDINGS, OBSERVATIONS & RECOMMENDATIONS */}
      {subView === 'findings' && (
        <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242B35] pb-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Hallazgos, Observaciones y Recomendaciones ({filteredFindings.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'HALLAZGO', 'OBSERVACIÓN', 'RECOMENDACIÓN'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setFindingFilter(kind)}
                  className={`px-3 py-1 rounded border text-xs cursor-pointer ${
                    findingFilter === kind
                      ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-semibold'
                      : 'bg-[#0B0D10] border-[#242B35] text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  {kind === 'ALL' ? 'Todos (11)' : kind}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredFindings.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#F5F7FA]">{item.id}</span>
                    <span className={`px-2 py-0.5 rounded border ${FINDING_BADGE[item.kind]}`}>
                      {item.kind}
                    </span>
                    <span className={`px-2 py-0.5 rounded border ${RISK_BADGE[item.severity]}`}>
                      Severidad: {item.severity}
                    </span>
                  </div>
                  <span className="text-[#8B94A3]">Gate objetivo: {item.targetGate}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#E6E8EC] leading-relaxed">{item.detail}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#A9B3C2]">
                  <div className="p-2.5 rounded border border-[#242B35]/70 bg-[#11151B]">
                    <span className="text-[#8B94A3] font-semibold">Evidencia: </span>
                    {item.evidence}
                  </div>
                  <div className="p-2.5 rounded border border-[#242B35]/70 bg-[#11151B]">
                    <span className="text-amber-400 font-semibold">Acción no obligatoria: </span>
                    {item.nonMandatoryAction}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW 5: 50-SECTION TRACEABILITY TABLE */}
      {subView === 'traceability' && (
        <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
            Matriz de Cumplimiento Completa ({filteredSections.length} / 50 Secciones)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#242B35] text-[#8B94A3]">
                  <th className="py-2 pr-3">Código</th>
                  <th className="py-2 pr-3">Sección</th>
                  <th className="py-2 pr-3">Resultado</th>
                  <th className="py-2 pr-3 text-right">%</th>
                  <th className="py-2 pr-3">Madurez</th>
                  <th className="py-2 pr-3">Riesgo</th>
                  <th className="py-2">Estado Aprobación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242B35]/60">
                {filteredSections.map((s) => (
                  <tr key={s.id} className="hover:bg-[#161B23]/40">
                    <td className="py-2 pr-3 font-mono-tabular">
                      <button
                        type="button"
                        onClick={() => openSectionByCode(s.code)}
                        className="text-amber-300 hover:underline cursor-pointer"
                      >
                        {s.code}
                      </button>
                    </td>
                    <td className="py-2 pr-3 font-medium text-[#F5F7FA]">{s.title}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded border text-[11px] ${RESULT_BADGE[s.resultStatus]}`}>
                        {s.resultStatus}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right font-mono-tabular text-emerald-300 font-semibold">
                      {s.compliancePercentage}%
                    </td>
                    <td className="py-2 pr-3 text-[#C7CFD9] whitespace-nowrap">{s.maturityLevel}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded border text-[11px] ${RISK_BADGE[s.riskLevel]}`}>
                        {s.riskLevel}
                      </span>
                    </td>
                    <td className="py-2 text-[#A9B3C2]">{s.approvalState}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* VIEW 6: ADR-AI, GLOSSARY & CHANGE LOG */}
      {subView === 'adrs_glossary' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Registro de Decisiones de Auditoría ({filteredAdrs.length} ADR-AI)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdrs.map((adr) => (
                <div
                  key={adr.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-300 font-bold">{adr.id}</span>
                    <span className="px-2 py-0.5 rounded border border-emerald-500/40 bg-emerald-500/15 text-emerald-300">
                      {adr.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{adr.title}</div>
                  <p className="text-xs text-[#A9B3C2]">{adr.context}</p>
                  <p className="text-xs text-[#E6E8EC] leading-relaxed">
                    <strong className="text-amber-300">Determinación: </strong>
                    {adr.auditDetermination}
                  </p>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    Base: {adr.evidenceBasis}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Glosario Ejecutivo de Auditoría ({filteredGlossary.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    'ALL',
                    'Gobernanza y Certificación',
                    'Evidencia y Trazabilidad',
                    'Riesgos y Madurez',
                    'Preparación Operativa',
                  ] as const
                ).map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setGlossaryArea(area)}
                    className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
                      glossaryArea === area
                        ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-semibold'
                        : 'bg-[#0B0D10] border-[#242B35] text-[#8B94A3]'
                    }`}
                  >
                    {area === 'ALL' ? 'Todas las áreas' : area}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredGlossary.map((g) => (
                <div
                  key={g.id}
                  className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-amber-300">{g.term}</span>
                    <span className="text-[11px] text-[#8B94A3]">{g.area}</span>
                  </div>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">{g.definition}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-[#F5F7FA]">
              Historial de Revisiones del Comité de Auditoría
            </h3>
            <div className="space-y-2">
              {AI_CHANGE_LOG.map((chg) => (
                <div
                  key={chg.id}
                  className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10] text-xs space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
                    <span className="text-amber-300 font-semibold">
                      v{chg.version} · {chg.date}
                    </span>
                    <span className="text-emerald-300">{chg.outcome}</span>
                  </div>
                  <p className="text-[#E6E8EC]">{chg.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
