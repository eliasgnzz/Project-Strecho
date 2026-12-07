import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Radio, Search, Volume2 } from 'lucide-react';
import {
  AU_DOCUMENT_CONTROL,
  AUDIO_BIBLE_CHAPTERS,
  AUDIO_BIBLE_PARTS,
  AUDIO_DECISION_RECORDS,
  AUDIO_GLOSSARY,
  AUDIO_NAMING_CONVENTIONS,
  DYNAMIC_MIX_BUS_MAP,
  FACTION_SONIC_IDENTITIES,
  MUSICAL_LEITMOTIFS,
  RADIO_STATIONS_CATALOG,
  REGION_SOUNDSCAPE_PROFILES,
} from '../docs/audioBible';
import { EngineSnapshot } from '../engine/useEngine';

interface AudioBibleViewProps {
  snapshot: EngineSnapshot;
}

type AudioBibleSubView =
  | 'chapters'
  | 'music_factions'
  | 'soundscapes_mix'
  | 'radio'
  | 'traceability'
  | 'adrs_glossary';

export const AudioBibleView: React.FC<AudioBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<AudioBibleSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return AUDIO_BIBLE_CHAPTERS;
    return AUDIO_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.artisticIntent.toLowerCase().includes(normalizedQuery) ||
        ch.emotionalIntent.toLowerCase().includes(normalizedQuery) ||
        ch.mandatoryRules.some((r) => r.toLowerCase().includes(normalizedQuery)) ||
        ch.gdbDependencies.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        ch.tbDependencies.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        ch.abDependencies.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        ch.nbDependencies.some((d) => d.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredLeitmotifs = useMemo(() => {
    if (!normalizedQuery) return MUSICAL_LEITMOTIFS;
    return MUSICAL_LEITMOTIFS.filter(
      (m) =>
        m.code.toLowerCase().includes(normalizedQuery) ||
        m.subject.toLowerCase().includes(normalizedQuery) ||
        m.tonalCenter.toLowerCase().includes(normalizedQuery) ||
        m.instrumentation.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredFactions = useMemo(() => {
    if (!normalizedQuery) return FACTION_SONIC_IDENTITIES;
    return FACTION_SONIC_IDENTITIES.filter(
      (f) =>
        f.faction.toLowerCase().includes(normalizedQuery) ||
        f.sonicPalette.toLowerCase().includes(normalizedQuery) ||
        f.percussionAndRhythm.toLowerCase().includes(normalizedQuery) ||
        f.foleyAndRadioSignature.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredRegions = useMemo(() => {
    if (!normalizedQuery) return REGION_SOUNDSCAPE_PROFILES;
    return REGION_SOUNDSCAPE_PROFILES.filter(
      (r) =>
        r.region.toLowerCase().includes(normalizedQuery) ||
        r.keyBedLayers.toLowerCase().includes(normalizedQuery) ||
        r.spotEmitters.toLowerCase().includes(normalizedQuery) ||
        r.recognitionSignature.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return AUDIO_DECISION_RECORDS;
    return AUDIO_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return AUDIO_GLOSSARY;
    return AUDIO_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.discipline.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    AUDIO_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    AUDIO_BIBLE_CHAPTERS[0];

  const activePart = AUDIO_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/AU-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Official Cover & Document Control */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{AU_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{AU_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{AU_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {AU_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {AU_DOCUMENT_CONTROL.subtitle} · {AU_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>
          <div className="px-4 py-3 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs space-y-1 shrink-0">
            <div className="text-[#8B94A3] uppercase tracking-wider font-semibold">
              {isEs ? 'Jerarquía Documental' : 'Document Precedence'}
            </div>
            <div className="font-mono-tabular text-amber-300 font-semibold">
              {AU_DOCUMENT_CONTROL.precedenceRank}
            </div>
            <div className="text-[#8B94A3]">
              50 {isEs ? 'Capítulos' : 'Chapters'} · 6 Leitmotivs · 8 ADR-AUD
            </div>
          </div>
        </div>

        {/* 9 Core Sonic Philosophy Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-2 border-t border-[#242B35]">
          {AU_DOCUMENT_CONTROL.coreSonicPhilosophy.map((rule, idx) => (
            <div
              key={rule}
              className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10]/70 text-xs text-[#D3D9E2] flex items-start gap-2"
            >
              <span className="font-mono-tabular text-amber-400 font-semibold shrink-0">
                0{idx + 1}.
              </span>
              <span>{rule}</span>
            </div>
          ))}
        </div>

        {/* Committee Governance Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
          {AU_DOCUMENT_CONTROL.committeeGovernanceRules.map((gov) => (
            <div
              key={gov}
              className="px-3 py-2 rounded border border-[#242B35] bg-[#161B23]/70 text-[11px] text-[#9AA4B2] leading-relaxed"
            >
              {gov}
            </div>
          ))}
        </div>
      </section>

      {/* Sub-Navigation & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
          {[
            { id: 'chapters' as const, label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
            { id: 'music_factions' as const, label: isEs ? 'Música y Facciones' : 'Music & Factions' },
            { id: 'soundscapes_mix' as const, label: isEs ? 'Paisajes y Mix 3D' : 'Soundscapes & 3D Mix' },
            { id: 'radio' as const, label: isEs ? 'Radio del Mundo (5)' : 'World Radio (5)' },
            { id: 'traceability' as const, label: isEs ? 'Trazabilidad y Comité' : 'Traceability & Committee' },
            { id: 'adrs_glossary' as const, label: isEs ? 'ADRs y Glosario' : 'ADRs & Glossary' },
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
                ? 'Buscar capítulo, región, bus, LUFS, ADR...'
                : 'Search chapter, region, bus, LUFS, ADR...'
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
                {isEs ? 'Índice Maestro' : 'Master Index'}
              </span>
              <span className="font-mono-tabular text-[#8B94A3]">
                {filteredChapters.length} / 50
              </span>
            </div>

            {AUDIO_BIBLE_PARTS.map((part) => {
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

            {/* Objectives & Artistic/Emotional Intent */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Objetivos del Capítulo' : 'Chapter Objectives'}
                </h4>
                <ul className="space-y-1.5 text-sm text-[#D3D9E2]">
                  {activeChapter.objectives.map((obj) => (
                    <li key={obj} className="leading-relaxed">
                      • {obj}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#8B94A3]">
                    {isEs ? 'Intención Artística' : 'Artistic Intent'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeChapter.artisticIntent}
                  </p>
                </div>
                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#8B94A3]">
                    {isEs ? 'Intención Emocional' : 'Emotional Intent'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeChapter.emotionalIntent}
                  </p>
                </div>
              </div>
            </div>

            {/* Mandatory Rules & Quality Standards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#161B23]/60 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Reglas Obligatorias' : 'Mandatory Rules'}
                </h4>
                <ul className="space-y-2 text-xs text-[#D3D9E2]">
                  {activeChapter.mandatoryRules.map((rule) => (
                    <li key={rule} className="leading-relaxed">
                      • {rule}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded border border-[#242B35] bg-[#161B23]/60 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {isEs ? 'Estándares de Calidad y Aprobación' : 'Quality & Approval Standards'}
                </h4>
                <ul className="space-y-2 text-xs text-[#D3D9E2]">
                  {activeChapter.qualityStandards.map((q) => (
                    <li key={q} className="leading-relaxed">
                      • {q}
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

            {/* 4-Pillar Integrations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { label: isEs ? 'Integración Gameplay (GDB)' : 'Gameplay Integration', text: activeChapter.gameplayIntegration },
                { label: isEs ? 'Integración Narrativa (NB)' : 'Narrative Integration', text: activeChapter.narrativeIntegration },
                { label: isEs ? 'Integración Artística (AB)' : 'Art Integration', text: activeChapter.artIntegration },
                { label: isEs ? 'Integración Técnica (TB)' : 'Technical Integration', text: activeChapter.technicalIntegration },
              ].map((item) => (
                <div key={item.label} className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10]/60 space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B94A3]">
                    {item.label}
                  </div>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            {/* ASCII Diagram if present */}
            {activeChapter.diagramAscii && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  {isEs ? 'Esquema de Arquitectura Sonora' : 'Audio Architecture Diagram'}
                </div>
                <pre className="text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                  {activeChapter.diagramAscii}
                </pre>
              </div>
            )}

            {/* Risks, Mitigation & Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/60 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                  {isEs ? 'Riesgos y Mitigación' : 'Risks & Mitigation'}
                </div>
                <p className="text-xs text-[#D3D9E2] leading-relaxed">
                  <strong className="text-[#F5F7FA]">{isEs ? 'Riesgo:' : 'Risk:'}</strong>{' '}
                  {activeChapter.risks}
                </p>
                <p className="text-xs text-[#A3ACB9] leading-relaxed">
                  <strong className="text-emerald-400">{isEs ? 'Mitigación:' : 'Mitigation:'}</strong>{' '}
                  {activeChapter.mitigationStrategies}
                </p>
              </div>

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
            </div>

            {/* Cross-Bible Dependencies & Internal Refs */}
            <footer className="pt-4 border-t border-[#242B35] space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono-tabular">
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <span className="text-[#8B94A3]">GDB: </span>
                  <span className="text-[#E6E8EC]">{activeChapter.gdbDependencies.join(', ')}</span>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <span className="text-[#8B94A3]">TB: </span>
                  <span className="text-[#E6E8EC]">{activeChapter.tbDependencies.join(', ')}</span>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <span className="text-[#8B94A3]">AB: </span>
                  <span className="text-[#E6E8EC]">{activeChapter.abDependencies.join(', ')}</span>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <span className="text-[#8B94A3]">NB: </span>
                  <span className="text-[#E6E8EC]">{activeChapter.nbDependencies.join(', ')}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[#8B94A3]">
                  <span>{isEs ? 'Impacta en cambio a:' : 'Impacts on change:'} </span>
                  <span className="text-[#D3D9E2] font-medium">
                    {activeChapter.affectedBiblesOnChange.join(' · ')}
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
              </div>
            </footer>
          </article>
        </div>
      )}

      {/* VIEW 2: MUSIC LEITMOTIFS & FACTION SONIC IDENTITIES */}
      {subView === 'music_factions' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? '6 Leitmotivs Musicales Oficiales' : '6 Official Musical Leitmotifs'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLeitmotifs.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-amber-400">
                      {m.code}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#8B94A3]">
                      {m.tonalCenter}
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm text-[#F5F7FA]">{m.subject}</h4>
                  <p className="text-xs text-[#D3D9E2] leading-relaxed">
                    <strong className="text-[#8B94A3]">{isEs ? 'Instrumentación:' : 'Instrumentation:'}</strong>{' '}
                    {m.instrumentation}
                  </p>
                  <p className="text-xs text-[#A3ACB9] leading-relaxed">
                    <strong className="text-[#8B94A3]">{isEs ? 'Arco emocional:' : 'Emotional Arc:'}</strong>{' '}
                    {m.emotionalArc}
                  </p>
                  <p className="text-xs text-amber-300/90 leading-relaxed">
                    <strong className="text-[#8B94A3]">{isEs ? 'Adaptabilidad:' : 'Adaptive Layers:'}</strong>{' '}
                    {m.adaptiveVariations}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Identidad Sonora de las 7 Facciones' : 'Sonic Identity of All 7 Factions'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFactions.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <h4 className="font-semibold text-sm text-amber-400">{f.faction}</h4>
                  <div className="space-y-1.5 text-xs text-[#D3D9E2]">
                    <p>
                      <strong className="text-[#8B94A3]">Paleta:</strong> {f.sonicPalette}
                    </p>
                    <p>
                      <strong className="text-[#8B94A3]">Percusión:</strong> {f.percussionAndRhythm}
                    </p>
                    <p>
                      <strong className="text-[#8B94A3]">Foley y Radio:</strong> {f.foleyAndRadioSignature}
                    </p>
                    <p>
                      <strong className="text-[#8B94A3]">Stinger Combate:</strong> {f.combatStinger}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* VIEW 3: REGIONAL SOUNDSCAPES & 10-BUS DYNAMIC MIX */}
      {subView === 'soundscapes_mix' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? '8 Paisajes Regionales Reconocibles con los Ojos Cerrados' : '8 Blind-Recognizable Regional Soundscapes'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRegions.map((reg) => (
                <div
                  key={reg.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[#F5F7FA]">{reg.region}</h4>
                    <span
                      className={`text-[11px] font-mono-tabular font-semibold ${
                        reg.releasePhase === 'Lanzamiento Base' ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {reg.releasePhase}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#D3D9E2]">
                    <p>
                      <strong className="text-[#8B94A3]">Capas Base:</strong> {reg.keyBedLayers}
                    </p>
                    <p>
                      <strong className="text-[#8B94A3]">Emisores Puntuales:</strong> {reg.spotEmitters}
                    </p>
                    <p>
                      <strong className="text-[#8B94A3]">Carácter Acústico:</strong> {reg.acousticCharacter}
                    </p>
                    <p className="text-amber-300">
                      <strong className="text-[#8B94A3]">Firma Sensorial:</strong> {reg.recognitionSignature}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#242B35] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-amber-400" />
                <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                  {isEs ? 'Arquitectura de Mezcla Dinámica (10 Buses)' : 'Dynamic Mix Architecture (10 Buses)'}
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-[#8B94A3]">
                -24 LUFS PC · -16 LUFS Móvil · -1.0 dBTP
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-3 border-b border-[#242B35]">Bus</th>
                    <th className="px-4 py-3 border-b border-[#242B35]">Padre</th>
                    <th className="px-4 py-3 border-b border-[#242B35]">Target / Prioridad</th>
                    <th className="px-4 py-3 border-b border-[#242B35]">Disparadores Sidechain</th>
                    <th className="px-4 py-3 border-b border-[#242B35]">Comportamiento Ducking</th>
                    <th className="px-4 py-3 border-b border-[#242B35]">Límite Móvil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]">
                  {DYNAMIC_MIX_BUS_MAP.map((bus) => (
                    <tr key={bus.busName} className="hover:bg-[#161B23]/60">
                      <td className="px-4 py-3 font-semibold text-amber-400 whitespace-nowrap">
                        {bus.busName}
                      </td>
                      <td className="px-4 py-3 text-[#A3ACB9] whitespace-nowrap">{bus.parentBus}</td>
                      <td className="px-4 py-3 font-mono-tabular text-[#E6E8EC]">{bus.defaultLufsTarget}</td>
                      <td className="px-4 py-3 text-[#D3D9E2]">{bus.sidechainTriggers}</td>
                      <td className="px-4 py-3 text-[#A3ACB9]">{bus.duckingBehavior}</td>
                      <td className="px-4 py-3 font-mono-tabular text-emerald-400 whitespace-nowrap">
                        {bus.voiceLimitMobile}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* VIEW 4: WORLD RADIO STATIONS */}
      {subView === 'radio' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-amber-400" />
              <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                {isEs ? 'Emisoras Oficiales del Estrecho (100% In-House · Sin DMCA)' : 'Official Strait Radio Stations (100% Original)'}
              </h3>
            </div>
            <span className="font-mono-tabular text-xs text-amber-400">ADR-AUD-004</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RADIO_STATIONS_CATALOG.map((st) => (
              <div
                key={st.id}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-base text-[#F5F7FA]">{st.frequencyOrName}</h4>
                  <span className="text-xs font-mono-tabular text-amber-400">
                    {st.factionAffiliation}
                  </span>
                </div>
                <p className="text-xs text-[#D3D9E2] leading-relaxed">
                  <strong className="text-[#8B94A3]">Programación:</strong> {st.programmingFocus}
                </p>
                <p className="text-xs text-[#A3ACB9] leading-relaxed">
                  <strong className="text-[#8B94A3]">Cadena DSP / Filtro:</strong> {st.sonicProcessing}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW 5: TRACEABILITY & COMMITTEE */}
      {subView === 'traceability' && (
        <section className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#242B35] flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              {isEs ? 'Matriz de Trazabilidad Audio -> GDB / TB / AB / NB' : 'Cross-Bible Traceability Matrix'}
            </h3>
            <span className="font-mono-tabular text-xs text-emerald-400">
              {filteredChapters.length} capítulos auditados
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3 border-b border-[#242B35]">Cap.</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Título</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">GDB</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">TB</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">AB</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">NB</th>
                  <th className="px-4 py-3 border-b border-[#242B35]">Biblias Afectadas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242B35]">
                {filteredChapters.map((ch) => (
                  <tr
                    key={ch.id}
                    onClick={() => jumpToChapter(ch.number)}
                    className="hover:bg-[#161B23] cursor-pointer"
                  >
                    <td className="px-4 py-2.5 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                      {ch.code}
                    </td>
                    <td className="px-4 py-2.5 text-[#E6E8EC]">{ch.title}</td>
                    <td className="px-4 py-2.5 font-mono-tabular text-[#A3ACB9]">
                      {ch.gdbDependencies.join(', ')}
                    </td>
                    <td className="px-4 py-2.5 font-mono-tabular text-[#A3ACB9]">
                      {ch.tbDependencies.join(', ')}
                    </td>
                    <td className="px-4 py-2.5 font-mono-tabular text-[#A3ACB9]">
                      {ch.abDependencies.join(', ')}
                    </td>
                    <td className="px-4 py-2.5 font-mono-tabular text-[#A3ACB9]">
                      {ch.nbDependencies.join(', ')}
                    </td>
                    <td className="px-4 py-2.5 text-[#D3D9E2]">
                      {ch.affectedBiblesOnChange.join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* VIEW 6: ADRs, NAMING CONVENTIONS & GLOSSARY */}
      {subView === 'adrs_glossary' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Registros de Decisión de Audio (ADR-AUD-001 – 008)' : 'Audio Decision Records (ADR-AUD-001 – 008)'}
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
                    <strong className="text-[#8B94A3]">Impacto sonoro:</strong> {adr.sonicConsequences}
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
                          AU-{String(num).padStart(2, '0')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#242B35]">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                {isEs ? 'Convenciones Oficiales de Nomenclatura de Audio' : 'Official Audio Naming Conventions'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#0B0D10] text-[#8B94A3] uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="px-4 py-2.5 border-b border-[#242B35]">Prefijo</th>
                    <th className="px-4 py-2.5 border-b border-[#242B35]">Categoría</th>
                    <th className="px-4 py-2.5 border-b border-[#242B35]">Patrón</th>
                    <th className="px-4 py-2.5 border-b border-[#242B35]">Ejemplo</th>
                    <th className="px-4 py-2.5 border-b border-[#242B35]">Ruta Unity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]">
                  {AUDIO_NAMING_CONVENTIONS.map((nc) => (
                    <tr key={nc.prefix} className="hover:bg-[#161B23]/60">
                      <td className="px-4 py-2.5 font-mono-tabular font-semibold text-amber-400">
                        {nc.prefix}
                      </td>
                      <td className="px-4 py-2.5 text-[#E6E8EC]">{nc.category}</td>
                      <td className="px-4 py-2.5 font-mono-tabular text-[#A3ACB9]">{nc.pattern}</td>
                      <td className="px-4 py-2.5 font-mono-tabular text-emerald-400">{nc.example}</td>
                      <td className="px-4 py-2.5 font-mono-tabular text-[#8B94A3]">{nc.folderPath}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              {isEs ? 'Glosario Técnico-Musical Unificado' : 'Unified Technical-Musical Glossary'}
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
                      {g.discipline}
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
                        AU-{String(num).padStart(2, '0')}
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
