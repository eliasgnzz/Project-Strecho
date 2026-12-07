import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  CHARACTER_DOSSIERS,
  EIGHT_REGIONS_LORE,
  FIFTY_MAIN_MISSIONS,
  NARRATIVE_BIBLE_CHAPTERS,
  NARRATIVE_BIBLE_PARTS,
  NARRATIVE_DECISION_RECORDS,
  NARRATIVE_GLOSSARY,
  NARRATIVE_NAMING_CONVENTIONS,
  NARRATIVE_TIMELINE,
  NB_DOCUMENT_CONTROL,
  SEVEN_FACTIONS_LORE,
  MainMissionSpec,
} from '../docs/narrativeBible';
import { EngineSnapshot } from '../engine/useEngine';

interface NarrativeBibleViewProps {
  snapshot: EngineSnapshot;
}

type NarrativeBibleSubView =
  | 'chapters'
  | 'missions'
  | 'universe'
  | 'traceability'
  | 'adrs'
  | 'glossary';

type ActFilter = 'ALL' | MainMissionSpec['act'];

const ACT_OPTIONS: ReadonlyArray<{ id: ActFilter; label: string }> = [
  { id: 'ALL', label: 'Todos los Actos (50)' },
  { id: 'Acto I · Cenizas en la Marea', label: 'Acto I (M-01–10)' },
  { id: 'Acto II · Las Dos Orillas', label: 'Acto II (M-11–20)' },
  { id: 'Acto III · Frecuencia 144.8', label: 'Acto III (M-21–30)' },
  { id: 'Acto IV · Fractura del Peñón', label: 'Acto IV (M-31–40)' },
  { id: 'Acto V · El Destino del Estrecho', label: 'Acto V (M-41–50)' },
];

export const NarrativeBibleView: React.FC<NarrativeBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<NarrativeBibleSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [actFilter, setActFilter] = useState<ActFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return NARRATIVE_BIBLE_CHAPTERS;
    return NARRATIVE_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.narrativeIntent.toLowerCase().includes(normalizedQuery) ||
        ch.mandatoryRules.some((r) => r.toLowerCase().includes(normalizedQuery)) ||
        ch.gdbDependencies.some((g) => g.toLowerCase().includes(normalizedQuery)) ||
        ch.tbDependencies.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        ch.abDependencies.some((a) => a.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredMissions = useMemo(() => {
    return FIFTY_MAIN_MISSIONS.filter((m) => {
      if (actFilter !== 'ALL' && m.act !== actFilter) return false;
      if (!normalizedQuery) return true;
      return (
        m.code.toLowerCase().includes(normalizedQuery) ||
        m.title.toLowerCase().includes(normalizedQuery) ||
        m.region.toLowerCase().includes(normalizedQuery) ||
        m.keyFactions.toLowerCase().includes(normalizedQuery) ||
        m.synopsisAndObjective.toLowerCase().includes(normalizedQuery) ||
        m.moralDilemma.toLowerCase().includes(normalizedQuery) ||
        m.persistentConsequence.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [actFilter, normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return NARRATIVE_DECISION_RECORDS;
    return NARRATIVE_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return NARRATIVE_GLOSSARY;
    return NARRATIVE_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.category.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    NARRATIVE_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    NARRATIVE_BIBLE_CHAPTERS[0];

  const activePart = NARRATIVE_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/NB-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Official Cover & Document Control Header */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{NB_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{NB_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{NB_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {NB_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {NB_DOCUMENT_CONTROL.subtitle} · {NB_DOCUMENT_CONTROL.releaseDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35] shrink-0 w-fit">
            {(
              [
                { id: 'chapters', label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
                { id: 'missions', label: isEs ? '50 Misiones Principales' : '50 Main Missions' },
                { id: 'universe', label: isEs ? 'Universo y Elenco' : 'Universe & Cast' },
                { id: 'traceability', label: isEs ? 'Trazabilidad y Comité' : 'Committee & Matrix' },
                { id: 'adrs', label: isEs ? 'ADRs y Nomenclatura' : 'ADRs & Naming' },
                { id: 'glossary', label: isEs ? 'Glosario Narrativo' : 'Narrative Glossary' },
              ] as const
            ).map((tab) => (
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
        </div>

        {/* Live Search Filter */}
        <div className="relative max-w-md">
          <Search className="w-3.5 h-3.5 text-[#7D8694] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEs
                ? 'Buscar capítulo, misión M-XX, facción, GDB/TB/AB, ADR o término...'
                : 'Search chapter, mission M-XX, faction, GDB/TB/AB, ADR, or term...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#28303D] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </div>
      </section>

      {/* SUBVIEW 1: 50-CHAPTER NARRATIVE BIBLE SPECIFICATION READER */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Hierarchical Index Sidebar */}
          <aside className="lg:col-span-4 border border-[#242B35] rounded-lg bg-[#11151B] max-h-[720px] overflow-y-auto divide-y divide-[#1D232C]">
            {filteredChapters.length === 0 ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-xs text-[#9AA4B2]">
                  {isEs
                    ? 'Ningún capítulo narrativo coincide con tu búsqueda.'
                    : 'No narrative chapters match your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded border border-[#28303D] text-xs text-amber-400 hover:bg-[#161B23] cursor-pointer"
                >
                  {isEs ? 'Restablecer filtro' : 'Clear filter'}
                </button>
              </div>
            ) : (
              NARRATIVE_BIBLE_PARTS.map((part) => {
                const partChs = filteredChapters.filter((c) => c.partId === part.id);
                if (partChs.length === 0) return null;
                return (
                  <div key={part.id} className="p-3 space-y-1.5">
                    <div className="px-2 py-1 text-[11px] font-semibold text-amber-400/90">
                      {part.numeral} · {part.title}
                    </div>
                    <div className="space-y-0.5">
                      {partChs.map((ch) => {
                        const isSelected = ch.number === activeChapter.number;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setSelectedChapterNum(ch.number)}
                            className={`w-full text-left px-2.5 py-2 rounded text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                                : 'text-[#C7CFD9] hover:bg-[#191F28]'
                            }`}
                          >
                            <span
                              className={`font-mono-tabular shrink-0 ${
                                isSelected ? 'text-[#0B0D10]/80' : 'text-[#7D8694]'
                              }`}
                            >
                              {String(ch.number).padStart(2, '0')}.
                            </span>
                            <span className="truncate">{ch.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </aside>

          {/* Right Exhaustive Narrative Chapter Specification */}
          <article className="lg:col-span-8 border border-[#242B35] rounded-lg bg-[#11151B] p-6 sm:p-7 space-y-6">
            <header className="space-y-3 pb-5 border-b border-[#242B35]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8B94A3]">
                <span>
                  {activePart?.numeral}: {activePart?.title}
                </span>
                <span className="font-mono-tabular text-amber-400">
                  {activeChapter.code} · {activeChapter.ownerRole}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FA] text-balance">
                {activeChapter.number}. {activeChapter.title}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8B94A3]">
                <span>
                  GDB:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.gdbDependencies.join(' · ')}
                  </strong>
                </span>
                <span>
                  TB:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.tbDependencies.join(' · ')}
                  </strong>
                </span>
                <span>
                  AB:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.abDependencies.join(' · ')}
                  </strong>
                </span>
                <span>
                  {isEs ? 'Afecta ante cambios' : 'Impacts on Change'}:{' '}
                  <strong className="font-medium text-[#C7CFD9]">
                    {activeChapter.affectedBiblesOnChange.join(' · ')}
                  </strong>
                </span>
              </div>
            </header>

            <section className="space-y-2">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.1 {isEs ? 'Intención narrativa' : 'Narrative Intent'}
              </h4>
              <p className="text-sm text-[#D5DCE6] leading-relaxed">
                {activeChapter.narrativeIntent}
              </p>
            </section>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.2 {isEs ? 'Objetivos de experiencia e historia' : 'Narrative Objectives'}
              </h4>
              <ul className="space-y-1.5 text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#7D8694] mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>

              {activeChapter.diagramAscii && (
                <pre className="p-4 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs font-mono-tabular text-amber-300/90 overflow-x-auto leading-relaxed">
                  {activeChapter.diagramAscii}
                </pre>
              )}
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.3 {isEs ? 'Reglas obligatorias' : 'Mandatory Rules'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.mandatoryRules.map((rule, idx) => (
                    <li key={idx}>· {rule}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.4 {isEs ? 'Estándares de calidad' : 'Quality Standards'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.qualityStandards.map((std, idx) => (
                    <li key={idx}>· {std}</li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-emerald-400">
                {activeChapter.number}.5 {isEs ? 'Ejemplos prácticos de guion y sistema' : 'Practical Examples'}
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.practicalExamples.map((ex, idx) => (
                  <li key={idx}>· {ex}</li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-md border border-[#242B35] bg-[#0E1116]">
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Impacto en Gameplay (GDB)' : 'Gameplay Impact'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.gameplayImpact}
                </p>
                <p className="text-[11px] text-[#8B94A3] pt-1">{activeChapter.gdbRelation}</p>
              </section>
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Impacto Técnico (TB)' : 'Technical Impact'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.technicalImpact}
                </p>
                <p className="text-[11px] text-[#8B94A3] pt-1">{activeChapter.tbRelation}</p>
              </section>
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Impacto Artístico (AB)' : 'Artistic Impact'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.artisticImpact}
                </p>
                <p className="text-[11px] text-[#8B94A3] pt-1">{activeChapter.abRelation}</p>
              </section>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-rose-400">
                  {activeChapter.number}.6 {isEs ? 'Riesgos narrativos y mitigación' : 'Risks & Mitigation'}
                </h4>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.risks}
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-emerald-400">
                  {activeChapter.number}.7 {isEs ? 'Criterios de aprobación' : 'Approval Criteria'}
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm text-[#D5DCE6]">
                  {activeChapter.approvalCriteria.map((ac, idx) => (
                    <li key={idx}>· {ac}</li>
                  ))}
                </ul>
              </section>
            </div>

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B94A3]">
                <BookMarked className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEs ? 'Referencias cruzadas:' : 'Cross-references:'}</span>
                {activeChapter.crossReferences.map((ref) => {
                  const hasCode = /NB-\d{2}/.test(ref);
                  return hasCode ? (
                    <button
                      key={ref}
                      type="button"
                      onClick={() => handleCrossRefClick(ref)}
                      className="text-amber-400 hover:underline font-mono-tabular cursor-pointer"
                    >
                      {ref}
                    </button>
                  ) : (
                    <span key={ref} className="text-[#9AA4B2]">
                      {ref}
                    </span>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeChapter.number <= 1}
                  onClick={() => jumpToChapter(activeChapter.number - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] disabled:opacity-40 text-xs text-[#E6E8EC] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Anterior' : 'Prev'}</span>
                </button>
                <button
                  type="button"
                  disabled={activeChapter.number >= 50}
                  onClick={() => jumpToChapter(activeChapter.number + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] disabled:opacity-40 text-xs text-[#E6E8EC] cursor-pointer"
                >
                  <span>{isEs ? 'Siguiente' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </footer>
          </article>
        </div>
      )}

      {/* SUBVIEW 2: ALL 50 MAIN CAMPAIGN MISSIONS ("LAS VOCES DEL ESTRECHO") */}
      {subView === 'missions' && (
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                {isEs
                  ? 'Campaña Principal: “Las Voces del Estrecho” (M-01 a M-50)'
                  : 'Main Campaign: “Las Voces del Estrecho” (M-01 to M-50)'}
              </h3>
              <p className="text-xs sm:text-sm text-[#9AA4B2]">
                {isEs
                  ? '5 Actos estructurales con dilemas morales reales y persistencia directa en el estado del mundo y las facciones.'
                  : '5 structural acts with real moral dilemmas and persistent impact on world state and factions.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
              {ACT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActFilter(opt.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    actFilter === opt.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Misión' : 'Mission'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Acto y Región' : 'Act & Region'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Facciones' : 'Factions'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Sinopsis y Objetivo' : 'Synopsis & Objective'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Dilema Moral' : 'Moral Dilemma'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Consecuencia Persistente' : 'Persistent Consequence'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {filteredMissions.map((m) => (
                  <tr key={m.id} className="hover:bg-[#161B23] align-top">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-mono-tabular font-semibold text-amber-400">{m.code}</div>
                      <div className="font-semibold text-[#F5F7FA] mt-0.5">{m.title}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="text-[#C7CFD9]">{m.act.split(' · ')[0]}</div>
                      <div className="text-[#8B94A3] mt-0.5">{m.region}</div>
                    </td>
                    <td className="py-3 px-4 text-[#C7CFD9]">{m.keyFactions}</td>
                    <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">{m.synopsisAndObjective}</td>
                    <td className="py-3 px-4 text-amber-300/90 leading-relaxed">{m.moralDilemma}</td>
                    <td className="py-3 px-4 text-emerald-300/90 leading-relaxed">{m.persistentConsequence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SUBVIEW 3: TIMELINE, 8 REGIONS, 7 FACTIONS & CHARACTER DOSSIERS */}
      {subView === 'universe' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Cronología Completa del Universo (2014 – Año 5)' : 'Complete World Timeline'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Periodo' : 'Period'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Hito Histórico' : 'Milestone'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Eventos Clave' : 'Key Events'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Impacto en el Mundo' : 'World Impact'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {NARRATIVE_TIMELINE.map((era) => (
                    <tr key={era.id} className="hover:bg-[#161B23] align-top">
                      <td className="py-3 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                        {era.period}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#F5F7FA]">{era.title}</td>
                      <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">{era.keyEvents}</td>
                      <td className="py-3 px-4 text-[#9AA4B2] leading-relaxed">{era.worldImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Las 8 Regiones del Estrecho' : 'The 8 Strait Regions'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EIGHT_REGIONS_LORE.map((reg) => (
                <article
                  key={reg.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#F5F7FA] text-sm">{reg.name}</span>
                    <span className="font-mono-tabular text-amber-400">{reg.releasePhase}</span>
                  </div>
                  <div className="text-xs text-[#8B94A3]">
                    {isEs ? 'Control dominante: ' : 'Dominant Faction: '}
                    <span className="text-[#E6E8EC]">{reg.dominantFaction}</span>
                  </div>
                  <p className="text-xs text-[#D5DCE6] leading-relaxed">{reg.atmosphereAndThemes}</p>
                  <p className="text-xs text-[#9AA4B2] leading-relaxed">{reg.historicalBackground}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Las 7 Facciones del Estrecho' : 'The 7 Factions of the Strait'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SEVEN_FACTIONS_LORE.map((fac) => (
                <article
                  key={fac.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#F5F7FA] text-sm">{fac.name}</span>
                    <span className="font-mono-tabular text-amber-400">{fac.category}</span>
                  </div>
                  <div className="text-xs text-[#8B94A3]">
                    {isEs ? 'Liderazgo: ' : 'Leader: '}
                    <span className="text-[#E6E8EC]">{fac.leader}</span>
                  </div>
                  <p className="text-xs text-[#D5DCE6] leading-relaxed">{fac.ideologyAndGoal}</p>
                  <p className="text-xs text-rose-300/90 leading-relaxed">
                    <strong>{isEs ? 'Sombra interna: ' : 'Internal Flaw: '}</strong>
                    {fac.internalFlawOrShadow}
                  </p>
                  <p className="text-xs text-[#9AA4B2] leading-relaxed">{fac.diplomaticStanding}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Elenco Principal y Antagonistas' : 'Main Cast & Antagonists'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHARACTER_DOSSIERS.map((ch) => (
                <article
                  key={ch.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#F5F7FA] text-sm">{ch.name}</span>
                    <span className="font-mono-tabular text-amber-400">{ch.role}</span>
                  </div>
                  <div className="text-xs text-[#8B94A3]">{ch.faction}</div>
                  <p className="text-xs text-[#D5DCE6] leading-relaxed">
                    <strong>{isEs ? 'Motivación: ' : 'Motivation: '}</strong>
                    {ch.motivation}
                  </p>
                  <p className="text-xs text-[#C7CFD9] leading-relaxed">
                    <strong>{isEs ? 'Arco psicológico: ' : 'Psychological Arc: '}</strong>
                    {ch.psychologicalArc}
                  </p>
                  <p className="text-xs text-amber-300/90 leading-relaxed">
                    <strong>{isEs ? 'Fisura moral: ' : 'Moral Flaw: '}</strong>
                    {ch.moralFlaw}
                  </p>
                  <p className="text-xs text-[#9AA4B2] leading-relaxed">{ch.keyRelationships}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 4: PERMANENT RULE, BIBLE REVIEW COMMITTEE & FULL 50-CHAPTER TRACEABILITY MATRIX */}
      {subView === 'traceability' && (
        <div className="space-y-8">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
            <div className="p-4 rounded border border-amber-500/30 bg-[#0B0D10] space-y-1.5">
              <div className="text-xs font-mono-tabular text-amber-400">
                {isEs ? 'REGLA PERMANENTE DE ORO' : 'PERMANENT GOLDEN RULE'}
              </div>
              <blockquote className="text-sm sm:text-base font-medium text-[#F5F7FA] leading-relaxed">
                {NB_DOCUMENT_CONTROL.permanentRuleQuote}
              </blockquote>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                {isEs ? '10 Principios Narrativos Obligatorios' : '10 Compulsory Narrative Principles'}
              </h3>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-[#D5DCE6]">
                {NB_DOCUMENT_CONTROL.compulsoryPrinciples.map((pr, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-amber-400 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{pr}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#242B35]">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                {isEs
                  ? 'Comité de Revisión de Biblias y Normas de Coherencia'
                  : 'Bible Review Committee & Coherence Norms'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                {NB_DOCUMENT_CONTROL.committeeGovernanceRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-amber-400 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1.5 pt-2 text-xs text-[#9AA4B2]">
                {NB_DOCUMENT_CONTROL.coherenceMaintenanceNorms.map((norm, idx) => (
                  <li key={idx}>· {norm}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Matriz Completa de Trazabilidad Cruzada (NB-01..50 -> GDB · TB · AB)'
                : 'Complete Cross-Bible Traceability Matrix (NB-01..50 -> GDB · TB · AB)'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Capítulo NB' : 'NB Chapter'}</th>
                    <th className="py-2.5 px-4 font-medium">GDB</th>
                    <th className="py-2.5 px-4 font-medium">TB</th>
                    <th className="py-2.5 px-4 font-medium">AB</th>
                    <th className="py-2.5 px-4 font-medium">
                      {isEs ? 'Biblias Afectadas ante Cambios' : 'Affected Bibles on Change'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {filteredChapters.map((ch) => (
                    <tr key={ch.id} className="hover:bg-[#161B23]">
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => jumpToChapter(ch.number)}
                          className="font-mono-tabular font-semibold text-amber-400 hover:underline cursor-pointer"
                        >
                          {ch.code} · {ch.title}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#D5DCE6]">
                        {ch.gdbDependencies.join(', ')}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#D5DCE6]">
                        {ch.tbDependencies.join(', ')}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#D5DCE6]">
                        {ch.abDependencies.join(', ')}
                      </td>
                      <td className="py-2.5 px-4 text-[#C7CFD9]">
                        {ch.affectedBiblesOnChange.join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Historial de Revisiones del Canon' : 'Canon Revision History'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Versión' : 'Version'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Fecha' : 'Date'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Autoría' : 'Author'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Resumen' : 'Summary'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Biblias Afectadas' : 'Affected Bibles'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {NB_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
                    <tr key={rev.version} className="hover:bg-[#161B23]">
                      <td className="py-2.5 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                        {rev.version}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#8B94A3] whitespace-nowrap">
                        {rev.date}
                      </td>
                      <td className="py-2.5 px-4 text-[#E6E8EC]">{rev.authorRole}</td>
                      <td className="py-2.5 px-4 text-[#C7CFD9]">{rev.summary}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#9AA4B2]">
                        {rev.affectedBibles.join(', ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 5: NARRATIVE ADRs & UNITY ASSET NAMING CONVENTIONS */}
      {subView === 'adrs' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Registro de Decisiones Narrativas (ADR-NAR)'
                : 'Narrative Architecture Decision Records (ADR-NAR)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdrs.map((adr) => (
                <article
                  key={adr.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-400 font-semibold">{adr.id}</span>
                    <span className="text-emerald-400">{adr.status}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">{adr.title}</h4>
                  <div className="space-y-2 text-xs text-[#C7CFD9] leading-relaxed">
                    <p>
                      <strong className="text-[#E6E8EC]">
                        {isEs ? 'Contexto: ' : 'Context: '}
                      </strong>
                      {adr.context}
                    </p>
                    <p>
                      <strong className="text-[#E6E8EC]">
                        {isEs ? 'Decisión: ' : 'Decision: '}
                      </strong>
                      {adr.decision}
                    </p>
                    <p>
                      <strong className="text-[#E6E8EC]">
                        {isEs ? 'Consecuencias narrativas: ' : 'Narrative Consequences: '}
                      </strong>
                      {adr.narrativeConsequences}
                    </p>
                    <p className="font-mono-tabular text-[#9AA4B2]">{adr.bibleAlignment}</p>
                  </div>
                  <div className="pt-2 border-t border-[#1D232C] flex flex-wrap gap-2 text-xs font-mono-tabular">
                    {adr.relatedChapters.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => jumpToChapter(num)}
                        className="text-amber-400 hover:underline cursor-pointer"
                      >
                        NB-{String(num).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Convenciones de Nomenclatura Narrativa (Unity 6 LTS)'
                : 'Official Narrative Naming Conventions (Unity 6 LTS)'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Prefijo' : 'Prefix'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Tipo de Recurso' : 'Asset Type'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Patrón' : 'Pattern'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Ejemplo' : 'Example'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Ruta en Repositorio' : 'Folder Path'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {NARRATIVE_NAMING_CONVENTIONS.map((row) => (
                    <tr key={row.prefix} className="hover:bg-[#161B23]">
                      <td className="py-2.5 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                        {row.prefix}
                      </td>
                      <td className="py-2.5 px-4 text-[#E6E8EC]">{row.assetType}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#C7CFD9]">{row.pattern}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-emerald-400/90">{row.example}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#8B94A3]">{row.folderPath}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 6: NARRATIVE GLOSSARY */}
      {subView === 'glossary' && (
        <section className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
            {isEs ? '50. Glosario Narrativo Oficial del Universo' : '50. Official Universe Narrative Glossary'}
          </h3>
          {filteredGlossary.length === 0 ? (
            <p className="text-xs text-[#9AA4B2] p-6 border border-[#242B35] rounded-lg bg-[#11151B]">
              {isEs
                ? 'No hay términos narrativos coincidentes con tu búsqueda.'
                : 'No matching narrative glossary terms found.'}
            </p>
          ) : (
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {filteredGlossary.map((entry) => (
                <div key={entry.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-3 space-y-0.5">
                    <div className="text-sm font-semibold text-[#F5F7FA]">{entry.term}</div>
                    <div className="text-xs text-[#8B94A3]">{entry.category}</div>
                  </div>
                  <div className="md:col-span-7 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                    {entry.definition}
                  </div>
                  <div className="md:col-span-2 flex flex-wrap gap-1.5 md:justify-end text-xs font-mono-tabular">
                    {entry.relatedChapters.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => jumpToChapter(num)}
                        className="text-amber-400 hover:underline cursor-pointer"
                      >
                        NB-{String(num).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
