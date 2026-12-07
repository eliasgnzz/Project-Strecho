import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Layers,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  FIVE_YEAR_PRODUCTION_CADENCE,
  PR_DOCUMENT_CONTROL,
  PRODUCTION_BIBLE_CHAPTERS,
  PRODUCTION_BIBLE_PARTS,
  PRODUCTION_DECISION_RECORDS,
  PRODUCTION_GLOSSARY,
  PRODUCTION_MILESTONE_GATES,
  PRODUCTION_NAMING_CONVENTIONS,
  ProductionGlossaryTerm,
  STUDIO_RACI_MATRIX,
} from '../docs/productionBible';
import { EngineSnapshot } from '../engine/useEngine';

interface ProductionBibleViewProps {
  snapshot: EngineSnapshot;
}

type ProductionSubView =
  | 'chapters'
  | 'raci'
  | 'gates'
  | 'cadence'
  | 'traceability'
  | 'governance';

type GlossaryAreaFilter = 'ALL' | ProductionGlossaryTerm['area'];

const RACI_CELL_STYLE: Record<'R' | 'A' | 'C' | 'I', { badge: string; label: string }> = {
  A: {
    badge: 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold',
    label: 'A · Accountable',
  },
  R: {
    badge: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-semibold',
    label: 'R · Responsible',
  },
  C: {
    badge: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
    label: 'C · Consulted',
  },
  I: {
    badge: 'bg-[#161B23] border-[#28303D] text-[#8B94A3]',
    label: 'I · Informed',
  },
};

export const ProductionBibleView: React.FC<ProductionBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<ProductionSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [glossaryArea, setGlossaryArea] = useState<GlossaryAreaFilter>('ALL');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return PRODUCTION_BIBLE_CHAPTERS;
    return PRODUCTION_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        ch.mandatoryStandards.some((m) => m.toLowerCase().includes(normalizedQuery)) ||
        ch.bibleRelations.some((b) => b.toLowerCase().includes(normalizedQuery)) ||
        ch.processes.some((p) => p.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredRaci = useMemo(() => {
    if (!normalizedQuery) return STUDIO_RACI_MATRIX;
    return STUDIO_RACI_MATRIX.filter((r) =>
      r.processOrGate.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGates = useMemo(() => {
    if (!normalizedQuery) return PRODUCTION_MILESTONE_GATES;
    return PRODUCTION_MILESTONE_GATES.filter(
      (g) =>
        g.code.toLowerCase().includes(normalizedQuery) ||
        g.stage.toLowerCase().includes(normalizedQuery) ||
        g.primaryGoal.toLowerCase().includes(normalizedQuery) ||
        g.exitCriteria.toLowerCase().includes(normalizedQuery) ||
        g.gateSignOffOwners.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredCadence = useMemo(() => {
    if (!normalizedQuery) return FIVE_YEAR_PRODUCTION_CADENCE;
    return FIVE_YEAR_PRODUCTION_CADENCE.filter(
      (c) =>
        c.yearLabel.toLowerCase().includes(normalizedQuery) ||
        c.majorExpansion.toLowerCase().includes(normalizedQuery) ||
        c.studioFocus.toLowerCase().includes(normalizedQuery) ||
        c.seasonalAndEventRhythm.toLowerCase().includes(normalizedQuery) ||
        c.technicalAndQualityGate.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return PRODUCTION_DECISION_RECORDS;
    return PRODUCTION_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery) ||
        adr.crossBibleAlignment.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredConventions = useMemo(() => {
    if (!normalizedQuery) return PRODUCTION_NAMING_CONVENTIONS;
    return PRODUCTION_NAMING_CONVENTIONS.filter(
      (c) =>
        c.prefix.toLowerCase().includes(normalizedQuery) ||
        c.domain.toLowerCase().includes(normalizedQuery) ||
        c.pattern.toLowerCase().includes(normalizedQuery) ||
        c.example.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return PRODUCTION_GLOSSARY.filter((g) => {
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
    PRODUCTION_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    PRODUCTION_BIBLE_CHAPTERS[0];

  const activePart = PRODUCTION_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/PR-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Charter & Control Header */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{PR_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{PR_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{PR_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {PR_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-3xl">
              {PR_DOCUMENT_CONTROL.subtitle} · {PR_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>

          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0 max-w-sm">
            <div className="text-[#8B94A3] uppercase tracking-wider font-semibold">
              {isEs ? 'Rango de Precedencia (PE-MI-1.0)' : 'Precedence Rank (PE-MI-1.0)'}
            </div>
            <div className="text-amber-300 font-medium leading-snug">
              {PR_DOCUMENT_CONTROL.precedenceRank}
            </div>
          </div>
        </div>

        {/* Non-Redundancy & Governance Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-[#242B35]">
          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {isEs ? 'Frontera de No Redundancia' : 'Non-Redundancy Charter'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {PR_DOCUMENT_CONTROL.nonRedundancyBoundary}
            </p>
          </div>

          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {isEs ? 'Reglas de Comité y Ejecución' : 'Committee Execution Rules'}
            </div>
            <ul className="space-y-1 text-xs text-[#D3D9E2]">
              {PR_DOCUMENT_CONTROL.committeeGovernanceRules.map((rule) => (
                <li key={rule} className="leading-snug">
                  · {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 10 Immutable Production Philosophy Pillars */}
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B94A3]">
            {isEs ? 'Decálogo Oficial de Producción (10 Reglas Inviolables)' : '10 Immutable Production Rules'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {PR_DOCUMENT_CONTROL.tenProductionPillars.map((pillar, idx) => (
              <div
                key={pillar}
                className="px-3 py-2 rounded border border-[#242B35] bg-[#161B23]/70 text-[11px] text-[#C7CFD9] leading-snug flex items-start gap-1.5"
              >
                <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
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
            { id: 'raci' as const, label: isEs ? 'Organización y RACI (8)' : 'Organization & RACI (8)' },
            { id: 'gates' as const, label: isEs ? 'Hitos y Gates (9)' : 'Milestones & Gates (9)' },
            { id: 'cadence' as const, label: isEs ? 'Roadmap 5 Años' : '5-Year Roadmap' },
            { id: 'traceability' as const, label: isEs ? 'Trazabilidad Inter-Biblias' : 'Cross-Bible Traceability' },
            { id: 'governance' as const, label: isEs ? 'ADRs, Prefijos y Glosario' : 'ADRs, Prefixes & Glossary' },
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
                ? 'Buscar capítulo, RACI, Gate, ADR...'
                : 'Search chapter, RACI, Gate, ADR...'
            }
            className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#242B35] bg-[#11151B] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </label>
      </div>

      {/* VIEW 1: 50 CHAPTERS */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Index */}
          <aside className="lg:col-span-4 rounded-lg border border-[#242B35] bg-[#11151B] p-3 space-y-3 max-h-[820px] overflow-y-auto">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[#242B35] text-xs">
              <span className="font-semibold text-[#E6E8EC]">
                {isEs ? 'Índice de Producción (50)' : 'Production Index (50)'}
              </span>
              <span className="font-mono-tabular text-[#8B94A3]">
                {filteredChapters.length} / 50
              </span>
            </div>

            {PRODUCTION_BIBLE_PARTS.map((part) => {
              const partChapters = filteredChapters.filter((c) => c.partId === part.id);
              if (partChapters.length === 0) return null;
              return (
                <div key={part.id} className="space-y-1">
                  <div className="px-2 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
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
            })}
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

            {/* Objectives & Responsibilities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionListCard
                title={isEs ? 'Objetivos del Capítulo' : 'Objectives'}
                tone="amber"
                items={activeChapter.objectives}
              />
              <SectionListCard
                title={isEs ? 'Responsabilidades' : 'Responsibilities'}
                tone="emerald"
                items={activeChapter.responsibilities}
              />
            </div>

            {/* Processes & Mandatory Standards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionListCard
                title={isEs ? 'Procesos Operativos' : 'Processes'}
                tone="sky"
                items={activeChapter.processes}
              />
              <SectionListCard
                title={isEs ? 'Estándares Obligatorios' : 'Mandatory Standards'}
                tone="amber"
                items={activeChapter.mandatoryStandards}
              />
            </div>

            {/* Workflows & Dependencies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionListCard
                title={isEs ? 'Flujos de Trabajo' : 'Workflows'}
                tone="slate"
                items={activeChapter.workflows}
              />
              <SectionListCard
                title={isEs ? 'Dependencias' : 'Dependencies'}
                tone="slate"
                items={activeChapter.dependencies}
              />
            </div>

            {/* Risks & Mitigations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Riesgos Identificados' : 'Identified Risks'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.risks}
                </p>
              </div>
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Estrategia de Mitigación' : 'Mitigation Strategy'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.mitigationStrategies}
                </p>
              </div>
            </div>

            {/* Approval Criteria & Practical Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionListCard
                title={isEs ? 'Criterios de Aprobación (Gate)' : 'Approval Criteria'}
                tone="emerald"
                items={activeChapter.approvalCriteria}
              />
              <SectionListCard
                title={isEs ? 'Ejemplos Prácticos de Estudio' : 'Practical Studio Examples'}
                tone="sky"
                items={activeChapter.practicalExamples}
              />
            </div>

            {/* Optional ASCII Diagram */}
            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B94A3]">
                  {isEs ? 'Esquema de Flujo / Estructura' : 'Flow / Structure Diagram'}
                </div>
                <pre className="text-[11px] sm:text-xs font-mono-tabular text-amber-300/90 leading-relaxed whitespace-pre">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            {/* Bible Relations & Clickable Cross References */}
            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B94A3]">
                  {isEs ? 'Relación con Biblias Hermanas' : 'Sibling Bible Relations'}
                </div>
                <div className="text-xs text-[#C7CFD9]">
                  {activeChapter.bibleRelations.join(' · ')}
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

      {/* VIEW 2: ORGANIZATION & STUDIO RACI MATRIX */}
      {subView === 'raci' && (
        <div className="space-y-6">
          {/* RACI Legend */}
          <div className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
              <Users className="w-4 h-4 text-amber-400" />
              <span>
                {isEs
                  ? 'Matriz Oficial RACI del Estudio (8 Disciplinas · Accountable Único)'
                  : 'Official Studio RACI Matrix (8 Disciplines · Single Accountable)'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular">
              {(['A', 'R', 'C', 'I'] as const).map((code) => (
                <span
                  key={code}
                  className={`px-2 py-1 rounded border ${RACI_CELL_STYLE[code].badge}`}
                >
                  {RACI_CELL_STYLE[code].label}
                </span>
              ))}
            </div>
          </div>

          {/* RACI Table */}
          <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-semibold">Proceso o Puerta de Entrega</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Prod</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Diseño</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Ing</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Arte</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Narr</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">Audio</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">QA</th>
                  <th className="py-3 px-3 text-center font-mono-tabular">LiveOps</th>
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
                        row.production,
                        row.design,
                        row.engineering,
                        row.art,
                        row.narrative,
                        row.audio,
                        row.qa,
                        row.liveOps,
                      ] as const
                    ).map((val, idx) => (
                      <td key={`${row.id}_${idx}`} className="py-3 px-3 text-center">
                        <span
                          className={`inline-block w-7 py-0.5 rounded border font-mono-tabular text-xs ${RACI_CELL_STYLE[val].badge}`}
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

          {/* Authoring Roles & Revision History */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                {isEs ? 'Dirección y Roles Firmantes de Producción' : 'Production Leadership Sign-Off Roles'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PR_DOCUMENT_CONTROL.authoringRoles.map((role, idx) => (
                  <div
                    key={role}
                    className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10]/70 text-xs text-[#E6E8EC] flex items-center gap-2"
                  >
                    <span className="font-mono-tabular text-amber-400">0{idx + 1}</span>
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {isEs ? 'Historial Documental PE-PR-1.0' : 'PE-PR-1.0 Revision History'}
              </div>
              <div className="space-y-2.5">
                {PR_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
                  <div
                    key={rev.version}
                    className="p-3 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-amber-400">
                      <span>v{rev.version} · {rev.date}</span>
                      <span className="text-[#8B94A3]">{rev.authorRole}</span>
                    </div>
                    <p className="text-[#D3D9E2] leading-relaxed">{rev.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: 9 MILESTONE GATES */}
      {subView === 'gates' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                {isEs
                  ? 'Puertas Bloqueantes de Entrega (Preproducción → Vertical Slice → Alpha → Beta → PTR → RC → Gold Master → Launch → Live 5Y)'
                  : 'Blocking Delivery Gates (Preprod → VS → Alpha → Beta → PTR → RC → GM → Launch → Live 5Y)'}
              </span>
            </div>
            <span className="text-xs font-mono-tabular text-[#8B94A3]">
              {filteredGates.length} / 9
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGates.map((gate) => (
              <div
                key={gate.id}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono-tabular font-semibold text-amber-400">
                      {gate.code}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-[#8B94A3]">
                      {gate.platformScope}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                    {gate.stage}
                  </h3>
                  <p className="text-xs text-[#C7CFD9] leading-relaxed">
                    {gate.primaryGoal}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#242B35] text-xs">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                      {isEs ? 'Criterios de Salida' : 'Exit Criteria'}
                    </div>
                    <p className="text-[#9AA4B2] leading-relaxed">{gate.exitCriteria}</p>
                  </div>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    {isEs ? 'Sign-Off: ' : 'Sign-Off: '}
                    <span className="text-[#E6E8EC]">{gate.gateSignOffOwners}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: 5-YEAR PRODUCTION CADENCE */}
      {subView === 'cadence' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>
                {isEs
                  ? 'Cadencia Dual-Track a 5 Años (Año 0 Lanzamiento Base → Año 5 Expansión 4)'
                  : '5-Year Dual-Track Production Cadence (Year 0 Launch → Year 5 Expansion 4)'}
              </span>
            </div>
            <span className="text-xs font-mono-tabular text-[#8B94A3]">
              {filteredCadence.length} / 6
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCadence.map((yr) => (
              <div
                key={yr.id}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                  <span className="font-mono-tabular text-xs font-bold text-amber-400">
                    {yr.yearLabel}
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[#8B94A3] uppercase tracking-wider text-[10px] font-semibold block">
                      {isEs ? 'Hito / Expansión Mayor' : 'Major Expansion'}
                    </span>
                    <p className="text-[#F5F7FA] font-medium leading-snug">{yr.majorExpansion}</p>
                  </div>
                  <div>
                    <span className="text-[#8B94A3] uppercase tracking-wider text-[10px] font-semibold block">
                      {isEs ? 'Foco del Estudio' : 'Studio Focus'}
                    </span>
                    <p className="text-[#C7CFD9] leading-relaxed">{yr.studioFocus}</p>
                  </div>
                  <div>
                    <span className="text-[#8B94A3] uppercase tracking-wider text-[10px] font-semibold block">
                      {isEs ? 'Temporadas y Eventos' : 'Seasons & Events'}
                    </span>
                    <p className="text-[#9AA4B2] leading-relaxed">{yr.seasonalAndEventRhythm}</p>
                  </div>
                  <div className="pt-2 border-t border-[#242B35]/70">
                    <span className="text-emerald-400 uppercase tracking-wider text-[10px] font-semibold block">
                      {isEs ? 'Puerta Técnica y Calidad' : 'Technical & Quality Gate'}
                    </span>
                    <p className="text-[#D3D9E2] leading-relaxed">{yr.technicalAndQualityGate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 5: CROSS-BIBLE TRACEABILITY MATRIX */}
      {subView === 'traceability' && (
        <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4 font-mono-tabular">Capítulo</th>
                <th className="py-3 px-4">Título y Rol</th>
                <th className="py-3 px-4">Relación con Biblias Hermanas</th>
                <th className="py-3 px-4">Dependencias Clave</th>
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
                    {ch.bibleRelations.join(' · ')}
                  </td>
                  <td className="py-3 px-4 text-[#9AA4B2] min-w-[230px]">
                    {ch.dependencies.join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW 6: ADRs, NAMING CONVENTIONS & GLOSSARY */}
      {subView === 'governance' && (
        <div className="space-y-8">
          {/* ADR-PRD-001..008 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <GitBranch className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Registro de Decisiones de Producción (ADR-PRD-001 a ADR-PRD-008)'
                  : 'Production Decision Records (ADR-PRD-001 to ADR-PRD-008)'}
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
                      <strong className="text-sky-400">Impacto: </strong>
                      {adr.productionImpact}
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
                          PR-{String(n).padStart(2, '0')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Naming Conventions */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <BookOpen className="w-4 h-4" />
              <span>
                {isEs ? 'Convenciones Oficiales de Nomenclatura (9 Prefijos)' : 'Official Naming Conventions (9 Prefixes)'}
              </span>
            </div>

            <div className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider text-[11px]">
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

          {/* Glossary */}
          <section className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {isEs ? 'Glosario Oficial de Producción (14 Términos)' : 'Official Production Glossary (14 Terms)'}
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
                {(
                  [
                    'ALL',
                    'Organización y Gobierno',
                    'Hitos y Releases',
                    'Pipeline y CI/CD',
                    'Live Ops y Riesgos',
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
                        PR-{String(n).padStart(2, '0')}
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

interface SectionListCardProps {
  title: string;
  tone: 'amber' | 'emerald' | 'sky' | 'slate';
  items: readonly string[];
}

const TONE_CLASSES: Record<SectionListCardProps['tone'], string> = {
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  slate: 'text-[#8B94A3]',
};

const SectionListCard: React.FC<SectionListCardProps> = ({ title, tone, items }) => (
  <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2">
    <div className={`text-xs font-semibold uppercase tracking-wider ${TONE_CLASSES[tone]}`}>
      {title}
    </div>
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
