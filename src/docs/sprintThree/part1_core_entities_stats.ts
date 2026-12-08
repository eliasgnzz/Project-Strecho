import {
  SprintThreeChapter,
  SprintThreeContractSnippet,
  SprintThreeDiagramSpec,
  SprintThreeDocumentControl,
  SprintThreeNamespaceSpec,
  SprintThreePartMeta,
} from './types';

export const S3_DOCUMENT_CONTROL: SprintThreeDocumentControl = {
  code: 'PE-S3-1.0',
  title: 'PROJECT ESTRECHO — SPRINT 3: CHARACTER FRAMEWORK (PE-S3-1.0)',
  subtitle:
    'Documento Técnico y Plan Oficial de Ejecución del Framework Universal de Personajes Basado en Composición',
  classification: 'Documento Técnico de Ejecución — Arquitectura de Personajes (No Biblia)',
  status: 'COMPLETADO · GATES A–E CERTIFICADOS',
  version: '1.0',
  sprintWindow: 'Semanas 13–16 · Post-World Streaming Foundation (M3 Characters)',
  baselineDependencies: [
    'Master Index 1.0 (PE-MI-1.0)',
    'Biblias Aprobadas Rangos 1–8',
    'Master Development Plan 1.0 (PE-MDP-1.0)',
    'Auditoría Integral 1.0 (PE-AI-1.0)',
    'World Master Plan 1.0 (PE-WMP-1.0)',
    'Sprint 0 Kernel (PE-S0-1.0)',
    'Sprint 1 Core Gameplay (PE-S1-1.0)',
    'Sprint 2 World Streaming (PE-S2-1.0)',
  ],
  governanceRule:
    'Sprint 3 NO modifica ninguna Biblia, NO altera World Master Plan 1.0, NO redefine narrativa ni introduce mecánicas fuera del canon aprobado.',
  newStudioReusabilityRule:
    'NORMA PERMANENTE DE ESTUDIO (SPRINT 3+): Ningún sistema podrá implementarse de forma aislada. Todo componente deberá diseñarse pensando en su reutilización por el jugador, NPCs, IA, herramientas internas y futuras expansiones.',
  philosophyPillars: [
    'Character First & Arquitectura Orientada a Componentes (15 componentes modulares reutilizables).',
    'Una única base (EntityBase -> CharacterBase) para Jugador, NPCs, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna y Entidades Futuras.',
    'Bajo acoplamiento, alta cohesión, SOLID, DRY, KISS y Zero-GC crítico.',
    'Preparado nativamente para Netcode autoritativo, IA avanzada, IK/Layers y Streaming 400×400 m.',
    'Escalable durante más de 5 años bajo presupuestos estrictos PC, Tablet y Móvil 6 GB.',
  ],
  leadershipTeam: [
    'Character Director & Principal Gameplay Architect',
    'Lead Gameplay Programmer & Technical Director',
    'Animation Director & AI Systems Architect',
    'CTO, Network Gameplay Architect & Executive Producer',
  ],
  executiveSummary:
    'Sprint 3 implementa el Framework Universal de Personajes de PROJECT ESTRECHO mediante composición estricta de 15 componentes modulares compartidos por el jugador, civiles, comerciantes, fuerzas policiales y militares, miembros de las 7 facciones, enemigos infectados, fauna y entidades extensibles de expansión a 5 años.',
};

export const S3_PARTS: readonly SprintThreePartMeta[] = [
  {
    id: 's3_part_1_core_entities_stats',
    numeral: 'I',
    title: 'Objetivos, Arquitectura Base, Identidad, Perfiles, Registro y Supervivencia',
    chapterRange: 'S3-01 a S3-17',
  },
  {
    id: 's3_part_2_locomotion_anim_interaction',
    numeral: 'II',
    title: 'Metabolismo, Movimiento Avanzado, Estados, Equipo y Sistema de Animación',
    chapterRange: 'S3-18 a S3-36',
  },
  {
    id: 's3_part_3_ai_persist_gates_closure',
    numeral: 'III',
    title: 'Interacción, IA, Facciones, Persistencia, Red, Streaming, QA, Gates A–E y Cierre',
    chapterRange: 'S3-37 a S3-50',
  },
];

export const S3_FOLDER_TREE = `Assets/_Project/
├── Scripts/Characters/
│   ├── Core/
│   │   ├── Estrecho.Characters.Core.asmdef
│   │   ├── EntityBase.cs
│   │   ├── CharacterBase.cs
│   │   ├── CharacterRegistry.cs
│   │   └── Interfaces/ (ICharacterComponent, IDamageable, IHealable, IStaminaConsumer, IEquippable)
│   ├── Components/
│   │   ├── Estrecho.Characters.Components.asmdef
│   │   ├── IdentityComponent.cs · HealthComponent.cs · StatsComponent.cs
│   │   ├── InventoryComponent.cs · EquipmentComponent.cs · InteractionComponent.cs
│   │   ├── AnimationComponent.cs · MovementComponent.cs · StaminaComponent.cs
│   │   ├── ReputationComponent.cs · FactionComponent.cs · SaveComponent.cs
│   │   └── NetworkComponent.cs · AudioComponent.cs · VFXComponent.cs
│   ├── Data/
│   │   ├── Estrecho.Characters.Data.asmdef
│   │   ├── CharacterProfileSO.cs · CharacterDefinitionSO.cs · LocomotionStatesSO.cs
│   ├── Animation/
│   │   ├── Estrecho.Characters.Animation.asmdef
│   │   └── AnimatorControllerBridge.cs · FootHandIKSolver.cs · RootMotionCoordinator.cs
│   ├── Network/
│   │   ├── Estrecho.Characters.Network.asmdef
│   │   └── CharacterNetworkSerializer.cs · CharacterStreamHydrator.cs
│   └── EditorDebug/
│       └── CharacterInspectorWindow.cs · CharacterStressSpawner.cs
├── ScriptableObjects/Characters/ (Profiles/ · Definitions/ · EquipmentTables/)
├── Prefabs/Characters/ (PF_CharacterUniversalRoot.prefab + Variantes Player/NPC/Police/Military/Infected/Fauna)
└── Scenes/Dev/S3_CharacterGym.unity

# Paridad Live Motor TypeScript (/src/engine/)
├── character/CharacterComponents.ts
├── character/CharacterRegistry.ts
└── managers/CharacterFrameworkManager.ts (#22 ISystem + ISaveable + IReplicable)`;

export const S3_NAMESPACES_ASMDEF: readonly SprintThreeNamespaceSpec[] = [
  {
    id: 's3_asm_core',
    assemblyName: 'Estrecho.Characters.Core',
    rootNamespace: 'Estrecho.Characters.Core',
    folderPath: 'Assets/_Project/Scripts/Characters/Core/',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Estrecho.Streaming.Contracts'],
    purpose: 'Contiene EntityBase, CharacterBase, registro O(1) y contratos de los 15 componentes sin lógica acoplada a un tipo de entidad.',
  },
  {
    id: 's3_asm_components',
    assemblyName: 'Estrecho.Characters.Components',
    rootNamespace: 'Estrecho.Characters.Components',
    folderPath: 'Assets/_Project/Scripts/Characters/Components/',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Characters.Core', 'Estrecho.Characters.Data', 'Estrecho.Gameplay.Inventory'],
    purpose: 'Implementa los 15 componentes modulares reutilizables (Identity, Health, Stats, Inventory, Equipment, Interaction, Animation, Movement, Stamina, Reputation, Faction, Save, Network, Audio, VFX).',
  },
  {
    id: 's3_asm_data',
    assemblyName: 'Estrecho.Characters.Data',
    rootNamespace: 'Estrecho.Characters.Data',
    folderPath: 'Assets/_Project/Scripts/Characters/Data/',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Characters.Core'],
    purpose: 'Aloja ScriptableObjects de CharacterProfileSO, CharacterDefinitionSO y tablas de equipamiento modular.',
  },
  {
    id: 's3_asm_animation',
    assemblyName: 'Estrecho.Characters.Animation',
    rootNamespace: 'Estrecho.Characters.Animation',
    folderPath: 'Assets/_Project/Scripts/Characters/Animation/',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Characters.Core', 'Estrecho.Characters.Components'],
    purpose: 'Gestiona Animator Controller unificado, Blend Trees 2D, Animation Layers, IK de pies/manos y coordinación Root Motion.',
  },
  {
    id: 's3_asm_network',
    assemblyName: 'Estrecho.Characters.Network',
    rootNamespace: 'Estrecho.Characters.Network',
    folderPath: 'Assets/_Project/Scripts/Characters/Network/',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Characters.Core', 'Estrecho.Characters.Components', 'Estrecho.Streaming.Core'],
    purpose: 'Puente de hidratación con WorldStreamingManager (Sprint 2), persistencia ISaveable (Sprint 0) y delta snapshots IReplicable.',
  },
];

export const S3_DIAGRAMS: readonly SprintThreeDiagramSpec[] = [
  {
    id: 's3_diag_arch',
    title: 'Diagrama de Arquitectura del Character Framework (Composición)',
    kind: 'Mermaid',
    caption: 'Toda entidad viva comparte EntityBase -> CharacterBase ensamblado mediante los 15 componentes reutilizables y coordinado por CharacterRegistry.',
    source: `flowchart TB
  EB[EntityBase: GUID + Pooled Lifecycle + IStreamable] --> CB[CharacterBase: Bus Local + Component Registry]
  CB --> C1[IdentityComponent]
  CB --> C2[Health & Stamina & Stats]
  CB --> C3[Inventory & Equipment]
  CB --> C4[Movement & Animation + IK/Layers]
  CB --> C5[Interaction & Faction & Reputation]
  CB --> C6[Save & Network IReplicable]
  CB --> C7[Audio & VFX]
  REG[CharacterRegistry + Profile/Definition SO] --> CB
  STR[WorldStreamingManager S2] -->|Hydrate / Dehydrate| EB
  AI[AIManager] -->|Brain Driver| CB
  PL[PlayerInput Driver] -->|Control Authority| CB`,
  },
  {
    id: 's3_diag_lifecycle',
    title: 'Flujo Completo del Ciclo de Vida de un Personaje (Pool → Streaming → Muerte/Guardado)',
    kind: 'Mermaid',
    caption: 'Integración limpia sin garbage collection entre Object Pool, CharacterDefinitionSO, cuadrantes 400×400 m y SaveManager.',
    source: `sequenceDiagram
  participant S as WorldStreamingManager (S2)
  participant R as CharacterRegistry (S3)
  participant C as CharacterBase + 15 Components
  participant D as Brain Driver (Player / AI)
  participant SV as SaveManager (S0)
  S->>R: OnQuadrantActivated(S_gx_gz)
  R->>C: RentFromPool(definitionId, savedDeltas)
  C->>C: OnAttach() en los 15 Componentes
  C->>D: BindDriver(LocalPlayer | NPC | Police | Fauna)
  loop Tick 60Hz/30Hz (LOD dependiente)
    D->>C: Write Movement/Action Intent
    C->>C: Update Health/Stamina/Stats/Anim/IK
  end
  S->>R: OnQuadrantUnloaded(S_gx_gz)
  C->>SV: SaveComponent.CaptureDelta()
  C->>C: OnDetach() -> ReturnToPool (Zero-GC)`,
  },
  {
    id: 's3_diag_fsm',
    title: 'Máquina de Estados Universal del Personaje (Character FSM)',
    kind: 'Mermaid',
    caption: 'FSM única compartida por jugador y NPCs que controla locomoción, posturas, vaulting, escalada/natación preparadas e incapacitación.',
    source: `stateDiagram-v2
  [*] --> IDLE
  IDLE --> WALK: moveSpeed > 0.1
  WALK --> SPRINT: sprint & stamina > 0
  SPRINT --> WALK: release sprint / exhausted
  IDLE --> CROUCH_IDLE: toggle crouch
  WALK --> CROUCH_WALK: crouch
  WALK --> AIRBORNE_JUMP: jump & grounded
  WALK --> VAULT_CLIMB: obstacle low + vault
  VAULT_CLIMB --> WALK: exit vault
  WALK --> CLIMB_PREP: ladder/ledge probe
  WALK --> SWIM_PREP: waterDepth > 1.2m
  IDLE --> IN_VEHICLE: enter seat
  SPRINT --> DEAD: hp <= 0
  WALK --> DEAD: hp <= 0
  IDLE --> DEAD: hp <= 0`,
  },
];

export const S3_CSHARP_CONTRACTS: readonly SprintThreeContractSnippet[] = [
  {
    id: 'cs_s3_entity_base',
    title: 'EntityBase y CharacterBase con Registro O(1) de Componentes',
    filePath: 'Assets/_Project/Scripts/Characters/Core/CharacterBase.cs',
    category: 'Base',
    summary: 'Elimina jerarquías rígidas: tanto el Jugador como Civiles, Comerciantes, Militares, Infectados y Fauna instancian CharacterBase con componentes tipados.',
    codeCSharp: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace Estrecho.Characters.Core
{
    public interface ICharacterComponent
    {
        bool Enabled { get; set; }
        void OnAttach(CharacterBase owner);
        void OnDetach();
        void OnTick(float deltaTime);
    }

    public abstract class EntityBase : MonoBehaviour
    {
        public string PersistentGuid { get; protected set; }
        public string CurrentSectorKey { get; set; }
        public virtual void OnPooledSpawn(string guid, string sectorKey)
        {
            PersistentGuid = guid;
            CurrentSectorKey = sectorKey;
        }
        public virtual void OnPooledDespawn() { }
    }

    public sealed class CharacterBase : EntityBase
    {
        private readonly Dictionary<Type, ICharacterComponent> _components = new(16);
        private readonly List<ICharacterComponent> _tickables = new(16);

        public T RegisterComponent<T>(T component) where T : class, ICharacterComponent
        {
            var t = typeof(T);
            _components[t] = component;
            if (!_tickables.Contains(component)) _tickables.Add(component);
            component.OnAttach(this);
            return component;
        }

        public bool TryGetComponentModule<T>(out T component) where T : class, ICharacterComponent
        {
            if (_components.TryGetValue(typeof(T), out var found) && found is T typed)
            {
                component = typed;
                return true;
            }
            component = null;
            return false;
        }

        public void StepComponents(float dt)
        {
            for (int i = 0; i < _tickables.Count; i++)
            {
                if (_tickables[i].Enabled) _tickables[i].OnTick(dt);
            }
        }

        public override void OnPooledDespawn()
        {
            for (int i = _tickables.Count - 1; i >= 0; i--) _tickables[i].OnDetach();
            base.OnPooledDespawn();
        }
    }
}`,
  },
  {
    id: 'cs_s3_health_stats',
    title: 'Contratos Salud, Daño, Curación y Metabolismo Reutilizables',
    filePath: 'Assets/_Project/Scripts/Characters/Components/HealthComponent.cs',
    category: 'Component',
    summary: 'Unifica daño, sangrado, resistencia/fatiga, hambre, sed y curación para Player y NPCs bajo interfaces desacopladas.',
    codeCSharp: `namespace Estrecho.Characters.Components
{
    public readonly struct DamagePayload
    {
        public readonly float Amount;
        public readonly string SourceEntityId;
        public readonly float BleedChance;
        public readonly float InfectionAdd;
        public DamagePayload(float amount, string sourceId, float bleed = 0f, float inf = 0f)
        {
            Amount = amount; SourceEntityId = sourceId; BleedChance = bleed; InfectionAdd = inf;
        }
    }

    public interface IDamageable
    {
        bool IsDead { get; }
        void ApplyDamage(in DamagePayload payload);
    }

    public interface IHealable
    {
        void Heal(float amount, bool stopBleeding);
    }

    public interface IStaminaConsumer
    {
        float NormalizedStamina { get; }
        bool TryConsumeStamina(float amount);
    }
}`,
  },
  {
    id: 'cs_s3_definition_so',
    title: 'CharacterProfileSO y CharacterDefinitionSO (Data-Driven)',
    filePath: 'Assets/_Project/Scripts/Characters/Data/CharacterDefinitionSO.cs',
    category: 'Registry',
    summary: 'Define arquetipos desde editor sin duplicar código: cada facción, policía, militar, comerciante o animal referencia su Profile + Equipment + Animator.',
    codeCSharp: `using UnityEngine;

namespace Estrecho.Characters.Data
{
    public enum CharacterCategory
    {
        Player, Civilian, Merchant, FactionMember, Police, Military, Infected, Wildlife, Special, Extensible
    }

    [CreateAssetMenu(menuName = "Estrecho/Characters/CharacterProfile")]
    public sealed class CharacterProfileSO : ScriptableObject
    {
        public string ProfileId;
        public CharacterCategory Category;
        public float MaxHealth = 100f;
        public float MaxStamina = 100f;
        public float BaseMoveSpeed = 5.2f;
        public float MaxCarryWeightKg = 45f;
        public bool EnableSurvivalMetabolism = true;
        public bool EnableVaultAndClimb = true;
        public bool EnableSwimming = true;
        public RuntimeAnimatorController AnimatorController;
    }

    [CreateAssetMenu(menuName = "Estrecho/Characters/CharacterDefinition")]
    public sealed class CharacterDefinitionSO : ScriptableObject
    {
        public string DefinitionId;
        public CharacterProfileSO Profile;
        public string FactionId;
        public bool CanTrade;
        public string DialogueId;
        public string[] ModularAppearanceIds;
        public string[] DefaultEquipmentIds;
    }
}`,
  },
];

export const S3_CHAPTERS_PART_1: readonly SprintThreeChapter[] = [
  {
    id: 's3_01',
    number: 1,
    code: 'S3-01',
    partId: 's3_part_1_core_entities_stats',
    title: 'Objetivos del Sprint',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Establecer el Framework Universal de Personajes mediante arquitectura basada en composición compartida por todas las entidades vivas.',
      'Garantizar que Jugador, NPCs, Comerciantes, Policías, Militares, las 7 Facciones, Infectados, Fauna y futuras entidades hereden exactamente la misma base técnica.',
    ],
    functionalDescription:
      'Unifica creación, simulación, equipamiento, animación, persistencia, streaming y red de personajes en un framework modular escalable más allá de 5 años sin contradecir el canon.',
    architecture: 'Composition-over-inheritance con 15 componentes atómicos gestionados desde CharacterFrameworkManager (#22 ISystem) y CharacterBase en Unity 6 LTS.',
    involvedClasses: ['CharacterFrameworkManager', 'CharacterBase', 'EntityBase', 'CharacterRegistry'],
    interfaces: ['ISystem', 'ICharacterComponent', 'ISaveable', 'IReplicable'],
    events: ['engine:system_initialized', 'character:component_updated'],
    technicalFlow: ['Kickoff Sprint 3 -> Creación contratos 15 componentes -> Integración Player/AI/World -> Auditoría Gates A–E.'],
    dependencies: ['PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-MDP-1.0'],
    risks: ['Duplicar lógica separada entre PlayerManager y AIManager rompiendo la reutilización exigida.'],
    mitigations: ['Todo componente diseñado bajo la norma obligatoria de reutilización multi-actor y validación Gate B (Arquitectura).'],
    owners: ['Character Director', 'Principal Gameplay Architect', 'CTO'],
    testCases: ['TC-S3-01: Verificar en motor vivo que Jugador, NPCs, Militares, Infectados y Fauna usan los 15 componentes de CharacterFrameworkManager.'],
    metrics: ['100 % entidades vivas sobre arquitectura unificada', '15 componentes reutilizables'],
    pcCompatibility: 'Perfil completo 60+ FPS con actualización completa de IK, capas y físicas.',
    tabletCompatibility: 'Escala uniforme a 60 FPS manteniendo exactamente los mismos contratos.',
    mobileCompatibility: 'LOD de actualización escalonada para preservar 30–45 FPS en 6 GB RAM.',
  },
  {
    id: 's3_02',
    number: 2,
    code: 'S3-02',
    partId: 's3_part_1_core_entities_stats',
    title: 'Alcance',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Acotar el entregable al núcleo de arquitectura universal de personajes: componentes, identidades, atributos, movimiento/vault, animación/IK, equipo modular, red y streaming.',
    ],
    functionalDescription:
      'Cubre el soporte estructural completo para Jugador, Civiles, Comerciantes, 7 Facciones, Policías, Militares, Infectados, Fauna, Personajes Especiales y plantilla extensible.',
    architecture: 'Cinco ensamblados .asmdef desacoplados en Unity + CharacterFrameworkManager conectado al contenedor DI ServiceRegistry.',
    involvedClasses: ['CharacterFrameworkManager', 'CharacterRegistry', 'CharacterComponents'],
    interfaces: ['ICharacterComponent', 'ICharacterRegistry'],
    events: ['character:component_updated'],
    technicalFlow: ['EntityBase -> CharacterBase -> 15 Componentes -> Integración S0/S1/S2.'],
    dependencies: ['Master Index 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0'],
    risks: ['Scope creep adelantando árboles complejos de comportamiento de IA o misiones narrativas completas de Sprint 4+.'],
    mitigations: ['Limitar IA y Reputación a puertos e interfaces limpias preparatorias aprobadas.'],
    owners: ['Executive Producer', 'Character Director'],
    testCases: ['TC-S3-02: Auditar cobertura de las 10 categorías de entidad dentro de CHARACTER_PROFILES y CHARACTER_DEFINITIONS.'],
    metrics: ['10 perfiles base · 14 definiciones iniciales cubiertas'],
    pcCompatibility: 'Cobertura integral sin restricciones.',
    tabletCompatibility: 'Paridad funcional idéntica en UI e inspección táctil.',
    mobileCompatibility: 'Igual contrato lógico con pools acotados al perfil Mobile 6 GB.',
  },
  {
    id: 's3_03',
    number: 3,
    code: 'S3-03',
    partId: 's3_part_1_core_entities_stats',
    title: 'Exclusiones',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Evitar contaminación de alcance prohibiendo crear nuevas mecánicas fuera de Biblias, alterar geografía WMP 1.0 o reescribir narrativa.',
    ],
    functionalDescription:
      'Excluye explícitamente creación de árboles finales de diálogo, campañas de combate IA avanzadas (Sprint 4), crafteo avanzado nuevo o cambios de balanceo económico canon.',
    architecture: 'Frontera estricta entre Character Framework (capacidades) y Gameplay Content Authors (sprints posteriores).',
    involvedClasses: ['MasterIndexGovernance', 'SprintQualityGates'],
    interfaces: ['IQualityGateEvaluator'],
    events: ['quality:gates_evaluated'],
    technicalFlow: ['Gate E (Integración) valida 0 alteraciones sobre Rangos 1–8 y WMP 1.0.'],
    dependencies: ['PE-WMP-1.0', 'Rangos 1–8'],
    risks: ['Mezclar lógica de misión específica dentro de HealthComponent o MovementComponent.'],
    mitigations: ['Revisión de código bajo Regla Permanente de Reutilización y DRY.'],
    owners: ['Executive Producer', 'Comité de Revisión de Biblias'],
    testCases: ['TC-S3-03: Verificación Gate E confirma POIs WMP, tablas Rangos 1–8 y eventos canon sin mutaciones.'],
    metrics: ['0 modificaciones al canon', '0 nuevas mecánicas fuera de Biblia'],
    pcCompatibility: 'Aplica a todas las plataformas por igual.',
    tabletCompatibility: 'Aplica a todas las plataformas por igual.',
    mobileCompatibility: 'Aplica a todas las plataformas por igual.',
  },
  {
    id: 's3_04',
    number: 4,
    code: 'S3-04',
    partId: 's3_part_1_core_entities_stats',
    title: 'Arquitectura del Character Framework',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Implementar patrón Composición Pura donde los comportamientos residen en componentes acoplables en lugar de árboles profundos de herencia.',
    ],
    functionalDescription:
      'Separa el vehículo físico del personaje (CharacterBase + 15 módulos) de quien lo controla (Input Jugador, Cerebro IA, Replay o Red).',
    architecture: 'DAG limpio Estrecho.Characters.Core -> Components / Animation / Network sobre Estrecho.Core.',
    involvedClasses: ['EntityBase', 'CharacterBase', 'CharacterFrameworkManager'],
    interfaces: ['ICharacterComponent', 'ISystem'],
    events: ['engine:system_initialized'],
    technicalFlow: ['Composition Root -> Spawn Entity -> Register 15 Components -> Bind Driver -> Step Loop.'],
    dependencies: ['Sprint 0 DI ServiceRegistry'],
    risks: ['Referencias circulares entre AnimationComponent, MovementComponent y Combat.'],
    mitigations: ['Comunicación por bus local del personaje o lecturas unidireccionales y Gate B anti-ciclos.'],
    owners: ['Principal Gameplay Architect', 'CTO'],
    testCases: ['TC-S3-04: Comprobar en tiempo de ejecución ausencia de ciclos en dependencias de 22 ISystem.'],
    metrics: ['0 dependencias circulares', '15 componentes modulares por entidad'],
    pcCompatibility: 'Ejecución directa SIMD/Jobs lista en Unity 6 LTS.',
    tabletCompatibility: 'Sin degradación estructural ni cambios de código.',
    mobileCompatibility: 'Actualización selectiva por visibilidad en anillo 3×3.',
  },
  {
    id: 's3_05',
    number: 5,
    code: 'S3-05',
    partId: 's3_part_1_core_entities_stats',
    title: 'Character Base',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Construir la clase orquestadora ligera que agrega y despacha ticks deterministas hacia sus módulos ICharacterComponent.',
    ],
    functionalDescription:
      'Funciona como bus local O(1) para obtener cualquier componente sin GetComponent lento repetido en Unity.',
    architecture: 'Diccionario indexado por Tipo + lista compacta de módulos activos iterada con bucle for sin iteradores GC.',
    involvedClasses: ['CharacterBase', 'ICharacterComponent', 'CharacterEntityState'],
    interfaces: ['ICharacterComponent'],
    events: ['character:component_updated'],
    technicalFlow: ['RegisterComponent<T> -> OnAttach() -> StepComponents(dt) -> OnDetach() al reciclar.'],
    dependencies: ['S3-06 Entity Base'],
    risks: ['Allocations de memoria al usar foreach sobre diccionarios en móviles cada fotograma.'],
    mitigations: ['Lista plana _tickables iterada por índice entero (0 B GC).'],
    owners: ['Lead Gameplay Programmer'],
    testCases: ['TC-S3-05: Verificar consulta O(1) de componentes en jugador y NPCs desde CharacterFrameworkManager.'],
    metrics: ['0 B GC por tick', 'Consulta < 50 ns en C# / O(1) en TS'],
    pcCompatibility: 'Tick por defecto a 60+ Hz.',
    tabletCompatibility: 'Tick a 60 Hz en entidades dentro del radio cercano.',
    mobileCompatibility: 'Tick 30 Hz + throttling de entidades distantes.',
  },
  {
    id: 's3_06',
    number: 6,
    code: 'S3-06',
    partId: 's3_part_1_core_entities_stats',
    title: 'Entity Base',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Definir la raíz universal compartida con identidad persistente GUID, cuadrante espacial 400×400 m y ciclo de vida Pooled.',
    ],
    functionalDescription:
      'Abstrae cualquier entidad viva o reactiva del mundo preparada para nacer, hidratarse y devolverse limpiamente al pool cuando el sector se descarga.',
    architecture: 'Superclase mínima ligada a PersistentGuid, CurrentSectorKey y hooks OnPooledSpawn / OnPooledDespawn.',
    involvedClasses: ['EntityBase', 'ISectorStreamable', 'CharacterEntityState'],
    interfaces: ['IStreamableEntity', 'ISaveable'],
    events: ['streaming:quadrant_state_changed'],
    technicalFlow: ['Pool.Rent() -> OnPooledSpawn(guid, sectorKey) -> Uso -> OnPooledDespawn() -> Pool.Return().'],
    dependencies: ['Sprint 2 SceneStreamContract'],
    risks: ['Estado residual de vida o efecto visual al reutilizar una instancia reciclada del pool.'],
    mitigations: ['Limpieza obligatoria de todos los componentes dentro de OnDetach()/OnPooledDespawn().'],
    owners: ['Principal Gameplay Architect', 'Lead World Streaming Engineer'],
    testCases: ['TC-S3-06: Reciclar y rehidratar una entidad comprobando limpieza total de estados transitorios.'],
    metrics: ['Reutilización de pool > 95 % en cambios de cuadrante'],
    pcCompatibility: 'Prewarm de hasta 64 entidades base en memoria.',
    tabletCompatibility: 'Prewarm de 32 entidades base en pool.',
    mobileCompatibility: 'Prewarm estricto de 18 entidades base respetando tope 2.2 GB.',
  },
  {
    id: 's3_07',
    number: 7,
    code: 'S3-07',
    partId: 's3_part_1_core_entities_stats',
    title: 'Character Components',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Estandarizar los 15 componentes modulares obligatorios compartidos transversalmente por todo el proyecto.',
    ],
    functionalDescription:
      'Incluye Identity, Health, Stats, Inventory, Equipment, Interaction, Animation, Movement, Stamina, Reputation, Faction, Save, Network, Audio y VFX.',
    architecture: 'Cada módulo implementa ICharacterComponent con OnAttach, OnDetach y OnTick autónomo.',
    involvedClasses: ['CharacterComponents', 'CharacterFrameworkManager'],
    interfaces: ['ICharacterComponent'],
    events: ['character:component_updated'],
    technicalFlow: ['Definition -> Builder -> Instancia 15 módulos -> Registro en CharacterBase.'],
    dependencies: ['S3-05 Character Base'],
    risks: ['Proliferación de componentes monolíticos de >1000 líneas haciendo múltiples responsabilidades.'],
    mitigations: ['Principio SRP estricto validado en revisión PR: un componente = un dominio funcional.'],
    owners: ['Character Director', 'Technical Director'],
    testCases: ['TC-S3-07: Validar que ALL_CHARACTER_COMPONENT_KINDS contiene exactamente los 15 componentes oficiales.'],
    metrics: ['15/15 componentes implementados en runtime TS y especificados en C#'],
    pcCompatibility: 'Todos activos en entidades cercanas.',
    tabletCompatibility: 'Prioridad completa para jugador y entidades visibles.',
    mobileCompatibility: 'Componentes no esenciales hibernan cuando lifestage = STREAMED_OUT.',
  },
  {
    id: 's3_08',
    number: 8,
    code: 'S3-08',
    partId: 's3_part_1_core_entities_stats',
    title: 'Sistema de Identidad',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Dotar a cada entidad de GUID inmutable, nombre localizado, categoría de arquetipo y bandera de control por jugador.',
    ],
    functionalDescription:
      'IdentityComponent distingue de manera inequívoca entidades únicas del canon (p.ej. operador 144.8 MHz) frente a población genérica.',
    architecture: 'Estructura inmutable inicializada en CharacterRegistry.createDefaultComponentBundle().',
    involvedClasses: ['IdentityComponentState', 'CharacterRegistry'],
    interfaces: ['IIdentityProvider'],
    events: ['player:spawned'],
    technicalFlow: ['Spawn -> Asigna persistentGuid + definitionId + category + isPlayerControlled.'],
    dependencies: ['S3-06 Entity Base'],
    risks: ['Colisión de identificadores al guardar NPCs entre múltiples cuadrantes de 400×400 m.'],
    mitigations: ['Prefijo determinista + GUID persistente indexado por CharacterRegistry.'],
    owners: ['Lead Gameplay Programmer', 'Narrative Director'],
    testCases: ['TC-S3-08: Auditar unicidad de entityId y persistentGuid en 100 % de entidades instanciadas.'],
    metrics: ['0 colisiones de ID en mapa 3200×3200 m'],
    pcCompatibility: 'Idéntico en todas las plataformas.',
    tabletCompatibility: 'Idéntico en todas las plataformas.',
    mobileCompatibility: 'Idéntico en todas las plataformas.',
  },
  {
    id: 's3_09',
    number: 9,
    code: 'S3-09',
    partId: 's3_part_1_core_entities_stats',
    title: 'Character Profile',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Definir plantillas compartidas de capacidades físicas, metabolismo y locomoción por familia de entidad.',
    ],
    functionalDescription:
      'Agrupa parámetros comunes para PLAYER, CIVILIAN_NPC, MERCHANT, FACTION_MEMBER, POLICE, MILITARY, INFECTED_ENEMY, WILDLIFE, SPECIAL_CHARACTER y FUTURE_EXTENSIBLE.',
    architecture: 'CharacterProfileSO en Unity / CHARACTER_PROFILES en runtime TS consumido por CharacterDefinition.',
    involvedClasses: ['CharacterProfile', 'CharacterProfileSO', 'CharacterRegistry'],
    interfaces: ['ICharacterProfile'],
    events: ['engine:system_initialized'],
    technicalFlow: ['Lookup ProfileId -> Carga topes maxHealth, maxStamina, baseSpeed y flags de habilidades.'],
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: ['Configurar valores de vida o velocidad a mano en cada prefab rompiendo el balanceo global.'],
    mitigations: ['Lectura obligatoria desde CharacterProfileSO congelado en DataManager.'],
    owners: ['Character Director', 'Game Director'],
    testCases: ['TC-S3-09: Confirmar existencia de los 10 perfiles base en runtime y DataManager.'],
    metrics: ['10 perfiles normalizados cubriendo todo el universo'],
    pcCompatibility: 'Soporta multiplicadores completos de física y metabolismo.',
    tabletCompatibility: 'Paridad exacta de estadísticas competitivas (Zero-P2W).',
    mobileCompatibility: 'Mismas estadísticas de juego sin alteración por hardware.',
  },
  {
    id: 's3_10',
    number: 10,
    code: 'S3-10',
    partId: 's3_part_1_core_entities_stats',
    title: 'Character Definition',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Parametrizar variantes específicas (Pescador, Mercader, Policía Frontera, Soldado Guardia, Corsario Cartel, Médico, Lobo, etc.) sin escribir subclases.',
    ],
    functionalDescription:
      'Combina un CharacterProfile con facción, equipo por defecto, apariencia modular, voz y estado comercial/diálogo.',
    architecture: 'CharacterDefinitionSO / CHARACTER_DEFINITIONS registrados como datos inmutables en DataManager.',
    involvedClasses: ['CharacterDefinition', 'CharacterDefinitionSO', 'DataManager'],
    interfaces: ['ICharacterDefinition'],
    events: ['engine:system_initialized'],
    technicalFlow: ['Seleccionar definitionId -> Hidratar equipamiento + estética + facción sin lógica hardcodeada.'],
    dependencies: ['S3-09 Character Profile', 'DataManager'],
    risks: ['Crear nuevas clases C# para cada variante enemiga o civil de Live Ops.'],
    mitigations: ['Bloqueo estricto en revisión de PR: toda variante nueva entra vía CharacterDefinitionSO.'],
    owners: ['Character Director', 'Lead Content Designer'],
    testCases: ['TC-S3-10: Verificar 14 definiciones activas en tabla sprint_three_archetypes.'],
    metrics: ['14 arquetipos operativos con 0 código específico por variante'],
    pcCompatibility: 'Texturas/mallas full fidelity.',
    tabletCompatibility: 'Texturas ASTC 6x6 asignadas vía Definition.',
    mobileCompatibility: 'Variante LOD agresiva seleccionada por PlatformProfile.',
  },
  {
    id: 's3_11',
    number: 11,
    code: 'S3-11',
    partId: 's3_part_1_core_entities_stats',
    title: 'Character Registry',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Proveer catálogo centralizado O(1) para resolver perfiles, definiciones y construir lotes de componentes válidos en runtime.',
    ],
    functionalDescription:
      'Centraliza el ensamblaje limpio de personajes tanto durante el inicio del mundo como al spawnear refuerzos dinámicos o futuras expansiones.',
    architecture: 'Módulo estático + caché en CharacterFrameworkManager para consultas rápidas por ID y categoría.',
    involvedClasses: ['CharacterRegistry', 'CharacterFrameworkManager'],
    interfaces: ['ICharacterRegistry'],
    events: ['character:component_updated'],
    technicalFlow: ['Request definitionId -> getCharacterDefinition() -> createDefaultComponentBundle() -> Register Entity.'],
    dependencies: ['S3-09', 'S3-10'],
    risks: ['Referencias rotas si una expansión o evento temporal desaparece dejando IDs huérfanos en partidas guardadas.'],
    mitigations: ['Fallback seguro al perfil estándar si un ID futuro no se encuentra cargado.'],
    owners: ['Lead Gameplay Programmer'],
    testCases: ['TC-S3-11: Consultar entidades filtradas por categoría desde el inspector en vivo de Sprint 3.'],
    metrics: ['Resolución de arquetipo O(1)', '0 crashes por ID desconocido'],
    pcCompatibility: 'Caché residente completa en RAM.',
    tabletCompatibility: 'Caché residente compartida.',
    mobileCompatibility: 'Referencias ligeras sin cargar modelos hasta activación de sector.',
  },
  {
    id: 's3_12',
    number: 12,
    code: 'S3-12',
    partId: 's3_part_1_core_entities_stats',
    title: 'Estadísticas Base',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Unificar atributos numéricos de velocidad, multiplicador de daño, carga máxima y estado fisiológico dentro de StatsComponent.',
    ],
    functionalDescription:
      'Elimina variables dispersas permitiendo aplicar modificadores por fatiga, peso, clima regional o equipamiento.',
    architecture: 'StatsComponentState desacoplado consumido por MovementComponent, CombatManager y UI.',
    involvedClasses: ['StatsComponentState', 'PlayerManager', 'CharacterFrameworkManager'],
    interfaces: ['IStatsProvider'],
    events: ['player:vitals_changed'],
    technicalFlow: ['Profile Base Stats -> Aplica Modificadores (peso/fatiga) -> Expone velocidad/daño efectivos.'],
    dependencies: ['S3-09 Character Profile'],
    risks: ['Fugas de estado donde un buff o penalizador temporal nunca se retira tras cambiar de equipo o morir.'],
    mitigations: ['Re-cálculo limpio desde base + modificadores activos y reseteo completo al reaparecer.'],
    owners: ['Gameplay Systems Designer', 'Lead Gameplay Programmer'],
    testCases: ['TC-S3-12: Verificar estadísticas consistentes entre PlayerManager y entidad char_local_player.'],
    metrics: ['Paridad 100 % con parámetros base GDB 1.0'],
    pcCompatibility: 'Cálculo flotante determinista estándar.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_13',
    number: 13,
    code: 'S3-13',
    partId: 's3_part_1_core_entities_stats',
    title: 'Sistema de Vida',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Proporcionar control universal de puntos de salud, límites máximo/actual, estado muerto e invulnerabilidad temporal en toda entidad.',
    ],
    functionalDescription:
      'HealthComponent gestiona la vitalidad de jugadores, soldados, animales e infectados permitiendo barras de daño, derribos y muerte.',
    architecture: 'Implementa estado HealthComponentState y contrato IDamageable / IHealable.',
    involvedClasses: ['HealthComponentState', 'PlayerManager', 'AIManager', 'CharacterFrameworkManager'],
    interfaces: ['IDamageable', 'IHealable'],
    events: ['player:died', 'combat:entity_killed', 'character:component_updated'],
    technicalFlow: ['Health clamp [0..max] -> Si <= 0 marca isDead=true y lifecyclePhase=DOWNED_OR_DEAD -> Notifica EventBus.'],
    dependencies: ['S3-07 Character Components'],
    risks: ['Entidades muertas que siguen recibiendo ticks de ataque o diálogo por falta de bandera única isDead.'],
    mitigations: ['Transición atómica a DOWNED_OR_DEAD bloqueando interacción, movimiento y ataque inmediatamente.'],
    owners: ['Lead Gameplay Programmer', 'Combat Systems Designer'],
    testCases: ['TC-S3-13: Comprobar transición inmediata a DEAD cuando health llega a 0 en Player y Agentes IA.'],
    metrics: ['0 entidades fantasma activas tras muerte'],
    pcCompatibility: 'Feedback completo HUD/VFX/Audio.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Ragdoll o animación ligera optimizada según perfil.',
  },
  {
    id: 's3_14',
    number: 14,
    code: 'S3-14',
    partId: 's3_part_1_core_entities_stats',
    title: 'Sistema de Daño',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Canalizar impactos balísticos, cuerpo a cuerpo, caídas, hambre e infección bajo un único payload estructurado DamagePayload.',
    ],
    functionalDescription:
      'Recibe origen del daño, cuantía, tasa de sangrado e incremento de exposición infecciosa con trazabilidad completa.',
    architecture: 'DamagePayload struct readonly Zero-GC enviado a IDamageable.ApplyDamage().',
    involvedClasses: ['CombatManager', 'PlayerManager', 'HealthComponent'],
    interfaces: ['IDamageable'],
    events: ['combat:weapon_fired', 'combat:entity_killed'],
    technicalFlow: ['Fuente daño -> DamagePayload -> Modificador blindaje/facción -> Resta Salud + Bleed/Infection -> Feedback Audio/VFX.'],
    dependencies: ['S3-13 Sistema de Vida'],
    risks: ['Fuego amigo accidental no deseado en NPCs aliados o muerte instantánea sin atribución de origen.'],
    mitigations: ['FactionComponent valida hostilidad/reglas antes de aplicar daño y registra lastDamageSource.'],
    owners: ['Combat Systems Lead', 'Network Gameplay Architect'],
    testCases: ['TC-S3-14: Validar atribución correcta de origen y activación de sangrado/infección en pruebas.'],
    metrics: ['0 B GC por evento DamagePayload', '100 % atribución de killerId'],
    pcCompatibility: 'Hitboxes granulares (cabeza/torso/extremidades) listas.',
    tabletCompatibility: 'Hitboxes completas preservadas.',
    mobileCompatibility: 'Capsules simplificadas para cuerpos lejanos (> 35 m).',
  },
  {
    id: 's3_15',
    number: 15,
    code: 'S3-15',
    partId: 's3_part_1_core_entities_stats',
    title: 'Curación',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Unificar recuperación de salud, cierre de sangrados y cura de infección mediante IHealable reutilizable por objetos y médicos NPC.',
    ],
    functionalDescription:
      'Soporta botiquines, vendas, raciones médicas y futura curación cooperativa entre compañeros de escuadrón o puestos sanitarios.',
    architecture: 'Método transaccional IHealable.Heal(amount, stopBleeding) enlazado con InventoryManager y CharacterFrameworkManager.',
    involvedClasses: ['CharacterFrameworkManager', 'InventoryManager', 'PlayerManager'],
    interfaces: ['IHealable'],
    events: ['character:component_updated', 'player:vitals_changed'],
    technicalFlow: ['Consumible / Médico -> Verifica !isDead -> Incrementa health <= max -> Limpia bleedRatePerSec -> Emite actualización.'],
    dependencies: ['S3-13 Sistema de Vida', 'S3-28 Inventario'],
    risks: ['Permitir curación sobre entidades muertas resucitándolas fuera de reglas o excediendo maxHealth.'],
    mitigations: ['Guarda bloqueante if (health.isDead) return y clamp estricto a health.max.'],
    owners: ['Lead Gameplay Programmer'],
    testCases: ['TC-S3-15: Ejecutar curación de prueba en Inspector Character Registry verificando tope maxHealth.'],
    metrics: ['Clamp estricto <= 100 % salud máxima'],
    pcCompatibility: 'Efecto inmediato + animación UpperBody.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_16',
    number: 16,
    code: 'S3-16',
    partId: 's3_part_1_core_entities_stats',
    title: 'Resistencia',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Administrar consumo y regeneración de stamina para sprint, salto, vault, escalada, natación y ataque cuerpo a cuerpo.',
    ],
    functionalDescription:
      'StaminaComponent controla umbral de agotamiento (exhausted) impidiendo acciones de alto esfuerzo hasta recuperar energía mínima.',
    architecture: 'Implementa IStaminaConsumer con tasa de recuperación condicionada por postura (agachado/de pie) y fatiga acumulada.',
    involvedClasses: ['StaminaComponentState', 'PlayerManager', 'CharacterFrameworkManager'],
    interfaces: ['IStaminaConsumer'],
    events: ['player:vitals_changed'],
    technicalFlow: ['Sprint/Jump/Vault -> TryConsumeStamina(cost) -> Si insuficiente, deniega acción -> Regenera en suelo.'],
    dependencies: ['S3-12 Estadísticas Base'],
    risks: ['Oscilación de sprint ON/OFF frame a frame cuando stamina ronda el 1 %.'],
    mitigations: ['Histéresis de estado exhausted (solo re-habilita sprint al recuperar >= 10 % stamina).'],
    owners: ['Lead Gameplay Programmer', 'Character Director'],
    testCases: ['TC-S3-16: Agotar resistencia corriendo y validar transición limpia sprint -> walk sin jitter.'],
    metrics: ['Histéresis agotamiento activa', 'Consumo determinista por deltaTime'],
    pcCompatibility: 'Control directo por frame.',
    tabletCompatibility: 'Idéntico con feedback visual táctil en botón Sprint.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_17',
    number: 17,
    code: 'S3-17',
    partId: 's3_part_1_core_entities_stats',
    title: 'Hambre',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Integrar el parámetro de nutrición dentro de StatsComponent respetando las reglas de supervivencia de Game Design Bible 1.0.',
    ],
    functionalDescription:
      'Disminuye progresivamente en perfiles con metabolismo activo (Jugador / Personajes Especiales), reduciendo salud al llegar a cero y restaurándose con alimentos.',
    architecture: 'Campo hunger [0..100] en StatsComponent sincronizado con PlayerManager e InventoryManager.',
    involvedClasses: ['StatsComponentState', 'PlayerManager', 'InventoryManager'],
    interfaces: ['ISurvivalMetabolism'],
    events: ['player:vitals_changed'],
    technicalFlow: ['Tick metabolismo -> Decrementa hunger -> Si == 0 aplica daño inanición -> Uso comida restaura hasta 100.'],
    dependencies: ['PE-GDB-1.0 Supervivencia', 'S3-12 Estadísticas Base'],
    risks: ['Que NPCs o fauna ambientales mueran solos de hambre en cuadrantes activos por error de perfil.'],
    mitigations: ['Flag supportsSurvivalMetabolism = false en perfiles no-jugador/no-VIP.'],
    owners: ['Gameplay Systems Designer', 'Character Director'],
    testCases: ['TC-S3-17: Confirmar que el metabolismo decrece en Jugador pero no mata pasivamente a mercaderes o fauna.'],
    metrics: ['0 muertes pasivas indebidas de NPCs por metabolismo'],
    pcCompatibility: 'Sincronización HUD a 2.5 Hz.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
];
