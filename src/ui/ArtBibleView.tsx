import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  AB_DOCUMENT_CONTROL,
  ART_BIBLE_CHAPTERS,
  ART_BIBLE_PARTS,
  ART_COLOR_MATRICES,
  ART_DECISION_RECORDS,
  ART_GLOSSARY,
  ART_NAMING_CONVENTIONS,
} from '../docs/artBible';
import { EngineSnapshot } from '../engine/useEngine';

interface ArtBibleViewProps {
  snapshot: EngineSnapshot;
}

type ArtBibleSubView = 'chapters' | 'colors' | 'traceability' | 'adrs' | 'glossary';

export const ArtBibleView: React.FC<ArtBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<ArtBibleSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return ART_BIBLE_CHAPTERS;
    return ART_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.artisticIntent.toLowerCase().includes(normalizedQuery) ||
        ch.visualLanguage.toLowerCase().includes(normalizedQuery) ||
        ch.mandatoryRules.some((r) => r.toLowerCase().includes(normalizedQuery)) ||
        ch.gdbDependencies.some((g) => g.toLowerCase().includes(normalizedQuery)) ||
        ch.tbDependencies.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredColors = useMemo(() => {
    if (!normalizedQuery) return ART_COLOR_MATRICES;
    return ART_COLOR_MATRICES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalizedQuery) ||
        c.hex.toLowerCase().includes(normalizedQuery) ||
        c.zoneOrFactionUsage.toLowerCase().includes(normalizedQuery) ||
        c.roleAllocation.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return ART_DECISION_RECORDS;
    return ART_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return ART_GLOSSARY;
    return ART_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.discipline.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    ART_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ?? ART_BIBLE_CHAPTERS[0];

  const activePart = ART_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/AB-(\d{2})/);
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
              <span>{AB_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{AB_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{AB_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {AB_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {AB_DOCUMENT_CONTROL.subtitle} · {AB_DOCUMENT_CONTROL.targetEngine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35] shrink-0 w-fit">
            {(
              [
                { id: 'chapters', label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
                { id: 'colors', label: isEs ? 'Paletas y Color' : 'Color Matrices' },
                { id: 'traceability', label: isEs ? 'Trazabilidad y Comité' : 'Committee & Matrix' },
                { id: 'adrs', label: isEs ? 'ADRs y Nomenclatura' : 'ADRs & Naming' },
                { id: 'glossary', label: isEs ? 'Glosario Artístico' : 'Art Glossary' },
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
                ? 'Buscar capítulo, color, GDB/TB, ADR o término artístico...'
                : 'Search chapter, color, GDB/TB, ADR, or art term...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#28303D] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </div>
      </section>

      {/* SUBVIEW 1: 50-CHAPTER ART DIRECTION SPECIFICATION READER */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Hierarchical Index Sidebar */}
          <aside className="lg:col-span-4 border border-[#242B35] rounded-lg bg-[#11151B] max-h-[720px] overflow-y-auto divide-y divide-[#1D232C]">
            {filteredChapters.length === 0 ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-xs text-[#9AA4B2]">
                  {isEs
                    ? 'Ningún capítulo artístico coincide con tu búsqueda.'
                    : 'No art chapters match your search.'}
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
              ART_BIBLE_PARTS.map((part) => {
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

          {/* Right Exhaustive Art Chapter Specification */}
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
                  {isEs ? 'Trazabilidad GDB' : 'GDB Dependencies'}:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.gdbDependencies.join(' · ')}
                  </strong>
                </span>
                <span>
                  {isEs ? 'Trazabilidad TB' : 'TB Dependencies'}:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.tbDependencies.join(' · ')}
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
                {activeChapter.number}.1 {isEs ? 'Intención artística' : 'Artistic Intent'}
              </h4>
              <p className="text-sm text-[#D5DCE6] leading-relaxed">
                {activeChapter.artisticIntent}
              </p>
            </section>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.2 {isEs ? 'Objetivos visuales y lenguaje estético' : 'Visual Objectives & Language'}
              </h4>
              <ul className="space-y-1.5 text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.visualObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#7D8694] mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed pt-1">
                <strong className="text-[#E6E8EC]">
                  {isEs ? 'Lenguaje y principios estéticos: ' : 'Visual Language: '}
                </strong>
                {activeChapter.visualLanguage}
              </p>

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-emerald-400">
                  {activeChapter.number}.5 {isEs ? 'Ejemplos prácticos' : 'Practical Examples'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.practicalExamples.map((ex, idx) => (
                    <li key={idx}>· {ex}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-rose-400">
                  {activeChapter.number}.6 {isEs ? 'Errores frecuentes a evitar' : 'Common Mistakes'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.commonMistakes.map((cm, idx) => (
                    <li key={idx}>· {cm}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-md border border-[#242B35] bg-[#0E1116]">
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Impacto sobre Gameplay (GDB)' : 'Gameplay Impact'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.gameplayImpact}
                </p>
              </section>
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Relación con Narrativa' : 'Narrative Relation'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.narrativeRelation}
                </p>
              </section>
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Limitaciones Técnicas (TB)' : 'Technical Constraints'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.technicalConstraints}
                </p>
              </section>
            </div>

            <section className="space-y-2 pt-2">
              <h4 className="text-xs font-semibold text-emerald-400">
                {activeChapter.number}.7 {isEs ? 'Criterios de aprobación' : 'Approval Criteria'}
              </h4>
              <ul className="space-y-1 text-xs sm:text-sm text-[#D5DCE6]">
                {activeChapter.approvalCriteria.map((ac, idx) => (
                  <li key={idx}>· {ac}</li>
                ))}
              </ul>
            </section>

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B94A3]">
                <BookMarked className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEs ? 'Referencias cruzadas:' : 'Cross-references:'}</span>
                {activeChapter.crossReferences.map((ref) => {
                  const hasCode = /AB-\d{2}/.test(ref);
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

      {/* SUBVIEW 2: COLOR MATRIX & CALIBRATION */}
      {subView === 'colors' && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Matriz Maestra de Color y Calibración PBR (60-30-10)'
                : 'Master Color Matrix & PBR Calibration (60-30-10)'}
            </h3>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {isEs
                ? 'Muestras bloqueadas en sRGB para entornos, facciones, señalética e interfaz garantizando lectura táctica y ausencia de quemado bajo Tonemapping ACES.'
                : 'Locked sRGB swatches for environments, factions, signage, and UI ensuring tactical readability and safe ACES tonemapping.'}
            </p>
          </div>

          <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Muestra' : 'Swatch'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Hex / PBR' : 'Hex / PBR'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Rol 60-30-10' : '60-30-10 Role'}</th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Uso en Regiones / Facciones' : 'Region / Faction Usage'}
                  </th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Efecto Psicológico' : 'Psychological Effect'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {filteredColors.map((col) => (
                  <tr key={col.id} className="hover:bg-[#161B23]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-7 h-7 rounded border border-[#303946] shrink-0"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span className="font-semibold text-[#F5F7FA] whitespace-nowrap">
                          {col.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-amber-400">
                      <div>{col.hex}</div>
                      <div className="text-[#8B94A3]">{col.pbrAlbedoRange}</div>
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-[#E6E8EC] whitespace-nowrap">
                      {col.roleAllocation}
                    </td>
                    <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">
                      {col.zoneOrFactionUsage}
                    </td>
                    <td className="py-3 px-4 text-[#9AA4B2] leading-relaxed">
                      {col.psychologicalEffect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SUBVIEW 3: BIBLE REVIEW COMMITTEE & FULL 50-CHAPTER TRACEABILITY MATRIX */}
      {subView === 'traceability' && (
        <div className="space-y-8">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Comité de Revisión de Biblias — Regla Vinculante de Trabajo'
                : 'Bible Review Committee — Binding Studio Governance'}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
              {AB_DOCUMENT_CONTROL.bibleReviewCommitteeRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-amber-400 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Matriz Completa de Trazabilidad (AB-01..50 -> GDB & TB)'
                : 'Complete Traceability Matrix (AB-01..50 -> GDB & TB)'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Capítulo Art' : 'Art Chapter'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Responsable' : 'Owner'}</th>
                    <th className="py-2.5 px-4 font-medium">
                      {isEs ? 'Dependencias Game Design Bible' : 'GDB Dependencies'}
                    </th>
                    <th className="py-2.5 px-4 font-medium">
                      {isEs ? 'Dependencias Technical Bible' : 'TB Dependencies'}
                    </th>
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
                      <td className="py-2.5 px-4 text-[#9AA4B2]">{ch.ownerRole}</td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#D5DCE6]">
                        {ch.gdbDependencies.join(', ')}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#D5DCE6]">
                        {ch.tbDependencies.join(', ')}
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
              {isEs ? 'Control de Versiones y Registro de Cambios' : 'Version Control & Changelog'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Versión' : 'Version'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Fecha' : 'Date'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Autoría' : 'Author'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Resumen' : 'Summary'}</th>
                    <th className="py-2.5 px-4 font-medium">
                      {isEs ? 'Biblias Afectadas' : 'Affected Bibles'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {AB_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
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

      {/* SUBVIEW 4: ART ADRs, APPROVAL PIPELINE & UNITY NAMING CONVENTIONS */}
      {subView === 'adrs' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Registro de Decisiones Artísticas (ADR-ART)'
                : 'Art Architecture Decision Records (ADR-ART)'}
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
                        {isEs ? 'Consecuencias visuales: ' : 'Visual Consequences: '}
                      </strong>
                      {adr.visualConsequences}
                    </p>
                    <p className="font-mono-tabular text-[#9AA4B2]">
                      {adr.technicalAndGdbAlignment}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#1D232C] flex flex-wrap gap-2 text-xs font-mono-tabular">
                    {adr.relatedChapters.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => jumpToChapter(num)}
                        className="text-amber-400 hover:underline cursor-pointer"
                      >
                        AB-{String(num).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Flujo de Aprobación de Assets y Coherencia Visual' : 'Asset Approval Flow'}
            </h3>
            <pre className="p-4 rounded-lg border border-[#242B35] bg-[#0B0D10] text-xs font-mono-tabular text-amber-300/90 overflow-x-auto leading-relaxed">
              {AB_DOCUMENT_CONTROL.approvalPipelineAscii}
            </pre>
            <ul className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2 text-xs sm:text-sm text-[#C7CFD9]">
              {AB_DOCUMENT_CONTROL.visualCoherenceNorms.map((norm, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-amber-400">{String(i + 1).padStart(2, '0')}</span>
                  <span>{norm}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Convenciones de Nomenclatura Oficial (Unity 6 LTS)'
                : 'Official Unity 6 LTS Asset Naming Conventions'}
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
                  {ART_NAMING_CONVENTIONS.map((row) => (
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

      {/* SUBVIEW 5: ART GLOSSARY */}
      {subView === 'glossary' && (
        <section className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
            {isEs ? '50. Glosario Artístico del Estudio' : '50. Studio Art Glossary'}
          </h3>
          {filteredGlossary.length === 0 ? (
            <p className="text-xs text-[#9AA4B2] p-6 border border-[#242B35] rounded-lg bg-[#11151B]">
              {isEs
                ? 'No hay términos artísticos coincidentes con tu búsqueda.'
                : 'No matching art glossary terms found.'}
            </p>
          ) : (
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {filteredGlossary.map((entry) => (
                <div key={entry.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-3 space-y-0.5">
                    <div className="text-sm font-semibold text-[#F5F7FA]">{entry.term}</div>
                    <div className="text-xs text-[#8B94A3]">{entry.discipline}</div>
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
                        AB-{String(num).padStart(2, '0')}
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
