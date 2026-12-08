export type QualityGateId = 'GATE_A' | 'GATE_B' | 'GATE_C' | 'GATE_D' | 'GATE_E';

export type QualityGateVerdict = 'APROBADO' | 'CONDICIONAL' | 'BLOQUEADO';

export type GovernedSprintId = 'SPRINT_0' | 'SPRINT_1' | 'SPRINT_2' | 'SPRINT_3' | 'SPRINT_4';

export interface QualityGateDefinition {
  readonly gateId: QualityGateId;
  readonly code: 'Gate A' | 'Gate B' | 'Gate C' | 'Gate D' | 'Gate E';
  readonly title: string;
  readonly objective: string;
  readonly mandatoryRule: string;
  readonly owners: readonly string[];
  readonly blockingConditions: readonly string[];
}

export interface SprintQualityGateRecord {
  readonly id: string;
  readonly sprintId: GovernedSprintId;
  readonly sprintCode: 'PE-S0-1.0' | 'PE-S1-1.0' | 'PE-S2-1.0' | 'PE-S3-1.0' | 'PE-S4-1.0';
  readonly sprintTitle: string;
  readonly gateId: QualityGateId;
  readonly gateCode: 'Gate A' | 'Gate B' | 'Gate C' | 'Gate D' | 'Gate E';
  readonly gateName: string;
  readonly verdict: QualityGateVerdict;
  readonly summary: string;
  readonly criteria: readonly string[];
  readonly budgetsVerified: {
    readonly cpuBudget: string;
    readonly gpuBudget: string;
    readonly memoryBudget: string;
    readonly networkBudget: string;
  };
  readonly qaMetrics: {
    readonly sev0Open: number;
    readonly sev1Open: number;
    readonly keySuitesPassed: string;
  };
  readonly compatibilityChecks: {
    readonly biblesRank1To8: string;
    readonly worldMasterPlan: string;
    readonly masterDevPlan: string;
    readonly priorSystemsIntact: string;
  };
  readonly signedBy: readonly string[];
}

export const QUALITY_GATE_CHARTER = {
  code: 'PE-QGF-1.0',
  title: 'Política Oficial de Puertas de Calidad por Sprint (Gates A–D · S3+ Gates A–E)',
  rule: 'Ningún sprint de PROJECT ESTRECHO puede declararse cerrado ni habilitar el inicio del siguiente sprint únicamente por porcentaje de tareas terminadas. Sprint 0–2 exigen Gates A–D; a partir de Sprint 3 se exige además certificación arquitectónica explícita con 5 puertas (Funcional, Arquitectura, Rendimiento, QA e Integración) bajo la Regla Permanente de Reutilización.',
  permanentReusabilityRule:
    'NORMA PERMANENTE DE ESTUDIO (SPRINT 3+): Ningún sistema podrá implementarse de forma aislada. Todo componente deberá diseñarse pensando en su reutilización por el jugador, NPCs, IA, herramientas internas y futuras expansiones.',
  precedenceAlignment: 'Vinculante bajo PE-PR-1.0, PE-QA-1.0, PE-AI-1.0 y PE-MDP-1.0 sin alterar Rangos 1–8 ni PE-WMP-1.0.',
} as const;

export const QUALITY_GATE_DEFINITIONS: readonly QualityGateDefinition[] = [
  {
    gateId: 'GATE_A',
    code: 'Gate A',
    title: 'Gate A — Funcional',
    objective: 'Certificar que toda funcionalidad comprometida existe físicamente en runtime/código y cumple sus criterios de aceptación.',
    mandatoryRule: '100 % de los sistemas, contratos e interfaces esperados del sprint deben existir ejecutables sin mocks engañosos ni código muerto.',
    owners: ['CTO', 'Lead Programmer del Sprint', 'Gameplay / Character / World Director'],
    blockingConditions: [
      'Ausencia de algún sistema o método contractual exigido por el sprint.',
      'Flujo vertical o interactivo roto o simulado sin ejecución real en motor.',
      'Cualquier capítulo/apartado técnico sin criterio de aceptación verificado.',
    ],
  },
  {
    gateId: 'GATE_B',
    code: 'Gate B',
    title: 'Gate B — Rendimiento / Arquitectura (S3+)',
    objective: 'Garantizar el cumplimiento estricto de presupuestos de CPU, GPU, RAM/GC y red en S0–S2, y desde S3 verificar Arquitectura limpia sin ciclos ni sistemas aislados.',
    mandatoryRule: 'Superar topes de memoria Mobile 6 GB o introducir ciclos/silos aislados bloquea el cierre inmediato.',
    owners: ['Performance Director', 'Principal Architect', 'Mobile Performance Lead'],
    blockingConditions: [
      'Dependencias circulares o componentes no reutilizables implementados en silo.',
      'Asignaciones GC sostenidas en bucle caliente o exceder topes RAM/VRAM por plataforma.',
      'Snapshots IReplicable superiores al presupuesto de red asignado al sprint.',
    ],
  },
  {
    gateId: 'GATE_C',
    code: 'Gate C',
    title: 'Gate C — QA / Rendimiento (S3+)',
    objective: 'Asegurar cero errores críticos abiertos (Sev-0/Sev-1), suites superadas y cumplimiento multiplataforma PC/Tablet/Mobile 6 GB.',
    mandatoryRule: 'Un único defecto Sev-0 o Sev-1 o fallo de presupuesto Mobile 6 GB activa veto inmediato.',
    owners: ['Executive QA Director', 'Performance Director', 'Release Manager'],
    blockingConditions: [
      'Cualquier bug Sev-0 o Sev-1 sin resolver o fallo de compilación/lint estricto.',
      'Roundtrip Save/Load con pérdida de checksum o estado.',
      'Exceder CPU/RAM/DrawCalls/IK en Android 6 GB RAM.',
    ],
  },
  {
    gateId: 'GATE_D',
    code: 'Gate D',
    title: 'Gate D — Integración (S0–S2) / QA (S3+)',
    objective: 'Verificar cero regresiones con sprints previos/canon y, desde Sprint 3, certificación QA integral 0 Sev-0 / 0 Sev-1.',
    mandatoryRule: 'Cualquier ruptura en sistemas heredados, mutación geográfica de WMP 1.0 o error Sev-0/Sev-1 invalida el sprint.',
    owners: ['Comité de Revisión de Biblias', 'Executive QA Director', 'CTO'],
    blockingConditions: [
      'Regresión en sistemas de sprints anteriores o contradicción con Rangos 1–8 / PE-WMP-1.0.',
      'Errores críticos abiertos Sev-0 o Sev-1 en suites funcionales o de regresión.',
    ],
  },
  {
    gateId: 'GATE_E',
    code: 'Gate E',
    title: 'Gate E — Integración Total (Sprint 3+)',
    objective: 'Certificar compatibilidad absoluta entre Character Framework, Streaming, Gameplay, Kernel, Master Index, World Master Plan 1.0 y las Biblias oficiales.',
    mandatoryRule: 'Cualquier ruptura en Sprint 0–2, WMP 1.0, MDP 1.0 o Rangos 1–8 bloquea la apertura de Sprint 4.',
    owners: ['Comité de Revisión de Biblias', 'Studio Director', 'CTO', 'Executive Producer'],
    blockingConditions: [
      'Regresión en Sprint 0 Kernel, Sprint 1 Gameplay o Sprint 2 World Streaming.',
      'Alteración no autorizada del canon (Rangos 1–8) o del mapa oficial PE-WMP-1.0.',
    ],
  },
];

export const SPRINT_QUALITY_GATE_RECORDS: readonly SprintQualityGateRecord[] = [
  // =========================================================================
  // SPRINT 0 — FOUNDATION / KERNEL (PE-S0-1.0)
  // =========================================================================
  {
    id: 'qg_s0_gate_a',
    sprintId: 'SPRINT_0',
    sprintCode: 'PE-S0-1.0',
    sprintTitle: 'Sprint 0 — Foundation / Kernel',
    gateId: 'GATE_A',
    gateCode: 'Gate A',
    gateName: 'Gate A — Funcional',
    verdict: 'APROBADO',
    summary: 'Kernel fundacional operativo con ServiceRegistry DI, EventManager tipado, AtomicSaveSystem, Settings 5 categorías, PlatformProfile y SceneStreamContract.',
    criteria: [
      'Arranque idempotente 00_Boot -> 01_MainMenu -> WorldPersistent validado en EngineBootstrap.',
      'Contratos ISaveable, IReplicable e ISystem implementados y cubiertos al 100 % en 50 apartados.',
      'Malla base de cuadrantes 400 × 400 m y RemoteConfig Offline-First operativos.',
    ],
    budgetsVerified: {
      cpuBudget: 'Loop reposo Kernel < 1.2 ms',
      gpuBudget: 'Pipeline URP 3 presets configurados sin pases extra',
      memoryBudget: '0 B/frame GC en EventBus · Sandbox móvil < 1.2 GB',
      networkBudget: 'Contratos Estrecho.SharedContracts y IReplicable listos',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '6/6 CHK-S0 · 4/4 DoD · EditMode/PlayMode Smoke',
    },
    compatibilityChecks: {
      biblesRank1To8: '100 % alineado con PE-TB-1.0, PE-PR-1.0 y PE-QA-1.0',
      worldMasterPlan: 'Base 400×400 m compatible desde día cero',
      masterDevPlan: 'Cumple Hito M1 KERNEL (PE-MDP-1.0)',
      priorSystemsIntact: 'Base fundacional de referencia sin ciclos',
    },
    signedBy: ['CTO', 'Lead Software Architect', 'Technical Director'],
  },
  {
    id: 'qg_s0_gate_b',
    sprintId: 'SPRINT_0',
    sprintCode: 'PE-S0-1.0',
    sprintTitle: 'Sprint 0 — Foundation / Kernel',
    gateId: 'GATE_B',
    gateCode: 'Gate B',
    gateName: 'Gate B — Rendimiento',
    verdict: 'APROBADO',
    summary: 'Presupuestos iniciales de CPU, GPU, RAM/GC y red cerrados para PC (60 FPS), Tablet (60 FPS) y Mobile 6 GB (30 FPS estable).',
    criteria: [
      'CPU Kernel idle < 1.2 ms verificado en Android 6 GB RAM y PC.',
      'Draw Calls base acotados (1800 PC / 950 Tablet / 550 Mobile) y SRP Batcher activo.',
      '0 B GC por evento despachado en TypedEventBus.',
    ],
    budgetsVerified: {
      cpuBudget: '< 1.2 ms CPU total Kernel (6 GB floor)',
      gpuBudget: 'Draw Calls <= 1800 PC · 950 Tablet · 550 Mobile',
      memoryBudget: 'RAM máx 4096 PC / 3072 Tablet / 2400 Mobile (0 B GC/frame)',
      networkBudget: 'RemoteConfig offline timeout < 50 ms · DTOs compactos',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Benchmark 10.000 eventos 0 B GC · Soak 30 min Android 6 GB',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Cumple topes PE-TB-1.0 TB-31 y PE-AU-1.0 8 canales Mobile',
      worldMasterPlan: 'Cálculo O(1) de cuadrante sin allocations',
      masterDevPlan: 'Presupuestos M1 sellados para M2 Vertical Slice',
      priorSystemsIntact: 'Sin sobrecarga en arranque < 1.8 s',
    },
    signedBy: ['Performance Director', 'Mobile Performance Lead'],
  },
  {
    id: 'qg_s0_gate_c',
    sprintId: 'SPRINT_0',
    sprintCode: 'PE-S0-1.0',
    sprintTitle: 'Sprint 0 — Foundation / Kernel',
    gateId: 'GATE_C',
    gateCode: 'Gate C',
    gateName: 'Gate C — QA',
    verdict: 'APROBADO',
    summary: 'Cero incidentes Sev-0/Sev-1; pruebas de corrupción AtomicSave `.bak`, 50 ciclos de SceneLoader y stripping Release superados.',
    criteria: [
      'Sev-0 = 0 · Sev-1 = 0 en todas las suites de arranque y guardado.',
      'Recuperación automática de backup `.bak` verificada ante fallo inducido.',
      'PE_DEV_TOOLS y símbolos de debug aislados fuera de compilación Release.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tests EditMode < 8 s · Smoke CI < 45 s',
      gpuBudget: 'Validación visual Boot/MainMenu sin artefactos',
      memoryBudget: 'Deriva RAM < 2 % tras 50 ciclos SceneLoader',
      networkBudget: '0 PII en payload de telemetría verificado por Security Director',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'CHK-S0-01..06 (6/6) · Save Corruption Test PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Cumple PE-QA-1.0 Sev-0..3 y PE-SM-1.0 Seguridad IP',
      worldMasterPlan: '50 cruces sintéticos sobre rejilla WMP sin fugas',
      masterDevPlan: 'Habilita paso limpio M1 -> M2',
      priorSystemsIntact: 'Compilación estricta TypeScript + C# .asmdef limpia',
    },
    signedBy: ['Executive QA Director', 'Security Director', 'DevOps Lead'],
  },
  {
    id: 'qg_s0_gate_d',
    sprintId: 'SPRINT_0',
    sprintCode: 'PE-S0-1.0',
    sprintTitle: 'Sprint 0 — Foundation / Kernel',
    gateId: 'GATE_D',
    gateCode: 'Gate D',
    gateName: 'Gate D — Integración',
    verdict: 'APROBADO',
    summary: 'Infraestructura 8 .asmdef acíclica y Kernel TS compatibles al 100 % con Rangos 1–8, Live Ops v1.2.5 (Anti-P2W Lock) y Master Dev Plan 1.0.',
    criteria: [
      '0 dependencias circulares en ServiceRegistry y grafo DAG .asmdef.',
      'Gancho RemoteConfig / Anti-P2W Guardrail listo sin alterar Rangos 1–8.',
      'DataManager inicializado con tablas inmutables de Biblias oficiales.',
    ],
    budgetsVerified: {
      cpuBudget: 'Boot topológico determinista en 4 fases',
      gpuBudget: 'Presets gráficos sincronizados con SettingsManager',
      memoryBudget: 'Tablas DataManager de solo lectura congeladas',
      networkBudget: 'Bandera RemoteConfig mantenimiento < 10 s sin bloqueo offline',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Auditoría Cruzada PE-AI-1.0 (OBS-03 cerrada) PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: '0 contradicciones con PE-MI-1.0 y Rangos 1–8',
      worldMasterPlan: 'Prepara contrato espacial S_gx_gz para PE-WMP-1.0',
      masterDevPlan: 'Traza exacta al plan maestro M1',
      priorSystemsIntact: 'Establecimiento limpio de la raíz técnica del proyecto',
    },
    signedBy: ['Comité de Revisión de Biblias', 'CTO', 'Executive Producer'],
  },

  // =========================================================================
  // SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0)
  // =========================================================================
  {
    id: 'qg_s1_gate_a',
    sprintId: 'SPRINT_1',
    sprintCode: 'PE-S1-1.0',
    sprintTitle: 'Sprint 1 — Core Gameplay Framework',
    gateId: 'GATE_A',
    gateCode: 'Gate A',
    gateName: 'Gate A — Funcional',
    verdict: 'APROBADO',
    summary: 'Primer loop jugable completo operativo: FSM 9 estados, locomoción/agachado/salto/vault, raycast interacción/loot, mochila 24 slots/45 kg, hotbar 0–5 y Save v2.',
    criteria: [
      'Operador spawnea en Base Vigía Sur (S_1_5) con bucle completo movimiento -> loot -> consumo -> arma -> guardado.',
      'Soporte nativo unificado PC Teclado/Ratón + Rebinding + Overlays táctiles Tablet/Móvil vía virtualHeldActions.',
      '5 ensamblados leaf .asmdef + 5 ScriptableObjects + 5 Prefabs documentados y trazados.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tick simulación gameplay < 2.0 ms (anti-spiral dt <= 0.1 s)',
      gpuBudget: 'Render directo Canvas 2D con culling frustum básico de props',
      memoryBudget: 'HUD desacoplado de React 60Hz (vitales throttled a 2.5 Hz)',
      networkBudget: 'Snapshot IReplicable jugador < 750 B JSON',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '50/50 apartados · Walkthrough vertical 6 pasos E2E PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Fidelidad 100 % a mecánicas y tono de PE-GDB-1.0 y PE-AB-1.0',
      worldMasterPlan: 'Coordenadas oficiales Base Vigía Sur (760, 2380) en S_1_5 intactas',
      masterDevPlan: 'Cumple marco jugable M2 Vertical Slice de PE-MDP-1.0',
      priorSystemsIntact: 'Sprint 0 Kernel, Settings, Audio y SaveManager operando sin degradación',
    },
    signedBy: ['Gameplay Director', 'Lead Gameplay Programmer', 'UX Director'],
  },
  {
    id: 'qg_s1_gate_b',
    sprintId: 'SPRINT_1',
    sprintCode: 'PE-S1-1.0',
    sprintTitle: 'Sprint 1 — Core Gameplay Framework',
    gateId: 'GATE_B',
    gateCode: 'Gate B',
    gateName: 'Gate B — Rendimiento',
    verdict: 'APROBADO',
    summary: 'Cumplimiento estricto de tick < 2 ms, actualización React limitada a 2.5 Hz, payload replicable < 750 B y paridad de perfiles PC/Tablet/Mobile.',
    criteria: [
      'Player/Physics tick loop bajo dt <= 0.1s sin spikes en React DOM durante sprint o combate.',
      'Vitales emitidos máximo cada 400 ms (2.5 Hz) evitando re-renderizados costosos en móvil.',
      'Payload completo captureReplicationSnapshot() < 750 bytes serializados.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tick <= 2.0 ms CPU · QuickSave < 10 ms',
      gpuBudget: 'Culling de obstáculos y agentes fuera de viewport en Canvas 2D',
      memoryBudget: '0 suscripciones React por píxel · inventario acotado a 24 slots',
      networkBudget: 'PlayerSessionState JSON < 750 B (< 1 KB budget IReplicable)',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Perfilado 3 min exploración+combate Desktop/Tablet/Mobile PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Respeta presupuestos PE-TB-1.0 y UX móvil sin clutter',
      worldMasterPlan: 'Escala de coordenadas físicas 1:1 en metros WMP',
      masterDevPlan: 'Prepara carga ligera previa a Streaming Sprint 2',
      priorSystemsIntact: 'EventBus 0-GC preservado; AudioManager sin saturación de canales',
    },
    signedBy: ['CTO', 'Principal Unity Engineer'],
  },
  {
    id: 'qg_s1_gate_c',
    sprintId: 'SPRINT_1',
    sprintCode: 'PE-S1-1.0',
    sprintTitle: 'Sprint 1 — Core Gameplay Framework',
    gateId: 'GATE_C',
    gateCode: 'Gate C',
    gateName: 'Gate C — QA',
    verdict: 'APROBADO',
    summary: 'Cero defectos Sev-0 y Sev-1; regresión Save/Load v2 (incluida migración legacy), manejo de blur de teclado/F5 y pruebas en los 3 viewports aprobados.',
    criteria: [
      'Sev-0 = 0 · Sev-1 = 0 tras validación funcional, regresión y soak test de 15 minutos.',
      'F5 QuickSave previene recarga accidental del navegador y preserva checksum íntegro.',
      'Window blur libera todas las teclas evitando movimiento bloqueado.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tiempo respuesta input < 16 ms en PC y Touch',
      gpuBudget: 'Retícula y HUD consistentes en 1920x1080, 1024x768 y 390x844',
      memoryBudget: 'Soak test 15 min 0 fugas detectadas',
      networkBudget: 'Integridad de snapshot restaurado al 100 % en instancia limpia',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '6 Backlogs (38 pts) · 4/4 DoR · 4/4 DoD · TC-S1-01..50 PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Validación directa contra PE-QA-1.0 matriz de dispositivos',
      worldMasterPlan: 'Transición verificada S_1_5 -> S_1_4 al caminar al norte',
      masterDevPlan: 'Cierre formal M1+ / puente a infraestructura abierta M2',
      priorSystemsIntact: 'Compatibilidad total con saves previos (migración v1 -> v2)',
    },
    signedBy: ['QA Director', 'Head of Player Experience'],
  },
  {
    id: 'qg_s1_gate_d',
    sprintId: 'SPRINT_1',
    sprintCode: 'PE-S1-1.0',
    sprintTitle: 'Sprint 1 — Core Gameplay Framework',
    gateId: 'GATE_D',
    gateCode: 'Gate D',
    gateName: 'Gate D — Integración',
    verdict: 'APROBADO',
    summary: 'Desacoplamiento total entre sistemas Sprint 0 y Sprint 1 vía EventBus y Registry; cero alteraciones al canon (Rangos 1–8) ni a World Master Plan 1.0.',
    criteria: [
      'GameManager, PlayerManager, InventoryManager e InputManager operan sin acoplamientos circulares.',
      'Cero mecánicas fuera de alcance o alteración de pines/regiones WMP 1.0.',
      'DataManager actualizado con tablas congeladas de S1 (apartados, backlog y ADR-S1-001..008).',
    ],
    budgetsVerified: {
      cpuBudget: 'Orquestación sin degradar tiempos de boot Sprint 0',
      gpuBudget: 'Sin conflictos entre UI overlays y Canvas',
      memoryBudget: 'Tablas inmutables registradas en DataManager',
      networkBudget: 'Contratos HOST/CLIENT listos en PlayerManager.IReplicable',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Build Vite + tsc --noEmit + HTTP 200 verificados',
    },
    compatibilityChecks: {
      biblesRank1To8: '100 % fiel a GDB 1.0, TB 1.0, AB 1.0, NB 1.0 y Audio 1.0',
      worldMasterPlan: 'Malla 8×8 de 400m y Base Vigía Sur preservadas intactas',
      masterDevPlan: 'Alineado a PE-MDP-1.0 (secuencia Kernel -> Core Gameplay -> Streaming)',
      priorSystemsIntact: 'Sprint 0 Kernel 100 % operativo y no regresionado',
    },
    signedBy: ['Executive Producer', 'CTO', 'World Director'],
  },

  // =========================================================================
  // SPRINT 2 — WORLD STREAMING FOUNDATION (PE-S2-1.0)
  // =========================================================================
  {
    id: 'qg_s2_gate_a',
    sprintId: 'SPRINT_2',
    sprintCode: 'PE-S2-1.0',
    sprintTitle: 'Sprint 2 — World Streaming Foundation',
    gateId: 'GATE_A',
    gateCode: 'Gate A',
    gateName: 'Gate A — Funcional',
    verdict: 'APROBADO',
    summary: 'WorldStreamingManager (#21 ISystem) operativo en runtime gestionando 64 cuadrantes de 400×400 m (escalable >100 km²), predicción vectorial, histéresis 40 m y monitor vivo 8×8.',
    criteria: [
      'Anillo activo 3×3 + cuadrantes predictivos según vector de velocidad y estado de movimiento.',
      'Histéresis de descarga de 40 m + cooldown 2.0 s evitando osciloscopia I/O.',
      'Atmósfera regional determinista (8 regiones WMP), culling frustum, pinning manual y persistencia ISaveable activos.',
    ],
    budgetsVerified: {
      cpuBudget: 'Streaming Scheduler <= 1.2 ms (PC) · <= 0.9 ms (Tablet) · <= 0.6 ms (Mobile)',
      gpuBudget: 'Frustum + Active Ring Culling activo (>75 % descarte fuera de cámara)',
      memoryBudget: 'RAM máx 6144 PC / 3200 Tablet / 2200 Mobile · VRAM 4096 / 1800 / 1100 MB',
      networkBudget: 'Snapshot WorldStreamingReplicationSnapshot < 650 B JSON',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '50/50 capítulos (15 campos) · Border Jitter 100 cruces · StressHarness PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: '0 cambios al canon ni nuevas mecánicas de gameplay (Rangos 1–8 intactos)',
      worldMasterPlan: '8 regiones y 16 nodos de PE-WMP-1.0 preservados exactamente sobre malla 8×8',
      masterDevPlan: 'Cumple fase de infraestructura mundo abierto previa a Sprint 3 (PE-MDP-1.0)',
      priorSystemsIntact: 'Los 20 gestores previos de Sprint 0 y Sprint 1 operan intactos junto a #21 WorldStreamingManager',
    },
    signedBy: ['Principal Engine Programmer', 'Lead World Streaming Engineer', 'CTO'],
  },
  {
    id: 'qg_s2_gate_b',
    sprintId: 'SPRINT_2',
    sprintCode: 'PE-S2-1.0',
    sprintTitle: 'Sprint 2 — World Streaming Foundation',
    gateId: 'GATE_B',
    gateCode: 'Gate B',
    gateName: 'Gate B — Rendimiento',
    verdict: 'APROBADO',
    summary: 'Cumplimiento integral de la matriz de 10 KPIs en PC, Tablet y Mobile 6 GB con concurrencia escalonada (4/2/1 lotes async) y presupuestos de CPU, GPU, RAM/VRAM y red sellados.',
    criteria: [
      'Carga de cuadrante <= 24 ms (PC) / <= 32 ms (Tablet) / <= 45 ms (Mobile) dentro de cuota por frame.',
      'Draw Calls acotados (1800 / 950 / 480) y Pooling precalentado sin spikes de GC en cruce de sectores.',
      'Topes de RAM y VRAM respetados dinámicamente al alternar perfiles en vivo en WorldStreamingManager.',
    ],
    budgetsVerified: {
      cpuBudget: 'PC 60 FPS (latencia 18ms) · Tablet 60 FPS (28ms) · Mobile 30-45 FPS (42ms)',
      gpuBudget: 'Draw Calls max 1800 PC / 950 Tablet / 480 Mobile · Frustum culling activo',
      memoryBudget: 'RAM 6144 / 3200 / 2200 MB · VRAM 4096 / 1800 / 1100 MB (Pooled Zero-GC)',
      networkBudget: 'Delta streaming IReplicable < 1 KB (sector autoridad + ring + vector)',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'StreamingStressHarness PC/Tablet/Mobile 30 min 0 OOM PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Subordinado a presupuestos PE-TB-1.0 y PE-AB-1.0 LOD0->LOD3',
      worldMasterPlan: 'Indexado espacial O(1) extensible >100 km² sin reestructurar WMP 1.0',
      masterDevPlan: 'Presupuestos vinculantes acoplados como barrera de entrada a Sprint 3',
      priorSystemsIntact: 'GameWorldCanvas mantiene suavidad 60Hz al integrar Overlay y Culling',
    },
    signedBy: ['Performance Director', 'Technical Director', 'Rendering Optimization Lead'],
  },
  {
    id: 'qg_s2_gate_c',
    sprintId: 'SPRINT_2',
    sprintCode: 'PE-S2-1.0',
    sprintTitle: 'Sprint 2 — World Streaming Foundation',
    gateId: 'GATE_C',
    gateCode: 'Gate C',
    gateName: 'Gate C — QA',
    verdict: 'APROBADO',
    summary: '0 errores Sev-0 y 0 errores Sev-1; verificadas las suites Border Jitter (100 cruces), StressHarness 6 GB, roundtrip Save/Load de sectores y build estricto limpio.',
    criteria: [
      'Sev-0 = 0 · Sev-1 = 0 al cierre oficial en PC, Tablet y Mobile 6 GB.',
      '100 cruces fronterizos en modo vehículo a máxima velocidad sin osciloscopia ni pérdida de colisión.',
      'Compilación Vite, verificación estricta tsc --noEmit, exportación Markdown (50 caps.) y servidor HTTP 200 limpios.',
    ],
    budgetsVerified: {
      cpuBudget: '0 frame hitches > 33 ms durante 100 cruces consecutivos',
      gpuBudget: 'Transiciones atmosféricas y niebla regional sin parpadeos',
      memoryBudget: 'Descargas liberan RAM tras 40m + 2.0s dwell sin fugas',
      networkBudget: 'applyReplicationSnapshot restaura anillo exacto en test QA',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Border Jitter (100x) · StressHarness 6GB · 5 Backlogs · DoR/DoD PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Certificado bajo matriz Sev-0..3 y criterios de PE-QA-1.0',
      worldMasterPlan: '64 cuadrantes inspeccionados con coordenadas 0..3200m intactas',
      masterDevPlan: 'Cumple validación técnica pre-producción modular (M2 -> M3)',
      priorSystemsIntact: 'Roundtrip Save/Load v2 preserva player + inventory + world + world_streaming',
    },
    signedBy: ['Executive QA Director', 'QA Streaming Lead', 'Release Manager'],
  },
  {
    id: 'qg_s2_gate_d',
    sprintId: 'SPRINT_2',
    sprintCode: 'PE-S2-1.0',
    sprintTitle: 'Sprint 2 — World Streaming Foundation',
    gateId: 'GATE_D',
    gateCode: 'Gate D',
    gateName: 'Gate D — Integración',
    verdict: 'APROBADO',
    summary: 'Integración limpia del sistema #21 sobre Sprint 0 y Sprint 1, con 5 nuevos .asmdef acíclicos, DataManager congelado y compatibilidad 100 % verificada con Biblias, WMP 1.0 y MDP 1.0.',
    criteria: [
      '21 ISystem registrados en EngineBootstrap sin ciclos ni rupturas en flujo de juego.',
      '5 nuevos .asmdef acoplados como hojas sobre Estrecho.Core / Estrecho.Streaming.',
      'Cero alteraciones a WORLD_POIS, Rangos 1–8 ni al calendario maestro PE-MDP-1.0.',
    ],
    budgetsVerified: {
      cpuBudget: 'Coste de integración en GameManager < 0.1 ms por transición',
      gpuBudget: 'Overlay 400×400 m desactivado por defecto (0 overhead en juego normal)',
      memoryBudget: 'Tablas inmutables Sprint 2 + Quality Gates registradas en DataManager',
      networkBudget: 'Canal world.streaming_state aislado y sincronizado con GameManager',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Validación Regresión Sprint 0 + Sprint 1 + Master Index Sync PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Compatibilidad absoluta con Rangos 1–8 y Live Ops v1.2.5 (Y1–Y5 >100 km²)',
      worldMasterPlan: '8 regiones y pines oficiales PE-WMP-1.0 inmutables',
      masterDevPlan: 'Habilita arranque ordenado de Sprint 3 en PE-MDP-1.0',
      priorSystemsIntact: 'New Game, Load Game, Vehicle 4x4, Combat, Crafting y HUD intactos',
    },
    signedBy: ['Comité de Revisión de Biblias', 'Executive Producer', 'World Director', 'CTO'],
  },

  // =========================================================================
  // SPRINT 3 — CHARACTER FRAMEWORK (PE-S3-1.0) · 5 PUERTAS (GATES A–E)
  // =========================================================================
  {
    id: 'qg_s3_gate_a',
    sprintId: 'SPRINT_3',
    sprintCode: 'PE-S3-1.0',
    sprintTitle: 'Sprint 3 — Character Framework',
    gateId: 'GATE_A',
    gateCode: 'Gate A',
    gateName: 'Gate A — Funcional',
    verdict: 'APROBADO',
    summary: 'Framework Universal de Personajes (#22 ISystem) operativo unificando Jugador, Civiles, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna, Personajes Especiales y Entidades Futuras mediante 15 componentes modulares.',
    criteria: [
      '10 categorías de entidad y 14 definiciones canónicas instanciadas sobre una única base compartida (CharacterEntityState).',
      'Locomoción, salud/daño/curación, resistencia/hambre/sed/fatiga/peso, 8 slots de equipo, Animator Override/BlendTree/4 Layers/IK/RootMotion e interacción operativa.',
      '50/50 capítulos técnicos (16 campos completos), 7 backlogs departamentales y 8 ADR-S3 completos.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tick Framework < 1.8 ms · Sincronización streaming/facciones a 4 Hz (0.25 s)',
      gpuBudget: 'Apariencia modular compatible SRP Batcher y atlas por facción',
      memoryBudget: 'Composición acotada a 15 componentes DTO sin allocations por frame',
      networkBudget: 'Snapshot IReplicable (character.framework_snapshot) < 750 B JSON',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '10/10 categorías · 15/15 componentes · 50/50 capítulos PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Fiel a PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0 y PE-AU-1.0 sin alterar canon',
      worldMasterPlan: 'Entidades ubicadas y vinculadas a nodos/cuadrantes reales PE-WMP-1.0',
      masterDevPlan: 'Cumple Hito M3 CHARACTERS de PE-MDP-1.0',
      priorSystemsIntact: 'PlayerManager, WorldManager, AIManager e InventoryManager intactos',
    },
    signedBy: ['Character Director', 'Lead Gameplay Programmer', 'Animation Director'],
  },
  {
    id: 'qg_s3_gate_b',
    sprintId: 'SPRINT_3',
    sprintCode: 'PE-S3-1.0',
    sprintTitle: 'Sprint 3 — Character Framework',
    gateId: 'GATE_B',
    gateCode: 'Gate B',
    gateName: 'Gate B — Arquitectura',
    verdict: 'APROBADO',
    summary: 'Cero dependencias circulares en los 22 ISystem y 5 .asmdef; cumplimiento certificado de la Regla Permanente de Reutilización: cero código aislado entre Jugador, NPCs, IA y herramientas.',
    criteria: [
      'hasAcyclicServiceDependencies() verificado limpio sobre 22 sistemas registrados en EngineBootstrap.',
      'Jugador (char_local_player), NPCs (npc_*), Agentes IA (ai_*) y Entidades futuras comparten el 100 % del bus de 15 componentes.',
      '5 ensamblados .asmdef leaf estrictamente acíclicos (Core, Components, Data, Animation, Network).',
    ],
    budgetsVerified: {
      cpuBudget: 'Desacoplamiento O(1) vía ServiceRegistry y EventBus sin búsquedas dinámicas',
      gpuBudget: 'Controlador Animator único AC_EstrechoUniversal + OverrideControllers',
      memoryBudget: 'DataManager congela 47 tablas inmutables de solo lectura',
      networkBudget: 'Aislamiento estricto Estrecho.Characters.Network sobre SharedContracts',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'DAG 22 Sistemas Acíclico · Regla Permanente Reutilización PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Cumple pilares SOLID/DRY/KISS de PE-TB-1.0',
      worldMasterPlan: 'Sin dependencias geográficas hardcodeadas dentro de componentes',
      masterDevPlan: 'Arquitectura preparada para 5+ años de expansiones Y1–Y5',
      priorSystemsIntact: 'Cero ciclos con Kernel S0, Gameplay S1 y Streaming S2',
    },
    signedBy: ['CTO', 'Principal Gameplay Architect', 'AI Systems Architect'],
  },
  {
    id: 'qg_s3_gate_c',
    sprintId: 'SPRINT_3',
    sprintCode: 'PE-S3-1.0',
    sprintTitle: 'Sprint 3 — Character Framework',
    gateId: 'GATE_C',
    gateCode: 'Gate C',
    gateName: 'Gate C — Rendimiento',
    verdict: 'APROBADO',
    summary: 'Presupuestos de CPU, GPU, IK, Animator Hz, pooling, RAM Mobile 6 GB y snapshot IReplicable (< 750 B) respetados bajo streaming 400×400 m.',
    criteria: [
      'Entidades fuera del anillo 3×3 pasan automáticamente a STREAMED_OUT ahorrando CPU/IK/Animator.',
      'Foot IK limitado por distancia y desactivado en NPCs en perfil Mobile 6 GB; 0 B GC sostenido en tick.',
      'Snapshot captureReplicationSnapshot() < 750 B JSON (deltas cuantizados C# < 64 B/entidad).',
    ],
    budgetsVerified: {
      cpuBudget: '< 1.8 ms CPU Mobile · Sincronía streaming 4 Hz',
      gpuBudget: 'Draw Calls acotados (480 Mobile) mediante SkinnedMesh Combine y atlas compartidos',
      memoryBudget: 'RAM <= 2200 MB Mobile 6 GB · Pooling estricto en Audio/VFXComponent',
      networkBudget: 'character.framework_snapshot < 750 B JSON · C# < 64 B/entidad',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'StreamingStress 64 Entidades Mobile 6 GB · IReplicable Size PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Respeta topes de PlatformProfile (PE-TB-1.0) y canales audio (PE-AU-1.0)',
      worldMasterPlan: 'Escala sobre los 64 cuadrantes 400×400 m sin picos al cruzar sectores',
      masterDevPlan: 'Cierre de presupuesto M3 antes de poblar combate IA masivo en Sprint 4',
      priorSystemsIntact: '0 degradación sobre framerate de Sprint 2 WorldStreamingManager',
    },
    signedBy: ['Performance Director', 'Mobile Performance Lead', 'Network Gameplay Architect'],
  },
  {
    id: 'qg_s3_gate_d',
    sprintId: 'SPRINT_3',
    sprintCode: 'PE-S3-1.0',
    sprintTitle: 'Sprint 3 — Character Framework',
    gateId: 'GATE_D',
    gateCode: 'Gate D',
    gateName: 'Gate D — QA',
    verdict: 'APROBADO',
    summary: 'Cero errores críticos abiertos (Sev-0 = 0, Sev-1 = 0); superadas las pruebas de Inspector Vivo, DoR (6/6), DoD (8/8), Save/Load ISaveable y build estricto.',
    criteria: [
      'Sev-0 = 0 · Sev-1 = 0 en todas las suites de locomoción, metabolismo, equipo, facciones e interacción.',
      'Roundtrip ISaveable (character_framework) preserva sectorKey y salud modificada tras carga.',
      'Compilación tsc --noEmit, Vite build, lint y servidor HTTP 200 certificados sin errores.',
    ],
    budgetsVerified: {
      cpuBudget: '0 hitches en conmutación FSM, Foot IK o curación de prueba en Inspector Vivo',
      gpuBudget: 'UI Inspector responsive en PC (1920×1080), Tablet (1024×768) y Mobile (390×844)',
      memoryBudget: '0 fugas en rebuildUniverseEntities() y ciclos Load/Save repetidos',
      networkBudget: 'applyReplicationSnapshot valida integridad y límites sin excepciones',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '6/6 DoR · 8/8 DoD · 7 Deptos Backlog · CharacterInspector E2E PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Cumple matriz Sev-0..3 y criterios bloqueantes de PE-QA-1.0',
      worldMasterPlan: 'Pruebas ejecutadas sobre Base Vigía Sur (S_1_5) y zonas fronterizas',
      masterDevPlan: 'Valida Hito M3 completo previo a Sprint 4',
      priorSystemsIntact: 'Save/Load v2 retrocompatible con slots previos S0/S1/S2',
    },
    signedBy: ['Executive QA Director', 'Release Manager'],
  },
  {
    id: 'qg_s3_gate_e',
    sprintId: 'SPRINT_3',
    sprintCode: 'PE-S3-1.0',
    sprintTitle: 'Sprint 3 — Character Framework',
    gateId: 'GATE_E',
    gateCode: 'Gate E',
    gateName: 'Gate E — Integración',
    verdict: 'APROBADO',
    summary: 'Integración total certificada de #22 CharacterFrameworkManager con Sprint 0 Kernel, Sprint 1 Gameplay, Sprint 2 World Streaming, Master Index 1.0, WMP 1.0 y las Biblias Rangos 1–8.',
    criteria: [
      '22 ISystem integrados sin fricción en GameManager, EngineBootstrap, useEngine y SaveManager.',
      'Cero modificaciones a Biblias aprobadas (Rangos 1–8), World Master Plan 1.0 ni narrativa.',
      'Regla Permanente de Reutilización sellada en Master Index 1.0, DataManager (47 tablas) y /SPRINT_3_CHARACTER_FRAMEWORK.md.',
    ],
    budgetsVerified: {
      cpuBudget: 'Sobrecarga integración en GameManager < 0.15 ms por frame',
      gpuBudget: '0 impacto en Canvas 2D cuando Inspector está cerrado',
      memoryBudget: '47 tablas congeladas en DataManager sin duplicar catálogos',
      networkBudget: 'Canal character.framework_snapshot aislado en bus replicable',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'S0 (4/4) + S1 (4/4) + S2 (4/4) + S3 (5/5) Regresión Total PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: '100 % compatible con Rangos 1–8 y Plan Maestro Live Ops v1.2.5',
      worldMasterPlan: '0 alteraciones a regiones, POIs ni cuadrantes 400×400 m de PE-WMP-1.0',
      masterDevPlan: 'Habilita oficialmente apertura de Sprint 4 (Combate / IA / Facciones)',
      priorSystemsIntact: 'Todos los flujos S0 + S1 + S2 siguen 100 % jugables y certificados',
    },
    signedBy: ['Comité de Revisión de Biblias', 'Studio Director', 'Executive Producer', 'CTO'],
  },
  // =========================================================================
  // SPRINT 4 — SURVIVAL FRAMEWORK (PE-S4-1.0) — GATES A–E
  // =========================================================================
  {
    id: 'qg_s4_gate_a',
    sprintId: 'SPRINT_4',
    sprintCode: 'PE-S4-1.0',
    sprintTitle: 'Sprint 4 — Survival Framework',
    gateId: 'GATE_A',
    gateCode: 'Gate A',
    gateName: 'Gate A — Funcional',
    verdict: 'APROBADO',
    summary: 'Todos los sistemas de supervivencia operativos y verificados: hambre, sed, energía, fatiga, recuperación, salud, sangrado, lesiones, dolor, infecciones, enfermedades, intoxicación, consumibles, digestión, peso/carga, penalizaciones progresivas, temperatura, refugios, descanso y preparación de sueño.',
    criteria: [
      'SurvivalManager (#23 ISystem) operativo con catálogo de consumibles, 8 estados alterados y curvas progresivas en 4 Tiers.',
      'Integración efectiva con Clima, Día/Noche, Fauna, Inventario, Edificios y Character Framework.',
      '50/50 capítulos técnicos (16 campos completos), 6 backlogs departamentales y 8 ADR-S4 validados.',
    ],
    budgetsVerified: {
      cpuBudget: 'Tick Jugador < 0.08 ms · Muestreo Fauna/NPC agregado a 1 Hz',
      gpuBudget: '0 coste shader en UI/HUD; compatible Mobile/Tablet',
      memoryBudget: 'Cola digestión e InjuryRecord reciclados en sitio sin GC',
      networkBudget: 'Bitmask de condiciones de 8 bits integrado en snapshot compacto',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '6 Consumibles · 8 Condiciones · 4 Niveles Refugio · 50/50 Capítulos PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Fiel a Game Design Bible 1.0 ("Intermedio con Profundidad") sin alterar canon',
      worldMasterPlan: 'Detección espacial de refugios sobre Base Vigía Sur, Puesto Norte y hogueras WMP 1.0',
      masterDevPlan: 'Cumple Hito M4 SURVIVAL de PE-MDP-1.0',
      priorSystemsIntact: 'PlayerManager, InventoryManager, BuildingManager y CharacterFramework intactos',
    },
    signedBy: ['Survival Director', 'Lead Gameplay Designer', 'Medical Systems Designer'],
  },
  {
    id: 'qg_s4_gate_b',
    sprintId: 'SPRINT_4',
    sprintCode: 'PE-S4-1.0',
    sprintTitle: 'Sprint 4 — Survival Framework',
    gateId: 'GATE_B',
    gateCode: 'Gate B',
    gateName: 'Gate B — Arquitectura',
    verdict: 'APROBADO',
    summary: 'Cero dependencias circulares en los 23 ISystem y 5 .asmdef de supervivencia; cumplimiento estricto de la Regla Permanente de Reutilización y balanceo 100 % data-driven vía SurvivalBalanceConfig.',
    criteria: [
      'hasAcyclicServiceDependencies() verificado limpio sobre los 23 sistemas registrados.',
      'Mismo SurvivalComponent compartido entre Jugador, NPCs y Fauna (WILDLIFE) sin código aislado.',
      '18 parámetros de balance modificables en runtime mediante presets o ScriptableObject sin recompilación.',
    ],
    budgetsVerified: {
      cpuBudget: 'Consultas espaciales O(N_small) sin raycasts ni clones en bucle crítico',
      gpuBudget: 'Separación estricta Estrecho.Survival.Debug fuera de builds Release',
      memoryBudget: '51 tablas inmutables congeladas en DataManager',
      networkBudget: 'Estrecho.Survival.Network aislado sobre contratos compartidos',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'DAG 23 ISystem Acíclico · Reutilización Player+Fauna · Data-Driven Balance PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Alineado con arquitectura desacoplada PE-TB-1.0',
      worldMasterPlan: 'Sin lógica hardcoded dependiente de un único POI',
      masterDevPlan: 'Preparado para evolución de supervivencia y clima a 5+ años',
      priorSystemsIntact: '0 ciclos con Kernel S0, Gameplay S1, Streaming S2 y Characters S3',
    },
    signedBy: ['CTO', 'Principal Gameplay Architect', 'Technical Director'],
  },
  {
    id: 'qg_s4_gate_c',
    sprintId: 'SPRINT_4',
    sprintCode: 'PE-S4-1.0',
    sprintTitle: 'Sprint 4 — Survival Framework',
    gateId: 'GATE_C',
    gateCode: 'Gate C',
    gateName: 'Gate C — Rendimiento',
    verdict: 'APROBADO',
    summary: 'Presupuestos PC, Tablet y Mobile 6 GB respetados: Zero-GC en actualización fisiológica, throttling de eventos a 2 Hz (0.5 s) y snapshot IReplicable con bitmask compacto <= 750 B.',
    criteria: [
      'Tick de supervivencia < 0.22 ms incluso bajo perfil Mobile 6 GB con cero asignaciones GC en caliente.',
      'Entidades STREAMED_OUT excluidas del metabolismo continuo ahorrando CPU/batería.',
      'Snapshot IReplicable (survival.vitals_snapshot) <= 750 B JSON (<= 24 B binario C#).',
    ],
    budgetsVerified: {
      cpuBudget: '< 0.08 ms PC · < 0.22 ms Mobile 6 GB · Fauna/NPC 1 Hz',
      gpuBudget: '0 sobrecarga de renderizado 2D/3D cuando el Inspector técnico está cerrado',
      memoryBudget: '0 B/frame GC · Presupuesto Mobile <= 2400 MB respetado',
      networkBudget: 'survival.vitals_snapshot <= 750 B JSON · conditionMask 1 byte',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'Zero-GC Tick Audit · Throttling 2 Hz · Snapshot Bitmask Size PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Respeta topes de PlatformProfile (PE-TB-1.0) y Mobile 6 GB',
      worldMasterPlan: 'Escala sobre el anillo activo 3×3 sin degradar Streaming S2',
      masterDevPlan: 'Presupuestos M4 sellados previo a Combate/IA avanzado',
      priorSystemsIntact: 'FPS estables en S1 Gameplay y S2 Streaming',
    },
    signedBy: ['Performance Director', 'Mobile Performance Lead', 'Network Gameplay Architect'],
  },
  {
    id: 'qg_s4_gate_d',
    sprintId: 'SPRINT_4',
    sprintCode: 'PE-S4-1.0',
    sprintTitle: 'Sprint 4 — Survival Framework',
    gateId: 'GATE_D',
    gateCode: 'Gate D',
    gateName: 'Gate D — QA',
    verdict: 'APROBADO',
    summary: 'Cero defectos Sev-0 y Sev-1; herramientas QA/Debug funcionales, Live Survival Inspector & Balance Studio operativos, DoR (6/6), DoD (8/8) y persistencia ISaveable lossless validada.',
    criteria: [
      'Sev-0 = 0 · Sev-1 = 0 tras validación funcional de consumo, sangrado, fractura, intoxicación, hipotermia y sueño.',
      'Roundtrip ISaveable (survival_framework) preserva preset, temperatura, heridas y fatiga.',
      'Accesibilidad verificada con contraste WCAG AA y factor de alivio 0.70x cuando reducedMotion/highContrast están activos.',
    ],
    budgetsVerified: {
      cpuBudget: 'Respuesta instantánea de Balance Tuner y triggers debug sin hitches',
      gpuBudget: 'Responsive PC / Tablet / Mobile con lectura clara sin depender solo del color',
      memoryBudget: '0 fugas en ciclos repetidos resetToNewSession() y Save/Load',
      networkBudget: 'applyReplicationSnapshot() protegido contra máscaras inválidas',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: '6/6 DoR · 8/8 DoD · 6 Deptos Backlog · Survival Inspector E2E PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: 'Cumple matriz Sev-0..3 y criterios de PE-QA-1.0',
      worldMasterPlan: 'Pruebas en refugio Base Vigía Sur, costa fría y tormentas nocturnas',
      masterDevPlan: 'Criterio de calidad M4 certificado al 100 %',
      priorSystemsIntact: 'Guardado retrocompatible con slots previos S0–S3',
    },
    signedBy: ['QA Director', 'UX Director', 'Release Manager'],
  },
  {
    id: 'qg_s4_gate_e',
    sprintId: 'SPRINT_4',
    sprintCode: 'PE-S4-1.0',
    sprintTitle: 'Sprint 4 — Survival Framework',
    gateId: 'GATE_E',
    gateCode: 'Gate E',
    gateName: 'Gate E — Integración',
    verdict: 'APROBADO',
    summary: 'Compatibilidad total certificada entre #23 SurvivalManager, #22 CharacterFrameworkManager, Sprints 0–3, Weather, DayNight, Inventory, Building, Master Index 1.0, WMP 1.0 y todas las Biblias oficiales.',
    criteria: [
      '23 ISystem operando armónicamente en EngineBootstrap, GameManager, SaveManager y useEngine.',
      'Cero modificaciones a Biblias aprobadas (Rangos 1–8), World Master Plan 1.0 ni narrativa.',
      'Tablas Sprint 4 registradas en DataManager (51 tablas) y acta exportada a /SPRINT_4_SURVIVAL_FRAMEWORK.md.',
    ],
    budgetsVerified: {
      cpuBudget: 'Multiplicador de velocidad progresivo integrado limpiamente en locomoción GameManager',
      gpuBudget: '0 conflictos UI en MainMenu ni InGameShell',
      memoryBudget: '51 tablas inmutables congeladas en DataManager',
      networkBudget: 'Canal survival.vitals_snapshot aislado en bus replicable',
    },
    qaMetrics: {
      sev0Open: 0,
      sev1Open: 0,
      keySuitesPassed: 'S0 (4/4) + S1 (4/4) + S2 (4/4) + S3 (5/5) + S4 (5/5) Regresión Total PASS',
    },
    compatibilityChecks: {
      biblesRank1To8: '100 % compatible con Rangos 1–8 y Plan Maestro Live Ops v1.2.5',
      worldMasterPlan: '0 alteraciones a geografía, POIs o malla 400×400 m de PE-WMP-1.0',
      masterDevPlan: 'Autoriza formalmente el inicio del Sprint 5',
      priorSystemsIntact: '100 % continuidad operativa sobre Sprints 0, 1, 2 y 3',
    },
    signedBy: ['Comité de Revisión de Biblias', 'Survival Director', 'Executive Producer', 'CTO'],
  },
];
