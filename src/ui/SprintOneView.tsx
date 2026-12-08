import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  S1_ADR_RECORDS,
  S1_ALL_SECTIONS,
  S1_BACKLOG_TASKS,
  S1_CLOSURE_STATUS,
  S1_CSHARP_CONTRACTS,
  S1_DIAGRAMS,
  S1_DOCUMENT_CONTROL,
  S1_DOD_CHECKLIST,
  S1_DOR_CHECKLIST,
  S1_FOLDER_TREE,
  S1_NAMESPACES_ASMDEF,
  S1_PARTS,
  S1_PREFABS,
  S1_SCENES,
  S1_SCRIPTABLE_OBJECTS,
  SprintOneDepartment,
  SprintOnePartId,
} from '../docs/sprintOne';
import { computeKernelStreamPlan } from '../engine/kernel/SceneStreamContract';
import { EngineSnapshot } from '../engine/useEngine';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface SprintOneViewProps {
  snapshot: EngineSnapshot;
}

type SprintOneSubView =
  | 'sections'
  | 'architecture'
  | 'assets_adrs'
  | 'backlogs_closure'
  | 'live_telemetry';

const DEPARTMENTS: readonly ('ALL' | SprintOneDepartment)[] = [
  'ALL',
  'Técnico',
  'QA',
  'Arte',
  'UX',
  'Audio',
  'Producción',
];

export const SprintOneView: React.FC<SprintOneViewProps> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const isEs = settings.language === 'es';

  const [subView, setSubView] = useState<SprintOneSubView>('sections');
  const [partFilter, setPartFilter] = useState<'ALL' | SprintOnePartId>('ALL');
  const [deptFilter, setDeptFilter] = useState<'ALL' | SprintOneDepartment>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('s1_01');

  const q = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    return S1_ALL_SECTIONS.filter((sec) => {
      if (partFilter !== 'ALL' && sec.partId !== partFilter) return false;
      if (!q) return true;
      return (
        sec.code.toLowerCase().includes(q) ||
        sec.title.toLowerCase().includes(q) ||
        sec.functionalDescription.toLowerCase().includes(q) ||
        sec.architecture.toLowerCase().includes(q) ||
        sec.involvedClasses.some((c) => c.toLowerCase().includes(q)) ||
        sec.interfaces.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [partFilter, q]);

  const filteredBacklog = useMemo(() => {
    return S1_BACKLOG_TASKS.filter((task) => {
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

  const player = engine.playerManager.getState();
  const invCount = engine.inventoryManager.getSlots().length;
  const invWeight = engine.inventoryManager.getTotalWeightKg();
  const streamPlan = computeKernelStreamPlan(player.x, player.y, 'PC_DESKTOP');

  return (
    <div className="space-y-6">
      {/* Executive Header Card */}
      <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{S1_DOCUMENT_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span>v{S1_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">
                {S1_CLOSURE_STATUS.officialState} · GATES A–D PASS
              </span>
              <span aria-hidden="true">·</span>
              <span>{S1_CLOSURE_STATUS.progressPercent}%</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
              {S1_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-4xl leading-relaxed">
              {S1_DOCUMENT_CONTROL.executiveSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0 font-mono-tabular text-xs">
            <StatChip label={isEs ? 'Apartados' : 'Sections'} value="50 / 50" />
            <StatChip label=".asmdef" value="5 Leaf" />
            <StatChip label="Backlogs" value="6 Deptos" />
            <StatChip label="ADR-S1" value="8" />
          </div>
        </div>

        {/* Sub-view Switcher & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#242B35]">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
            {(
              [
                { id: 'sections', label: isEs ? '50 Apartados Técnicos' : '50 Technical Sections' },
                { id: 'architecture', label: isEs ? 'Carpetas, UML, Mermaid y C#' : 'Tree, UML, Mermaid & C#' },
                { id: 'assets_adrs', label: isEs ? 'SO, Prefabs, Escenas y ADR-S1' : 'SO, Prefabs, Scenes & ADRs' },
                { id: 'backlogs_closure', label: isEs ? '6 Backlogs, DoR/DoD y Cierre' : '6 Backlogs, DoR/DoD & Closure' },
                { id: 'live_telemetry', label: isEs ? 'Estado Jugable en Vivo' : 'Live Gameplay State' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                  subView === tab.id
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-[#7D8694] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEs ? 'Buscar S1, clase, FSM...' : 'Search S1, class, FSM...'}
              className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#28303D] bg-[#0E1116] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Subview 1: 50 Sections */}
      {subView === 'sections' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35] w-fit">
            <button
              type="button"
              onClick={() => setPartFilter('ALL')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                partFilter === 'ALL'
                  ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                  : 'text-[#8B94A3] hover:text-[#E6E8EC]'
              }`}
            >
              {isEs ? 'Todos (50)' : 'All (50)'}
            </button>
            {S1_PARTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPartFilter(p.id)}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                  partFilter === p.id
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                {p.numeral} ({p.sectionRange})
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
            {filteredSections.map((sec) => {
              const isOpen = expandedId === sec.id;
              return (
                <div key={sec.id} className="p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : sec.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-tabular text-xs font-bold text-amber-400">
                        {sec.code}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#F5F7FA]">
                        {sec.title}
                      </span>
                      <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded bg-[#0E1116] border border-[#28303D] text-emerald-400">
                        {sec.status}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-[#8B94A3] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#8B94A3] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-[#242B35] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <DetailBlock label="Objetivos" value={sec.objectives.join(' · ')} />
                      <DetailBlock label="Descripción funcional" value={sec.functionalDescription} />
                      <DetailBlock label="Arquitectura" value={sec.architecture} />
                      <DetailBlock label="Flujo técnico" value={sec.technicalFlow.join(' → ')} />
                      <DetailBlock label="Clases implicadas" value={sec.involvedClasses.join(', ')} mono />
                      <DetailBlock label="Interfaces" value={sec.interfaces.join(', ')} mono />
                      <DetailBlock label="Eventos" value={sec.events.join(', ')} mono />
                      <DetailBlock label="Dependencias" value={sec.dependencies.join(', ')} />
                      <DetailBlock label="Riesgos" value={sec.risks.join(' · ')} />
                      <DetailBlock label="Mitigaciones" value={sec.mitigations.join(' · ')} />
                      <DetailBlock label="Responsables" value={sec.owners.join(', ')} />
                      <DetailBlock label="Criterios de aceptación" value={sec.acceptanceCriteria.join(' · ')} />
                      <DetailBlock label="Casos de prueba" value={sec.testCases.join(' · ')} />
                      <DetailBlock label="Métricas" value={sec.metrics.join(' · ')} mono />
                      <div className="md:col-span-2">
                        <DetailBlock
                          label="Compatibilidad multiplataforma (PC / Tablet / Móvil)"
                          value={sec.multiplatformCompatibility}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Subview 2: Architecture, Folder Tree, .asmdef, UML/Mermaid, C# */}
      {subView === 'architecture' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">
                Árbol Oficial de Carpetas — Sprint 1
              </h3>
              <pre className="p-4 rounded bg-[#0E1116] border border-[#242B35] text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                {S1_FOLDER_TREE}
              </pre>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">
                5 Nuevos Ensamblados (.asmdef DAG sin ciclos)
              </h3>
              <div className="divide-y divide-[#242B35] border border-[#242B35] rounded bg-[#0E1116]">
                {S1_NAMESPACES_ASMDEF.map((ns) => (
                  <div key={ns.id} className="p-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2 font-mono-tabular">
                      <span className="font-semibold text-[#F5F7FA]">{ns.assemblyName}</span>
                      <span className="text-[#8B94A3]">{ns.folderPath}</span>
                    </div>
                    <p className="text-[#9AA4B2]">{ns.purpose}</p>
                    <p className="font-mono-tabular text-[11px] text-amber-400/90">
                      Deps: {ns.allowedDependencies.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              Diagrama UML + 4 Flujos Mermaid (Player, Interaction, Inventory, FSM)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {S1_DIAGRAMS.map((diag) => (
                <div
                  key={diag.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F5F7FA]">{diag.title}</span>
                    <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded bg-[#0E1116] text-amber-400">
                      {diag.kind}
                    </span>
                  </div>
                  <p className="text-xs text-[#8B94A3]">{diag.caption}</p>
                  <pre className="p-3 rounded bg-[#0E1116] border border-[#242B35] text-[11px] font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                    {diag.source}
                  </pre>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              Contratos C#, Interfaces Core y FSM
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {S1_CSHARP_CONTRACTS.map((snip) => (
                <div
                  key={snip.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F5F7FA]">{snip.title}</span>
                    <span className="text-[11px] font-mono-tabular text-amber-400">
                      {snip.category}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono-tabular text-[#7D8694]">{snip.filePath}</div>
                  <p className="text-xs text-[#9AA4B2]">{snip.summary}</p>
                  <pre className="p-3 rounded bg-[#0E1116] border border-[#242B35] text-[11px] font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                    {snip.codeCSharp}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Subview 3: ScriptableObjects, Prefabs, Scenes & ADR-S1 */}
      {subView === 'assets_adrs' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">ScriptableObjects (5)</h3>
              <div className="space-y-3">
                {S1_SCRIPTABLE_OBJECTS.map((so) => (
                  <div key={so.id} className="p-3 rounded bg-[#0E1116] border border-[#242B35] space-y-1 text-xs">
                    <div className="font-mono-tabular font-semibold text-[#F5F7FA]">{so.assetName}</div>
                    <div className="text-[#9AA4B2]">{so.purpose}</div>
                    <div className="font-mono-tabular text-[11px] text-[#7D8694]">
                      {so.fields.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">Prefabs Oficiales (5)</h3>
              <div className="space-y-3">
                {S1_PREFABS.map((pf) => (
                  <div key={pf.id} className="p-3 rounded bg-[#0E1116] border border-[#242B35] space-y-1 text-xs">
                    <div className="font-mono-tabular font-semibold text-[#F5F7FA]">{pf.prefabName}</div>
                    <div className="text-[#9AA4B2]">{pf.purpose}</div>
                    <div className="font-mono-tabular text-[11px] text-amber-400/85">
                      {pf.variants.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">Escenas Oficiales (4)</h3>
              <div className="space-y-3">
                {S1_SCENES.map((sc) => (
                  <div key={sc.id} className="p-3 rounded bg-[#0E1116] border border-[#242B35] space-y-1 text-xs">
                    <div className="flex items-center justify-between font-mono-tabular">
                      <span className="font-semibold text-[#F5F7FA]">{sc.sceneName}</span>
                      <span className="text-amber-400">#{sc.buildIndex}</span>
                    </div>
                    <div className="text-[#9AA4B2]">{sc.verificationFocus}</div>
                    <div className="font-mono-tabular text-[11px] text-[#7D8694]">
                      {sc.activeSystems.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              Registro de Decisiones Técnicas (ADR-S1-001 a 008)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {S1_ADR_RECORDS.map((adr) => (
                <div
                  key={adr.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2 text-xs leading-relaxed"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tabular">
                    <span className="font-bold text-amber-400">{adr.id}</span>
                    <span className="text-emerald-400">{adr.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{adr.title}</div>
                  <p className="text-[#9AA4B2]">
                    <strong className="text-[#C7CFD9]">Decisión:</strong> {adr.decision}
                  </p>
                  <p className="text-[#8B94A3]">
                    <strong className="text-[#C7CFD9]">Consecuencia:</strong> {adr.consequences}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Subview 4: 6 Departmental Backlogs, DoR/DoD & Official Closure */}
      {subView === 'backlogs_closure' && (
        <section className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                Backlogs Multidepartamentales (6 Departamentos)
              </h3>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDeptFilter(dept)}
                    className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                      deptFilter === dept
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {dept === 'ALL' ? (isEs ? 'Todos' : 'All') : dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {filteredBacklog.map((task) => (
                <div
                  key={task.id}
                  className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs items-center"
                >
                  <div className="lg:col-span-3 space-y-0.5 font-mono-tabular">
                    <div className="text-amber-400 font-bold">
                      {task.id} · {task.department}
                    </div>
                    <div className="text-[#8B94A3]">
                      {task.estimatePoints} pts · {task.platformScope}
                    </div>
                  </div>
                  <div className="lg:col-span-6 space-y-1">
                    <div className="text-sm font-semibold text-[#F5F7FA]">{task.title}</div>
                    <div className="text-[#9AA4B2]">{task.definitionOfDone}</div>
                  </div>
                  <div className="lg:col-span-3 lg:text-right space-y-1">
                    <div className="text-emerald-400 font-mono-tabular font-semibold">
                      {task.status}
                    </div>
                    <div className="text-[#7D8694]">
                      {task.owner} · {task.targetSection}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">
                Definition of Ready (DoR — Sprint 1)
              </h3>
              <div className="space-y-2.5">
                {S1_DOR_CHECKLIST.map((item) => (
                  <div key={item.id} className="p-3 rounded bg-[#0E1116] border border-[#242B35] text-xs space-y-1">
                    <div className="font-mono-tabular text-emerald-400 font-semibold">{item.code}</div>
                    <div className="text-[#E6E8EC]">{item.criterion}</div>
                    <div className="text-[#7D8694]">{item.verificationMethod}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">
                Definition of Done (DoD — Sprint 1)
              </h3>
              <div className="space-y-2.5">
                {S1_DOD_CHECKLIST.map((item) => (
                  <div key={item.id} className="p-3 rounded bg-[#0E1116] border border-[#242B35] text-xs space-y-1">
                    <div className="font-mono-tabular text-emerald-400 font-semibold">{item.code}</div>
                    <div className="text-[#E6E8EC]">{item.criterion}</div>
                    <div className="text-[#7D8694]">{item.verificationMethod}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mandatory Official Closure Declaration */}
          <section className="p-6 rounded-lg border border-emerald-700/60 bg-[#0F1715] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-bold text-emerald-400">
                DECLARACIÓN OFICIAL DE CIERRE — {S1_CLOSURE_STATUS.sprintIdentifier}
              </h3>
              <span className="px-3 py-1 rounded bg-emerald-500/20 border border-emerald-500/50 text-xs font-mono-tabular font-bold text-emerald-300">
                {S1_CLOSURE_STATUS.officialState} · {S1_CLOSURE_STATUS.progressPercent}%
              </span>
            </div>
            <p className="text-sm text-[#E6E8EC]">{S1_CLOSURE_STATUS.executiveSummary}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
              <DetailBlock
                label="Cumplimiento Biblias y World Master Plan 1.0"
                value={S1_CLOSURE_STATUS.bibleAndWmpCompliance}
              />
              <DetailBlock
                label="Estado de Deuda Técnica"
                value={S1_CLOSURE_STATUS.technicalDebtStatus}
              />
              <DetailBlock label="Estado QA" value={S1_CLOSURE_STATUS.qaStatus} />
              <DetailBlock
                label="Preparación para Sprint 2"
                value={S1_CLOSURE_STATUS.sprint2Readiness}
              />
              <div className="md:col-span-2">
                <DetailBlock
                  label="Riesgos Abiertos Monitoreados"
                  value={S1_CLOSURE_STATUS.openRisks.join(' · ')}
                />
              </div>
            </div>
          </section>

          <SprintQualityGatesPanel snapshot={snapshot} mode="sprint" sprintId="SPRINT_1" />
        </section>
      )}

      {/* Subview 5: Live Runtime Telemetry Probe */}
      {subView === 'live_telemetry' && (
        <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              {isEs
                ? 'Sonda Viva del Core Gameplay Framework (Engine Real)'
                : 'Live Core Gameplay Framework Telemetry Probe'}
            </h3>
            <p className="text-xs text-[#9AA4B2]">
              {isEs
                ? 'Lectura en directo de PlayerManager, InventoryManager, InputManager y SceneStreamContract (400×400m) sin ensuciar el HUD jugable.'
                : 'Direct runtime telemetry from PlayerManager, InventoryManager, InputManager, and SceneStreamContract.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-tabular">
            <StatChip label="Movement FSM" value={player.movementState} />
            <StatChip label="Cuadrante WMP" value={player.currentSectorKey} />
            <StatChip
              label="Coordenadas (m)"
              value={`${Math.round(player.x)}, ${Math.round(player.y)}`}
            />
            <StatChip
              label="Postura"
              value={player.isCrouching ? 'AGACHADO' : player.verticalHeight > 0 ? 'AIRE' : 'DE PIE'}
            />
            <StatChip
              label="Hotbar Activo"
              value={
                player.activeHotbarSlot
                  ? `[${player.activeHotbarSlot}] ${player.equippedWeaponId}`
                  : '[0] Desarmado'
              }
            />
            <StatChip label="Mochila Slots" value={`${invCount} / 24`} />
            <StatChip label="Peso Carga" value={`${invWeight.toFixed(1)} / 45.0 kg`} />
            <StatChip
              label="Input Context"
              value={engine.inputManager.getContext()}
            />
          </div>

          <div className="p-4 rounded bg-[#0E1116] border border-[#242B35] space-y-2 text-xs font-mono-tabular">
            <div className="text-amber-400 font-semibold">
              Anillo Activo de Streaming 3×3 (400×400m · Histéresis {streamPlan.hysteresisMeters}m):
            </div>
            <div className="text-[#C7CFD9]">{streamPlan.activeRingKeys.join(' · ')}</div>
          </div>
        </section>
      )}
    </div>
  );
};

const StatChip: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="px-3 py-2 rounded border border-[#242B35] bg-[#0E1116]">
    <div className="text-[10px] uppercase tracking-wider text-[#7D8694]">{label}</div>
    <div className="text-xs sm:text-sm font-semibold text-[#F5F7FA] mt-0.5">{value}</div>
  </div>
);

const DetailBlock: React.FC<{ label: string; value: string; mono?: boolean }> = ({
  label,
  value,
  mono = false,
}) => (
  <div className="p-3 rounded bg-[#0E1116] border border-[#242B35] space-y-1">
    <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-400/90">
      {label}
    </div>
    <div className={`${mono ? 'font-mono-tabular' : ''} text-[#C7CFD9]`}>{value}</div>
  </div>
);
