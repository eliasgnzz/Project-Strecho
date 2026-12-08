import {
  SprintTwoChapter,
  SprintTwoContractSnippet,
  SprintTwoDiagramSpec,
  SprintTwoDocumentControl,
  SprintTwoNamespaceSpec,
  SprintTwoPartMeta,
} from './types';

export const S2_DOCUMENT_CONTROL: SprintTwoDocumentControl = {
  code: 'PE-S2-1.0',
  title: 'SPRINT 2 — WORLD STREAMING FOUNDATION',
  subtitle: 'Infraestructura Tecnológica de Mundo Abierto 400 × 400 m (Multiplataforma & >100 km²)',
  classification: 'Documento Técnico Oficial de Sprint & Arquitectura de Streaming',
  status: 'COMPLETADO AL 100 % · LISTO SPRINT 3',
  version: '1.0',
  sprintWindow: 'M2 Semanas 1–4 (Tras S0 Kernel + WMP 1.0 + S1 Core Gameplay)',
  baselineDependencies: [
    'Master Index 1.0 (PE-MI-1.0)',
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Narrative Bible 1.0 (PE-NB-1.0)',
    'Audio Bible 1.0 (PE-AU-1.0)',
    'Production Bible 1.0 (PE-PR-1.0)',
    'QA & Live Operations Bible 1.0 (PE-QA-1.0)',
    'Master Development Plan 1.0 (PE-MDP-1.0)',
    'Sprint 0 — Foundation / Kernel (PE-S0-1.0)',
    'World Master Plan 1.0 (PE-WMP-1.0)',
    'Sprint 1 — Core Gameplay Framework (PE-S1-1.0)',
  ],
  governanceRule:
    'No modifica ninguna Biblia aprobada, no altera la geografía de World Master Plan 1.0 ni añade nuevas mecánicas de gameplay; su único mandato es hacer viable, fluido y escalable el mundo abierto en PC, Tablet y Mobile.',
  philosophyPillars: [
    'Exploración Continua Sin Pantallas de Carga (Seamless Open World).',
    'Determinismo Espacial por Cuadrantes Oficiales 400 × 400 m.',
    'Predicción Vectorial + Histéresis de 40 m Anti-Thrashing.',
    'Asincronía Pura Zero-Spike mediante Addressables y Corrutinas/Jobs.',
    'Presupuestos Estrictos Multiplataforma PC / Tablet / Mobile 6 GB.',
    'Persistencia Granular por Sector (ISaveable) y Replicación Netcode (IReplicable).',
    'Escalabilidad Estructural >100 km² para Expansiones Anuales Live Ops.',
  ],
  leadershipTeam: [
    'Principal Engine Programmer',
    'Chief Technology Officer (CTO)',
    'Technical Director',
    'Lead World Streaming Engineer',
    'Lead Open World Architect',
    'Performance Director',
    'Principal Unity Engineer',
    'DevOps Lead',
    'Executive Producer',
  ],
  executiveSummary:
    'Sprint 2 implementa e integra el sistema nervioso del mundo abierto de PROJECT ESTRECHO sobre el núcleo Sprint 0 y el loop jugable de Sprint 1. Divide el Estrecho en una malla determinista de cuadrantes de 400 × 400 m con cargas predictivas, descarga inteligente con histéresis de 40 m, presupuestos cerrados de RAM/VRAM por dispositivo y herramientas de depuración en vivo.',
};

export const S2_PARTS: readonly SprintTwoPartMeta[] = [
  {
    id: 's2_part_1_arch_divisions_load',
    numeral: 'Parte I',
    title: 'Arquitectura, Cuadrantes 400×400 m, Predicción y Persistencia',
    chapterRange: 'Capítulos 01–17',
  },
  {
    id: 's2_part_2_entities_culling_memory',
    numeral: 'Parte II',
    title: 'Streaming por Entidades, Atmósfera Regional, Culling, Pooling y RAM/VRAM',
    chapterRange: 'Capítulos 18–35',
  },
  {
    id: 's2_part_3_perf_qa_backlogs_closure',
    numeral: 'Parte III',
    title: 'Optimización Multiplataforma, Telemetría, QA Estrés, DoR/DoD, ADR-S2 y Cierre',
    chapterRange: 'Capítulos 36–50',
  },
];

export const S2_FOLDER_TREE = `Assets/
├── _Project/
│   ├── Assemblies/
│   │   ├── ProjectEstrecho.Streaming.asmdef
│   │   ├── ProjectEstrecho.Streaming.Spawners.asmdef
│   │   ├── ProjectEstrecho.Streaming.Atmosphere.asmdef
│   │   ├── ProjectEstrecho.Streaming.Optimization.asmdef
│   │   └── ProjectEstrecho.Streaming.EditorTools.asmdef
│   ├── ScriptableObjects/Streaming/
│   │   ├── WorldGridConfig_WMP10.asset
│   │   ├── StreamingBudget_PC_Desktop.asset
│   │   ├── StreamingBudget_Tablet_High.asset
│   │   ├── StreamingBudget_Mobile_6GB.asset
│   │   └── RegionAtmosphereRegistry.asset
│   ├── Prefabs/Streaming/
│   │   ├── WorldStreamingRoot.prefab
│   │   ├── QuadrantAnchorProbe.prefab
│   │   ├── RegionalAtmosphereVolume.prefab
│   │   └── StreamingDebugHudOverlay.prefab
│   ├── Scenes/WorldSectors/
│   │   ├── 02_WorldPersistent.unity
│   │   ├── S_0_0..S_7_7 (64 Escenas Aditivas Addressables)
│   │   └── StreamingStressHarness.unity
│   └── Scripts/Streaming/
│       ├── Core/ (WorldStreamingManager, WorldLoader, SectorManager, QuadrantManager, WorldRegistry)
│       ├── Prediction/ (VelocityPredictor, HysteresisGuard, AsyncLoadScheduler)
│       ├── Persistence/ (QuadrantStateStore, SectorReplicationSync)
│       ├── Spawners/ (NpcStreamAdapter, WildlifeStreamAdapter, VehicleStreamAdapter, BuildingStreamAdapter)
│       ├── Rendering/ (LodPolicyController, OcclusionPortalVolume, FrustumCullReporter, PooledAssetRegistry)
│       ├── Atmosphere/ (RegionalLightingBlender, RegionalWeatherModifier)
│       └── Diagnostics/ (StreamingTelemetrySampler, WorldGridDebugDrawer)
└── src/engine/managers/WorldStreamingManager.ts (Motor TypeScript en vivo)`;

export const S2_NAMESPACES_ASMDEF: readonly SprintTwoNamespaceSpec[] = [
  {
    id: 'asm_s2_core',
    assemblyName: 'ProjectEstrecho.Streaming',
    rootNamespace: 'ProjectEstrecho.Streaming',
    folderPath: 'Assets/_Project/Scripts/Streaming/Core',
    allowedDependencies: ['ProjectEstrecho.Kernel', 'Unity.Addressables', 'Unity.ResourceManager', 'Unity.Mathematics'],
    purpose: 'Orquestación central de cuadrantes 400×400m, cola asíncrona, predicción de movimiento, registro mundial e ISaveable por sector.',
  },
  {
    id: 'asm_s2_spawners',
    assemblyName: 'ProjectEstrecho.Streaming.Spawners',
    rootNamespace: 'ProjectEstrecho.Streaming.Spawners',
    folderPath: 'Assets/_Project/Scripts/Streaming/Spawners',
    allowedDependencies: ['ProjectEstrecho.Kernel', 'ProjectEstrecho.Streaming', 'ProjectEstrecho.Gameplay'],
    purpose: 'Adaptadores desacoplados para NPC, Fauna, Vehículos, Construcciones, Vegetación, Props, Audio y VFX vinculados al ciclo de vida del sector.',
  },
  {
    id: 'asm_s2_atmosphere',
    assemblyName: 'ProjectEstrecho.Streaming.Atmosphere',
    rootNamespace: 'ProjectEstrecho.Streaming.Atmosphere',
    folderPath: 'Assets/_Project/Scripts/Streaming/Atmosphere',
    allowedDependencies: ['ProjectEstrecho.Kernel', 'ProjectEstrecho.Streaming'],
    purpose: 'Curvas de iluminación dinámica por región, volumen climático regional y transiciones suaves entre biomas del Estrecho.',
  },
  {
    id: 'asm_s2_optimization',
    assemblyName: 'ProjectEstrecho.Streaming.Optimization',
    rootNamespace: 'ProjectEstrecho.Streaming.Optimization',
    folderPath: 'Assets/_Project/Scripts/Streaming/Rendering',
    allowedDependencies: ['ProjectEstrecho.Kernel', 'ProjectEstrecho.Streaming', 'Unity.Burst', 'Unity.Collections'],
    purpose: 'Object Pooling genérico, control dinámico de LOD Bias, Frustum/Occlusion reporting y vigilante en tiempo real de RAM/VRAM.',
  },
  {
    id: 'asm_s2_editor',
    assemblyName: 'ProjectEstrecho.Streaming.EditorTools',
    rootNamespace: 'ProjectEstrecho.Streaming.EditorTools',
    folderPath: 'Assets/_Project/Scripts/Streaming/Diagnostics',
    allowedDependencies: ['ProjectEstrecho.Kernel', 'ProjectEstrecho.Streaming', 'ProjectEstrecho.Streaming.Optimization'],
    purpose: 'Solo Editor/Development Build: visor 8×8 interactivo, validador automático de presupuestos y exportador de heatmaps de streaming.',
  },
];

export const S2_DIAGRAMS: readonly SprintTwoDiagramSpec[] = [
  {
    id: 's2_diag_uml',
    title: 'UML — Arquitectura de Clases World Streaming Foundation',
    kind: 'UML',
    caption: 'Relación de composición e interfaces entre Kernel, WorldStreamingManager, Scheduler y Adaptadores de Entidades.',
    source: `+---------------------------------------------------------------+
|        WorldStreamingManager (ISystem, ISaveable, IReplicable)|
+---------------------------------------------------------------+
| - _quadrants: Dictionary<string, WorldQuadrantState>          |
| - _velocityPredictor: VelocityPredictor                       |
| - _scheduler: AsyncLoadScheduler                              |
| - _activeBudget: StreamingBudgetProfileSO                     |
+---------------------------------------------------------------+
| + Tick(ctx: TickContext): void                                |
| + RequestQuadrant(coord, priority): SectorLoadHandle          |
| + CaptureSaveState() / CaptureReplicationSnapshot()           |
+----------------------+----------------------+-----------------+
                       | 1                    | 1
                       v *                    v *
+-------------------------------+   +---------------------------+
|  ISectorStreamable            |   |  IPoolableEntityAdapter   |
|  (QuadrantManager / Loader)   |   |  (NPC/Vehicle/VFX/Audio)  |
+-------------------------------+   +---------------------------+
| + SectorKey: string           |   | + PoolBudgetPerSector     |
| + Phase: SectorLifecyclePhase |   | + Acquire(transform)      |
| + OnSectorLoadRequested()     |   | + ReleaseToPool(handle)   |
+-------------------------------+   +---------------------------+`,
  },
  {
    id: 's2_diag_mermaid_full',
    title: 'Mermaid — Flujo Completo de Streaming Multiplataforma',
    kind: 'Mermaid',
    caption: 'Tubería end-to-end desde lectura de velocidad y plataforma hasta instanciación pooled y telemetría.',
    source: `flowchart TD
    A[Player / Vehicle Transform + Velocity Vector] --> B[VelocityPredictor: Lookahead 1.2s..2.4s]
    B --> C[WorldGridResolver: Cuadrantes 400x400m Anillo 3x3 + Predictivos]
    C --> D{Comprobar PlatformBudget PC/Tablet/Mobile}
    D --> E[Calcular PriorityScore & Filtrar Hysteresis 40m]
    E --> F[AsyncLoadScheduler: MaxConcurrent 4 / 2 / 1]
    F --> G[Addressables WorldLoader: Carga Aditiva Sin Freeze]
    G --> H[Spawners & Pooling: Props, NPC, Fauna, Vehiculos, Audio, VFX]
    H --> I[Restaurar QuadrantStateStore ISaveable + Sync IReplicable]
    I --> J[Emitir EventBus: streaming:quadrant_state_changed & Telemetria]`,
  },
  {
    id: 's2_diag_mermaid_load_unload',
    title: 'Mermaid — Máquina de Estados de Carga y Descarga con Histéresis',
    kind: 'Mermaid',
    caption: 'Transiciones seguras anti-thrashing para evitar cargas/descargas repetidas en bordes de cuadrante.',
    source: `stateDiagram-v2
    [*] --> UNLOADED
    UNLOADED --> QUEUED: Entra en Anillo 3x3 o Vector Predictivo
    QUEUED --> LOADING: Slot disponible en MaxConcurrentLoads
    QUEUED --> UNLOADED: Jugador retrocede antes de iniciar I/O
    LOADING --> READY: Addressables + Pools completados
    READY --> UNLOADING: Distancia > Anillo + Hysteresis 40m y Cooldown 0
    UNLOADING --> READY: Reentrada rapida de emergencia en borde
    UNLOADING --> UNLOADED: Persistir estado ISaveable y liberar VRAM/RAM`,
  },
  {
    id: 's2_diag_mermaid_asmdef',
    title: 'Mermaid — Grafo Acíclico de Assemblies (.asmdef) Sprint 2',
    kind: 'Mermaid',
    caption: 'Fronteras estrictas acíclicas sobre Kernel Sprint 0 sin contaminar ni duplicar Gameplay Sprint 1.',
    source: `graph BT
    K[ProjectEstrecho.Kernel] --> S[ProjectEstrecho.Streaming]
    S --> SP[ProjectEstrecho.Streaming.Spawners]
    S --> AT[ProjectEstrecho.Streaming.Atmosphere]
    S --> OP[ProjectEstrecho.Streaming.Optimization]
    OP --> ED[ProjectEstrecho.Streaming.EditorTools]`,
  },
];

export const S2_CSHARP_CONTRACTS: readonly SprintTwoContractSnippet[] = [
  {
    id: 's2_cs_isector',
    title: 'ISectorStreamable.cs — Contrato de Ciclo de Vida de Cuadrante',
    filePath: 'Assets/_Project/Scripts/Streaming/Core/ISectorStreamable.cs',
    category: 'Interface',
    summary: 'Define la interfaz canónica que implementa cada escena o bloque 400×400m gestionado por WorldStreamingManager.',
    codeCSharp: `using System.Threading;
using System.Threading.Tasks;

namespace ProjectEstrecho.Streaming
{
    public enum SectorLifecyclePhase : byte
    {
        Unloaded = 0,
        Queued = 1,
        Loading = 2,
        Ready = 3,
        Unloading = 4
    }

    public interface ISectorStreamable
    {
        string SectorKey { get; }
        int GridX { get; }
        int GridZ { get; }
        SectorLifecyclePhase Phase { get; }
        Task LoadAsync(CancellationToken ct);
        void ActivateSectorObjects();
        Task UnloadAsync(CancellationToken ct);
    }
}`,
  },
  {
    id: 's2_cs_budget_so',
    title: 'StreamingBudgetProfileSO.cs — Presupuestos por Plataforma',
    filePath: 'Assets/_Project/Scripts/Streaming/Core/StreamingBudgetProfileSO.cs',
    category: 'ScriptableObject',
    summary: 'Contenedor inmutable de límites máximos de memoria, lotes concurrentes y pooling para PC, Tablet y Mobile 6 GB.',
    codeCSharp: `using UnityEngine;

namespace ProjectEstrecho.Streaming
{
    [CreateAssetMenu(menuName = "Estrecho/Streaming/Platform Budget Profile")]
    public sealed class StreamingBudgetProfileSO : ScriptableObject
    {
        public string ProfileId = "PC_DESKTOP";
        [Range(1, 4)] public int MaxConcurrentLoads = 4;
        [Range(30, 120)] public int TargetFps = 60;
        public int MaxRamMb = 6144;
        public int MaxVramMb = 4096;
        public int MaxActiveObjects = 4800;
        public int MaxDrawCalls = 1800;
        public float PredictiveLookaheadSeconds = 2.1f;
        public float HysteresisMeters = 40f;
        public float DwellCooldownSeconds = 2.0f;
    }
}`,
  },
  {
    id: 's2_cs_predictor',
    title: 'VelocityPredictor.cs — Predicción Vectorial Anti-Hitch',
    filePath: 'Assets/_Project/Scripts/Streaming/Prediction/VelocityPredictor.cs',
    category: 'Scheduler',
    summary: 'Calcula el punto futuro del jugador o vehículo y pre-encola el cuadrante destino antes de cruzar el umbral 400×400m.',
    codeCSharp: `using UnityEngine;

namespace ProjectEstrecho.Streaming
{
    public sealed class VelocityPredictor
    {
        private Vector2 _smoothedVelocity;

        public Vector2 UpdateVelocity(Vector2 currentPos, Vector2 prevPos, float dt)
        {
            float safeDt = Mathf.Max(0.001f, dt);
            Vector2 instant = (currentPos - prevPos) / safeDt;
            _smoothedVelocity = Vector2.Lerp(_smoothedVelocity, instant, 0.28f);
            return _smoothedVelocity;
        }

        public Vector2Int PredictAheadQuadrant(Vector2 pos, float lookaheadSeconds, int sectorSizeMeters = 400)
        {
            Vector2 futurePos = pos + (_smoothedVelocity * lookaheadSeconds);
            int gx = Mathf.Max(0, Mathf.FloorToInt(futurePos.x / sectorSizeMeters));
            int gz = Mathf.Max(0, Mathf.FloorToInt(futurePos.y / sectorSizeMeters));
            return new Vector2Int(gx, gz);
        }
    }
}`,
  },
];

export const S2_CHAPTERS_PART_1: readonly SprintTwoChapter[] = [
  {
    id: 's2_01',
    number: 1,
    code: 'S2-01',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Objetivos del Sprint',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Convertir el mapa de World Master Plan 1.0 (3200×3200 m) en un mundo abierto continuo sin pantallas de carga durante la exploración.',
      'Implementar cuadrantes deterministas 400×400 m con predicción de movimiento, descarga por histéresis y presupuestos cerrados en PC, Tablet y Mobile.',
    ],
    technicalDescription:
      'Establece la infraestructura troncal de streaming en Unity 6 LTS y su réplica operativa en el motor TypeScript (`WorldStreamingManager`). Cierra el puente entre el contrato `SceneStreamContract` del Sprint 0 y las escenas aditivas del mundo abierto.',
    architecture: 'Subsistemas `WorldStreamingManager` (`Phase.SIMULATION`) desacoplados vía `EventBus` y registrados en `ServiceRegistry` sin dependencias circulares con Gameplay.',
    involvedClasses: ['WorldStreamingManager', 'WorldLoader', 'SectorManager', 'QuadrantManager', 'SceneStreamContract'],
    interfaces: ['ISystem', 'ISaveable<WorldStreamingSaveState>', 'IReplicable<WorldStreamingReplicationSnapshot>', 'ISectorStreamable'],
    events: ['streaming:quadrant_state_changed', 'streaming:region_changed', 'streaming:budget_warning', 'world:sector_requested'],
    executionFlow: ['1. Inicialización en Boot.', '2. Indexación espacial de 64 cuadrantes 400×400 m.', '3. Actualización por tick de anillo 3×3 y vector predictivo.', '4. Emisión de eventos tipados al bus.'],
    dependencies: ['PE-S0-1.0 (SceneStreamContract, PlatformProfile)', 'PE-WMP-1.0', 'PE-TB-1.0'],
    risks: ['Acoplar la lógica de carga al hilo principal provocando micro-congelaciones al cruzar fronteras.'],
    mitigations: ['Separación estricta de cálculo espacial en memoria de las operaciones asíncronas de instanciación escalonada por presupuesto de frame.'],
    owners: ['CTO', 'Principal Engine Programmer', 'Lead World Streaming Engineer'],
    acceptanceCriteria: ['64 cuadrantes operativos con 0 cortes de pantalla en desplazamiento continuo.', 'Compilación limpia sin ciclos de dependencias en `.asmdef` ni en TypeScript.'],
    testCases: ['TC-S2-01: Recorrido diagonal completo Vigía Sur → Búnker Norte sin pantalla de carga y <2 ms de spike en scheduler.'],
    performanceMetrics: ['Tick del planificador <= 0.35 ms en PC / <= 0.70 ms en Mobile 6 GB.'],
    multiplatformCompatibility: 'Unifica una sola arquitectura parametrizada por `StreamingBudgetProfileSO` para PC, Tablet y Mobile 6 GB.',
  },
  {
    id: 's2_02',
    number: 2,
    code: 'S2-02',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Alcance',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Delimitación formal de qué construye Sprint 2 dentro de la infraestructura abierta de PROJECT ESTRECHO.',
      'Asegurar cobertura total de arquitectura, presupuestos, pooling, culling y herramientas internas.',
    ],
    technicalDescription:
      'Incluye particionamiento 400×400 m, colas asíncronas Addressables, adaptadores de entidades (NPC, fauna, vehículos, construcción, vegetación, props, audio, VFX), atmósfera regional, LOD/Occlusion/Frustum, persistencia por cuadrante y panel de diagnóstico.',
    architecture: 'Cinco ensamblados modulares sobre Kernel Sprint 0 y gestor `WorldStreamingManager` integrado con `GameManager`, `SaveManager` y `GameWorldCanvas`.',
    involvedClasses: ['WorldStreamingManager', 'StreamingBudgetProfileSO', 'RegionAtmosphereRegistry', 'PooledAssetRegistry'],
    interfaces: ['ISystem', 'ISectorStreamable', 'IPoolableEntityAdapter'],
    events: ['streaming:quadrant_state_changed', 'streaming:debug_toggled'],
    executionFlow: ['1. Recepción de posición jugador/vehículo.', '2. Evaluación de anillos.', '3. Orquestación de cargas/descargas y pools.', '4. Telemetría en tiempo real.'],
    dependencies: ['Master Development Plan 1.0 (MDP-15..22)', 'Technical Bible 1.0 (TB-14..21)'],
    risks: ['Expansión descontrolada de alcance hacia contenido artístico final o mecánicas nuevas.'],
    mitigations: ['Control semanal de Production & Technical Directors verificando exclusión total de nuevas mecánicas en PRs de Sprint 2.'],
    owners: ['Executive Producer', 'Technical Director', 'Lead Open World Architect'],
    acceptanceCriteria: ['100 % de los módulos del alcance integrados con tests y presupuestos validados.'],
    testCases: ['TC-S2-02: Auditoría de árbol de carpetas, `.asmdef` y registro en `DataManager`.'],
    performanceMetrics: ['Cobertura 100 % del mapa oficial WMP 1.0 (3200×3200 m).'],
    multiplatformCompatibility: 'Cobertura validada sobre resoluciones Desktop 16:9, Tablet 4:3 y Mobile pantalla táctil.',
  },
  {
    id: 's2_03',
    number: 3,
    code: 'S2-03',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Exclusiones',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Blindar el canon y la estabilidad congelando elementos fuera de este sprint técnico.',
      'Evitar regresiones sobre las Biblias 1–8, la geografía WMP 1.0 y el Core Gameplay de Sprint 1.',
    ],
    technicalDescription:
      'Quedan explícitamente excluidos: creación de nuevas armas o mecánicas de combate, rediseño de POIs o costas de WMP 1.0, balanceo económico o monetización Live Ops y escultura final de terreno HDRP de arte AAA.',
    architecture: 'Protección de fronteras mediante tests de regresión y validación contra tablas inmutables de `DataManager`.',
    involvedClasses: ['DataManager', 'WorldManager', 'GameWorldCanvas'],
    interfaces: ['ISystem'],
    events: ['world:initialized'],
    executionFlow: ['1. Bloqueo de PRs que alteren catálogos canónicos.', '2. Preservación exacta de coordenadas POIs WMP 1.0.'],
    dependencies: ['PE-MI-1.0 Reglas 1–3', 'PE-WMPR-1.0 Cláusula de Inmutabilidad'],
    risks: ['Tentación de ajustar coordenadas de misiones o POIs para facilitar fronteras de cuadrantes.'],
    mitigations: ['Los cuadrantes se superponen matemáticamente en múltiplos fijos de 400 m sin mover un solo metro ningún POI ni carretera.'],
    owners: ['Technical Director', 'Comité de Revisión de Biblias'],
    acceptanceCriteria: ['Cero modificaciones en `gameCatalogs.ts`, `liveOpsCatalogs.ts` ni capítulos de Biblias 1–8.'],
    testCases: ['TC-S2-03: Verificación de checksum inmutable de las tablas `world_sectors` y `factions`.'],
    performanceMetrics: ['0 regresiones sobre el loop jugable certificado de Sprint 1.'],
    multiplatformCompatibility: 'Paridad intacta de controles y UI respecto a Sprint 1 en PC, Tablet y Mobile.',
  },
  {
    id: 's2_04',
    number: 4,
    code: 'S2-04',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Arquitectura del Streaming',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Definir la topología desacoplada por eventos, capas y adaptadores que gobierna todo el ciclo de vida espacial.',
      'Soportar transición transparente entre juego local (Singleplayer) y autoridad servidor/host (Multiplayer).',
    ],
    technicalDescription:
      'La arquitectura se organiza en cuatro estratos: (1) Núcleo Determinista Espacial (`WorldGridResolver` + `VelocityPredictor`), (2) Planificador Asíncrono (`AsyncLoadScheduler`), (3) Adaptadores de Dominio (`Spawners` y `Atmosphere`), y (4) Guardianes de Rendimiento (`MemoryWatchdog` + `ObjectPool`).',
    architecture: 'Patrón Orchestrator + State Machine por Cuadrante + Replicación autoritativa (`HOST` calcula anillo maestro; `CLIENT` interpola y replica cargas relevantes).',
    involvedClasses: ['WorldStreamingManager', 'ServiceRegistry', 'EventManager', 'GameManager'],
    interfaces: ['ISystem', 'ISaveable', 'IReplicable', 'ISectorStreamable'],
    events: ['streaming:quadrant_state_changed', 'streaming:region_changed', 'streaming:budget_warning'],
    executionFlow: ['1. Lectura posición/velocidad.', '2. Cálculo de anillo objetivo.', '3. Cola priorizada por distancia y rumbo.', '4. Carga/descarga progresiva.', '5. Notificación al bus.'],
    dependencies: ['ServiceRegistry (Fase SIMULATION)', 'EventManager'],
    risks: ['Condiciones de carrera si un jugador teletransporta mientras dos sectores están en transición `UNLOADING`.'],
    mitigations: ['Operación `recomputeStreamingImmediate` atómica que promueve cualquier sector en `UNLOADING` de vuelta a `READY` sin re-instanciar.'],
    owners: ['Principal Engine Programmer', 'Lead World Streaming Engineer'],
    acceptanceCriteria: ['Diagrama UML y 3 diagramas Mermaid implementados y validados contra código real.'],
    testCases: ['TC-S2-04: Teletransporte instantáneo entre `S_1_5` y `S_6_1` con recuperación coherente en < 100 ms.'],
    performanceMetrics: ['Latencia de notificación del bus <= 0.1 ms por transición.'],
    multiplatformCompatibility: 'Escalado automático de paralelismo: 4 lotes en PC, 2 en Tablet, 1 en Mobile 6 GB.',
  },
  {
    id: 's2_05',
    number: 5,
    code: 'S2-05',
    partId: 's2_part_1_arch_divisions_load',
    title: 'División oficial del mundo',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Asignar cada cuadrante oficial de WMP 1.0 a su macro-región canónica del Estrecho.',
      'Mantener escalabilidad matemática nativa más allá de 100 km² (rejilla `NxM` abierta).',
    ],
    technicalDescription:
      'El núcleo actual cubre `8 × 8` sectores (`3200 × 3200 m = 10.24 km²`) cartografiando las 8 regiones oficiales: `Sierra de los Alcornocales`, `Puerto Bahía`, `Gibraltar`, `Campo de Gibraltar`, `El Estrecho`, `Nueva Ceuta`, `Monte Hacho` y `Frontera Sur`. Las coordenadas negativas o `>= 8` proyectan al mismo formato `S_{gridX}_{gridZ}` permitiendo mundos >100 km² (`25 × 25 = 625 cuadrantes`).',
    architecture: 'Función pura determinista `resolveQuadrantRegion(gx, gz)` respaldada por `WorldGridConfigSO`.',
    involvedClasses: ['WorldStreamingManager', 'WorldManager', 'SceneStreamContract'],
    interfaces: ['ISystem'],
    events: ['streaming:region_changed'],
    executionFlow: ['1. Conversión métrica `floor(coord / 400)`.', '2. Generación de clave única `S_x_z`.', '3. Asociación con perfil atmosférico y acústico regional.'],
    dependencies: ['PE-WMP-1.0', 'PE-NB-1.0 (8 Regiones)', 'PE-SIM-1.0'],
    risks: ['Ambigüedad de frontera entre mar abierto del Estrecho y costa norte/sur.'],
    mitigations: ['Mapeo explícito y auditado cuadrante por cuadrante validado en la vista en vivo 8×8.'],
    owners: ['Lead Open World Architect', 'World Director'],
    acceptanceCriteria: ['64/64 cuadrantes etiquetados con región, límites métricos exactos e índice de activos estáticos.'],
    testCases: ['TC-S2-05: Validación cruzada de las 8 regiones en matriz 8×8 sin cuadrantes huérfanos.'],
    performanceMetrics: ['Complejidad O(1) para resolver sector y región desde cualquier posición `(x, y)`.'],
    multiplatformCompatibility: 'Idéntica división lógica en PC, Tablet y Mobile para garantizar paridad en co-op y PvP.',
  },
  {
    id: 's2_06',
    number: 6,
    code: 'S2-06',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Cuadrantes 400 × 400 m',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Estandarizar la geometría, colisionadores, origen flotante/local y densidad de activos dentro de cada celda de 400 × 400 m.',
      'Mantener una huella predecible de RAM/VRAM por celda independiente de su bioma.',
    ],
    technicalDescription:
      'Cada cuadrante ocupa exactamente 160.000 m². El anillo activo 3×3 mantiene 9 cuadrantes (1.44 km² continuos alrededor del jugador), más hasta 2 cuadrantes predictivos en desplazamiento rápido (máximo 11 cuadrantes residentes en PC, 9 en Tablet, 5–9 en Mobile).',
    architecture: 'Contenedor inmutable `WorldQuadrantState` con límites `[minX..maxX, minY..maxY]`, contadores de obstáculos/botín/PNJs y estimación RAM/VRAM.',
    involvedClasses: ['WorldQuadrantState', 'QuadrantManager', 'SceneStreamContract'],
    interfaces: ['ISectorStreamable'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Lectura de entidad o jugador.', '2. Indexación espacial en el bucket `S_gx_gz`.', '3. Cálculo de densidad y presupuesto.'],
    dependencies: ['SECTOR_SIZE_METERS = 400', 'WORLD_AXIS_SECTORS = 8'],
    risks: ['Concentración excesiva de props en núcleos urbanos como Puerto Bahía o Nueva Ceuta.'],
    mitigations: ['Topes duros por celda (`StreamingBudgetProfileSO`) y subdivisión en Proxy HLOD distante para edificios altos.'],
    owners: ['Lead Level Designer', 'Performance Director'],
    acceptanceCriteria: ['Ningún cuadrante supera el presupuesto máximo por celda en memoria ni en tiempo de carga.'],
    testCases: ['TC-S2-06: Medición automática de peso RAM/VRAM por celda urbana vs celda marina.'],
    performanceMetrics: ['RAM promedio por cuadrante: 19–48 MB · Tiempo medio de carga simulada: 14–44 ms.'],
    multiplatformCompatibility: 'Mismo tamaño métrico en todas las plataformas; varía la densidad de vegetación y el anillo máximo.',
  },
  {
    id: 's2_07',
    number: 7,
    code: 'S2-07',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Gestión de sectores',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Orquestar prioridades dinámicas entre el cuadrante central, los 8 adyacentes y las solicitudes predictivas o fijadas.',
      'Garantizar estabilidad determinista ante múltiples fuentes de petición.',
    ],
    technicalDescription:
      '`WorldStreamingManager` asigna una puntuación dinámica `priorityScore = 2400 - distanciaCentro + bonusPredictivo(650)` para ordenar la cola FIFO/PriorityQueue de carga y proteger sectores fijados (`pinnedManual`) en eventos de misión o bases.',
    architecture: 'Cola priorizada actualizada por frame con evaluación O(N) trivial sobre el registro espacial.',
    involvedClasses: ['WorldStreamingManager', 'SectorManager'],
    interfaces: ['ISystem'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Recolección de demanda (anillo + predictivo + pinned).', '2. Recálculo de `priorityScore`.', '3. Despacho de candidatos de mayor prioridad.'],
    dependencies: ['WorldQuadrantState'],
    risks: ['Inanición (starvation) de cuadrantes laterales si el jugador gira bruscamente en vehículo.'],
    mitigations: ['El cuadrante donde pisa el jugador y los 4 ortogonales reciben prioridad absoluta inmediata sobre diagonales lejanas.'],
    owners: ['Lead World Streaming Engineer'],
    acceptanceCriteria: ['Orden determinista de carga garantizado en giros de 180° y alta velocidad.'],
    testCases: ['TC-S2-07: Verificación de prioridad superior del sector frontal frente a sectores traseros salientes.'],
    performanceMetrics: ['Reevaluación completa de 64 sectores < 0.08 ms.'],
    multiplatformCompatibility: 'Priorización idéntica en PC, Tablet y Mobile; únicamente difiere el número de hilos de carga paralelos.',
  },
  {
    id: 's2_08',
    number: 8,
    code: 'S2-08',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Sistema de carga',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Ejecutar la carga progresiva de cuadrantes en segundo plano sin bloquear el loop a 30/60 FPS.',
      'Preservar tiempo de cuadro inferior a los límites presupuestados en Unity (`AsyncLoadPriority`).',
    ],
    technicalDescription:
      'La tubería pasa por `UNLOADED -> QUEUED -> LOADING -> READY`. Durante `LOADING`, la escena aditiva y su Addressable Group se deserializan escalonadamente (`TimeSlicing <= 2 ms/frame`) e instancian primero colisiones/terreno, luego edificios, props, NPCs y por último VFX/Audio.',
    architecture: 'Pipeline multietapa escalonado por fases críticas para evitar que vehículos o IA caigan al vacío al cruzar rápido.',
    involvedClasses: ['WorldLoader', 'AsyncLoadScheduler', 'WorldStreamingManager'],
    interfaces: ['ISectorStreamable'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Extracción de cola con cupo `maxConcurrentLoads`.', '2. Carga de terreno/colliders.', '3. Carga de arquitectura y entidades.', '4. Transición a `READY`.'],
    dependencies: ['Unity Addressables', 'Physics Scene Synchronization'],
    risks: ['Pop-in visual de edificios o colisionadores faltantes durante sprints o conducción en 4x4.'],
    mitigations: ['Los colliders estáticos y mallas Proxy HLOD cargan en el primer 30 % del ciclo `LOADING`.'],
    owners: ['Principal Engine Programmer', 'Technical Director'],
    acceptanceCriteria: ['Cero caídas de jugadores o vehículos a través del suelo al cruzar cualquier frontera a máxima velocidad.'],
    testCases: ['TC-S2-08: Prueba de conducción en Jeep 4x4 a 340 u/s cruzando 4 fronteras consecutivas.'],
    performanceMetrics: ['Spike máximo permitido en frame durante activación: < 2.5 ms PC / < 4.0 ms Mobile.'],
    multiplatformCompatibility: 'Concurrencia escalada: PC (4), Tablet (2), Mobile (1) con carga fraccionada adaptativa.',
  },
  {
    id: 's2_09',
    number: 9,
    code: 'S2-09',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Sistema de descarga',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Liberar memoria RAM y VRAM de cuadrantes lejanos antes de alcanzar los topes del dispositivo.',
      'Prevenir el efecto acordeón (carga/descarga continua) en fronteras entre sectores.',
    ],
    technicalDescription:
      'Implementa histéresis espacial estricta de `40 metros` más un `dwellCooldown` mínimo de `2.0 segundos` tras la activación. Antes de liberar objetos a `UNLOADED`, serializa cambios locales en `QuadrantStateStore` y devuelve entidades dinámicas a los Object Pools.',
    architecture: 'Banda muerta geométrica (`edgeDist > anillo + 40 m`) combinada con estado intermedio `UNLOADING` cancelable.',
    involvedClasses: ['HysteresisGuard', 'WorldStreamingManager', 'QuadrantStateStore'],
    interfaces: ['ISaveable'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Cálculo de distancia al borde del cuadrante.', '2. Comprobación `edgeDist > umbral + 40 m` y `cooldown == 0`.', '3. Snapshot de estado.', '4. Devolución al pool y liberación Addressables.'],
    dependencies: ['STREAM_HYSTERESIS_METERS = 40', 'SaveManager'],
    risks: ['Oscilación repetida de I/O si un combate tiene lugar justo sobre la línea X=1600 m.'],
    mitigations: ['Con 40 m de histéresis + 2s cooldown, retroceder y avanzar sobre la línea no dispara descargas repetidas.'],
    owners: ['Lead World Streaming Engineer', 'QA Streaming Lead'],
    acceptanceCriteria: ['0 ciclos de recarga innecesaria al caminar 50 veces adelante y atrás sobre una frontera durante 60 s.'],
    testCases: ['TC-S2-09: Test automático "Border Jitter" sobre `S_2_4 <-> S_3_4` durante 120 segundos.'],
    performanceMetrics: ['Liberación completa de referencias gestionadas y `Resources.UnloadUnusedAssets` programado solo bajo umbral crítico.'],
    multiplatformCompatibility: 'Histéresis de 40 m universal; Mobile activa limpieza de VRAM más agresiva al superar el 82 % de presupuesto.',
  },
  {
    id: 's2_10',
    number: 10,
    code: 'S2-10',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Predicción de movimiento',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Anticipar qué cuadrante atravesará el jugador o vehículo antes de alcanzar físicamente el anillo 3×3.',
      'Eliminar tiempos muertos de transición en autopistas costeras y rutas marítimas del Estrecho.',
    ],
    technicalDescription:
      'Calcula el vector velocidad suavizado exponencialmente (`0.72 * prev + 0.28 * inst`) en `WorldStreamingManager` y proyecta un lookahead de `2.1 s` (PC/Tablet) o `1.2 s` (Mobile) más punto intermedio diagonal, pre-cargando los cuadrantes adelantados con bonus de prioridad `+650`.',
    architecture: 'Filtro exponencial anti-ruido sobre velocidad real de traslación integrado en el tick `SIMULATION`.',
    involvedClasses: ['VelocityPredictor', 'WorldStreamingManager', 'VehicleManager'],
    interfaces: ['ISystem'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Muestreo de desplazamiento por frame.', '2. Suavizado vectorial.', '3. Proyección de coordenadas futuras.', '4. Pre-encolado prioritario de destino.'],
    dependencies: ['PlayerManager', 'VehicleManager'],
    risks: ['Falsos positivos de predicción ante colisiones o rebotes bruscos de vehículos.'],
    mitigations: ['El filtro exponencial + umbral mínimo de velocidad (`> 40 u/s`) evita disparos erráticos por micro-movimientos.'],
    owners: ['Lead World Streaming Engineer', 'Physics/Vehicle Lead'],
    acceptanceCriteria: ['El cuadrante destino alcanza `READY` al menos 1.0 s antes de la entrada física del vehículo.'],
    testCases: ['TC-S2-10: Simulación `simulateBurstTravel` en monitor en vivo verificando promoción `[PRED]` en el mapa 8×8.'],
    performanceMetrics: ['Tasa de acierto predictivo >= 92 % en desplazamiento por carreteras A-7 / A-369 y mar abierto.'],
    multiplatformCompatibility: 'Ventana predictiva adaptada (2.1 s PC/Tablet · 1.2 s Mobile) para no sobrecargar dispositivos de 6 GB.',
  },
  {
    id: 's2_11',
    number: 11,
    code: 'S2-11',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Streaming asíncrono',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Asegurar I/O no bloqueante, cancelación limpia y time-slicing estricto de instanciación.',
      'Garantizar estabilidad ante abortos por cambio rápido de dirección o salida al menú.',
    ],
    technicalDescription:
      'Todas las operaciones de disco, descompresión LZ4 y activación de prefabs se ejecutan bajo `AsyncOperationHandle` y `CancellationToken` vinculados a la sesión activa (`GameManager`), respetando un cupo de micro-trabajos por fotograma.',
    architecture: 'Planificador cooperativo con tokens de cancelación y colas separadas para I/O y activación en escena.',
    involvedClasses: ['AsyncLoadScheduler', 'WorldLoader', 'GameManager'],
    interfaces: ['ISectorStreamable'],
    events: ['engine:lifecycle_changed', 'streaming:quadrant_state_changed'],
    executionFlow: ['1. Creación de `CancellationTokenSource` por petición.', '2. Lectura asíncrona en background thread.', '3. Activación amortiguada en Main Thread.', '4. Confirmación `READY`.'],
    dependencies: ['Unity Addressables / AsyncOperationHandle'],
    risks: ['Memory leaks si el jugador sale al Menú Principal mientras quedan handles en curso.'],
    mitigations: ['`shutdown()` y cambios de estado a `MAIN_MENU` cancelan tokens y liberan todos los `AsyncOperationHandle` pendientes.'],
    owners: ['Principal Unity Engineer', 'CTO'],
    acceptanceCriteria: ['Cero excepciones por referencias destruidas ni fugas de handles al salir a menú durante carga activa.'],
    testCases: ['TC-S2-11: Carga + salida inmediata al Menú Principal 20 veces seguidas sin fugas de memoria.'],
    performanceMetrics: ['Descompresión LZ4 en disco SSD PC > 450 MB/s · eMMC/UFS Mobile > 120 MB/s.'],
    multiplatformCompatibility: 'Ajuste de `AsyncUploadTimeSlice` (4 ms PC · 2 ms Tablet/Mobile) y buffer de subida GPU (32/16/8 MB).',
  },
  {
    id: 's2_12',
    number: 12,
    code: 'S2-12',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Addressables',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Estructurar grupos Addressables por cuadrante, bioma compartido y arquitectura común evitando duplicación de texturas/shaders.',
      'Habilitar parches diferenciales ligeros durante Live Operations.',
    ],
    technicalDescription:
      'Tres familias de AssetGroups: (A) `Core_Shared_Common` (shaders, vegetación base y prefabs de gameplay residentes), (B) `Biome_Shared_<Region>` (materiales regionales PBR con recuento de referencias), y (C) `Sector_S_x_z` (escena aditiva y mallas únicas del cuadrante).',
    architecture: 'Grafo de dependencias Addressables optimizado con `Analyze Rules` para garantizar cero duplicación de assets entre bundles.',
    involvedClasses: ['WorldLoader', 'AddressableGroupManifestSO'],
    interfaces: ['ISectorStreamable'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Carga de catálogo remoto/local.', '2. Incremento ref-count de dependencias regionales.', '3. Descarga automática cuando ref-count == 0.'],
    dependencies: ['Unity.Addressables 2.x', 'CI/CD Build Pipeline (PE-PR-1.0)'],
    risks: ['Duplicación silenciosa de materiales compartidos dentro de 64 bundles de cuadrante disparando el tamaño del APK/IPA.'],
    mitigations: ['Regla CI bloqueante `Check Bundle Layout` antes de empaquetar cada release candidate.'],
    owners: ['DevOps Lead', 'Principal Unity Engineer'],
    acceptanceCriteria: ['0 activos duplicados detectados por Addressables Analyze; tamaño total de APK base <= límite tienda.'],
    testCases: ['TC-S2-12: Ejecución automática de `AnalyzeSelectedRules` en CI tras cada cambio en `/Scenes/WorldSectors`.'],
    performanceMetrics: ['Reducción > 42 % en tamaño acumulado respecto a prefabs monolíticos por escena.'],
    multiplatformCompatibility: 'Compresión ASTC para Android/iOS y BC7/DXT5 para PC desktop generada automáticamente por perfil de build.',
  },
  {
    id: 's2_13',
    number: 13,
    code: 'S2-13',
    partId: 's2_part_1_arch_divisions_load',
    title: 'World Loader',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Aislar las APIs de carga de escenas/activos (`Addressables.LoadSceneAsync`) detrás de una fachada testeable.',
      'Permitir simulación determinista en tests unitarios y en el motor TypeScript.',
    ],
    technicalDescription:
      '`WorldLoader` encapsula la carga física, activación progresiva, verificación de integridad y descarga limpia de cada sector, devolviendo métricas exactas de latencia en milisegundos hacia la telemetría del motor.',
    architecture: 'Patrón Adapter/Facade desacoplado de la lógica de negocio de juego.',
    involvedClasses: ['WorldLoader', 'SectorLoadHandle', 'WorldStreamingManager'],
    interfaces: ['ISectorStreamable'],
    events: ['streaming:quadrant_state_changed', 'engine:error'],
    executionFlow: ['1. Petición `LoadSectorAsync(key)`.', '2. Seguimiento progreso `0..1`.', '3. Registro tiempo real en ms.', '4. Entrega a `QuadrantManager`.'],
    dependencies: ['ProjectEstrecho.Kernel', 'Unity.Addressables'],
    risks: ['Bloqueo silencioso si un asset Addressable falta o falla su CRC tras una descarga parcial.'],
    mitigations: ['Timeout configurable + reintento con fallback a proxy de terreno básico y evento `engine:error` recuperable.'],
    owners: ['Lead World Streaming Engineer'],
    acceptanceCriteria: ['Carga y descarga verificada de los 64 sectores sin fugas de handles en pruebas automatizadas.'],
    testCases: ['TC-S2-13: Simulación de fallo I/O en `S_4_4` validando recuperación segura y reporte de error.'],
    performanceMetrics: ['Tiempo máximo de carga por cuadrante dentro de presupuesto por plataforma (<=120/180/250 ms).'],
    multiplatformCompatibility: 'Soporta lectura local SSD/UFS y Asset Delivery (Play Asset Delivery / ODR iOS) de forma transparente.',
  },
  {
    id: 's2_14',
    number: 14,
    code: 'S2-14',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Sector Manager',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Coordinar los grupos lógicos de cuadrantes y sus enlaces regionales, navmeshes aditivos y fronteras.',
      'Unificar la transición física entre tierra firme, carreteras, puentes y lámina de agua del Estrecho.',
    ],
    technicalDescription:
      '`SectorManager` administra la topología entre vecinos (`N, S, E, O` y diagonales), enlaza `NavMeshDataInstance` aditivos en los bordes de 400 m y coordina las transiciones de región atmosférica al cruzar el límite del cuadrante central.',
    architecture: 'Grafo espacial de vecindad con enlace incremental de superficies navegables y volúmenes.',
    involvedClasses: ['SectorManager', 'WorldStreamingManager', 'RegionAtmosphereRegistry'],
    interfaces: ['ISystem'],
    events: ['streaming:region_changed', 'world:sector_requested'],
    executionFlow: ['1. Detección cambio cuadrante central.', '2. Actualización anillo vecinos.', '3. Enlace de NavMeshLinks.', '4. Notificación regional.'],
    dependencies: ['Unity AI Navigation', 'WorldRegistry'],
    risks: ['Cortes invisibles de navegación IA justo en las costuras `x = k*400` entre dos sectores cargados.'],
    mitigations: ['Solapamiento de 4 m de NavMesh en bordes + validación automatizada de conectividad en rutas principales A-7 y A-369.'],
    owners: ['Lead World Streaming Engineer', 'AI Technical Lead'],
    acceptanceCriteria: ['Agentes IA y vehículos cruzan fronteras entre sectores sin perder ruta ni detenerse.'],
    testCases: ['TC-S2-14: Patrulla de la Guardia cruzando frontera `S_5_2 -> S_6_2` sin atascos de NavMesh.'],
    performanceMetrics: ['Registro/anexión de `NavMeshDataInstance` <= 1.2 ms por sector.'],
    multiplatformCompatibility: 'NavMesh ligero compartido en todas las plataformas garantizando comportamiento IA idéntico en co-op.',
  },
  {
    id: 's2_15',
    number: 15,
    code: 'S2-15',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Quadrant Manager',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Encapsular el estado autónomo, raíces de jerarquía, pools vinculados y contadores de memoria de cada celda 400×400 m.',
      'Actuar como unidad atómica de activación, pausa y serialización espacial.',
    ],
    technicalDescription:
      'Cada instancia `QuadrantManager` / `WorldQuadrantState` conoce su rango geométrico, bioma asignado, fase del ciclo de vida, entidades activas (`obstacles`, `crates`, `npcs`, dinámicos), tiempo de carga real e historial de visitas del jugador.',
    architecture: 'Componente raíz único por escena aditiva 400×400 m sincronizado con el registro en `WorldStreamingManager`.',
    involvedClasses: ['QuadrantManager', 'WorldQuadrantState'],
    interfaces: ['ISectorStreamable'],
    events: ['streaming:quadrant_state_changed'],
    executionFlow: ['1. Despertar `OnEnable` de escena aditiva.', '2. Auto-registro en `WorldRegistry`.', '3. Hidratación de estado persistido.', '4. Liberación en `Unload`.'],
    dependencies: ['WorldRegistry', 'QuadrantStateStore'],
    risks: ['Desincronización entre prefabs sueltos en escena y el conteo presupuestario del cuadrante.'],
    mitigations: ['Script de validación en Editor que exige que el 100 % de los objetos del cuadrante cuelguen del root `QuadrantManager`.'],
    owners: ['Principal Unity Engineer', 'Technical World Architect'],
    acceptanceCriteria: ['Cada cuadrante reporta sus cifras reales de obstáculos, loot, NPCs y RAM/VRAM al monitor del estudio.'],
    testCases: ['TC-S2-15: Inspección en vivo de los 64 cuadrantes en `SprintTwoView -> Monitor 8×8`.'],
    performanceMetrics: ['0 referencias estáticas globales retenidas tras descargar un `QuadrantManager`.'],
    multiplatformCompatibility: 'Aplica multiplicadores de densidad por plataforma al inicializar jerarquías de vegetación y props.',
  },
  {
    id: 's2_16',
    number: 16,
    code: 'S2-16',
    partId: 's2_part_1_arch_divisions_load',
    title: 'World Registry',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Mantener una única fuente de verdad espacial en memoria con índices O(1) por `sectorKey` y por entidad.',
      'Sustentar expansión dinámica por encima de 100 km² sin recalcular tablas estáticas.',
    ],
    technicalDescription:
      '`WorldRegistry` almacena el catálogo en vivo de todos los cuadrantes conocidos, su región asignada, POIs intersectados, cajas, obstáculos y marcadores `pinnedManual`, sirviendo consultas tanto al motor de render como a IA, SaveManager y Debug UI.',
    architecture: 'Diccionario indexado por hash `S_x_z` más particionado espacial rápido por bucket de 400 m.',
    involvedClasses: ['WorldRegistry', 'WorldStreamingManager', 'WorldManager'],
    interfaces: ['ISystem'],
    events: ['world:initialized', 'world:poi_discovered'],
    executionFlow: ['1. Construcción de rejilla en boot/nueva partida.', '2. Indexación espacial de objetos de `WorldManager`.', '3. Consultas O(1) por cámara e IA.'],
    dependencies: ['WorldManager', 'DataManager'],
    risks: ['Búsquedas lineales O(N) sobre miles de objetos en mundos expandidos >100 km².'],
    mitigations: ['Particionado estricto por celda 400×400 m de forma que el render solo inspecciona los 9 cuadrantes visibles (~15–20 % del total).'],
    owners: ['Principal Engine Programmer'],
    acceptanceCriteria: ['Consultas espaciales ejecutadas en O(1) sobre celda y con reducción comprobada de objetos evaluados en frustum.'],
    testCases: ['TC-S2-16: Benchmark de consulta de obstáculos sobre rejilla simulada de 625 cuadrantes (100 km²).'],
    performanceMetrics: ['Reducción > 75 % de candidatos evaluados por frame en render e IA.'],
    multiplatformCompatibility: 'Estructura compacta (< 2 MB para 625 cuadrantes) apta para dispositivos móviles de 6 GB.',
  },
  {
    id: 's2_17',
    number: 17,
    code: 'S2-17',
    partId: 's2_part_1_arch_divisions_load',
    title: 'Persistencia por cuadrante',
    status: 'IMPLEMENTADO MOTOR TS + UNITY',
    objectives: [
      'Recordar cambios realizados por el jugador en un sector aunque se descargue de RAM y vuelva a cargarse horas después.',
      'Mantener compatibilidad total con `SaveManager` v2 y esquema multijugador `IReplicable`.',
    ],
    technicalDescription:
      '`WorldStreamingManager` implementa `ISaveable<WorldStreamingSaveState>` (`saveKey: "world_streaming"`) y `IReplicable`, guardando cuadrantes visitados, sectores fijados, transiciones y deltas locales junto con las cajas saqueadas/construcciones de `WorldManager` y `BuildingManager`.',
    architecture: 'Serialización delta compacta por clave `S_x_z` integrada atómicamente en cada guardado de ranura.',
    involvedClasses: ['WorldStreamingManager', 'SaveManager', 'WorldManager', 'BuildingManager'],
    interfaces: ['ISaveable<WorldStreamingSaveState>', 'IReplicable<WorldStreamingReplicationSnapshot>'],
    events: ['save:completed', 'save:loaded'],
    executionFlow: ['1. Captura de deltas en descarga o `saveCurrentSession()`.', '2. Escritura con checksum.', '3. Rehidratación transparente al volver a entrar al cuadrante.'],
    dependencies: ['SaveManager (Sprint 0 + Sprint 1)', 'VehicleManager', 'BuildingManager'],
    risks: ['Crecimiento ilimitado del archivo de guardado si se serializan árboles intactos.'],
    mitigations: ['Solo se guardan deltas respecto a la semilla determinista del mapa y estados visitados/saqueados/construidos.'],
    owners: ['Technical Director', 'Backend/Persistence Engineer'],
    acceptanceCriteria: ['Alejarse 2 km, descargar el sector, guardar, recargar y comprobar preservación íntegra de cambios y sectores visitados.'],
    testCases: ['TC-S2-17: Ciclo Save/Load tras cruzar 3 sectores comprobando `visitedSectorKeys` y cajas abiertas intactas.'],
    performanceMetrics: ['Tamaño medio del bloque `world_streaming` en JSON < 4 KB.'],
    multiplatformCompatibility: 'Checksum FNV-1a idéntico en PC, Tablet y Mobile permitiendo futuras partidas guardadas cruzadas.',
  },
];
