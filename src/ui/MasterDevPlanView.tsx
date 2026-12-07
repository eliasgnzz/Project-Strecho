import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Layers,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  MASTER_DEV_PLAN_CHAPTERS,
  MDP_CHANGE_LOG,
  MDP_DECISION_RECORDS,
  MDP_DEVELOPMENT_PHASES,
  MDP_DOCUMENT_CONTROL,
  MDP_GANTT_MILESTONES,
  MDP_GLOSSARY,
  MDP_NAMING_CONVENTIONS,
  MDP_PARTS,
  MDP_RACI_MATRIX,
  MdpGlossaryTerm,
} from '../docs/masterDevPlan';
import { EngineSnapshot } from '../engine/useEngine';

interface MasterDevPlanViewProps {
  snapshot: EngineSnapshot;
}

type MdpSubView =
  | 'chapters'
  | 'phases'
  | 'gantt_raci'
  | 'governance'
  | 'traceability'
  | 'adrs_glossary';

type GlossaryAreaFilter = 'ALL' | MdpGlossaryTerm['area'];

const RACI_BADGE_STYLE: Record<'R' | 'A' | 'C' | 'I', { cls: string; label: string }> = {
  A: { cls: 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold', label: 'A · Accountable' },
  R: { cls: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-semibold', label: 'R · Responsible' },
  C: { cls: 'bg-sky-500/15 border-sky-500/40 text-sky-300', label: 'C · Consulted' },
  I: { cls: 'bg-[#161B23] border-[#28303D] text-[#8B94A3]', label: 'I · Informed' },
};

const TONE_TITLE: Record<'amber' | 'emerald' | 'sky' | 'slate', string> = {
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  slate: 'text-[#C7CFD9]',
};

const DetailListBlock: React.FC<{
  title: string;
  tone: 'amber' | 'emerald' | 'sky' | 'slate';
  items: readonly string[];
}> = ({ title, tone, items }) => (
  <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2">
    <div className={`text-xs font-semibold ${TONE_TITLE[tone]}`}>{title}</div>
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

export const MasterDevPlanView: React.FC<MasterDevPlanViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<MdpSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [glossaryArea, setGlossaryArea] = useState<GlossaryAreaFilter>('ALL');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return MASTER_DEV_PLAN_CHAPTERS;
    return MASTER_DEV_PLAN_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        ch.deliverables.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        ch.acceptanceCriteria.some((a) => a.toLowerCase().includes(normalizedQuery)) ||
        ch.bibleRelations.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredPhases = useMemo(() => {
    if (!normalizedQuery) return MDP_DEVELOPMENT_PHASES;
    return MDP_DEVELOPMENT_PHASES.filter(
      (ph) =>
        ph.phaseName.toLowerCase().includes(normalizedQuery) ||
        ph.windowEstimate.toLowerCase().includes(normalizedQuery) ||
        ph.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        ph.deliverables.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        ph.owners.some((o) => o.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredGantt = useMemo(() => {
    if (!normalizedQuery) return MDP_GANTT_MILESTONES;
    return MDP_GANTT_MILESTONES.filter(
      (gm) =>
        gm.code.toLowerCase().includes(normalizedQuery) ||
        gm.milestone.toLowerCase().includes(normalizedQuery) ||
        gm.coreArtifacts.toLowerCase().includes(normalizedQuery) ||
        gm.primaryGateOwner.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredRaci = useMemo(() => {
    if (!normalizedQuery) return MDP_RACI_MATRIX;
    return MDP_RACI_MATRIX.filter((r) =>
      r.workstream.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return MDP_DECISION_RECORDS;
    return MDP_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredConventions = useMemo(() => {
    if (!normalizedQuery) return MDP_NAMING_CONVENTIONS;
    return MDP_NAMING_CONVENTIONS.filter(
      (c) =>
        c.prefix.toLowerCase().includes(normalizedQuery) ||
        c.domain.toLowerCase().includes(normalizedQuery) ||
        c.example.toLowerCase().includes(normalizedQuery) ||
        c.owner.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return MDP_GLOSSARY.filter((g) => {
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
    MASTER_DEV_PLAN_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    MASTER_DEV_PLAN_CHAPTERS[0];

  const activePart = MDP_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/MDP-(\d{2})/);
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
              <span>{MDP_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{MDP_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">{MDP_DOCUMENT_CONTROL.status}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#8B94A3]">
                {MDP_DOCUMENT_CONTROL.classification}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {MDP_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-3xl">
              {MDP_DOCUMENT_CONTROL.subtitle} · {MDP_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>

          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0 max-w-sm">
            <div className="text-[#8B94A3] font-semibold">
              {isEs ? 'Regla Rectora del Canon' : 'Core Canon Rule'}
            </div>
            <div className="text-amber-300 font-medium leading-snug">
              “{MDP_DOCUMENT_CONTROL.canonRule}”
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-[#242B35]">
          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-amber-400">
              {isEs ? 'Puente Ejecutivo (No Biblia)' : 'Executive Bridge (Non-Bible)'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {MDP_DOCUMENT_CONTROL.nonBibleBridgeStatement}
            </p>
          </div>

          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400">
              {isEs ? 'Gobernanza Ejecutiva del Desarrollo' : 'Development Execution Governance'}
            </div>
            <ul className="space-y-1 text-xs text-[#D3D9E2]">
              {MDP_DOCUMENT_CONTROL.committeeGovernanceRules.map((rule) => (
                <li key={rule} className="leading-snug">
                  · {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sub-Navigation & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
          {[
            { id: 'chapters' as const, label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
            { id: 'phases' as const, label: isEs ? '7 Fases de Desarrollo' : '7 Development Phases' },
            { id: 'gantt_raci' as const, label: isEs ? 'Gantt y RACI (M1–M7)' : 'Gantt & RACI (M1–M7)' },
            { id: 'governance' as const, label: isEs ? '10 Principios y Comité' : '10 Principles & Committee' },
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
                ? 'Buscar capítulo, VS, Git, CI, Alpha, ADR...'
                : 'Search chapter, VS, Git, CI, Alpha, ADR...'
            }
            className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#242B35] bg-[#11151B] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </label>
      </div>

      {/* VIEW 1: 50 CHAPTERS */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Index */}
          <aside className="lg:col-span-4 rounded-lg border border-[#242B35] bg-[#11151B] p-3 space-y-3 max-h-[860px] overflow-y-auto">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[#242B35] text-xs">
              <span className="font-semibold text-[#E6E8EC]">
                {isEs ? 'Índice Jerárquico MDP' : 'MDP Hierarchical Index'}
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
              MDP_PARTS.map((part) => {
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
                title={isEs ? 'Metodología de Ejecución' : 'Execution Methodology'}
                tone="emerald"
                items={activeChapter.methodology}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Procesos Operativos' : 'Operational Processes'}
                tone="sky"
                items={activeChapter.processes}
              />
              <DetailListBlock
                title={isEs ? 'Entregables Verificables' : 'Verifiable Deliverables'}
                tone="amber"
                items={activeChapter.deliverables}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Criterios de Aceptación' : 'Acceptance Criteria'}
                tone="emerald"
                items={activeChapter.acceptanceCriteria}
              />
              <DetailListBlock
                title={isEs ? 'Métricas y Seguimiento' : 'Metrics & Tracking'}
                tone="sky"
                items={activeChapter.metrics}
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
                  <span>{isEs ? 'Mitigaciones' : 'Mitigations'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.mitigations}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Responsables Asignados' : 'Assigned Owners'}
                tone="slate"
                items={activeChapter.owners}
              />
              <DetailListBlock
                title={isEs ? 'Dependencias Clave' : 'Key Dependencies'}
                tone="slate"
                items={activeChapter.dependencies}
              />
            </div>

            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Esquema / Flujo Ejecutivo' : 'Executive Flow / Diagram'}
                </div>
                <pre className="text-xs font-mono-tabular text-amber-300/90 leading-relaxed whitespace-pre">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Relación con Biblias Oficiales' : 'Approved Bible Relations'}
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

      {/* VIEW 2: 7 DEVELOPMENT PHASES */}
      {subView === 'phases' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
            <Layers className="w-4 h-4" />
            <span>
              {isEs
                ? 'Fases del Desarrollo Completo (Cimientos → VS → Alpha → Beta → RC → Gold Master → Live 5Y+)'
                : 'Complete Development Phases (Foundations → VS → Alpha → Beta → RC → Gold Master → Live 5Y+)'}
            </span>
          </div>

          {filteredPhases.length === 0 ? (
            <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3] rounded-lg border border-[#242B35] bg-[#11151B]">
              <p>{isEs ? 'No hay fases coincidentes.' : 'No matching phases.'}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
              >
                {isEs ? 'Limpiar búsqueda' : 'Clear search'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPhases.map((ph) => (
                <div
                  key={ph.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#242B35]">
                    <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                      {ph.phaseName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                      <span className="text-amber-400 font-semibold">{ph.windowEstimate}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8B94A3]">{ph.owners.join(', ')}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <DetailListBlock title="Objetivos" tone="amber" items={ph.objectives} />
                    <DetailListBlock title="Entregables" tone="sky" items={ph.deliverables} />
                    <DetailListBlock title="Métricas de Éxito" tone="emerald" items={ph.successMetrics} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <DetailListBlock title="Criterios de Entrada" tone="slate" items={ph.entryCriteria} />
                    <DetailListBlock title="Criterios de Salida (Gate)" tone="amber" items={ph.exitCriteria} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#242B35] text-xs">
                    <div>
                      <span className="font-semibold text-rose-400">Riesgo Principal: </span>
                      <span className="text-[#D3D9E2]">{ph.risks}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#8B94A3]">Dependencias y Biblias: </span>
                      <span className="text-[#C7CFD9]">
                        {[...ph.dependencies, ...ph.bibleRelations].join(' · ')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* VIEW 3: GANTT & RACI */}
      {subView === 'gantt_raci' && (
        <div className="space-y-6">
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <CalendarRange className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Cronograma / Diagrama de Gantt Conceptual (M1 a M7)'
                  : 'Conceptual Gantt Schedule (M1 to M7)'}
              </span>
            </div>

            {filteredGantt.length === 0 ? (
              <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3]">
                <p>{isEs ? 'Sin hitos coincidentes.' : 'No matching milestones.'}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
                >
                  {isEs ? 'Limpiar búsqueda' : 'Clear search'}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#242B35] text-[#8B94A3]">
                      <th className="py-2.5 pr-3 font-semibold">Código</th>
                      <th className="py-2.5 pr-4 font-semibold">Hito</th>
                      <th className="py-2.5 pr-4 font-semibold">Ventana</th>
                      <th className="py-2.5 pr-4 font-semibold">Gate Owner</th>
                      <th className="py-2.5 pr-4 font-semibold">Artefactos Clave</th>
                      <th className="py-2.5 font-semibold">Dependencias Bloqueantes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242B35]/60">
                    {filteredGantt.map((gm) => (
                      <tr key={gm.id} className="hover:bg-[#161B23]/60">
                        <td className="py-3 pr-3 font-mono-tabular text-amber-400 font-semibold whitespace-nowrap">
                          {gm.code}
                        </td>
                        <td className="py-3 pr-4 font-medium text-[#E6E8EC]">{gm.milestone}</td>
                        <td className="py-3 pr-4 font-mono-tabular text-emerald-300 whitespace-nowrap">
                          {gm.timelineWindow}
                        </td>
                        <td className="py-3 pr-4 text-[#C7CFD9]">{gm.primaryGateOwner}</td>
                        <td className="py-3 pr-4 text-[#D3D9E2]">{gm.coreArtifacts}</td>
                        <td className="py-3 text-[#9AA4B2]">{gm.blockingDependencies}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <Users className="w-4 h-4" />
                <span>
                  {isEs
                    ? 'Matriz RACI Ejecutiva del Desarrollo (8 Corrientes)'
                    : 'Executive Development RACI Matrix (8 Workstreams)'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                {(['A', 'R', 'C', 'I'] as const).map((code) => (
                  <span
                    key={code}
                    className={`px-2 py-0.5 rounded border font-mono-tabular ${RACI_BADGE_STYLE[code].cls}`}
                  >
                    {RACI_BADGE_STYLE[code].label}
                  </span>
                ))}
              </div>
            </div>

            {filteredRaci.length === 0 ? (
              <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3]">
                <p>{isEs ? 'Sin filas RACI coincidentes.' : 'No matching RACI rows.'}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
                >
                  {isEs ? 'Limpiar búsqueda' : 'Clear search'}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#242B35] text-[#8B94A3]">
                      <th className="py-2.5 pr-4 font-semibold">Corriente de Trabajo</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Exec Prod</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Studio Dir</th>
                      <th className="py-2.5 px-2 text-center font-semibold">CTO / Tech</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Creative</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Art/Narr/Audio</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Head Prod</th>
                      <th className="py-2.5 px-2 text-center font-semibold">QA &amp; Rel</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Live Ops</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242B35]/60">
                    {filteredRaci.map((row) => {
                      const cols = [
                        row.execProd,
                        row.studioDir,
                        row.ctoTech,
                        row.creativeGame,
                        row.artNarrAudio,
                        row.headProd,
                        row.qaRelease,
                        row.liveOps,
                      ];
                      return (
                        <tr key={row.id} className="hover:bg-[#161B23]/60">
                          <td className="py-3 pr-4 font-medium text-[#E6E8EC]">
                            {row.workstream}
                          </td>
                          {cols.map((val, i) => (
                            <td key={i} className="py-3 px-2 text-center">
                              <span
                                className={`inline-block w-7 py-0.5 rounded border font-mono-tabular ${RACI_BADGE_STYLE[val].cls}`}
                              >
                                {val}
                              </span>
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* VIEW 4: 10 EXECUTION PRINCIPLES, COMMITTEE & VERSION LOG */}
      {subView === 'governance' && (
        <div className="space-y-6">
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
            <div className="text-xs font-semibold text-amber-400">
              {isEs
                ? 'Filosofía del Master Development Plan (10 Principios Rectores)'
                : 'Master Development Plan Philosophy (10 Execution Principles)'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MDP_DOCUMENT_CONTROL.tenExecutionPillars.map((pillar, idx) => (
                <div
                  key={pillar}
                  className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]/70 text-xs text-[#D3D9E2] flex items-start gap-2.5"
                >
                  <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
              <div className="text-xs font-semibold text-emerald-400">
                {isEs
                  ? 'Documentación Aprobada Vinculante (11 Documentos Base)'
                  : 'Aligned Approved Foundation Documents (11)'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#D3D9E2]">
                {MDP_DOCUMENT_CONTROL.approvedBiblesAligned.map((b) => (
                  <li key={b} className="px-2.5 py-1.5 rounded border border-[#242B35] bg-[#0B0D10]/70">
                    {b}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
              <div className="text-xs font-semibold text-sky-400">
                {isEs
                  ? 'Historial de Versiones y Registro de Cambios MDP'
                  : 'MDP Version History & Change Log'}
              </div>
              <div className="space-y-3">
                {MDP_CHANGE_LOG.map((chg) => (
                  <div
                    key={chg.id}
                    className="p-3 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
                      <span className="text-amber-400 font-semibold">
                        v{chg.version} · {chg.date}
                      </span>
                      <span className="text-emerald-400">{chg.committeeOutcome}</span>
                    </div>
                    <div className="text-[#8B94A3]">{chg.author}</div>
                    <p className="text-[#D3D9E2] leading-snug">{chg.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* VIEW 5: CROSS-BIBLE TRACEABILITY */}
      {subView === 'traceability' && (
        <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <GitBranch className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Matriz Completa de Trazabilidad MDP-01 → MDP-50 hacia Biblias Aprobadas'
                  : 'Complete Traceability Matrix MDP-01 → MDP-50 to Approved Bibles'}
              </span>
            </div>
            <span className="font-mono-tabular text-xs text-[#8B94A3]">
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
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2.5 pr-3 font-semibold">Código</th>
                    <th className="py-2.5 pr-4 font-semibold">Capítulo</th>
                    <th className="py-2.5 pr-4 font-semibold">Propietario</th>
                    <th className="py-2.5 pr-4 font-semibold">Biblias Aprobadas</th>
                    <th className="py-2.5 font-semibold">Criterio Clave de Aceptación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {filteredChapters.map((ch) => (
                    <tr
                      key={ch.id}
                      onClick={() => jumpToChapter(ch.number)}
                      className="hover:bg-[#161B23]/80 cursor-pointer"
                    >
                      <td className="py-2.5 pr-3 font-mono-tabular text-amber-400 font-semibold whitespace-nowrap">
                        {ch.code}
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-[#E6E8EC]">{ch.title}</td>
                      <td className="py-2.5 pr-4 text-[#9AA4B2]">{ch.ownerRole}</td>
                      <td className="py-2.5 pr-4 text-[#C7CFD9]">
                        {ch.bibleRelations.join(' · ')}
                      </td>
                      <td className="py-2.5 text-[#9AA4B2]">{ch.acceptanceCriteria[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* VIEW 6: ADRs, PREFIXES & GLOSSARY */}
      {subView === 'adrs_glossary' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <div className="text-xs font-semibold text-amber-400">
              {isEs
                ? 'Registro de Decisiones Ejecutivas (ADR-MDP-001 a ADR-MDP-008)'
                : 'Executive Decision Records (ADR-MDP-001 to ADR-MDP-008)'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdrs.map((adr) => (
                <div
                  key={adr.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className="font-mono-tabular text-xs font-bold text-amber-400">
                      {adr.id}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-emerald-400 font-semibold">
                      {adr.status}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#F5F7FA]">
                    {adr.title}
                  </h4>
                  <p className="text-xs text-[#9AA4B2] leading-relaxed">{adr.context}</p>
                  <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]/70 text-xs text-[#E6E8EC] leading-relaxed">
                    <span className="text-amber-400 font-semibold">Decisión: </span>
                    {adr.decision}
                  </div>
                  <div className="text-[11px] text-[#8B94A3]">
                    <span className="text-emerald-400 font-semibold">Impacto: </span>
                    {adr.executionImpact} · <span className="text-sky-400">{adr.crossBibleAlignment}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {adr.relatedChapters.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => jumpToChapter(n)}
                        className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 text-[11px] font-mono-tabular text-[#C7CFD9] cursor-pointer"
                      >
                        MDP-{String(n).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
            <div className="text-xs font-semibold text-emerald-400">
              {isEs
                ? 'Convenciones Oficiales de Identificadores (9 Prefijos)'
                : 'Official Identifier Conventions (9 Prefixes)'}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2 pr-3 font-semibold">Prefijo</th>
                    <th className="py-2 pr-4 font-semibold">Dominio</th>
                    <th className="py-2 pr-4 font-semibold">Patrón</th>
                    <th className="py-2 pr-4 font-semibold">Ejemplo</th>
                    <th className="py-2 font-semibold">Propietario</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {filteredConventions.map((nc) => (
                    <tr key={nc.prefix} className="hover:bg-[#161B23]/60">
                      <td className="py-2 pr-3 font-mono-tabular text-amber-400 font-semibold">
                        {nc.prefix}
                      </td>
                      <td className="py-2 pr-4 text-[#E6E8EC]">{nc.domain}</td>
                      <td className="py-2 pr-4 font-mono-tabular text-[#9AA4B2]">{nc.pattern}</td>
                      <td className="py-2 pr-4 font-mono-tabular text-emerald-300">{nc.example}</td>
                      <td className="py-2 text-[#C7CFD9]">{nc.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-semibold text-sky-400">
                {isEs ? 'Glosario Ejecutivo del MDP (14 Términos)' : 'Executive MDP Glossary (14 Terms)'}
              </div>
              <div className="flex flex-wrap gap-1 p-1 rounded border border-[#242B35] bg-[#0B0D10]">
                {(
                  [
                    'ALL',
                    'Gobierno y Backlog',
                    'Ingeniería, Git y CI',
                    'Hitos VS → Gold Master',
                    'Live Ops, KPIs y Certificación',
                  ] as const
                ).map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setGlossaryArea(area)}
                    className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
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

            {filteredGlossary.length === 0 ? (
              <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3]">
                <p>{isEs ? 'No hay términos coincidentes.' : 'No matching glossary terms.'}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setGlossaryArea('ALL');
                  }}
                  className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
                >
                  {isEs ? 'Restablecer filtros' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredGlossary.map((g) => (
                  <div
                    key={g.id}
                    className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#F5F7FA]">
                        {g.term}
                      </span>
                      <span className="text-[11px] font-mono-tabular text-sky-400">
                        {g.area}
                      </span>
                    </div>
                    <p className="text-xs text-[#D3D9E2] leading-relaxed">{g.definition}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {g.relatedChapters.map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => jumpToChapter(n)}
                          className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 text-[11px] font-mono-tabular text-[#C7CFD9] cursor-pointer"
                        >
                          MDP-{String(n).padStart(2, '0')}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
