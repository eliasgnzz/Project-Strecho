import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  S4_ADR_RECORDS,
  S4_ALL_CHAPTERS,
  S4_ALL_CSHARP_CONTRACTS,
  S4_ASSETS_AND_TOOLS,
  S4_BACKLOG_TASKS,
  S4_CLOSURE_STATUS,
  S4_DIAGRAMS,
  S4_DOCUMENT_CONTROL,
  S4_DOD_CHECKLIST,
  S4_DOR_CHECKLIST,
  S4_FOLDER_TREE,
  S4_NAMESPACES_ASMDEF,
  S4_PARTS,
  SprintFourDepartment,
  SprintFourPartId,
} from '../docs/sprintFour';
import {
  SURVIVAL_ALTERED_CONDITIONS_CATALOG,
  SURVIVAL_BALANCE_PRESETS,
  SURVIVAL_CONSUMABLES_CATALOG,
  SurvivalBalancePresetId,
} from '../engine/survival/SurvivalBalanceConfig';
import { SurvivalTier } from '../engine/survival/SurvivalComponents';
import { EngineSnapshot } from '../engine/useEngine';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface SprintFourViewProps {
  snapshot: EngineSnapshot;
}

type SprintFourSubView =
  | 'chapters'
  | 'architecture'
  | 'assets_backlogs'
  | 'live_survival'
  | 'gates';

const DEPARTMENTS: readonly ('ALL' | SprintFourDepartment)[] = [
  'ALL',
  'Ingeniería',
  'Diseño',
  'Arte',
  'Audio',
  'QA',
  'Producción',
];

const TIER_TEXT_CLASS: Record<SurvivalTier, string> = {
  OPTIMAL: 'text-emerald-400',
  STRESSED: 'text-amber-400',
  IMPAIRED: 'text-orange-400',
  CRITICAL: 'text-rose-400',
};

const TIER_BORDER_CLASS: Record<SurvivalTier, string> = {
  OPTIMAL: 'border-emerald-600/40 bg-[#0E1512]',
  STRESSED: 'border-amber-600/40 bg-[#17130C]',
  IMPAIRED: 'border-orange-600/40 bg-[#18110B]',
  CRITICAL: 'border-rose-600/40 bg-[#190E11]',
};

const DEBUG_TRIGGER_LIST: ReadonlyArray<{
  readonly id: 'BLEEDING' | 'FRACTURE' | 'INTOXICATION' | 'HYPOTHERMIA' | 'INFECTION' | 'ILLNESS';
  readonly labelEs: string;
  readonly labelEn: string;
}> = [
  { id: 'BLEEDING', labelEs: '+ Laceración / Sangrado', labelEn: '+ Bleeding' },
  { id: 'FRACTURE', labelEs: '+ Fractura Pierna', labelEn: '+ Leg Fracture' },
  { id: 'INTOXICATION', labelEs: '+ Intoxicación', labelEn: '+ Intoxication' },
  { id: 'HYPOTHERMIA', labelEs: '+ Hipotermia (34.6°C)', labelEn: '+ Hypothermia' },
  { id: 'INFECTION', labelEs: '+ Carga Infecciosa', labelEn: '+ Infection' },
  { id: 'ILLNESS', labelEs: '+ Enfermedad', labelEn: '+ Illness' },
];

export const SprintFourView: React.FC<SprintFourViewProps> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const isEs = settings.language === 'es';
  const lang = settings.language;

  const [subView, setSubView] = useState<SprintFourSubView>('chapters');
  const [partFilter, setPartFilter] = useState<'ALL' | SprintFourPartId>('ALL');
  const [deptFilter, setDeptFilter] = useState<'ALL' | SprintFourDepartment>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('s4_01_philosophy_scope');
  const [selectedEntityId, setSelectedEntityId] = useState<string>('char_local_player');
  const [actionNotice, setActionNotice] = useState<string>('');
  const [liveNonce, setLiveNonce] = useState(0);

  const q = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    return S4_ALL_CHAPTERS.filter((ch) => {
      if (partFilter !== 'ALL' && ch.partId !== partFilter) return false;
      if (!q) return true;
      return (
        ch.code.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.functionalDescription.toLowerCase().includes(q) ||
        ch.architecture.toLowerCase().includes(q) ||
        ch.involvedComponents.some((c) => c.toLowerCase().includes(q)) ||
        ch.interfaces.some((i) => i.toLowerCase().includes(q)) ||
        ch.events.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [partFilter, q]);

  const filteredBacklog = useMemo(() => {
    return S4_BACKLOG_TASKS.filter((task) => {
      if (deptFilter !== 'ALL' && task.department !== deptFilter) return false;
      if (!q) return true;
      return (
        task.id.toLowerCase().includes(q) ||
        task.title.toLowerCase().includes(q) ||
        task.owner.toLowerCase().includes(q) ||
        task.department.toLowerCase().includes(q) ||
        task.epic.toLowerCase().includes(q)
      );
    });
  }, [deptFilter, q]);

  void liveNonce;
  const survMgr = engine.survivalManager;
  const charMgr = engine.characterFrameworkManager;
  const archMetrics = survMgr.getArchitectureMetrics();
  const allSurvivalStates = survMgr.getAllSurvivalStates();
  const inspectedSurvival =
    survMgr.getEntitySurvivalState(selectedEntityId) ??
    survMgr.getPlayerSurvivalState() ??
    allSurvivalStates[0];
  const inspectedCharEntity = inspectedSurvival
    ? charMgr.getEntityById(inspectedSurvival.entityId)
    : undefined;
  const activePresetId = survMgr.getActivePresetId();
  const balanceConfig = survMgr.getBalanceConfig();
  const repSnapshot = survMgr.captureReplicationSnapshot();

  const refreshLive = (notice: string) => {
    setActionNotice(notice);
    setLiveNonce((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{S4_DOCUMENT_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span>v{S4_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">
                {S4_CLOSURE_STATUS.officialState} · GATES A–E (5/5 PASS)
              </span>
              <span aria-hidden="true">·</span>
              <span>{S4_CLOSURE_STATUS.progressPercent}%</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
              {S4_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
              {S4_DOCUMENT_CONTROL.executiveSummary}
            </p>
            <div className="p-3 rounded border border-amber-600/35 bg-[#0B0D10] text-xs text-[#D5DCE6] leading-relaxed">
              <span className="font-mono-tabular font-semibold text-amber-400">
                REGLA PERMANENTE DE REUTILIZACIÓN:{' '}
              </span>
              {S4_DOCUMENT_CONTROL.permanentReusabilityRule}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular text-xs">
            <MetricCell label={isEs ? 'Capítulos' : 'Chapters'} value="50 / 50" />
            <MetricCell label={isEs ? 'Estados Alt.' : 'Conditions'} value="8 (1 Byte)" />
            <MetricCell label="Backlogs" value="6 Deptos" />
            <MetricCell label="Gates S4" value="5 / 5 PASS" />
          </div>
        </div>

        {/* Sub-view Switcher & Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-3 border-t border-[#242B35]">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
            {(
              [
                { id: 'chapters', label: isEs ? 'Capítulos (50)' : 'Chapters (50)' },
                { id: 'architecture', label: isEs ? 'Arquitectura / .asmdef / C#' : 'Architecture / .asmdef / C#' },
                { id: 'assets_backlogs', label: isEs ? 'Assets / Backlogs (6) / DoR-DoD / ADR / Cierre' : 'Assets / Backlogs (6) / DoR-DoD / ADR / Closure' },
                { id: 'live_survival', label: isEs ? 'Live Survival Inspector & Balance Studio' : 'Live Survival Inspector & Balance Studio' },
                { id: 'gates', label: isEs ? 'Gates A–E' : 'Gates A–E' },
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
                    ? 'Buscar S4-01..50, subsistema, depto...'
                    : 'Search S4-01..50, subsystem, dept...'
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
              Todas las Partes ({S4_ALL_CHAPTERS.length})
            </button>
            {S4_PARTS.map((part) => (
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
                {part.numeral} · {part.chapterRange}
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
                        <ChapterListField title="4. Clases / Componentes Implicados" items={ch.involvedComponents} mono />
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
              Estructura de Carpetas Unity 6 LTS & Paridad Motor TypeScript (#23 SurvivalManager)
            </h3>
            <pre className="p-4 rounded border border-[#1D232C] bg-[#0B0D10] text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
              {S4_FOLDER_TREE}
            </pre>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              5 Ensamblados .asmdef & Namespaces Acíclicos (Estrecho.Survival.*)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {S4_NAMESPACES_ASMDEF.map((ns) => (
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
              Diagramas UML & Mermaid (Arquitectura, Termorregulación, Curva de Trauma)
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {S4_DIAGRAMS.map((diag) => (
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
              Contratos e Interfaces C# Unity 6 LTS ({S4_ALL_CSHARP_CONTRACTS.length})
            </h3>
            <div className="space-y-4">
              {S4_ALL_CSHARP_CONTRACTS.map((cs) => (
                <div
                  key={cs.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-amber-400">{cs.title}</span>
                    <span className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {cs.filePath} · {cs.category}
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

      {/* SUBVIEW 3: ASSETS, 6 BACKLOGS, DOR/DOD, ADRS & CLOSURE */}
      {subView === 'assets_backlogs' && (
        <div className="space-y-6">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              ScriptableObjects, Escena S4_SurvivalGym, Prefabs y Herramientas Debug ({S4_ASSETS_AND_TOOLS.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {S4_ASSETS_AND_TOOLS.map((asset) => (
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
                Backlogs de los 6 Departamentos ({filteredBacklog.length} Tareas)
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
                    {dept === 'ALL' ? 'Todos (6)' : dept}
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
                      <span className="text-[#8B94A3]">· {task.epic}</span>
                      <span className="text-[#8B94A3]">· {task.targetChapter}</span>
                      <span className="text-[#8B94A3]">· {task.estimatePoints} pts</span>
                    </div>
                    <div className="font-semibold text-[#F5F7FA]">{task.title}</div>
                    <div className="text-[#9AA4B2]">
                      {task.owner} · {task.platformScope} · DoD: {task.definitionOfDone}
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
            <ChecklistBlock title="Checklist DoR (6/6)" items={S4_DOR_CHECKLIST} />
            <ChecklistBlock title="Checklist DoD (8/8)" items={S4_DOD_CHECKLIST} />
          </div>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Registro de Decisiones de Arquitectura (ADR-S4-001 a ADR-S4-008)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {S4_ADR_RECORDS.map((adr) => (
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
                {S4_CLOSURE_STATUS.sprintIdentifier} · {S4_CLOSURE_STATUS.officialState} (
                {S4_CLOSURE_STATUS.progressPercent}%)
              </h3>
              <span className="font-mono-tabular font-bold text-emerald-400">
                {S4_CLOSURE_STATUS.qualityGatesStatus}
              </span>
            </div>
            <p className="text-[#D5DCE6] leading-relaxed">{S4_CLOSURE_STATUS.complianceStatement}</p>
            <p className="text-[#9AA4B2]">{S4_CLOSURE_STATUS.technicalDebtStatus}</p>
            <p className="text-emerald-300 font-medium">{S4_CLOSURE_STATUS.sprint5Readiness}</p>
          </section>
        </div>
      )}

      {/* SUBVIEW 4: LIVE SURVIVAL INSPECTOR & BALANCE STUDIO */}
      {subView === 'live_survival' && inspectedSurvival && (
        <div className="space-y-5">
          {/* Architecture Summary Strip */}
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                  Live Survival Inspector & Balance Studio (#23 SurvivalManager)
                </h3>
                <p className="text-xs text-[#9AA4B2]">
                  Inspección y calibración en caliente sobre el mismo SurvivalComponent compartido entre Jugador, NPCs y Fauna.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono-tabular text-xs">
                <MetricCell label="Entidades" value={`${archMetrics.trackedEntitiesCount}`} />
                <MetricCell label="Tier Jugador" value={archMetrics.playerTier} />
                <MetricCell label="Temp. Jugador" value={`${archMetrics.playerBodyTempC.toFixed(1)} °C`} />
                <MetricCell label="Snapshot Net" value={`${archMetrics.replicationSnapshotBytes} B`} />
                <MetricCell
                  label="Base Común"
                  value={archMetrics.reusableAcrossArchetypes ? 'PLAYER+WILDLIFE' : 'ERROR'}
                />
              </div>
            </div>

            {actionNotice && (
              <div className="px-3.5 py-2 rounded border border-amber-600/40 bg-[#0B0D10] text-xs font-mono-tabular text-amber-300">
                {actionNotice}
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Column: Entity Selector & Balance Studio */}
            <div className="lg:col-span-5 space-y-4">
              {/* Tracked Entities (Player, NPCs, Wildlife) */}
              <section className="rounded-lg border border-[#242B35] bg-[#11151B] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#242B35] flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold text-[#F5F7FA]">
                    Entidades con SurvivalComponent ({allSurvivalStates.length})
                  </h4>
                  <span className="font-mono-tabular text-[11px] text-[#8B94A3]">
                    Mask: 0x{repSnapshot.conditionMask.toString(16).padStart(2, '0').toUpperCase()}
                  </span>
                </div>
                <div className="divide-y divide-[#1D232C] max-h-64 overflow-y-auto">
                  {allSurvivalStates.map((st) => {
                    const charEnt = charMgr.getEntityById(st.entityId);
                    const isSelected = st.entityId === inspectedSurvival.entityId;
                    return (
                      <button
                        key={st.entityId}
                        type="button"
                        onClick={() => setSelectedEntityId(st.entityId)}
                        className={`w-full px-4 py-2.5 text-left transition-colors cursor-pointer space-y-0.5 ${
                          isSelected ? 'bg-[#19202B]' : 'hover:bg-[#151A22]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                          <span className="text-amber-400 font-semibold truncate">
                            {charEnt?.components.identity.displayName ?? st.entityId}
                          </span>
                          <span className={`font-semibold ${TIER_TEXT_CLASS[st.progressivePenalties.tier]}`}>
                            {st.progressivePenalties.tier}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                          {st.category} · HP {Math.round(st.health)}/{st.maxHealth} · H{' '}
                          {Math.round(st.hunger)}% · S {Math.round(st.thirst)}% ·{' '}
                          {st.bodyTempC.toFixed(1)} °C
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Balance Studio (Presets + Live Numeric Sliders) */}
              <section className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4 text-xs">
                <div className="space-y-1">
                  <h4 className="font-display text-sm font-bold text-[#F5F7FA]">
                    Balance Studio (SurvivalBalanceConfig en Vivo)
                  </h4>
                  <p className="text-[11px] text-[#9AA4B2]">
                    Ajuste sin recompilación: los cambios modifican inmediatamente las curvas de penalización y consumo.
                  </p>
                </div>

                {/* Preset Switcher */}
                <div className="grid grid-cols-1 gap-1.5">
                  {(Object.keys(SURVIVAL_BALANCE_PRESETS) as SurvivalBalancePresetId[]).map((presetKey) => {
                    const preset = SURVIVAL_BALANCE_PRESETS[presetKey];
                    const active = activePresetId === presetKey;
                    return (
                      <button
                        key={presetKey}
                        type="button"
                        onClick={() => {
                          survMgr.applyBalancePreset(presetKey);
                          refreshLive(`Preset aplicado: ${preset.presetName}`);
                        }}
                        className={`px-3 py-2 rounded border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'border-amber-500 bg-amber-600/15 text-[#F5F7FA]'
                            : 'border-[#242B35] bg-[#0B0D10] text-[#9AA4B2] hover:text-[#E6E8EC]'
                        }`}
                      >
                        <span className="font-medium">{preset.presetName}</span>
                        <span className="font-mono-tabular text-[11px] text-amber-400">
                          {active ? 'ACTIVO' : presetKey}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Numeric Sliders */}
                <div className="space-y-3 pt-2 border-t border-[#242B35] font-mono-tabular">
                  <BalanceSlider
                    label="Decay Hambre (/s)"
                    value={balanceConfig.hungerDecayPerSec}
                    min={0.05}
                    max={0.8}
                    step={0.02}
                    unit="/s"
                    onChange={(v) => {
                      survMgr.updateBalanceConfig({ hungerDecayPerSec: v });
                      refreshLive(`hungerDecayPerSec = ${v.toFixed(2)}/s`);
                    }}
                  />
                  <BalanceSlider
                    label="Decay Sed (/s)"
                    value={balanceConfig.thirstDecayPerSec}
                    min={0.05}
                    max={0.9}
                    step={0.02}
                    unit="/s"
                    onChange={(v) => {
                      survMgr.updateBalanceConfig({ thirstDecayPerSec: v });
                      refreshLive(`thirstDecayPerSec = ${v.toFixed(2)}/s`);
                    }}
                  />
                  <BalanceSlider
                    label="Capacidad Carga Base"
                    value={balanceConfig.baseCarryCapacityKg}
                    min={20}
                    max={80}
                    step={1}
                    unit="kg"
                    onChange={(v) => {
                      survMgr.updateBalanceConfig({ baseCarryCapacityKg: v });
                      refreshLive(`baseCarryCapacityKg = ${v} kg`);
                    }}
                  />
                  <BalanceSlider
                    label="Fatiga Sprint (/s)"
                    value={balanceConfig.fatigueGainSprintPerSec}
                    min={0.1}
                    max={1.2}
                    step={0.02}
                    unit="/s"
                    onChange={(v) => {
                      survMgr.updateBalanceConfig({ fatigueGainSprintPerSec: v });
                      refreshLive(`fatigueGainSprintPerSec = ${v.toFixed(2)}/s`);
                    }}
                  />
                </div>
              </section>
            </div>

            {/* Right Column: Live Physiological Inspector & Gym Actions */}
            <div className="lg:col-span-7 space-y-4">
              <section
                className={`p-5 rounded-lg border space-y-4 text-xs ${
                  TIER_BORDER_CLASS[inspectedSurvival.progressivePenalties.tier]
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242B35] pb-3">
                  <div>
                    <div className="font-mono-tabular text-amber-400 font-semibold">
                      {inspectedSurvival.entityId} · {inspectedSurvival.category} · Metabolismo:{' '}
                      {inspectedSurvival.supportsMetabolism ? 'ACTIVO' : 'INMUNE'}
                    </div>
                    <h4 className="font-display text-xl font-bold text-[#F5F7FA]">
                      {inspectedCharEntity?.components.identity.displayName ?? inspectedSurvival.entityId}
                    </h4>
                  </div>
                  <div className="text-right font-mono-tabular">
                    <div className={`text-sm font-bold ${TIER_TEXT_CLASS[inspectedSurvival.progressivePenalties.tier]}`}>
                      TIER: {inspectedSurvival.progressivePenalties.tier}
                    </div>
                    <div className="text-[11px] text-[#9AA4B2]">
                      Vel ×{inspectedSurvival.progressivePenalties.moveSpeedMultiplier} · RegenStamina ×
                      {inspectedSurvival.progressivePenalties.staminaRegenMultiplier}
                    </div>
                  </div>
                </div>

                {/* Core Gauges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono-tabular">
                  <VitalGauge
                    label="Salud"
                    value={inspectedSurvival.health}
                    max={inspectedSurvival.maxHealth}
                    unit="HP"
                    tone={inspectedSurvival.health < 35 ? 'danger' : inspectedSurvival.health < 65 ? 'warn' : 'ok'}
                  />
                  <VitalGauge
                    label="Hambre"
                    value={inspectedSurvival.hunger}
                    max={100}
                    unit="%"
                    tone={inspectedSurvival.hunger < 25 ? 'danger' : inspectedSurvival.hunger < 55 ? 'warn' : 'ok'}
                  />
                  <VitalGauge
                    label="Sed"
                    value={inspectedSurvival.thirst}
                    max={100}
                    unit="%"
                    tone={inspectedSurvival.thirst < 25 ? 'danger' : inspectedSurvival.thirst < 55 ? 'warn' : 'ok'}
                  />
                  <VitalGauge
                    label="Energía"
                    value={inspectedSurvival.energy}
                    max={100}
                    unit="%"
                    tone={inspectedSurvival.energy < 25 ? 'danger' : inspectedSurvival.energy < 50 ? 'warn' : 'ok'}
                  />
                  <VitalGauge
                    label="Fatiga (Inversa)"
                    value={inspectedSurvival.fatigue}
                    max={100}
                    unit="%"
                    tone={inspectedSurvival.fatigue > 70 ? 'danger' : inspectedSurvival.fatigue > 45 ? 'warn' : 'ok'}
                  />
                  <VitalGauge
                    label="Carga Mochila"
                    value={inspectedSurvival.carryWeightKg}
                    max={inspectedSurvival.progressivePenalties.effectiveMaxCarryKg}
                    unit="kg"
                    tone={
                      inspectedSurvival.progressivePenalties.carryCapacityRatio > 1.0
                        ? 'danger'
                        : inspectedSurvival.progressivePenalties.carryCapacityRatio > 0.85
                        ? 'warn'
                        : 'ok'
                    }
                  />
                </div>

                {/* Medical, Pathologies & Thermal Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono-tabular">
                  <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                    <div className="text-[11px] font-sans font-semibold text-amber-400">
                      Trauma, Dolor y Patologías
                    </div>
                    <div className="text-[#D5DCE6]">
                      Sangrado: {inspectedSurvival.bleedRatePerSec.toFixed(2)}/s · Dolor:{' '}
                      {inspectedSurvival.painLevel.toFixed(1)}%
                    </div>
                    <div className="text-[#D5DCE6]">
                      Infección: {inspectedSurvival.infectionLevel.toFixed(1)}% · Enfermedad:{' '}
                      {inspectedSurvival.illnessLevel.toFixed(1)}%
                    </div>
                    <div className="text-[#D5DCE6]">
                      Intoxicación: {inspectedSurvival.intoxicationLevel.toFixed(1)}% · Apuntado:{' '}
                      -{(inspectedSurvival.progressivePenalties.aimStabilityPenalty01 * 100).toFixed(0)}%
                    </div>
                  </div>

                  <div className="p-3.5 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                    <div className="text-[11px] font-sans font-semibold text-amber-400">
                      Termorregulación y Refugio ({inspectedSurvival.shelterContext.shelterKind})
                    </div>
                    <div className="text-[#D5DCE6]">
                      Corporal: {inspectedSurvival.bodyTempC.toFixed(2)} °C · Ambiente:{' '}
                      {inspectedSurvival.shelterContext.ambientTempC.toFixed(1)} °C · Térmica:{' '}
                      {inspectedSurvival.shelterContext.effectiveFeelsLikeC.toFixed(1)} °C
                    </div>
                    <div className="text-[#D5DCE6]">
                      En Refugio: {inspectedSurvival.shelterContext.inShelter ? 'SÍ' : 'NO'} · Abrigo: +
                      {inspectedSurvival.shelterContext.protectionBonusC.toFixed(1)} °C · Humedad:{' '}
                      {(inspectedSurvival.shelterContext.wetFactor01 * 100).toFixed(0)}%
                    </div>
                    <div className="text-[#9AA4B2]">
                      Descanso: {inspectedSurvival.isResting ? 'ACTIVO' : 'INACTIVO'} · Preparación Sueño:{' '}
                      {(inspectedSurvival.restReadiness01 * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                {/* Active Altered Conditions (Color + Text always paired) */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-amber-400">
                    Estados Alterados Activos ({inspectedSurvival.activeConditions.length}/8)
                  </div>
                  {inspectedSurvival.activeConditions.length === 0 ? (
                    <div className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10] text-[#9AA4B2]">
                      Homeostasis estable: ninguna condición alterada activa.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {inspectedSurvival.activeConditions.map((condId) => {
                        const desc = SURVIVAL_ALTERED_CONDITIONS_CATALOG.find((c) => c.id === condId);
                        return (
                          <div
                            key={condId}
                            className="p-2.5 rounded border border-[#2C3542] bg-[#0B0D10] space-y-0.5"
                          >
                            <div
                              className="font-mono-tabular font-semibold"
                              style={{ color: desc?.severityColor ?? '#F59E0B' }}
                            >
                              {condId} · {desc?.label[lang] ?? condId}
                            </div>
                            <div className="text-[11px] text-[#C7CFD9]">
                              {desc?.symptomSummary[lang]}
                            </div>
                            <div className="text-[11px] text-emerald-300">
                              Tratamiento: {desc?.primaryTreatment[lang]}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Active Injuries & Digestion Queue */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                    <div className="text-[11px] font-semibold text-amber-400">
                      Lesiones Activas ({inspectedSurvival.activeInjuries.length})
                    </div>
                    {inspectedSurvival.activeInjuries.length === 0 ? (
                      <div className="text-[#8B94A3]">Sin lesiones registradas.</div>
                    ) : (
                      <div className="space-y-1 font-mono-tabular text-[11px]">
                        {inspectedSurvival.activeInjuries.map((inj) => (
                          <div key={inj.id} className="text-[#D5DCE6]">
                            • {inj.kind} ({inj.bodyZone}/{inj.severity}) ·{' '}
                            {inj.treated ? 'TRATADA' : `Sangrado ${inj.bleedingPerSec}/s`}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                    <div className="text-[11px] font-semibold text-amber-400">
                      Cola de Digestión Activa ({inspectedSurvival.digestionQueue.length})
                    </div>
                    {inspectedSurvival.digestionQueue.length === 0 ? (
                      <div className="text-[#8B94A3]">Sin nutrientes en digestión.</div>
                    ) : (
                      <div className="space-y-1 font-mono-tabular text-[11px]">
                        {inspectedSurvival.digestionQueue.map((slot, idx) => (
                          <div key={`${slot.consumableId}_${idx}`} className="text-[#D5DCE6]">
                            • {slot.consumableId} · Restan {slot.remainingSeconds.toFixed(1)}s /{' '}
                            {slot.totalSeconds}s
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Interactive Gym Controls: Consumables, Condition Triggers & Rest */}
              <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4 text-xs">
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-amber-400">
                    Consumo de Raciones, Agua y Medicina (S4_SurvivalGym)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SURVIVAL_CONSUMABLES_CATALOG.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          survMgr.consumeSurvivalItem(
                            item.linkedItemId,
                            inspectedSurvival.entityId,
                            true
                          );
                          refreshLive(`Aplicado consumible: ${item.name[lang]}`);
                        }}
                        className="px-3 py-1.5 rounded border border-[#28303D] bg-[#0B0D10] hover:bg-[#1A212C] hover:border-amber-500/60 text-[#E6E8EC] font-medium cursor-pointer"
                      >
                        {item.name[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#242B35]">
                  <div className="text-[11px] font-semibold text-amber-400">
                    Disparadores QA de Condiciones y Recuperación
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DEBUG_TRIGGER_LIST.map((trig) => (
                      <button
                        key={trig.id}
                        type="button"
                        onClick={() => {
                          survMgr.triggerDebugCondition(trig.id, inspectedSurvival.entityId);
                          refreshLive(`Condición inducida: ${isEs ? trig.labelEs : trig.labelEn}`);
                        }}
                        className="px-2.5 py-1.5 rounded border border-rose-600/40 bg-[#190E11] hover:bg-[#261419] text-rose-200 font-medium cursor-pointer"
                      >
                        {isEs ? trig.labelEs : trig.labelEn}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        survMgr.clearAllConditionsForDebug(inspectedSurvival.entityId);
                        refreshLive('Condiciones y vitales restablecidos en modo limpio.');
                      }}
                      className="px-3 py-1.5 rounded border border-emerald-600/40 bg-[#0E1512] hover:bg-[#13211B] text-emerald-300 font-semibold cursor-pointer"
                    >
                      Limpiar Condiciones
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#242B35]">
                  <button
                    type="button"
                    onClick={() => {
                      const resting = survMgr.toggleShelterRest(inspectedSurvival.entityId);
                      refreshLive(resting ? 'Descanso en refugio activado.' : 'Descanso desactivado.');
                    }}
                    className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC] font-medium cursor-pointer"
                  >
                    Alternar Descanso ({inspectedSurvival.isResting ? 'ON' : 'OFF'})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const res = survMgr.executeSleepRecoveryPrep(inspectedSurvival.entityId);
                      refreshLive(
                        res.success
                          ? `Sueño ejecutado (+${res.hoursRested}h · fatiga -${res.fatigueRecovered}%).`
                          : 'Sueño bloqueado: requiere estar en refugio y sin hemorragia activa.'
                      );
                    }}
                    className="px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-[#0B0D10] font-semibold cursor-pointer"
                  >
                    Preparar Sueño (+4.5h)
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* SUBVIEW 5: GATES A-E CERTIFICATION */}
      {subView === 'gates' && (
        <SprintQualityGatesPanel snapshot={snapshot} mode="sprint" sprintId="SPRINT_4" />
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

const BalanceSlider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}> = ({ label, value, min, max, step, unit, onChange }) => (
  <label className="block space-y-1">
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-[#C7CFD9]">{label}</span>
      <span className="text-amber-400 font-semibold">
        {value.toFixed(step < 1 ? 2 : 0)} {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-amber-500 cursor-pointer"
    />
  </label>
);

const VitalGauge: React.FC<{
  label: string;
  value: number;
  max: number;
  unit: string;
  tone: 'ok' | 'warn' | 'danger';
}> = ({ label, value, max, unit, tone }) => {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const barClass =
    tone === 'danger' ? 'bg-rose-500' : tone === 'warn' ? 'bg-amber-500' : 'bg-emerald-500';
  return (
    <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#9AA4B2]">{label}</span>
        <span className="text-[#F5F7FA] font-semibold">
          {value.toFixed(1)}/{max} {unit}
        </span>
      </div>
      <div className="h-1.5 w-full rounded bg-[#1D232C] overflow-hidden">
        <div className={`h-full ${barClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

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
