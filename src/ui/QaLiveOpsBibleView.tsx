import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  BUG_SEVERITY_MATRIX,
  INCIDENT_RESPONSE_PLAYBOOKS,
  LIVEOPS_DEPLOYMENT_RINGS,
  PLATFORM_COMPATIBILITY_MATRIX,
  QA_BIBLE_PARTS,
  QA_DECISION_RECORDS,
  QA_DOCUMENT_CONTROL,
  QA_GLOSSARY,
  QA_LIVEOPS_BIBLE_CHAPTERS,
  QA_NAMING_CONVENTIONS,
  QA_RACI_MATRIX,
  QA_STANDARD_OPERATING_PROCEDURES,
  QaGlossaryTerm,
} from '../docs/qaLiveOpsBible';
import { EngineSnapshot } from '../engine/useEngine';

interface QaLiveOpsBibleViewProps {
  snapshot: EngineSnapshot;
}

type QaSubView =
  | 'chapters'
  | 'raci_sev'
  | 'platforms_rings'
  | 'playbooks_sops'
  | 'traceability'
  | 'adrs_glossary';

type GlossaryAreaFilter = 'ALL' | QaGlossaryTerm['area'];

const RACI_BADGE_STYLE: Record<'R' | 'A' | 'C' | 'I', { cls: string; label: string }> = {
  A: { cls: 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold', label: 'A · Accountable' },
  R: { cls: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-semibold', label: 'R · Responsible' },
  C: { cls: 'bg-sky-500/15 border-sky-500/40 text-sky-300', label: 'C · Consulted' },
  I: { cls: 'bg-[#161B23] border-[#28303D] text-[#8B94A3]', label: 'I · Informed' },
};

const SEVERITY_ACCENT: Record<string, string> = {
  'Sev-0 · Blocker': 'text-rose-400',
  'Sev-1 · Crítica': 'text-amber-400',
  'Sev-2 · Mayor': 'text-sky-400',
  'Sev-3 · Menor': 'text-emerald-400',
};

export const QaLiveOpsBibleView: React.FC<QaLiveOpsBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<QaSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [glossaryArea, setGlossaryArea] = useState<GlossaryAreaFilter>('ALL');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return QA_LIVEOPS_BIBLE_CHAPTERS;
    return QA_LIVEOPS_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        ch.mandatoryStandards.some((m) => m.toLowerCase().includes(normalizedQuery)) ||
        ch.metrics.some((m) => m.toLowerCase().includes(normalizedQuery)) ||
        ch.bibleIntegrations.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredRaci = useMemo(() => {
    if (!normalizedQuery) return QA_RACI_MATRIX;
    return QA_RACI_MATRIX.filter((r) =>
      r.processOrGate.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredPlaybooks = useMemo(() => {
    if (!normalizedQuery) return INCIDENT_RESPONSE_PLAYBOOKS;
    return INCIDENT_RESPONSE_PLAYBOOKS.filter(
      (p) =>
        p.code.toLowerCase().includes(normalizedQuery) ||
        p.scenario.toLowerCase().includes(normalizedQuery) ||
        p.immediateContainment.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredSops = useMemo(() => {
    if (!normalizedQuery) return QA_STANDARD_OPERATING_PROCEDURES;
    return QA_STANDARD_OPERATING_PROCEDURES.filter(
      (s) =>
        s.code.toLowerCase().includes(normalizedQuery) ||
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.trigger.toLowerCase().includes(normalizedQuery) ||
        s.executionSteps.some((step) => step.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return QA_DECISION_RECORDS;
    return QA_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredConventions = useMemo(() => {
    if (!normalizedQuery) return QA_NAMING_CONVENTIONS;
    return QA_NAMING_CONVENTIONS.filter(
      (c) =>
        c.prefix.toLowerCase().includes(normalizedQuery) ||
        c.domain.toLowerCase().includes(normalizedQuery) ||
        c.example.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return QA_GLOSSARY.filter((g) => {
      if (glossaryArea !== 'ALL' && g.area !== glossaryArea) return false;
      if (!normalizedQuery) return true;
      return (
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.area.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [glossaryArea, normalizedQuery]);

  const activeChapter =
    QA_LIVEOPS_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    QA_LIVEOPS_BIBLE_CHAPTERS[0];

  const activePart = QA_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/QA-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Cover & Charter */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{QA_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{QA_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{QA_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {QA_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-3xl">
              {QA_DOCUMENT_CONTROL.subtitle} · {QA_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>

          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0 max-w-sm">
            <div className="text-[#8B94A3] font-semibold">
              {isEs ? 'Rango de Precedencia (PE-MI-1.0)' : 'Precedence Rank (PE-MI-1.0)'}
            </div>
            <div className="text-amber-300 font-medium leading-snug">
              {QA_DOCUMENT_CONTROL.precedenceRank}
            </div>
          </div>
        </div>

        {/* Non-Redundancy & Governance Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-[#242B35]">
          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-amber-400">
              {isEs ? 'Frontera de No Redundancia' : 'Non-Redundancy Charter'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {QA_DOCUMENT_CONTROL.nonRedundancyBoundary}
            </p>
          </div>

          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400">
              {isEs ? 'Reglas Oficiales de Gobernanza' : 'Official Governance Rules'}
            </div>
            <ul className="space-y-1 text-xs text-[#D3D9E2]">
              {QA_DOCUMENT_CONTROL.committeeGovernanceRules.map((rule) => (
                <li key={rule} className="leading-snug">
                  · {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 9 Immutable Philosophy Pillars */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#8B94A3]">
            {isEs
              ? 'Filosofía de QA y Live Operations (9 Principios Permanentes)'
              : 'QA & Live Operations Philosophy (9 Core Principles)'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {QA_DOCUMENT_CONTROL.nineQualityPillars.map((pillar, idx) => (
              <div
                key={pillar}
                className="px-3 py-2 rounded border border-[#242B35] bg-[#161B23]/70 text-xs text-[#C7CFD9] leading-snug flex items-start gap-2"
              >
                <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                  0{idx + 1}.
                </span>
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-Navigation & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
          {[
            { id: 'chapters' as const, label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
            { id: 'raci_sev' as const, label: isEs ? 'RACI y Severidad (Sev-0..3)' : 'RACI & Severity' },
            { id: 'platforms_rings' as const, label: isEs ? 'PC / Tablet / Móvil y Canary' : 'Platforms & Canary Rings' },
            { id: 'playbooks_sops' as const, label: isEs ? 'Playbooks de Crisis y SOPs (6)' : 'Incident Playbooks & SOPs' },
            { id: 'traceability' as const, label: isEs ? 'Trazabilidad Inter-Biblias' : 'Cross-Bible Traceability' },
            { id: 'adrs_glossary' as const, label: isEs ? 'ADRs, Prefijos y Glosario' : 'ADRs, Prefixes & Glossary' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubView(tab.id)}
              className={`px-3.5 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                subView === tab.id
                  ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                  : 'text-[#8B94A3] hover:text-[#E6E8EC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="relative flex items-center w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-[#8B94A3] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEs
                ? 'Buscar capítulo, Sev-0, SOP, Canary...'
                : 'Search chapter, Sev-0, SOP, Canary...'
            }
            className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#242B35] bg-[#11151B] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </label>
      </div>

      {/* VIEW 1: 50 CHAPTERS */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Index */}
          <aside className="lg:col-span-4 rounded-lg border border-[#242B35] bg-[#11151B] p-3 space-y-3 max-h-[840px] overflow-y-auto">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[#242B35] text-xs">
              <span className="font-semibold text-[#E6E8EC]">
                {isEs ? 'Índice Maestro QA & Live Ops' : 'QA & Live Ops Index'}
              </span>
              <span className="font-mono-tabular text-[#8B94A3]">
                {filteredChapters.length} / 50
              </span>
            </div>

            {filteredChapters.length === 0 ? (
              <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3]">
                <p>{isEs ? 'No hay capítulos coincidentes.' : 'No matching chapters.'}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
                >
                  {isEs ? 'Limpiar búsqueda' : 'Clear search'}
                </button>
              </div>
            ) : (
              QA_BIBLE_PARTS.map((part) => {
                const partChapters = filteredChapters.filter((c) => c.partId === part.id);
                if (partChapters.length === 0) return null;
                return (
                  <div key={part.id} className="space-y-1">
                    <div className="px-2 pt-2 pb-1 text-[11px] font-semibold text-amber-400">
                      {part.numeral} · {part.title}
                    </div>
                    {partChapters.map((ch) => {
                      const isActive = ch.number === activeChapter.number;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setSelectedChapterNum(ch.number)}
                          className={`w-full text-left px-2.5 py-2 rounded text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-amber-600/20 border border-amber-500/60 text-[#F5F7FA]'
                              : 'hover:bg-[#161B23] border border-transparent text-[#A3ACB9]'
                          }`}
                        >
                          <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                            {ch.code}
                          </span>
                          <span className="leading-snug">{ch.title}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </aside>

          {/* Right Chapter Detail */}
          <article className="lg:col-span-8 rounded-lg border border-[#242B35] bg-[#11151B] p-6 space-y-6">
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#242B35]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
                  <span>{activeChapter.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePart?.numeral}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8B94A3]">{activeChapter.ownerRole}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5F7FA] text-balance">
                  {activeChapter.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeChapter.number <= 1}
                  onClick={() => jumpToChapter(activeChapter.number - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] disabled:opacity-40 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Anterior' : 'Prev'}</span>
                </button>
                <button
                  type="button"
                  disabled={activeChapter.number >= 50}
                  onClick={() => jumpToChapter(activeChapter.number + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] disabled:opacity-40 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEs ? 'Siguiente' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Objetivos' : 'Objectives'}
                tone="amber"
                items={activeChapter.objectives}
              />
              <DetailListBlock
                title={isEs ? 'Responsabilidades' : 'Responsibilities'}
                tone="emerald"
                items={activeChapter.responsibilities}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Procesos' : 'Processes'}
                tone="sky"
                items={activeChapter.processes}
              />
              <DetailListBlock
                title={isEs ? 'Estándares Obligatorios' : 'Mandatory Standards'}
                tone="amber"
                items={activeChapter.mandatoryStandards}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Métricas y Umbrales' : 'Metrics & Thresholds'}
                tone="emerald"
                items={activeChapter.metrics}
              />
              <DetailListBlock
                title={isEs ? 'Criterios de Aprobación' : 'Approval Criteria'}
                tone="sky"
                items={activeChapter.approvalCriteria}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Riesgos' : 'Risks'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.risks}
                </p>
              </div>
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Estrategias de Mitigación' : 'Mitigation Strategies'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.mitigationStrategies}
                </p>
              </div>
            </div>

            <DetailListBlock
              title={isEs ? 'Ejemplos Prácticos de Proyecto' : 'Practical Studio Examples'}
              tone="slate"
              items={activeChapter.practicalExamples}
            />

            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Flujo / Arquitectura Operativa' : 'Operational Flow Diagram'}
                </div>
                <pre className="text-xs font-mono-tabular text-amber-300/90 leading-relaxed whitespace-pre">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Integración con Biblias Aprobadas' : 'Approved Bible Integrations'}
                </div>
                <div className="text-xs text-[#C7CFD9]">
                  {activeChapter.bibleIntegrations.join(' · ')}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {activeChapter.crossReferences.map((ref) => (
                  <button
                    key={ref}
                    type="button"
                    onClick={() => handleCrossRefClick(ref)}
                    className="px-2.5 py-1 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 hover:text-amber-300 text-xs font-mono-tabular text-[#C7CFD9] cursor-pointer whitespace-nowrap"
                  >
                    {ref}
                  </button>
                ))}
              </div>
            </footer>
          </article>
        </div>
      )}

      {/* VIEW 2: RACI & SEVERITY MATRIX */}
      {subView === 'raci_sev' && (
        <div className="space-y-6">
          {/* Bug Severity Matrix */}
          <section className="space-y-3">
            <div className="text-xs font-semibold text-amber-400">
              {isEs ? 'Matriz Oficial de Severidad, SLAs y Política de Release' : 'Official Severity & Release Gate Matrix'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BUG_SEVERITY_MATRIX.map((tier) => (
                <div
                  key={tier.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className={`font-display text-base font-bold ${SEVERITY_ACCENT[tier.severity] ?? 'text-[#F5F7FA]'}`}>
                      {tier.severity}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#C7CFD9]">
                      {tier.releasePolicy}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tabular text-[#8B94A3]">
                    <span>Triage: <strong className="text-[#E6E8EC]">{tier.triageSla}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Resolución: <strong className="text-[#E6E8EC]">{tier.resolutionSla}</strong></span>
                  </div>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">{tier.criteria}</p>
                  <p className="text-xs text-[#9AA4B2] leading-relaxed">
                    <strong className="text-[#E6E8EC]">Ejemplos: </strong>
                    {tier.studioExamples}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* RACI Table */}
          <section className="space-y-3">
            <div className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
                <Users className="w-4 h-4 text-amber-400" />
                <span>
                  {isEs
                    ? 'Matriz RACI de QA y Live Operations (11 Departamentos Gobernados)'
                    : 'QA & Live Operations RACI Matrix (11 Governed Departments)'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                {(['A', 'R', 'C', 'I'] as const).map((code) => (
                  <span
                    key={code}
                    className={`px-2 py-0.5 rounded border ${RACI_BADGE_STYLE[code].cls}`}
                  >
                    {RACI_BADGE_STYLE[code].label}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] text-[11px]">
                    <th className="py-3 px-4 font-semibold">Proceso o Puerta Crítica</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">QA</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">QE</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">Release</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">LiveOps</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">Backend</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">DevOps</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">Soporte</th>
                    <th className="py-3 px-2.5 text-center font-mono-tabular">Prod/Ing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]">
                  {filteredRaci.map((row) => (
                    <tr key={row.id} className="hover:bg-[#161B23]/60">
                      <td className="py-3 px-4 font-medium text-[#E6E8EC] min-w-[260px]">
                        {row.processOrGate}
                      </td>
                      {(
                        [
                          row.qa,
                          row.qe,
                          row.release,
                          row.liveOps,
                          row.backendOnline,
                          row.devOps,
                          row.supportCommunity,
                          row.prodEng,
                        ] as const
                      ).map((val, idx) => (
                        <td key={`${row.id}_${idx}`} className="py-3 px-2.5 text-center">
                          <span
                            className={`inline-block w-7 py-0.5 rounded border font-mono-tabular text-xs ${RACI_BADGE_STYLE[val].cls}`}
                          >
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
        </div>
      )}

      {/* VIEW 3: PLATFORMS & CANARY RINGS */}
      {subView === 'platforms_rings' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <MonitorSmartphone className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Perfiles de Certificación Multiplataforma (PC · Tablets · Teléfonos Móviles)'
                  : 'Multiplatform Certification Profiles (PC · Tablets · Mobile Phones)'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {PLATFORM_COMPATIBILITY_MATRIX.map((p) => (
                <div
                  key={p.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
                >
                  <h3 className="font-display text-lg font-bold text-[#F5F7FA] pb-2 border-b border-[#242B35]">
                    {p.platform}
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    <div>
                      <span className="text-[#8B94A3] font-semibold block">Perfil Hardware</span>
                      <span className="text-[#E6E8EC] font-mono-tabular">{p.targetProfile}</span>
                    </div>
                    <div>
                      <span className="text-emerald-400 font-semibold block">FPS y Frame-Time</span>
                      <span className="text-[#D3D9E2] font-mono-tabular">{p.frameTimeAndFps}</span>
                    </div>
                    <div>
                      <span className="text-amber-400 font-semibold block">Techo de Memoria</span>
                      <span className="text-[#D3D9E2] font-mono-tabular">{p.memoryCeiling}</span>
                    </div>
                    <div>
                      <span className="text-sky-400 font-semibold block">Térmica y Batería</span>
                      <span className="text-[#C7CFD9]">{p.thermalAndBatteryPolicy}</span>
                    </div>
                    <div className="pt-2 border-t border-[#242B35]">
                      <span className="text-[#8B94A3] font-semibold block">Checklist de Tienda</span>
                      <span className="text-[#9AA4B2]">{p.storeCertificationChecklist}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Activity className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Anillos de Despliegue Progresivo (Ring 0 → Ring 3)'
                  : 'Progressive Deployment Rings (Ring 0 → Ring 3)'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LIVEOPS_DEPLOYMENT_RINGS.map((ring) => (
                <div
                  key={ring.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className="font-mono-tabular font-bold text-amber-400">
                      {ring.ringCode}
                    </span>
                    <span className="font-mono-tabular text-[#8B94A3]">
                      {ring.trafficShare} · Bake: {ring.bakeWindow}
                    </span>
                  </div>
                  <p className="text-[#E6E8EC]">{ring.audience}</p>
                  <p className="text-rose-300">
                    <strong className="text-rose-400">Umbral Auto-Abort: </strong>
                    {ring.automaticAbortThresholds}
                  </p>
                  <p className="font-mono-tabular text-[#8B94A3]">
                    Propietarios: <span className="text-[#C7CFD9]">{ring.verificationOwners}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* VIEW 4: INCIDENT PLAYBOOKS & SOPs */}
      {subView === 'playbooks_sops' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <div className="text-xs font-semibold text-rose-400">
              {isEs
                ? 'Playbooks de Respuesta a Incidentes Críticos (PB-SEV0..SEV2)'
                : 'Critical Incident Response Playbooks'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPlaybooks.map((pb) => (
                <div
                  key={pb.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className="font-mono-tabular font-bold text-amber-400">{pb.code}</span>
                    <span className="font-mono-tabular font-semibold text-rose-400">
                      {pb.severity} · MTTD {pb.mttdTarget} · MTTR {pb.mttrTarget}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F5F7FA]">{pb.scenario}</h3>
                  <p className="text-[#C7CFD9]">
                    <strong className="text-[#8B94A3]">Disparador: </strong>
                    {pb.detectionTrigger}
                  </p>
                  <p className="text-emerald-300">
                    <strong className="text-emerald-400">Contención inmediata: </strong>
                    {pb.immediateContainment}
                  </p>
                  <p className="text-[#9AA4B2]">
                    <strong className="text-sky-400">Comunicación: </strong>
                    {pb.externalCommsProtocol}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="text-xs font-semibold text-amber-400">
              {isEs
                ? 'Procedimientos Operativos Estándar (SOP-01 a SOP-06)'
                : 'Standard Operating Procedures (SOP-01 to SOP-06)'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSops.map((sop) => (
                <div
                  key={sop.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className="font-mono-tabular font-bold text-amber-400">{sop.code}</span>
                    <span className="text-[#8B94A3]">{sop.owners}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F5F7FA]">{sop.title}</h3>
                  <p className="text-[#9AA4B2]">
                    <strong className="text-[#E6E8EC]">Disparador: </strong>
                    {sop.trigger}
                  </p>
                  <ol className="space-y-1.5 text-[#D3D9E2]">
                    {sop.executionSteps.map((step, i) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-[#242B35] space-y-1">
                    <div className="text-emerald-400 font-semibold">Lista de Verificación:</div>
                    {sop.verificationChecklist.map((chk) => (
                      <div key={chk} className="text-[#C7CFD9]">
                        · {chk}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* VIEW 5: CROSS-BIBLE TRACEABILITY */}
      {subView === 'traceability' && (
        <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] text-[11px]">
                <th className="py-3 px-4 font-mono-tabular">Capítulo</th>
                <th className="py-3 px-4">Título y Responsable</th>
                <th className="py-3 px-4">Integración con Biblias Hermanas</th>
                <th className="py-3 px-4">Criterios Clave de Salida</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242B35]">
              {filteredChapters.map((ch) => (
                <tr key={ch.id} className="hover:bg-[#161B23]/60 align-top">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => jumpToChapter(ch.number)}
                      className="font-mono-tabular font-semibold text-amber-400 hover:underline cursor-pointer"
                    >
                      {ch.code}
                    </button>
                  </td>
                  <td className="py-3 px-4 min-w-[210px]">
                    <div className="font-medium text-[#F5F7FA]">{ch.title}</div>
                    <div className="text-[11px] text-[#8B94A3] mt-0.5">{ch.ownerRole}</div>
                  </td>
                  <td className="py-3 px-4 text-[#C7CFD9] min-w-[230px]">
                    {ch.bibleIntegrations.join(' · ')}
                  </td>
                  <td className="py-3 px-4 text-[#9AA4B2] min-w-[230px]">
                    {ch.approvalCriteria.join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW 6: ADRs, NAMING CONVENTIONS & GLOSSARY */}
      {subView === 'adrs_glossary' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <GitBranch className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Registro de Decisiones (ADR-QA-001 a ADR-QA-008)'
                  : 'QA Decision Records (ADR-QA-001 to ADR-QA-008)'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdrs.map((adr) => (
                <div
                  key={adr.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-amber-400">
                      {adr.id}
                    </span>
                    <span className="px-2 py-0.5 rounded border border-emerald-500/40 bg-emerald-500/10 text-[11px] font-mono-tabular text-emerald-300">
                      {adr.status}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F5F7FA]">{adr.title}</h3>
                  <div className="space-y-2 text-xs text-[#C7CFD9] leading-relaxed">
                    <p>
                      <strong className="text-[#8B94A3]">Contexto: </strong>
                      {adr.context}
                    </p>
                    <p>
                      <strong className="text-emerald-400">Decisión: </strong>
                      {adr.decision}
                    </p>
                    <p>
                      <strong className="text-sky-400">Impacto QA & Live: </strong>
                      {adr.qaAndLiveImpact}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#242B35] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono-tabular text-[#8B94A3]">{adr.crossBibleAlignment}</span>
                    <div className="flex flex-wrap gap-1">
                      {adr.relatedChapters.map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => jumpToChapter(n)}
                          className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 text-amber-300 font-mono-tabular cursor-pointer"
                        >
                          QA-{String(n).padStart(2, '0')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <BookOpen className="w-4 h-4" />
              <span>
                {isEs ? 'Convenciones Oficiales de Nomenclatura (9 Prefijos)' : 'Official Naming Conventions (9 Prefixes)'}
              </span>
            </div>

            <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] text-[11px]">
                    <th className="py-2.5 px-4 font-mono-tabular">Prefijo</th>
                    <th className="py-2.5 px-4">Dominio</th>
                    <th className="py-2.5 px-4 font-mono-tabular">Patrón</th>
                    <th className="py-2.5 px-4 font-mono-tabular">Ejemplo</th>
                    <th className="py-2.5 px-4">Propietario</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]">
                  {filteredConventions.map((conv) => (
                    <tr key={conv.prefix} className="hover:bg-[#161B23]/60">
                      <td className="py-2.5 px-4 font-mono-tabular font-bold text-amber-400">
                        {conv.prefix}
                      </td>
                      <td className="py-2.5 px-4 text-[#E6E8EC]">{conv.domain}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#C7CFD9]">{conv.pattern}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-emerald-300">{conv.example}</td>
                      <td className="py-2.5 px-4 text-[#8B94A3]">{conv.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-semibold text-emerald-400">
                {isEs ? 'Glosario Oficial de QA y Live Operations (14 Términos)' : 'Official QA & Live Ops Glossary'}
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
                {(
                  [
                    'ALL',
                    'QA y Testing',
                    'Builds y Releases',
                    'Live Ops y Telemetría',
                    'Incidentes y Resiliencia',
                  ] as const
                ).map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setGlossaryArea(area)}
                    className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                      glossaryArea === area
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {area === 'ALL' ? (isEs ? 'Todos' : 'All') : area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredGlossary.map((g) => (
                <div
                  key={g.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-[#F5F7FA]">{g.term}</h4>
                    <span className="text-[11px] font-mono-tabular text-[#8B94A3]">{g.area}</span>
                  </div>
                  <p className="text-xs text-[#C7CFD9] leading-relaxed">{g.definition}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {g.relatedChapters.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => jumpToChapter(n)}
                        className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 text-[11px] font-mono-tabular text-amber-300 cursor-pointer"
                      >
                        QA-{String(n).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

interface DetailListBlockProps {
  title: string;
  tone: 'amber' | 'emerald' | 'sky' | 'slate';
  items: readonly string[];
}

const TONE_MAP: Record<DetailListBlockProps['tone'], string> = {
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  slate: 'text-[#8B94A3]',
};

const DetailListBlock: React.FC<DetailListBlockProps> = ({ title, tone, items }) => (
  <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2">
    <div className={`text-xs font-semibold ${TONE_MAP[tone]}`}>{title}</div>
    <ul className="space-y-1.5 text-xs text-[#D3D9E2] leading-relaxed">
      {items.map((item, idx) => (
        <li key={`${idx}_${item.slice(0, 24)}`} className="flex items-start gap-2">
          <span className="font-mono-tabular text-[#6B7482] shrink-0">·</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);
