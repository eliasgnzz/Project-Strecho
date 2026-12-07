import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, Music2, Search, ShieldCheck, VolumeX } from 'lucide-react';
import {
  CHARACTER_SONIC_SIGNATURES,
  EMOTIONAL_SOUND_FAMILIES,
  INSTRUMENTATION_LAWS,
  InstrumentationLawEntry,
  SIM_DOCUMENT_CONTROL,
  SONIC_DECISION_RECORDS,
  SONIC_GLOSSARY,
  SONIC_IDENTITY_CHAPTERS,
  SONIC_IDENTITY_PARTS,
} from '../docs/sonicIdentity';
import { EngineSnapshot } from '../engine/useEngine';

interface SonicIdentityViewProps {
  snapshot: EngineSnapshot;
}

type SonicSubView =
  | 'chapters'
  | 'instrumentation'
  | 'cast_signatures'
  | 'emotions_silence'
  | 'adrs_manifesto';

type InstrumentTierFilter = 'ALL' | InstrumentationLawEntry['tier'];

export const SonicIdentityView: React.FC<SonicIdentityViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<SonicSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [tierFilter, setTierFilter] = useState<InstrumentTierFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return SONIC_IDENTITY_CHAPTERS;
    return SONIC_IDENTITY_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.emotionalIntent.toLowerCase().includes(normalizedQuery) ||
        ch.soughtIdentity.toLowerCase().includes(normalizedQuery) ||
        ch.mandatoryPrinciples.some((p) => p.toLowerCase().includes(normalizedQuery)) ||
        ch.crossBibleAlignment.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredInstrumentation = useMemo(() => {
    return INSTRUMENTATION_LAWS.filter((inst) => {
      if (tierFilter !== 'ALL' && inst.tier !== tierFilter) return false;
      if (!normalizedQuery) return true;
      return (
        inst.instrumentOrSource.toLowerCase().includes(normalizedQuery) ||
        inst.sonicRole.toLowerCase().includes(normalizedQuery) ||
        inst.timbreRules.toLowerCase().includes(normalizedQuery) ||
        inst.contextBoundary.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [tierFilter, normalizedQuery]);

  const filteredCharacters = useMemo(() => {
    if (!normalizedQuery) return CHARACTER_SONIC_SIGNATURES;
    return CHARACTER_SONIC_SIGNATURES.filter(
      (c) =>
        c.character.toLowerCase().includes(normalizedQuery) ||
        c.factionOrRole.toLowerCase().includes(normalizedQuery) ||
        c.musicalColor.toLowerCase().includes(normalizedQuery) ||
        c.personalFoleyAndVoiceTone.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredEmotions = useMemo(() => {
    if (!normalizedQuery) return EMOTIONAL_SOUND_FAMILIES;
    return EMOTIONAL_SOUND_FAMILIES.filter(
      (e) =>
        e.familyOrState.toLowerCase().includes(normalizedQuery) ||
        e.coreEmotion.toLowerCase().includes(normalizedQuery) ||
        e.primaryElements.toLowerCase().includes(normalizedQuery) ||
        e.forbiddenPatterns.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return SONIC_DECISION_RECORDS;
    return SONIC_DECISION_RECORDS.filter(
      (adr) =>
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return SONIC_GLOSSARY;
    return SONIC_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.pillar.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    SONIC_IDENTITY_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    SONIC_IDENTITY_CHAPTERS[0];

  const activePart = SONIC_IDENTITY_PARTS.find((p) => p.id === activeChapter.partId);
  const manifestoChapter = SONIC_IDENTITY_CHAPTERS[49];

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/SIM-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Official Brand Charter Header */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{SIM_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{SIM_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{SIM_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {SIM_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {SIM_DOCUMENT_CONTROL.subtitle} · {SIM_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>
          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0 max-w-sm">
            <div className="text-[#8B94A3] uppercase tracking-wider font-semibold">
              {isEs ? 'Lema Rector (Prueba de 5 Minutos)' : 'Governing Motto (5-Minute Test)'}
            </div>
            <div className="text-amber-300 font-medium leading-snug">
              {SIM_DOCUMENT_CONTROL.coreMotto}
            </div>
          </div>
        </div>

        {/* Complementary Non-Redundancy Boundary vs Audio Bible */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-[#242B35]">
          <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {isEs ? 'Regla de Existencia No Redundante' : 'Non-Redundancy Charter'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {SIM_DOCUMENT_CONTROL.nonRedundancyRule}
            </p>
          </div>
          <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {isEs ? 'Frontera Limpia frente a Audio Bible 1.0' : 'Boundary vs Audio Bible 1.0'}
            </div>
            <p className="text-xs text-[#D3D9E2] leading-relaxed">
              {SIM_DOCUMENT_CONTROL.complementaryBoundary}
            </p>
          </div>
        </div>

        {/* 5 Ten-Year Brand Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          {SIM_DOCUMENT_CONTROL.tenYearPillars.map((pillar, idx) => (
            <div
              key={pillar}
              className="px-3 py-2 rounded border border-[#242B35] bg-[#161B23]/70 text-[11px] text-[#C7CFD9] leading-snug flex items-start gap-1.5"
            >
              <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                0{idx + 1}.
              </span>
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-Navigation & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
          {[
            { id: 'chapters' as const, label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
            { id: 'instrumentation' as const, label: isEs ? 'Leyes de Instrumentación (17)' : 'Instrumentation Laws (17)' },
            { id: 'cast_signatures' as const, label: isEs ? 'Elenco y Antagonistas (8)' : 'Cast & Antagonists (8)' },
            { id: 'emotions_silence' as const, label: isEs ? 'Emociones y Silencio (9)' : 'Emotions & Silence (9)' },
            { id: 'adrs_manifesto' as const, label: isEs ? 'ADRs, Glosario y Manifiesto' : 'ADRs, Glossary & Manifesto' },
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
                ? 'Buscar capítulo, timbre, silencio, ADR...'
                : 'Search chapter, timbre, silence, ADR...'
            }
            className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#242B35] bg-[#11151B] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </label>
      </div>

      {/* VIEW 1: 50 CHAPTERS */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Index */}
          <aside className="lg:col-span-4 rounded-lg border border-[#242B35] bg-[#11151B] p-3 space-y-3 max-h-[760px] overflow-y-auto">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[#242B35] text-xs">
              <span className="font-semibold text-[#E6E8EC]">
                {isEs ? 'Índice de Identidad Sonora' : 'Sonic Identity Index'}
              </span>
              <span className="font-mono-tabular text-[#8B94A3]">
                {filteredChapters.length} / 50
              </span>
            </div>

            {SONIC_IDENTITY_PARTS.map((part) => {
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

          {/* Right Chapter Sheet */}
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

            {/* Emotional Intent & Sought Identity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Intención Emocional' : 'Emotional Intent'}
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.emotionalIntent}
                </p>
              </div>
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {isEs ? 'Identidad Buscada' : 'Sought Identity'}
                </div>
                <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                  {activeChapter.soughtIdentity}
                </p>
              </div>
            </div>

            {/* Mandatory Principles & Consistency Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#161B23]/60 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Principios Obligatorios' : 'Mandatory Principles'}
                </h4>
                <ul className="space-y-2 text-xs text-[#D3D9E2]">
                  {activeChapter.mandatoryPrinciples.map((p) => (
                    <li key={p} className="leading-relaxed">
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded border border-[#242B35] bg-[#161B23]/60 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E6E8EC]">
                  {isEs ? 'Reglas de Consistencia y Criterios' : 'Consistency Rules & Approval Criteria'}
                </h4>
                <ul className="space-y-2 text-xs text-[#D3D9E2]">
                  {activeChapter.consistencyRules.map((c) => (
                    <li key={c} className="leading-relaxed">
                      • {c}
                    </li>
                  ))}
                  {activeChapter.approvalCriteria.map((a) => (
                    <li key={a} className="leading-relaxed text-emerald-300/90">
                      ✓ {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ASCII Diagram if present */}
            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Esquema de Identidad Sonora' : 'Sonic Identity Diagram'}
                </div>
                <pre className="text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            {/* Practical Examples & Risks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/60 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Ejemplos Prácticos' : 'Practical Examples'}
                </div>
                <ul className="space-y-1.5 text-xs text-[#D3D9E2]">
                  {activeChapter.practicalExamples.map((ex) => (
                    <li key={ex} className="leading-relaxed">
                      • {ex}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/60 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                  {isEs ? 'Riesgos de Pérdida de Identidad' : 'Brand Erosion Risks'}
                </div>
                <p className="text-xs text-[#D3D9E2] leading-relaxed">{activeChapter.risks}</p>
              </div>
            </div>

            {/* Coherence & Internal Cross-Refs */}
            <footer className="pt-4 border-t border-[#242B35] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-[#8B94A3]">
                <span>{isEs ? 'Coherencia inter-Biblias:' : 'Cross-Bible alignment:'} </span>
                <span className="font-mono-tabular text-[#D3D9E2]">
                  {activeChapter.crossBibleAlignment.join(' · ')}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[#8B94A3]">{isEs ? 'Referencias:' : 'Refs:'}</span>
                {activeChapter.crossReferences.map((refCode) => (
                  <button
                    key={refCode}
                    type="button"
                    onClick={() => handleCrossRefClick(refCode)}
                    className="px-2 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500 font-mono-tabular text-amber-400 cursor-pointer"
                  >
                    {refCode}
                  </button>
                ))}
              </div>
            </footer>
          </article>
        </div>
      )}

      {/* VIEW 2: INSTRUMENTATION LAWS */}
      {subView === 'instrumentation' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Music2 className="w-4 h-4 text-amber-400" />
              <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                {isEs ? 'Leyes de Instrumentación (Principal · Secundaria · Lista Negra)' : 'Instrumentation Laws (Primary · Secondary · Banned)'}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
              {(
                [
                  { id: 'ALL', label: 'Todos (17)' },
                  { id: 'Principal', label: 'Principal (6)' },
                  { id: 'Secundaria', label: 'Secundaria (5)' },
                  { id: 'Prohibida / Restringida', label: 'Prohibida / Restringida (6)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTierFilter(opt.id)}
                  className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    tierFilter === opt.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInstrumentation.map((inst) => {
              const tierTone =
                inst.tier === 'Principal'
                  ? 'text-emerald-400'
                  : inst.tier === 'Secundaria'
                  ? 'text-amber-400'
                  : 'text-rose-400';
              return (
                <div
                  key={inst.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[#F5F7FA]">
                      {inst.instrumentOrSource}
                    </h4>
                    <span className={`font-mono-tabular text-[11px] font-semibold shrink-0 ${tierTone}`}>
                      {inst.tier}
                    </span>
                  </div>
                  <p className="text-xs text-amber-300">{inst.sonicRole}</p>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">
                    <strong className="text-[#8B94A3]">Reglas de timbre:</strong> {inst.timbreRules}
                  </p>
                  <p className="text-xs text-[#A3ACB9] leading-relaxed">
                    <strong className="text-[#8B94A3]">Frontera de uso:</strong> {inst.contextBoundary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* VIEW 3: CAST & ANTAGONIST SIGNATURES */}
      {subView === 'cast_signatures' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-400" />
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Firmas Sonoras de Protagonistas y Antagonistas' : 'Sonic Signatures of Protagonists & Antagonists'}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCharacters.map((sig) => (
              <div
                key={sig.id}
                className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm text-[#F5F7FA]">{sig.character}</h4>
                  <span className="font-mono-tabular text-[11px] text-amber-400 shrink-0">
                    {sig.factionOrRole}
                  </span>
                </div>
                <p className="text-xs text-[#D3D9E2] leading-relaxed">
                  <strong className="text-[#8B94A3]">Color musical:</strong> {sig.musicalColor}
                </p>
                <p className="text-xs text-[#D3D9E2] leading-relaxed">
                  <strong className="text-[#8B94A3]">Foley y registro vocal:</strong>{' '}
                  {sig.personalFoleyAndVoiceTone}
                </p>
                <p className="text-xs text-emerald-300/90 leading-relaxed">
                  <strong className="text-[#8B94A3]">Presencia acústica:</strong> {sig.acousticPresence}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW 4: EMOTIONS & SILENCE RULES */}
      {subView === 'emotions_silence' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <VolumeX className="w-4 h-4 text-amber-400" />
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Arquitectura Emocional y Leyes del Silencio Vivo' : 'Emotional Architecture & Living Silence Rules'}
            </h3>
          </div>
          <div className="overflow-x-auto rounded-lg border border-[#242B35] bg-[#11151B]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3 border-b border-[#242B35]">Estado / Familia</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Emoción Central</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Elementos Primarios</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Patrones Prohibidos</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Regla de Silueta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242B35]">
                {filteredEmotions.map((ef) => (
                  <tr key={ef.id} className="hover:bg-[#161B23]/60">
                    <td className="px-4 py-3 font-semibold text-amber-400 whitespace-nowrap">
                      {ef.familyOrState}
                    </td>
                    <td className="px-4 py-3 text-[#F5F7FA]">{ef.coreEmotion}</td>
                    <td className="px-4 py-3 text-[#D3D9E2]">{ef.primaryElements}</td>
                    <td className="px-4 py-3 text-rose-300/90">{ef.forbiddenPatterns}</td>
                    <td className="px-4 py-3 text-emerald-300/90">{ef.silhouetteRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* VIEW 5: ADRs, GLOSSARY & MANIFESTO */}
      {subView === 'adrs_manifesto' && (
        <div className="space-y-6">
          {/* Manifesto Highlight */}
          {manifestoChapter && (
            <section className="p-5 rounded-lg border border-amber-500/40 bg-[#11151B] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                    {manifestoChapter.code} · {manifestoChapter.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToChapter(50)}
                  className="px-3 py-1 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500 text-xs font-mono-tabular text-amber-400 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isEs ? 'Abrir Capítulo 50' : 'Open Chapter 50'}
                </button>
              </div>
              <p className="text-sm text-[#E6E8EC] leading-relaxed">{manifestoChapter.soughtIdentity}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {manifestoChapter.mandatoryPrinciples.map((line) => (
                  <div
                    key={line}
                    className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10]/70 text-xs text-[#D3D9E2] leading-relaxed"
                  >
                    {line}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 8 ADRs */}
          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Registro de Decisiones de Marca Sonora (ADR-SIM-001 – 008)' : 'Sonic Brand Decision Records (ADR-SIM-001 – 008)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdrs.map((adr) => (
                <div
                  key={adr.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[#F5F7FA]">{adr.title}</h4>
                    <span
                      className={`text-[11px] font-mono-tabular font-semibold shrink-0 ${
                        adr.status === 'OBLIGATORIA' ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {adr.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A3ACB9] leading-relaxed">
                    <strong className="text-[#8B94A3]">Contexto:</strong> {adr.context}
                  </p>
                  <p className="text-xs text-[#E6E8EC] leading-relaxed">
                    <strong className="text-[#8B94A3]">Decisión:</strong> {adr.decision}
                  </p>
                  <p className="text-xs text-emerald-300/90 leading-relaxed">
                    <strong className="text-[#8B94A3]">Protección de marca:</strong>{' '}
                    {adr.brandProtectionImpact}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#242B35] text-[11px] font-mono-tabular">
                    <span className="text-[#8B94A3]">{adr.crossBibleAlignment}</span>
                    <div className="flex flex-wrap items-center gap-1">
                      {adr.relatedChapters.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => jumpToChapter(num)}
                          className="px-1.5 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500 text-amber-400 cursor-pointer"
                        >
                          SIM-{String(num).padStart(2, '0')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Glossary */}
          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Glosario de Identidad Sonora (12 Términos Exclusivos)' : 'Sonic Identity Glossary (12 Exclusive Terms)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredGlossary.map((g) => (
                <div
                  key={g.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[#F5F7FA]">{g.term}</h4>
                    <span className="text-[11px] font-mono-tabular text-amber-400 shrink-0">
                      {g.pillar}
                    </span>
                  </div>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">{g.definition}</p>
                  <div className="flex flex-wrap items-center gap-1 pt-1">
                    {g.relatedChapters.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => jumpToChapter(num)}
                        className="px-1.5 py-0.5 rounded border border-[#28303D] bg-[#161B23] hover:border-amber-500 font-mono-tabular text-[11px] text-amber-400 cursor-pointer"
                      >
                        SIM-{String(num).padStart(2, '0')}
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
