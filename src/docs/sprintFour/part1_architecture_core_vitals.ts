import {
  SprintFourChapter,
  SprintFourContractSnippet,
  SprintFourDiagramSpec,
  SprintFourDocumentControl,
  SprintFourNamespaceSpec,
  SprintFourPartMeta,
} from './types';

export const S4_DOCUMENT_CONTROL: SprintFourDocumentControl = {
  code: 'PE-S4-1.0',
  title: 'SPRINT 4 — SURVIVAL FRAMEWORK',
  subtitle:
    'Documento Técnico y Plan Oficial de Ejecución · Framework Universal de Supervivencia (Intermedio con Profundidad: Survival with Purpose)',
  classification: 'OFICIAL · PRODUCCIÓN ACTIVA · ARQUITECTURA DE SUPERVIVENCIA',
  status: 'COMPLETADO · VALIDADO GATES A–E · LISTO PARA SPRINT 5',
  version: '1.0.0',
  sprintWindow: 'Sprint 4 (Semanas 7–8 · Ciclo 16 Semanas MDP 1.0)',
  baselineDependencies: [
    'Master Index 1.0',
    'Game Design Bible 1.0 (Supervivencia Intermedia con Profundidad)',
    'Technical Bible 1.0 (Zero-GC, Data-Driven ScriptableObjects)',
    'Art Bible 1.0 & Audio Bible 1.0 & Sonic Identity Manual 1.0',
    'Narrative Bible 1.0 & Production Bible 1.0 & QA & Live Ops Bible 1.0',
    'Studio Manual 1.0 & Master Development Plan 1.0',
    'World Master Plan 1.0 & World Master Plan Review 1.0',
    'Auditoría Integral 1.0 (PE-AI-1.0)',
    'Sprint 0 (PE-S0-1.0) · Sprint 1 (PE-S1-1.0) · Sprint 2 (PE-S2-1.0) · Sprint 3 (PE-S3-1.0)',
  ],
  governanceRule:
    'NO modifica ninguna Biblia oficial, NO altera el World Master Plan 1.0 ni redefine el canon narrativo; implementa exclusivamente los sistemas de supervivencia aprobados mediante arquitectura desacoplada y balanceada 100 % por datos.',
  permanentReusabilityRule:
    'REGLA PERMANENTE DE REUTILIZACIÓN: Ningún sistema de supervivencia podrá implementarse de forma aislada o acoplada al jugador. Todo cálculo metabólico, térmico, médico y de carga se apoya en SurvivalComponent reutilizable sobre el Character Framework (Jugador, NPC, Fauna y entidades futuras).',
  philosophyPillars: [
    'Intermedio con Profundidad ("Survival with Purpose"): significativo, legible y sin castigos punitivos abruptos.',
    'Multi-solución: cada amenaza admite múltiples respuestas tácticas (botiquín, vendaje, hoguera, refugio, hidratación).',
    'Data-Driven Total: SurvivalBalanceConfig en ScriptableObjects ajustables en caliente sin recompilar código.',
    'Penalizaciones Progresivas: degradación escalonada OPTIMAL -> STRESSED -> IMPAIRED -> CRITICAL sin muertes injustas instantáneas.',
    'Zero-GC Crítico: cero asignaciones en Update, eventos throttled y snapshots compactos listos para multijugador.',
  ],
  leadershipTeam: [
    'Survival Director',
    'Lead Gameplay Designer',
    'Technical Director & CTO',
    'Principal Gameplay Architect',
    'Systems & Medical Systems Designer',
    'UX Director',
    'Network Gameplay Architect',
    'Executive Producer',
  ],
  executiveSummary:
    'El Sprint 4 (PE-S4-1.0) inaugura el Framework Universal de Supervivencia de PROJECT ESTRECHO mediante SurvivalManager (#23 ISystem + ISaveable + IReplicable), SurvivalComponent modular, curvas metabólicas/térmicas/médicas progresivas y balanceo por datos integrado sobre los 15 componentes del Character Framework de Sprint 3, Clima, Día/Noche, Mundo, Inventario y Construcción.',
};

export const S4_PARTS: readonly SprintFourPartMeta[] = [
  {
    id: 's4_part_1_arch_vitals_recovery',
    numeral: 'PARTE I',
    title: 'Arquitectura Universal, Vitales Core y Sistema de Trauma',
    chapterRange: 'Capítulos 1 – 17',
  },
  {
    id: 's4_part_2_medical_nutrition_thermal',
    numeral: 'PARTE II',
    title: 'Medicina, Nutrición, Carga, Termorregulación y Refugios',
    chapterRange: 'Capítulos 18 – 35',
  },
  {
    id: 's4_part_3_integration_balance_closure',
    numeral: 'PARTE III',
    title: 'Integración Mundo/IA/Red, Optimización, Balance, QA y Cierre',
    chapterRange: 'Capítulos 36 – 50',
  },
];

export const S4_FOLDER_TREE = `Assets/
├── _Project/
│   ├── Survival/
│   │   ├── Core/
│   │   │   ├── Estrecho.Survival.Core.asmdef
│   │   │   ├── SurvivalManager.cs                (#23 ISystem + ISaveable + IReplicable)
│   │   │   ├── ISurvivalService.cs               (Contrato público DI sin referencias circulares)
│   │   │   └── SurvivalEventContracts.cs         (VitalChanged, ConditionToggled, ConsumableUsed)
│   │   ├── Components/
│   │   │   ├── Estrecho.Survival.Components.asmdef
│   │   │   ├── SurvivalComponent.cs              (Componente modular acoplado a CharacterComponent)
│   │   │   ├── MetabolicSubsystem.cs             (Hambre, Sed, Energía, Fatiga, Digestión)
│   │   │   ├── MedicalTraumaSubsystem.cs         (Salud, Curación, Sangrado, Lesiones, Dolor)
│   │   │   ├── PathologySubsystem.cs             (Infecciones, Enfermedades, Intoxicaciones)
│   │   │   └── ThermalAndLoadSubsystem.cs        (Temperatura, Equipo, Refugio, Peso y Carga)
│   │   ├── Data/
│   │   │   ├── Estrecho.Survival.Data.asmdef
│   │   │   ├── SurvivalBalanceConfigSO.cs        (Curvas, multiplicadores y umbrales sin código)
│   │   │   ├── ConsumableProfileSO.cs            (Alimentos, Bebidas, Medicamentos, Botiquines)
│   │   │   ├── InjuryTableSO.cs                  (Laceraciones, Fracturas, Quemaduras, Esguinces)
│   │   │   └── ThermalProtectionSO.cs            (Aislamiento térmico e impermeabilidad de equipo)
│   │   ├── Network/
│   │   │   ├── Estrecho.Survival.Network.asmdef
│   │   │   └── SurvivalReplicationSnapshot.cs    (Payload compacto con bitmask de condiciones)
│   │   └── Debug/
│   │       ├── Estrecho.Survival.Debug.asmdef
│   │       ├── SurvivalGymInspectorWindow.cs     (Edición en tiempo real y triggers de condiciones)
│   │       └── SurvivalTelemetryOverlay.cs       (Overlay Zero-GC desactivado en Release)
│   ├── ScriptableObjects/
│   │   └── Survival/
│   │       ├── Presets/ (SO_Survival_Canon.asset, SO_Survival_Relaxed.asset, SO_Survival_Harsh.asset)
│   │       └── Consumables/ (CannedRation, CookedMeat, RawMeat, Water, Bandage, Medkit)
│   └── Scenes/
│       └── TestScenes/
│           └── S4_SurvivalGym.unity              (Circuito térmico, médico, peso, refugio y consumo)`;

export const S4_NAMESPACES_ASMDEF: readonly SprintFourNamespaceSpec[] = [
  {
    id: 'asm_s4_data',
    assemblyName: 'Estrecho.Survival.Data',
    rootNamespace: 'ProjectEstrecho.Survival.Data',
    folderPath: 'Assets/_Project/Survival/Data',
    allowedDependencies: ['Estrecho.Core.Contracts', 'Estrecho.Character.Data'],
    purpose: 'Define ScriptableObjects de balance, tablas de consumibles, lesiones y protección térmica.',
  },
  {
    id: 'asm_s4_components',
    assemblyName: 'Estrecho.Survival.Components',
    rootNamespace: 'ProjectEstrecho.Survival.Components',
    folderPath: 'Assets/_Project/Survival/Components',
    allowedDependencies: [
      'Estrecho.Core.Contracts',
      'Estrecho.Character.Core',
      'Estrecho.Survival.Data',
    ],
    purpose: 'Contiene SurvivalComponent y calculadores puros Zero-GC de metabolismo, trauma, patologías y carga.',
  },
  {
    id: 'asm_s4_core',
    assemblyName: 'Estrecho.Survival.Core',
    rootNamespace: 'ProjectEstrecho.Survival.Core',
    folderPath: 'Assets/_Project/Survival/Core',
    allowedDependencies: [
      'Estrecho.Core.Contracts',
      'Estrecho.Core.Events',
      'Estrecho.Character.Core',
      'Estrecho.Survival.Data',
      'Estrecho.Survival.Components',
    ],
    purpose: 'Orquestador SurvivalManager (#23) con tick determinista, persistencia ISaveable y acceso DI.',
  },
  {
    id: 'asm_s4_network',
    assemblyName: 'Estrecho.Survival.Network',
    rootNamespace: 'ProjectEstrecho.Survival.Network',
    folderPath: 'Assets/_Project/Survival/Network',
    allowedDependencies: ['Estrecho.Core.Contracts', 'Estrecho.Survival.Components'],
    purpose: 'Serialización cuantificada con bitmask de condiciones alteradas y snapshots < 220 bytes.',
  },
  {
    id: 'asm_s4_debug',
    assemblyName: 'Estrecho.Survival.Debug',
    rootNamespace: 'ProjectEstrecho.Survival.Debug',
    folderPath: 'Assets/_Project/Survival/Debug',
    allowedDependencies: ['Estrecho.Survival.Core', 'Estrecho.Survival.Data'],
    purpose: 'Herramientas QA e inspector en vivo compiladas fuera de builds de distribución.',
  },
];

export const S4_DIAGRAMS: readonly SprintFourDiagramSpec[] = [
  {
    id: 'diag_s4_architecture',
    title: 'Diagrama 1 · Arquitectura Universal del Survival Framework y Reutilización',
    kind: 'Mermaid',
    caption: 'Acoplamiento unidireccional por contratos DI entre Mundo, Clima, Character Framework y SurvivalManager.',
    source: `flowchart TD
  W[WeatherManager + DayNightManager] -->|Temperatura, viento, lluvia| SM[SurvivalManager #23]
  BLD[BuildingManager + WorldManager] -->|Auras de hoguera y techos| SM
  INV[InventoryManager] -->|Peso transportado y consumibles| SM
  CF[CharacterFrameworkManager #22] -->|Entidades Jugador/NPC/Fauna| SC[SurvivalComponent Compartido]
  DATA[SurvivalBalanceConfigSO] -->|Curvas y umbrales puros| SM
  SM -->|Actualiza Zero-GC| SC
  SC -->|Penalizaciones progresivas| PM[PlayerManager / Locomoción / Audio / HUD]`,
  },
  {
    id: 'diag_s4_complete_flow',
    title: 'Diagrama 2 · Flujo Completo de Supervivencia en Ciclo de Tick',
    kind: 'Mermaid',
    caption: 'Tubería de evaluación continua: entorno + equipamiento -> metabolismo/digestión -> trauma -> penalizaciones.',
    source: `flowchart LR
  ENV[Entorno: Clima + Hora + Refugio + Agua] --> THERM[Sensación Térmica y Temperatura Corporal]
  GEAR[Equipo + Mochila + Peso Kg] --> PEN[Curva Progresiva de Carga y Agilidad]
  THERM --> META[Metabolismo: Hambre, Sed, Energía, Fatiga]
  FOOD[Consumo -> Cola de Digestión Simplificada] --> META
  META --> MED[Evaluación Médica: Sangrado, Lesiones, Dolor, Infección, Enfermedad]
  MED --> PEN
  PEN --> OUT[Tier Global: OPTIMAL / STRESSED / IMPAIRED / CRITICAL]
  OUT --> REP[Events Throttled + ISaveable + IReplicable Snapshot]`,
  },
  {
    id: 'diag_s4_state_machine',
    title: 'Diagrama 3 · Máquina de Estados de Supervivencia (No Punitiva Progresiva)',
    kind: 'Mermaid',
    caption: 'Transiciones graduales de estrés fisiológico con recuperación natural o intervención táctica.',
    source: `stateDiagram-v2
  [*] --> OPTIMAL: Vitales >= 80% y 0 condiciones
  OPTIMAL --> STRESSED: Deshidratación/Hambre < 65% o Sobrecarga leve
  STRESSED --> OPTIMAL: Consumo + Refugio + Digestión estable
  STRESSED --> IMPAIRED: Vital < 35%, Dolor >= 42% o Hipotermia moderada
  IMPAIRED --> STRESSED: Tratamiento médico + Descanso en refugio
  IMPAIRED --> CRITICAL: Hemorragia activa grave, Salud < 30% o Hipotermia < 34.8°C
  CRITICAL --> IMPAIRED: Botiquín + Compresión + Calor de hoguera
  CRITICAL --> DOWNED_OR_DEAD: Salud <= 0 por daño acumulativo real`,
  },
];

export const S4_CSHARP_CONTRACTS: readonly SprintFourContractSnippet[] = [
  {
    id: 'cs_s4_interface',
    title: 'ISurvivalService.cs — Contrato Público Desacoplado',
    filePath: 'Assets/_Project/Survival/Core/ISurvivalService.cs',
    category: 'Core',
    summary: 'Permite a Inventario, Combate, IA y HUD consultar o consumir ítems de supervivencia sin acoplarse al Player.',
    codeCSharp: `namespace ProjectEstrecho.Survival.Core
{
    public interface ISurvivalService
    {
        bool TryConsumeItem(string entityId, string itemId);
        void ApplyInjury(string entityId, InjuryKind kind, BodyZone zone, InjurySeverity severity);
        void RegisterShelterState(string entityId, ShelterKind kind, float thermalBonusC);
        SurvivalTier GetSurvivalTier(string entityId);
        float GetMoveSpeedMultiplier(string entityId);
    }
}`,
  },
  {
    id: 'cs_s4_component',
    title: 'SurvivalComponent.cs — Componente Reutilizable por Entidad',
    filePath: 'Assets/_Project/Survival/Components/SurvivalComponent.cs',
    category: 'Component',
    summary: 'Unifica vitales, cola de digestión, lesiones, patologías, refugio y penalizaciones para Jugador, NPC y Fauna.',
    codeCSharp: `namespace ProjectEstrecho.Survival.Components
{
    public sealed class SurvivalComponent : ICharacterComponent
    {
        public float Hunger01 { get; internal set; } = 0.92f;
        public float Thirst01 { get; internal set; } = 0.92f;
        public float Energy01 { get; internal set; } = 0.92f;
        public float Fatigue01 { get; internal set; } = 0.08f;
        public float BodyTemperatureC { get; internal set; } = 36.8f;
        public float Pain01 { get; internal set; }
        public float Infection01 { get; internal set; }
        public float Intoxication01 { get; internal set; }
        public float Illness01 { get; internal set; }
        public AlteredConditionMask ActiveConditions { get; internal set; }
        public SurvivalTier CurrentTier { get; internal set; }
    }
}`,
  },
];

export const S4_CHAPTERS_PART1: readonly SprintFourChapter[] = [
  {
    id: 's4_01_objectives',
    number: 1,
    code: 'S4-01',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Objetivos del Sprint',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Implementar la arquitectura universal de supervivencia "Intermedio con Profundidad" (Survival with Purpose).',
      'Garantizar reutilización estricta sobre CharacterFrameworkManager para Jugador, NPC, Fauna y entidades futuras.',
      'Permitir ajuste completo de curvas, pesos, temperaturas y consumibles mediante datos sin recompilar código.',
      'Superar las 5 Puertas de Calidad (Gates A–E) con 0 errores Sev-0/Sev-1 en PC, Tablet y Móvil.',
    ],
    functionalDescription:
      'Establece la base jugable oficial de supervivencia coherente con Game Design Bible 1.0: sistemas significativos que premian la preparación táctica (alimento, agua, refugio, tratamiento médico) sin abrumar con microgestión punitiva ni castigos letales instantáneos.',
    architecture: 'SurvivalManager (#23 ISystem) coordinando SurvivalComponent por entidad mediante DI unidireccional.',
    involvedComponents: ['SurvivalManager', 'SurvivalComponent', 'SurvivalBalanceConfig'],
    interfaces: ['ISystem', 'ISaveable<SurvivalSaveState>', 'IReplicable<SurvivalReplicationSnapshot>'],
    events: ['survival:state_updated', 'survival:balance_updated'],
    technicalFlow: [
      'ServiceRegistry registra SurvivalManager en fase DOMAIN tras CharacterFrameworkManager.',
      'SurvivalManager enlaza eventos climáticos, horarios, inventario y refugios.',
      'Ejecuta evaluación metabólica y médica por lotes sin asignaciones en caliente.',
    ],
    dependencies: ['PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-S3-1.0'],
    risks: ['Sobrecarga cognitiva al jugador o penalizaciones que rompan el ritmo de combate.'],
    mitigations: ['Curvas progresivas escalonadas en 4 Tiers y presets de balance ajustables en tiempo real.'],
    owners: ['Survival Director', 'Technical Director', 'Lead Gameplay Designer'],
    testCases: ['TC-S4-01: Arranque completo de los 23 ISystem sin ciclos ni advertencias.', 'TC-S4-02: Simulación simultánea de Jugador, NPC y Fauna.'],
    metrics: ['23 ISystem activos sin ciclos', '0 asignaciones GC por tick de supervivencia'],
    pcCompatibility: 'Simulación completa a 60–144 Hz con inspector completo.',
    tabletCompatibility: 'Tick metabólico a 60 Hz con HUD adaptativo táctil.',
    mobileCompatibility: 'Throttling determinista de entidades no activas en dispositivos de 6 GB RAM.',
  },
  {
    id: 's4_02_scope',
    number: 2,
    code: 'S4-02',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Alcance',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Cubrir integralmente vitales básicos, trauma médico, patologías, consumo, digestión, peso, termorregulación, refugios y sueño.',
      'Integrar Clima, Fauna, Inventario, Edificios y Character Framework bajo contratos desacoplados.',
      'Entregar herramientas de debug, telemetría y balance por ScriptableObjects.',
    ],
    functionalDescription:
      'Incluye los 50 módulos técnicos especificados en PE-S4-1.0 ejecutables tanto en runtime Web/TS como en contratos C# Unity multiplataforma.',
    architecture: 'Módulos especializados en Estrecho.Survival.* alimentando un único modelo de estado compartido.',
    involvedComponents: ['SurvivalManager', 'MetabolicSubsystem', 'MedicalTraumaSubsystem', 'ThermalAndLoadSubsystem'],
    interfaces: ['ISurvivalService', 'IConsumableHandler', 'IShelterProvider'],
    events: ['survival:consumable_used', 'survival:condition_changed'],
    technicalFlow: [
      'Registro de perfil metabólico por categoría de personaje.',
      'Actualización continua de jugador y muestreo por intervalo de IA cercana.',
      'Serialización determinista y réplica compacta en red.',
    ],
    dependencies: ['CharacterFrameworkManager', 'InventoryManager', 'WeatherManager'],
    risks: ['Dispersión de alcance hacia mecánicas de cocina avanzada o cirugía no previstas.'],
    mitigations: ['Control estricto mediante lista de exclusiones y validación DoR/DoD.'],
    owners: ['Executive Producer', 'Survival Director'],
    testCases: ['TC-S4-03: Cobertura verificada 50/50 capítulos en DataManager e inspector vivo.'],
    metrics: ['100% de sistemas aprobados de MDP 1.0 Sprint 4 implementados'],
    pcCompatibility: 'Total.',
    tabletCompatibility: 'Total.',
    mobileCompatibility: 'Total.',
  },
  {
    id: 's4_03_exclusions',
    number: 3,
    code: 'S4-03',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Exclusiones',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Bloquear cualquier feature creep ajeno al canon de PROJECT ESTRECHO.',
      'Separar explícitamente sistemas de crafting avanzado o IA táctica profunda reservados para sprints posteriores.',
    ],
    functionalDescription:
      'Quedan fuera del Sprint 4: simulación clínica anatómica hiperrealista por órganos individuales, degradación de nutrientes por micronutrientes/vitaminas, climatización interior por física de fluidos 3D, minijuegos quirúrgicos y economía avanzada de comercio médico.',
    architecture: 'Frontera contractual estricta en ISurvivalService para evitar invadir CombatManager o QuestManager.',
    involvedComponents: ['SurvivalBalanceConfig', 'CharacterFrameworkManager'],
    interfaces: ['ISurvivalService'],
    events: ['quality:gates_evaluated'],
    technicalFlow: ['Auditoría previa contra Master Index 1.0 y Biblias 1–8 antes de fusionar PRs.'],
    dependencies: ['Master Index 1.0', 'Auditoría Integral 1.0'],
    risks: ['Intentos de añadir mecánicas hardcore no compatibles con público multiplataforma ni tablets/móviles.'],
    mitigations: ['Compuerta Gate D y Gate E bloquean cambios no aprobados en diseño.', 'Checklist DoR obligatorio.'],
    owners: ['Creative Director', 'Survival Director', 'Producer'],
    testCases: ['TC-S4-04: Verificación negativa confirmando ausencia de reglas no canónicas.'],
    metrics: ['0 desviaciones respecto a Game Design Bible 1.0'],
    pcCompatibility: 'Consistente.',
    tabletCompatibility: 'Consistente.',
    mobileCompatibility: 'Consistente.',
  },
  {
    id: 's4_04_architecture',
    number: 4,
    code: 'S4-04',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Arquitectura del Survival Framework',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Estructurar 5 ensamblados .asmdef limpios con flujo de dependencias estrictamente acíclico.',
      'Cumplir la Regla Permanente de Reutilización acoplando supervivencia a cualquier entidad válida.',
    ],
    functionalDescription:
      'La arquitectura separa contratos de datos (SO), estado por entidad (SurvivalComponent), calculadores puros sin estado y el orquestador central (SurvivalManager), eliminando referencias circulares con Personajes, Inventario o Mundo.',
    architecture: 'Capas Data -> Components -> Core -> Network -> Debug.',
    involvedComponents: ['Estrecho.Survival.Core', 'Estrecho.Survival.Components', 'Estrecho.Survival.Data', 'Estrecho.Survival.Network'],
    interfaces: ['ISystem', 'ICharacterComponent', 'ISaveable', 'IReplicable'],
    events: ['survival:state_updated', 'character:component_updated'],
    technicalFlow: [
      'SurvivalBalanceConfigSO inyecta parámetros puros.',
      'SurvivalManager lee Weather/DayNight/Inventory/Building mediante interfaces de solo lectura.',
      'Actualiza SurvivalComponent y proyecta multiplicadores progresivos sobre locomoción/stamina.',
    ],
    dependencies: ['ServiceRegistry DAG', 'CharacterFrameworkManager'],
    risks: ['Dependencia circular entre CharacterFrameworkManager y SurvivalManager.'],
    mitigations: ['CharacterFrameworkManager ignora SurvivalManager; SurvivalManager lee y sincroniza unidireccionalmente.'],
    owners: ['CTO', 'Principal Gameplay Architect'],
    testCases: ['TC-S4-05: Detector automático de grafo acíclico confirma DAG válido con 23 ISystem.'],
    metrics: ['0 dependencias circulares', '5 ensamblados .asmdef aislados'],
    pcCompatibility: 'Compilación incremental < 2s por cambio de datos.',
    tabletCompatibility: 'Cero reflexión en tiempo de ejecución.',
    mobileCompatibility: 'Baja huella binaria (< 140 KB IL2CPP).',
  },
  {
    id: 's4_05_survival_manager',
    number: 5,
    code: 'S4-05',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Survival Manager',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Centralizar el ciclo de simulación metabólica, médica y térmica bajo el sistema #23.',
      'Exponer API determinista para consumo, lesiones, refugio, presets de balance y debug QA.',
    ],
    functionalDescription:
      'SurvivalManager gestiona el registro vivo de entidades con componente de supervivencia, aplica el tick de simulación diferenciado (Jugador a frecuencia completa, NPCs/Fauna por intervalo agregado) y emite eventos throttled para HUD y Audio.',
    architecture: 'Gestor DOMAIN registrado en EngineBootstrap con soporte ISaveable e IReplicable.',
    involvedComponents: ['SurvivalManager', 'ServiceRegistry', 'EngineBootstrap'],
    interfaces: ['ISystem', 'ISaveable<SurvivalSaveState>', 'IReplicable<SurvivalReplicationSnapshot>'],
    events: ['survival:state_updated', 'survival:condition_changed', 'survival:consumable_used'],
    technicalFlow: [
      'initialize() crea el componente para char_local_player y entidades activas.',
      'update() evalúa contexto térmico, digestión, hemorragias, dolor e intoxicación.',
      'Empuja hambre/sed/infección hacia PlayerManager y StatsComponent.',
    ],
    dependencies: ['WeatherManager', 'DayNightManager', 'BuildingManager', 'InventoryManager', 'PlayerManager'],
    risks: ['Desincronización de valores entre PlayerManager y SurvivalComponent.'],
    mitigations: ['Sincronización atómica en cada ciclo de tick y tras consumo/guardado.'],
    owners: ['Lead Gameplay Programmer', 'CTO'],
    testCases: ['TC-S4-06: Consumo de ración actualiza simultáneamente InventoryManager, DigestionQueue y PlayerManager.'],
    metrics: ['Tick CPU jugador < 0.08 ms', 'Emisión de eventos throttled cada 0.5 s'],
    pcCompatibility: 'Determinista en HOST y LOCAL.',
    tabletCompatibility: 'Muestreo de IA cada 1.0 s.',
    mobileCompatibility: 'Entidades fuera de anillo excluidas del tick metabólico.',
  },
  {
    id: 's4_06_survival_component',
    number: 6,
    code: 'S4-06',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Survival Component',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Encapsular todas las variables fisiológicas y médicas en una estructura compacta por entidad.',
      'Soportar activación selectiva (supportsMetabolism) según arquetipo.',
    ],
    functionalDescription:
      'SurvivalComponent almacena Hambre, Sed, Energía, Fatiga, Temperatura Corporal, Dolor, Infección, Enfermedad, Intoxicación, Cola de Digestión, Lesiones Activas, Contexto Térmico y Tier Progresivo para cualquier entidad del mundo.',
    architecture: 'POCO / Component reutilizable indexado por entityId.',
    involvedComponents: ['SurvivalComponentState', 'SurvivalManager'],
    interfaces: ['ICharacterComponent'],
    events: ['character:component_updated'],
    technicalFlow: [
      'Instanciación desde CharacterEntityState al registrarse en el anillo de streaming.',
      'Cálculo de ProgressivePenaltyState sin asignaciones de heap.',
    ],
    dependencies: ['CharacterComponents', 'SurvivalBalanceConfig'],
    risks: ['Inflado de memoria al multiplicar entidades streamed-out.'],
    mitigations: ['Reciclaje por pool y exclusión de metabolismo en entidades hibernadas o infectados puros.'],
    owners: ['Principal Gameplay Architect'],
    testCases: ['TC-S4-07: Verificación de que Jugador, Comerciante Kael y Fauna Lobo comparten SurvivalComponentState.'],
    metrics: ['< 1.2 KB de estado en memoria por entidad activa'],
    pcCompatibility: 'Pool de hasta 120 componentes concurrentes.',
    tabletCompatibility: 'Pool limitado a 48 activos.',
    mobileCompatibility: 'Pool ajustado a 28 activos en anillo.',
  },
  {
    id: 's4_07_character_integration',
    number: 7,
    code: 'S4-07',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Integración con Character Framework',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Conectar bidireccionalmente los datos fisiológicos con StatsComponent, HealthComponent, EquipmentComponent y MovementComponent.',
      'Permitir que multiplicadores de supervivencia alteren velocidad de locomoción y regeneración de estamina.',
    ],
    functionalDescription:
      'Los resultados del SurvivalManager alimentan StatsComponent (hambre, sed, fatiga, peso/capacidad), HealthComponent (tasa de sangrado) y la velocidad de desplazamiento ejecutada por GameManager.',
    architecture: 'Sincronización unidireccional de lectura/escritura controlada sobre CharacterEntityState.',
    involvedComponents: ['CharacterFrameworkManager', 'StatsComponent', 'HealthComponent', 'EquipmentComponent', 'GameManager'],
    interfaces: ['ISurvivalService'],
    events: ['survival:state_updated', 'player:vitals_changed'],
    technicalFlow: [
      'Al reconstruir entidades (New Game / Load), SurvivalManager sincroniza sus componentes.',
      'GameManager aplica moveSpeedMultiplier durante locomoción WASD/Sprint.',
    ],
    dependencies: ['Sprint 3 PE-S3-1.0'],
    risks: ['Rotura de animaciones si la velocidad cae a 0 abruptamente.'],
    mitigations: ['Suelo mínimo garantizado moveSpeedMultiplier >= 0.45 para preservar respuesta táctil.'],
    owners: ['Character Director', 'Lead Gameplay Programmer'],
    testCases: ['TC-S4-08: Sobrecarga y lesión en pierna reducen velocidad al multiplicador exacto sin bloquear salto ni animación.'],
    metrics: ['0 rupturas de blend tree con sobrecarga o fatiga'],
    pcCompatibility: 'Blending continuo 0.45x–1.0x.',
    tabletCompatibility: 'Respuesta táctil uniforme sin retardo de input.',
    mobileCompatibility: 'Cero recálculo de IK al cambiar multiplicador.',
  },
  {
    id: 's4_08_hunger',
    number: 8,
    code: 'S4-08',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Sistema de Hambre',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Simular gasto calórico gradual sensible al esfuerzo, temperatura fría y accesibilidad.',
      'Evitar muerte instantánea por inanición aplicando degradación progresiva y límite no letal.',
    ],
    functionalDescription:
      'El hambre oscila entre 0 y 100. El frío ambiental aumenta el consumo calórico; por debajo del 25% aplica penalización moderada de velocidad (-10%) y por debajo del 5% activa advertencia crítica no punitiva sin matar de golpe al jugador sano.',
    architecture: 'MetabolicSubsystem controlado por hungerDecayPerSec en SurvivalBalanceConfig.',
    involvedComponents: ['SurvivalManager', 'PlayerManager', 'SurvivalBalanceConfig'],
    interfaces: ['ISurvivalService'],
    events: ['survival:state_updated', 'player:vitals_changed'],
    technicalFlow: [
      'Decaimiento escalado por frío (< hipotermia) y alivio de accesibilidad.',
      'Reposición paulatina vía DigestionQueue tras ingesta de alimentos.',
    ],
    dependencies: ['DayNightManager', 'WeatherManager', 'SurvivalBalanceConfig'],
    risks: ['Desgaste excesivo que obligue a comer cada minuto rompiendo exploración.'],
    mitigations: ['Curva base intermedia: > 6 minutos reales de margen operativo entre comidas completas.'],
    owners: ['Systems Designer'],
    testCases: ['TC-S4-09: Exposición prolongada al frío incrementa demanda calórica según parámetro de datos.'],
    metrics: ['Tasa base 0.24%/s (~6.9 min de reserva completa)'],
    pcCompatibility: 'Idéntica curva determinista.',
    tabletCompatibility: 'Idéntica curva determinista.',
    mobileCompatibility: 'Idéntica curva determinista.',
  },
  {
    id: 's4_09_thirst',
    number: 9,
    code: 'S4-09',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Sistema de Sed',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Diferenciar la dinámica hídrica (más ágil que el hambre) frente al calor diurno, sprint e intoxicación.',
      'Impactar la regeneración de estamina antes que la vida directa.',
    ],
    functionalDescription:
      'La hidratación decae ligeramente más rápido que el hambre (0.34%/s base) y se acelera bajo golpe de calor o intoxicación alimentaria. Por debajo de 30%, reduce la regeneración de estamina al 72%, incentivando beber antes del combate.',
    architecture: 'MetabolicSubsystem con vínculo directo a hipertermia e intoxicación.',
    involvedComponents: ['SurvivalManager', 'PlayerManager', 'ThermalAndLoadSubsystem'],
    interfaces: ['ISurvivalService'],
    events: ['survival:state_updated', 'player:vitals_changed'],
    technicalFlow: [
      'Evaluación de calor diurno + intoxicación activa.',
      'Hidratación rápida mediante Agua Purificada del Estrecho.',
    ],
    dependencies: ['WeatherManager', 'DayNightManager'],
    risks: ['Falta de agua potable en inicio de partida en Base Vigía Sur.'],
    mitigations: ['Equipamiento inicial incluye 2 cantimploras y cajas médicas de aldeas cercanas contienen agua.'],
    owners: ['Systems Designer'],
    testCases: ['TC-S4-10: Sed < 30% activa multiplicador 0.72x en staminaRegenMultiplier.'],
    metrics: ['Tasa base 0.34%/s', 'Penalización de estamina progresiva clara'],
    pcCompatibility: 'Estable.',
    tabletCompatibility: 'Estable.',
    mobileCompatibility: 'Estable.',
  },
  {
    id: 's4_10_energy',
    number: 10,
    code: 'S4-10',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Sistema de Energía',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Separar la reserva energética de medio plazo (Energy 0–100) de la estamina táctica instantánea.',
      'Alimentar la transición hacia Exhaustion cuando energía y descanso se descuidan.',
    ],
    functionalDescription:
      'La energía representa vigor operativo sostenido: se consume corriendo o luchando bajo enfermedad y se recupera comiendo alimentos calóricos, descansando en refugio o realizando ciclo de sueño.',
    architecture: 'Variable continua en SurvivalComponent enlazada a DigestionSlot y descanso.',
    involvedComponents: ['SurvivalComponent', 'SurvivalManager'],
    interfaces: ['ICharacterComponent'],
    events: ['survival:state_updated'],
    technicalFlow: [
      'Sprint drena energía a tasa suave; caminar o reposar la estabiliza.',
      'Energía <= 20 dispara condición EXHAUSTION con feedback visual/sonoro suave.',
    ],
    dependencies: ['PlayerManager.movementState'],
    risks: ['Confusión visual en HUD entre estamina (barra táctica) y energía (vital de supervivencia).'],
    mitigations: ['Separación cromática clara y barra de estamina contextual frente a panel de estado de supervivencia.'],
    owners: ['UX Director', 'Systems Designer'],
    testCases: ['TC-S4-11: Sprint sostenido reduce energía y activa EXHAUSTION al cruzar umbral 20%.'],
    metrics: ['Diferenciación clara entre estamina (segundos) y energía (minutos)'],
    pcCompatibility: 'Indicador tabular en HUD.',
    tabletCompatibility: 'Iconografía legible en 11".',
    mobileCompatibility: 'Modo compacto por color + etiqueta.',
  },
  {
    id: 's4_11_fatigue',
    number: 11,
    code: 'S4-11',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Sistema de Fatiga',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Modelar el agotamiento acumulado que limita el techo efectivo de estamina durante jornadas largas.',
      'Recompensar el uso de hogueras, refugios y pausas tácticas.',
    ],
    functionalDescription:
      'La fatiga sube de 0 a 100 durante carreras intensas, combate o sobrecarga. Superado el 60%, disminuye progresivamente la velocidad de recuperación de estamina; sobre el 72% activa EXHAUSTION.',
    architecture: 'Curva configurable en SurvivalBalanceConfig (fatigueGainSprintPerSec / fatigueRecoveryRestPerSec).',
    involvedComponents: ['SurvivalComponent', 'BuildingManager'],
    interfaces: ['ISurvivalService'],
    events: ['survival:condition_changed'],
    technicalFlow: [
      'Detección de Sprint activo vs reposo en aura de hoguera/refugio.',
      'Aplicación de multiplicador de recuperación acelerada bajo refugio.',
    ],
    dependencies: ['Sprint 3 MovementComponent', 'BuildingManager'],
    risks: ['Imposibilidad de escapar de un combate si la fatiga bloquea caminar.'],
    mitigations: ['La fatiga nunca impide caminar ni reduce la velocidad base por debajo de 0.45x; solo frena sprints continuos.'],
    owners: ['Lead Gameplay Designer'],
    testCases: ['TC-S4-12: Descansar en refugio reduce fatiga a tasa fatigueRecoveryRestPerSec.'],
    metrics: ['Recuperación x9 más rápida en refugio que al aire libre'],
    pcCompatibility: 'Audio sutil de respiración al >72%.',
    tabletCompatibility: 'Vibración háptica opcional al agotar estamina.',
    mobileCompatibility: 'Zero-overhead en cálculos.',
  },
  {
    id: 's4_12_recovery',
    number: 12,
    code: 'S4-12',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Recuperación',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Premiar al jugador bien alimentado e hidratado con recuperación natural pasiva de salud.',
      'Condicionar la regeneración pasiva a ausencia de hemorragias e intoxicaciones graves.',
    ],
    functionalDescription:
      'Cuando Hambre >= 70% y Sed >= 70%, sin sangrado activo ni intoxicación (>= 20%), el organismo regenera salud progresivamente (0.45 HP/s en ruta, 1.40 HP/s dentro de refugio).',
    architecture: 'Regla condicional en updateLocalPlayerSurvival evaluada contra naturalHealThreshold01.',
    involvedComponents: ['SurvivalManager', 'PlayerManager'],
    interfaces: ['ISystem'],
    events: ['survival:state_updated', 'player:vitals_changed'],
    technicalFlow: [
      'Comprobación de umbrales de nutrición + ausencia de hemorragia/intoxicación.',
      'Llamada a playerManager.heal() proporcional a si está en refugio.',
    ],
    dependencies: ['PlayerManager', 'BuildingManager'],
    risks: ['Regeneración pasiva excesiva que vuelva inútiles los botiquines.'],
    mitigations: ['Tasa pasiva moderada orientada a rematar curación fuera de combate; trauma agudo requiere vendaje/botiquín.'],
    owners: ['Medical Systems Designer'],
    testCases: ['TC-S4-13: Con hambre/sed >70% y sin sangrado, la salud sube progresivamente; al inducir sangrado se detiene.'],
    metrics: ['+0.45 HP/s exterior, +1.40 HP/s refugio cuando vitales >= 70%'],
    pcCompatibility: 'Determinista.',
    tabletCompatibility: 'Determinista.',
    mobileCompatibility: 'Determinista.',
  },
  {
    id: 's4_13_general_health',
    number: 13,
    code: 'S4-13',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Salud General',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Mantener una única fuente de verdad entre Salud de combate y Salud de supervivencia.',
      'Reflejar el estado médico completo en el Tier global del personaje.',
    ],
    functionalDescription:
      'Unifica HealthComponent (Sprint 3) y PlayerSessionState (Sprint 1) como barra única de integridad vital, evitando doble contabilidad entre daño por bala, hemorragia o hipotermia severa.',
    architecture: 'Sincronización autoritativa con PlayerManager.applyDamage / heal.',
    involvedComponents: ['PlayerManager', 'HealthComponent', 'SurvivalManager'],
    interfaces: ['ISurvivalService'],
    events: ['player:vitals_changed', 'player:died'],
    technicalFlow: [
      'Cualquier daño de combate o hemorragia pasa por PlayerManager.applyDamage.',
      'SurvivalManager actualiza Tier y refleja HP actual en SurvivalComponent.',
    ],
    dependencies: ['CombatManager', 'PlayerManager'],
    risks: ['Muerte silenciosa sin explicar si fue sangrado o combate.'],
    mitigations: ['El parámetro cause ("Hemorragia no tratada") queda registrado en player:died y UI de resumen.'],
    owners: ['Medical Systems Designer', 'Lead Gameplay Programmer'],
    testCases: ['TC-S4-14: Verificar coincidencia exacta 1:1 entre HP en HUD, CharacterFramework y SurvivalComponent.'],
    metrics: ['100% paridad de salud entre Sprints 1, 3 y 4'],
    pcCompatibility: 'Total.',
    tabletCompatibility: 'Total.',
    mobileCompatibility: 'Total.',
  },
  {
    id: 's4_14_healing',
    number: 14,
    code: 'S4-14',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Curación',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Combinar alivio inmediato táctico con curación sostenida mediante cola fisiológica.',
      'Soportar curación manual en jugador y aplicación futura sobre aliados o NPCs.',
    ],
    functionalDescription:
      'Los tratamientos médicos ofrecen una doble curva: estabilización inmediata (detener sangrado y recuperar un núcleo de HP) más regeneración lenta posterior modulada por descanso e hidratación.',
    architecture: 'Consumo unificado en consumeSurvivalItem(itemId, entityId) conectado a DigestionQueue.',
    involvedComponents: ['SurvivalManager', 'InventoryManager', 'SURVIVAL_CONSUMABLES_CATALOG'],
    interfaces: ['ISurvivalService'],
    events: ['survival:consumable_used', 'inventory:updated'],
    technicalFlow: [
      'Descuento atómico del ítem en InventoryManager.',
      'Aplicación inmediata + inserción de ranura lenta en digestionQueue.',
    ],
    dependencies: ['InventoryManager', 'DataManager'],
    risks: ['Spam instantáneo de vendajes en medio de tiroteo eliminando tensión táctica.'],
    mitigations: ['Separación entre efecto de estabilización y curación progresiva en cola temporal.'],
    owners: ['Medical Systems Designer'],
    testCases: ['TC-S4-15: Aplicar Botiquín Táctico restaura +65 HP, reduce dolor e inserta regeneración gradual.'],
    metrics: ['Ventana de curación gradual 8–10 s tras estabilización'],
    pcCompatibility: 'Atajos numéricos + panel médico.',
    tabletCompatibility: 'Botón táctil directo en rueda/barra rápida.',
    mobileCompatibility: 'Botón rápido contextual en amenaza de sangrado.',
  },
  {
    id: 's4_15_bleeding',
    number: 15,
    code: 'S4-15',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Sangrado',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Traducir laceraciones abiertas en hemorragias legibles con urgencia táctica justa.',
      'Ofrecer solución directa inmediata (Vendaje Estéril o Botiquín).',
    ],
    functionalDescription:
      'Cada laceración sin tratar aporta una tasa de pérdida de salud por segundo (bleedRatePerSec) escalada por severidad (Minor/Moderate/Severe) y multiplicador de datos. Al vendarse, el sangrado cesa de inmediato y la herida pasa a fase de cicatrización.',
    architecture: 'Suma agregada de lesiones activas no tratadas sincronizada a HealthComponent.bleedRatePerSec.',
    involvedComponents: ['InjuryRecord', 'SurvivalManager', 'HealthComponent'],
    interfaces: ['ISurvivalService'],
    events: ['survival:condition_changed', 'character:component_updated'],
    technicalFlow: [
      'addInjury("LACERATION") calcula bleedingPerSec y activa condición BLEEDING.',
      'update() resta HP continuo hasta usar ítem con stopsBleeding = true.',
    ],
    dependencies: ['CombatManager', 'InventoryManager'],
    risks: ['Desangramiento demasiado rápido antes de abrir inventario en móvil.'],
    mitigations: ['Tasa base moderada (~0.54 HP/s en moderado) y acceso rápido a vendaje con 1 toque.'],
    owners: ['Medical Systems Designer', 'UX Director'],
    testCases: ['TC-S4-16: Inducir sangrado -> activar alerta BLEEDING -> aplicar med_bandage -> bleedRatePerSec = 0.'],
    metrics: ['Tiempo de reacción mínimo > 60 s incluso con herida moderada'],
    pcCompatibility: 'VFX de pulso discreto + icono.',
    tabletCompatibility: 'Aviso claro sin bloquear centro de mira.',
    mobileCompatibility: 'Acceso rápido de compresión en esquina HUD.',
  },
  {
    id: 's4_16_injuries',
    number: 16,
    code: 'S4-16',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Lesiones',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Representar 4 tipos canónicos de lesión (Laceración, Fractura, Quemadura, Esguince) por zona corporal.',
      'Permitir cicatrización y retirada automática una vez tratadas y reposadas.',
    ],
    functionalDescription:
      'El sistema registra lesiones localizadas (HEAD, TORSO, ARM, LEG). Las fracturas en pierna reducen la movilidad hasta entablillarse con Botiquín; una vez tratadas, avanzan en recoveryProgress01 (más rápido en descanso) hasta sanar por completo.',
    architecture: 'Array acotado de InjuryRecord dentro de SurvivalComponentState.',
    involvedComponents: ['SurvivalComponent', 'SurvivalManager'],
    interfaces: ['ISurvivalService'],
    events: ['survival:state_updated'],
    technicalFlow: [
      'Registro de lesión con zona, severidad y contribución de dolor/sangrado.',
      'Tratamiento marca treated=true e inicia progreso de curación hacia eliminación limpia.',
    ],
    dependencies: ['Sprint 3 HealthComponent'],
    risks: ['Acumulación infinita de heridas permanentes frustrantes.'],
    mitigations: ['Cicatrización garantizada tras tratamiento y multiplicador x4 durante descanso en refugio.'],
    owners: ['Medical Systems Designer'],
    testCases: ['TC-S4-17: Fractura en pierna aplica 0.82x velocidad; botiquín la estabiliza y progreso la resuelve.'],
    metrics: ['4 clases de lesión x 4 zonas x 3 severidades soportadas'],
    pcCompatibility: 'Silueta médica detallada en panel.',
    tabletCompatibility: 'Resumen compacto por icono de zona.',
    mobileCompatibility: 'Lista simplificada con acción "Tratar".',
  },
  {
    id: 's4_17_pain',
    number: 17,
    code: 'S4-17',
    partId: 's4_part_1_arch_vitals_recovery',
    title: 'Dolor',
    status: 'VALIDADO QA + GATES',
    objectives: [
      'Modelar el impacto funcional del dolor agudo en estabilidad de puntería y agilidad sin oscurecer la pantalla.',
      'Hacer efectivo el tratamiento analgésico de vendajes, botiquines y reposo.',
    ],
    functionalDescription:
      'El dolor converge de forma suave hacia la suma de lesiones activas (suavizado exponencial). Superado el 25%, introduce una penalización progresiva de estabilidad de apuntado (aimStabilityPenalty01) y leve desaceleración; al tratar las heridas cae al piso analgésico.',
    architecture: 'Interpolación continua Zero-GC vinculada a ProgressivePenaltyState.',
    involvedComponents: ['SurvivalManager', 'CombatManager'],
    interfaces: ['ISurvivalService'],
    events: ['survival:state_updated'],
    technicalFlow: [
      'Cálculo de painTarget desde lesiones no tratadas vs tratadas (x painSuppressionFloor01).',
      'Exposición de aimStabilityPenalty01 hacia mira y retroceso.',
    ],
    dependencies: ['MedicalTraumaSubsystem', 'SettingsManager (Accesibilidad)'],
    risks: ['Efectos visuales agresivos de vértigo o desenfoque que causen cinetosis.'],
    mitigations: ['Prohibido el desenfoque agresivo si reducedMotion está activo; retroalimentación limpia de audio/mira.'],
    owners: ['UX Director', 'Audio Director', 'Medical Systems Designer'],
    testCases: ['TC-S4-18: Con dolor > 50%, aimStabilityPenalty01 escala linealmente y baja al aplicar med_medkit.'],
    metrics: ['0 shaders invasivos con reducedMotion activado'],
    pcCompatibility: 'Micro-oscilación de retícula calibrada.',
    tabletCompatibility: 'Asistencia de apuntado mantiene fluidez.',
    mobileCompatibility: 'Cero efectos post-proceso costosos de dolor.',
  },
];
