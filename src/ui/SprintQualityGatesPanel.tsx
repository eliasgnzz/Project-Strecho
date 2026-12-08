import React, { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  GovernedSprintId,
  QUALITY_GATE_CHARTER,
  QUALITY_GATE_DEFINITIONS,
  QualityGateVerdict,
  SPRINT_QUALITY_GATE_RECORDS,
} from '../docs/sprintQualityGates';
import {
  SprintGateEvaluationReport,
  evaluateAllSprintQualityGates,
  evaluateSprintQualityGates,
} from '../engine/quality/SprintQualityGates';
import { EngineSnapshot } from '../engine/useEngine';

interface SprintQualityGatesPanelProps {
  snapshot: EngineSnapshot;
  mode?: 'sprint' | 'overview';
  sprintId?: GovernedSprintId;
}

const VERDICT_TEXT_CLASS: Record<QualityGateVerdict, string> = {
  APROBADO: 'text-emerald-400',
  CONDICIONAL: 'text-amber-400',
  BLOQUEADO: 'text-rose-400',
};

const VERDICT_BORDER_CLASS: Record<QualityGateVerdict, string> = {
  APROBADO: 'border-emerald-600/40 bg-[#0E1512]',
  CONDICIONAL: 'border-amber-600/40 bg-[#17130C]',
  BLOQUEADO: 'border-rose-600/40 bg-[#190E11]',
};

export const SprintQualityGatesPanel: React.FC<SprintQualityGatesPanelProps> = ({
  snapshot,
  mode = 'sprint',
  sprintId = 'SPRINT_2',
}) => {
  const { engine, settings } = snapshot;
  const isEs = settings.language === 'es';

  const [selectedSprint, setSelectedSprint] = useState<GovernedSprintId>(sprintId);
  const [evalNonce, setEvalNonce] = useState(0);

  const activeSprintId = mode === 'sprint' ? sprintId : selectedSprint;

  const sectorKey = engine.playerManager.getState().currentSectorKey;
  const profileId = engine.worldStreamingManager.getBudgetUsage().profileId;

  const allReports = useMemo(() => {
    void evalNonce;
    return evaluateAllSprintQualityGates(engine, false);
  }, [engine, evalNonce, sectorKey, profileId]);

  const activeReport: SprintGateEvaluationReport = useMemo(() => {
    return allReports.find((r) => r.sprintId === activeSprintId) ?? allReports[allReports.length - 1];
  }, [allReports, activeSprintId]);

  const authoredRecords = useMemo(() => {
    return SPRINT_QUALITY_GATE_RECORDS.filter((r) => r.sprintId === activeSprintId);
  }, [activeSprintId]);

  const handleRunLiveAudit = () => {
    engine.audioManager.playUICue('confirm');
    if (mode === 'overview') {
      evaluateAllSprintQualityGates(engine, true);
    } else {
      evaluateSprintQualityGates(engine, activeSprintId, true);
    }
    setEvalNonce((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Executive Policy & Cross-Sprint Strip (Overview Mode) */}
      {mode === 'overview' && (
        <section className="p-5 sm:p-6 rounded-lg border border-[#242B35] bg-[#11151B] space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400">
                <span>{QUALITY_GATE_CHARTER.code}</span>
                <span aria-hidden="true">·</span>
                <span>4–5 Puertas Obligatorias (A–D S0–S2 · A–E S3+)</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8B94A3]">{QUALITY_GATE_CHARTER.precedenceAlignment}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FA] text-balance">
                {QUALITY_GATE_CHARTER.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                {QUALITY_GATE_CHARTER.rule}
              </p>
              <p className="text-xs text-amber-300/90 font-medium leading-relaxed">
                {QUALITY_GATE_CHARTER.permanentReusabilityRule}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunLiveAudit}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-[#0B0D10] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isEs ? 'Ejecutar Auditoría en Vivo' : 'Run Live Gate Audit'}</span>
            </button>
          </div>

          {/* Gate Standard Definitions (A–E) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-[#242B35]">
            {QUALITY_GATE_DEFINITIONS.map((def) => (
              <div
                key={def.gateId}
                className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2 text-xs"
              >
                <div className="font-mono-tabular text-amber-400 font-semibold">{def.title}</div>
                <p className="text-[#D5DCE6] leading-relaxed">{def.objective}</p>
                <div className="text-[11px] text-[#8B94A3] leading-relaxed">
                  {def.mandatoryRule}
                </div>
              </div>
            ))}
          </div>

          {/* Cross-Sprint Scorecard Switcher */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 pt-2 border-t border-[#242B35]">
            {allReports.map((rep) => {
              const isSelected = rep.sprintId === activeSprintId;
              return (
                <button
                  key={rep.sprintId}
                  type="button"
                  onClick={() => setSelectedSprint(rep.sprintId)}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'border-amber-500 bg-[#171C24]'
                      : 'border-[#242B35] bg-[#0B0D10] hover:bg-[#141921]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-400 font-semibold">{rep.sprintCode}</span>
                    <span className={`font-bold ${VERDICT_TEXT_CLASS[rep.overallVerdict]}`}>
                      {rep.overallVerdict} · {rep.passedGatesCount}/{rep.totalGatesCount} GATES
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{rep.sprintTitle}</div>
                  <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                    Sev-0: {rep.sev0Count} · Sev-1: {rep.sev1Count} · Eval: {rep.evaluationDurationMs} ms
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Active Sprint 4-Gate Certification Block */}
      <section
        className={`p-5 sm:p-6 rounded-lg border space-y-5 ${VERDICT_BORDER_CLASS[activeReport.overallVerdict]}`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#242B35] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#9AA4B2]">
              <span className="text-amber-400 font-semibold">{activeReport.sprintCode}</span>
              <span aria-hidden="true">·</span>
              <span>
                {activeReport.totalGatesCount === 5
                  ? 'Puertas de Calidad A–E'
                  : 'Puertas de Calidad A–D'}
              </span>
              <span aria-hidden="true">·</span>
              <span>Sev-0: {activeReport.sev0Count}</span>
              <span aria-hidden="true">·</span>
              <span>Sev-1: {activeReport.sev1Count}</span>
              <span aria-hidden="true">·</span>
              <span>Eval: {activeReport.evaluationDurationMs} ms</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              Certificación Oficial de Cierre — {activeReport.sprintTitle}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span
              className={`font-mono-tabular text-xs font-bold ${VERDICT_TEXT_CLASS[activeReport.overallVerdict]}`}
            >
              {activeReport.overallVerdict === 'APROBADO'
                ? `CERTIFICADO · ${activeReport.passedGatesCount}/${activeReport.totalGatesCount} GATES SUPERADOS`
                : `${activeReport.overallVerdict} · ${activeReport.passedGatesCount}/${activeReport.totalGatesCount} GATES`}
            </span>
            {mode === 'sprint' && (
              <button
                type="button"
                onClick={handleRunLiveAudit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-xs font-medium text-[#E6E8EC] whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEs ? 'Re-verificar Gates en Vivo' : 'Re-verify Live Gates'}</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Gate Detailed Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeReport.gates.map((liveGate) => {
            const authored = authoredRecords.find((r) => r.gateId === liveGate.gateId);
            return (
              <article
                key={liveGate.gateId}
                className="p-4 sm:p-5 rounded-lg border border-[#242B35] bg-[#11151B] space-y-4"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#1D232C] pb-3">
                  <div className="space-y-1">
                    <h4 className="font-display text-base font-bold text-[#F5F7FA]">
                      {liveGate.gateName}
                    </h4>
                    {authored && (
                      <p className="text-xs text-[#9AA4B2] leading-relaxed">{authored.summary}</p>
                    )}
                  </div>
                  <span
                    className={`font-mono-tabular text-xs font-bold whitespace-nowrap shrink-0 ${VERDICT_TEXT_CLASS[liveGate.verdict]}`}
                  >
                    {liveGate.verdict} ({liveGate.passedChecks}/{liveGate.totalChecks})
                  </span>
                </div>

                {/* Live Runtime Verifications */}
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-amber-400">
                    {isEs ? 'Comprobaciones Ejecutadas en Motor' : 'Live Engine Checks'}
                  </div>
                  <div className="divide-y divide-[#1D232C] border border-[#1D232C] rounded bg-[#0B0D10] text-xs">
                    {liveGate.checks.map((chk) => (
                      <div
                        key={chk.id}
                        className="px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                      >
                        <div className="space-y-0.5">
                          <div className="text-[#E6E8EC] font-medium">{chk.label}</div>
                          <div className="text-[11px] font-mono-tabular text-[#7D8694]">
                            Umbral: {chk.threshold}
                          </div>
                        </div>
                        <div className="font-mono-tabular text-right shrink-0">
                          <div
                            className={`font-semibold ${
                              chk.passed ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {chk.passed ? 'PASS' : 'FAIL'} · {chk.measuredValue}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Authored Gate Evidence by Dimension */}
                {authored && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] pt-1">
                    {authored.gateId === 'GATE_A' && (
                      <>
                        <EvidenceBox
                          title="Criterios de Aceptación"
                          body={authored.criteria.join(' · ')}
                        />
                        <EvidenceBox
                          title="Firmas de Responsables"
                          body={authored.signedBy.join(' · ')}
                        />
                      </>
                    )}
                    {authored.gateId === 'GATE_B' &&
                      (authored.sprintId === 'SPRINT_3' || authored.sprintId === 'SPRINT_4' ? (
                        <>
                          <EvidenceBox
                            title="Criterios Arquitectura & Reutilización"
                            body={authored.criteria.join(' · ')}
                          />
                          <EvidenceBox
                            title="Firmas de Responsables"
                            body={authored.signedBy.join(' · ')}
                          />
                        </>
                      ) : (
                        <>
                          <EvidenceBox
                            title="CPU & GPU Presupuestos"
                            body={`${authored.budgetsVerified.cpuBudget} · ${authored.budgetsVerified.gpuBudget}`}
                          />
                          <EvidenceBox
                            title="Memoria & Red Presupuestos"
                            body={`${authored.budgetsVerified.memoryBudget} · ${authored.budgetsVerified.networkBudget}`}
                          />
                        </>
                      ))}
                    {authored.gateId === 'GATE_C' &&
                      (authored.sprintId === 'SPRINT_3' || authored.sprintId === 'SPRINT_4' ? (
                        <>
                          <EvidenceBox
                            title="CPU & GPU Presupuestos"
                            body={`${authored.budgetsVerified.cpuBudget} · ${authored.budgetsVerified.gpuBudget}`}
                          />
                          <EvidenceBox
                            title="Memoria & Red Presupuestos"
                            body={`${authored.budgetsVerified.memoryBudget} · ${authored.budgetsVerified.networkBudget}`}
                          />
                        </>
                      ) : (
                        <>
                          <EvidenceBox
                            title="Control Sev-0 / Sev-1"
                            body={`Sev-0: ${authored.qaMetrics.sev0Open} · Sev-1: ${authored.qaMetrics.sev1Open}`}
                          />
                          <EvidenceBox
                            title="Suites Clave Superadas"
                            body={authored.qaMetrics.keySuitesPassed}
                          />
                        </>
                      ))}
                    {authored.gateId === 'GATE_D' &&
                      (authored.sprintId === 'SPRINT_3' || authored.sprintId === 'SPRINT_4' ? (
                        <>
                          <EvidenceBox
                            title="Control Sev-0 / Sev-1"
                            body={`Sev-0: ${authored.qaMetrics.sev0Open} · Sev-1: ${authored.qaMetrics.sev1Open}`}
                          />
                          <EvidenceBox
                            title="Suites Clave Superadas"
                            body={authored.qaMetrics.keySuitesPassed}
                          />
                        </>
                      ) : (
                        <>
                          <EvidenceBox
                            title="Biblias 1–8 & WMP 1.0"
                            body={`${authored.compatibilityChecks.biblesRank1To8} · ${authored.compatibilityChecks.worldMasterPlan}`}
                          />
                          <EvidenceBox
                            title="MDP 1.0 & Sistemas Previos"
                            body={`${authored.compatibilityChecks.masterDevPlan} · ${authored.compatibilityChecks.priorSystemsIntact}`}
                          />
                        </>
                      ))}
                    {authored.gateId === 'GATE_E' && (
                      <>
                        <EvidenceBox
                          title="Biblias 1–8 & WMP 1.0"
                          body={`${authored.compatibilityChecks.biblesRank1To8} · ${authored.compatibilityChecks.worldMasterPlan}`}
                        />
                        <EvidenceBox
                          title="MDP 1.0 & Sprints Previos"
                          body={`${authored.compatibilityChecks.masterDevPlan} · ${authored.compatibilityChecks.priorSystemsIntact}`}
                        />
                      </>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const EvidenceBox: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div className="p-2.5 rounded border border-[#1E242D] bg-[#0B0D10] space-y-1">
    <div className="font-semibold text-[#A3ACB9]">{title}</div>
    <div className="text-[#C7CFD9] leading-relaxed">{body}</div>
  </div>
);
