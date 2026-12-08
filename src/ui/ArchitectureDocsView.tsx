import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SYSTEM_ARCHITECTURE_DOCS, VERSION_HISTORY_ROADMAP } from '../docs/architectureDocs';
import { EventAuditRecord } from '../engine/EventBus';
import { SystemInitPhase } from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';
import { GameDesignBibleView } from './GameDesignBibleView';
import { LiveOpsMasterPlanView } from './LiveOpsMasterPlanView';
import { TechnicalBibleView } from './TechnicalBibleView';
import { ArtBibleView } from './ArtBibleView';
import { NarrativeBibleView } from './NarrativeBibleView';
import { MasterIndexView } from './MasterIndexView';
import { AudioBibleView } from './AudioBibleView';
import { SonicIdentityView } from './SonicIdentityView';
import { ProductionBibleView } from './ProductionBibleView';
import { QaLiveOpsBibleView } from './QaLiveOpsBibleView';
import { StudioManualView } from './StudioManualView';
import { MasterDevPlanView } from './MasterDevPlanView';
import { AuditIntegralView } from './AuditIntegralView';
import { SprintZeroView } from './SprintZeroView';
import { WorldMasterPlanReviewView } from './WorldMasterPlanReviewView';
import { SprintOneView } from './SprintOneView';
import { SprintTwoView } from './SprintTwoView';
import { SprintThreeView } from './SprintThreeView';
import { SprintFourView } from './SprintFourView';
import { SprintQualityGatesPanel } from './SprintQualityGatesPanel';

interface ArchitectureDocsViewProps {
  snapshot: EngineSnapshot;
  onBack: () => void;
}

const PHASE_LABELS: Record<SystemInitPhase, { es: string; en: string }> = {
  [SystemInitPhase.FOUNDATION]: { es: 'Fase 0 · Infraestructura base', en: 'Phase 0 · Foundation' },
  [SystemInitPhase.PLATFORM]: { es: 'Fase 1 · Plataforma y E/S', en: 'Phase 1 · Platform & I/O' },
  [SystemInitPhase.SIMULATION]: { es: 'Fase 2 · Simulación ambiental', en: 'Phase 2 · Simulation' },
  [SystemInitPhase.DOMAIN]: { es: 'Fase 3 · Dominio jugable', en: 'Phase 3 · Domain' },
};

export const ArchitectureDocsView: React.FC<ArchitectureDocsViewProps> = ({
  snapshot,
  onBack,
}) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const [sectionTab, setSectionTab] = useState<'gates' | 's4' | 's3' | 's2' | 's1' | 'wmpr' | 's0' | 'ai' | 'mi' | 'mdp' | 'sm' | 'qa' | 'pr' | 'sim' | 'au' | 'nb' | 'ab' | 'tb' | 'gdb' | 'liveops' | 'systems' | 'versions' | 'data'>('s4');
  const [phaseFilter, setPhaseFilter] = useState<SystemInitPhase | 'ALL'>('ALL');
  const [selectedTableId, setSelectedTableId] = useState<string>('items');
  const [auditEvents, setAuditEvents] = useState<readonly EventAuditRecord[]>(() =>
    engine.eventBus.getAuditTrail()
  );

  useEffect(() => {
    const sub = engine.eventBus.subscribeAudit(() => {
      setAuditEvents([...engine.eventBus.getAuditTrail()]);
    });
    return () => sub.dispose();
  }, [engine]);

  const filteredSystems =
    phaseFilter === 'ALL'
      ? SYSTEM_ARCHITECTURE_DOCS
      : SYSTEM_ARCHITECTURE_DOCS.filter((s) => s.phase === phaseFilter);

  const registeredTables = engine.dataManager.listRegisteredTables();
  const activeTable = engine.dataManager.getTable(selectedTableId);
  const activeRecords = activeTable ? Array.from(activeTable.records.entries()) : [];

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#E6E8EC] flex flex-col">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-6 px-6 sm:px-10 py-4 border-b border-[#242B35] bg-[#11151B]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onBack();
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-xs font-medium text-[#E6E8EC] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEs ? 'Volver' : 'Back'}</span>
          </button>
          <h1 className="font-display text-2xl font-bold tracking-wide text-[#F5F7FA]">
            {isEs
              ? 'PROJECT ESTRECHO — Master Index 1.0 y Biblias Oficiales'
              : 'PROJECT ESTRECHO — Master Index 1.0 & Official Bibles'}
          </h1>
        </div>
        <span className="hidden sm:inline text-xs font-mono-tabular text-[#8B94A3]">
          MI 1.0 · Orden 1–8 + S0..S4 · 23 ISystem · {registeredTables.length} Tables
        </span>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8">
        {/* Top Section Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35] w-fit">
          {[
            { id: 'gates' as const, label: isEs ? 'Gates A–E (Sprints 0–4)' : 'Gates A–E (Sprints 0–4)' },
            { id: 's4' as const, label: isEs ? 'Sprint 4 Survival (50)' : 'Sprint 4 Survival (50)' },
            { id: 's3' as const, label: isEs ? 'Sprint 3 Characters (50)' : 'Sprint 3 Characters (50)' },
            { id: 's2' as const, label: isEs ? 'Sprint 2 Streaming (50)' : 'Sprint 2 Streaming (50)' },
            { id: 's1' as const, label: isEs ? 'Sprint 1 Gameplay (50)' : 'Sprint 1 Gameplay (50)' },
            { id: 'wmpr' as const, label: isEs ? 'World Master Plan 1.0 (50)' : 'World Master Plan 1.0 (50)' },
            { id: 's0' as const, label: isEs ? 'Sprint 0 Kernel (50)' : 'Sprint 0 Kernel (50)' },
            { id: 'ai' as const, label: isEs ? 'Auditoría Integral 1.0 (50)' : 'Integral Audit 1.0 (50)' },
            { id: 'mi' as const, label: isEs ? 'Master Index 1.0' : 'Master Index 1.0' },
            { id: 'mdp' as const, label: isEs ? 'Master Dev Plan 1.0 (50)' : 'Master Dev Plan 1.0 (50)' },
            { id: 'sm' as const, label: isEs ? 'Studio Manual 1.0 (50)' : 'Studio Manual 1.0 (50)' },
            { id: 'qa' as const, label: isEs ? 'QA & Live Ops 1.0 (50)' : 'QA & Live Ops 1.0 (50)' },
            { id: 'pr' as const, label: isEs ? 'Production Bible 1.0 (50)' : 'Production Bible 1.0 (50)' },
            { id: 'sim' as const, label: isEs ? 'Sonic Identity 1.0 (50)' : 'Sonic Identity 1.0 (50)' },
            { id: 'au' as const, label: isEs ? 'Audio Bible 1.0 (50)' : 'Audio Bible 1.0 (50)' },
            { id: 'nb' as const, label: isEs ? 'Narrative Bible 1.0 (50)' : 'Narrative Bible 1.0 (50)' },
            { id: 'ab' as const, label: isEs ? 'Art Bible 1.0 (50)' : 'Art Bible 1.0 (50)' },
            { id: 'tb' as const, label: isEs ? 'Technical Bible 1.0 (50)' : 'Technical Bible 1.0 (50)' },
            { id: 'gdb' as const, label: isEs ? 'Game Design Bible 1.0 (44)' : 'Game Design Bible 1.0 (44)' },
            { id: 'liveops' as const, label: isEs ? 'Plan Maestro v1.2.5 (12 Pilares)' : 'Live Ops Master Plan v1.2.5' },
            { id: 'systems' as const, label: isEs ? 'Sistemas (23)' : 'Systems (23)' },
            { id: 'versions' as const, label: isEs ? 'Versiones (v0.1 – S4 1.0)' : 'Versions (v0.1 – S4 1.0)' },
            { id: 'data' as const, label: isEs ? 'Tablas de Datos (DataManager)' : 'Data Tables (DataManager)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionTab(tab.id)}
              className={`px-4 py-2 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                sectionTab === tab.id
                  ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                  : 'text-[#8B94A3] hover:text-[#E6E8EC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {sectionTab === 'gates' && <SprintQualityGatesPanel snapshot={snapshot} mode="overview" />}

        {sectionTab === 's4' && <SprintFourView snapshot={snapshot} />}

        {sectionTab === 's3' && <SprintThreeView snapshot={snapshot} />}

        {sectionTab === 's2' && <SprintTwoView snapshot={snapshot} />}

        {sectionTab === 's1' && <SprintOneView snapshot={snapshot} />}

        {sectionTab === 'wmpr' && <WorldMasterPlanReviewView snapshot={snapshot} />}

        {sectionTab === 's0' && <SprintZeroView snapshot={snapshot} />}

        {sectionTab === 'ai' && <AuditIntegralView snapshot={snapshot} />}

        {sectionTab === 'mi' && (
          <MasterIndexView snapshot={snapshot} onNavigateSection={setSectionTab} />
        )}

        {sectionTab === 'mdp' && <MasterDevPlanView snapshot={snapshot} />}

        {sectionTab === 'sm' && <StudioManualView snapshot={snapshot} />}

        {sectionTab === 'qa' && <QaLiveOpsBibleView snapshot={snapshot} />}

        {sectionTab === 'pr' && <ProductionBibleView snapshot={snapshot} />}

        {sectionTab === 'sim' && <SonicIdentityView snapshot={snapshot} />}

        {sectionTab === 'au' && <AudioBibleView snapshot={snapshot} />}

        {sectionTab === 'nb' && <NarrativeBibleView snapshot={snapshot} />}

        {sectionTab === 'ab' && <ArtBibleView snapshot={snapshot} />}

        {sectionTab === 'tb' && <TechnicalBibleView snapshot={snapshot} />}

        {sectionTab === 'gdb' && <GameDesignBibleView snapshot={snapshot} />}

        {sectionTab === 'liveops' && (
          <LiveOpsMasterPlanView snapshot={snapshot} mode="docs" />
        )}

        {sectionTab === 'systems' && (
          <>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-[#242B35]">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-amber-400">
                  {isEs ? 'Desacoplamiento por EventBus' : 'EventBus Decoupling'}
                </h2>
                <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                  {isEs
                    ? 'Los 23 gestores se comunican mediante eventos tipados síncronos (emit) y colas diferidas de fin de fotograma (queue), eliminando dependencias directas circulares.'
                    : 'All 23 managers communicate through typed synchronous events (emit) and deferred end-of-frame queues (queue), eliminating circular imports.'}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-amber-400">
                  {isEs ? 'Autoridad Multijugador Nativa' : 'Multiplayer-Ready Authority'}
                </h2>
                <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                  {isEs
                    ? 'Los sistemas de simulación implementan IReplicable y respetan NetworkAuthorityMode (LOCAL, HOST, CLIENT) para separar la lógica autoritativa de la interpolación.'
                    : 'Simulation managers implement IReplicable and honor NetworkAuthorityMode (LOCAL, HOST, CLIENT) to separate authoritative simulation from interpolation.'}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-amber-400">
                  {isEs ? 'Persistencia Modular (ISaveable)' : 'Modular Persistence (ISaveable)'}
                </h2>
                <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                  {isEs
                    ? 'SaveManager captura y restaura bloques versionados de cada participante registrado sin conocer los detalles internos de inventario, mundo o jugador.'
                    : 'SaveManager captures and restores versioned state blocks from registered participants without coupling to inventory, world, or player internals.'}
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                  {isEs ? 'Catálogo de Sistemas (23)' : 'System Catalog (23)'}
                </h2>
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
                  <button
                    type="button"
                    onClick={() => setPhaseFilter('ALL')}
                    className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                      phaseFilter === 'ALL'
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {isEs ? 'Todos' : 'All'}
                  </button>
                  {[
                    SystemInitPhase.FOUNDATION,
                    SystemInitPhase.PLATFORM,
                    SystemInitPhase.SIMULATION,
                    SystemInitPhase.DOMAIN,
                  ].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPhaseFilter(p)}
                      className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                        phaseFilter === p
                          ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                          : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                      }`}
                    >
                      {PHASE_LABELS[p][lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
                {filteredSystems.map((sys) => (
                  <div key={sys.id} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-3 space-y-1">
                      <div className="text-base font-semibold text-[#F5F7FA]">{sys.id}</div>
                      <div className="text-xs text-[#8B94A3]">
                        {PHASE_LABELS[sys.phase][lang]}
                      </div>
                      <div className="text-[11px] font-mono-tabular text-amber-400/90">
                        {sys.interfaces.join(' · ')}
                      </div>
                    </div>
                    <div className="lg:col-span-5 text-sm text-[#C7CFD9] leading-relaxed">
                      {sys.summary[lang]}
                    </div>
                    <div className="lg:col-span-4 text-xs text-[#8B94A3] leading-relaxed">
                      <span className="block font-semibold text-[#A3ACB9] mb-1">
                        {isEs ? 'Ampliación futura' : 'Future Expansion'}
                      </span>
                      {sys.futureExpansion[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {sectionTab === 'versions' && (
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Evolución de Versiones (v0.1 → MDP 1.0)' : 'Version Progression (v0.1 → MDP 1.0)'}
            </h2>
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {VERSION_HISTORY_ROADMAP.map((rel) => (
                <div key={rel.version} className="p-5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-sm font-semibold text-amber-400">
                      {rel.version} · {rel.codename[lang]}
                    </span>
                    <span className="text-xs font-mono-tabular text-[#8B94A3]">
                      {rel.systemsAddedOrUpdated.join(' · ')}
                    </span>
                  </div>
                  <p className="text-sm text-[#C7CFD9] leading-relaxed">{rel.summary[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {sectionTab === 'data' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                {isEs ? 'Tablas Registradas en DataManager' : 'DataManager Registered Tables'}
              </h2>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
                {registeredTables.map((tbl) => (
                  <button
                    key={tbl.tableId}
                    type="button"
                    onClick={() => setSelectedTableId(tbl.tableId)}
                    className={`px-3 py-1.5 rounded text-xs font-mono-tabular whitespace-nowrap cursor-pointer ${
                      selectedTableId === tbl.tableId
                        ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                        : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {tbl.tableId} ({tbl.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#0E1116] max-h-[460px] overflow-y-auto">
              {activeRecords.map(([id, record]) => (
                <div key={id} className="p-4 space-y-1.5">
                  <div className="text-xs font-mono-tabular font-semibold text-amber-400">
                    {id}
                  </div>
                  <pre className="text-xs font-mono-tabular text-[#B6C0CE] whitespace-pre-wrap break-words">
                    {JSON.stringify(record, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Real EventBus Audit Trail */}
        <section className="space-y-3 pt-4 border-t border-[#242B35]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs ? 'Registro real del EventBus' : 'Live EventBus Audit Log'}
            </h2>
            <span className="text-xs font-mono-tabular text-[#8B94A3]">
              {isEs ? 'Suscriptores activos' : 'Active listeners'}:{' '}
              {engine.eventBus.getListenerCount()}
            </span>
          </div>
          <div className="border border-[#242B35] rounded-lg bg-[#0E1116] max-h-64 overflow-y-auto divide-y divide-[#1D232C]">
            {auditEvents.map((ev) => (
              <div
                key={ev.id}
                className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-tabular"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#6F7887]">
                    {new Date(ev.timestamp).toLocaleTimeString()}
                  </span>
                  <span className="text-amber-400">{ev.event}</span>
                  {ev.queued && <span className="text-[#7D8694]">[queued]</span>}
                </div>
                <span className="text-[#9AA4B2] truncate max-w-xl">{ev.payloadSummary}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
