import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  GitBranch,
  Landmark,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CONTINUOUS_IMPROVEMENT_SYSTEM,
  SM_DECISION_RECORDS,
  SM_DOCUMENT_CONTROL,
  SM_GLOSSARY,
  SM_NAMING_CONVENTIONS,
  STUDIO_MANUAL_CHAPTERS,
  STUDIO_MANUAL_PARTS,
  STUDIO_ORG_RACI_MATRIX,
  StudioGlossaryTerm,
  TEN_YEAR_STUDIO_EVOLUTION,
} from '../docs/studioManual';
import { EngineSnapshot } from '../engine/useEngine';

interface StudioManualViewProps {
  snapshot: EngineSnapshot;
}

type StudioSubView =
  | 'chapters'
  | 'raci_org'
  | 'pdca_pillars'
  | 'ten_year'
  | 'traceability'
  | 'adrs_glossary';

type GlossaryAreaFilter = 'ALL' | StudioGlossaryTerm['area'];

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

export const StudioManualView: React.FC<StudioManualViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<StudioSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [glossaryArea, setGlossaryArea] = useState<GlossaryAreaFilter>('ALL');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return STUDIO_MANUAL_CHAPTERS;
    return STUDIO_MANUAL_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        ch.mandatoryRules.some((r) => r.toLowerCase().includes(normalizedQuery)) ||
        ch.standards.some((s) => s.toLowerCase().includes(normalizedQuery)) ||
        ch.bibleRelations.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredRaci = useMemo(() => {
    if (!normalizedQuery) return STUDIO_ORG_RACI_MATRIX;
    return STUDIO_ORG_RACI_MATRIX.filter((r) =>
      r.governanceProcess.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredPdca = useMemo(() => {
    if (!normalizedQuery) return CONTINUOUS_IMPROVEMENT_SYSTEM;
    return CONTINUOUS_IMPROVEMENT_SYSTEM.filter(
      (st) =>
        st.stage.toLowerCase().includes(normalizedQuery) ||
        st.mechanism.toLowerCase().includes(normalizedQuery) ||
        st.accountableOwner.toLowerCase().includes(normalizedQuery) ||
        st.outputArtifact.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredTenYear = useMemo(() => {
    if (!normalizedQuery) return TEN_YEAR_STUDIO_EVOLUTION;
    return TEN_YEAR_STUDIO_EVOLUTION.filter(
      (ph) =>
        ph.horizon.toLowerCase().includes(normalizedQuery) ||
        ph.studioStage.toLowerCase().includes(normalizedQuery) ||
        ph.organizationalFocus.toLowerCase().includes(normalizedQuery) ||
        ph.talentAndCultureGoal.toLowerCase().includes(normalizedQuery) ||
        ph.documentationAndGovernanceGate.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return SM_DECISION_RECORDS;
    return SM_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredConventions = useMemo(() => {
    if (!normalizedQuery) return SM_NAMING_CONVENTIONS;
    return SM_NAMING_CONVENTIONS.filter(
      (c) =>
        c.prefix.toLowerCase().includes(normalizedQuery) ||
        c.domain.toLowerCase().includes(normalizedQuery) ||
        c.example.toLowerCase().includes(normalizedQuery) ||
        c.owner.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return SM_GLOSSARY.filter((g) => {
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
    STUDIO_MANUAL_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    STUDIO_MANUAL_CHAPTERS[0];

  const activePart = STUDIO_MANUAL_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/SM-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Cover & Constitutional Charter */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{SM_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{SM_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">{SM_DOCUMENT_CONTROL.status}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#8B94A3]">
                {isEs ? 'Rangos 1–8 Completos' : 'Ranks 1–8 Complete'}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {SM_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-3xl">
              {SM_DOCUMENT_CONTROL.subtitle} · {SM_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>

          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0 max-w-sm">
            <div className="text-[#8B94A3] font-semibold">
              {isEs ? 'Rango de Precedencia (PE-MI-1.0)' : 'Precedence Rank (PE-MI-1.0)'}
            </div>
            <div className="text-amber-300 font-medium leading-snug">
              {SM_DOCUMENT_CONTROL.precedenceRank}
            </div>
          </div>
        </div>

        {/* Non-Redundancy & Governance Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-[#242B35]">
          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-amber-400">
              {isEs ? 'Frontera de No Redundancia' : 'Non-Redundancy Boundary'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {SM_DOCUMENT_CONTROL.nonRedundancyBoundary}
            </p>
          </div>

          <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400">
              {isEs ? 'Reglas Constitucionales de Gobernanza' : 'Constitutional Governance Rules'}
            </div>
            <ul className="space-y-1 text-xs text-[#D3D9E2]">
              {SM_DOCUMENT_CONTROL.committeeGovernanceRules.map((rule) => (
                <li key={rule} className="leading-snug">
                  · {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 15 Constitutional Studio Pillars */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#8B94A3]">
            {isEs
              ? 'Los 15 Pilares Constitucionales del Estudio (PE-SM-1.0)'
              : 'The 15 Constitutional Studio Pillars (PE-SM-1.0)'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {SM_DOCUMENT_CONTROL.fifteenStudioPillars.map((pillar, idx) => (
              <div
                key={pillar}
                className="px-3 py-2 rounded border border-[#242B35] bg-[#161B23]/70 text-xs text-[#C7CFD9] leading-snug flex items-start gap-2"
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
            { id: 'raci_org' as const, label: isEs ? 'Organización y RACI (8)' : 'Organization & RACI (8)' },
            { id: 'pdca_pillars' as const, label: isEs ? 'Mejora Continua (PDCA)' : 'Continuous Improvement' },
            { id: 'ten_year' as const, label: isEs ? 'Evolución 10 Años' : '10-Year Evolution' },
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
                ? 'Buscar capítulo, RACI, IA, IP, PDCA...'
                : 'Search chapter, RACI, AI, IP, PDCA...'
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
                {isEs ? 'Índice Constitucional' : 'Constitutional Index'}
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
              STUDIO_MANUAL_PARTS.map((part) => {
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
                title={isEs ? 'Principios Rectores' : 'Core Principles'}
                tone="emerald"
                items={activeChapter.principles}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Reglas Obligatorias' : 'Mandatory Rules'}
                tone="amber"
                items={activeChapter.mandatoryRules}
              />
              <DetailListBlock
                title={isEs ? 'Responsabilidades' : 'Responsibilities'}
                tone="sky"
                items={activeChapter.responsibilities}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Procesos Oficiales' : 'Official Processes'}
                tone="sky"
                items={activeChapter.processes}
              />
              <DetailListBlock
                title={isEs ? 'Estándares de Ejecución' : 'Execution Standards'}
                tone="emerald"
                items={activeChapter.standards}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Riesgos Organizativos' : 'Organizational Risks'}</span>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock
                title={isEs ? 'Criterios de Cumplimiento' : 'Compliance Criteria'}
                tone="emerald"
                items={activeChapter.complianceCriteria}
              />
              <DetailListBlock
                title={isEs ? 'Ejemplos Prácticos en el Estudio' : 'Practical Studio Examples'}
                tone="slate"
                items={activeChapter.practicalExamples}
              />
            </div>

            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Arquitectura / Flujo Constitucional' : 'Constitutional Architecture Diagram'}
                </div>
                <pre className="text-xs font-mono-tabular text-amber-300/90 leading-relaxed whitespace-pre">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#8B94A3]">
                  {isEs ? 'Relaciones con Otras Biblias' : 'Relations with Official Bibles'}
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

      {/* VIEW 2: ORGANIZATION & RACI */}
      {subView === 'raci_org' && (
        <div className="space-y-6">
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Users className="w-4 h-4" />
                <span>
                  {isEs
                    ? 'Matriz RACI Corporativa del Estudio (8 Procesos Rectores)'
                    : 'Studio Corporate RACI Matrix (8 Governance Processes)'}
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
                <p>{isEs ? 'Sin coincidencias en la matriz RACI.' : 'No matching RACI rows.'}</p>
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
                      <th className="py-2.5 pr-4 font-semibold">Proceso de Gobernanza</th>
                      <th className="py-2.5 px-2 text-center font-semibold">CEO / Studio</th>
                      <th className="py-2.5 px-2 text-center font-semibold">People / HR</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Creative</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Tech</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Art/Narr/Audio</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Production</th>
                      <th className="py-2.5 px-2 text-center font-semibold">QA &amp; LiveOps</th>
                      <th className="py-2.5 px-2 text-center font-semibold">Sec &amp; Legal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242B35]/60">
                    {filteredRaci.map((row) => {
                      const cols = [
                        row.ceoStudio,
                        row.peopleHr,
                        row.creative,
                        row.tech,
                        row.artNarrAudio,
                        row.production,
                        row.qaLiveOps,
                        row.securityLegal,
                      ];
                      return (
                        <tr key={row.id} className="hover:bg-[#161B23]/60">
                          <td className="py-3 pr-4 font-medium text-[#E6E8EC]">
                            {row.governanceProcess}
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

          {/* Authoring Roles & Revision History */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <Landmark className="w-4 h-4" />
                <span>{isEs ? 'Dirección Redactora y Firmante' : 'Authoring Leadership'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SM_DOCUMENT_CONTROL.authoringRoles.map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-1 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#D3D9E2]"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <div className="pt-2 border-t border-[#242B35] space-y-1">
                <div className="text-[11px] font-semibold text-[#8B94A3]">
                  {isEs ? 'Compatibilidad Documental Maestra' : 'Master Reference Compatibility'}
                </div>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {SM_DOCUMENT_CONTROL.masterReferences.join(' · ')}
                </p>
              </div>
            </section>

            <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                <BookOpen className="w-4 h-4" />
                <span>{isEs ? 'Historial Oficial de Revisión' : 'Official Revision History'}</span>
              </div>
              <div className="space-y-3">
                {SM_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
                  <div
                    key={rev.version}
                    className="p-3 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
                      <span className="text-amber-400 font-semibold">v{rev.version}</span>
                      <span className="text-[#8B94A3]">{rev.date} · {rev.authorRole}</span>
                    </div>
                    <p className="text-[#D3D9E2] leading-snug">{rev.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* VIEW 3: CONTINUOUS IMPROVEMENT (PDCA) */}
      {subView === 'pdca_pillars' && (
        <div className="space-y-6">
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <RefreshCw className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Sistema Permanente de Mejora Continua (PDCA · 5 Fases)'
                  : 'Permanent Continuous Improvement Loop (PDCA · 5 Stages)'}
              </span>
            </div>

            {filteredPdca.length === 0 ? (
              <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3]">
                <p>{isEs ? 'No hay fases coincidentes.' : 'No matching PDCA stages.'}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
                >
                  {isEs ? 'Limpiar búsqueda' : 'Clear search'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPdca.map((st) => (
                  <div
                    key={st.id}
                    className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-amber-400">
                        0{st.stepOrder}. {st.stage}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#8B94A3]">
                        {st.cadence}
                      </span>
                    </div>
                    <p className="text-xs text-[#D3D9E2] leading-relaxed">{st.mechanism}</p>
                    <div className="pt-2 border-t border-[#242B35] text-[11px] space-y-1">
                      <div className="text-emerald-400 font-medium">
                        {isEs ? 'Propietario: ' : 'Owner: '}{st.accountableOwner}
                      </div>
                      <div className="text-[#9AA4B2]">
                        {isEs ? 'Artefacto: ' : 'Artifact: '}{st.outputArtifact}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* VIEW 4: 10-YEAR EVOLUTION */}
      {subView === 'ten_year' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
            <Compass className="w-4 h-4" />
            <span>
              {isEs
                ? 'Evolución Organizativa del Estudio a 10 Años (5 Horizontes Bienales)'
                : '10-Year Studio Organizational Evolution (5 Biennial Horizons)'}
            </span>
          </div>

          {filteredTenYear.length === 0 ? (
            <div className="p-4 text-center space-y-2 text-xs text-[#8B94A3] rounded-lg border border-[#242B35] bg-[#11151B]">
              <p>{isEs ? 'No hay horizontes coincidentes.' : 'No matching horizons.'}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] hover:border-amber-500 cursor-pointer"
              >
                {isEs ? 'Limpiar búsqueda' : 'Clear search'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTenYear.map((ph) => (
                <div
                  key={ph.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#242B35]">
                    <span className="font-mono-tabular text-xs font-bold text-amber-400">
                      {ph.horizon}
                    </span>
                    <span className="font-display text-base font-semibold text-[#F5F7FA]">
                      {ph.studioStage}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="text-[#8B94A3] font-semibold">
                        {isEs ? 'Foco Organizativo' : 'Organizational Focus'}
                      </div>
                      <p className="text-[#D3D9E2] leading-relaxed">{ph.organizationalFocus}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-emerald-400 font-semibold">
                        {isEs ? 'Talento y Cultura' : 'Talent & Culture'}
                      </div>
                      <p className="text-[#D3D9E2] leading-relaxed">{ph.talentAndCultureGoal}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sky-400 font-semibold">
                        {isEs ? 'Puerta Documental y Gobernanza' : 'Doc & Governance Gate'}
                      </div>
                      <p className="text-[#D3D9E2] leading-relaxed">
                        {ph.documentationAndGovernanceGate}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* VIEW 5: CROSS-BIBLE TRACEABILITY */}
      {subView === 'traceability' && (
        <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <GitBranch className="w-4 h-4" />
              <span>
                {isEs
                  ? 'Matriz de Trazabilidad Completa SM-01 → SM-50 hacia Rangos 1–7 y Master Index'
                  : 'Full Traceability Matrix SM-01 → SM-50 across Ranks 1–7 & Master Index'}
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
                    <th className="py-2.5 pr-4 font-semibold">Relaciones Inter-Biblias</th>
                    <th className="py-2.5 font-semibold">Criterio Clave de Cumplimiento</th>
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
                      <td className="py-2.5 text-[#9AA4B2]">{ch.complianceCriteria[0]}</td>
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
          {/* ADRs */}
          <section className="space-y-3">
            <div className="text-xs font-semibold text-amber-400">
              {isEs
                ? 'Registros de Decisión Corporativa (ADR-SM-001 a ADR-SM-008)'
                : 'Corporate Decision Records (ADR-SM-001 to ADR-SM-008)'}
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
                    {adr.studioImpact} · <span className="text-sky-400">{adr.crossBibleAlignment}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {adr.relatedChapters.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => jumpToChapter(n)}
                        className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500/60 text-[11px] font-mono-tabular text-[#C7CFD9] cursor-pointer"
                      >
                        SM-{String(n).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Naming Conventions */}
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-3">
            <div className="text-xs font-semibold text-emerald-400">
              {isEs
                ? 'Convenciones de Nomenclatura Corporativa (9 Prefijos Oficiales)'
                : 'Corporate Naming Conventions (9 Official Prefixes)'}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2 pr-3 font-semibold">Prefijo</th>
                    <th className="py-2 pr-4 font-semibold">Dominio</th>
                    <th className="py-2 pr-4 font-semibold">Patrón</th>
                    <th className="py-2 pr-4 font-semibold">Ejemplo Oficial</th>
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

          {/* Glossary */}
          <section className="rounded-lg border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-semibold text-sky-400">
                {isEs ? 'Glosario Constitucional Oficial (14 Términos)' : 'Official Studio Glossary (14 Terms)'}
              </div>
              <div className="flex flex-wrap gap-1 p-1 rounded border border-[#242B35] bg-[#0B0D10]">
                {(
                  [
                    'ALL',
                    'Constitución y Gobierno',
                    'Cultura y Talento',
                    'Seguridad, IP e IA',
                    'Mejora y Escalado 10 Años',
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
                          SM-{String(n).padStart(2, '0')}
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
