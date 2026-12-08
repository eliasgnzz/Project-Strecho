import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FolderTree,
  GitBranch,
  Layers,
  ListTodo,
  Search,
  Terminal,
} from 'lucide-react';
import {
  S0_ADR_RECORDS,
  S0_DOCUMENT_CONTROL,
  S0_DOD_CHECKLIST,
  S0_DOR_CHECKLIST,
  S0_GIT_REPO_TREE,
  S0_INITIAL_BACKLOG,
  S0_NAMESPACES_ASMDEF,
  S0_PARTS,
  S0_PLATFORM_PROFILES,
  S0_UNITY_FOLDER_TREE,
  S0_VALIDATION_CHECKLIST,
  SPRINT_ZERO_SECTIONS,
  SprintZeroStatus,
} from '../docs/sprintZero';
import {
  computeKernelStreamPlan,
  getPlatformBudget,
  PlatformProfileId,
} from '../engine/kernel';
import { EngineSnapshot } from '../engine/useEngine';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface SprintZeroViewProps {
  snapshot: EngineSnapshot;
}

type S0SubView =
  | 'sections'
  | 'architecture_trees'
  | 'platform_budgets'
  | 'dor_dod_validation'
  | 'backlog_adrs';

const STATUS_BADGE: Record<SprintZeroStatus, string> = {
  'IMPLEMENTADO BASE': 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
  'LISTO PARA VALIDACIÓN': 'bg-sky-500/15 border-sky-500/40 text-sky-300',
  'BLOQUEANTE VS': 'bg-amber-500/15 border-amber-500/40 text-amber-300',
};

const DetailListBlock: React.FC<{
  title: string;
  tone: 'amber' | 'emerald' | 'sky' | 'rose' | 'slate';
  items: readonly string[];
}> = ({ title, tone, items }) => {
  const toneClass =
    tone === 'amber'
      ? 'text-amber-400'
      : tone === 'emerald'
      ? 'text-emerald-400'
      : tone === 'sky'
      ? 'text-sky-400'
      : tone === 'rose'
      ? 'text-rose-400'
      : 'text-[#C7CFD9]';
  return (
    <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-2">
      <div className={`text-xs font-semibold ${toneClass}`}>{title}</div>
      <ul className="space-y-1.5 text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="text-[#6B7482] shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const SprintZeroView: React.FC<SprintZeroViewProps> = ({ snapshot }) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<S0SubView>('sections');
  const [selectedSectionNum, setSelectedSectionNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [simProfile, setSimProfile] = useState<PlatformProfileId>('MOBILE_6GB');
  const [simX, setSimX] = useState<number>(1600);
  const [simZ, setSimZ] = useState<number>(1600);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return SPRINT_ZERO_SECTIONS;
    return SPRINT_ZERO_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.code.toLowerCase().includes(normalizedQuery) ||
        s.owners.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        s.objectives.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        s.deliverables.some((d) => d.toLowerCase().includes(normalizedQuery)) ||
        s.technicalTasks.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        s.bibleRelations.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredBacklog = useMemo(() => {
    if (!normalizedQuery) return S0_INITIAL_BACKLOG;
    return S0_INITIAL_BACKLOG.filter(
      (t) =>
        t.id.toLowerCase().includes(normalizedQuery) ||
        t.epic.toLowerCase().includes(normalizedQuery) ||
        t.title.toLowerCase().includes(normalizedQuery) ||
        t.owner.toLowerCase().includes(normalizedQuery) ||
        t.targetSection.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeSection =
    filteredSections.find((s) => s.number === selectedSectionNum) ??
    filteredSections[0] ??
    SPRINT_ZERO_SECTIONS[0];

  const activeSectionIndex = filteredSections.findIndex(
    (s) => s.number === activeSection.number
  );

  const simBudget = getPlatformBudget(simProfile);
  const simStream = computeKernelStreamPlan(simX, simZ, simProfile);
  const totalBacklogPoints = S0_INITIAL_BACKLOG.reduce((acc, item) => acc + item.estimatePoints, 0);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#8B94A3]">
              <span className="text-amber-300 font-semibold">{S0_DOCUMENT_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300 font-semibold">
                {S0_DOCUMENT_CONTROL.status} · GATES A–D PASS
              </span>
              <span aria-hidden="true">·</span>
              <span>{S0_DOCUMENT_CONTROL.sprintWindow}</span>
              <span aria-hidden="true">·</span>
              <span>{S0_DOCUMENT_CONTROL.unityVersion}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FA]">
              {S0_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#A9B3C2] leading-relaxed">
              {S0_DOCUMENT_CONTROL.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular">
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Apartados</div>
              <div className="text-lg font-bold text-amber-300">50 / 50</div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Ensamblados</div>
              <div className="text-lg font-bold text-emerald-300">8 .asmdef</div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Backlog</div>
              <div className="text-lg font-bold text-[#F5F7FA]">{totalBacklogPoints} pts</div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Techo Móvil</div>
              <div className="text-lg font-bold text-emerald-300">2.4 GB / 6 GB</div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#C7CFD9] bg-[#0B0D10] p-3.5 rounded border border-[#242B35] leading-relaxed">
          {S0_DOCUMENT_CONTROL.governanceRule}
        </p>

        {/* Sub-Navigation + Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#0B0D10] border border-[#242B35]">
            {[
              { id: 'sections' as const, icon: Layers, label: isEs ? 'Apartados (50)' : 'Sections (50)' },
              { id: 'architecture_trees' as const, icon: FolderTree, label: isEs ? 'Unity, Git y Namespaces' : 'Unity, Git & Namespaces' },
              { id: 'platform_budgets' as const, icon: Cpu, label: isEs ? 'Perfiles PC / Tablet / Móvil' : 'Platform Profiles & Stream' },
              { id: 'dor_dod_validation' as const, icon: CheckSquare, label: isEs ? 'DoR, DoD y Validación' : 'DoR, DoD & Validation' },
              { id: 'backlog_adrs' as const, icon: ListTodo, label: isEs ? 'Backlog, ADR-S0 y Cierre' : 'Backlog, ADR-S0 & Closure' },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubView(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    subView === tab.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[240px] flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#8B94A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEs ? 'Buscar apartado, ADR-S0, ticket...' : 'Search section, ADR-S0, ticket...'}
              className="w-full pl-8 pr-3 py-1.5 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </section>

      {/* VIEW 1: 50 KERNEL SECTIONS */}
      {subView === 'sections' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 rounded-md border border-[#242B35] bg-[#11151B] p-4 space-y-4 max-h-[780px] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#242B35] pb-2.5">
              <span className="text-xs font-semibold text-[#C7CFD9]">
                {isEs ? 'Índice Kernel Sprint 0' : 'Sprint 0 Kernel Index'}
              </span>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">
                {filteredSections.length} / 50
              </span>
            </div>

            {filteredSections.length === 0 ? (
              <div className="p-4 text-center space-y-2">
                <p className="text-xs text-[#8B94A3]">
                  {isEs ? 'Sin resultados para este filtro.' : 'No matching sections.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1 rounded border border-[#28303D] bg-[#161B23] text-xs text-amber-300 cursor-pointer"
                >
                  {isEs ? 'Restablecer filtro' : 'Reset search'}
                </button>
              </div>
            ) : (
              S0_PARTS.map((part) => {
                const items = filteredSections.filter((s) => s.partId === part.id);
                if (items.length === 0) return null;
                return (
                  <div key={part.id} className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-amber-400 px-1 pt-1">
                      Parte {part.numeral} · {part.title}
                    </div>
                    {items.map((sec) => {
                      const isActive = activeSection.number === sec.number;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setSelectedSectionNum(sec.number)}
                          className={`w-full text-left px-3 py-2 rounded border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isActive
                              ? 'border-amber-500/60 bg-amber-500/10 text-[#F5F7FA]'
                              : 'border-transparent hover:border-[#242B35] hover:bg-[#161B23]/70 text-[#A9B3C2]'
                          }`}
                        >
                          <div className="min-w-0 truncate">
                            <span className="font-mono-tabular text-[#8B94A3] mr-2">
                              {sec.code}
                            </span>
                            <span className="font-medium">{sec.title}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </aside>

          <article className="lg:col-span-8 rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span className="px-2 py-0.5 rounded border border-amber-500/40 bg-amber-500/15 text-amber-300 font-semibold">
                    {activeSection.code}
                  </span>
                  <span className={`px-2 py-0.5 rounded border ${STATUS_BADGE[activeSection.status]}`}>
                    {activeSection.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                  {activeSection.title}
                </h3>
                <div className="text-xs text-[#8B94A3] font-mono-tabular">
                  Responsables: {activeSection.owners.join(' · ')}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeSectionIndex <= 0}
                  onClick={() => {
                    if (activeSectionIndex > 0) {
                      setSelectedSectionNum(filteredSections[activeSectionIndex - 1].number);
                    }
                  }}
                  className="p-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] disabled:opacity-40 cursor-pointer"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono-tabular text-[#8B94A3]">
                  {activeSection.number} / 50
                </span>
                <button
                  type="button"
                  disabled={activeSectionIndex >= filteredSections.length - 1}
                  onClick={() => {
                    if (activeSectionIndex < filteredSections.length - 1) {
                      setSelectedSectionNum(filteredSections[activeSectionIndex + 1].number);
                    }
                  }}
                  className="p-1.5 rounded border border-[#28303D] bg-[#161B23] text-[#E6E8EC] disabled:opacity-40 cursor-pointer"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock title="Objetivos" tone="amber" items={activeSection.objectives} />
              <DetailListBlock title="Entregables" tone="emerald" items={activeSection.deliverables} />
            </div>

            <DetailListBlock title="Tareas Técnicas" tone="sky" items={activeSection.technicalTasks} />
            <DetailListBlock
              title="Criterios de Aceptación"
              tone="emerald"
              items={activeSection.acceptanceCriteria}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock title="Riesgos" tone="rose" items={activeSection.risks} />
              <DetailListBlock title="Mitigaciones" tone="slate" items={activeSection.mitigations} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailListBlock title="Dependencias" tone="slate" items={activeSection.dependencies} />
              <DetailListBlock
                title="Relación con las Biblias"
                tone="amber"
                items={activeSection.bibleRelations}
              />
            </div>

            {activeSection.codeExampleCSharp && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-300">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>{activeSection.codeExampleTitle}</span>
                </div>
                <pre className="text-xs font-mono-tabular text-[#D3D9E2] leading-relaxed whitespace-pre">
                  {activeSection.codeExampleCSharp}
                </pre>
              </div>
            )}

            {activeSection.mermaidDiagram && (
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 overflow-x-auto">
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-sky-300">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Diagrama de Arquitectura (Mermaid)</span>
                </div>
                <pre className="text-xs font-mono-tabular text-[#C7CFD9] leading-relaxed whitespace-pre">
                  {activeSection.mermaidDiagram}
                </pre>
              </div>
            )}
          </article>
        </div>
      )}

      {/* VIEW 2: UNITY TREES, GIT TREE & .ASMDEF NAMESPACES */}
      {subView === 'architecture_trees' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Arquitectura de Namespaces y Ensamblados (8 `.asmdef` DAG)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2.5 pr-3">Assembly</th>
                    <th className="py-2.5 pr-3">Namespace Raíz</th>
                    <th className="py-2.5 pr-3">Dependencias Permitidas</th>
                    <th className="py-2.5">Responsabilidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {S0_NAMESPACES_ASMDEF.map((ns) => (
                    <tr key={ns.id} className="hover:bg-[#161B23]/40 align-top">
                      <td className="py-3 pr-3 font-mono-tabular text-amber-300 whitespace-nowrap">
                        {ns.assemblyName}
                      </td>
                      <td className="py-3 pr-3 font-mono-tabular text-[#F5F7FA] whitespace-nowrap">
                        {ns.rootNamespace}
                      </td>
                      <td className="py-3 pr-3 font-mono-tabular text-[#A9B3C2]">
                        {ns.allowedDependencies.join(', ')}
                      </td>
                      <td className="py-3 text-[#D3D9E2] leading-relaxed">{ns.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#F5F7FA]">
                Árbol Definitivo Proyecto Unity 6 LTS
              </h3>
              <pre className="p-4 rounded border border-[#242B35] bg-[#0B0D10] text-[11px] font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                {S0_UNITY_FOLDER_TREE}
              </pre>
            </section>

            <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#F5F7FA]">
                Árbol del Repositorio Git + LFS + CI/CD
              </h3>
              <pre className="p-4 rounded border border-[#242B35] bg-[#0B0D10] text-[11px] font-mono-tabular text-[#C7CFD9] overflow-x-auto leading-relaxed">
                {S0_GIT_REPO_TREE}
              </pre>
            </section>
          </div>
        </div>
      )}

      {/* VIEW 3: PC / TABLET / MOBILE 6GB PROFILES + STREAMING SIMULATOR */}
      {subView === 'platform_budgets' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Presupuestos Multiplataforma Obligatorios (PC / Tablet / Móvil 6 GB)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2.5 pr-3">Perfil</th>
                    <th className="py-2.5 pr-3 text-right">FPS Target</th>
                    <th className="py-2.5 pr-3 text-right">RAM Activa Máx</th>
                    <th className="py-2.5 pr-3 text-right">GC/Frame</th>
                    <th className="py-2.5 pr-3 text-right">Draw Calls</th>
                    <th className="py-2.5 pr-3 text-right">Voces Audio</th>
                    <th className="py-2.5">Política Streaming 400×400m</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60 font-mono-tabular">
                  {S0_PLATFORM_PROFILES.map((p) => (
                    <tr key={p.profileId} className="hover:bg-[#161B23]/40">
                      <td className="py-3 pr-3 font-sans font-semibold text-[#F5F7FA]">
                        {p.label}
                      </td>
                      <td className="py-3 pr-3 text-right text-amber-300">{p.targetFps}</td>
                      <td className="py-3 pr-3 text-right text-emerald-300">
                        {p.maxActiveRamMb} MB
                      </td>
                      <td className="py-3 pr-3 text-right text-emerald-300">
                        {p.maxGcAllocPerFrameBytes} B
                      </td>
                      <td className="py-3 pr-3 text-right text-[#D3D9E2]">{p.maxDrawCalls}</td>
                      <td className="py-3 pr-3 text-right text-[#D3D9E2]">
                        {p.maxAudioChannels}
                      </td>
                      <td className="py-3 font-sans text-[#A9B3C2]">{p.streamingGridMode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Interactive Kernel StreamGrid Calculator */}
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#F5F7FA]">
                  Simulador de Contrato Kernel: Streaming Grid 3200×3200m & Perfil Activo
                </h3>
                <p className="text-xs text-[#8B94A3]">
                  Ejecuta en tiempo real el contrato `computeKernelStreamPlan` registrado en el núcleo TypeScript.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 p-1 rounded bg-[#0B0D10] border border-[#242B35]">
                {(['PC_DESKTOP', 'TABLET_HIGH', 'MOBILE_6GB'] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSimProfile(id)}
                    className={`px-3 py-1 rounded text-xs font-mono-tabular cursor-pointer ${
                      simProfile === id
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="text-[#8B94A3] font-mono-tabular">Posición X: {simX} m</span>
                  <input
                    type="range"
                    min={0}
                    max={3199}
                    step={50}
                    value={simX}
                    onChange={(e) => setSimX(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[#8B94A3] font-mono-tabular">Posición Z: {simZ} m</span>
                  <input
                    type="range"
                    min={0}
                    max={3199}
                    step={50}
                    value={simZ}
                    onChange={(e) => setSimZ(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </label>
              </div>

              <div className="md:col-span-2 p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2.5 text-xs font-mono-tabular">
                <div className="flex flex-wrap gap-4 text-[#E6E8EC]">
                  <span>
                    Cuadrante Central:{' '}
                    <strong className="text-amber-300">{simStream.center.sectorKey}</strong>
                  </span>
                  <span>
                    Cargas Concurrentes Máx:{' '}
                    <strong className="text-emerald-300">{simStream.maxConcurrentLoads}</strong>
                  </span>
                  <span>
                    Histéresis Descarga:{' '}
                    <strong className="text-sky-300">+{simStream.hysteresisMeters} m</strong>
                  </span>
                  <span>
                    Techo RAM:{' '}
                    <strong className="text-emerald-300">{simBudget.maxActiveRamMb} MB</strong>
                  </span>
                </div>
                <div className="text-[#8B94A3]">Anillo Activo ({simStream.activeRingKeys.length} sectores):</div>
                <div className="flex flex-wrap gap-1.5">
                  {simStream.activeRingKeys.map((key) => (
                    <span
                      key={key}
                      className={`px-2 py-0.5 rounded border ${
                        key === simStream.center.sectorKey
                          ? 'border-amber-500/50 bg-amber-500/15 text-amber-300 font-bold'
                          : 'border-[#242B35] bg-[#11151B] text-[#C7CFD9]'
                      }`}
                    >
                      {key}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* VIEW 4: DOR, DOD & VALIDATION CHECKLIST */}
      {subView === 'dor_dod_validation' && (
        <div className="space-y-6">
          <SprintQualityGatesPanel snapshot={snapshot} mode="sprint" sprintId="SPRINT_0" />
          {[
            { title: 'Definition of Ready (DoR — Arranque Sprint 0)', items: S0_DOR_CHECKLIST },
            { title: 'Definition of Done (DoD — Terminación Entregable)', items: S0_DOD_CHECKLIST },
            { title: 'Checklist Final de Validación Técnica (Gate M1 KERNEL)', items: S0_VALIDATION_CHECKLIST },
          ].map((group) => (
            <section
              key={group.title}
              className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4"
            >
              <h3 className="font-display text-base font-bold text-[#F5F7FA]">{group.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="text-amber-300 font-semibold">{item.code}</span>
                      <span className="text-[#8B94A3]">{item.targetOwner}</span>
                    </div>
                    <p className="text-xs text-[#E6E8EC] leading-relaxed">{item.criterion}</p>
                    <div className="text-[11px] font-mono-tabular text-emerald-300">
                      Verificación: {item.verificationMethod}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* VIEW 5: BACKLOG, ADR-S0 & CLOSURE */}
      {subView === 'backlog_adrs' && (
        <div className="space-y-6">
          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Backlog Técnico Inicial del Sprint 0 ({filteredBacklog.length} / 12 Tickets)
              </h3>
              <span className="text-xs font-mono-tabular text-amber-300">
                Total Estimado: {totalBacklogPoints} Story Points
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#242B35] text-[#8B94A3]">
                    <th className="py-2 pr-3">Ticket</th>
                    <th className="py-2 pr-3">Épica</th>
                    <th className="py-2 pr-3">Alcance Técnico</th>
                    <th className="py-2 pr-3 text-right">Pts</th>
                    <th className="py-2 pr-3">Owner</th>
                    <th className="py-2">Estado Kernel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242B35]/60">
                  {filteredBacklog.map((tk) => (
                    <tr key={tk.id} className="hover:bg-[#161B23]/40 align-top">
                      <td className="py-2.5 pr-3 font-mono-tabular text-amber-300 whitespace-nowrap">
                        {tk.id}
                      </td>
                      <td className="py-2.5 pr-3 font-mono-tabular text-[#8B94A3] whitespace-nowrap">
                        {tk.epic}
                      </td>
                      <td className="py-2.5 pr-3">
                        <div className="font-medium text-[#F5F7FA]">{tk.title}</div>
                        <div className="text-[11px] text-[#8B94A3]">DoD: {tk.definitionOfDone}</div>
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono-tabular text-[#F5F7FA]">
                        {tk.estimatePoints}
                      </td>
                      <td className="py-2.5 pr-3 text-[#C7CFD9] whitespace-nowrap">{tk.owner}</td>
                      <td className="py-2.5 whitespace-nowrap font-mono-tabular text-emerald-300">
                        {tk.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Registro de Decisiones Arquitectónicas Sprint 0 (`ADR-S0-001..008`)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {S0_ADR_RECORDS.map((adr) => (
                <div
                  key={adr.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-300 font-bold">{adr.id}</span>
                    <span className="text-emerald-300">{adr.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{adr.title}</div>
                  <p className="text-xs text-[#A9B3C2]">{adr.context}</p>
                  <p className="text-xs text-[#E6E8EC] leading-relaxed">
                    <strong className="text-amber-300">Decisión: </strong>
                    {adr.decision}
                  </p>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    Biblia: {adr.bibleAlignment}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-2">
            <h3 className="font-display text-base font-bold text-emerald-300">
              Cierre Oficial del Sprint 0 — Traspaso a Vertical Slice (`M2`)
            </h3>
            <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
              {S0_DOCUMENT_CONTROL.closureStatement}
            </p>
          </section>
        </div>
      )}
    </div>
  );
};
