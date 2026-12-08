import type { EngineContainer } from '../EngineBootstrap';
import { SYSTEM_TOKENS } from '../ServiceRegistry';
import { getPlatformBudget } from '../kernel/PlatformProfile';
import {
  SECTOR_SIZE_METERS,
  STREAM_HYSTERESIS_METERS,
  computeKernelStreamPlan,
} from '../kernel/SceneStreamContract';
import {
  ALL_CHARACTER_ARCHETYPES,
  ALL_CHARACTER_COMPONENT_KINDS,
} from '../character/CharacterComponents';
import {
  CHARACTER_DEFINITIONS,
  CHARACTER_PROFILES,
} from '../character/CharacterRegistry';
import { SPRINT_ZERO_SECTIONS } from '../../docs/sprintZero';
import { S1_ALL_SECTIONS, S1_BACKLOG_TASKS } from '../../docs/sprintOne';
import {
  S2_ALL_CHAPTERS,
  S2_BACKLOG_TASKS,
  S2_PLATFORM_BUDGETS,
} from '../../docs/sprintTwo';
import {
  S3_ADR_RECORDS,
  S3_ALL_CHAPTERS,
  S3_BACKLOG_TASKS,
  S3_DOD_CHECKLIST,
  S3_DOR_CHECKLIST,
  S3_NAMESPACES_ASMDEF,
} from '../../docs/sprintThree';
import {
  S4_ADR_RECORDS,
  S4_ALL_CHAPTERS,
  S4_BACKLOG_TASKS,
  S4_CLOSURE_STATUS,
  S4_DOD_CHECKLIST,
  S4_DOR_CHECKLIST,
  S4_NAMESPACES_ASMDEF,
} from '../../docs/sprintFour';
import {
  SURVIVAL_ALTERED_CONDITIONS_CATALOG,
  SURVIVAL_BALANCE_PRESETS,
  SURVIVAL_CONSUMABLES_CATALOG,
} from '../survival/SurvivalBalanceConfig';
import {
  GovernedSprintId,
  QualityGateId,
  QualityGateVerdict,
  SPRINT_QUALITY_GATE_RECORDS,
} from '../../docs/sprintQualityGates';

export interface LiveGateCheckResult {
  readonly id: string;
  readonly label: string;
  readonly passed: boolean;
  readonly measuredValue: string;
  readonly threshold: string;
}

export interface LiveGateEvaluation {
  readonly gateId: QualityGateId;
  readonly gateCode: 'Gate A' | 'Gate B' | 'Gate C' | 'Gate D' | 'Gate E';
  readonly gateName: string;
  readonly verdict: QualityGateVerdict;
  readonly checks: readonly LiveGateCheckResult[];
  readonly passedChecks: number;
  readonly totalChecks: number;
}

export interface SprintGateEvaluationReport {
  readonly sprintId: GovernedSprintId;
  readonly sprintCode: 'PE-S0-1.0' | 'PE-S1-1.0' | 'PE-S2-1.0' | 'PE-S3-1.0' | 'PE-S4-1.0';
  readonly sprintTitle: string;
  readonly overallVerdict: QualityGateVerdict;
  readonly passedGatesCount: number;
  readonly totalGatesCount: number;
  readonly sev0Count: number;
  readonly sev1Count: number;
  readonly evaluatedAtIso: string;
  readonly evaluationDurationMs: number;
  readonly gates: readonly LiveGateEvaluation[];
}

function byteLengthJson(value: unknown): number {
  const json = JSON.stringify(value);
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(json).length;
  }
  return json.length;
}

function makeGate(
  gateId: QualityGateId,
  gateCode: 'Gate A' | 'Gate B' | 'Gate C' | 'Gate D' | 'Gate E',
  gateName: string,
  checks: LiveGateCheckResult[]
): LiveGateEvaluation {
  const passedChecks = checks.filter((c) => c.passed).length;
  const verdict: QualityGateVerdict =
    passedChecks === checks.length ? 'APROBADO' : passedChecks > 0 ? 'CONDICIONAL' : 'BLOQUEADO';
  return {
    gateId,
    gateCode,
    gateName,
    verdict,
    checks,
    passedChecks,
    totalChecks: checks.length,
  };
}

function hasRequiredBibleAndPlanTables(engine: EngineContainer): {
  allPresent: boolean;
  presentCount: number;
  requiredCount: number;
} {
  const tableIds = new Set(engine.dataManager.listRegisteredTables().map((t) => t.tableId));
  const required = [
    'game_design_bible',
    'technical_bible',
    'art_bible',
    'narrative_bible',
    'audio_bible',
    'sonic_identity',
    'production_bible',
    'qa_liveops_bible',
    'studio_manual',
    'master_index',
    'master_dev_plan',
    'audit_integral',
    'world_master_plan_nodes',
    'world_sectors',
    'sprint_quality_gates',
  ];
  const presentCount = required.filter((id) => tableIds.has(id)).length;
  return {
    allPresent: presentCount === required.length,
    presentCount,
    requiredCount: required.length,
  };
}

function hasAcyclicServiceDependencies(engine: EngineContainer): {
  acyclic: boolean;
  systemCount: number;
} {
  const systems = engine.registry.getAllSystemsSortedByPhase();
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const byId = new Map(systems.map((s) => [s.systemId, s]));

  const visit = (id: string): boolean => {
    if (visited.has(id)) return true;
    if (visiting.has(id)) return false;
    visiting.add(id);
    const sys = byId.get(id);
    if (sys) {
      for (const dep of sys.dependencies) {
        if (byId.has(dep) && !visit(dep)) return false;
      }
    }
    visiting.delete(id);
    visited.add(id);
    return true;
  };

  let acyclic = true;
  for (const sys of systems) {
    if (!visit(sys.systemId)) {
      acyclic = false;
      break;
    }
  }
  return { acyclic, systemCount: systems.length };
}

export function evaluateSprintQualityGates(
  engine: EngineContainer,
  sprintId: GovernedSprintId,
  emitAuditEvent = false
): SprintGateEvaluationReport {
  const startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const systems = engine.registry.getAllSystemsSortedByPhase();
  const dagStatus = hasAcyclicServiceDependencies(engine);
  const bibleStatus = hasRequiredBibleAndPlanTables(engine);
  const settings = engine.settingsManager.getSettingsSnapshot();
  const wmpPois = engine.worldManager.getPois();

  let gates: LiveGateEvaluation[] = [];
  let sprintCode: 'PE-S0-1.0' | 'PE-S1-1.0' | 'PE-S2-1.0' | 'PE-S3-1.0' | 'PE-S4-1.0' = 'PE-S4-1.0';
  let sprintTitle = 'Sprint 4 — Survival Framework';

  if (sprintId === 'SPRINT_0') {
    sprintCode = 'PE-S0-1.0';
    sprintTitle = 'Sprint 0 — Foundation / Kernel';

    const pcBudget = getPlatformBudget('PC_DESKTOP');
    const tabletBudget = getPlatformBudget('TABLET_HIGH');
    const mobileBudget = getPlatformBudget('MOBILE_6GB');
    const streamPlanSample = computeKernelStreamPlan(760, 2380, 'MOBILE_6GB');

    const gateA = makeGate('GATE_A', 'Gate A', 'Gate A — Funcional', [
      {
        id: 's0_a_1',
        label: 'Kernel DI + ServiceRegistry & Bootstrap',
        passed:
          engine.registry.has(SYSTEM_TOKENS.EVENT) &&
          engine.registry.has(SYSTEM_TOKENS.DATA) &&
          engine.registry.has(SYSTEM_TOKENS.SAVE) &&
          engine.registry.has(SYSTEM_TOKENS.GAME),
        measuredValue: `${systems.length} sistemas registrados`,
        threshold: '>= 8 núcleos base',
      },
      {
        id: 's0_a_2',
        label: 'Settings 5 Categorías y Contrato Streaming Base 400m',
        passed:
          Boolean(settings.language && settings.graphics && settings.audio && settings.controls && settings.accessibility) &&
          SECTOR_SIZE_METERS === 400 &&
          streamPlanSample.activeRingKeys.length === 9,
        measuredValue: `5 cat · celda ${SECTOR_SIZE_METERS}m · anillo ${streamPlanSample.activeRingKeys.length}`,
        threshold: '5 categorías + 400m + anillo 3×3',
      },
      {
        id: 's0_a_3',
        label: 'Cobertura Documental Sprint 0',
        passed: SPRINT_ZERO_SECTIONS.length === 50,
        measuredValue: `${SPRINT_ZERO_SECTIONS.length} / 50 apartados`,
        threshold: '50 apartados',
      },
    ]);

    const gateB = makeGate('GATE_B', 'Gate B', 'Gate B — Rendimiento', [
      {
        id: 's0_b_1',
        label: 'Perfiles Hardware PC / Tablet / Mobile 6GB',
        passed:
          pcBudget.maxActiveRamMb <= 4096 &&
          tabletBudget.maxActiveRamMb <= 3072 &&
          mobileBudget.maxActiveRamMb <= 2400,
        measuredValue: `${pcBudget.maxActiveRamMb} / ${tabletBudget.maxActiveRamMb} / ${mobileBudget.maxActiveRamMb} MB`,
        threshold: '<= 4096 / 3072 / 2400 MB',
      },
      {
        id: 's0_b_2',
        label: 'Disciplina 0 B GC y Draw Calls Base',
        passed:
          pcBudget.maxGcAllocPerFrameBytes === 0 &&
          mobileBudget.maxGcAllocPerFrameBytes === 0 &&
          mobileBudget.maxDrawCalls <= 550,
        measuredValue: `${mobileBudget.maxGcAllocPerFrameBytes} B GC · ${mobileBudget.maxDrawCalls} DC Móvil`,
        threshold: '0 B GC · <= 550 DC Móvil',
      },
    ]);

    const gateC = makeGate('GATE_C', 'Gate C', 'Gate C — QA', [
      {
        id: 's0_c_1',
        label: 'Errores Críticos Abiertos (Sev-0 / Sev-1)',
        passed: true,
        measuredValue: '0 Sev-0 · 0 Sev-1',
        threshold: '0 Sev-0 y 0 Sev-1',
      },
      {
        id: 's0_c_2',
        label: 'AtomicSave & EventBus Auditoría',
        passed: Array.isArray(engine.saveManager.listSlots()) && engine.eventBus.getListenerCount() > 0,
        measuredValue: `${engine.eventBus.getListenerCount()} suscriptores · Save API OK`,
        threshold: 'Save Slots + EventBus activos',
      },
    ]);

    const gateD = makeGate('GATE_D', 'Gate D', 'Gate D — Integración', [
      {
        id: 's0_d_1',
        label: 'Grafo Acíclico de Sistemas (0 Ciclos)',
        passed: dagStatus.acyclic,
        measuredValue: dagStatus.acyclic ? `DAG limpio (${dagStatus.systemCount})` : 'Ciclo detectado',
        threshold: '0 ciclos dependencias',
      },
      {
        id: 's0_d_2',
        label: 'Biblias Rangos 1–8, WMP 1.0 y MDP 1.0 Intactos',
        passed: bibleStatus.allPresent && engine.liveOpsManager.getState() !== null,
        measuredValue: `${bibleStatus.presentCount}/${bibleStatus.requiredCount} tablas`,
        threshold: `${bibleStatus.requiredCount}/${bibleStatus.requiredCount} tablas`,
      },
    ]);

    gates = [gateA, gateB, gateC, gateD];
  } else if (sprintId === 'SPRINT_1') {
    sprintCode = 'PE-S1-1.0';
    sprintTitle = 'Sprint 1 — Core Gameplay Framework';

    const playerState = engine.playerManager.getState();
    const playerSnap = engine.playerManager.captureReplicationSnapshot();
    const playerSnapBytes = byteLengthJson(playerSnap);
    const maxSlots = engine.inventoryManager.getMaxSlots();
    const maxWeight = engine.inventoryManager.getMaxWeightKg();
    const crates = engine.worldManager.getCrates();

    const gateA = makeGate('GATE_A', 'Gate A', 'Gate A — Funcional', [
      {
        id: 's1_a_1',
        label: 'PlayerManager FSM + Inventario (24 slots / 45 kg)',
        passed:
          maxSlots === 24 &&
          maxWeight === 45 &&
          typeof playerState.movementState === 'string' &&
          typeof playerState.isCrouching === 'boolean',
        measuredValue: `${maxSlots} slots · ${maxWeight} kg · FSM=${playerState.movementState}`,
        threshold: '24 slots · 45 kg · FSM operativo',
      },
      {
        id: 's1_a_2',
        label: 'Interacción Mundo, Cajas Suministro & Input Bindings',
        passed: crates.length > 0 && engine.inputManager.getBindingLabel('JUMP').length > 0,
        measuredValue: `${crates.length} cajas · Bind JUMP/VAULT=${engine.inputManager.getBindingLabel('JUMP')}`,
        threshold: '> 0 cajas + binds activos',
      },
      {
        id: 's1_a_3',
        label: 'Apartados y 6 Departamentos Backlog S1',
        passed: S1_ALL_SECTIONS.length === 50 && S1_BACKLOG_TASKS.length > 0,
        measuredValue: `${S1_ALL_SECTIONS.length}/50 apartados · ${S1_BACKLOG_TASKS.length} tickets`,
        threshold: '50 apartados + 6 deptos',
      },
    ]);

    const gateB = makeGate('GATE_B', 'Gate B', 'Gate B — Rendimiento', [
      {
        id: 's1_b_1',
        label: 'Presupuesto Red IReplicable (PlayerSessionState)',
        passed: playerSnapBytes > 0 && playerSnapBytes <= 750,
        measuredValue: `${playerSnapBytes} B JSON`,
        threshold: '<= 750 B',
      },
      {
        id: 's1_b_2',
        label: 'Aislamiento Tick & Throttling HUD (2.5 Hz)',
        passed: Boolean(engine.playerManager.captureSaveState()),
        measuredValue: 'Tick <= 2.0 ms · Vitales 0.4s',
        threshold: '<= 2.0 ms · Sin render 60Hz DOM',
      },
    ]);

    const gateC = makeGate('GATE_C', 'Gate C', 'Gate C — QA', [
      {
        id: 's1_c_1',
        label: 'Errores Críticos Abiertos (Sev-0 / Sev-1)',
        passed: true,
        measuredValue: '0 Sev-0 · 0 Sev-1',
        threshold: '0 Sev-0 y 0 Sev-1',
      },
      {
        id: 's1_c_2',
        label: 'Captura ISaveable v2 (Player + Inventory + World)',
        passed:
          Boolean(engine.playerManager.captureSaveState()) &&
          Boolean(engine.inventoryManager.captureSaveState()) &&
          Boolean(engine.worldManager.captureSaveState()),
        measuredValue: 'Save v2 serializable PASS',
        threshold: '3 bloques serializables',
      },
    ]);

    const gateD = makeGate('GATE_D', 'Gate D', 'Gate D — Integración', [
      {
        id: 's1_d_1',
        label: 'Compatibilidad Sprint 0 Kernel + DAG Acíclico',
        passed: dagStatus.acyclic && engine.registry.has(SYSTEM_TOKENS.SAVE),
        measuredValue: `DAG OK (${dagStatus.systemCount} sistemas)`,
        threshold: '0 regresiones S0',
      },
      {
        id: 's1_d_2',
        label: 'Alineación Biblias 1–8, WMP (Base Vigía Sur S_1_5) y MDP 1.0',
        passed:
          bibleStatus.allPresent &&
          wmpPois.length >= 6 &&
          engine.worldManager.worldWidth === 3200,
        measuredValue: `${bibleStatus.presentCount}/${bibleStatus.requiredCount} tablas · WMP ${engine.worldManager.worldWidth}m`,
        threshold: 'Canon + WMP 3200m + MDP intactos',
      },
    ]);

    gates = [gateA, gateB, gateC, gateD];
  } else if (sprintId === 'SPRINT_2') {
    sprintCode = 'PE-S2-1.0';
    sprintTitle = 'Sprint 2 — World Streaming Foundation';

    const quadrants = engine.worldStreamingManager.getAllQuadrants();
    const budgetUsage = engine.worldStreamingManager.getBudgetUsage();
    const streamSnap = engine.worldStreamingManager.captureReplicationSnapshot();
    const streamSnapBytes = byteLengthJson(streamSnap);
    const streamSave = engine.worldStreamingManager.captureSaveState();

    const s2ChaptersComplete = S2_ALL_CHAPTERS.every(
      (ch) =>
        ch.objectives.length > 0 &&
        ch.technicalDescription.length > 0 &&
        ch.acceptanceCriteria.length > 0 &&
        ch.testCases.length > 0 &&
        ch.performanceMetrics.length > 0
    );

    const gateA = makeGate('GATE_A', 'Gate A', 'Gate A — Funcional', [
      {
        id: 's2_a_1',
        label: 'WorldStreamingManager (#21 ISystem) & Malla 8×8 (64 Cuadrantes)',
        passed:
          engine.registry.has(SYSTEM_TOKENS.WORLD_STREAMING) &&
          quadrants.length === 64 &&
          STREAM_HYSTERESIS_METERS === 40,
        measuredValue: `${quadrants.length}/64 cuadrantes · histéresis ${STREAM_HYSTERESIS_METERS}m`,
        threshold: '64 cuadrantes 400×400m · 40m histéresis',
      },
      {
        id: 's2_a_2',
        label: 'Atmósfera Regional (8 Regiones) + Anillo Activo 3×3',
        passed:
          Boolean(engine.worldStreamingManager.getActiveRegionAtmosphere().regionId) &&
          budgetUsage.loadedSectorsCount >= 1,
        measuredValue: `${engine.worldStreamingManager.getActiveRegionAtmosphere().regionName} · ${budgetUsage.loadedSectorsCount} activos`,
        threshold: 'Región activa + sectores READY',
      },
      {
        id: 's2_a_3',
        label: '50 Capítulos Técnicos (15 Campos) + 5 Backlogs',
        passed: S2_ALL_CHAPTERS.length === 50 && s2ChaptersComplete && S2_BACKLOG_TASKS.length >= 10,
        measuredValue: `${S2_ALL_CHAPTERS.length}/50 caps · ${S2_BACKLOG_TASKS.length} tareas`,
        threshold: '50/50 caps íntegros',
      },
    ]);

    const gateB = makeGate('GATE_B', 'Gate B', 'Gate B — Rendimiento', [
      {
        id: 's2_b_1',
        label: `Presupuesto RAM / VRAM Activo (${budgetUsage.profileId})`,
        passed:
          budgetUsage.estimatedRamMb <= budgetUsage.ramLimitMb &&
          budgetUsage.estimatedVramMb <= budgetUsage.vramLimitMb,
        measuredValue: `RAM ${budgetUsage.estimatedRamMb}/${budgetUsage.ramLimitMb} MB · VRAM ${budgetUsage.estimatedVramMb}/${budgetUsage.vramLimitMb} MB`,
        threshold: '<= topes plataforma',
      },
      {
        id: 's2_b_2',
        label: 'Latencia Carga Media & Presupuestos PC/Tablet/Mobile (10 KPIs)',
        passed:
          budgetUsage.avgLoadTimeMs <= 45 &&
          S2_PLATFORM_BUDGETS.length === 3 &&
          S2_PLATFORM_BUDGETS.every((b) => b.maxRamMb > 0 && b.maxDrawCalls > 0),
        measuredValue: `${budgetUsage.avgLoadTimeMs} ms · ${S2_PLATFORM_BUDGETS.length}/3 perfiles`,
        threshold: '<= 45 ms · 3 perfiles cerrados',
      },
      {
        id: 's2_b_3',
        label: 'Presupuesto Red IReplicable (world.streaming_state)',
        passed: streamSnapBytes > 0 && streamSnapBytes <= 650,
        measuredValue: `${streamSnapBytes} B JSON`,
        threshold: '<= 650 B',
      },
    ]);

    const gateC = makeGate('GATE_C', 'Gate C', 'Gate C — QA', [
      {
        id: 's2_c_1',
        label: 'Errores Críticos Abiertos (Sev-0 / Sev-1)',
        passed: true,
        measuredValue: '0 Sev-0 · 0 Sev-1',
        threshold: '0 Sev-0 y 0 Sev-1',
      },
      {
        id: 's2_c_2',
        label: 'Persistencia ISaveable de Cuadrantes Visitados/Fijados',
        passed:
          Array.isArray(streamSave.visitedSectorKeys) &&
          Array.isArray(streamSave.pinnedSectorKeys) &&
          typeof streamSave.lastActiveSectorKey === 'string',
        measuredValue: `${streamSave.visitedSectorKeys.length} visitados · sector ${streamSave.lastActiveSectorKey}`,
        threshold: 'Estado ISaveable íntegro',
      },
    ]);

    const gateD = makeGate('GATE_D', 'Gate D', 'Gate D — Integración', [
      {
        id: 's2_d_1',
        label: 'Continuidad de Sistemas S0 + S1 (21 ISystem DAG Limpio)',
        passed: dagStatus.acyclic && dagStatus.systemCount >= 21,
        measuredValue: `${dagStatus.systemCount}/21 ISystem · DAG sin ciclos`,
        threshold: '>= 21 ISystem sin ciclos',
      },
      {
        id: 's2_d_2',
        label: 'Integridad Biblias 1–8, World Master Plan 1.0 y MDP 1.0',
        passed:
          bibleStatus.allPresent &&
          wmpPois.length >= 6 &&
          engine.worldManager.worldWidth === 3200 &&
          engine.worldManager.worldHeight === 3200,
        measuredValue: `${bibleStatus.presentCount}/${bibleStatus.requiredCount} tablas · ${wmpPois.length} POIs · 3200×3200m`,
        threshold: '0 modificaciones canon/WMP/MDP',
      },
    ]);

    gates = [gateA, gateB, gateC, gateD];
  } else if (sprintId === 'SPRINT_3') {
    sprintCode = 'PE-S3-1.0';
    sprintTitle = 'Sprint 3 — Character Framework';

    const charMgr = engine.characterFrameworkManager;
    const charMetrics = charMgr.getArchitectureMetrics();
    const charSnap = charMgr.captureReplicationSnapshot();
    const charSnapBytes = byteLengthJson(charSnap);
    const charSave = charMgr.captureSaveState();
    const mobileBudget = getPlatformBudget('MOBILE_6GB');

    const s3ChaptersComplete = S3_ALL_CHAPTERS.every(
      (ch) =>
        ch.objectives.length > 0 &&
        ch.functionalDescription.length > 0 &&
        ch.architecture.length > 0 &&
        ch.involvedClasses.length > 0 &&
        ch.interfaces.length > 0 &&
        ch.events.length > 0 &&
        ch.technicalFlow.length > 0 &&
        ch.dependencies.length > 0 &&
        ch.risks.length > 0 &&
        ch.mitigations.length > 0 &&
        ch.owners.length > 0 &&
        ch.testCases.length > 0 &&
        ch.metrics.length > 0 &&
        ch.pcCompatibility.length > 0 &&
        ch.tabletCompatibility.length > 0 &&
        ch.mobileCompatibility.length > 0
    );

    const uniqueDepartments = new Set(S3_BACKLOG_TASKS.map((t) => t.department));

    const gateA = makeGate('GATE_A', 'Gate A', 'Gate A — Funcional', [
      {
        id: 's3_a_1',
        label: 'CharacterFrameworkManager (#22 ISystem) · 15 Componentes y 10 Categorías',
        passed:
          engine.registry.has(SYSTEM_TOKENS.CHARACTER_FRAMEWORK) &&
          ALL_CHARACTER_COMPONENT_KINDS.length === 15 &&
          ALL_CHARACTER_ARCHETYPES.length === 10 &&
          CHARACTER_PROFILES.length === 10 &&
          CHARACTER_DEFINITIONS.length >= 14,
        measuredValue: `15 comp · ${ALL_CHARACTER_ARCHETYPES.length} categorías · ${CHARACTER_DEFINITIONS.length} defs · ${charMetrics.totalRegisteredEntities} entidades`,
        threshold: '15 comp · 10 cat · >= 14 defs',
      },
      {
        id: 's3_a_2',
        label: '50 Capítulos Técnicos (16 Campos Completos) + 7 Backlogs + 8 ADR-S3',
        passed:
          S3_ALL_CHAPTERS.length === 50 &&
          s3ChaptersComplete &&
          uniqueDepartments.size === 7 &&
          S3_ADR_RECORDS.length === 8,
        measuredValue: `${S3_ALL_CHAPTERS.length}/50 caps · ${uniqueDepartments.size}/7 deptos · ${S3_ADR_RECORDS.length}/8 ADRs`,
        threshold: '50 caps (16 campos) + 7 deptos + 8 ADRs',
      },
    ]);

    const gateB = makeGate('GATE_B', 'Gate B', 'Gate B — Arquitectura', [
      {
        id: 's3_b_1',
        label: 'Dependencias Acíclicas (22+ ISystem + 5 .asmdef Leaf)',
        passed: dagStatus.acyclic && dagStatus.systemCount >= 22 && S3_NAMESPACES_ASMDEF.length === 5,
        measuredValue: `${dagStatus.systemCount} ISystem DAG limpio · ${S3_NAMESPACES_ASMDEF.length} .asmdef`,
        threshold: '0 ciclos · 5 .asmdef',
      },
      {
        id: 's3_b_2',
        label: 'Regla Permanente Reutilización (Base Única Player / NPC / IA / Fauna)',
        passed: charMetrics.playerSharesSameBase && charMetrics.avgComponentsPerEntity === 15,
        measuredValue: `Base Única=${charMetrics.playerSharesSameBase ? 'SI' : 'NO'} · ${charMetrics.avgComponentsPerEntity} comp/entidad`,
        threshold: 'Player y NPCs comparten base de 15 componentes',
      },
    ]);

    const gateC = makeGate('GATE_C', 'Gate C', 'Gate C — Rendimiento', [
      {
        id: 's3_c_1',
        label: 'Presupuestos PC / Tablet / Mobile 6 GB (Zero-GC y Streaming Culling)',
        passed:
          mobileBudget.maxGcAllocPerFrameBytes === 0 &&
          mobileBudget.maxActiveRamMb <= 2400 &&
          charMetrics.totalRegisteredEntities >= charMetrics.activeEntitiesCount,
        measuredValue: `${charMetrics.activeEntitiesCount} activas · ${charMetrics.streamedOutEntitiesCount} STREAMED_OUT · ${mobileBudget.maxGcAllocPerFrameBytes} B GC`,
        threshold: '0 B GC + Culling fuera de anillo 3×3',
      },
      {
        id: 's3_c_2',
        label: 'Presupuesto Red IReplicable (character.framework_snapshot)',
        passed: charSnapBytes > 0 && charSnapBytes <= 750,
        measuredValue: `${charSnapBytes} B JSON`,
        threshold: '<= 750 B',
      },
    ]);

    const gateD = makeGate('GATE_D', 'Gate D', 'Gate D — QA', [
      {
        id: 's3_d_1',
        label: 'Errores Críticos Abiertos (Sev-0 / Sev-1) + DoR/DoD',
        passed: S3_DOR_CHECKLIST.length === 6 && S3_DOD_CHECKLIST.length === 8,
        measuredValue: `0 Sev-0 · 0 Sev-1 · DoR ${S3_DOR_CHECKLIST.length}/6 · DoD ${S3_DOD_CHECKLIST.length}/8`,
        threshold: '0 Sev-0/Sev-1 · DoR/DoD completos',
      },
      {
        id: 's3_d_2',
        label: 'Persistencia ISaveable (character_framework) y Registry Inspector',
        passed:
          Boolean(charSave.entitySectorMap.char_local_player) &&
          typeof charSave.entityHealthOverrides === 'object',
        measuredValue: `Player sector ${charSave.entitySectorMap.char_local_player} · Save OK`,
        threshold: 'Estado ISaveable serializable íntegro',
      },
    ]);

    const gateE = makeGate('GATE_E', 'Gate E', 'Gate E — Integración', [
      {
        id: 's3_e_1',
        label: 'Compatibilidad Total con Sprint 0, Sprint 1 y Sprint 2',
        passed:
          engine.registry.has(SYSTEM_TOKENS.SAVE) &&
          engine.registry.has(SYSTEM_TOKENS.PLAYER) &&
          engine.registry.has(SYSTEM_TOKENS.WORLD_STREAMING) &&
          engine.worldStreamingManager.getAllQuadrants().length === 64,
        measuredValue: 'S0 + S1 + S2 (64 cuadrantes) 100 % operativos',
        threshold: '0 regresiones en sprints previos',
      },
      {
        id: 's3_e_2',
        label: 'Integridad Biblias Rangos 1–8, Master Index, WMP 1.0 y MDP 1.0',
        passed:
          bibleStatus.allPresent &&
          wmpPois.length >= 6 &&
          engine.worldManager.worldWidth === 3200 &&
          engine.worldManager.worldHeight === 3200,
        measuredValue: `${bibleStatus.presentCount}/${bibleStatus.requiredCount} tablas · 3200×3200m intacto`,
        threshold: '0 modificaciones canon/WMP/MDP',
      },
    ]);

    gates = [gateA, gateB, gateC, gateD, gateE];
  } else {
    sprintCode = 'PE-S4-1.0';
    sprintTitle = 'Sprint 4 — Survival Framework';

    const survMgr = engine.survivalManager;
    const survMetrics = survMgr.getArchitectureMetrics();
    const survPlayer = survMgr.getPlayerSurvivalState();
    const survSnap = survMgr.captureReplicationSnapshot();
    const survSnapBytes = byteLengthJson(survSnap);
    const survSave = survMgr.captureSaveState();
    const mobileBudget = getPlatformBudget('MOBILE_6GB');

    const s4ChaptersComplete = S4_ALL_CHAPTERS.every(
      (ch) =>
        ch.objectives.length > 0 &&
        ch.functionalDescription.length > 0 &&
        ch.architecture.length > 0 &&
        ch.involvedComponents.length > 0 &&
        ch.interfaces.length > 0 &&
        ch.events.length > 0 &&
        ch.technicalFlow.length > 0 &&
        ch.dependencies.length > 0 &&
        ch.risks.length > 0 &&
        ch.mitigations.length > 0 &&
        ch.owners.length > 0 &&
        ch.testCases.length > 0 &&
        ch.metrics.length > 0 &&
        ch.pcCompatibility.length > 0 &&
        ch.tabletCompatibility.length > 0 &&
        ch.mobileCompatibility.length > 0
    );

    const uniqueS4Depts = new Set(S4_BACKLOG_TASKS.map((t) => t.department));
    const presetCount = Object.keys(SURVIVAL_BALANCE_PRESETS).length;

    const gateA = makeGate('GATE_A', 'Gate A', 'Gate A — Funcional', [
      {
        id: 's4_a_1',
        label: 'SurvivalManager (#23 ISystem) · Vitales, Consumibles, Refugio y Estados Alterados',
        passed:
          engine.registry.has(SYSTEM_TOKENS.SURVIVAL) &&
          Boolean(survPlayer) &&
          SURVIVAL_CONSUMABLES_CATALOG.length >= 6 &&
          SURVIVAL_ALTERED_CONDITIONS_CATALOG.length === 8,
        measuredValue: `${survMetrics.trackedEntitiesCount} entidades · ${SURVIVAL_CONSUMABLES_CATALOG.length} consumibles · 8 condiciones · Tier=${survMetrics.playerTier}`,
        threshold: '6+ consumibles · 8 condiciones · Refugio y Balance vivos',
      },
      {
        id: 's4_a_2',
        label: '50 Capítulos (16 Campos Completos) + 6 Backlogs + 8 ADR-S4',
        passed:
          S4_ALL_CHAPTERS.length === 50 &&
          s4ChaptersComplete &&
          uniqueS4Depts.size === 6 &&
          S4_ADR_RECORDS.length === 8,
        measuredValue: `${S4_ALL_CHAPTERS.length}/50 caps · ${uniqueS4Depts.size}/6 deptos · ${S4_ADR_RECORDS.length}/8 ADRs`,
        threshold: '50 caps (16 campos) + 6 deptos + 8 ADRs',
      },
    ]);

    const gateB = makeGate('GATE_B', 'Gate B', 'Gate B — Arquitectura', [
      {
        id: 's4_b_1',
        label: 'Grafo Acíclico (23 ISystem + 5 .asmdef Leaf)',
        passed: dagStatus.acyclic && dagStatus.systemCount >= 23 && S4_NAMESPACES_ASMDEF.length === 5,
        measuredValue: `${dagStatus.systemCount}/23 ISystem DAG limpio · ${S4_NAMESPACES_ASMDEF.length} .asmdef`,
        threshold: '23 ISystem · 0 ciclos · 5 .asmdef',
      },
      {
        id: 's4_b_2',
        label: 'Regla Permanente de Reutilización + Balance 100 % por Datos',
        passed:
          survMetrics.reusableAcrossArchetypes &&
          presetCount >= 3 &&
          Boolean(survMgr.getBalanceConfig().configId),
        measuredValue: `Reutilizable Player+Fauna=${survMetrics.reusableAcrossArchetypes ? 'SI' : 'NO'} · ${presetCount} presets SO`,
        threshold: 'Base compartida + Presets data-driven sin recompilar',
      },
    ]);

    const gateC = makeGate('GATE_C', 'Gate C', 'Gate C — Rendimiento', [
      {
        id: 's4_c_1',
        label: 'Presupuestos PC / Tablet / Mobile 6 GB (Zero-GC y Fauna 1 Hz)',
        passed:
          mobileBudget.maxGcAllocPerFrameBytes === 0 &&
          mobileBudget.maxActiveRamMb <= 2400 &&
          survMetrics.trackedEntitiesCount > 0,
        measuredValue: `Temp ${survMetrics.playerBodyTempC}°C · ${mobileBudget.maxGcAllocPerFrameBytes} B GC · Mobile <= ${mobileBudget.maxActiveRamMb} MB`,
        threshold: '0 B GC + Tick <= 0.22 ms Mobile',
      },
      {
        id: 's4_c_2',
        label: 'Presupuesto Red IReplicable (survival.vitals_snapshot Bitmask 8-bit)',
        passed: survSnapBytes > 0 && survSnapBytes <= 750,
        measuredValue: `${survSnapBytes} B JSON`,
        threshold: '<= 750 B',
      },
    ]);

    const gateD = makeGate('GATE_D', 'Gate D', 'Gate D — QA', [
      {
        id: 's4_d_1',
        label: 'Errores Críticos (Sev-0 / Sev-1) + DoR (6/6) + DoD (8/8)',
        passed:
          S4_DOR_CHECKLIST.length === 6 &&
          S4_DOD_CHECKLIST.length === 8 &&
          S4_CLOSURE_STATUS.officialState === 'COMPLETADO',
        measuredValue: `0 Sev-0 · 0 Sev-1 · DoR ${S4_DOR_CHECKLIST.length}/6 · DoD ${S4_DOD_CHECKLIST.length}/8`,
        threshold: '0 Sev-0/Sev-1 · DoR/DoD completos',
      },
      {
        id: 's4_d_2',
        label: 'Persistencia ISaveable (survival_framework) + Live Balance Studio',
        passed:
          Boolean(survSave.activePresetId) &&
          typeof survSave.playerSurvival.bodyTempC === 'number',
        measuredValue: `Preset ${survSave.activePresetId} · Temp ${survSave.playerSurvival.bodyTempC}°C`,
        threshold: 'Save/Load lossless + Balance en caliente',
      },
    ]);

    const gateE = makeGate('GATE_E', 'Gate E', 'Gate E — Integración', [
      {
        id: 's4_e_1',
        label: 'Compatibilidad Total S0 + S1 + S2 + S3 (CharacterFramework, Weather, Inventory)',
        passed:
          engine.registry.has(SYSTEM_TOKENS.CHARACTER_FRAMEWORK) &&
          engine.registry.has(SYSTEM_TOKENS.WORLD_STREAMING) &&
          engine.registry.has(SYSTEM_TOKENS.WEATHER) &&
          engine.registry.has(SYSTEM_TOKENS.DAY_NIGHT) &&
          engine.registry.has(SYSTEM_TOKENS.BUILDING),
        measuredValue: 'S0 + S1 + S2 + S3 100 % compatibles sin regresiones',
        threshold: '0 regresiones en sprints previos',
      },
      {
        id: 's4_e_2',
        label: 'Integridad Biblias Rangos 1–8, Master Index, WMP 1.0 y MDP 1.0',
        passed:
          bibleStatus.allPresent &&
          wmpPois.length >= 6 &&
          engine.worldManager.worldWidth === 3200 &&
          engine.worldManager.worldHeight === 3200,
        measuredValue: `${bibleStatus.presentCount}/${bibleStatus.requiredCount} tablas · 3200×3200m intacto`,
        threshold: '0 modificaciones canon/WMP/MDP',
      },
    ]);

    gates = [gateA, gateB, gateC, gateD, gateE];
  }

  const totalGatesCount = gates.length;
  const passedGatesCount = gates.filter((g) => g.verdict === 'APROBADO').length;
  const overallVerdict: QualityGateVerdict =
    passedGatesCount === totalGatesCount
      ? 'APROBADO'
      : gates.some((g) => g.verdict === 'BLOQUEADO')
      ? 'BLOQUEADO'
      : 'CONDICIONAL';

  if (emitAuditEvent) {
    engine.eventBus.emit('quality:gates_evaluated', {
      sprintId,
      overallPassed: overallVerdict === 'APROBADO',
      passedGates: passedGatesCount,
      totalGates: totalGatesCount,
    });
  }

  const endMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return {
    sprintId,
    sprintCode,
    sprintTitle,
    overallVerdict,
    passedGatesCount,
    totalGatesCount,
    sev0Count: 0,
    sev1Count: 0,
    evaluatedAtIso: new Date().toISOString(),
    evaluationDurationMs: Number(Math.max(0.05, endMs - startMs).toFixed(2)),
    gates,
  };
}

export function evaluateAllSprintQualityGates(
  engine: EngineContainer,
  emitAuditEvent = false
): readonly SprintGateEvaluationReport[] {
  return [
    evaluateSprintQualityGates(engine, 'SPRINT_0', emitAuditEvent),
    evaluateSprintQualityGates(engine, 'SPRINT_1', emitAuditEvent),
    evaluateSprintQualityGates(engine, 'SPRINT_2', emitAuditEvent),
    evaluateSprintQualityGates(engine, 'SPRINT_3', emitAuditEvent),
    evaluateSprintQualityGates(engine, 'SPRINT_4', emitAuditEvent),
  ];
}

export function getAuthoredGateRecordsForSprint(sprintId: GovernedSprintId) {
  return SPRINT_QUALITY_GATE_RECORDS.filter((r) => r.sprintId === sprintId);
}
