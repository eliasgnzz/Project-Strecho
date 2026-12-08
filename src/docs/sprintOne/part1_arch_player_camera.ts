import {
  SprintOneContractSnippet,
  SprintOneDiagramSpec,
  SprintOneDocumentControl,
  SprintOneNamespaceSpec,
  SprintOnePartMeta,
  SprintOneSection,
} from './types';

export const S1_DOCUMENT_CONTROL: SprintOneDocumentControl = {
  code: 'PE-S1-1.0',
  title: 'SPRINT 1 — CORE GAMEPLAY FRAMEWORK',
  subtitle: 'Primer Framework Jugable Oficial · Locomoción, Cámara, Interacción, Inventario, Hotbar, HUD, Input Unificado y Persistencia',
  classification: 'Documento Técnico y Plan de Ejecución Oficial AAA — Producción Activa',
  status: 'APROBADO Y IMPLEMENTADO — PRIMER LOOP JUGABLE VERTICAL VERIFICADO',
  version: '1.0.0',
  sprintWindow: 'Semanas 3–5 de Producción (Milestone M1 Core Playable)',
  baselineDependencies: [
    'Master Index 1.0',
    'Game Design Bible 1.0',
    'Technical Bible 1.0',
    'Art Bible 1.0',
    'Narrative Bible 1.0',
    'Audio Bible 1.0',
    'Sonic Identity Manual 1.0',
    'Production Bible 1.0',
    'QA & Live Operations Bible 1.0',
    'Studio Manual 1.0',
    'Master Development Plan 1.0 (PE-MDP-1.0)',
    'Auditoría Integral 1.0 (PE-AI-1.0)',
    'Sprint 0 — Foundation / Kernel (PE-S0-1.0)',
    'World Master Plan Review 1.0 (PE-WMPR-1.0) & World Master Plan 1.0 (PE-WMP-1.0)',
  ],
  governanceRule:
    'Sprint 1 NO modifica ninguna Biblia aprobada ni altera el World Master Plan 1.0. Implementa exclusivamente el núcleo jugable aprobado sobre los ensamblados del Sprint 0 mediante dependencias acíclicas (DAG).',
  philosophyPillars: [
    'Playable Every Day: cada commit mantiene el loop principal arrancable y jugable en 60 FPS.',
    'Single Semantic Input Truth: PC, Tablet y Móvil convergen en InputAction antes de tocar gameplay.',
    'Determinismo & Zero-GC en Tick: física, cámara, raycast y FSM operan sin asignaciones por frame.',
    'Data-Driven & Save-First: todo ítem, postura y cuadrante se serializa mediante ISaveable y IReplicable.',
  ],
  leadershipTeam: [
    'Lead Gameplay Programmer',
    'Gameplay Director',
    'Technical Director & CTO',
    'Principal Unity Engineer',
    'UX Director',
    'Network Gameplay Architect',
    'Executive Producer',
  ],
  executiveSummary:
    'Sprint 1 inaugura el gameplay real de PROJECT ESTRECHO sobre el Kernel del Sprint 0 y las coordenadas del World Master Plan 1.0. Entrega movimiento completo (caminar, esprintar, agacharse, saltar, trepar/vault), cámara y apuntado con retícula dinámica, interacción contextual unificada, recolección, inventario de 24 slots con pesaje, hotbar 0–5, HUD funcional, Pausa, Opciones, Save/Load y paridad de entrada PC/Tablet/Móvil.',
};

export const S1_PARTS: readonly SprintOnePartMeta[] = [
  {
    id: 's1_part_1_arch_player_camera',
    numeral: 'Parte I',
    title: 'Arquitectura, Carpetas, Spawn, Locomoción y FSM de Jugador',
    sectionRange: 'S1-01 a S1-10',
  },
  {
    id: 's1_part_2_camera_raycast_interaction',
    numeral: 'Parte II',
    title: 'Cámara, Retícula, Raycast, Interacción, Recolección, Audio y Rigging',
    sectionRange: 'S1-11 a S1-20',
  },
  {
    id: 's1_part_3_inventory_hotbar_ui_input',
    numeral: 'Parte III',
    title: 'Inventario, Equipamiento, Hotbar, HUD, Pausa, Opciones e Input Multiplataforma',
    sectionRange: 'S1-21 a S1-32',
  },
  {
    id: 's1_part_4_save_streaming_perf_qa',
    numeral: 'Parte IV',
    title: 'Save/Load, Streaming 400×400m, Presupuestos, Red, SO/Prefabs/Escenas y Telemetría',
    sectionRange: 'S1-33 a S1-42',
  },
  {
    id: 's1_part_5_risks_backlogs_dod_closure',
    numeral: 'Parte V',
    title: 'Pruebas, Riesgos, QA, 6 Backlogs Departamentales, DoR/DoD, ADR-S1 y Cierre',
    sectionRange: 'S1-43 a S1-50',
  },
];

export const S1_FOLDER_TREE = `Assets/
├── _Project/
│   ├── Assemblies/
│   │   ├── Estrecho.Core.asmdef                     (Sprint 0)
│   │   ├── Estrecho.Infrastructure.asmdef           (Sprint 0)
│   │   ├── Estrecho.Platform.asmdef                 (Sprint 0)
│   │   ├── Estrecho.Scenes.asmdef                   (Sprint 0)
│   │   ├── Estrecho.Telemetry.asmdef                (Sprint 0)
│   │   ├── Estrecho.UIFramework.asmdef              (Sprint 0)
│   │   ├── Estrecho.Gameplay.Player.asmdef          (Sprint 1 - Nuevo)
│   │   ├── Estrecho.Gameplay.Interaction.asmdef     (Sprint 1 - Nuevo)
│   │   ├── Estrecho.Gameplay.Inventory.asmdef       (Sprint 1 - Nuevo)
│   │   ├── Estrecho.Gameplay.UI.asmdef              (Sprint 1 - Nuevo)
│   │   └── Estrecho.Gameplay.Tests.asmdef           (Sprint 1 - Nuevo)
│   ├── Gameplay/
│   │   ├── Player/
│   │   │   ├── Controllers/ (PlayerMotorController.cs, VaultClimbDetector.cs)
│   │   │   ├── FSM/         (PlayerStateMachine.cs, PlayerMovementState.cs)
│   │   │   └── Camera/      (TacticalCameraRig.cs, AimReticleProjector.cs)
│   │   ├── Interaction/     (InteractionRaycaster.cs, InteractableRegistry.cs, LootContainerInteractable.cs)
│   │   ├── Inventory/       (BackpackInventoryService.cs, HotbarController.cs, EquipmentSlotCoordinator.cs)
│   │   └── Input/           (UnifiedInputRouter.cs, TouchVirtualControlsAdapter.cs)
│   ├── ScriptableObjects/
│   │   └── Gameplay/        (SO_PlayerLocomotionConfig, SO_CameraRigConfig, SO_InteractionConfig, SO_ItemCatalog)
│   ├── Prefabs/
│   │   └── Gameplay/        (PF_PlayerOperator, PF_TacticalCameraRig, PF_SupplyCrate, PF_HudRoot, PF_TouchOverlay)
│   └── Scenes/
│       ├── 00_Boot.unity
│       ├── 01_MainMenu.unity
│       ├── 02_WorldPersistent.unity
│       └── Dev/S1_GameplayTestGym.unity`;

export const S1_NAMESPACES_ASMDEF: readonly SprintOneNamespaceSpec[] = [
  {
    id: 'ns_s1_player',
    assemblyName: 'Estrecho.Gameplay.Player',
    rootNamespace: 'Estrecho.Gameplay.Player',
    folderPath: 'Assets/_Project/Gameplay/Player',
    allowedDependencies: [
      'Estrecho.Core',
      'Estrecho.Infrastructure',
      'Estrecho.Platform',
      'Estrecho.Scenes',
      'Estrecho.Telemetry',
    ],
    purpose: 'Spawn seguro, CharacterController, sprint/crouch/jump/vault, FSM de 9 estados y seguimiento de cámara/apuntado.',
  },
  {
    id: 'ns_s1_interaction',
    assemblyName: 'Estrecho.Gameplay.Interaction',
    rootNamespace: 'Estrecho.Gameplay.Interaction',
    folderPath: 'Assets/_Project/Gameplay/Interaction',
    allowedDependencies: [
      'Estrecho.Core',
      'Estrecho.Infrastructure',
      'Estrecho.Gameplay.Player',
      'Estrecho.Gameplay.Inventory',
      'Estrecho.Telemetry',
    ],
    purpose: 'Detección espacial por raycast/proximidad, contrato IInteractable, recolección de recursos y triggers contextuales.',
  },
  {
    id: 'ns_s1_inventory',
    assemblyName: 'Estrecho.Gameplay.Inventory',
    rootNamespace: 'Estrecho.Gameplay.Inventory',
    folderPath: 'Assets/_Project/Gameplay/Inventory',
    allowedDependencies: [
      'Estrecho.Core',
      'Estrecho.Infrastructure',
      'Estrecho.Telemetry',
    ],
    purpose: 'Contenedor de 24 slots con límite de 45 kg, catálogo inmutable, equipamiento/desequipamiento y hotbar 0–5.',
  },
  {
    id: 'ns_s1_ui',
    assemblyName: 'Estrecho.Gameplay.UI',
    rootNamespace: 'Estrecho.Gameplay.UI',
    folderPath: 'Assets/_Project/Gameplay/UI',
    allowedDependencies: [
      'Estrecho.Core',
      'Estrecho.Platform',
      'Estrecho.UIFramework',
      'Estrecho.Gameplay.Player',
      'Estrecho.Gameplay.Interaction',
      'Estrecho.Gameplay.Inventory',
    ],
    purpose: 'HUD en vivo, retícula dinámica, prompts contextuales, grid de inventario, pausa, opciones y overlay táctil.',
  },
  {
    id: 'ns_s1_tests',
    assemblyName: 'Estrecho.Gameplay.Tests',
    rootNamespace: 'Estrecho.Gameplay.Tests',
    folderPath: 'Assets/_Project/Tests/Gameplay',
    allowedDependencies: [
      'Estrecho.Core',
      'Estrecho.Infrastructure',
      'Estrecho.Platform',
      'Estrecho.Gameplay.Player',
      'Estrecho.Gameplay.Interaction',
      'Estrecho.Gameplay.Inventory',
      'Estrecho.Gameplay.UI',
    ],
    purpose: 'EditMode y PlayMode tests de locomoción, FSM, raycast, inventario, hotbar y Save/Load determinista.',
  },
];

export const S1_DIAGRAMS: readonly SprintOneDiagramSpec[] = [
  {
    id: 'diag_uml_s1',
    title: 'Diagrama UML de Dependencias — Core Gameplay Framework (PE-S1-1.0)',
    kind: 'UML',
    caption: 'Relación DAG acíclica entre Kernel (Sprint 0) y los módulos jugables de Sprint 1.',
    source: `+---------------------------+       +----------------------------+
|  Estrecho.Core (Sprint 0) |<------| Estrecho.Platform          |
|  - ISystem, ISaveable     |       | - IUnifiedInputRouter      |
|  - EventBus, IReplicable  |       | - PlatformProfileService   |
+-------------+-------------+       +--------------+-------------+
              ^                                    ^
              |                                    |
   +----------+------------------+                 |
   | Estrecho.Gameplay.Inventory |                 |
   | - IInventoryService         |                 |
   | - IHotbarController         |                 |
   +----------+------------------+                 |
              ^                                    |
              |     +------------------------------+
              |     |
+-------------+-----+---------------+       +----------------------------+
| Estrecho.Gameplay.Player          |<------|Estrecho.Gameplay.Interaction|
| - IPlayerLocomotion               |       | - IRaycastDetector         |
| - PlayerStateMachine (9 estados)  |       | - IInteractable            |
| - ICameraRig / AimReticle         |       | - LootContainerService     |
+------------------+----------------+       +--------------+-------------+
                   ^                                       ^
                   |                                       |
                   +-------------------+-------------------+
                                       |
                       +---------------+---------------+
                       | Estrecho.Gameplay.UI          |
                       | - HUD, Reticle, Hotbar, Touch |
                       | - Pause, Settings, Inventory  |
                       +-------------------------------+`,
  },
  {
    id: 'diag_mermaid_player_flow',
    title: 'Mermaid — Flujo Principal del Jugador (Spawn -> Gameplay -> Save/Load)',
    kind: 'Mermaid',
    caption: 'Ciclo vertical de sesión desde el arranque hasta la persistencia y recarga.',
    source: `flowchart TD
    A[00_Boot Kernel Init] --> B[01_MainMenu Nueva Partida / Continuar]
    B --> C[Cargar Perfil Plataforma PC/Tablet/Movil]
    C --> D[WorldManager + SceneStream S_1_5 Base Vigia Sur]
    D --> E[PlayerSpawnValidator Superficie Segura]
    E --> F[InputContext GAMEPLAY Activo]
    F --> G[Tick 60Hz: Locomocion + Camara + Raycast + Vitals]
    G -->|Tecla E / Touch USE| H[Ejecutar IInteractable / Loot]
    G -->|Tecla I / Boton Mochila| I[InputContext UI_PANEL Inventario]
    G -->|Tecla ESC / Pausa| J[InputContext MENU Pausa y Opciones]
    G -->|Tecla F5 / Guardar| K[SaveManager Capture ISaveable JSON+Checksum]`,
  },
  {
    id: 'diag_mermaid_interaction',
    title: 'Mermaid — Flujo de Detección e Interacción Contextual',
    kind: 'Mermaid',
    caption: 'Prioridad unificada NPC -> Caja de Suministros -> Vehículo bajo IInteractable.',
    source: `sequenceDiagram
    participant Tick as GameLoop 60Hz
    participant Ray as InteractionRaycaster
    participant World as WorldManager/Vehicles
    participant HUD as ContextualPromptUI
    participant Player as PlayerOperator
    Tick->>Ray: EvaluateNearestTarget(x, y, aimAngle, activeVehicle)
    Ray->>World: Query NPCs(<=68), Crates(<=56), Vehicles(<=70)
    World-->>Ray: Candidate Target + Prompt Localized Label
    Ray-->>HUD: Publish NearestPrompt (o null)
    Player->>Ray: Trigger INTERACT (E / Boton Touch)
    Ray->>World: Dispatch OnInteract(PlayerId)
    World-->>Player: Open Dialogue / Grant Loot / Enter-Exit Vehicle`,
  },
  {
    id: 'diag_mermaid_inventory',
    title: 'Mermaid — Flujo de Inventario, Equipamiento y Hotbar (0–5)',
    kind: 'Mermaid',
    caption: 'Validación de peso 45 kg, consumo médico/comida y conmutación armada/desarmada.',
    source: `flowchart LR
    A[Recoger Loot / Abrir Inventario] --> B{Cabe en 24 Slots y <= 45kg?}
    B -- No --> C[Notificacion Sobrecarga UI]
    B -- Si --> D[Agregar a Backpack + Emit inventory:updated]
    D --> E{Accion del Jugador}
    E -->|Usar Medico/Comida| F[Consume 1 + Restaura Salud/Hambre/Sed]
    E -->|Tecla 1..5 o Click Arma| G[EquipWeapon + Actualiza Hotbar Slot]
    E -->|Tecla 0 o Re-pulsar Slot| H[UnequipWeapon -> Estado Desarmado]`,
  },
  {
    id: 'diag_mermaid_fsm',
    title: 'Mermaid — Máquina de Estados del Jugador (PlayerMovementState)',
    kind: 'Mermaid',
    caption: 'Transiciones deterministas de los 9 estados implementados en PlayerManager y GameManager.',
    source: `stateDiagram-v2
    [*] --> IDLE
    IDLE --> WALK: Input Movimiento != 0
    WALK --> IDLE: Input Movimiento == 0
    IDLE --> CROUCH_IDLE: Toggle CROUCH (C)
    CROUCH_IDLE --> CROUCH_WALK: Movimiento Agachado (92 u/s)
    CROUCH_WALK --> CROUCH_IDLE: Sin Entrada
    WALK --> SPRINT: Hold SPRINT + Stamina > 0 (235 u/s)
    CROUCH_WALK --> SPRINT: Hold SPRINT (Auto-incorpora)
    SPRINT --> WALK: Soltar SPRINT o Stamina == 0
    IDLE --> AIRBORNE_JUMP: Trigger JUMP sin obstaculo bajo
    WALK --> AIRBORNE_JUMP: Trigger JUMP sin obstaculo bajo
    WALK --> VAULT_CLIMB: Trigger JUMP frente a muro/roca <= 26u
    AIRBORNE_JUMP --> IDLE: Aterrizaje Z == 0
    VAULT_CLIMB --> WALK: Fin Ventana Vault 420ms
    IDLE --> IN_VEHICLE: Entrar en Vehiculo
    IN_VEHICLE --> IDLE: Salir de Vehiculo
    WALK --> DEAD: Health <= 0
    IDLE --> DEAD: Health <= 0`,
  },
];

export const S1_CSHARP_CONTRACTS: readonly SprintOneContractSnippet[] = [
  {
    id: 'cs_i_player_locomotion',
    title: 'IPlayerLocomotion & IPlayerState',
    filePath: 'Assets/_Project/Gameplay/Player/Contracts/IPlayerLocomotion.cs',
    category: 'Interface',
    summary: 'Contrato desacoplado para locomoción, postura agachada, salto, vault y estado autoritativo.',
    codeCSharp: `namespace Estrecho.Gameplay.Player
{
    public enum PlayerMovementState : byte
    {
        Idle = 0, Walk = 1, Sprint = 2, CrouchIdle = 3,
        CrouchWalk = 4, AirborneJump = 5, VaultClimb = 6,
        InVehicle = 7, Dead = 8
    }

    public interface IPlayerLocomotion
    {
        PlayerMovementState CurrentState { get; }
        bool IsCrouching { get; }
        float NormalizedElevation { get; }
        void StepLocomotion(in UnityEngine.Vector2 moveAxis, bool wantsSprint, float deltaTime);
        bool TryToggleCrouch();
        bool TryJumpOrVault(bool hasLowObstacleAhead);
    }
}`,
  },
  {
    id: 'cs_i_camera_rig',
    title: 'ICameraRig & Reticle Projection',
    filePath: 'Assets/_Project/Gameplay/Player/Contracts/ICameraRig.cs',
    category: 'Contract',
    summary: 'Controlador de cámara amortiguada sin overshoot y proyección de ángulo de apuntado hacia cursor o stick táctil.',
    codeCSharp: `namespace Estrecho.Gameplay.Player
{
    public interface ICameraRig
    {
        void BindTarget(UnityEngine.Transform targetRoot);
        void TickFollow(float deltaTime, PlayerMovementState state);
        UnityEngine.Vector2 ScreenToWorldAim(UnityEngine.Vector2 screenPos);
        float GetDynamicReticleSpread(PlayerMovementState state, bool isReloading);
    }
}`,
  },
  {
    id: 'cs_i_interactable',
    title: 'IInteractable & IRaycastDetector',
    filePath: 'Assets/_Project/Gameplay/Interaction/IInteractable.cs',
    category: 'Interface',
    summary: 'Contrato único para NPCs, cajas de suministro, puertas y vehículos con prioridad por distancia y ángulo.',
    codeCSharp: `namespace Estrecho.Gameplay.Interaction
{
    public readonly struct InteractionPromptData
    {
        public readonly string TargetId;
        public readonly string LocalizedVerb;
        public readonly float DistanceMeters;
        public InteractionPromptData(string id, string verb, float dist)
        { TargetId = id; LocalizedVerb = verb; DistanceMeters = dist; }
    }

    public interface IInteractable
    {
        string InteractableId { get; }
        bool CanInteract(string actorId);
        string GetPromptText(string languageCode);
        void ExecuteInteraction(string actorId);
    }

    public interface IRaycastDetector
    {
        bool TryResolveBestTarget(out IInteractable target, out InteractionPromptData prompt);
    }
}`,
  },
  {
    id: 'cs_i_inventory_hotbar',
    title: 'IInventoryService, IEquipmentSlot & IHotbarController',
    filePath: 'Assets/_Project/Gameplay/Inventory/IInventoryService.cs',
    category: 'Interface',
    summary: 'Contratos de mochila 24 slots / 45 kg, equipamiento y selector hotbar 0–5 con estado desarmado.',
    codeCSharp: `namespace Estrecho.Gameplay.Inventory
{
    public interface IInventoryService
    {
        int MaxSlots { get; }
        float MaxWeightKg { get; }
        float CurrentWeightKg { get; }
        bool TryAddItem(string itemId, int quantity);
        bool TryConsumeItem(string itemId, int quantity);
        int GetItemCount(string itemId);
    }

    public interface IHotbarController
    {
        int? ActiveSlot { get; }
        string EquippedWeaponId { get; }
        bool SelectSlot(int slotIndex); // 0 = Unarmed, 1..5 = Weapon Slots
        void Unequip();
    }
}`,
  },
  {
    id: 'cs_player_fsm',
    title: 'PlayerStateMachine.cs — Transiciones Seguras Zero-GC',
    filePath: 'Assets/_Project/Gameplay/Player/FSM/PlayerStateMachine.cs',
    category: 'FSM',
    summary: 'Máquina de estados determinista alineada con PlayerManager.setMovementState en el motor TS.',
    codeCSharp: `using System;

namespace Estrecho.Gameplay.Player
{
    public sealed class PlayerStateMachine
    {
        public PlayerMovementState Current { get; private set; } = PlayerMovementState.Idle;
        public event Action<PlayerMovementState, PlayerMovementState> OnStateChanged;

        public void TransitionTo(PlayerMovementState next)
        {
            if (Current == next) return;
            var prev = Current;
            Current = next;
            OnStateChanged?.Invoke(prev, next);
        }
    }
}`,
  },
  {
    id: 'cs_so_locomotion',
    title: 'SO_PlayerLocomotionConfig.cs',
    filePath: 'Assets/_Project/ScriptableObjects/Gameplay/SO_PlayerLocomotionConfig.cs',
    category: 'ScriptableObject',
    summary: 'Parámetros data-driven de velocidad, consumo de resistencia y gravedad de salto.',
    codeCSharp: `using UnityEngine;

namespace Estrecho.Gameplay.Player
{
    [CreateAssetMenu(menuName = "Estrecho/Gameplay/Locomotion Config", fileName = "SO_PlayerLocomotionConfig")]
    public sealed class SO_PlayerLocomotionConfig : ScriptableObject
    {
        public float WalkSpeed = 155f;
        public float SprintSpeed = 235f;
        public float CrouchSpeed = 92f;
        public float VaultSpeed = 205f;
        public float SprintStaminaCostPerSec = 26f;
        public float JumpStaminaCost = 12f;
        public float VaultStaminaCost = 16f;
        public float GravityAccel = 15.5f;
    }
}`,
  },
];

export const S1_SECTIONS_PART1: readonly SprintOneSection[] = [
  {
    id: 's1_01',
    number: 1,
    code: 'S1-01',
    partId: 's1_part_1_arch_player_camera',
    title: 'Objetivo General del Sprint 1 — Core Gameplay Framework',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Gameplay Programmer', 'Gameplay Director', 'Executive Producer'],
    objectives: [
      'Transformar el núcleo técnico de Sprint 0 en el primer framework jugable vertical de PROJECT ESTRECHO.',
      'Entregar control directo de operador, interacción contextual, inventario, hotbar, HUD y persistencia.',
    ],
    functionalDescription:
      'El jugador entra al mundo desde MainMenu, aparece en zona segura, se desplaza, interactúa con NPCs/cajas/vehículos, gestiona inventario y guarda/carga estado completo.',
    architecture:
      'Cuatro ensamblados leaf de Sprint 1 (Player, Interaction, Inventory, UI) montados encima del grafo DAG de Sprint 0 sin dependencias inversas.',
    technicalFlow: [
      'Boot Kernel -> MainMenu -> StartNewGame/LoadSlot -> InputContext.GAMEPLAY.',
      'Loop 60Hz ejecuta StepPlayerLocomotion, Physics, CameraRig, Raycast, UI HUD y SaveManager.',
    ],
    involvedClasses: ['GameManager', 'PlayerManager', 'InputManager', 'InventoryManager', 'WorldManager'],
    interfaces: ['ISystem', 'ISaveable<T>', 'IReplicable<T>', 'IPlayerLocomotion', 'IInteractable'],
    events: ['engine:lifecycle_changed', 'player:spawned', 'player:state_changed', 'world:sector_requested'],
    dependencies: ['Sprint 0 Kernel (PE-S0-1.0)', 'World Master Plan 1.0 (PE-WMP-1.0)'],
    risks: ['Acoplar UI directamente a física de jugador impidiendo pruebas unitarias.'],
    mitigations: ['Separación estricta mediante EventManager y snapshot reactivo en useEngine.'],
    acceptanceCriteria: [
      'El loop completo es ejecutable sin errores de consola desde el menú hasta guardado/carga.',
    ],
    testCases: ['TC-S1-01: Arranque, spawn en Base Vigía Sur, caminar, loot, guardar y recargar posición exacta.'],
    metrics: ['Tiempo hasta primer frame jugable < 1.5s', 'Estabilidad 60 FPS en desktop y 30/60 FPS móvil'],
    multiplatformCompatibility: 'Paridad completa entre PC (WASD+Ratón), Tablet y Móvil (D-Pad/botones táctiles).',
  },
  {
    id: 's1_02',
    number: 2,
    code: 'S1-02',
    partId: 's1_part_1_arch_player_camera',
    title: 'Alcance Exacto y Reglas de No Modificación',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Executive Producer', 'Technical Director'],
    objectives: [
      'Delimitar estrictamente qué sistemas entran en Sprint 1 y prohibir scope creep de Sprints 2–6.',
      'Garantizar respeto al 100 % a las 8 Biblias, Master Development Plan y World Master Plan 1.0.',
    ],
    functionalDescription:
      'Incluye movimiento completo, cámara, retícula, interacción base, recolección, inventario core, equipamiento/hotbar, HUD básico, pausa, opciones, Save/Load y soporte táctil.',
    architecture:
      'Frontera explícita mediante namespaces separados y guardas de gobernanza sobre DataManager inmutable.',
    technicalFlow: [
      'Revisión de cada ticket contra tablas aprobadas antes de mergear al branch del sprint.',
    ],
    involvedClasses: ['DataManager', 'ServiceRegistry', 'MasterIndexRegistry'],
    interfaces: ['IDataTableRegistry', 'ISystem'],
    events: ['engine:system_initialized'],
    dependencies: ['Master Index 1.0', 'Auditoría Integral 1.0'],
    risks: ['Intentar reescribir economía de facciones o árbol narrativo completo durante Sprint 1.'],
    mitigations: ['Todo ticket fuera de M1 Core Gameplay se difiere al backlog de Sprint 2+.'],
    acceptanceCriteria: ['0 contradicciones con las Biblias ni cambios de coordenadas en WMP 1.0.'],
    testCases: ['TC-S1-02: Auditoría automática de integridad de tablas de catálogo en DataManager.'],
    metrics: ['100 % de adherencia al alcance PE-S1-1.0'],
    multiplatformCompatibility: 'Reglas de alcance uniformes para PC, Tablet y Móvil.',
  },
  {
    id: 's1_03',
    number: 3,
    code: 'S1-03',
    partId: 's1_part_1_arch_player_camera',
    title: 'Integración con Sprint 0 — Foundation / Kernel y WMP 1.0',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Software Architect', 'Principal Unity Engineer'],
    objectives: [
      'Consumir directamente KernelBootstrapper, ServiceRegistry, EventManager, PlatformProfile y SceneStreamContract.',
      'Conectar el movimiento real del jugador con el mallado 400×400m del World Master Plan 1.0.',
    ],
    functionalDescription:
      'Cada desplazamiento del jugador recalcula su cuadrante S_X_Z mediante worldMetersToQuadrant y emite eventos de streaming al cruzar fronteras.',
    architecture:
      'GameManager resuelve dependencias por SYSTEM_TOKENS y propaga TickContext con deltaTime escalado/no escalado.',
    technicalFlow: [
      'PlayerManager.setPosition -> worldMetersToQuadrant(x,y) -> compara currentSectorKey -> emite world:sector_requested.',
    ],
    involvedClasses: ['KernelBootstrapper', 'SceneStreamContract', 'GameManager', 'WorldManager'],
    interfaces: ['ISystem', 'IWorldSectorProvider'],
    events: ['world:sector_requested', 'world:initialized'],
    dependencies: ['Estrecho.Core', 'Estrecho.Scenes'],
    risks: ['Desincronización entre coordenadas locales del jugador y sectores 400×400m del mapa maestro.'],
    mitigations: ['Uso obligatorio de las constantes SECTOR_SIZE_METERS = 400 y WORLD_AXIS_SECTORS = 8.'],
    acceptanceCriteria: ['Al cruzar de x=799 a x=801 el HUD y el bus emiten transición S_1_5 -> S_2_5.'],
    testCases: ['TC-S1-03: Caminar cruzando frontera de sector y verificar actualización de activeRingKeys 3×3.'],
    metrics: ['0 llamadas redundantes a world:sector_requested dentro del mismo sector'],
    multiplatformCompatibility: 'Calcula maxConcurrentLoads según PC_DESKTOP (4), TABLET_HIGH (2), MOBILE_LOW (1).',
  },
  {
    id: 's1_04',
    number: 4,
    code: 'S1-04',
    partId: 's1_part_1_arch_player_camera',
    title: 'Arquitectura Técnica Modular y Diagrama UML del Framework',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Technical Director', 'Lead Gameplay Programmer'],
    objectives: [
      'Establecer patrón Command/Event + State Machine + Data-Driven Config sin referencias circulares.',
      'Mantener el núcleo de simulación independiente de la capa React/Canvas o Unity MonoBehaviour.',
    ],
    functionalDescription:
      'InputManager transforma hardware en InputAction; GameManager y PlayerManager actualizan estado; InGameShell y GameWorldCanvas solo leen snapshot.',
    architecture: 'Capas Core/Simulation en src/engine/* y Unity Assemblies; Presentation en src/ui/* y Estrecho.Gameplay.UI.',
    technicalFlow: [
      'Hardware Event -> InputManager -> EventBus / HeldSet -> GameManager Tick -> PlayerManager -> React/Canvas Render.',
    ],
    involvedClasses: ['EventManager', 'ServiceRegistry', 'InputManager', 'PlayerManager', 'GameManager'],
    interfaces: ['ISystem', 'Disposable'],
    events: ['input:action_triggered', 'player:state_changed', 'player:vitals_changed'],
    dependencies: ['EventBus.ts', 'ServiceRegistry.ts'],
    risks: ['Dependencia directa de UI dentro de PlayerManager o GameManager.'],
    mitigations: ['Prohibición estricta de importar React o UI views en Estrecho.Gameplay.Player.'],
    acceptanceCriteria: ['Grafo DAG compilado limpio con tsc --noEmit y assembly definitions sin ciclos.'],
    testCases: ['TC-S1-04: Validación estática de imports y compilación de los 5 nuevos assemblies.'],
    metrics: ['0 dependencias circulares', 'Acoplamiento eferente <= 5 por módulo'],
    multiplatformCompatibility: 'Desacoplamiento nativo permite compilar la simulación en cliente móvil o servidor headless.',
  },
  {
    id: 's1_05',
    number: 5,
    code: 'S1-05',
    partId: 's1_part_1_arch_player_camera',
    title: 'Estructura de Carpetas y Nuevos Namespaces (.asmdef)',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Principal Unity Engineer', 'CTO'],
    objectives: [
      'Aislar compilación incremental de Sprint 1 en 5 nuevos .asmdef compatibles con Sprint 0.',
      'Organizar scripts, ScriptableObjects, prefabs y escenas de prueba con nomenclatura oficial.',
    ],
    functionalDescription:
      'Cada dominio jugable (Player, Interaction, Inventory, UI, Tests) vive en su propia carpeta y assembly definition.',
    architecture: 'Jerarquía bajo Assets/_Project/Gameplay/* espejada en src/engine/* y src/ui/*.',
    technicalFlow: ['Compilación selectiva solo del assembly modificado acelerando iteración diaria.'],
    involvedClasses: ['Estrecho.Gameplay.Player', 'Estrecho.Gameplay.Interaction', 'Estrecho.Gameplay.Inventory', 'Estrecho.Gameplay.UI'],
    interfaces: ['AssemblyDefinitionAsset'],
    events: ['N/A (Build-time)'],
    dependencies: ['S0-07 Estructura Oficial Unity'],
    risks: ['Colocar scripts nuevos en Assembly-CSharp global perdiendo aislamiento.'],
    mitigations: ['Regla CI que falla si existen .cs fuera de Assemblies registrados.'],
    acceptanceCriteria: ['Los 5 archivos .asmdef existen y compilan con allowUnsafeCode: false.'],
    testCases: ['TC-S1-05: Compilación limpia en headless CI de todos los ensamblados de Sprint 1.'],
    metrics: ['Tiempo de recompilación incremental < 2.5s'],
    multiplatformCompatibility: 'Define plataformas explícitas Desktop, iOS y Android en Tests/.',
  },
  {
    id: 's1_06',
    number: 6,
    code: 'S1-06',
    partId: 's1_part_1_arch_player_camera',
    title: 'Player Spawn, Respawn y Zona Segura Inicial',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Gameplay Director', 'World Director'],
    objectives: [
      'Garantizar que toda nueva partida posicione al operador en terreno seguro, firme y libre de obstáculos.',
      'Alinear el punto inicial (720, 2380 / Sector S_1_5) con Base Vigía Sur del World Master Plan 1.0.',
    ],
    functionalDescription:
      'Al iniciar sesión se reinician vitales (100 HP, 100 Stamina, 92 Hambre, 88 Sed), se otorga pistola inicial con 15 balas y se activa descubrimiento de Base Vigía Sur.',
    architecture: 'PlayerManager.createStarterState() + spawnPlayerSession() + WorldManager.checkPoiDiscovery().',
    technicalFlow: [
      'resetAllParticipantsForNewGame -> WorldManager.initializeWorldInstance -> spawnPlayerSession -> emit player:spawned.',
    ],
    involvedClasses: ['PlayerManager', 'WorldManager', 'GameManager'],
    interfaces: ['ISaveable<PlayerSessionState>'],
    events: ['player:spawned', 'world:poi_discovered'],
    dependencies: ['WMP 1.0 Base Vigía Sur'],
    risks: ['Spawn dentro de muros del búnker o agua costera tras cambiar semilla aleatoria.'],
    mitigations: ['Base Vigía Sur y sus NPCs usan coordenadas seguras fijas fuera de generación procedural de árboles/rocas.'],
    acceptanceCriteria: ['El jugador aparece sin colisión atascada y con NPCs Dra. Elena y Kael a distancia accesible.'],
    testCases: ['TC-S1-06: Iniciar 10 partidas con semillas distintas y verificar isPlayerBlocked(spawnX, spawnY) == false.'],
    metrics: ['Tasa de spawn válido = 100 %'],
    multiplatformCompatibility: 'Spawn idéntico y carga determinista en PC, Tablet y Móvil.',
  },
  {
    id: 's1_07',
    number: 7,
    code: 'S1-07',
    partId: 's1_part_1_arch_player_camera',
    title: 'Player Controller Core (Cinemática Determinista 60 Hz)',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Gameplay Programmer', 'Principal Unity Engineer'],
    objectives: [
      'Implementar un controlador responsivo sin inercia artificial excesiva ni atravesamiento de muros.',
      'Separar ejes X/Y para permitir deslizamiento suave contra obstáculos y paredes.',
    ],
    functionalDescription:
      'En Unity opera mediante CharacterController cápsula sobre terreno; en la simulación web calcula vectores normalizados y resuelve ejes X e Y independientemente.',
    architecture: 'GameManager.stepPlayerAndVehicleLocomotion(dt) conectado a WorldManager y BuildingManager.',
    technicalFlow: [
      'Leer ejes -> Normalizar diagonal -> Aplicar velocidad por postura -> Resolver colisión X -> Resolver colisión Y.',
    ],
    involvedClasses: ['GameManager', 'PlayerManager', 'WorldManager', 'BuildingManager'],
    interfaces: ['IPlayerLocomotion'],
    events: ['player:state_changed'],
    dependencies: ['InputManager', 'WorldManager'],
    risks: ['Velocidad diagonal sqrt(2) superior a la ortogonal o bloqueo total en esquinas.'],
    mitigations: ['Normalización vectorial estricta (vx /= len; vy /= len) y prueba separada por eje X/Y.'],
    acceptanceCriteria: ['Movimiento diagonal mantiene exactamente 155 u/s al caminar y desliza a lo largo de muros.'],
    testCases: ['TC-S1-07: Moverse con W+D simultáneo y verificar magnitud constante y deslizamiento en pared de búnker.'],
    metrics: ['0 frames de tunneling a velocidad máxima de sprint (235 u/s)'],
    multiplatformCompatibility: 'Responde igual ante teclado digital o botón táctil virtual.',
  },
  {
    id: 's1_08',
    number: 8,
    code: 'S1-08',
    partId: 's1_part_1_arch_player_camera',
    title: 'Sistema de Movimiento Base y Control de Límites de Mundo',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Gameplay Programmer'],
    objectives: [
      'Garantizar locomoción fluida en 8 direcciones con contención segura dentro de los 3200×3200m del Estrecho.',
      'Registrar distancia recorrida en metros para progresión y métricas.',
    ],
    functionalDescription:
      'El operador camina a 155 u/s, actualiza coordenadas continuas y acumula distanceMeters en su estado persistente.',
    architecture: 'Clamp físico de mundo [455..worldWidth-40] en X y [40..worldHeight-40] en Y más chequeo de línea de costa.',
    technicalFlow: ['Input ejes -> Clamp mundo -> Check water/structures/obstacles -> PlayerManager.setPosition.'],
    involvedClasses: ['PlayerManager', 'GameManager', 'WorldManager'],
    interfaces: ['IPlayerLocomotion'],
    events: ['player:vitals_changed'],
    dependencies: ['WMP 1.0 Map Boundaries'],
    risks: ['Caída fuera de los límites del mapa hacia zona de agua profunda sin retorno.'],
    mitigations: ['isWaterAt(x,y) actúa como colisión impermeable en la costa oeste.'],
    acceptanceCriteria: ['Ningún desplazamiento logra salir del mapa ni cruzar costa no navegable a pie.'],
    testCases: ['TC-S1-08: Intentar caminar hacia x=0 sobre la playa y verificar detención limpia en la orilla.'],
    metrics: ['Latencia input-a-movimiento <= 1 frame (16.6 ms a 60 Hz)'],
    multiplatformCompatibility: 'Soporta entrada WASD y cruceta táctil con respuesta inmediata.',
  },
  {
    id: 's1_09',
    number: 9,
    code: 'S1-09',
    partId: 's1_part_1_arch_player_camera',
    title: 'Sistema de Sprint, Agacharse, Salto y Vault/Climb',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Gameplay Programmer', 'Gameplay Director'],
    objectives: [
      'Implementar las cuatro modulaciones tácticas de movilidad: Sprint, Crouch, Jump y Vault/Climb.',
      'Integrar consumo y recuperación diferenciada de Stamina según postura.',
    ],
    functionalDescription:
      'Sprint (Shift) acelera a 235 u/s consumiendo 26 st/s y levanta al operador; Agachar (C) reduce velocidad a 92 u/s, compacta silueta y cierra retícula; Saltar (Space) consume 12 st con parábola vertical; si hay muro/roca baja delante (<=26u) ejecuta Vault/Climb (16 st, 420ms, 205 u/s) saltando el obstáculo.',
    architecture: 'Atributos isCrouching, verticalHeight, verticalVelocity y vaultTimerMs en PlayerManager.',
    technicalFlow: [
      'Action JUMP -> hasVaultableObstacleAhead() -> true: triggerVault() / false: triggerJump().',
      'Tick integra gravedad vertical (-15.5 * dt) y limpia baja obstrucción durante vault.',
    ],
    involvedClasses: ['PlayerManager', 'GameManager', 'InputManager'],
    interfaces: ['IPlayerLocomotion'],
    events: ['input:action_triggered', 'player:state_changed'],
    dependencies: ['S1-07 Player Controller Core'],
    risks: ['Quedarse atascado dentro de un muro al terminar el temporizador de vault.'],
    mitigations: ['Ventana de 420ms a 205 u/s garantiza superar muros de grosor 24–32u con margen seguro.'],
    acceptanceCriteria: [
      'El jugador supera muros bajos mediante Vault, salta en llano y alterna Agacharse limpiamente.',
    ],
    testCases: [
      'TC-S1-09A: Pulsar Space frente a muro de puente -> entra en VAULT_CLIMB y cruza al otro lado.',
      'TC-S1-09B: Pulsar C -> entra en CROUCH_IDLE/CROUCH_WALK; pulsar Shift -> cancela crouch y entra en SPRINT.',
    ],
    metrics: ['Duración vault = 420 ms', 'Consumo sprint = 26 st/s', 'Velocidades: 92 / 155 / 205 / 235 u/s'],
    multiplatformCompatibility: 'Botones táctiles dedicados RUN, AGACHAR y SALTAR disponibles en Tablet y Móvil.',
  },
  {
    id: 's1_10',
    number: 10,
    code: 'S1-10',
    partId: 's1_part_1_arch_player_camera',
    title: 'Player State Machine (FSM de 9 Estados Autoritativos)',
    status: 'IMPLEMENTADO PLAYABLE',
    owners: ['Lead Gameplay Programmer', 'Network Gameplay Architect'],
    objectives: [
      'Definir una máquina de estados explícita para locomoción, postura, vehículo y muerte.',
      'Notificar cambios de estado al HUD, retícula, animación y sistema futuro de replicación.',
    ],
    functionalDescription:
      'Los 9 estados son IDLE, WALK, SPRINT, CROUCH_IDLE, CROUCH_WALK, AIRBORNE_JUMP, VAULT_CLIMB, IN_VEHICLE y DEAD.',
    architecture: 'PlayerMovementState enum/union en types.ts + setMovementState() con emisión de evento sin duplicados.',
    technicalFlow: ['Evaluación por tick -> setMovementState(next) -> si next !== prev emite player:state_changed.'],
    involvedClasses: ['PlayerManager', 'GameManager', 'InGameShell', 'GameWorldCanvas'],
    interfaces: ['IPlayerState'],
    events: ['player:state_changed'],
    dependencies: ['S1-09 Sprint/Crouch/Jump/Vault'],
    risks: ['Spam de eventos player:state_changed en cada frame si no se valida transición real.'],
    mitigations: ['Guarda temprana `if (this.state.movementState === next) return;`.'],
    acceptanceCriteria: ['Todos los 9 estados son alcanzables, visibles en el HUD y replicables sin ciclos infinitos.'],
    testCases: ['TC-S1-10: Recorrer cada transición del diagrama Mermaid FSM y verificar estado final esperado.'],
    metrics: ['0 emisiones redundantes por tick estacionario'],
    multiplatformCompatibility: 'Idéntica lógica FSM en todas las plataformas.',
  },
];
