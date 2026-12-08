import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  S2_ADR_RECORDS,
  S2_ALL_CHAPTERS,
  S2_BACKLOG_TASKS,
  S2_CLOSURE_STATUS,
  S2_CSHARP_CONTRACTS,
  S2_DEBUG_TOOLS,
  S2_DIAGRAMS,
  S2_DOCUMENT_CONTROL,
  S2_DOD_CHECKLIST,
  S2_DOR_CHECKLIST,
  S2_FOLDER_TREE,
  S2_NAMESPACES_ASMDEF,
  S2_PARTS,
  S2_PLATFORM_BUDGETS,
  S2_PREFABS,
  S2_SCENES,
  S2_SCRIPTABLE_OBJECTS,
  SprintTwoDepartment,
  SprintTwoPartId,
} from '../docs/sprintTwo';
import { PlatformProfileId } from '../engine/kernel/PlatformProfile';
import { EngineSnapshot } from '../engine/useEngine';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface SprintTwoViewProps {
  snapshot: EngineSnapshot;
}

type SprintTwoSubView =
  | 'chapters'
  | 'architecture'
  | 'budgets_assets'
  | 'backlogs_closure'
  | 'live_monitor';

const DEPARTMENTS: readonly ('ALL' | SprintTwoDepartment)[] = [
  'ALL',
  'Ingeniería',
  'QA',
  'Arte',
  'Producción',
  'Live Operations',
];

export const SprintTwoView: React.FC<SprintTwoViewProps> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const isEs = settings.language === 'es';

  const [subView, setSubView] = useState<SprintTwoSubView>('chapters');
  const [partFilter, setPartFilter] = useState<'ALL' | SprintTwoPartId>('ALL');
  const [deptFilter, setDeptFilter] = useState<'ALL' | SprintTwoDepartment>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('s2_01');
  const [selectedSectorKey, setSelectedSectorKey] = useState<string>('S_1_5');

  const q = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    return S2_ALL_CHAPTERS.filter((ch) => {
      if (partFilter !== 'ALL' && ch.partId !== partFilter) return false;
      if (!q) return true;
      return (
        ch.code.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.technicalDescription.toLowerCase().includes(q) ||
        ch.architecture.toLowerCase().includes(q) ||
        ch.involvedClasses.some((c) => c.toLowerCase().includes(q)) ||
        ch.interfaces.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [partFilter, q]);

  const filteredBacklog = useMemo(() => {
    return S2_BACKLOG_TASKS.filter((task) => {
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

  const streamingMgr = engine.worldStreamingManager;
  const quadrants = streamingMgr.getAllQuadrants();
  const budgetUsage = streamingMgr.getBudgetUsage();
  const predictiveKeys = new Set(streamingMgr.getPredictiveKeys());
  const velocity = streamingMgr.getVelocityVector();
  const player = engine.playerManager.getState();
  const regionAtmo = streamingMgr.getActiveRegionAtmosphere();
  const selectedQuadrant = streamingMgr.getQuadrant(selectedSectorKey) ?? quadrants[0];

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{S2_DOCUMENT_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span>v{S2_DOCUMENT_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">
                {S2_CLOSURE_STATUS.officialState} · GATES A–D PASS
              </span>
              <span aria-hidden="true">·</span>
              <span>{S2_CLOSURE_STATUS.progressPercent}%</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
              {S2_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-4xl leading-relaxed">
              {S2_DOCUMENT_CONTROL.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular text-xs">
            <MetricCell label={isEs ? 'Capítulos' : 'Chapters'} value="50 / 50" />
            <MetricCell label=".asmdef" value="5 Leaf" />
            <MetricCell label="Backlogs" value="5 Deptos" />
            <MetricCell label="Cuadrantes" value="64 (400m)" />
          </div>
        </div>

        {/* Sub-view Switcher & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[#242B35]">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
            {(
              [
                { id: 'chapters', label: isEs ? '50 Capítulos Técnicos' : '50 Technical Chapters' },
                { id: 'architecture', label: isEs ? 'Árbol, .asmdef, UML, Mermaid y C#' : 'Tree, .asmdef, UML, Mermaid & C#' },
                { id: 'budgets_assets', label: isEs ? 'Presupuestos PC/Tablet/Móvil + Assets' : 'PC/Tablet/Mobile Budgets + Assets' },
                { id: 'backlogs_closure', label: isEs ? '5 Backlogs, DoR/DoD, ADR-S2 y Cierre' : '5 Backlogs, DoR/DoD, ADR-S2 & Closure' },
                { id: 'live_monitor', label: isEs ? 'Monitor & Debug Streaming 8×8' : 'Live 8x8 Streaming Monitor' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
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
            <Search className="w-3.5 h-3.5 text-[#7D8694] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEs ? 'Buscar S2, RAM, LOD, Pool...' : 'Search S2, RAM, LOD, Pool...'}
              className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#28303D] bg-[#0E1116] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Subview 1: 50 Technical Chapters */}
      {subView === 'chapters' && (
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
            {S2_PARTS.map((p) => (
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
                {p.numeral} · {p.chapterRange}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
            {filteredChapters.map((ch) => {
              const isOpen = expandedId === ch.id;
              return (
                <div key={ch.id} className="p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : ch.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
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
                      <span className="text-sm sm:text-base font-semibold text-[#F5F7FA] truncate">
                        {ch.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono-tabular text-emerald-400 shrink-0">
                      {ch.status}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-[#1D232C] grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <DetailBlock title="1. Objetivos" items={ch.objectives} />
                      <DetailText title="2. Descripción Técnica" text={ch.technicalDescription} />
                      <DetailText title="3. Arquitectura" text={ch.architecture} />
                      <DetailBlock title="4. Flujo de Ejecución" items={ch.executionFlow} />
                      <DetailText title="5. Clases Implicadas" text={ch.involvedClasses.join(' · ')} />
                      <DetailText title="6. Interfaces" text={ch.interfaces.join(' · ')} />
                      <DetailText title="7. Eventos" text={ch.events.join(' · ')} />
                      <DetailText title="8. Dependencias" text={ch.dependencies.join(' · ')} />
                      <DetailBlock title="9. Riesgos" items={ch.risks} />
                      <DetailBlock title="10. Mitigaciones" items={ch.mitigations} />
                      <DetailText title="11. Responsables" text={ch.owners.join(' · ')} />
                      <DetailBlock title="12. Criterios de Aceptación" items={ch.acceptanceCriteria} />
                      <DetailBlock title="13. Casos de Prueba" items={ch.testCases} />
                      <DetailBlock title="14. Métricas de Rendimiento" items={ch.performanceMetrics} />
                      <div className="lg:col-span-2">
                        <DetailText
                          title="15. Compatibilidad Multiplataforma (PC / Tablet / Mobile)"
                          text={ch.multiplatformCompatibility}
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

      {/* Subview 2: Architecture, .asmdef, UML, Mermaid, C# */}
      {subView === 'architecture' && (
        <div className="space-y-6">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Árbol Oficial de Carpetas Unity 6 LTS & Motor TS' : 'Official Folder Tree'}
            </h3>
            <pre className="p-4 rounded bg-[#0B0D10] border border-[#242B35] text-xs font-mono-tabular text-[#C7CFD9] overflow-x-auto">
              {S2_FOLDER_TREE}
            </pre>
          </section>

          <section className="border border-[#242B35] rounded-lg bg-[#11151B] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-3 px-4 font-medium">Assembly (.asmdef)</th>
                  <th className="py-3 px-4 font-medium">Namespace</th>
                  <th className="py-3 px-4 font-medium">Dependencias</th>
                  <th className="py-3 px-4 font-medium">Responsabilidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {S2_NAMESPACES_ASMDEF.map((asm) => (
                  <tr key={asm.id} className="hover:bg-[#161B23] align-top">
                    <td className="py-3 px-4 font-mono-tabular text-amber-400 whitespace-nowrap">
                      {asm.assemblyName}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-[#E6E8EC] whitespace-nowrap">
                      {asm.rootNamespace}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-[#9AA4B2]">
                      {asm.allowedDependencies.join(', ')}
                    </td>
                    <td className="py-3 px-4 text-[#C7CFD9]">{asm.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {S2_DIAGRAMS.map((diag) => (
              <div
                key={diag.id}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">{diag.title}</h4>
                  <span className="text-xs font-mono-tabular text-amber-400">{diag.kind}</span>
                </div>
                <p className="text-xs text-[#9AA4B2]">{diag.caption}</p>
                <pre className="p-3 rounded bg-[#0B0D10] border border-[#242B35] text-[11px] font-mono-tabular text-[#B6C0CE] overflow-x-auto">
                  {diag.source}
                </pre>
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Contratos Core en C# (.asmdef Streaming)' : 'Core C# Contracts'}
            </h3>
            {S2_CSHARP_CONTRACTS.map((sn) => (
              <div
                key={sn.id}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-amber-400">{sn.title}</span>
                  <span className="text-xs font-mono-tabular text-[#8B94A3]">{sn.filePath}</span>
                </div>
                <p className="text-xs text-[#C7CFD9]">{sn.summary}</p>
                <pre className="p-4 rounded bg-[#0B0D10] border border-[#242B35] text-xs font-mono-tabular text-[#D5DCE6] overflow-x-auto">
                  {sn.codeCSharp}
                </pre>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* Subview 3: Multiplatform Budgets (10 metrics) + ScriptableObjects, Prefabs, Scenes, Debug Tools */}
      {subView === 'budgets_assets' && (
        <div className="space-y-6">
          <section className="border border-[#242B35] rounded-lg bg-[#11151B] overflow-x-auto">
            <div className="p-5 border-b border-[#242B35]">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                {isEs
                  ? 'Presupuestos Oficiales de Rendimiento — PC, Tablet y Mobile 6 GB'
                  : 'Official Performance Budgets — PC, Tablet & Mobile 6 GB'}
              </h3>
              <p className="text-xs text-[#9AA4B2] mt-1">
                {isEs
                  ? 'Alineados con PlatformProfile (Sprint 0) y aplicados en tiempo real por WorldStreamingManager.'
                  : 'Aligned with PlatformProfile (Sprint 0) and enforced at runtime by WorldStreamingManager.'}
              </p>
            </div>
            <table className="w-full text-left border-collapse text-xs font-mono-tabular">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-3 px-4 font-medium">Plataforma</th>
                  <th className="py-3 px-4 font-medium">FPS Objetivo</th>
                  <th className="py-3 px-4 font-medium text-right">Carga Max</th>
                  <th className="py-3 px-4 font-medium text-right">RAM Max</th>
                  <th className="py-3 px-4 font-medium text-right">VRAM Max</th>
                  <th className="py-3 px-4 font-medium text-right">Objetos</th>
                  <th className="py-3 px-4 font-medium text-right">Draw Calls</th>
                  <th className="py-3 px-4 font-medium text-right">Triángulos</th>
                  <th className="py-3 px-4 font-medium text-right">Partículas</th>
                  <th className="py-3 px-4 font-medium text-right">Audio Ch</th>
                  <th className="py-3 px-4 font-medium text-right">Latencia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {S2_PLATFORM_BUDGETS.map((b) => (
                  <tr key={b.id} className="hover:bg-[#161B23] align-top">
                    <td className="py-3 px-4 font-sans">
                      <div className="font-semibold text-[#F5F7FA]">{b.platformLabel}</div>
                      <div className="text-[11px] text-[#8B94A3] mt-0.5">{b.hardwareBaseline}</div>
                    </td>
                    <td className="py-3 px-4 text-emerald-400">{b.targetFps}</td>
                    <td className="py-3 px-4 text-right text-[#E6E8EC]">{b.maxQuadrantLoadTimeMs} ms</td>
                    <td className="py-3 px-4 text-right text-amber-400">{b.maxRamMb} MB</td>
                    <td className="py-3 px-4 text-right text-amber-400">{b.maxVramMb} MB</td>
                    <td className="py-3 px-4 text-right text-[#E6E8EC]">{b.maxActiveObjects}</td>
                    <td className="py-3 px-4 text-right text-[#E6E8EC]">{b.maxDrawCalls}</td>
                    <td className="py-3 px-4 text-right text-[#C7CFD9]">{b.maxTriangles}</td>
                    <td className="py-3 px-4 text-right text-[#E6E8EC]">{b.maxParticles}</td>
                    <td className="py-3 px-4 text-right text-[#E6E8EC]">{b.maxAudioChannels}</td>
                    <td className="py-3 px-4 text-right text-emerald-400">{b.maxStreamingLatencyMs} ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {S2_PLATFORM_BUDGETS.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2 text-xs"
              >
                <div className="font-mono-tabular text-amber-400 font-semibold">{b.id}</div>
                <div className="text-[#E6E8EC] font-medium">{b.activeRingTopology}</div>
                <p className="text-[#9AA4B2] leading-relaxed">{b.justification}</p>
              </div>
            ))}
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                ScriptableObjects & Prefabs
              </h3>
              <div className="divide-y divide-[#1D232C] text-xs">
                {S2_SCRIPTABLE_OBJECTS.map((so) => (
                  <div key={so.id} className="py-2.5 space-y-1">
                    <div className="font-mono-tabular text-amber-400 font-semibold">
                      SO · {so.assetName}
                    </div>
                    <div className="text-[#D5DCE6]">{so.purpose}</div>
                    <div className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {so.fields.join(' · ')}
                    </div>
                  </div>
                ))}
                {S2_PREFABS.map((pf) => (
                  <div key={pf.id} className="py-2.5 space-y-1">
                    <div className="font-mono-tabular text-emerald-400 font-semibold">
                      Prefab · {pf.prefabName}
                    </div>
                    <div className="text-[#D5DCE6]">{pf.purpose}</div>
                    <div className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {pf.requiredComponents.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                Escenas Técnicas & Herramientas Debug
              </h3>
              <div className="divide-y divide-[#1D232C] text-xs">
                {S2_SCENES.map((sc) => (
                  <div key={sc.id} className="py-2.5 space-y-1">
                    <div className="font-mono-tabular text-amber-400 font-semibold">
                      {sc.sceneName}
                    </div>
                    <div className="text-[#D5DCE6]">{sc.verificationFocus}</div>
                    <div className="font-mono-tabular text-[11px] text-[#8B94A3]">
                      {sc.scenePath}
                    </div>
                  </div>
                ))}
                {S2_DEBUG_TOOLS.map((dt) => (
                  <div key={dt.id} className="py-2.5 space-y-1">
                    <div className="font-semibold text-[#F5F7FA]">{dt.toolName}</div>
                    <div className="font-mono-tabular text-[11px] text-amber-400">
                      {dt.menuOrShortcut}
                    </div>
                    <ul className="space-y-1 text-[#C7CFD9]">
                      {dt.capabilities.map((cap, idx) => (
                        <li key={idx}>• {cap}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Subview 4: 5 Backlogs + DoR/DoD + ADR-S2 + Official Closure */}
      {subView === 'backlogs_closure' && (
        <div className="space-y-6">
          {/* Mandatory Official Closure Declaration */}
          <section className="p-5 sm:p-6 rounded-lg border border-emerald-500/40 bg-[#0E1512] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                {S2_CLOSURE_STATUS.sprintIdentifier}
              </h3>
              <span className="font-mono-tabular text-sm font-bold text-emerald-400">
                {S2_CLOSURE_STATUS.officialState} · {S2_CLOSURE_STATUS.progressPercent}% AVANCE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
              {S2_CLOSURE_STATUS.executiveSummary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-emerald-500/20 text-xs">
              <div>
                <span className="font-semibold text-emerald-400 block mb-1">
                  Cumplimiento Biblias y World Master Plan 1.0
                </span>
                <p className="text-[#C7CFD9]">{S2_CLOSURE_STATUS.bibleAndWmpCompliance}</p>
              </div>
              <div>
                <span className="font-semibold text-emerald-400 block mb-1">
                  Estado QA & Preparación Sprint 3
                </span>
                <p className="text-[#C7CFD9]">{S2_CLOSURE_STATUS.qaStatus}</p>
                <p className="text-amber-300 mt-1">{S2_CLOSURE_STATUS.sprint3Readiness}</p>
              </div>
              <div>
                <span className="font-semibold text-amber-400 block mb-1">Riesgos Abiertos</span>
                <p className="text-[#C7CFD9]">{S2_CLOSURE_STATUS.openRisks.join(' ')}</p>
              </div>
              <div>
                <span className="font-semibold text-emerald-400 block mb-1">Deuda Técnica</span>
                <p className="text-[#C7CFD9]">{S2_CLOSURE_STATUS.technicalDebtStatus}</p>
              </div>
            </div>
          </section>

          <SprintQualityGatesPanel snapshot={snapshot} mode="sprint" sprintId="SPRINT_2" />

          {/* 5 Department Backlogs */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                5 Backlogs Oficiales ({filteredBacklog.length})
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
                    {dept === 'ALL' ? 'Todos' : dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[#242B35] rounded-lg bg-[#11151B] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">ID · Depto</th>
                    <th className="py-3 px-4 font-medium">Tarea / Épica</th>
                    <th className="py-3 px-4 font-medium">Owner</th>
                    <th className="py-3 px-4 font-medium text-right">Pts</th>
                    <th className="py-3 px-4 font-medium">Alcance</th>
                    <th className="py-3 px-4 font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {filteredBacklog.map((task) => (
                    <tr key={task.id} className="hover:bg-[#161B23] align-top">
                      <td className="py-3 px-4 font-mono-tabular whitespace-nowrap">
                        <div className="text-amber-400 font-semibold">{task.id}</div>
                        <div className="text-[#8B94A3]">{task.department}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#F5F7FA]">{task.title}</div>
                        <div className="text-[#9AA4B2] mt-0.5">{task.definitionOfDone}</div>
                      </td>
                      <td className="py-3 px-4 text-[#D5DCE6] whitespace-nowrap">{task.owner}</td>
                      <td className="py-3 px-4 font-mono-tabular text-right text-[#E6E8EC]">
                        {task.estimatePoints}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-[#8B94A3] whitespace-nowrap">
                        {task.platformScope}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-emerald-400 whitespace-nowrap">
                        {task.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* DoR & DoD Checklists */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[
              { title: 'Checklist DoR (Definition of Ready)', rows: S2_DOR_CHECKLIST },
              { title: 'Checklist DoD (Definition of Done)', rows: S2_DOD_CHECKLIST },
            ].map((grp) => (
              <div
                key={grp.title}
                className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3"
              >
                <h4 className="font-display text-lg font-semibold text-[#F5F7FA]">{grp.title}</h4>
                <div className="divide-y divide-[#1D232C] text-xs">
                  {grp.rows.map((item) => (
                    <div key={item.id} className="py-2.5 space-y-1">
                      <div className="flex items-center justify-between gap-2 font-mono-tabular">
                        <span className="text-amber-400 font-semibold">{item.code}</span>
                        <span className="text-[#8B94A3]">{item.targetOwner}</span>
                      </div>
                      <div className="text-[#E6E8EC]">{item.criterion}</div>
                      <div className="text-[#9AA4B2]">{item.verificationMethod}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* ADR-S2 Records */}
          <section className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              Registro de Decisiones Arquitectónicas (ADR-S2-01..08)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {S2_ADR_RECORDS.map((adr) => (
                <article
                  key={adr.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between font-mono-tabular">
                    <span className="text-amber-400 font-semibold">{adr.id}</span>
                    <span className="text-emerald-400">{adr.status}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">{adr.title}</h4>
                  <p className="text-[#9AA4B2]">
                    <strong className="text-[#C7CFD9]">Contexto:</strong> {adr.context}
                  </p>
                  <p className="text-[#D5DCE6]">
                    <strong className="text-amber-300">Decisión:</strong> {adr.decision}
                  </p>
                  <p className="text-[#9AA4B2]">
                    <strong className="text-[#C7CFD9]">Consecuencias:</strong> {adr.consequences}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Subview 5: Live 8x8 Streaming Monitor & Debugger */}
      {subView === 'live_monitor' && (
        <div className="space-y-6">
          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                  {isEs
                    ? 'Monitor y Simulador en Vivo — Rejilla 8×8 (400 × 400 m)'
                    : 'Live Streaming Monitor & Simulator — 8x8 Grid (400x400m)'}
                </h3>
                <p className="text-xs text-[#9AA4B2] mt-1">
                  {isEs
                    ? 'Conectado en directo a WorldStreamingManager (#21 ISystem). Cambia perfil hardware, simula ráfagas de velocidad o fija cuadrantes manualmente.'
                    : 'Connected live to WorldStreamingManager (#21 ISystem). Switch platform profiles, inject travel bursts, or pin sectors.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['PC_DESKTOP', 'TABLET_HIGH', 'MOBILE_6GB'] as const satisfies readonly PlatformProfileId[]).map(
                  (pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => streamingMgr.setPlatformProfile(pid)}
                      className={`px-3 py-1.5 rounded text-xs font-mono-tabular cursor-pointer border ${
                        budgetUsage.profileId === pid
                          ? 'bg-amber-600 text-[#0B0D10] border-amber-500 font-semibold'
                          : 'bg-[#0B0D10] text-[#9AA4B2] border-[#28303D] hover:text-[#E6E8EC]'
                      }`}
                    >
                      {pid}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Live Budget & Velocity Readout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 pt-3 border-t border-[#242B35] font-mono-tabular text-xs">
              <MetricCell
                label="Sector / Región"
                value={`${player.currentSectorKey} · ${regionAtmo.regionName.split(' ')[0]}`}
              />
              <MetricCell
                label="RAM Uso / Tope"
                value={`${budgetUsage.estimatedRamMb} / ${budgetUsage.ramLimitMb} MB`}
              />
              <MetricCell
                label="VRAM Uso / Tope"
                value={`${budgetUsage.estimatedVramMb} / ${budgetUsage.vramLimitMb} MB`}
              />
              <MetricCell
                label="Sectores READY"
                value={`${budgetUsage.loadedSectorsCount} / 64 (${budgetUsage.maxConcurrentLoads} lotes)`}
              />
              <MetricCell
                label="Frustum Culling"
                value={`${budgetUsage.culledStaticObstacles} desc. / ${budgetUsage.activePooledEntities} vis.`}
              />
              <MetricCell
                label="Latencia / Hit"
                value={`${budgetUsage.avgLoadTimeMs} ms · ${budgetUsage.cacheHitRatioPercent}%`}
              />
            </div>

            {/* Simulation & Debug Overlay Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1D232C] text-xs">
              <button
                type="button"
                onClick={() => streamingMgr.toggleDebugOverlay()}
                className={`px-3 py-1.5 rounded border font-medium cursor-pointer ${
                  streamingMgr.isDebugOverlayEnabled()
                    ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
                    : 'bg-[#161B23] border-[#28303D] text-[#E6E8EC] hover:bg-[#1E2530]'
                }`}
              >
                {streamingMgr.isDebugOverlayEnabled()
                  ? 'Overlay 400×400m en Lienzo: ACTIVO'
                  : 'Activar Overlay 400×400m en Lienzo'}
              </button>
              <button
                type="button"
                onClick={() => streamingMgr.simulateBurstTravel(280, -280)}
                className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC] cursor-pointer"
              >
                Simular Predicción Noreste (4x4)
              </button>
              <button
                type="button"
                onClick={() => streamingMgr.simulateBurstTravel(-310, 0)}
                className="px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC] cursor-pointer"
              >
                Simular Predicción Oeste (Estrecho)
              </button>
              <span className="font-mono-tabular text-[#8B94A3] ml-auto">
                Vector: ({velocity.vx}, {velocity.vy}) · {velocity.speed} u/s
              </span>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Interactive 8x8 Matrix */}
            <div className="lg:col-span-8 p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#F5F7FA]">
                  Malla Oficial World Master Plan 1.0 (3200 × 3200 m)
                </span>
                <span className="font-mono-tabular text-[#8B94A3]">
                  Clic para inspeccionar · READY (verde) · PREDICTIVO (cian) · UNLOADED (oscuro)
                </span>
              </div>

              <div className="grid grid-cols-8 gap-1.5">
                {quadrants.map((quad) => {
                  const isPlayerHere = quad.sectorKey === player.currentSectorKey;
                  const isPredicted = predictiveKeys.has(quad.sectorKey);
                  const isSelected = quad.sectorKey === selectedQuadrant?.sectorKey;

                  let cellClasses = 'bg-[#0B0D10] border-[#1F2630] text-[#6F7887]';
                  if (quad.phase === 'READY') {
                    cellClasses = 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300';
                  } else if (quad.phase === 'LOADING' || quad.phase === 'QUEUED') {
                    cellClasses = 'bg-amber-950/50 border-amber-500/60 text-amber-300';
                  } else if (quad.phase === 'UNLOADING') {
                    cellClasses = 'bg-orange-950/40 border-orange-500/40 text-orange-300';
                  }
                  if (isPredicted && quad.phase !== 'READY') {
                    cellClasses = 'bg-sky-950/60 border-sky-500/70 text-sky-300';
                  }

                  return (
                    <button
                      key={quad.sectorKey}
                      type="button"
                      onClick={() => setSelectedSectorKey(quad.sectorKey)}
                      className={`p-2 rounded border text-left transition-colors cursor-pointer font-mono-tabular ${cellClasses} ${
                        isSelected ? 'ring-2 ring-amber-400' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span>{quad.sectorKey}</span>
                        {isPlayerHere && <span className="text-amber-400">★</span>}
                      </div>
                      <div className="text-[9px] truncate mt-0.5 opacity-85">
                        {quad.phase.slice(0, 5)}
                        {quad.pinnedManual ? '·PIN' : ''}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Quadrant Inspector */}
            {selectedQuadrant && (
              <div className="lg:col-span-4 p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-[#242B35] pb-3">
                  <div>
                    <div className="font-mono-tabular text-base font-bold text-amber-400">
                      {selectedQuadrant.sectorKey}
                    </div>
                    <div className="text-[#E6E8EC] font-medium">
                      {selectedQuadrant.regionName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => streamingMgr.togglePinQuadrant(selectedQuadrant.sectorKey)}
                    className={`px-3 py-1.5 rounded border font-mono-tabular cursor-pointer ${
                      selectedQuadrant.pinnedManual
                        ? 'bg-amber-600 text-[#0B0D10] border-amber-500 font-semibold'
                        : 'bg-[#0B0D10] text-[#E6E8EC] border-[#28303D]'
                    }`}
                  >
                    {selectedQuadrant.pinnedManual ? 'Desfijar Sector' : 'Fijar (Pin)'}
                  </button>
                </div>

                <dl className="grid grid-cols-2 gap-2.5 font-mono-tabular">
                  <StatPair label="Estado FSM" value={selectedQuadrant.phase} />
                  <StatPair label="Prioridad" value={`${selectedQuadrant.priorityScore}`} />
                  <StatPair
                    label="Rango X"
                    value={`${selectedQuadrant.minX}–${selectedQuadrant.maxX} m`}
                  />
                  <StatPair
                    label="Rango Y"
                    value={`${selectedQuadrant.minY}–${selectedQuadrant.maxY} m`}
                  />
                  <StatPair
                    label="Obstáculos Estáticos"
                    value={`${selectedQuadrant.staticObstaclesCount}`}
                  />
                  <StatPair
                    label="Cajas / PNJs"
                    value={`${selectedQuadrant.cratesCount} / ${selectedQuadrant.npcsCount}`}
                  />
                  <StatPair
                    label="Est. RAM / VRAM"
                    value={`${selectedQuadrant.estimatedRamMb} / ${selectedQuadrant.estimatedVramMb} MB`}
                  />
                  <StatPair label="Visitas Sesión" value={`${selectedQuadrant.visitedCount}`} />
                </dl>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const MetricCell: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="px-3 py-2 rounded border border-[#242B35] bg-[#0B0D10]">
    <div className="text-[10px] text-[#7D8694]">{label}</div>
    <div className="text-xs font-semibold text-[#F5F7FA] mt-0.5">{value}</div>
  </div>
);

const StatPair: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="p-2 rounded bg-[#0B0D10] border border-[#1E242D]">
    <dt className="text-[10px] text-[#7D8694]">{label}</dt>
    <dd className="text-xs text-[#E6E8EC] font-semibold mt-0.5">{value}</dd>
  </div>
);

const DetailBlock: React.FC<{ title: string; items: readonly string[] }> = ({ title, items }) => (
  <div className="space-y-1">
    <div className="font-semibold text-amber-400">{title}</div>
    <ul className="space-y-1 text-[#C7CFD9]">
      {items.map((item, idx) => (
        <li key={idx}>• {item}</li>
      ))}
    </ul>
  </div>
);

const DetailText: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="space-y-1">
    <div className="font-semibold text-amber-400">{title}</div>
    <p className="text-[#C7CFD9]">{text}</p>
  </div>
);
