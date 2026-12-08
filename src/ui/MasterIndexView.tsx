import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import {
  DOCUMENT_LIFECYCLE_STAGES,
  MASTER_CHANGE_LOG,
  MASTER_INDEX_CONTROL,
  MASTER_TRACEABILITY_SUMMARY,
  OFFICIAL_DOCUMENT_CATALOG,
  PRECEDENCE_ORDER,
  RESPONSIBILITY_MATRIX,
  VERSIONING_POLICY,
  DocumentLifecycleStatus,
} from '../docs/masterIndex';
import { EngineSnapshot } from '../engine/useEngine';

type ArchitectureSectionTab =
  | 'gates'
  | 's4'
  | 's3'
  | 's2'
  | 's1'
  | 'wmpr'
  | 's0'
  | 'ai'
  | 'mi'
  | 'mdp'
  | 'sm'
  | 'qa'
  | 'pr'
  | 'sim'
  | 'au'
  | 'nb'
  | 'ab'
  | 'tb'
  | 'gdb'
  | 'liveops'
  | 'systems'
  | 'versions'
  | 'data';

interface MasterIndexViewProps {
  snapshot: EngineSnapshot;
  onNavigateSection: (tab: ArchitectureSectionTab) => void;
}

type MasterIndexSubView = 'overview' | 'structure' | 'lifecycle' | 'traceability';

const STATUS_TEXT_CLASS: Record<DocumentLifecycleStatus, string> = {
  APROBADA: 'text-emerald-400',
  EN_DESARROLLO: 'text-amber-400',
  FUTURA: 'text-[#8B94A3]',
};

export const MasterIndexView: React.FC<MasterIndexViewProps> = ({
  snapshot,
  onNavigateSection,
}) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<MasterIndexSubView>('overview');
  const [statusFilter, setStatusFilter] = useState<'ALL' | DocumentLifecycleStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDocuments = useMemo(() => {
    return OFFICIAL_DOCUMENT_CATALOG.filter((doc) => {
      if (statusFilter !== 'ALL' && doc.status !== statusFilter) return false;
      if (!normalizedQuery) return true;
      return (
        doc.title.toLowerCase().includes(normalizedQuery) ||
        doc.code.toLowerCase().includes(normalizedQuery) ||
        doc.responsibility.toLowerCase().includes(normalizedQuery) ||
        doc.category.toLowerCase().includes(normalizedQuery) ||
        doc.dependencies.some((d) => d.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [statusFilter, normalizedQuery]);

  const filteredResponsibilities = useMemo(() => {
    if (!normalizedQuery) return RESPONSIBILITY_MATRIX;
    return RESPONSIBILITY_MATRIX.filter(
      (r) =>
        r.document.toLowerCase().includes(normalizedQuery) ||
        r.primaryOwner.toLowerCase().includes(normalizedQuery) ||
        r.involvedDepartments.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredTraceability = useMemo(() => {
    if (!normalizedQuery) return MASTER_TRACEABILITY_SUMMARY;
    return MASTER_TRACEABILITY_SUMMARY.filter(
      (t) =>
        t.document.toLowerCase().includes(normalizedQuery) ||
        t.code.toLowerCase().includes(normalizedQuery) ||
        t.relatedChapters.toLowerCase().includes(normalizedQuery) ||
        t.potentialImpact.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredChanges = useMemo(() => {
    if (!normalizedQuery) return MASTER_CHANGE_LOG;
    return MASTER_CHANGE_LOG.filter(
      (c) =>
        c.version.toLowerCase().includes(normalizedQuery) ||
        c.responsible.toLowerCase().includes(normalizedQuery) ||
        c.reason.toLowerCase().includes(normalizedQuery) ||
        c.affectedBibles.some((b) => b.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const approvedCount = OFFICIAL_DOCUMENT_CATALOG.filter((d) => d.status === 'APROBADA').length;
  const inDevCount = OFFICIAL_DOCUMENT_CATALOG.filter((d) => d.status === 'EN_DESARROLLO').length;
  const futureCount = OFFICIAL_DOCUMENT_CATALOG.filter((d) => d.status === 'FUTURA').length;

  return (
    <div className="space-y-6">
      {/* Official Cover, Governance Summary & Subview Navigation */}
      <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
              <span>{MASTER_INDEX_CONTROL.code}</span>
              <span aria-hidden="true">·</span>
              <span>v{MASTER_INDEX_CONTROL.version}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">{MASTER_INDEX_CONTROL.status}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#8B94A3]">
                {MASTER_INDEX_CONTROL.owner} ({MASTER_INDEX_CONTROL.scope})
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA] text-balance">
              {MASTER_INDEX_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA4B2] max-w-3xl leading-relaxed">
              {MASTER_INDEX_CONTROL.classification} · {MASTER_INDEX_CONTROL.purposeStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35] shrink-0 w-fit">
            {(
              [
                { id: 'overview', label: isEs ? 'Propósito y Reglas' : 'Purpose & Rules' },
                { id: 'structure', label: isEs ? 'Estructura y Precedencia' : 'Structure & Precedence' },
                { id: 'lifecycle', label: isEs ? 'Ciclo, Versiones y Comité' : 'Lifecycle & Committee' },
                { id: 'traceability', label: isEs ? 'Trazabilidad y Cambios' : 'Traceability & Changes' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`px-3.5 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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

        {/* Motto + Live Counts Strip (unboxed hairline separation, zero pills) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4 border-t border-[#242B35] items-center">
          <div className="lg:col-span-8 text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
            <span className="text-xs font-mono-tabular text-amber-400 mr-2">
              {isEs ? 'Lema del proyecto:' : 'Project motto:'}
            </span>
            <span>{MASTER_INDEX_CONTROL.projectMotto}</span>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-x-5 gap-y-1 text-xs font-mono-tabular">
            <span className="text-emerald-400">
              {approvedCount} {isEs ? 'Aprobados' : 'Approved'}
            </span>
            <span className="text-amber-400">
              {inDevCount} {isEs ? 'En desarrollo' : 'In progress'}
            </span>
            <span className="text-[#8B94A3]">
              {futureCount} {isEs ? 'Futuros' : 'Planned'}
            </span>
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
                ? 'Filtrar documentos, responsables, reglas o cambios...'
                : 'Filter documents, owners, rules, or changes...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#28303D] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder:text-[#6B7482] focus:outline-none focus:border-amber-500"
          />
        </div>
      </section>

      {/* SUBVIEW 1: PURPOSE, GOVERNANCE PRINCIPLES, FUNDAMENTAL RULES & QUICK BIBLE PORTAL */}
      {subView === 'overview' && (
        <div className="space-y-8">
          {/* Quick Direct Entry Grid into the 4 Core Bibles + Live Ops */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                {isEs ? 'Acceso Directo a Documentos Fundacionales Aprobados' : 'Approved Foundational Documents'}
              </h3>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">
                {isEs ? '194 capítulos maestros + 12 pilares Live Ops' : '194 master chapters + 12 Live Ops pillars'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {OFFICIAL_DOCUMENT_CATALOG.filter(
                (d) => d.status === 'APROBADA' && d.viewerTabId && d.viewerTabId !== 'mi'
              ).map((doc) => (
                <article
                  key={doc.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="text-amber-400">{doc.code}</span>
                      <span className="text-emerald-400">{doc.statusLabel}</span>
                    </div>
                    <h4 className="text-base font-semibold text-[#F5F7FA]">{doc.title}</h4>
                    <p className="text-xs text-[#C7CFD9] leading-relaxed">{doc.responsibility}</p>
                  </div>

                  <div className="pt-3 border-t border-[#1D232C] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono-tabular text-[#8B94A3] truncate">
                      {doc.chapterOrSectionCount}
                    </span>
                    {doc.viewerTabId && (
                      <button
                        type="button"
                        onClick={() => onNavigateSection(doc.viewerTabId as ArchitectureSectionTab)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-amber-600 hover:text-[#0B0D10] hover:border-amber-500 text-xs font-medium text-[#E6E8EC] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      >
                        <span>{isEs ? 'Abrir Biblia' : 'Open Bible'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 1. Purpose + 2. Principles */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                1. {isEs ? 'Propósito del Master Index' : 'Master Index Purpose'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                {MASTER_INDEX_CONTROL.purposes.map((purpose, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-amber-400 mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{purpose}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                2. {isEs ? 'Principios de Gobierno Documental' : 'Document Governance Principles'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D5DCE6] leading-relaxed">
                {MASTER_INDEX_CONTROL.governancePrinciples.map((principle, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-amber-400 mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 3. Five Fundamental Rules */}
          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              3. {isEs ? 'Reglas Fundamentales' : 'Fundamental Rules'}
            </h3>
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {MASTER_INDEX_CONTROL.fundamentalRules.map((rule) => (
                <div
                  key={rule.ruleNumber}
                  className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <div className="font-mono-tabular text-xs font-semibold text-amber-400">
                      Regla {rule.ruleNumber}
                    </div>
                    <div className="text-sm font-semibold text-[#F5F7FA]">{rule.title}</div>
                  </div>
                  <div className="lg:col-span-4 text-xs sm:text-sm font-medium text-[#E6E8EC] leading-relaxed">
                    {rule.statement}
                  </div>
                  <div className="lg:col-span-5 text-xs text-[#9AA4B2] leading-relaxed">
                    {rule.operationalEnforcement}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 12. Final Objective */}
          <section className="p-5 rounded-lg border border-amber-500/30 bg-[#0E1116] space-y-2">
            <div className="text-xs font-mono-tabular text-amber-400">
              12. {isEs ? 'OBJETIVO FINAL' : 'FINAL OBJECTIVE'}
            </div>
            <p className="text-sm text-[#E6E8EC] leading-relaxed">
              {MASTER_INDEX_CONTROL.finalObjective}
            </p>
          </section>
        </div>
      )}

      {/* SUBVIEW 2: OFFICIAL DOCUMENT STRUCTURE (4), RESPONSIBILITY MATRIX (5) & PRECEDENCE ORDER (6) */}
      {subView === 'structure' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                4. {isEs ? 'Estructura Documental Oficial' : 'Official Document Structure'}
              </h3>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35] w-fit">
                {(
                  [
                    { id: 'ALL', label: isEs ? 'Todos' : 'All' },
                    { id: 'APROBADA', label: isEs ? 'Fundacionales' : 'Approved' },
                    { id: 'EN_DESARROLLO', label: isEs ? 'En Desarrollo' : 'In Development' },
                    { id: 'FUTURA', label: isEs ? 'Futuros' : 'Future' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStatusFilter(opt.id)}
                    className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === opt.id
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredDocuments.length === 0 ? (
              <div className="p-6 rounded-lg border border-[#242B35] bg-[#11151B] text-center space-y-2">
                <p className="text-xs text-[#9AA4B2]">
                  {isEs
                    ? 'Ningún documento coincide con los filtros actuales.'
                    : 'No documents match your active filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('ALL');
                    setSearchQuery('');
                  }}
                  className="px-3 py-1.5 rounded border border-[#28303D] text-xs text-amber-400 hover:bg-[#161B23] cursor-pointer"
                >
                  {isEs ? 'Restablecer filtros' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                    <tr>
                      <th className="py-3 px-4 font-medium">{isEs ? 'Documento' : 'Document'}</th>
                      <th className="py-3 px-4 font-medium">{isEs ? 'Clasificación' : 'Stage'}</th>
                      <th className="py-3 px-4 font-medium">{isEs ? 'Estado' : 'Status'}</th>
                      <th className="py-3 px-4 font-medium">{isEs ? 'Responsabilidad' : 'Responsibility'}</th>
                      <th className="py-3 px-4 font-medium">{isEs ? 'Alcance / Acceso' : 'Scope / Open'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D232C]">
                    {filteredDocuments.map((doc) => (
                      <tr key={doc.id} className="hover:bg-[#161B23] align-top">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-semibold text-[#F5F7FA]">{doc.title}</div>
                          <div className="font-mono-tabular text-[#8B94A3] mt-0.5">
                            {doc.code} · v{doc.version}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#C7CFD9] whitespace-nowrap">
                          {doc.category}
                        </td>
                        <td className={`py-3 px-4 font-medium whitespace-nowrap ${STATUS_TEXT_CLASS[doc.status]}`}>
                          {doc.statusLabel}
                        </td>
                        <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">
                          {doc.responsibility}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-mono-tabular text-[#9AA4B2]">
                            {doc.chapterOrSectionCount}
                          </div>
                          {doc.viewerTabId && doc.viewerTabId !== 'mi' && (
                            <button
                              type="button"
                              onClick={() => onNavigateSection(doc.viewerTabId as ArchitectureSectionTab)}
                              className="mt-1 inline-flex items-center gap-1 text-amber-400 hover:underline cursor-pointer"
                            >
                              <span>{isEs ? 'Ir a visor' : 'Open view'}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 5. Responsibility Matrix */}
          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              5. {isEs ? 'Matriz de Responsabilidades' : 'Responsibility Matrix'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Documento' : 'Document'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Responsable principal' : 'Primary Owner'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Departamentos implicados' : 'Involved Departments'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Cadencia de revisión' : 'Review Cadence'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {filteredResponsibilities.map((row) => (
                    <tr key={row.id} className="hover:bg-[#161B23]">
                      <td className="py-3 px-4 font-semibold text-[#F5F7FA] whitespace-nowrap">
                        {row.document}
                      </td>
                      <td className="py-3 px-4 text-amber-400 font-medium whitespace-nowrap">
                        {row.primaryOwner}
                      </td>
                      <td className="py-3 px-4 text-[#D5DCE6]">{row.involvedDepartments}</td>
                      <td className="py-3 px-4 font-mono-tabular text-[#9AA4B2]">
                        {row.reviewCadence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Precedence Order */}
          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                6. {isEs ? 'Orden de Precedencia Jerárquica (1 → 8)' : 'Order of Precedence (1 → 8)'}
              </h3>
              <p className="text-xs sm:text-sm text-[#9AA4B2]">
                {isEs
                  ? 'Cuando exista un conflicto entre documentos se aplicará estrictamente esta jerarquía de resolución.'
                  : 'When conflict arises between studio documents, authority resolves strictly in this order.'}
              </p>
            </div>

            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {PRECEDENCE_ORDER.map((tier) => (
                <div
                  key={tier.rank}
                  className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-start"
                >
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <span className="font-mono-tabular text-lg font-bold text-amber-400">
                      0{tier.rank}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#F5F7FA]">{tier.document}</div>
                      <div className="text-xs font-mono-tabular text-[#8B94A3]">{tier.code}</div>
                    </div>
                  </div>
                  <div className="lg:col-span-5 text-xs text-[#D5DCE6] leading-relaxed">
                    {tier.scopeOfAuthority}
                  </div>
                  <div className="lg:col-span-4 text-xs text-[#9AA4B2] leading-relaxed">
                    {tier.tieBreakRule}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 3: BIBLE REVIEW COMMITTEE (7), DOCUMENT LIFECYCLE (9) & VERSIONING (10) */}
      {subView === 'lifecycle' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              7. {isEs ? 'Comité de Revisión de Biblias (5 Requisitos)' : 'Bible Review Committee Gate'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {MASTER_INDEX_CONTROL.committeeGateSteps.map((gate) => (
                <article
                  key={gate.step}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-amber-400">
                    Paso 0{gate.step}
                  </div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">{gate.title}</h4>
                  <p className="text-xs text-[#C7CFD9] leading-relaxed">{gate.requirement}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              9. {isEs ? 'Ciclo de Vida de un Documento (7 Fases)' : 'Document Lifecycle (7 Stages)'}
            </h3>
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {DOCUMENT_LIFECYCLE_STAGES.map((st) => (
                <div
                  key={st.order}
                  className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
                >
                  <div className="md:col-span-3 flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-semibold text-amber-400">
                      0{st.order}
                    </span>
                    <span className="text-sm font-semibold text-[#F5F7FA]">{st.stage}</span>
                  </div>
                  <div className="md:col-span-3 text-xs font-mono-tabular text-[#8B94A3]">
                    {st.gateOwner}
                  </div>
                  <div className="md:col-span-6 text-xs text-[#D5DCE6] leading-relaxed">
                    {st.exitCriteria}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                10. {isEs ? 'Control de Versiones Oficial' : 'Official Version Control'}
              </h3>
              <span className="font-mono-tabular text-xs text-amber-400">
                {VERSIONING_POLICY.format} · {VERSIONING_POLICY.examples.join(' / ')}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                <div className="font-mono-tabular text-xs font-semibold text-emerald-400">
                  MINOR (ej. 1.0 → 1.1)
                </div>
                <p className="text-xs text-[#D5DCE6] leading-relaxed">
                  {VERSIONING_POLICY.minorRule}
                </p>
              </div>
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5">
                <div className="font-mono-tabular text-xs font-semibold text-amber-400">
                  MAJOR (ej. 1.0 → 2.0)
                </div>
                <p className="text-xs text-[#D5DCE6] leading-relaxed">
                  {VERSIONING_POLICY.majorRule}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 4: CROSS-BIBLE TRACEABILITY MATRIX (8) & CHANGE MANAGEMENT LOG (11) */}
      {subView === 'traceability' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              8. {isEs ? 'Matriz Maestra de Trazabilidad Inter-Biblias' : 'Master Cross-Bible Traceability Matrix'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Documento' : 'Document'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Dependencias' : 'Dependencies'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Capítulos relacionados' : 'Related Chapters'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Impacto potencial' : 'Potential Impact'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Estado de revisión' : 'Review Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {filteredTraceability.map((row) => (
                    <tr key={row.id} className="hover:bg-[#161B23] align-top">
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.viewerTabId ? (
                          <button
                            type="button"
                            onClick={() => onNavigateSection(row.viewerTabId as ArchitectureSectionTab)}
                            className="font-semibold text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{row.document}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ) : (
                          <span className="font-semibold text-[#F5F7FA]">{row.document}</span>
                        )}
                        <div className="font-mono-tabular text-[#8B94A3] mt-0.5">{row.code}</div>
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-[#D5DCE6]">
                        {row.dependencies.join(', ')}
                      </td>
                      <td className="py-3 px-4 text-[#C7CFD9]">{row.relatedChapters}</td>
                      <td className="py-3 px-4 text-[#9AA4B2] leading-relaxed">
                        {row.potentialImpact}
                      </td>
                      <td
                        className={`py-3 px-4 font-medium whitespace-nowrap ${
                          row.reviewStatus === 'Aprobado'
                            ? 'text-emerald-400'
                            : row.reviewStatus === 'En Desarrollo'
                            ? 'text-amber-400'
                            : 'text-[#8B94A3]'
                        }`}
                      >
                        {row.reviewStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              11. {isEs ? 'Gestión de Cambios y Bitácora del Comité' : 'Change Management & Committee Log'}
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-x-auto bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Fecha / Ver.' : 'Date / Ver.'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Responsable' : 'Responsible'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Motivo' : 'Reason'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Biblias afectadas' : 'Affected Bibles'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Evaluación de impacto' : 'Impact Assessment'}</th>
                    <th className="py-3 px-4 font-medium">{isEs ? 'Resultado' : 'Outcome'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {filteredChanges.map((chg) => (
                    <tr key={chg.id} className="hover:bg-[#161B23] align-top">
                      <td className="py-3 px-4 font-mono-tabular whitespace-nowrap">
                        <div className="text-amber-400 font-semibold">{chg.version}</div>
                        <div className="text-[#8B94A3]">{chg.date}</div>
                      </td>
                      <td className="py-3 px-4 text-[#E6E8EC] whitespace-nowrap">
                        {chg.responsible}
                      </td>
                      <td className="py-3 px-4 text-[#D5DCE6] leading-relaxed">{chg.reason}</td>
                      <td className="py-3 px-4 text-[#C7CFD9]">
                        {chg.affectedBibles.join(' · ')}
                      </td>
                      <td className="py-3 px-4 text-[#9AA4B2] leading-relaxed">
                        {chg.impactAssessment}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-emerald-400 whitespace-nowrap">
                        {chg.reviewOutcome}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
