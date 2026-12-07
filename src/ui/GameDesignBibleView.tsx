import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  BIBLE_GLOSSARY,
  BIBLE_PARTS,
  CROSS_BIBLE_MATRIX,
  GAME_DESIGN_BIBLE_CHAPTERS,
  GDB_DOCUMENT_CONTROL,
} from '../docs/gameDesignBible';
import { EngineSnapshot } from '../engine/useEngine';

interface GameDesignBibleViewProps {
  snapshot: EngineSnapshot;
}

type BibleSubView = 'chapters' | 'governance' | 'glossary';

export const GameDesignBibleView: React.FC<GameDesignBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<BibleSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return GAME_DESIGN_BIBLE_CHAPTERS;
    return GAME_DESIGN_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.designIntent.toLowerCase().includes(normalizedQuery) ||
        ch.ownerDiscipline.toLowerCase().includes(normalizedQuery) ||
        ch.coreRules.some((r) => r.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return BIBLE_GLOSSARY;
    return BIBLE_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery) ||
        g.category.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    GAME_DESIGN_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    GAME_DESIGN_BIBLE_CHAPTERS[0];

  const activePart = BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(44, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/GDB-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Master Document Header & Control Strip */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{GDB_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{GDB_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{GDB_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA]">
              {GDB_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {GDB_DOCUMENT_CONTROL.targetEngine} ·{' '}
              {GDB_DOCUMENT_CONTROL.targetPlatforms.join(' / ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35] shrink-0 w-fit">
            {(
              [
                {
                  id: 'chapters',
                  label: isEs ? 'Capítulos (44)' : 'Chapters (44)',
                },
                {
                  id: 'governance',
                  label: isEs ? 'Biblias y Control' : 'Sibling Bibles & Control',
                },
                {
                  id: 'glossary',
                  label: isEs ? 'Glosario Maestro' : 'Master Glossary',
                },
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

        {/* Search Filter */}
        <div className="relative max-w-md">
          <Search className="w-3.5 h-3.5 text-[#7D8694] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEs
                ? 'Buscar capítulo, regla, sistema o término del glosario...'
                : 'Search chapter, rule, system, or glossary term...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#28303D] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </div>
      </section>

      {/* SUBVIEW 1: 44-CHAPTER INTERACTIVE STUDIO READER */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Hierarchical Index Sidebar */}
          <aside className="lg:col-span-4 border border-[#242B35] rounded-lg bg-[#11151B] max-h-[680px] overflow-y-auto divide-y divide-[#1D232C]">
            {filteredChapters.length === 0 ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-xs text-[#9AA4B2]">
                  {isEs
                    ? 'Ningún capítulo coincide con tu búsqueda.'
                    : 'No chapters match your search.'}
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
              BIBLE_PARTS.map((part) => {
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

          {/* Right Exhaustive Chapter Specification */}
          <article className="lg:col-span-8 border border-[#242B35] rounded-lg bg-[#11151B] p-6 sm:p-7 space-y-6">
            <header className="space-y-3 pb-5 border-b border-[#242B35]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8B94A3]">
                <span>
                  {activePart?.numeral}: {activePart?.title}
                </span>
                <span className="font-mono-tabular text-amber-400">
                  {activeChapter.code} · {activeChapter.ownerDiscipline}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FA] text-balance">
                {activeChapter.number}. {activeChapter.title}
              </h3>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8B94A3]">
                <span>
                  {isEs ? 'Biblias dependientes' : 'Dependent Bibles'}:{' '}
                  <strong className="font-medium text-[#C7CFD9]">
                    {activeChapter.dependentBibles.join(' · ')}
                  </strong>
                </span>
              </div>
            </header>

            <section className="space-y-2">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.1 {isEs ? 'Intención de diseño' : 'Design Intent'}
              </h4>
              <p className="text-sm text-[#D5DCE6] leading-relaxed">
                {activeChapter.designIntent}
              </p>
            </section>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.2 {isEs ? 'Reglas formales del sistema' : 'Formal System Rules'}
              </h4>
              <ul className="space-y-2 text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.coreRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#7D8694] mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.3{' '}
                {isEs ? 'Interacciones entre sistemas' : 'Cross-System Interactions'}
              </h4>
              <ul className="space-y-1.5 text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.systemInteractions.map((inter, idx) => (
                  <li key={idx}>· {inter}</li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-1.5">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.4{' '}
                  {isEs ? 'Objetivo de experiencia del jugador' : 'Player Experience Target'}
                </h4>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.playerExperienceTarget}
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.5{' '}
                  {isEs
                    ? 'Limitaciones técnicas y multiplataforma'
                    : 'Technical & Cross-Platform Constraints'}
                </h4>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {Array.isArray(activeChapter.technicalConstraints)
                    ? activeChapter.technicalConstraints.join(' ')
                    : activeChapter.technicalConstraints}
                </p>
              </section>
            </div>

            <section className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-1.5">
              <h4 className="text-xs font-semibold text-emerald-400">
                {activeChapter.number}.6 {isEs ? 'Ejemplo práctico en el Estrecho' : 'Practical Example'}
              </h4>
              <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                {activeChapter.practicalExample}
              </p>
            </section>

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B94A3]">
                <BookMarked className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEs ? 'Referencias cruzadas:' : 'Cross-references:'}</span>
                {activeChapter.crossReferences.map((ref) => {
                  const hasCode = /GDB-\d{2}/.test(ref);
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
                  disabled={activeChapter.number >= 44}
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

      {/* SUBVIEW 2: CROSS-BIBLE MATRIX & VERSION CONTROL */}
      {subView === 'governance' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Matriz de Gobernanza hacia Biblias Dependientes'
                : 'Governance Matrix Across Studio Bibles'}
            </h3>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {isEs
                ? 'La Game Design Bible 1.0 actúa como fuente de verdad normativa para los siete documentos disciplinares del estudio.'
                : 'Game Design Bible 1.0 acts as the normative source of truth for all seven studio discipline manuals.'}
            </p>
            <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">
                      {isEs ? 'Documento Dependiente' : 'Dependent Bible'}
                    </th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Alcance' : 'Scope'}</th>
                    <th className="py-3 px-4 font-medium">
                      {isEs ? 'Contratos Heredados' : 'Inherited Contracts'}
                    </th>
                    <th className="py-3 px-4 font-medium">
                      {isEs ? 'Capítulos Clave' : 'Primary Chapters'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {CROSS_BIBLE_MATRIX.map((row) => (
                    <tr key={row.bible} className="hover:bg-[#161B23]">
                      <td className="py-3 px-4 font-semibold text-amber-400 whitespace-nowrap">
                        {row.bible}
                      </td>
                      <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">{row.scope}</td>
                      <td className="py-3 px-4 text-[#9AA4B2] leading-relaxed">
                        {row.inheritedContracts}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular">
                        <div className="flex flex-wrap gap-1.5">
                          {row.primaryChapters.map((chNum) => (
                            <button
                              key={chNum}
                              type="button"
                              onClick={() => jumpToChapter(chNum)}
                              className="text-amber-400 hover:underline cursor-pointer"
                            >
                              GDB-{String(chNum).padStart(2, '0')}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Control de Versiones del Documento Maestro' : 'Master Document Revision Control'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Versión' : 'Version'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Hito' : 'Date'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Autoría' : 'Author Role'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Resumen' : 'Summary'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {GDB_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
                    <tr key={rev.version} className="hover:bg-[#161B23]">
                      <td className="py-2.5 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                        {rev.version}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#8B94A3] whitespace-nowrap">
                        {rev.date}
                      </td>
                      <td className="py-2.5 px-4 text-[#E6E8EC]">{rev.authorRole}</td>
                      <td className="py-2.5 px-4 text-[#C7CFD9]">{rev.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 3: MASTER GLOSSARY */}
      {subView === 'glossary' && (
        <section className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
            {isEs ? '44. Glosario Maestro del Estudio' : '44. Studio Master Glossary'}
          </h3>
          {filteredGlossary.length === 0 ? (
            <p className="text-xs text-[#9AA4B2] p-6 border border-[#242B35] rounded-lg bg-[#11151B]">
              {isEs
                ? 'No hay términos coincidentes con tu búsqueda.'
                : 'No matching glossary terms found.'}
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
                        GDB-{String(num).padStart(2, '0')}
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
