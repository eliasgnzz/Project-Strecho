import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  ARCHITECTURE_DECISION_RECORDS,
  SYSTEM_DEPENDENCY_MATRIX,
  TB_DOCUMENT_CONTROL,
  TECH_BIBLE_PARTS,
  TECH_GLOSSARY,
  TECHNICAL_BIBLE_CHAPTERS,
} from '../docs/technicalBible';
import { EngineSnapshot } from '../engine/useEngine';

interface TechnicalBibleViewProps {
  snapshot: EngineSnapshot;
}

type TechBibleSubView = 'chapters' | 'matrix' | 'adrs' | 'glossary';

export const TechnicalBibleView: React.FC<TechnicalBibleViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<TechBibleSubView>('chapters');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return TECHNICAL_BIBLE_CHAPTERS;
    return TECHNICAL_BIBLE_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.code.toLowerCase().includes(normalizedQuery) ||
        ch.ownerRole.toLowerCase().includes(normalizedQuery) ||
        ch.objective.toLowerCase().includes(normalizedQuery) ||
        ch.architecture.toLowerCase().includes(normalizedQuery) ||
        ch.dataFlow.toLowerCase().includes(normalizedQuery) ||
        ch.mandatoryRules.some((r) => r.toLowerCase().includes(normalizedQuery)) ||
        ch.dependencies.some((d) => d.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredMatrix = useMemo(() => {
    if (!normalizedQuery) return SYSTEM_DEPENDENCY_MATRIX;
    return SYSTEM_DEPENDENCY_MATRIX.filter(
      (row) =>
        row.systemId.toLowerCase().includes(normalizedQuery) ||
        row.phase.toLowerCase().includes(normalizedQuery) ||
        row.directDependencies.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        row.publishedEvents.some((e) => e.toLowerCase().includes(normalizedQuery)) ||
        row.subscribedEvents.some((e) => e.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredAdrs = useMemo(() => {
    if (!normalizedQuery) return ARCHITECTURE_DECISION_RECORDS;
    return ARCHITECTURE_DECISION_RECORDS.filter(
      (adr) =>
        adr.id.toLowerCase().includes(normalizedQuery) ||
        adr.title.toLowerCase().includes(normalizedQuery) ||
        adr.context.toLowerCase().includes(normalizedQuery) ||
        adr.decision.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return TECH_GLOSSARY;
    return TECH_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.domain.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeChapter =
    TECHNICAL_BIBLE_CHAPTERS.find((c) => c.number === selectedChapterNum) ??
    TECHNICAL_BIBLE_CHAPTERS[0];

  const activePart = TECH_BIBLE_PARTS.find((p) => p.id === activeChapter.partId);

  const jumpToChapter = (chapterNumber: number) => {
    const clamped = Math.max(1, Math.min(50, chapterNumber));
    setSelectedChapterNum(clamped);
    setSubView('chapters');
  };

  const handleCrossRefClick = (refText: string) => {
    const match = refText.match(/TB-(\d{2})/);
    if (match) {
      jumpToChapter(parseInt(match[1], 10));
    }
  };

  return (
    <div className="space-y-6">
      {/* Master Engineering Header & Control Strip */}
      <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{TB_DOCUMENT_CONTROL.documentId}</span>
              <span aria-hidden="true">·</span>
              <span>v{TB_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span>{TB_DOCUMENT_CONTROL.status}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA]">
              {TB_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {TB_DOCUMENT_CONTROL.targetEngine} · {TB_DOCUMENT_CONTROL.targetPlatforms.join(' / ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35] shrink-0 w-fit">
            {(
              [
                {
                  id: 'chapters',
                  label: isEs ? 'Capítulos (50)' : 'Chapters (50)',
                },
                {
                  id: 'matrix',
                  label: isEs ? 'Matriz (20 Sistemas)' : 'Matrix (20 Systems)',
                },
                {
                  id: 'adrs',
                  label: isEs ? 'ADRs y Control' : 'ADRs & Control',
                },
                {
                  id: 'glossary',
                  label: isEs ? 'Glosario Técnico' : 'Tech Glossary',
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
                ? 'Buscar capítulo, sistema, ADR, regla o término técnico...'
                : 'Search chapter, system, ADR, rule, or technical term...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#28303D] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </div>
      </section>

      {/* SUBVIEW 1: 50-CHAPTER ENGINEERING SPECIFICATION READER */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Hierarchical Index Sidebar */}
          <aside className="lg:col-span-4 border border-[#242B35] rounded-lg bg-[#11151B] max-h-[720px] overflow-y-auto divide-y divide-[#1D232C]">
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
              TECH_BIBLE_PARTS.map((part) => {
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
                  {activeChapter.code} · {activeChapter.ownerRole}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FA] text-balance">
                {activeChapter.number}. {activeChapter.title}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8B94A3]">
                <span>
                  {isEs ? 'Alineación GDB' : 'GDB Alignment'}:{' '}
                  <strong className="font-mono-tabular font-medium text-[#C7CFD9]">
                    {activeChapter.gdbRelations.join(' · ')}
                  </strong>
                </span>
                <span>
                  {isEs ? 'Dependencias' : 'Dependencies'}:{' '}
                  <strong className="font-medium text-[#C7CFD9]">
                    {activeChapter.dependencies.join(' · ')}
                  </strong>
                </span>
              </div>
            </header>

            <section className="space-y-2">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.1 {isEs ? 'Objetivo técnico' : 'Technical Objective'}
              </h4>
              <p className="text-sm text-[#D5DCE6] leading-relaxed">{activeChapter.objective}</p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.2 {isEs ? 'Arquitectura y flujo de datos' : 'Architecture & Data Flow'}
              </h4>
              <p className="text-sm text-[#C7CFD9] leading-relaxed">{activeChapter.architecture}</p>

              {activeChapter.diagramAscii && (
                <pre className="p-4 rounded-md border border-[#242B35] bg-[#0B0D10] text-xs font-mono-tabular text-amber-300/90 overflow-x-auto leading-relaxed">
                  {activeChapter.diagramAscii}
                </pre>
              )}

              <div className="p-3.5 rounded-md border border-[#242B35] bg-[#0E1116] text-xs text-[#C7CFD9] leading-relaxed">
                <span className="font-semibold text-[#E6E8EC]">
                  {isEs ? 'Flujo de datos: ' : 'Data Flow: '}
                </span>
                {activeChapter.dataFlow}
              </div>
            </section>

            <section className="space-y-2 pt-4 border-t border-[#1D232C]">
              <h4 className="text-xs font-semibold text-amber-400">
                {activeChapter.number}.3 {isEs ? 'Responsabilidades del subsistema' : 'Responsibilities'}
              </h4>
              <ul className="space-y-1.5 text-sm text-[#C7CFD9] leading-relaxed">
                {activeChapter.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#7D8694] mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.4 {isEs ? 'Reglas obligatorias' : 'Mandatory Rules'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.mandatoryRules.map((rule, idx) => (
                    <li key={idx}>· {rule}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.5 {isEs ? 'Estándares de implementación' : 'Implementation Standards'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.implementationStandards.map((std, idx) => (
                    <li key={idx}>· {std}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-emerald-400">
                  {activeChapter.number}.6 {isEs ? 'Buenas prácticas' : 'Best Practices'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.bestPractices.map((bp, idx) => (
                    <li key={idx}>· {bp}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold text-rose-400">
                  {activeChapter.number}.7 {isEs ? 'Errores comunes a evitar' : 'Common Mistakes'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {activeChapter.commonMistakes.map((cm, idx) => (
                    <li key={idx}>· {cm}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#1D232C]">
              <section className="space-y-1.5">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.8 {isEs ? 'Ventajas y limitaciones' : 'Advantages & Limitations'}
                </h4>
                <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                  <strong className="text-[#E6E8EC]">{isEs ? 'Ventajas: ' : 'Pros: '}</strong>
                  {activeChapter.advantages.join(' ')}
                </p>
                <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                  <strong className="text-[#C7CFD9]">{isEs ? 'Limitaciones: ' : 'Limits: '}</strong>
                  {activeChapter.limitations.join(' ')}
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="text-xs font-semibold text-amber-400">
                  {activeChapter.number}.9 {isEs ? 'Impacto y mantenimiento' : 'Impact & Maintenance'}
                </h4>
                <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                  <strong className="text-[#E6E8EC]">{isEs ? 'Impacto: ' : 'Impact: '}</strong>
                  {activeChapter.impactOnOtherAreas}
                </p>
                <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                  <strong className="text-[#C7CFD9]">{isEs ? 'Mantenimiento: ' : 'Maintenance: '}</strong>
                  {activeChapter.maintenanceCriteria}
                </p>
              </section>
            </div>

            <section className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-1.5">
              <h4 className="text-xs font-semibold text-emerald-400">
                {activeChapter.number}.10 {isEs ? 'Ejemplo práctico de ingeniería' : 'Practical Engineering Example'}
              </h4>
              <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                {activeChapter.practicalExample}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 rounded-md border border-[#242B35] bg-[#0E1116]">
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-rose-400">
                  {isEs ? 'Riesgos técnicos' : 'Technical Risks'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.technicalRisks}
                </p>
              </section>
              <section className="space-y-1">
                <h4 className="text-xs font-semibold text-emerald-400">
                  {isEs ? 'Estrategias de mitigación' : 'Mitigation Strategies'}
                </h4>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {activeChapter.mitigationStrategies}
                </p>
              </section>
            </div>

            <footer className="pt-4 border-t border-[#242B35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B94A3]">
                <BookMarked className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEs ? 'Referencias cruzadas:' : 'Cross-references:'}</span>
                {activeChapter.crossReferences.map((ref) => {
                  const hasCode = /TB-\d{2}/.test(ref);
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

      {/* SUBVIEW 2: 20-SYSTEM DEPENDENCY MATRIX */}
      {subView === 'matrix' && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Matriz de Dependencias entre Sistemas del Núcleo (20 ISystem)'
                : 'Core System Dependency Matrix (20 ISystem)'}
            </h3>
            <p className="text-xs sm:text-sm text-[#9AA4B2]">
              {isEs
                ? 'Grafo acíclico ordenado por fases de arranque garantizando bajo acoplamiento y comunicación orientada a eventos.'
                : 'Boot-phase ordered acyclic graph guaranteeing loose coupling and event-driven communication.'}
            </p>
          </div>

          <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Sistema' : 'System'}</th>
                  <th className="py-3 px-4 font-medium">{isEs ? 'Fase' : 'Phase'}</th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Dependencias Directas' : 'Direct Dependencies'}
                  </th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Eventos Publicados' : 'Published Events'}
                  </th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Eventos Suscritos' : 'Subscribed Events'}
                  </th>
                  <th className="py-3 px-4 font-medium">
                    {isEs ? 'Presupuesto Hilo / RAM' : 'Thread & RAM Budget'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {filteredMatrix.map((row) => (
                  <tr key={row.systemId} className="hover:bg-[#161B23]">
                    <td className="py-3 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                      {row.systemId}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-[#8B94A3] whitespace-nowrap">
                      {row.phase}
                    </td>
                    <td className="py-3 px-4 text-[#D5DCE6]">
                      {row.directDependencies.join(', ')}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-emerald-400/90">
                      {row.publishedEvents.join(' · ')}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-[#9AA4B2]">
                      {row.subscribedEvents.join(' · ')}
                    </td>
                    <td className="py-3 px-4 text-[#C7CFD9]">{row.memoryAndThreadBudget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SUBVIEW 3: ADRs & DOCUMENT CONTROL */}
      {subView === 'adrs' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Registro de Decisiones de Arquitectura (ADRs)'
                : 'Architecture Decision Records (ADRs)'}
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
                        {isEs ? 'Consecuencias: ' : 'Consequences: '}
                      </strong>
                      {adr.consequences}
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
                        TB-{String(num).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Normas de Mantenimiento y Control de Versiones' : 'Maintenance Norms & Version Control'}
            </h3>
            <ul className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2 text-xs sm:text-sm text-[#C7CFD9]">
              {TB_DOCUMENT_CONTROL.maintenanceNorms.map((norm, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-amber-400">{String(i + 1).padStart(2, '0')}</span>
                  <span>{norm}</span>
                </li>
              ))}
            </ul>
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
                  {TB_DOCUMENT_CONTROL.revisionHistory.map((rev) => (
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

      {/* SUBVIEW 4: TECHNICAL GLOSSARY */}
      {subView === 'glossary' && (
        <section className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
            {isEs ? '50. Glosario Técnico de Ingeniería' : '50. Technical Engineering Glossary'}
          </h3>
          {filteredGlossary.length === 0 ? (
            <p className="text-xs text-[#9AA4B2] p-6 border border-[#242B35] rounded-lg bg-[#11151B]">
              {isEs
                ? 'No hay términos coincidentes con tu búsqueda.'
                : 'No matching technical glossary terms found.'}
            </p>
          ) : (
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {filteredGlossary.map((entry) => (
                <div key={entry.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-3 space-y-0.5">
                    <div className="text-sm font-semibold text-[#F5F7FA]">{entry.term}</div>
                    <div className="text-xs text-[#8B94A3]">{entry.domain}</div>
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
                        TB-{String(num).padStart(2, '0')}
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
