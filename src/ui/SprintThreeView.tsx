import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  S3_ADR_RECORDS,
  S3_ALL_CHAPTERS,
  S3_ALL_CSHARP_CONTRACTS,
  S3_ASSETS_AND_TOOLS,
  S3_BACKLOG_TASKS,
  S3_CLOSURE_STATUS,
  S3_DIAGRAMS,
  S3_DOCUMENT_CONTROL,
  S3_DOD_CHECKLIST,
  S3_DOR_CHECKLIST,
  S3_FOLDER_TREE,
  S3_NAMESPACES_ASMDEF,
  S3_PARTS,
  SprintThreeDepartment,
  SprintThreePartId,
} from '../docs/sprintThree';
import {
  ALL_CHARACTER_ARCHETYPES,
  CharacterArchetypeCategory,
} from '../engine/character/CharacterComponents';
import { PlayerMovementState } from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface SprintThreeViewProps {
  snapshot: EngineSnapshot;
}

type SprintThreeSubView =
  | 'chapters'
  | 'architecture'
  | 'assets_backlogs'
  | 'live_registry'
  | 'gates';

const DEPARTMENTS: readonly ('ALL' | SprintThreeDepartment)[] = [
  'ALL',
  'Ingeniería',
  'Arte',
  'Animación',
  'Audio',
  'IA',
  'QA',
  'Producción',
];

const ARCHETYPE_LABELS: Record<CharacterArchetypeCategory, string> = {
  PLAYER: 'Jugador',
  CIVILIAN_NPC: 'NPC Civil',
  MERCHANT: 'Comerciante',
  FACTION_MEMBER: '7 Facciones',
  POLICE: 'Policía',
  MILITARY: 'Militar',
  INFECTED_ENEMY: 'Infectado',
  WILDLIFE: 'Fauna',
  SPECIAL_CHARACTER: 'Especial (VIP)',
  FUTURE_EXTENSIBLE: 'Entidad Futura (Y1–Y5)',
};

const DEBUG_LOCOMOTION_STATES: readonly PlayerMovementState[] = [
  'IDLE',
  'WALK',
  'SPRINT',
  'CROUCH_IDLE',
  'CROUCH_WALK',
  'AIRBORNE_JUMP',
  'VAULT_CLIMB',
];

export const SprintThreeView: React.FC<SprintThreeViewProps> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const isEs = settings.language === 'es';

  const [subView, setSubView] = useState<SprintThreeSubView>('chapters');
  const [partFilter, setPartFilter] = useState<'ALL' | SprintThreePartId>('ALL');
  const [deptFilter, setDeptFilter] = useState<'ALL' | SprintThreeDepartment>('ALL');
  const [archetypeFilter, setArchetypeFilter] = useState<'ALL' | CharacterArchetypeCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('s3_01');
  const [selectedEntityId, setSelectedEntityId] = useState<string>('char_local_player');

  const q = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    return S3_ALL_CHAPTERS.filter((ch) => {
      if (partFilter !== 'ALL' && ch.partId !== partFilter) return false;
      if (!q) return true;
      return (
        ch.code.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.functionalDescription.toLowerCase().includes(q) ||
        ch.architecture.toLowerCase().includes(q) ||
        ch.involvedClasses.some((c) => c.toLowerCase().includes(q)) ||
        ch.interfaces.some((i) => i.toLowerCase().includes(q)) ||
        ch.events.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [partFilter, q]);

  const filteredBacklog = useMemo(() => {
    return S3_BACKLOG_TASKS.filter((task) => {
      if (deptFilter !== 'ALL' && task.department !== deptFilter) return false;
      if (!q) return true;
      return (
        task.id.toLowerCase().includes(q) ||
        task.title.toLowerCase().includes(q) ||
        task.owner.toLowerCase().includes(q) ||
        task.department.toLowerCase().includes(q)
      );
    });
  }, [deptFilter, q]);

  const charMgr = engine.characterFrameworkManager;
  const archMetrics = charMgr.getArchitectureMetrics();
  const visibleEntities = charMgr.getEntitiesByCategory(archetypeFilter);
  const inspectedEntity =
    charMgr.getEntityById(selectedEntityId) ?? visibleEntities[0] ?? charMgr.getAllEntities()[0];

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{S3_DOCUMENT_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span>v{S3_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">
                {S3_CLOSURE_STATUS.officialState} · GATES A–E (5/5 PASS)
              </span>
              <span aria-hidden="true">·</span>
              <span>{S3_CLOSURE_STATUS.progressPercent}%</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
              {S3_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
              {S3_DOCUMENT_CONTROL.executiveSummary}
            </p>
            <div className="p-3 rounded border border-amber-600/35 bg-[#0B0D10] text-xs text-[#D5DCE6] leading-relaxed">
              <span className="font-mono-tabular font-semibold text-amber-400">
                REGLA PERMANENTE DE ESTUDIO (S3+):{' '}
              </span>
              {S3_DOCUMENT_CONTROL.newStudioReusabilityRule}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular text-xs">
            <MetricCell label={isEs ? 'Capítulos' : 'Chapters'} value="50 / 50" />
            <MetricCell label="Componentes" value="15 Modulares" />
            <MetricCell label="Backlogs" value="7 Deptos" />
            <MetricCell label="Gates S3" value="5 / 5 PASS" />
          </div>
        </div>

        {/* Sub-view Switcher & Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-3 border-t border-[#242B35]">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
            {(
              [
                { id: 'chapters', label: isEs ? '50 Capítulos (16 Campos)' : '50 Chapters (16 Fields)' },
                { id: 'architecture', label: isEs ? 'Arquitectura, .asmdef, Mermaid & C#' : 'Architecture, .asmdef, Mermaid & C#' },
                { id: 'assets_backlogs', label: isEs ? 'SOs, Prefabs, Debug, 7 Backlogs & Cierre' : 'SOs, Prefabs, Debug, 7 Backlogs & Closure' },
                { id: 'live_registry', label: isEs ? 'Inspector Vivo Character Registry' : 'Live Character Registry Inspector' },
                { id: 'gates', label: isEs ? 'Gates A–E (Certificación)' : 'Gates A–E (Certification)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`px-3.5 py-2 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  subView === tab.id
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(subView === 'chapters' || subView === 'assets_backlogs') && (
            <label className="relative flex items-center w-full xl:w-80">
              <Search className="w-3.5 h-3.5 text-[#7D8694] absolute left-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isEs
                    ? 'Buscar S3-01..50, clase, componente, depto...'
                    : 'Search S3-01..50, class, component...'
                }
                className="w-full pl-8 pr-3 py-1.5 rounded bg-[#0B0D10] border border-[#242B35] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
              />
            </label>
          )}
        </div>
      </section>

      {/* SUBVIEW 1: 50 TECHNICAL CHAPTERS */}
      {subView === 'chapters' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPartFilter('ALL')}
              className={`px-3 py-1.5 rounded border text-xs font-medium cursor-pointer ${
                partFilter === 'ALL'
                  ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                  : 'border-[#242B35] bg-[#11151B] text-[#9AA4B2] hover:text-[#E6E8EC]'
              }`}
            >
              Todas las Partes ({S3_ALL_CHAPTERS.length})
            </button>
            {S3_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setPartFilter(part.id)}
                className={`px-3 py-1.5 rounded border text-xs font-medium cursor-pointer ${
                  partFilter === part.id
                    ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'border-[#242B35] bg-[#11151B] text-[#9AA4B2] hover:text-[#E6E8EC]'
                }`}
              >
                Parte {part.numeral} · {part.chapterRange}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredChapters.map((ch) => {
              const isOpen = expandedId === ch.id;
              return (
                <article
                  key={ch.id}
                  className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : ch.id)}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#161B23] cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-amber-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#7D8694] shrink-0" />
                      )}
                      <span className="font-mono-tabular text-xs font-semibold text-amber-400 shrink-0">
                        {ch.code}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-semibold text-[#F5F7FA] truncate">
                        {ch.title}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-[11px] font-semibold text-emerald-400 whitespace-nowrap shrink-0">
                      {ch.status}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#1D232C] bg-[#0B0D10] space-y-4 text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <ChapterListField title="1. Objetivos" items={ch.objectives} />
                        <ChapterTextField title="2. Descripción Funcional" text={ch.functionalDescription} />
                        <ChapterTextField title="3. Arquitectura" text={ch.architecture} />
                        <ChapterListField title="4. Clases Implicadas" items={ch.involvedClasses} mono />
                        <ChapterListField title="5. Interfaces" items={ch.interfaces} mono />
                        <ChapterListField title="6. Eventos" items={ch.events} mono />
                        <ChapterListField title="7. Flujo Técnico" items={ch.technicalFlow} />
                        <ChapterListField title="8. Dependencias" items={ch.dependencies} />
                        <ChapterListField title="9. Riesgos" items={ch.risks} />
                        <ChapterListField title="10. Mitigaciones" items={ch.mitigations} />
                        <ChapterListField title="11. Responsables" items={ch.owners} />
                        <ChapterListField title="12. Casos de Prueba" items={ch.testCases} />
                        <ChapterListField title="13. Métricas" items={ch.metrics} mono />
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-amber-400">
                            14–16. Compatibilidad Multiplataforma
                          </div>
                          <div className="p-2.5 rounded border border-[#1D232C] bg-[#11151B] space-y-1 text-[#C7CFD9]">
                            <div>
                              <span className="font-mono-tabular text-[#8B94A3]">PC: </span>
                              {ch.pcCompatibility}
                            </div>
                            <div>
                              <span className="font-mono-tabular text-[#8B94A3]">Tablet: </span>
                              {ch.tabletCompatibility}
                            </div>
                            <div>
                              <span className="font-mono-tabular text-[#8B94A3]">Mobile 6 GB: </span>
                              {ch.mobileCompatibility}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SUBVIEW 2: ARCHITECTURE, .ASMDEF, MERMAID & C# */}
      {subView === 'architecture' && (
        <div className="space-y-6">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Estructura de Carpetas Unity 6 LTS & Paridad Motor TypeScript
            </h3>
            <pre className="p-4 rounded border border-[#1D232C] bg-[#0B0D10] text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
              {S3_FOLDER_TREE}
            </pre>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              5 Ensamblados .asmdef & Namespaces Acíclicos
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {S3_NAMESPACES_ASMDEF.map((ns) => (
                <div
                  key={ns.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular font-semibold text-amber-400">
                      {ns.assemblyName}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {ns.rootNamespace}
                    </span>
                  </div>
                  <p className="text-[#D5DCE6] leading-relaxed">{ns.purpose}</p>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    Deps: {ns.allowedDependencies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Diagramas UML & Mermaid (Composición, Ciclo de Vida, FSM)
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {S3_DIAGRAMS.map((diag) => (
                <div
                  key={diag.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-amber-400">{diag.title}</span>
                    <span className="font-mono-tabular text-[#8B94A3]">{diag.kind}</span>
                  </div>
                  <p className="text-xs text-[#9AA4B2]">{diag.caption}</p>
                  <pre className="p-3 rounded border border-[#1D232C] bg-[#11151B] text-[11px] font-mono-tabular text-[#C7CFD9] overflow-x-auto">
                    {diag.source}
                  </pre>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Contratos e Interfaces C# Unity 6 LTS ({S3_ALL_CSHARP_CONTRACTS.length})
            </h3>
            <div className="space-y-4">
              {S3_ALL_CSHARP_CONTRACTS.map((cs) => (
                <div
                  key={cs.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-amber-400">{cs.title}</span>
                    <span className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {cs.filePath}
                    </span>
                  </div>
                  <p className="text-[#9AA4B2]">{cs.summary}</p>
                  <pre className="p-3 rounded border border-[#1D232C] bg-[#11151B] text-[11px] font-mono-tabular text-[#D5DCE6] overflow-x-auto">
                    {cs.codeCSharp}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 3: ASSETS, 7 BACKLOGS, DOR/DOD, ADRS & CLOSURE */}
      {subView === 'assets_backlogs' && (
        <div className="space-y-6">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              ScriptableObjects, Prefabs Base, Escenas de Prueba y Herramientas Debug
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {S3_ASSETS_AND_TOOLS.map((asset) => (
                <div
                  key={asset.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular font-semibold text-amber-400">
                      {asset.kind}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#8B94A3] truncate">
                      {asset.folderOrShortcut}
                    </span>
                  </div>
                  <div className="font-semibold text-[#F5F7FA]">{asset.assetName}</div>
                  <p className="text-[#C7CFD9]">{asset.details}</p>
                  <p className="text-[#8B94A3]">{asset.purpose}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Backlogs de los 7 Departamentos ({filteredBacklog.length} Tareas)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDeptFilter(dept)}
                    className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer ${
                      deptFilter === dept
                        ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'border-[#242B35] bg-[#0B0D10] text-[#9AA4B2] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {dept === 'ALL' ? 'Todos (7)' : dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#1D232C] border border-[#242B35] rounded bg-[#0B0D10] text-xs">
              {filteredBacklog.map((task) => (
                <div
                  key={task.id}
                  className="p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[11px]">
                      <span className="text-amber-400 font-semibold">{task.id}</span>
                      <span className="text-[#D5DCE6] font-semibold">{task.department}</span>
                      <span className="text-[#8B94A3]">· {task.targetChapter}</span>
                      <span className="text-[#8B94A3]">· {task.estimatePoints} pts</span>
                    </div>
                    <div className="font-semibold text-[#F5F7FA]">{task.title}</div>
                    <div className="text-[#9AA4B2]">
                      {task.owner} · DoD: {task.definitionOfDone}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-[11px] font-semibold text-emerald-400 shrink-0">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChecklistBlock title="Checklist DoR (6/6)" items={S3_DOR_CHECKLIST} />
            <ChecklistBlock title="Checklist DoD (8/8)" items={S3_DOD_CHECKLIST} />
          </div>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Registro de Decisiones de Arquitectura (ADR-S3-001 a ADR-S3-008)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {S3_ADR_RECORDS.map((adr) => (
                <div
                  key={adr.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tabular">
                    <span className="text-amber-400 font-semibold">{adr.id}</span>
                    <span className="text-emerald-400 font-semibold">{adr.status}</span>
                  </div>
                  <div className="font-semibold text-[#F5F7FA]">{adr.title}</div>
                  <p className="text-[#9AA4B2]">{adr.decision}</p>
                  <p className="text-[#8B94A3]">Impacto: {adr.consequences}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-lg border border-emerald-600/40 bg-[#0E1512] space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                {S3_CLOSURE_STATUS.sprintIdentifier} · {S3_CLOSURE_STATUS.officialState} (
                {S3_CLOSURE_STATUS.progressPercent}%)
              </h3>
              <span className="font-mono-tabular font-bold text-emerald-400">
                {S3_CLOSURE_STATUS.qualityGatesStatus}
              </span>
            </div>
            <p className="text-[#D5DCE6] leading-relaxed">{S3_CLOSURE_STATUS.complianceStatement}</p>
            <p className="text-[#9AA4B2]">{S3_CLOSURE_STATUS.technicalDebtStatus}</p>
            <p className="text-emerald-300 font-medium">{S3_CLOSURE_STATUS.sprint4Readiness}</p>
          </section>
        </div>
      )}

      {/* SUBVIEW 4: LIVE CHARACTER REGISTRY & 15-COMPONENT INSPECTOR */}
      {subView === 'live_registry' && (
        <div className="space-y-5">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                  Inspector Vivo del Character Registry (#22 CharacterFrameworkManager)
                </h3>
                <p className="text-xs text-[#9AA4B2]">
                  Todas las entidades vivas e inactivas del mundo comparten exactamente los 15 componentes modulares sobre la misma base.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono-tabular text-xs">
                <MetricCell label="Registradas" value={`${archMetrics.totalRegisteredEntities}`} />
                <MetricCell label="Activas" value={`${archMetrics.activeEntitiesCount}`} />
                <MetricCell label="Streamed Out" value={`${archMetrics.streamedOutEntitiesCount}`} />
                <MetricCell label="Comp / Entidad" value={`${archMetrics.avgComponentsPerEntity}`} />
                <MetricCell
                  label="Base Única"
                  value={archMetrics.playerSharesSameBase ? 'SI (100%)' : 'ERROR'}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#242B35]">
              <button
                type="button"
                onClick={() => setArchetypeFilter('ALL')}
                className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer ${
                  archetypeFilter === 'ALL'
                    ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'border-[#242B35] bg-[#0B0D10] text-[#9AA4B2]'
                }`}
              >
                Todas ({archMetrics.totalRegisteredEntities})
              </button>
              {ALL_CHARACTER_ARCHETYPES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArchetypeFilter(cat)}
                  className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer ${
                    archetypeFilter === cat
                      ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'border-[#242B35] bg-[#0B0D10] text-[#9AA4B2] hover:text-[#E6E8EC]'
                  }`}
                >
                  {ARCHETYPE_LABELS[cat]}
                </button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Entity Selector List */}
            <div className="lg:col-span-5 rounded-lg border border-[#242B35] bg-[#11151B] divide-y divide-[#1D232C] max-h-[620px] overflow-y-auto">
              {visibleEntities.map((ent) => {
                const isSelected = inspectedEntity?.entityId === ent.entityId;
                return (
                  <button
                    key={ent.entityId}
                    type="button"
                    onClick={() => setSelectedEntityId(ent.entityId)}
                    className={`w-full px-4 py-3 text-left transition-colors cursor-pointer space-y-1 ${
                      isSelected ? 'bg-[#19202B]' : 'hover:bg-[#151A22]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="text-amber-400 font-semibold truncate">{ent.entityId}</span>
                      <span
                        className={
                          ent.lifecyclePhase === 'ACTIVE'
                            ? 'text-emerald-400 font-semibold'
                            : ent.lifecyclePhase === 'STREAMED_OUT'
                            ? 'text-[#8B94A3]'
                            : 'text-rose-400'
                        }
                      >
                        {ent.lifecyclePhase}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#F5F7FA]">
                      {ent.components.identity.displayName}
                    </div>
                    <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                      {ARCHETYPE_LABELS[ent.components.identity.category]} · Net#{ent.components.network.netId} ·{' '}
                      {ent.components.save.lastSavedSectorKey} · {ent.componentCount} comp
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 15-Component Inspector Detail */}
            {inspectedEntity && (
              <div className="lg:col-span-7 p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#242B35] pb-3">
                  <div>
                    <div className="font-mono-tabular text-amber-400 font-semibold">
                      {inspectedEntity.components.identity.entityId} · Net#
                      {inspectedEntity.components.network.netId} ·{' '}
                      {inspectedEntity.components.identity.definitionId}
                    </div>
                    <h4 className="font-display text-xl font-bold text-[#F5F7FA]">
                      {inspectedEntity.components.identity.displayName}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => charMgr.toggleEntityIkForDebug(inspectedEntity.entityId)}
                      className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC] font-medium cursor-pointer"
                    >
                      Foot IK: {inspectedEntity.components.animation.ikFootPlacementEnabled ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => charMgr.applyTestHealToEntity(inspectedEntity.entityId, 15)}
                      className="px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-[#0B0D10] font-semibold cursor-pointer"
                    >
                      Curar +15 HP
                    </button>
                  </div>
                </div>

                {/* Debug FSM Controls */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-amber-400">
                    Prueba en Vivo FSM de Locomoción (Animation & Movement Component)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {DEBUG_LOCOMOTION_STATES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => charMgr.setEntityLocomotionForDebug(inspectedEntity.entityId, st)}
                        className={`px-2.5 py-1 rounded border font-mono-tabular text-[11px] cursor-pointer ${
                          inspectedEntity.components.animation.activeLocomotionState === st
                            ? 'border-amber-500 bg-amber-600 text-[#0B0D10] font-semibold'
                            : 'border-[#242B35] bg-[#0B0D10] text-[#9AA4B2]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 15 Modular Components Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono-tabular">
                  <ComponentBox title="1. Identity & 2. Health">
                    <div>Categoría: {inspectedEntity.components.identity.category}</div>
                    <div>
                      Salud: {Math.round(inspectedEntity.components.health.current)} /{' '}
                      {inspectedEntity.components.health.max} · Dead:{' '}
                      {String(inspectedEntity.components.health.isDead)}
                    </div>
                  </ComponentBox>
                  <ComponentBox title="3. Stats & 4. Stamina">
                    <div>
                      Hambre {Math.round(inspectedEntity.components.stats.hunger)}% · Sed{' '}
                      {Math.round(inspectedEntity.components.stats.thirst)}% · Fatiga{' '}
                      {Math.round(inspectedEntity.components.stats.fatigue)}%
                    </div>
                    <div>
                      Stamina: {Math.round(inspectedEntity.components.stamina.current)} /{' '}
                      {inspectedEntity.components.stamina.max} · Peso:{' '}
                      {inspectedEntity.components.stats.carryWeightKg.toFixed(1)}/
                      {inspectedEntity.components.stats.maxCarryWeightKg} kg
                    </div>
                  </ComponentBox>
                  <ComponentBox title="5. Movement & 6. Animation">
                    <div>
                      Pos: ({Math.round(inspectedEntity.components.movement.x)},{' '}
                      {Math.round(inspectedEntity.components.movement.y)}) · Agua:{' '}
                      {String(inspectedEntity.components.movement.isSwimming)}
                    </div>
                    <div>
                      FSM: {inspectedEntity.components.animation.activeLocomotionState} · Blend:{' '}
                      {inspectedEntity.components.animation.blendTreeSpeedNormalized} · Layers:{' '}
                      {inspectedEntity.components.animation.activeLayers.length}
                    </div>
                  </ComponentBox>
                  <ComponentBox title="7. Inventory & 8. Equipment (8 Slots)">
                    <div>
                      Mochila: {inspectedEntity.components.inventory.occupiedSlots}/
                      {inspectedEntity.components.inventory.maxSlots} slots (
                      {inspectedEntity.components.inventory.lootTableId ?? 'N/A'})
                    </div>
                    <div>
                      Arma Activa: {inspectedEntity.components.equipment.activeWeaponId || 'Sin arma'} ·
                      Apariencia: {inspectedEntity.components.equipment.modularAppearanceIds.join(', ')}
                    </div>
                  </ComponentBox>
                  <ComponentBox title="9. Faction & 10. Reputation">
                    <div>
                      Facción: {inspectedEntity.components.faction.factionId} · Actitud:{' '}
                      {inspectedEntity.components.faction.aggressionStance}
                    </div>
                    <div>
                      Reputación Jugador: {inspectedEntity.components.reputation.playerStandingScore}
                    </div>
                  </ComponentBox>
                  <ComponentBox title="11–15. Interaction, Save, Net, Audio, VFX">
                    <div>
                      Trade: {String(inspectedEntity.components.interaction.canTrade)} · Diálogo:{' '}
                      {inspectedEntity.components.interaction.dialogueId ?? 'Ninguno'}
                    </div>
                    <div>
                      Sector Save: {inspectedEntity.components.save.lastSavedSectorKey} · Aut:{' '}
                      {inspectedEntity.components.network.ownerAuthority} · Footstep:{' '}
                      {inspectedEntity.components.audio.footstepSurfaceTag} · VFX:{' '}
                      {inspectedEntity.components.vfx.surfaceImpactPreset}
                    </div>
                  </ComponentBox>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBVIEW 5: GATES A-E CERTIFICATION */}
      {subView === 'gates' && (
        <SprintQualityGatesPanel snapshot={snapshot} mode="sprint" sprintId="SPRINT_3" />
      )}
    </div>
  );
};

const MetricCell: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10]">
    <div className="text-[11px] text-[#7D8694]">{label}</div>
    <div className="text-xs font-semibold text-[#F5F7FA]">{value}</div>
  </div>
);

const ChapterListField: React.FC<{ title: string; items: readonly string[]; mono?: boolean }> = ({
  title,
  items,
  mono = false,
}) => (
  <div className="space-y-1">
    <div className="text-[11px] font-semibold text-amber-400">{title}</div>
    <ul className={`space-y-1 text-[#D5DCE6] ${mono ? 'font-mono-tabular' : ''}`}>
      {items.map((item) => (
        <li key={item} className="leading-relaxed">
          • {item}
        </li>
      ))}
    </ul>
  </div>
);

const ChapterTextField: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="space-y-1">
    <div className="text-[11px] font-semibold text-amber-400">{title}</div>
    <p className="text-[#D5DCE6] leading-relaxed">{text}</p>
  </div>
);

const ChecklistBlock: React.FC<{
  title: string;
  items: ReadonlyArray<{
    readonly id: string;
    readonly code: string;
    readonly criterion: string;
    readonly verificationMethod: string;
    readonly targetOwner: string;
  }>;
}> = ({ title, items }) => (
  <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3 text-xs">
    <h3 className="font-display text-base font-bold text-[#F5F7FA]">{title}</h3>
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1">
          <div className="flex items-center justify-between gap-2 font-mono-tabular">
            <span className="text-amber-400 font-semibold">{item.code}</span>
            <span className="text-emerald-400 font-semibold">{item.targetOwner}</span>
          </div>
          <div className="text-[#F5F7FA] font-medium">{item.criterion}</div>
          <div className="text-[#8B94A3]">Verificación: {item.verificationMethod}</div>
        </div>
      ))}
    </div>
  </section>
);

const ComponentBox: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1 text-[#C7CFD9]">
    <div className="text-[11px] font-sans font-semibold text-amber-400">{title}</div>
    {children}
  </div>
);
