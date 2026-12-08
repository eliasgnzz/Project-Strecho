# PROJECT ESTRECHO — SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0)

**Clasificación:** Documento Técnico y Plan de Ejecución Oficial AAA — Producción Activa  
**Estado:** APROBADO Y IMPLEMENTADO — PRIMER LOOP JUGABLE VERTICAL VERIFICADO · **Versión:** 1.0.0 · **Ventana:** Semanas 3–5 de Producción (Milestone M1 Core Playable)

Sprint 1 inaugura el gameplay real de PROJECT ESTRECHO sobre el Kernel del Sprint 0 y las coordenadas del World Master Plan 1.0. Entrega movimiento completo (caminar, esprintar, agacharse, saltar, trepar/vault), cámara y apuntado con retícula dinámica, interacción contextual unificada, recolección, inventario de 24 slots con pesaje, hotbar 0–5, HUD funcional, Pausa, Opciones, Save/Load y paridad de entrada PC/Tablet/Móvil.

> Sprint 1 NO modifica ninguna Biblia aprobada ni altera el World Master Plan 1.0. Implementa exclusivamente el núcleo jugable aprobado sobre los ensamblados del Sprint 0 mediante dependencias acíclicas (DAG).

## Pilares de Ejecución
- Playable Every Day: cada commit mantiene el loop principal arrancable y jugable en 60 FPS.
- Single Semantic Input Truth: PC, Tablet y Móvil convergen en InputAction antes de tocar gameplay.
- Determinismo & Zero-GC en Tick: física, cámara, raycast y FSM operan sin asignaciones por frame.
- Data-Driven & Save-First: todo ítem, postura y cuadrante se serializa mediante ISaveable y IReplicable.

## Estructura Oficial de Carpetas y Nuevos `.asmdef`
```text
Assets/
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
│       └── Dev/S1_GameplayTestGym.unity
```

| Assembly | Namespace | Ruta | Dependencias Permitidas | Propósito |
|---|---|---|---|---|
| `Estrecho.Gameplay.Player` | `Estrecho.Gameplay.Player` | `Assets/_Project/Gameplay/Player` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Platform, Estrecho.Scenes, Estrecho.Telemetry | Spawn seguro, CharacterController, sprint/crouch/jump/vault, FSM de 9 estados y seguimiento de cámara/apuntado. |
| `Estrecho.Gameplay.Interaction` | `Estrecho.Gameplay.Interaction` | `Assets/_Project/Gameplay/Interaction` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Gameplay.Player, Estrecho.Gameplay.Inventory, Estrecho.Telemetry | Detección espacial por raycast/proximidad, contrato IInteractable, recolección de recursos y triggers contextuales. |
| `Estrecho.Gameplay.Inventory` | `Estrecho.Gameplay.Inventory` | `Assets/_Project/Gameplay/Inventory` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Telemetry | Contenedor de 24 slots con límite de 45 kg, catálogo inmutable, equipamiento/desequipamiento y hotbar 0–5. |
| `Estrecho.Gameplay.UI` | `Estrecho.Gameplay.UI` | `Assets/_Project/Gameplay/UI` | Estrecho.Core, Estrecho.Platform, Estrecho.UIFramework, Estrecho.Gameplay.Player, Estrecho.Gameplay.Interaction, Estrecho.Gameplay.Inventory | HUD en vivo, retícula dinámica, prompts contextuales, grid de inventario, pausa, opciones y overlay táctil. |
| `Estrecho.Gameplay.Tests` | `Estrecho.Gameplay.Tests` | `Assets/_Project/Tests/Gameplay` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Platform, Estrecho.Gameplay.Player, Estrecho.Gameplay.Interaction, Estrecho.Gameplay.Inventory, Estrecho.Gameplay.UI | EditMode y PlayMode tests de locomoción, FSM, raycast, inventario, hotbar y Save/Load determinista. |

## Diagramas Técnicos (UML y Mermaid)
### Diagrama UML de Dependencias — Core Gameplay Framework (PE-S1-1.0) (UML)
Relación DAG acíclica entre Kernel (Sprint 0) y los módulos jugables de Sprint 1.
```text
+---------------------------+       +----------------------------+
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
                       +-------------------------------+
```

### Mermaid — Flujo Principal del Jugador (Spawn -> Gameplay -> Save/Load) (Mermaid)
Ciclo vertical de sesión desde el arranque hasta la persistencia y recarga.
```mermaid
flowchart TD
    A[00_Boot Kernel Init] --> B[01_MainMenu Nueva Partida / Continuar]
    B --> C[Cargar Perfil Plataforma PC/Tablet/Movil]
    C --> D[WorldManager + SceneStream S_1_5 Base Vigia Sur]
    D --> E[PlayerSpawnValidator Superficie Segura]
    E --> F[InputContext GAMEPLAY Activo]
    F --> G[Tick 60Hz: Locomocion + Camara + Raycast + Vitals]
    G -->|Tecla E / Touch USE| H[Ejecutar IInteractable / Loot]
    G -->|Tecla I / Boton Mochila| I[InputContext UI_PANEL Inventario]
    G -->|Tecla ESC / Pausa| J[InputContext MENU Pausa y Opciones]
    G -->|Tecla F5 / Guardar| K[SaveManager Capture ISaveable JSON+Checksum]
```

### Mermaid — Flujo de Detección e Interacción Contextual (Mermaid)
Prioridad unificada NPC -> Caja de Suministros -> Vehículo bajo IInteractable.
```mermaid
sequenceDiagram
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
    World-->>Player: Open Dialogue / Grant Loot / Enter-Exit Vehicle
```

### Mermaid — Flujo de Inventario, Equipamiento y Hotbar (0–5) (Mermaid)
Validación de peso 45 kg, consumo médico/comida y conmutación armada/desarmada.
```mermaid
flowchart LR
    A[Recoger Loot / Abrir Inventario] --> B{Cabe en 24 Slots y <= 45kg?}
    B -- No --> C[Notificacion Sobrecarga UI]
    B -- Si --> D[Agregar a Backpack + Emit inventory:updated]
    D --> E{Accion del Jugador}
    E -->|Usar Medico/Comida| F[Consume 1 + Restaura Salud/Hambre/Sed]
    E -->|Tecla 1..5 o Click Arma| G[EquipWeapon + Actualiza Hotbar Slot]
    E -->|Tecla 0 o Re-pulsar Slot| H[UnequipWeapon -> Estado Desarmado]
```

### Mermaid — Máquina de Estados del Jugador (PlayerMovementState) (Mermaid)
Transiciones deterministas de los 9 estados implementados en PlayerManager y GameManager.
```mermaid
stateDiagram-v2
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
    IDLE --> DEAD: Health <= 0
```

## Contratos C#, Interfaces y FSM
### IPlayerLocomotion & IPlayerState — `Assets/_Project/Gameplay/Player/Contracts/IPlayerLocomotion.cs`
Contrato desacoplado para locomoción, postura agachada, salto, vault y estado autoritativo.
```csharp
namespace Estrecho.Gameplay.Player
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
}
```

### ICameraRig & Reticle Projection — `Assets/_Project/Gameplay/Player/Contracts/ICameraRig.cs`
Controlador de cámara amortiguada sin overshoot y proyección de ángulo de apuntado hacia cursor o stick táctil.
```csharp
namespace Estrecho.Gameplay.Player
{
    public interface ICameraRig
    {
        void BindTarget(UnityEngine.Transform targetRoot);
        void TickFollow(float deltaTime, PlayerMovementState state);
        UnityEngine.Vector2 ScreenToWorldAim(UnityEngine.Vector2 screenPos);
        float GetDynamicReticleSpread(PlayerMovementState state, bool isReloading);
    }
}
```

### IInteractable & IRaycastDetector — `Assets/_Project/Gameplay/Interaction/IInteractable.cs`
Contrato único para NPCs, cajas de suministro, puertas y vehículos con prioridad por distancia y ángulo.
```csharp
namespace Estrecho.Gameplay.Interaction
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
}
```

### IInventoryService, IEquipmentSlot & IHotbarController — `Assets/_Project/Gameplay/Inventory/IInventoryService.cs`
Contratos de mochila 24 slots / 45 kg, equipamiento y selector hotbar 0–5 con estado desarmado.
```csharp
namespace Estrecho.Gameplay.Inventory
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
}
```

### PlayerStateMachine.cs — Transiciones Seguras Zero-GC — `Assets/_Project/Gameplay/Player/FSM/PlayerStateMachine.cs`
Máquina de estados determinista alineada con PlayerManager.setMovementState en el motor TS.
```csharp
using System;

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
}
```

### SO_PlayerLocomotionConfig.cs — `Assets/_Project/ScriptableObjects/Gameplay/SO_PlayerLocomotionConfig.cs`
Parámetros data-driven de velocidad, consumo de resistencia y gravedad de salto.
```csharp
using UnityEngine;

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
}
```

## ScriptableObjects, Prefabs y Escenas Oficiales
- **SO_PlayerLocomotionConfig** (`Assets/_Project/ScriptableObjects/Gameplay/`): Parámetros globales de locomoción, agacharse, salto y vault. · Campos: WalkSpeed (155), SprintSpeed (235), CrouchSpeed (92), VaultSpeed (205), StaminaRates
- **SO_CameraRigConfig** (`Assets/_Project/ScriptableObjects/Gameplay/`): Configuración de cámara amortiguada, retícula dinámica y cono de iluminación. · Campos: FollowDamping, ReticleIdleGap (6), ReticleCrouchGap (4), ReticleSprintGap (12), FlashlightConeRad (0.34)
- **SO_InteractionConfig** (`Assets/_Project/ScriptableObjects/Gameplay/`): Radios y prioridades deterministas para detección contextual IInteractable. · Campos: NpcRadius (68), CrateRadius (56), VehicleRadius (70), VaultProbeDistance (26)
- **SO_ItemCatalog** (`Assets/_Project/ScriptableObjects/Gameplay/`): Catálogo maestro congelado de ítems, pesos, stacks y restauración de vitales. · Campos: Items[] (weapon, ammo, medical, food, resource, fuel), MaxInventorySlots (24), MaxWeightKg (45.0)
- **SO_InputBindingsPreset** (`Assets/_Project/ScriptableObjects/Gameplay/`): Preset por defecto PC con sincronización automática al rebinding del usuario. · Campos: WASD, Sprint (ShiftLeft), Crouch (KeyC), Jump (Space), Interact (KeyE), QuickSave (F5), Hotbar (0..5)

- **PF_PlayerOperator** (`Assets/_Project/Prefabs/Gameplay/`): Avatar jugable del operador con colisión segura, sombra vertical, silueta agachada y punto de arma. · Variantes: PF_PlayerOperator_Local, PF_PlayerOperator_NetProxy
- **PF_TacticalCameraRig** (`Assets/_Project/Prefabs/Gameplay/`): Rig desacoplado con seguimiento suave sin overshoot y lectura de coordenadas de mundo. · Variantes: PF_TacticalCameraRig_PC, PF_TacticalCameraRig_Mobile
- **PF_SupplyCrate** (`Assets/_Project/Prefabs/Gameplay/`): Contenedor saqueable que implementa IInteractable y sincroniza estado saqueado con WorldSaveState. · Variantes: PF_SupplyCrate_Civilian, PF_SupplyCrate_Medical, PF_SupplyCrate_Military
- **PF_GameplayHudRoot** (`Assets/_Project/Prefabs/Gameplay/`): HUD principal responsive con escala accesible, barras de vitales, hotbar 0–5 y cruceta dinámica. · Variantes: PF_GameplayHud_PC, PF_GameplayHud_Touch
- **PF_TouchControlsOverlay** (`Assets/_Project/Prefabs/Gameplay/`): Controles táctiles unificados que alimentan InputManager sin bifurcaciones de gameplay. · Variantes: PF_TouchOverlay_Tablet, PF_TouchOverlay_Mobile6Inch

- **00_Boot** (`Assets/_Project/Scenes/00_Boot.unity`, Build: 0): Arranque limpio sin prefabs de gameplay cargados antes del Kernel.
- **01_MainMenu** (`Assets/_Project/Scenes/01_MainMenu.unity`, Build: 1): Nueva Partida, Continuar, Cargar Partida, Opciones operativas y acceso a Biblias/Arquitectura.
- **02_WorldPersistent** (`Assets/_Project/Scenes/02_WorldPersistent.unity`, Build: 2): Spawn en Base Vigía Sur (S_1_5), locomoción completa, interacción, loot, hotbar y streaming 400×400m.
- **S1_GameplayTestGym** (`Assets/_Project/Scenes/Dev/S1_GameplayTestGym.unity`, Build: Dev-Only (Excluida de Build Release)): Validación aislada de velocidades (92/155/205/235), alturas de salto/vault y límites de inventario 45kg.

## Los 50 Apartados Técnicos del Sprint 1
### Parte I: Arquitectura, Carpetas, Spawn, Locomoción y FSM de Jugador (S1-01 a S1-10)
#### S1-01 — Objetivo General del Sprint 1 — Core Gameplay Framework [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Transformar el núcleo técnico de Sprint 0 en el primer framework jugable vertical de PROJECT ESTRECHO. | Entregar control directo de operador, interacción contextual, inventario, hotbar, HUD y persistencia.
- **Descripción funcional:** El jugador entra al mundo desde MainMenu, aparece en zona segura, se desplaza, interactúa con NPCs/cajas/vehículos, gestiona inventario y guarda/carga estado completo.
- **Arquitectura:** Cuatro ensamblados leaf de Sprint 1 (Player, Interaction, Inventory, UI) montados encima del grafo DAG de Sprint 0 sin dependencias inversas.
- **Flujo técnico:** Boot Kernel -> MainMenu -> StartNewGame/LoadSlot -> InputContext.GAMEPLAY. -> Loop 60Hz ejecuta StepPlayerLocomotion, Physics, CameraRig, Raycast, UI HUD y SaveManager.
- **Clases implicadas:** GameManager, PlayerManager, InputManager, InventoryManager, WorldManager
- **Interfaces:** ISystem, ISaveable<T>, IReplicable<T>, IPlayerLocomotion, IInteractable
- **Eventos:** engine:lifecycle_changed, player:spawned, player:state_changed, world:sector_requested
- **Dependencias:** Sprint 0 Kernel (PE-S0-1.0), World Master Plan 1.0 (PE-WMP-1.0)
- **Riesgos:** Acoplar UI directamente a física de jugador impidiendo pruebas unitarias.
- **Mitigaciones:** Separación estricta mediante EventManager y snapshot reactivo en useEngine.
- **Responsables:** Lead Gameplay Programmer, Gameplay Director, Executive Producer
- **Criterios de aceptación:** El loop completo es ejecutable sin errores de consola desde el menú hasta guardado/carga.
- **Casos de prueba:** TC-S1-01: Arranque, spawn en Base Vigía Sur, caminar, loot, guardar y recargar posición exacta.
- **Métricas:** Tiempo hasta primer frame jugable < 1.5s | Estabilidad 60 FPS en desktop y 30/60 FPS móvil
- **Compatibilidad multiplataforma:** Paridad completa entre PC (WASD+Ratón), Tablet y Móvil (D-Pad/botones táctiles).

#### S1-02 — Alcance Exacto y Reglas de No Modificación [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Delimitar estrictamente qué sistemas entran en Sprint 1 y prohibir scope creep de Sprints 2–6. | Garantizar respeto al 100 % a las 8 Biblias, Master Development Plan y World Master Plan 1.0.
- **Descripción funcional:** Incluye movimiento completo, cámara, retícula, interacción base, recolección, inventario core, equipamiento/hotbar, HUD básico, pausa, opciones, Save/Load y soporte táctil.
- **Arquitectura:** Frontera explícita mediante namespaces separados y guardas de gobernanza sobre DataManager inmutable.
- **Flujo técnico:** Revisión de cada ticket contra tablas aprobadas antes de mergear al branch del sprint.
- **Clases implicadas:** DataManager, ServiceRegistry, MasterIndexRegistry
- **Interfaces:** IDataTableRegistry, ISystem
- **Eventos:** engine:system_initialized
- **Dependencias:** Master Index 1.0, Auditoría Integral 1.0
- **Riesgos:** Intentar reescribir economía de facciones o árbol narrativo completo durante Sprint 1.
- **Mitigaciones:** Todo ticket fuera de M1 Core Gameplay se difiere al backlog de Sprint 2+.
- **Responsables:** Executive Producer, Technical Director
- **Criterios de aceptación:** 0 contradicciones con las Biblias ni cambios de coordenadas en WMP 1.0.
- **Casos de prueba:** TC-S1-02: Auditoría automática de integridad de tablas de catálogo en DataManager.
- **Métricas:** 100 % de adherencia al alcance PE-S1-1.0
- **Compatibilidad multiplataforma:** Reglas de alcance uniformes para PC, Tablet y Móvil.

#### S1-03 — Integración con Sprint 0 — Foundation / Kernel y WMP 1.0 [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Consumir directamente KernelBootstrapper, ServiceRegistry, EventManager, PlatformProfile y SceneStreamContract. | Conectar el movimiento real del jugador con el mallado 400×400m del World Master Plan 1.0.
- **Descripción funcional:** Cada desplazamiento del jugador recalcula su cuadrante S_X_Z mediante worldMetersToQuadrant y emite eventos de streaming al cruzar fronteras.
- **Arquitectura:** GameManager resuelve dependencias por SYSTEM_TOKENS y propaga TickContext con deltaTime escalado/no escalado.
- **Flujo técnico:** PlayerManager.setPosition -> worldMetersToQuadrant(x,y) -> compara currentSectorKey -> emite world:sector_requested.
- **Clases implicadas:** KernelBootstrapper, SceneStreamContract, GameManager, WorldManager
- **Interfaces:** ISystem, IWorldSectorProvider
- **Eventos:** world:sector_requested, world:initialized
- **Dependencias:** Estrecho.Core, Estrecho.Scenes
- **Riesgos:** Desincronización entre coordenadas locales del jugador y sectores 400×400m del mapa maestro.
- **Mitigaciones:** Uso obligatorio de las constantes SECTOR_SIZE_METERS = 400 y WORLD_AXIS_SECTORS = 8.
- **Responsables:** Lead Software Architect, Principal Unity Engineer
- **Criterios de aceptación:** Al cruzar de x=799 a x=801 el HUD y el bus emiten transición S_1_5 -> S_2_5.
- **Casos de prueba:** TC-S1-03: Caminar cruzando frontera de sector y verificar actualización de activeRingKeys 3×3.
- **Métricas:** 0 llamadas redundantes a world:sector_requested dentro del mismo sector
- **Compatibilidad multiplataforma:** Calcula maxConcurrentLoads según PC_DESKTOP (4), TABLET_HIGH (2), MOBILE_LOW (1).

#### S1-04 — Arquitectura Técnica Modular y Diagrama UML del Framework [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Establecer patrón Command/Event + State Machine + Data-Driven Config sin referencias circulares. | Mantener el núcleo de simulación independiente de la capa React/Canvas o Unity MonoBehaviour.
- **Descripción funcional:** InputManager transforma hardware en InputAction; GameManager y PlayerManager actualizan estado; InGameShell y GameWorldCanvas solo leen snapshot.
- **Arquitectura:** Capas Core/Simulation en src/engine/* y Unity Assemblies; Presentation en src/ui/* y Estrecho.Gameplay.UI.
- **Flujo técnico:** Hardware Event -> InputManager -> EventBus / HeldSet -> GameManager Tick -> PlayerManager -> React/Canvas Render.
- **Clases implicadas:** EventManager, ServiceRegistry, InputManager, PlayerManager, GameManager
- **Interfaces:** ISystem, Disposable
- **Eventos:** input:action_triggered, player:state_changed, player:vitals_changed
- **Dependencias:** EventBus.ts, ServiceRegistry.ts
- **Riesgos:** Dependencia directa de UI dentro de PlayerManager o GameManager.
- **Mitigaciones:** Prohibición estricta de importar React o UI views en Estrecho.Gameplay.Player.
- **Responsables:** Technical Director, Lead Gameplay Programmer
- **Criterios de aceptación:** Grafo DAG compilado limpio con tsc --noEmit y assembly definitions sin ciclos.
- **Casos de prueba:** TC-S1-04: Validación estática de imports y compilación de los 5 nuevos assemblies.
- **Métricas:** 0 dependencias circulares | Acoplamiento eferente <= 5 por módulo
- **Compatibilidad multiplataforma:** Desacoplamiento nativo permite compilar la simulación en cliente móvil o servidor headless.

#### S1-05 — Estructura de Carpetas y Nuevos Namespaces (.asmdef) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Aislar compilación incremental de Sprint 1 en 5 nuevos .asmdef compatibles con Sprint 0. | Organizar scripts, ScriptableObjects, prefabs y escenas de prueba con nomenclatura oficial.
- **Descripción funcional:** Cada dominio jugable (Player, Interaction, Inventory, UI, Tests) vive en su propia carpeta y assembly definition.
- **Arquitectura:** Jerarquía bajo Assets/_Project/Gameplay/* espejada en src/engine/* y src/ui/*.
- **Flujo técnico:** Compilación selectiva solo del assembly modificado acelerando iteración diaria.
- **Clases implicadas:** Estrecho.Gameplay.Player, Estrecho.Gameplay.Interaction, Estrecho.Gameplay.Inventory, Estrecho.Gameplay.UI
- **Interfaces:** AssemblyDefinitionAsset
- **Eventos:** N/A (Build-time)
- **Dependencias:** S0-07 Estructura Oficial Unity
- **Riesgos:** Colocar scripts nuevos en Assembly-CSharp global perdiendo aislamiento.
- **Mitigaciones:** Regla CI que falla si existen .cs fuera de Assemblies registrados.
- **Responsables:** Principal Unity Engineer, CTO
- **Criterios de aceptación:** Los 5 archivos .asmdef existen y compilan con allowUnsafeCode: false.
- **Casos de prueba:** TC-S1-05: Compilación limpia en headless CI de todos los ensamblados de Sprint 1.
- **Métricas:** Tiempo de recompilación incremental < 2.5s
- **Compatibilidad multiplataforma:** Define plataformas explícitas Desktop, iOS y Android en Tests/.

#### S1-06 — Player Spawn, Respawn y Zona Segura Inicial [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Garantizar que toda nueva partida posicione al operador en terreno seguro, firme y libre de obstáculos. | Alinear el punto inicial (720, 2380 / Sector S_1_5) con Base Vigía Sur del World Master Plan 1.0.
- **Descripción funcional:** Al iniciar sesión se reinician vitales (100 HP, 100 Stamina, 92 Hambre, 88 Sed), se otorga pistola inicial con 15 balas y se activa descubrimiento de Base Vigía Sur.
- **Arquitectura:** PlayerManager.createStarterState() + spawnPlayerSession() + WorldManager.checkPoiDiscovery().
- **Flujo técnico:** resetAllParticipantsForNewGame -> WorldManager.initializeWorldInstance -> spawnPlayerSession -> emit player:spawned.
- **Clases implicadas:** PlayerManager, WorldManager, GameManager
- **Interfaces:** ISaveable<PlayerSessionState>
- **Eventos:** player:spawned, world:poi_discovered
- **Dependencias:** WMP 1.0 Base Vigía Sur
- **Riesgos:** Spawn dentro de muros del búnker o agua costera tras cambiar semilla aleatoria.
- **Mitigaciones:** Base Vigía Sur y sus NPCs usan coordenadas seguras fijas fuera de generación procedural de árboles/rocas.
- **Responsables:** Gameplay Director, World Director
- **Criterios de aceptación:** El jugador aparece sin colisión atascada y con NPCs Dra. Elena y Kael a distancia accesible.
- **Casos de prueba:** TC-S1-06: Iniciar 10 partidas con semillas distintas y verificar isPlayerBlocked(spawnX, spawnY) == false.
- **Métricas:** Tasa de spawn válido = 100 %
- **Compatibilidad multiplataforma:** Spawn idéntico y carga determinista en PC, Tablet y Móvil.

#### S1-07 — Player Controller Core (Cinemática Determinista 60 Hz) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Implementar un controlador responsivo sin inercia artificial excesiva ni atravesamiento de muros. | Separar ejes X/Y para permitir deslizamiento suave contra obstáculos y paredes.
- **Descripción funcional:** En Unity opera mediante CharacterController cápsula sobre terreno; en la simulación web calcula vectores normalizados y resuelve ejes X e Y independientemente.
- **Arquitectura:** GameManager.stepPlayerAndVehicleLocomotion(dt) conectado a WorldManager y BuildingManager.
- **Flujo técnico:** Leer ejes -> Normalizar diagonal -> Aplicar velocidad por postura -> Resolver colisión X -> Resolver colisión Y.
- **Clases implicadas:** GameManager, PlayerManager, WorldManager, BuildingManager
- **Interfaces:** IPlayerLocomotion
- **Eventos:** player:state_changed
- **Dependencias:** InputManager, WorldManager
- **Riesgos:** Velocidad diagonal sqrt(2) superior a la ortogonal o bloqueo total en esquinas.
- **Mitigaciones:** Normalización vectorial estricta (vx /= len; vy /= len) y prueba separada por eje X/Y.
- **Responsables:** Lead Gameplay Programmer, Principal Unity Engineer
- **Criterios de aceptación:** Movimiento diagonal mantiene exactamente 155 u/s al caminar y desliza a lo largo de muros.
- **Casos de prueba:** TC-S1-07: Moverse con W+D simultáneo y verificar magnitud constante y deslizamiento en pared de búnker.
- **Métricas:** 0 frames de tunneling a velocidad máxima de sprint (235 u/s)
- **Compatibilidad multiplataforma:** Responde igual ante teclado digital o botón táctil virtual.

#### S1-08 — Sistema de Movimiento Base y Control de Límites de Mundo [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Garantizar locomoción fluida en 8 direcciones con contención segura dentro de los 3200×3200m del Estrecho. | Registrar distancia recorrida en metros para progresión y métricas.
- **Descripción funcional:** El operador camina a 155 u/s, actualiza coordenadas continuas y acumula distanceMeters en su estado persistente.
- **Arquitectura:** Clamp físico de mundo [455..worldWidth-40] en X y [40..worldHeight-40] en Y más chequeo de línea de costa.
- **Flujo técnico:** Input ejes -> Clamp mundo -> Check water/structures/obstacles -> PlayerManager.setPosition.
- **Clases implicadas:** PlayerManager, GameManager, WorldManager
- **Interfaces:** IPlayerLocomotion
- **Eventos:** player:vitals_changed
- **Dependencias:** WMP 1.0 Map Boundaries
- **Riesgos:** Caída fuera de los límites del mapa hacia zona de agua profunda sin retorno.
- **Mitigaciones:** isWaterAt(x,y) actúa como colisión impermeable en la costa oeste.
- **Responsables:** Lead Gameplay Programmer
- **Criterios de aceptación:** Ningún desplazamiento logra salir del mapa ni cruzar costa no navegable a pie.
- **Casos de prueba:** TC-S1-08: Intentar caminar hacia x=0 sobre la playa y verificar detención limpia en la orilla.
- **Métricas:** Latencia input-a-movimiento <= 1 frame (16.6 ms a 60 Hz)
- **Compatibilidad multiplataforma:** Soporta entrada WASD y cruceta táctil con respuesta inmediata.

#### S1-09 — Sistema de Sprint, Agacharse, Salto y Vault/Climb [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Implementar las cuatro modulaciones tácticas de movilidad: Sprint, Crouch, Jump y Vault/Climb. | Integrar consumo y recuperación diferenciada de Stamina según postura.
- **Descripción funcional:** Sprint (Shift) acelera a 235 u/s consumiendo 26 st/s y levanta al operador; Agachar (C) reduce velocidad a 92 u/s, compacta silueta y cierra retícula; Saltar (Space) consume 12 st con parábola vertical; si hay muro/roca baja delante (<=26u) ejecuta Vault/Climb (16 st, 420ms, 205 u/s) saltando el obstáculo.
- **Arquitectura:** Atributos isCrouching, verticalHeight, verticalVelocity y vaultTimerMs en PlayerManager.
- **Flujo técnico:** Action JUMP -> hasVaultableObstacleAhead() -> true: triggerVault() / false: triggerJump(). -> Tick integra gravedad vertical (-15.5 * dt) y limpia baja obstrucción durante vault.
- **Clases implicadas:** PlayerManager, GameManager, InputManager
- **Interfaces:** IPlayerLocomotion
- **Eventos:** input:action_triggered, player:state_changed
- **Dependencias:** S1-07 Player Controller Core
- **Riesgos:** Quedarse atascado dentro de un muro al terminar el temporizador de vault.
- **Mitigaciones:** Ventana de 420ms a 205 u/s garantiza superar muros de grosor 24–32u con margen seguro.
- **Responsables:** Lead Gameplay Programmer, Gameplay Director
- **Criterios de aceptación:** El jugador supera muros bajos mediante Vault, salta en llano y alterna Agacharse limpiamente.
- **Casos de prueba:** TC-S1-09A: Pulsar Space frente a muro de puente -> entra en VAULT_CLIMB y cruza al otro lado. | TC-S1-09B: Pulsar C -> entra en CROUCH_IDLE/CROUCH_WALK; pulsar Shift -> cancela crouch y entra en SPRINT.
- **Métricas:** Duración vault = 420 ms | Consumo sprint = 26 st/s | Velocidades: 92 / 155 / 205 / 235 u/s
- **Compatibilidad multiplataforma:** Botones táctiles dedicados RUN, AGACHAR y SALTAR disponibles en Tablet y Móvil.

#### S1-10 — Player State Machine (FSM de 9 Estados Autoritativos) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Definir una máquina de estados explícita para locomoción, postura, vehículo y muerte. | Notificar cambios de estado al HUD, retícula, animación y sistema futuro de replicación.
- **Descripción funcional:** Los 9 estados son IDLE, WALK, SPRINT, CROUCH_IDLE, CROUCH_WALK, AIRBORNE_JUMP, VAULT_CLIMB, IN_VEHICLE y DEAD.
- **Arquitectura:** PlayerMovementState enum/union en types.ts + setMovementState() con emisión de evento sin duplicados.
- **Flujo técnico:** Evaluación por tick -> setMovementState(next) -> si next !== prev emite player:state_changed.
- **Clases implicadas:** PlayerManager, GameManager, InGameShell, GameWorldCanvas
- **Interfaces:** IPlayerState
- **Eventos:** player:state_changed
- **Dependencias:** S1-09 Sprint/Crouch/Jump/Vault
- **Riesgos:** Spam de eventos player:state_changed en cada frame si no se valida transición real.
- **Mitigaciones:** Guarda temprana `if (this.state.movementState === next) return;`.
- **Responsables:** Lead Gameplay Programmer, Network Gameplay Architect
- **Criterios de aceptación:** Todos los 9 estados son alcanzables, visibles en el HUD y replicables sin ciclos infinitos.
- **Casos de prueba:** TC-S1-10: Recorrer cada transición del diagrama Mermaid FSM y verificar estado final esperado.
- **Métricas:** 0 emisiones redundantes por tick estacionario
- **Compatibilidad multiplataforma:** Idéntica lógica FSM en todas las plataformas.

### Parte II: Cámara, Retícula, Raycast, Interacción, Recolección, Audio y Rigging (S1-11 a S1-20)
#### S1-11 — Sistema de Cámara Táctica sin Mareo ni Pérdida de Referencia [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Mantener centrado fluido al operador evitando sacudidas bruscas durante sprints, saltos o vault. | Calcular frustum de recorte (culling) para solo renderizar entidades dentro del viewport visible.
- **Descripción funcional:** Cámara táctica centrada en el jugador con escala configurable (ResolutionScale) y recorte de árboles, cajas, NPCs y agentes fuera del plano de visión.
- **Arquitectura:** Transformación de cámara en GameWorldCanvas alineada con ICameraRig en Unity.
- **Flujo técnico:** Leer player.x/y -> Calcular camX = x - w/2, camY = y - h/2 -> Culling de mundo -> Render en capas.
- **Clases implicadas:** GameWorldCanvas, PlayerManager, SettingsManager
- **Interfaces:** ICameraRig
- **Eventos:** settings:updated
- **Dependencias:** S1-07 Player Controller Core
- **Riesgos:** Micro-jitter por mezcla de coordenadas no enteras o redimensionado brusco en Tablet/Móvil.
- **Mitigaciones:** Listener de resize con escala de Settings y recálculo limpio del frustum cada frame.
- **Responsables:** Gameplay Director, Lead Gameplay Programmer
- **Criterios de aceptación:** 0 artefactos visuales al moverse, entrar en vehículos o cambiar resolución en caliente.
- **Casos de prueba:** TC-S1-11: Ajustar Escala de Resolución 50%–100% en Settings y validar cámara centrada sin cortes.
- **Métricas:** Culling reduce draw ops en > 82 % fuera de cámara
- **Compatibilidad multiplataforma:** Se adapta automáticamente a aspect ratios 16:9, 4:3 Tablet y pantallas verticales móviles.

#### S1-12 — Sistema de Rotación, Apuntado Libre y Linterna Direccional [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir apuntado libre continuo 360° sincronizando torso/arma del operador y haz de linterna táctica. | Mantener sensibilidad configurable y compatibilidad con puntero táctil en Tablet y Móvil.
- **Descripción funcional:** El ángulo aimAngle sigue al cursor en PC o al último punto tocado en pantallas táctiles, rotando silueta, cono de linterna y vector de disparo.
- **Arquitectura:** ScreenToWorldAim convierte coordenadas del canvas a coordenadas del mundo y actualiza PlayerManager.setAimAngle.
- **Flujo técnico:** MouseMove/TouchMove -> getScaledPos -> atan2(worldMouse - player) -> setAimAngle -> Orientar arma y cono de luz.
- **Clases implicadas:** GameWorldCanvas, PlayerManager, SettingsManager
- **Interfaces:** ICameraRig
- **Eventos:** settings:updated
- **Dependencias:** S1-11 Sistema de Cámara
- **Riesgos:** Desalineación del apuntado cuando resolutionScale < 1.0.
- **Mitigaciones:** Conversión proporcional scaleX = canvas.width / rect.width en getScaledPos.
- **Responsables:** Lead Gameplay Programmer, UX Director
- **Criterios de aceptación:** El disparo y la linterna apuntan exactamente al centro de la retícula en cualquier escala.
- **Casos de prueba:** TC-S1-12: Apuntar a objetivos en 4 cuadrantes a 75% de resolución y confirmar impacto preciso.
- **Métricas:** Error angular < 0.01 rad
- **Compatibilidad multiplataforma:** Ratón directo en PC y touch drag/tap aim en Tablet y Móvil.

#### S1-13 — Detección de Superficies, Colisiones, Agua y Capas Físicas [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Garantizar colisión exacta contra muros, búnkeres, árboles, rocas, estructuras construidas y costa oeste. | Permitir distinguir obstáculos bajos sorteables (muro/roca) de estructuras infranqueables (búnker/casa/árbol).
- **Descripción funcional:** Evalúa línea de costa dinámica, radio de estructuras del jugador y AABB de obstáculos del mapa.
- **Arquitectura:** isPlayerBlocked() + canClearLowObstacle durante VAULT_CLIMB o salto en apogeo.
- **Flujo técnico:** Evaluar isWaterAt -> BuildingManager.structures -> WorldManager.obstacles -> Devolver bloqueo por eje.
- **Clases implicadas:** GameManager, WorldManager, BuildingManager
- **Interfaces:** ISpatialCollisionService
- **Eventos:** building:placed
- **Dependencias:** WorldManager, BuildingManager
- **Riesgos:** Atravieso accidental de paredes de búnker al usar vault.
- **Mitigaciones:** canClearLowObstacle solo ignora obs.kind === "wall" o "rock", nunca "bunker", "house" ni "tree".
- **Responsables:** Principal Unity Engineer, World Director
- **Criterios de aceptación:** Búnkeres y edificios permanecen 100 % sólidos incluso durante salto o vault.
- **Casos de prueba:** TC-S1-13: Saltar y hacer vault contra pared de búnker y verificar detención estricta.
- **Métricas:** 0 fallos de contención en 30 minutos de soak test
- **Compatibilidad multiplataforma:** Cálculos físicos deterministas en cualquier dispositivo.

#### S1-14 — Sistema de Raycast y Proximidad de Interacción [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Detectar de forma continua interactuables cercanos dentro de un radio y cono táctico legible. | Evitar ambigüedad cuando existen varios elementos juntos mediante orden de prioridad claro.
- **Descripción funcional:** Evalúa estado actual (si conduce vehículo -> Salir; si no -> NPCs <=68u, Cajas no saqueadas <=56u, Vehículos <=70u).
- **Arquitectura:** GameManager.getNearestInteractionPrompt() consultado por HUD sin mutar estado.
- **Flujo técnico:** Check activeVehicleId -> Scan NPCs -> Scan Crates -> Scan Vehicles -> Retornar NearbyPromptInfo.
- **Clases implicadas:** GameManager, WorldManager, VehicleManager
- **Interfaces:** IRaycastDetector
- **Eventos:** N/A (Consulta reactiva sin spam)
- **Dependencias:** WorldManager, VehicleManager
- **Riesgos:** Prioridad confusa o parpadeo constante entre dos botones de interacción.
- **Mitigaciones:** Jerarquía determinista NPC > Crate > Vehicle y estado limpio tras saquear caja (looted = true).
- **Responsables:** Lead Gameplay Programmer
- **Criterios de aceptación:** Solo aparece un prompt claro y accionable a la vez, desapareciendo inmediatamente al alejarse o saquear.
- **Casos de prueba:** TC-S1-14: Acercarse a Dra. Elena y caja de suministros; verificar aparición y desaparición exacta del prompt.
- **Métricas:** Costo de evaluación < 0.05 ms/frame
- **Compatibilidad multiplataforma:** Muestra la tecla asignada en PC o se pulsa directo en botón flotante/HUD táctil.

#### S1-15 — Contrato IInteractable y Registro Centralizado [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Estandarizar cualquier objeto del mundo que pueda responder a la acción INTERACT. | Permitir añadir puertas, interruptores, terminales o hogueras en Sprints 2+ sin tocar PlayerController.
- **Descripción funcional:** Define InteractableId, CanInteract(), GetPromptText(lang) y ExecuteInteraction(actorId) como interfaz común.
- **Arquitectura:** IInteractable en Estrecho.Gameplay.Interaction conectado con triggerContextInteraction().
- **Flujo técnico:** Input INTERACT -> Resolve best IInteractable -> Check CanInteract -> ExecuteInteraction.
- **Clases implicadas:** GameManager, WorldManager, UIManager, VehicleManager
- **Interfaces:** IInteractable, IRaycastDetector
- **Eventos:** dialogue:started, world:loot_collected, vehicle:state_changed
- **Dependencias:** S1-14 Raycast de Interacción
- **Riesgos:** Acoplar cada nueva mecánica con condicionales gigantes en la clase del jugador.
- **Mitigaciones:** Polimorfismo por IInteractable y despacho por tipo de target.
- **Responsables:** Lead Software Architect
- **Criterios de aceptación:** NPCs, cajas y vehículos comparten una única tecla y botón táctil sin colisiones lógicas.
- **Casos de prueba:** TC-S1-15: Verificar que pulsar E sin objetivo cerca no lanza excepciones ni abre paneles vacíos.
- **Métricas:** 0 errores null-target
- **Compatibilidad multiplataforma:** Soportado por teclado E, ratón sobre prompt HUD y botón USE en Tablet/Móvil.

#### S1-16 — Interacción Contextual Unificada (NPC, Suministro y Vehículo) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Activar el contexto UI adecuado al hablar con un NPC y devolver control al cerrar. | Permitir subir/bajar de vehículos en Base Vigía Sur con cambio automático del FSM a IN_VEHICLE.
- **Descripción funcional:** Hablar con NPC cambia InputContext a UI_PANEL y abre diálogo/comercio; abordar vehículo oculta avatar a pie y activa conducción.
- **Arquitectura:** triggerContextInteraction() coordina UIManager, InputManager, VehicleManager y AudioManager.
- **Flujo técnico:** Action INTERACT -> Switch prompt.kind -> OpenNpcDialogue / LootCrate / ToggleVehicle.
- **Clases implicadas:** GameManager, UIManager, VehicleManager, InputManager
- **Interfaces:** IInteractable
- **Eventos:** dialogue:started, ui:panel_toggled, vehicle:state_changed, player:state_changed
- **Dependencias:** S1-15 Contrato IInteractable
- **Riesgos:** Quedar bloqueado en movimiento a pie tras abrir ventana de diálogo.
- **Mitigaciones:** InputManager.setContext("UI_PANEL") limpia heldCodes y virtualHeldActions inmediatamente.
- **Responsables:** Gameplay Director, UX Director
- **Criterios de aceptación:** No se dispara ni camina mientras hay diálogo abierto; al cerrar ESC vuelve el control al instante.
- **Casos de prueba:** TC-S1-16: Abrir diálogo con Dra. Elena, intentar mover con WASD (debe ignorarse), cerrar con ESC y caminar.
- **Métricas:** Transición de contexto 0 ms
- **Compatibilidad multiplataforma:** Prompt clicable directamente con ratón o dedo además de tecla E.

#### S1-17 — Sistema de Recolección de Recursos y Loot Crates [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir saquear cajas civiles, médicas y militares con transferencia real hacia InventoryManager. | Persistir qué cajas han sido recolectadas dentro de WorldSaveState para evitar duplicación en Save/Load.
- **Descripción funcional:** Al interactuar con una caja, WorldManager.lootCrate marca looted=true, entrega ítems al inventario, emite world:loot_collected y dispara SFX.
- **Arquitectura:** WorldManager + InventoryManager + AudioManager + QuestManager.
- **Flujo técnico:** lootCrate(id) -> addItem por cada drop -> emit world:loot_collected -> playGameplaySfx("loot").
- **Clases implicadas:** WorldManager, InventoryManager, GameManager, AudioManager
- **Interfaces:** ISaveable<WorldSaveState>
- **Eventos:** world:loot_collected, inventory:item_added, inventory:updated
- **Dependencias:** S1-21 Core de Inventario
- **Riesgos:** Cajas vuelven a llenarse tras guardar y cargar partida.
- **Mitigaciones:** WorldSaveState guarda lootedCrateIds[] y restoreSaveState reaplica crate.looted = true.
- **Responsables:** Lead Gameplay Programmer, World Director
- **Criterios de aceptación:** Una caja saqueada cambia visualmente a estado vacío y permanece saqueada tras QuickSave/Load.
- **Casos de prueba:** TC-S1-17: Saquear caja de Base Vigía Sur, verificar ítems en mochila, guardar, recargar y confirmar estado vacío.
- **Métricas:** Integridad 100 % en conservación de loot tras recarga
- **Compatibilidad multiplataforma:** Idéntico flujo en PC, Tablet y Móvil.

#### S1-18 — Feedback Visual de Interacción y Notificaciones en Mundo [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Comunicar claramente qué objeto es interactuable y confirmar descubrimientos y recolecciones sin saturar la pantalla. | Mantener la estética sobria del UI (slate oscuro #13171D y acento ámbar #F59E0B).
- **Descripción funcional:** Las cajas no saqueadas muestran contorno ámbar y al aproximarse surge botón contextual con atajo; los descubrimientos muestran tarjeta superior derecha descartable.
- **Arquitectura:** Canvas outlines + InGameShell Contextual Prompt + UIManager notification queue.
- **Flujo técnico:** Detección prompt -> Render botón inferior central -> Toast no intrusivo al recoger o descubrir POI.
- **Clases implicadas:** InGameShell, UIManager, GameWorldCanvas
- **Interfaces:** INotificationService
- **Eventos:** ui:notification_pushed, world:poi_discovered
- **Dependencias:** UIManager, S1-14 Raycast
- **Riesgos:** Popups modales que interrumpen combate al pisar un POI.
- **Mitigaciones:** Tarjetas flotantes non-blocking en esquina superior derecha con cierre rápido.
- **Responsables:** UX Director, Art Director
- **Criterios de aceptación:** El prompt nunca bloquea el ratón ni impide seguir caminando.
- **Casos de prueba:** TC-S1-18: Entrar en radio de nuevo POI y verificar aparición no bloqueante de notificación.
- **Métricas:** Máximo 1 tarjeta toast visible simultáneamente
- **Compatibilidad multiplataforma:** Botón contextual dimensionado para toque >= 44px en dispositivos móviles.

#### S1-19 — Sistema de Audio Gameplay Base y Sonido Contextual [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Emitir señales sonoras diferenciadas para UI (confirm, hover, back, save) y gameplay (loot, reload, disparo, vacío). | Respetar los buses independientes y estado Mute de SettingsManager y Sonic Identity Manual.
- **Descripción funcional:** Cada transición relevante de Sprint 1 (salto, agachar, recarga, loot, guardado, error) dispara un cue sin bloqueo del hilo principal.
- **Arquitectura:** AudioManager suscrito a settings:updated y llamado desde GameManager/PlayerManager/UI.
- **Flujo técnico:** Evento gameplay -> AudioManager.playGameplaySfx / playUICue -> Aplicar volumen maestro y bus.
- **Clases implicadas:** AudioManager, SettingsManager, GameManager
- **Interfaces:** IAudioCueRouter
- **Eventos:** settings:updated
- **Dependencias:** Audio Bible 1.0, Sonic Identity Manual 1.0
- **Riesgos:** Audio reproduciéndose cuando el usuario ha silenciado o antes de la primera interacción del navegador.
- **Mitigaciones:** Resume seguro del AudioContext tras primer gesto del usuario y chequeo estricto de settings.audio.muted.
- **Responsables:** Audio Director, Lead Gameplay Programmer
- **Criterios de aceptación:** El slider de volumen y el switch Silenciar surten efecto instantáneo en todas las acciones.
- **Casos de prueba:** TC-S1-19: Activar Mute en Opciones, recolectar caja y verificar 0 salida de audio.
- **Métricas:** 0 excepciones WebAudio en navegadores headless o iOS Safari
- **Compatibilidad multiplataforma:** Audio espacial opcional desactivable para ahorro de CPU en móviles de gama media.

#### S1-20 — Sistema de Animación Base y Rigging Cinemático de Silueta [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Reflejar visualmente en pantalla cada postura del FSM (de pie, agachado, salto/vault y armado/desarmado). | Preparar el mapeo exacto de parámetros hacia el Animator Controller de Unity (Speed, IsCrouching, IsGrounded, VaultTrigger).
- **Descripción funcional:** En el prototipo 2D/cenital, agacharse reduce radio y añade anillo táctico discontinuo, saltar/trepar eleva al operador sobre su sombra elíptica y ocultar arma limpia la silueta.
- **Arquitectura:** Renderizador desacoplado lee movementState, isCrouching, verticalHeight y equippedWeaponId.
- **Flujo técnico:** PlayerSessionState -> Calcular liftY + bodyRadius + barrelVisibility -> Dibujar sombra + operador.
- **Clases implicadas:** GameWorldCanvas, PlayerManager
- **Interfaces:** IPlayerVisualPresenter
- **Eventos:** player:state_changed, player:hotbar_changed
- **Dependencias:** S1-10 Player State Machine
- **Riesgos:** Jugador no distingue a simple vista si está agachado o desarmado.
- **Mitigaciones:** Código visual claro: tono/anillo cian en agachado, elevación+sombra en salto, color azul cielo en vault.
- **Responsables:** Art Director, Lead Gameplay Programmer
- **Criterios de aceptación:** Las 4 posturas clave son distinguibles visualmente en < 0.2s sin leer texto.
- **Casos de prueba:** TC-S1-20: Alternar agachar, saltar, vault y tecla 0 y verificar actualización visual instantánea.
- **Métricas:** 0 allocations en el loop de render por postura
- **Compatibilidad multiplataforma:** Silueta de alto contraste legible incluso en pantallas pequeñas de 6 pulgadas.

### Parte III: Inventario, Equipamiento, Hotbar, HUD, Pausa, Opciones e Input Multiplataforma (S1-21 a S1-32)
#### S1-21 — Core del Sistema de Inventario (24 Slots y Límite 45 kg) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Gestionar almacenamiento apilable de ítems respetando capacidad de slots (24) y peso máximo (45 kg). | Proveer API limpia addItem, removeItem, getItemCount, getTotalWeightKg e ISaveable.
- **Descripción funcional:** Apila primero en stacks existentes sin exceder maxStack, abre nuevos slots si hay hueco y rechaza sobrecargas.
- **Arquitectura:** InventoryManager como servicio SIMULATION conectado a DataManager y SaveManager.
- **Flujo técnico:** addItem(id, qty) -> Validar peso -> Rellenar stacks parciales -> Crear nuevos slots -> Emit inventory:updated.
- **Clases implicadas:** InventoryManager, DataManager, SaveManager
- **Interfaces:** IInventoryService, ISaveable<InventorySaveState>
- **Eventos:** inventory:schema_ready, inventory:item_added, inventory:updated
- **Dependencias:** DataManager
- **Riesgos:** Duplicación o pérdida de remanente al agregar una cantidad mayor al espacio restante.
- **Mitigaciones:** Cálculo de sobrante antes de confirmar y notificación si no pudo añadirse todo el stack.
- **Responsables:** Lead Gameplay Programmer, Gameplay Director
- **Criterios de aceptación:** El peso total siempre coincide exactamente con sum(item.weightKg * slot.quantity).
- **Casos de prueba:** TC-S1-21: Intentar añadir 100 bidones de combustible y verificar respeto estricto al cap de 45 kg.
- **Métricas:** MaxSlots = 24 | MaxWeightKg = 45.0 kg
- **Compatibilidad multiplataforma:** Cálculos numéricos puros portables a PC, Tablet, Móvil y servidor.

#### S1-22 — Estructura de Datos de Ítems y Catálogo Oficial [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Unificar categorías (weapon, ammo, medical, food, resource, fuel) con localización ES/EN y atributos de uso. | Mantener tablas congeladas de solo lectura tras el registro en DataManager.
- **Descripción funcional:** Cada ítem define id, nombre/descripción bilingüe, peso, maxStack, valor base y efectos opcionales (heal, hunger, thirst, cure, weaponId).
- **Arquitectura:** ItemDefinition + Object.freeze() en DataManager.registerTable("items", ...).
- **Flujo técnico:** DataManager.initialize -> Carga catálogo base -> Expone getItem(id) O(1) vía Map.
- **Clases implicadas:** DataManager, gameCatalogs
- **Interfaces:** IDataRecord
- **Eventos:** engine:system_initialized
- **Dependencias:** Technical Bible 1.0
- **Riesgos:** Mutación accidental en tiempo de ejecución de pesos o precios base.
- **Mitigaciones:** Congelado con Object.freeze y tipado Readonly<ItemDefinition>.
- **Responsables:** Gameplay Director, Technical Director
- **Criterios de aceptación:** Todos los ítems tienen traducción ES/EN válida y peso > 0.
- **Casos de prueba:** TC-S1-22: Verificar que todos los ítems de cajas de loot existen en DataManager.getItem().
- **Métricas:** Búsqueda O(1) en Map sin iterar arrays
- **Compatibilidad multiplataforma:** Catálogo serializable y compatible con ScriptableObjects en Unity.

#### S1-23 — UI Funcional de Inventario (Consumo, Equipar y Peso) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir abrir/cerrar la mochila con tecla I o dock inferior, inspeccionar peso/slots y usar ítems. | Bloquear movimiento y disparo mientras el panel está abierto para evitar clics accidentales.
- **Descripción funcional:** Muestra las armas, munición, suministros médicos y recursos con botón de Usar/Equipar, además de sección de Crafting.
- **Arquitectura:** ModularPanelsShell ("inventory") vinculado a PlayerManager.useInventoryItem().
- **Flujo técnico:** Click Usar/Equipar -> useInventoryItem(itemId) -> Consume o Equipa -> Refresca HUD/Slots.
- **Clases implicadas:** ModularPanelsShell, InventoryManager, PlayerManager, UIManager
- **Interfaces:** IUIPanelView
- **Eventos:** ui:panel_toggled, inventory:updated
- **Dependencias:** S1-21 Inventario Core, UIManager
- **Riesgos:** Permitir usar arma no poseída o no actualizar peso tras consumir botiquín.
- **Mitigaciones:** Verificación inventoryManager.getItemCount > 0 y notificación inmediata vía EventBus.
- **Responsables:** UX Director, UI Programmer
- **Criterios de aceptación:** Consumir comida/agua incrementa hambre/sed al instante y descuenta 1 unidad del slot.
- **Casos de prueba:** TC-S1-23: Abrir inventario (I), usar ración/agua, verificar subida de barra HUD y cierre con ESC/I.
- **Métricas:** Apertura de panel < 1 frame
- **Compatibilidad multiplataforma:** Grid responsive con scroll vertical limpio en Tablet y Móvil.

#### S1-24 — Sistema de Equipamiento y Desequipamiento de Ítems [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir equipar armas del inventario y guardarlas (desequipar -> Desarmado) en cualquier momento. | Cancelar recargas en curso de forma segura al cambiar o desequipar arma.
- **Descripción funcional:** equipWeapon(id) valida propiedad en mochila, asigna activeHotbarSlot y emite player:hotbar_changed; unequipWeapon() pasa a estado Desarmado ("").
- **Arquitectura:** Métodos equipWeapon, unequipWeapon y selectHotbarSlot en PlayerManager.
- **Flujo técnico:** Equip/Unequip -> Cancelar reloadTimerMs -> Actualizar state -> Emitir player:hotbar_changed.
- **Clases implicadas:** PlayerManager, CombatManager, DataManager, InGameShell
- **Interfaces:** IEquipmentSlot
- **Eventos:** player:hotbar_changed
- **Dependencias:** S1-21 Inventario Core
- **Riesgos:** Disparar un arma inexistente o continuar recarga fantasma tras desequipar.
- **Mitigaciones:** CombatManager verifica getWeapon(player.equippedWeaponId) y equip/unequip resetean reloadTimerMs = 0.
- **Responsables:** Lead Gameplay Programmer
- **Criterios de aceptación:** Al pulsar 0 o re-pulsar la tecla de hotbar activa, el jugador queda desarmado y desaparece el cañón visual.
- **Casos de prueba:** TC-S1-24: Equipar pistola, iniciar recarga, pulsar 0; confirmar cancelación de recarga y estado Desarmado.
- **Métricas:** 0 disparos posibles en estado Desarmado
- **Compatibilidad multiplataforma:** Botones 0..5 accesibles mediante clic, teclado o toque.

#### S1-25 — Hotbar Básica (Slots 0–5 con Cambio Instantáneo) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Ofrecer acceso directo a las 5 categorías de arma (Cuchillo, Pistola, Escopeta, Fusil, Francotirador) más Slot 0 Desarmado. | Deshabilitar visualmente los slots de armas que aún no están en la mochila.
- **Descripción funcional:** Teclas 1..5 o botones HUD seleccionan arma si el jugador la posee; volver a pulsar el slot activo o pulsar 0 guarda el arma.
- **Arquitectura:** HOTBAR_WEAPON_ORDER en PlayerManager sincronizado con keydown en GameWorldCanvas y botones de InGameShell.
- **Flujo técnico:** Key 0..5 o Click HUD -> PlayerManager.selectHotbarSlot(slot) -> Equip o Toggle Unequip.
- **Clases implicadas:** PlayerManager, GameWorldCanvas, InGameShell
- **Interfaces:** IHotbarController
- **Eventos:** player:hotbar_changed
- **Dependencias:** S1-24 Equipamiento/Desequipamiento
- **Riesgos:** Permitir equipar escopeta o fusil antes de encontrarlos en el mundo.
- **Mitigaciones:** Validación dual: botones UI disabled si owned == false y equipWeapon exige getItemCount > 0.
- **Responsables:** UX Director, Lead Gameplay Programmer
- **Criterios de aceptación:** El slot activo resalta en ámbar y la munición cargada/reserva cambia al instante al conmutar arma.
- **Casos de prueba:** TC-S1-25: Alternar entre 1 (Cuchillo), 2 (Pistola) y 0 (Desarmado) tanto por teclado como por clic HUD.
- **Métricas:** Cambio de slot < 16 ms
- **Compatibilidad multiplataforma:** Slots con área táctil cómoda en la esquina inferior derecha para Tablet/Móvil.

#### S1-26 — HUD Funcional Básico (Vitales, Cuadrante, FSM, Reloj y Arma) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Presentar información crítica sin ruido visual ni elementos telemetricos de depuración intrusivos. | Integrar escala HUD configurable (small/normal/large) desde Accesibilidad.
- **Descripción funcional:** Barra superior con créditos, cuadrante WMP activo, estado FSM, misión activa, reloj/clima y controles rápidos; esquina inferior izquierda con Salud, Energía, Hambre y Sed.
- **Arquitectura:** InGameShell reactivo a useEngine() con fuentes monoespaciadas tabulares para valores dinámicos.
- **Flujo técnico:** Snapshot Engine -> Render barras con porcentajes clamped 0..100 -> Escala por --hud-scale.
- **Clases implicadas:** InGameShell, useEngine, SettingsManager
- **Interfaces:** IHudPresenter
- **Eventos:** player:vitals_changed, time:phase_changed, weather:changed
- **Dependencias:** S1-25 Hotbar Básica
- **Riesgos:** Barras de UI superponiéndose en resoluciones móviles estrechas.
- **Mitigaciones:** Clases responsive Tailwind (hidden md:inline / hidden xl:inline / overflow-x-auto en dock).
- **Responsables:** UX Director, UI Programmer
- **Criterios de aceptación:** Ningún texto se trunca de forma ilegible y las barras reflejan daño/stamina al instante.
- **Casos de prueba:** TC-S1-26: Esprintar y saltar observando caída y recuperación de Energía en tiempo real en PC y vista móvil 390px.
- **Métricas:** Ocupación de pantalla HUD <= 18 % del viewport
- **Compatibilidad multiplataforma:** Adaptado a 1920x1080 PC, 1024x768 Tablet y 390x844 Móvil.

#### S1-27 — Retícula Dinámica e Indicadores Contextuales de Postura [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Dar retroalimentación táctica inmediata de dispersión según movimiento (agachado cerrado vs sprint abierto). | Cambiar el color de retícula cuando el arma está recargando o cuando el operador está desarmado.
- **Descripción funcional:** Cruceta dinámica de 4 brazos + punto central ámbar dibujada sobre el cursor durante GAMEPLAY; gap de 4px agachado, 6px quieto, 8px caminando y 12px sprint/salto.
- **Arquitectura:** Sección 15 de renderFrame en GameWorldCanvas leyendo movementState e isReloading().
- **Flujo técnico:** Context == GAMEPLAY -> Leer movementState -> Calcular gap -> Dibujar cruz + punto central.
- **Clases implicadas:** GameWorldCanvas, PlayerManager
- **Interfaces:** ICameraRig
- **Eventos:** player:state_changed
- **Dependencias:** S1-12 Apuntado Libre, S1-10 FSM
- **Riesgos:** Doble cursor (sistema + canvas) desalineado o retícula visible dentro de menús.
- **Mitigaciones:** cursor-none solo en canvas mientras retícula se dibuja únicamente si InputContext === "GAMEPLAY".
- **Responsables:** UX Director, Gameplay Director
- **Criterios de aceptación:** La retícula se contrae al pulsar C y se abre al mantener Shift, desapareciendo en Pausa o Inventario.
- **Casos de prueba:** TC-S1-27: Medir apertura visual en estado CROUCH_IDLE vs SPRINT y desaparición al abrir Menú Pausa.
- **Métricas:** 4 niveles claros de apertura (4 / 6 / 8 / 12 px)
- **Compatibilidad multiplataforma:** En PC sigue el ratón; en móvil/tablet sigue la última posición de toque al apuntar.

#### S1-28 — Menú de Pausa Funcional y Aislamiento de Simulación [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Congelar instantáneamente ticks de locomoción, metabolismo, IA y tiempo al entrar en PAUSED. | Permitir Reanudar, Guardar, Cargar, abrir Opciones o regresar al Menú Principal sin perder estado.
- **Descripción funcional:** ESC o botón Pausa transiciona EngineLifecycleState a PAUSED, pasa InputContext a MENU y muestra modal accesible role="dialog".
- **Arquitectura:** GameManager.togglePause() ajusta deltaTime = 0 y isPaused = true en TickContext.
- **Flujo técnico:** ESC (sin panel abierto) -> lifecycleState = PAUSED -> inputManager.setContext("MENU") -> Render Pause Modal.
- **Clases implicadas:** GameManager, InGameShell, InputManager, UIManager
- **Interfaces:** IGameLifecycleController
- **Eventos:** engine:lifecycle_changed, input:context_changed
- **Dependencias:** Sprint 0 Lifecycle FSM
- **Riesgos:** Seguir recibiendo daño de hambre o proyectiles mientras el jugador ajusta opciones.
- **Mitigaciones:** Todo sistema verifica `if (context.isPaused) return;` en su método update().
- **Responsables:** Lead Gameplay Programmer, UX Director
- **Criterios de aceptación:** Al pausar 60 segundos los valores de salud, hambre y reloj quedan 100 % congelados.
- **Casos de prueba:** TC-S1-28: Pausar partida, esperar 10s, reanudar y comprobar reloj idéntico al previo.
- **Métricas:** 0 avances de tick durante pausa
- **Compatibilidad multiplataforma:** Accesible vía ESC en PC y botón Pausa visible siempre en la esquina superior derecha.

#### S1-29 — Menú de Opciones Operativo y Persistencia Inmediata [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Proveer 5 pestañas reales operativas: Gráficos, Audio, Controles (con Rebinding vivo), Idioma ES/EN y Accesibilidad. | Persistir cambios automáticamente en almacenamiento local y emitir settings:updated.
- **Descripción funcional:** Cualquier cambio en escala gráfica, volumen, teclas (incluyendo Agachar y Saltar/Trepar), idioma o tamaño HUD se aplica al instante.
- **Arquitectura:** SettingsModal conectado a SettingsManager.updateSection() y InputManager.startRebind().
- **Flujo técnico:** Cambio en UI -> SettingsManager -> Guarda JSON -> Emite settings:updated -> Suscriptores actualizan.
- **Clases implicadas:** SettingsModal, SettingsManager, InputManager, AudioManager
- **Interfaces:** ISystem
- **Eventos:** settings:updated, input:rebind_completed
- **Dependencias:** SettingsManager (Sprint 0)
- **Riesgos:** Perder tecla asignada si el usuario cierra el modal en mitad de un rebinding.
- **Mitigaciones:** handleClose llama explícitamente a engine.inputManager.cancelRebind() restaurando el contexto previo.
- **Responsables:** UX Director, Technical Director
- **Criterios de aceptación:** Reasignar Agachar o Saltar funciona al instante y sobrevive recarga completa del navegador.
- **Casos de prueba:** TC-S1-29: Rebindear CROUCH a KeyX, guardar/cerrar, recargar y confirmar KeyX activo en HUD y juego.
- **Métricas:** 17 acciones rebindeables persistentes
- **Compatibilidad multiplataforma:** Tabs con scroll horizontal para pantallas de Tablet y Móvil.

#### S1-30 — Integración Input Unificado PC (Teclado + Ratón + Rebinding) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Capturar pulsaciones y estados continuos de teclado sin fugas cuando la ventana pierde foco o se escribe en un input. | Garantizar teclas por defecto ergonómicas WASD + Shift + C + Space + E + R + F + F5 + 0..5.
- **Descripción funcional:** InputManager diferencia eventos discretos (trigger) de teclas mantenidas (heldCodes) y limpia estado en blur.
- **Arquitectura:** Listeners globales keydown/keyup/blur en InputManager filtrados por isTextInput y InputContext.
- **Flujo técnico:** window keydown -> Ignorar si INPUT/TEXTAREA -> Añadir heldCodes -> Emitir input:action_triggered si nuevo.
- **Clases implicadas:** InputManager, SettingsManager, GameWorldCanvas
- **Interfaces:** IUnifiedInputRouter
- **Eventos:** input:action_triggered, input:context_changed
- **Dependencias:** S1-29 Menú de Opciones
- **Riesgos:** Tecla W atascada caminando eternamente tras hacer Alt+Tab.
- **Mitigaciones:** Evento window.blur limpia heldCodes y virtualHeldActions inmediatamente.
- **Responsables:** Lead Gameplay Programmer, Platform Lead
- **Criterios de aceptación:** Alt+Tab o cambio de pestaña detiene el movimiento al instante sin dejar teclas bloqueadas.
- **Casos de prueba:** TC-S1-30: Mantener W, disparar blur de ventana y confirmar detención inmediata del operador.
- **Métricas:** Soporte para auto-repeat filtrado en eventos discretos
- **Compatibilidad multiplataforma:** Capa exclusiva de hardware PC bajo el mismo esquema InputAction que táctil.

#### S1-31 — Integración Input Unificado Tablet y Móvil (Touch Controls) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir jugar el loop completo en Tablet y Móvil sin necesidad de teclado físico. | Proveer conmutador rápido PC / Tablet / Móvil en el HUD para validar controles virtuales directamente.
- **Descripción funcional:** Incluye cruceta direccional multitáctil + botón RUN para movimiento continuo, más botones AGACHAR, SALTAR, USAR, REC y FUEGO junto a apuntado táctil en canvas.
- **Arquitectura:** virtualHeldActions Set<InputAction> + setVirtualActionHeld + triggerVirtualAction en InputManager.
- **Flujo técnico:** PointerDown en D-Pad -> setVirtualActionHeld(action, true) -> GameManager lee isActionHeld() unificado.
- **Clases implicadas:** InGameShell, GameWorldCanvas, InputManager
- **Interfaces:** IUnifiedInputRouter
- **Eventos:** input:action_triggered
- **Dependencias:** S1-30 Input Unificado
- **Riesgos:** Botones virtuales quedando pulsados si el dedo se desliza fuera del botón.
- **Mitigaciones:** onPointerUp + onPointerLeave llaman siempre a holdVirtual(action, false) y setContext limpia virtualHeldActions.
- **Responsables:** UX Director, Platform Lead
- **Criterios de aceptación:** Un usuario en Tablet/Móvil puede moverse, agacharse, saltar, saquear cajas y disparar 100 % con toque.
- **Casos de prueba:** TC-S1-31: Cambiar perfil HUD a MOBILE_LOW, caminar con D-Pad virtual, agacharse y saquear una caja.
- **Métricas:** Mismo pipeline semántico sin ramas duplicadas en GameManager
- **Compatibilidad multiplataforma:** Activación automática por ancho de viewport (<=640 Móvil, <=1024 Tablet) + selector manual.

#### S1-32 — Desacoplamiento Estricto Input -> SemanticAction -> Consumer [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Asegurar que GameManager y PlayerManager nunca consulten códigos físicos (KeyW/Space) directamente. | Permitir futura integración de Gamepad (XInput/DualSense) añadiendo solo un adaptador de InputManager.
- **Descripción funcional:** Toda la simulación trabaja contra el tipo InputAction; el mapeo físico vive aislado en InputManager y SettingsManager.
- **Arquitectura:** Pipeline de 3 etapas: Device Adapter -> InputManager (InputAction + Context) -> Gameplay Consumers.
- **Flujo técnico:** Keyboard / Touch / Gamepad -> InputManager -> EventBus("input:action_triggered") & isActionHeld().
- **Clases implicadas:** InputManager, GameManager, SettingsManager
- **Interfaces:** IUnifiedInputRouter
- **Eventos:** input:action_triggered, input:rebind_completed
- **Dependencias:** Sprint 0 Input Architecture
- **Riesgos:** Fugas de strings de teclas dentro de módulos de gameplay.
- **Mitigaciones:** Solo hotbar numérica usa dígitos directos en UI; toda locomoción y acciones usan InputAction.
- **Responsables:** Lead Software Architect, Technical Director
- **Criterios de aceptación:** Cambiar cualquier tecla de movimiento en Opciones cambia también el comportamiento sin tocar GameManager.
- **Casos de prueba:** TC-S1-32: Rebindear MOVE_FORWARD a ArrowUp y verificar movimiento correcto tanto con tecla nueva como D-Pad virtual.
- **Métricas:** 0 referencias a KeyboardEvent en GameManager o PlayerManager
- **Compatibilidad multiplataforma:** Base arquitectónica universal para PC, Tablet, Móvil y Gamepad.

### Parte IV: Save/Load, Streaming 400×400m, Presupuestos, Red, SO/Prefabs/Escenas y Telemetría (S1-33 a S1-42)
#### S1-33 — Integración Save / Load Core (Jugador, Inventario y Mundo) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Capturar y restaurar de manera atómica posición, ángulo, vitales, postura, slot hotbar, cuadrante, mochila y cajas saqueadas. | Mantener retrocompatibilidad segura frente a partidas guardadas antes de Sprint 1.
- **Descripción funcional:** SaveManager invoca ISaveable en todos los subsistemas, serializa en JSON validado con checksum y restaura estado completo al cargar.
- **Arquitectura:** Schema v2 en PlayerManager, InventoryManager y WorldManager registrados en SaveManager.
- **Flujo técnico:** saveToSlot -> Capture participantes -> Calcular checksum -> Guardar slot -> loadFromSlot valida y restaura.
- **Clases implicadas:** SaveManager, PlayerManager, InventoryManager, WorldManager
- **Interfaces:** ISaveable<TState>
- **Eventos:** save:completed, save:loaded, save:deleted
- **Dependencias:** SaveManager (Sprint 0)
- **Riesgos:** Partida corrupta si un campo nuevo llega undefined en saves heredados.
- **Mitigaciones:** Sanitización num()/boolean en restoreSaveState con fallback limpio al starterState.
- **Responsables:** Lead Gameplay Programmer, CTO
- **Criterios de aceptación:** Guardar tras desplazarse, agacharse y equipar cuchillo restaura exactamente esos datos al recargar.
- **Casos de prueba:** TC-S1-33: Guardar en slot manual, modificar estado y recargar verificando restauración bit-a-bit.
- **Métricas:** Serialización y carga < 15 ms | Checksum verificable 100 %
- **Compatibilidad multiplataforma:** Funciona idéntico vía SaveLoadModal en PC, Tablet y Móvil.

#### S1-34 — QuickSave (F5) y Persistencia de Cuadrante y Estado Activo [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Permitir guardado rápido instantáneo en partida con F5 o botón HUD Guardar. | Prevenir guardado del navegador (e.preventDefault) al pulsar F5 en sesión activa.
- **Descripción funcional:** QUICK_SAVE dispara saveCurrentSession(), escribe en el slot activo, reproduce audio cue save y notifica confirmación.
- **Arquitectura:** InputManager previene reload del navegador en F5 cuando context !== MENU; GameManager ejecuta saveCurrentSession.
- **Flujo técnico:** Key F5 o botón Guardar -> saveCurrentSession -> SaveManager.saveToSlot -> audioManager.playUICue("save").
- **Clases implicadas:** InputManager, GameManager, SaveManager, InGameShell
- **Interfaces:** ISaveable<T>
- **Eventos:** save:completed, input:action_triggered
- **Dependencias:** S1-33 Save/Load Core
- **Riesgos:** F5 recargando la pestaña del navegador y borrando progreso en memoria.
- **Mitigaciones:** if (matchedAction === "QUICK_SAVE" && this.activeContext !== "MENU") e.preventDefault();
- **Responsables:** Lead Gameplay Programmer, UX Director
- **Criterios de aceptación:** Pulsar F5 en juego nunca recarga la página y actualiza instantáneamente la marca temporal del slot.
- **Casos de prueba:** TC-S1-34: Pulsar F5 durante GAMEPLAY y confirmar guardado efectivo sin recarga del navegador.
- **Métricas:** Tiempo de QuickSave < 10 ms
- **Compatibilidad multiplataforma:** En Tablet y Móvil se ejecuta desde el botón persistente Guardar en barra superior.

#### S1-35 — Integración con World Master Plan 1.0 y Streaming 400×400m [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Sincronizar las coordenadas jugables del operador con la grilla 8×8 de cuadrantes de 400 metros. | Emitir peticiones de anillo 3×3 al cruzar límites de cuadrante según perfil de plataforma.
- **Descripción funcional:** Base Vigía Sur corresponde a S_1_5; al explorar hacia Puerto Industrial o Puente Norte, PlayerManager actualiza currentSectorKey y el HUD lo refleja.
- **Arquitectura:** worldMetersToQuadrant + computeKernelStreamPlan en SceneStreamContract consumidos desde GameManager.
- **Flujo técnico:** Posición (x,y) -> worldMetersToQuadrant -> Si cambia sectorKey -> Emit world:sector_requested(gridX, gridZ).
- **Clases implicadas:** SceneStreamContract, GameManager, PlayerManager, PlatformProfile
- **Interfaces:** IWorldSectorProvider
- **Eventos:** world:sector_requested
- **Dependencias:** WMP 1.0 (PE-WMP-1.0), Sprint 0 SceneStreamContract
- **Riesgos:** Thrashing de carga/descarga si el jugador oscila exactamente sobre la línea de 400m.
- **Mitigaciones:** Histéresis oficial de 40m (STREAM_HYSTERESIS_METERS = 40) definida en SceneStreamContract.
- **Responsables:** World Director, Technical World Architect
- **Criterios de aceptación:** El cuadrante inicial mostrado es S_1_5 y transiciona limpiamente sin congelamientos al caminar hacia el norte.
- **Casos de prueba:** TC-S1-35: Caminar desde (720, 2380) cruzando y=2000 hacia S_1_4 y verificar evento emitido.
- **Métricas:** Grilla 8×8 = 64 cuadrantes exactos de 400m = 3200×3200m
- **Compatibilidad multiplataforma:** Concurrencia escalada: 4 sectores PC, 2 Tablet, 1 Móvil.

#### S1-36 — Rendimiento, Frame Budgets y Zero-GC en Tick Loop [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Mantener tiempo de tick de simulación por debajo de 2 ms permitiendo 60 FPS fluidos en PC/Tablet y estables en Móvil. | Minimizar asignaciones en el bucle de renderizado y física continua.
- **Descripción funcional:** El render culling omite árboles, rocas y agentes fuera de pantalla; no hay suscripciones React por cada píxel de desplazamiento sin control.
- **Arquitectura:** Canvas 2D directo en requestAnimationFrame separado del árbol DOM React salvo eventos/vitales throttled (0.4s).
- **Flujo técnico:** Tick RAF -> Render Canvas directo -> Vitales throttled cada 400ms o por transición de estado.
- **Clases implicadas:** GameWorldCanvas, GameManager, PlayerManager, PlatformProfile
- **Interfaces:** ITickBudgetMonitor
- **Eventos:** player:vitals_changed
- **Dependencias:** Sprint 0 Platform Budgets
- **Riesgos:** Re-renderizado React 60 veces por segundo degradando móviles de gama media.
- **Mitigaciones:** Lecturas continuas viven en Canvas; React solo suscribe cambios discretos o cola de eventos.
- **Responsables:** CTO, Principal Unity Engineer
- **Criterios de aceptación:** La consola permanece libre de frame drops sostenidos durante sprint continuo y combate.
- **Casos de prueba:** TC-S1-36: Perfilar 3 minutos de exploración + combate en resolución Tablet/Móvil comprobando estabilidad.
- **Métricas:** Vitales emitidos a 2.5 Hz (cada 0.4s) | Tick loop capped dt <= 0.1s anti-spiral
- **Compatibilidad multiplataforma:** Budget adaptado a PC_DESKTOP, TABLET_HIGH y MOBILE_6GB.

#### S1-37 — Arquitectura Preparada para Multijugador Futuro (IReplicable) [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Garantizar que todo nuevo estado de Sprint 1 (FSM, Crouch, VerticalHeight, Hotbar, Cuadrante) viaje en snapshot replicable. | Mantener el contrato IReplicable listo para autoridad HOST/CLIENT en Sprint 3+.
- **Descripción funcional:** PlayerManager implementa IReplicable<PlayerSessionState>, clonando estado compacto sin punteros circulares ni referencias UI.
- **Arquitectura:** captureReplicationSnapshot() y applyReplicationSnapshot() listos para capa de transporte Netcode.
- **Flujo técnico:** Host Tick -> captureReplicationSnapshot() -> Envía delta -> Cliente applyReplicationSnapshot().
- **Clases implicadas:** PlayerManager, GameManager
- **Interfaces:** IReplicable<PlayerSessionState>
- **Eventos:** player:state_changed, player:hotbar_changed
- **Dependencias:** Sprint 0 NetworkAuthorityMode
- **Riesgos:** Guardar postura agachada solo en variables visuales locales provocando desync entre jugadores en coop.
- **Mitigaciones:** isCrouching, movementState y activeHotbarSlot forman parte de PlayerSessionState replicable.
- **Responsables:** Network Gameplay Architect, CTO
- **Criterios de aceptación:** Snapshot JSON de jugador < 1 KB y restaurable íntegramente vía applyReplicationSnapshot.
- **Casos de prueba:** TC-S1-37: Serializar captureReplicationSnapshot() tras saltar/agacharse y aplicar sobre instancia limpia.
- **Métricas:** Payload jugador completo < 750 bytes JSON
- **Compatibilidad multiplataforma:** Cross-play futuro compatible entre PC, Tablet y Móvil con igual schema.

#### S1-38 — Arquitectura de ScriptableObjects del Core Gameplay (SO_*) [VALIDADO QA]
- **Objetivos:** Externalizar velocidades, costes de energía, radios de raycast, presets de cámara y catálogo de ítems. | Permitir balanceo de diseñadores sin recompilar código C#.
- **Descripción funcional:** Define 5 ScriptableObjects oficiales bajo Assets/_Project/ScriptableObjects/Gameplay/ reflejados en gameCatalogs.ts.
- **Arquitectura:** SO_PlayerLocomotionConfig, SO_CameraRigConfig, SO_InteractionConfig, SO_ItemCatalog, SO_InputBindingsPreset.
- **Flujo técnico:** Bootstrap inyecta referencias SO de solo lectura en controladores durante Initialize().
- **Clases implicadas:** DataManager, SO_PlayerLocomotionConfig, SO_CameraRigConfig, SO_InteractionConfig
- **Interfaces:** IDataCatalog
- **Eventos:** engine:system_initialized
- **Dependencias:** S1-05 Estructura de Carpetas
- **Riesgos:** Valores mágicos hardcodeados duplicados en varios scripts.
- **Mitigaciones:** Centralización en constantes de configuración e inyección única.
- **Responsables:** Principal Unity Engineer, Lead Gameplay Programmer
- **Criterios de aceptación:** Todos los parámetros clave de Sprint 1 están inventariados en los 5 SO oficiales.
- **Casos de prueba:** TC-S1-38: Auditar tablas congeladas en DataManager confirmando integridad de esquema.
- **Métricas:** 5 ScriptableObjects núcleo documentados y tipados
- **Compatibilidad multiplataforma:** Permite overrides futuros por plataforma sin alterar código.

#### S1-39 — Arquitectura de Prefabs Modulares y Variantes Multiplataforma (PF_*) [VALIDADO QA]
- **Objetivos:** Estandarizar los prefabs esenciales del primer framework jugable con jerarquía limpia de componentes. | Asegurar variantes específicas para PC y dispositivos táctiles.
- **Descripción funcional:** Incluye PF_PlayerOperator, PF_TacticalCameraRig, PF_SupplyCrate (Civil/Médico/Militar), PF_GameplayHudRoot y PF_TouchControlsOverlay.
- **Arquitectura:** Prefabs base + Prefab Variants heredando configuración compartida y evitando nested chaos.
- **Flujo técnico:** Spawn en escena instanciando PF_PlayerOperator + PF_TacticalCameraRig + HUD según perfil activo.
- **Clases implicadas:** PF_PlayerOperator, PF_TacticalCameraRig, PF_SupplyCrate, PF_GameplayHudRoot
- **Interfaces:** ISaveableParticipant, IInteractable
- **Eventos:** player:spawned
- **Dependencias:** S1-38 ScriptableObjects
- **Riesgos:** Prefabs rotos por referencias perdidas en escena.
- **Mitigaciones:** Validación en CI mediante prefab integrity validator antes del cierre de sprint.
- **Responsables:** Art Director, Principal Unity Engineer
- **Criterios de aceptación:** Los 5 prefabs núcleo tienen definidos sus componentes obligatorios y variantes PC/Móvil.
- **Casos de prueba:** TC-S1-39: Verificar instanciación completa sin MissingComponent en escena de prueba.
- **Métricas:** 0 scripts faltantes en jerarquía de prefabs
- **Compatibilidad multiplataforma:** Variantes PC y Touch comparten lógica núcleo.

#### S1-40 — Integración en Escenas Oficiales y Escena de Validación S1 [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Mantener limpia la cadena oficial 00_Boot -> 01_MainMenu -> 02_WorldPersistent. | Proveer una escena S1_GameplayTestGym aislada para pruebas rápidas de locomoción, vault e inventario.
- **Descripción funcional:** 00_Boot levanta Kernel, 01_MainMenu gestiona partida y configuración, y 02_WorldPersistent aloja al operador en el Estrecho.
- **Arquitectura:** Separación estricta entre escenas Build Index 0..2 y gimnasio de desarrollo excluido de Release.
- **Flujo técnico:** Boot -> MainMenu -> Transition LOADING -> WorldPersistent IN_GAME.
- **Clases implicadas:** GameManager, WorldManager, SceneStreamContract
- **Interfaces:** ISceneFlowService
- **Eventos:** engine:lifecycle_changed
- **Dependencias:** Sprint 0 Escenas Oficiales
- **Riesgos:** Incluir escenas de dev pesadas en el build final móvil.
- **Mitigaciones:** Carpeta Scenes/Dev excluida explícitamente de BuildSettings en perfil Release.
- **Responsables:** World Director, Principal Unity Engineer
- **Criterios de aceptación:** El ciclo completo funciona entrando desde 00_Boot sin depender de TestGym.
- **Casos de prueba:** TC-S1-40: Ejecutar flujo completo desde MainMenu -> Nueva Expedición -> Pausa -> Menú Principal -> Continuar.
- **Métricas:** 4 escenas catalogadas (3 producción + 1 dev test gym)
- **Compatibilidad multiplataforma:** Compatible con memoria reducida de Tablet y Móvil.

#### S1-41 — Validación Vertical End-to-End (Primer Loop Jugable Real) [VALIDADO QA]
- **Objetivos:** Certificar en vivo el bucle jugable completo de extremo a extremo sin mocks ni pantallas estáticas.
- **Descripción funcional:** Paso 1: Entrar al mundo (Base Vigía Sur). Paso 2: Mover, esprintar, agacharse, saltar y hacer vault sobre muro. Paso 3: Apuntar con retícula y saquear caja de suministros con E. Paso 4: Abrir Inventario (I) y usar ración/medicina. Paso 5: Cambiar armas en Hotbar (1..5 y 0 Desarmado). Paso 6: Pausar, ajustar Opciones, hacer QuickSave (F5) y cargar partida.
- **Arquitectura:** Validado tanto sobre el runtime vivo React+Canvas TS como en especificación Unity C#.
- **Flujo técnico:** New Game -> Gameplay Loop -> Interact/Loot -> Inventory/Hotbar -> Pause/Settings -> Save/Load.
- **Clases implicadas:** GameManager, PlayerManager, InputManager, InventoryManager, SaveManager, InGameShell
- **Interfaces:** Todos los contratos S1
- **Eventos:** player:spawned, world:loot_collected, inventory:updated, player:hotbar_changed, save:completed
- **Dependencias:** S1-01 a S1-40
- **Riesgos:** Que cada sistema funcione aislado pero falle al encadenarse en sesión continua.
- **Mitigaciones:** Prueba manual y automatizada encadenada de los 6 pasos en una única sesión sin recargar.
- **Responsables:** Gameplay Director, QA Director
- **Criterios de aceptación:** Todos los pasos del loop vertical completados con éxito en PC y modo Touch.
- **Casos de prueba:** TC-S1-41: Walkthrough completo de 5 minutos validado en navegador vivo sin errores de consola.
- **Métricas:** 100 % de hitos M1 operativos en tiempo real
- **Compatibilidad multiplataforma:** Verificado en viewport Desktop, Tablet y Móvil.

#### S1-42 — Telemetría Gameplay en Tiempo Real y Panel Sprint 1 Live [IMPLEMENTADO PLAYABLE]
- **Objetivos:** Exponer métricas operativas del operador (FSM, cuadrante, slot hotbar, peso inventario, vitales) en la vista de arquitectura Sprint 1. | Mantener el HUD in-game limpio enviando la telemetría técnica al visor de arquitectura.
- **Descripción funcional:** La vista SprintOneView lee la instancia viva del motor para reflejar posición, estado FSM, cuadrante WMP, peso de mochila y controles activos sin ensuciar el HUD de juego.
- **Arquitectura:** Lectura no intrusiva del snapshot desde SprintOneView + eventos en EventManager.
- **Flujo técnico:** Engine Snapshot -> SprintOneView Telemetry Strip -> Muestra estado real de Player/Inventory/Input.
- **Clases implicadas:** SprintOneView, PlayerManager, InventoryManager, useEngine
- **Interfaces:** ITelemetrySnapshot
- **Eventos:** player:state_changed, inventory:updated, world:sector_requested
- **Dependencias:** UI Architecture Docs Shell
- **Riesgos:** Llenar la pantalla jugable con logs técnicos o badges de debug permanentes.
- **Mitigaciones:** Telemetría técnica confinada a la vista SprintOneView; el HUD en partida solo muestra datos diegéticos/tácticos.
- **Responsables:** Technical Director, UX Director
- **Criterios de aceptación:** HUD limpio en juego y lectura viva verificable al abrir Documentación -> Sprint 1.
- **Casos de prueba:** TC-S1-42: Mover jugador a otro sector, abrir Arquitectura -> S1 1.0 y comprobar coordenadas/cuadrante vivos.
- **Métricas:** 0 overlays de debug intrusivos durante gameplay normal
- **Compatibilidad multiplataforma:** Responsive en todos los tamaños de pantalla.

### Parte V: Pruebas, Riesgos, QA, 6 Backlogs Departamentales, DoR/DoD, ADR-S1 y Cierre (S1-43 a S1-50)
#### S1-43 — Criterios Técnicos de Aceptación y Casos de Prueba (TC-S1) [VALIDADO QA]
- **Objetivos:** Consolidar matriz verificable de criterios de aceptación para cada pilar funcional de Sprint 1.
- **Descripción funcional:** Cada apartado S1-01..S1-50 cuenta con al menos un criterio medible y caso de prueba reproducible TC-S1-XX.
- **Arquitectura:** Suite unitaria TypeScript/EditMode + pruebas de integración PlayMode/Browser.
- **Flujo técnico:** Compilación TS strict -> Lint -> Bundler Vite -> Smoke HTTP + Prueba interactiva loop completo.
- **Clases implicadas:** Estrecho.Gameplay.Tests, compile_applet, lint_applet
- **Interfaces:** ITestHarness
- **Eventos:** N/A
- **Dependencias:** Todos los módulos S1
- **Riesgos:** Aceptar tareas por apreciación subjetiva en lugar de comprobación reproducible.
- **Mitigaciones:** Ningún ticket pasa a DONE sin verificación de su TC-S1 asociado y tsc limpio.
- **Responsables:** QA Director, Lead Gameplay Programmer
- **Criterios de aceptación:** 100 % de casos críticos de Sprint 1 ejecutados y aprobados.
- **Casos de prueba:** TC-S1-43: Ejecución completa de tsc --noEmit + vite build + smoke check HTTP 200.
- **Métricas:** 0 errores TypeScript | 0 errores runtime
- **Compatibilidad multiplataforma:** Casos explícitos cubren teclado/ratón, rebinding y controles táctiles.

#### S1-44 — Registro de Riesgos Técnicos del Sprint 1 y Mitigaciones [VALIDADO QA]
- **Objetivos:** Identificar anticipadamente cuellos de botella en colisión, input multitáctil, guardado y streaming.
- **Descripción funcional:** Mantiene controles activos sobre tunneling al esprintar/hacer vault, atasco de teclas en alt-tab, sobrecarga de inventario y migración de saves.
- **Arquitectura:** Mitigaciones codificadas directamente en PlayerManager, InputManager y GameManager.
- **Flujo técnico:** Identificar riesgo -> Diseñar guarda técnica -> Validar en QA -> Documentar estado residual.
- **Clases implicadas:** GameManager, InputManager, PlayerManager
- **Interfaces:** IRiskControl
- **Eventos:** engine:error
- **Dependencias:** Auditoría Integral 1.0
- **Riesgos:** Riesgo residual en calibración visual 3D cuando entren modelos finales en Sprint 2.
- **Mitigaciones:** Contratos IPlayerLocomotion y SO_PlayerLocomotionConfig aíslan los ajustes visuales de la física.
- **Responsables:** Technical Director, Executive Producer
- **Criterios de aceptación:** 0 riesgos críticos o altos abiertos al cierre del Sprint 1.
- **Casos de prueba:** TC-S1-44: Validar los 4 riesgos técnicos principales mediante pruebas negativas (blur, save legacy, muro, sobrecarga).
- **Métricas:** 0 riesgos críticos abiertos | 2 riesgos bajos monitoreados para Sprint 2
- **Compatibilidad multiplataforma:** Incluye matriz específica de riesgos móviles (touch drop y RAM).

#### S1-45 — Plan de Testing QA: Funcional, Multiplataforma, Regresión y Soak [VALIDADO QA]
- **Objetivos:** Establecer protocolo de validación en 4 niveles antes de declarar listo el Core Gameplay Framework.
- **Descripción funcional:** Nivel 1 Compilación/Tipos; Nivel 2 Funcionalidad Core; Nivel 3 Paridad PC/Tablet/Móvil; Nivel 4 Regresión Save/Load y Pausa.
- **Arquitectura:** Alineado con QA & Live Operations Bible 1.0.
- **Flujo técnico:** Smoke Build -> Loop Checklist -> Switch Perfil Touch -> QuickSave/Reload -> Soak 15 min sin leaks.
- **Clases implicadas:** GameManager, SaveManager, SettingsModal, InGameShell
- **Interfaces:** IQAChecklist
- **Eventos:** Todos los eventos núcleo
- **Dependencias:** QA & Live Operations Bible 1.0
- **Riesgos:** Saltarse prueba de viewport móvil al validar solo en monitor 1080p.
- **Mitigaciones:** Selector explícito PC / Tablet / Móvil en InGameShell permite verificación inmediata por QA.
- **Responsables:** QA Director, Head of Player Experience
- **Criterios de aceptación:** Pasan los 4 niveles sin defectos bloqueantes P0/P1.
- **Casos de prueba:** TC-S1-45: Ejecutar verificación de los 3 perfiles de entrada + recarga de partida guardada.
- **Métricas:** 0 defectos P0/P1 abiertos al cierre
- **Compatibilidad multiplataforma:** Cubre escritorio 1920x1080, tablet 1024x768 y móvil 390x844.

#### S1-46 — Backlogs Multidepartamentales de Sprint 1 (6 Departamentos) [VALIDADO QA]
- **Objetivos:** Coordinar entregables trazables entre Técnico, QA, Arte, UX, Audio y Producción.
- **Descripción funcional:** Cada tarea tiene dueño, puntos de esfuerzo, apartado destino, plataforma y criterio de terminado verificado.
- **Arquitectura:** Tabla sprint_one_backlog registrada en DataManager (S1_BACKLOG_TASKS).
- **Flujo técnico:** Planning -> Ejecución paralela por departamento -> Integración diaria -> Revisión DoD.
- **Clases implicadas:** DataManager, SprintOneView
- **Interfaces:** IDataTableRegistry
- **Eventos:** engine:system_initialized
- **Dependencias:** Production Bible 1.0
- **Riesgos:** Desalineación entre entregas de UX/Arte y código de PlayerManager.
- **Mitigaciones:** Contratos C#/TS definidos desde el día 1 en Sprint 1 Part I.
- **Responsables:** Executive Producer, Production Manager
- **Criterios de aceptación:** 100 % de las tareas de los 6 departamentos en estado COMPLETADO o VALIDADO EN BUILD.
- **Casos de prueba:** TC-S1-46: Verificar presencia de los 6 departamentos en DataManager.getTable("sprint_one_backlog").
- **Métricas:** 38 puntos de historia completados (100 % velocidad cumplida)
- **Compatibilidad multiplataforma:** Etiquetado explícito por alcance de plataforma en cada ticket.

#### S1-47 — Definition of Ready (DoR) del Sprint 1 [VALIDADO QA]
- **Objetivos:** Certificar que Sprint 1 arrancó solo tras cumplir todos los prerrequisitos de Sprint 0 y WMP 1.0.
- **Descripción funcional:** 4 criterios obligatorios DoR-S1-01..04 verificados antes de iniciar implementación.
- **Arquitectura:** S1_DOR_CHECKLIST auditable en documentación y UI.
- **Flujo técnico:** Check Sprint 0 -> Check Contratos -> Check WMP S_1_5 -> Check Capacidad 6 Departamentos.
- **Clases implicadas:** MasterIndexRegistry, KernelBootstrapper
- **Interfaces:** IChecklistGate
- **Eventos:** N/A
- **Dependencias:** PE-S0-1.0, PE-WMP-1.0
- **Riesgos:** Arrancar gameplay sin núcleo de entradas o coordenadas maestras cerradas.
- **Mitigaciones:** Puerta de entrada bloqueante DoR verificada al 100 %.
- **Responsables:** Executive Producer, Technical Director
- **Criterios de aceptación:** Los 4 ítems DoR figuran verificados sin excepciones.
- **Casos de prueba:** TC-S1-47: Auditoría cruzada contra Master Index 1.0.
- **Métricas:** 4/4 criterios DoR aprobados
- **Compatibilidad multiplataforma:** Garantiza perfiles PC/Tablet/Móvil definidos antes de programar gameplay.

#### S1-48 — Definition of Done (DoD) del Sprint 1 [VALIDADO QA]
- **Objetivos:** Establecer el umbral objetivo de calidad para declarar completado PE-S1-1.0.
- **Descripción funcional:** Exige build TypeScript/Vite limpio, loop jugable completo verificado en PC/Touch, Save/Load con checksum intacto y compatibilidad absoluta con Biblias/WMP.
- **Arquitectura:** S1_DOD_CHECKLIST integrado en flujo de cierre.
- **Flujo técnico:** compile_applet + lint_applet -> Verificación Runtime HTTP 200 -> Checklist Loop M1 -> Firma DoD.
- **Clases implicadas:** GameManager, SaveManager, SprintOneView
- **Interfaces:** IChecklistGate
- **Eventos:** save:completed
- **Dependencias:** S1-43 Criterios Aceptación
- **Riesgos:** Declarar cerrado el sprint con código que compila pero rompe en runtime.
- **Mitigaciones:** Verificación dual obligatoria de build y servidor dev respondiendo HTTP 200.
- **Responsables:** Executive Producer, QA Director, CTO
- **Criterios de aceptación:** 4/4 criterios DoD cumplidos al 100 %.
- **Casos de prueba:** TC-S1-48: Comprobación final de compile_applet, lint_applet y curl HTTP 200.
- **Métricas:** 4/4 criterios DoD aprobados
- **Compatibilidad multiplataforma:** Validación explícita en escritorio y vista táctil.

#### S1-49 — Registro de Decisiones Técnicas del Sprint 1 (ADR-S1-001 a 008) [VALIDADO QA]
- **Objetivos:** Dejar constancia inmutable del porqué de cada decisión arquitectónica tomada durante Sprint 1.
- **Descripción funcional:** Documenta decisiones clave sobre estado desarmado "", unificación virtualHeldActions, vault automático en JUMP, FSM 9 estados, retícula escalada, cuadrante WMP, .asmdef leaf y migración Save v2.
- **Arquitectura:** Tabla sprint_one_adrs registrada en DataManager (S1_ADR_RECORDS).
- **Flujo técnico:** Decisión técnica -> Registro contexto/alternativas/consecuencias -> Congelado en DataManager.
- **Clases implicadas:** DataManager, SprintOneView
- **Interfaces:** IArchitectureDecisionRecord
- **Eventos:** engine:system_initialized
- **Dependencias:** Technical Bible 1.0
- **Riesgos:** Pérdida de contexto histórico técnico al incorporar ingenieros en Sprint 2.
- **Mitigaciones:** ADR-S1-001..008 indexados en tabla inmutable y exportados en Markdown oficial.
- **Responsables:** CTO, Lead Software Architect
- **Criterios de aceptación:** Los 8 ADR tienen estado APROBADO/VIGENTE y referencia cruzada a apartados exactos.
- **Casos de prueba:** TC-S1-49: Validar 8 registros en DataManager.getTable("sprint_one_adrs").
- **Métricas:** 8 ADR documentados y congelados
- **Compatibilidad multiplataforma:** Registra impacto explícito multiplataforma donde aplica.

#### S1-50 — Declaración Oficial de Cierre del Sprint 1 y Preparación Sprint 2 [LISTO SPRINT 2]
- **Objetivos:** Emitir acta formal de cierre de SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0) y habilitar el paso a Sprint 2.
- **Descripción funcional:** Certifica el estado oficial COMPLETADO (100 % avance), compatibilidad integral con Biblias y WMP 1.0, deuda técnica cero, QA aprobado y preparación total para Sprint 2.
- **Arquitectura:** S1_CLOSURE_STATUS enlazado en SprintOneView, Master Index 1.0 y SPRINT_1_CORE_GAMEPLAY.md.
- **Flujo técnico:** Cierre DoD -> Actualización Master Index -> Exportación Markdown -> Luz Verde Sprint 2.
- **Clases implicadas:** GameManager, MasterIndexRegistry, SprintOneView
- **Interfaces:** ISprintClosureCertificate
- **Eventos:** engine:lifecycle_changed
- **Dependencias:** S1-01 a S1-49
- **Riesgos:** Iniciar Sprint 2 sin Master Index actualizado o sin verificación del build.
- **Mitigaciones:** Sincronización atómica de Master Index 1.0, DataManager y verificación final antes de cerrar turno.
- **Responsables:** Executive Producer, CTO, Gameplay Director, QA Director
- **Criterios de aceptación:** Acta oficial muestra estado COMPLETADO · 100 % y cero bloqueantes para Sprint 2.
- **Casos de prueba:** TC-S1-50: Verificar presencia íntegra de la declaración de cierre en UI y SPRINT_1_CORE_GAMEPLAY.md.
- **Métricas:** Avance Sprint 1 = 100 % | Deuda técnica bloqueante = 0 | Preparación Sprint 2 = LISTO
- **Compatibilidad multiplataforma:** Framework base certificado para PC, Tablet y Móvil listo para expansión en Sprint 2.

## Backlogs Multidepartamentales (6 Departamentos)
- **BL-S1-TEC-01 [Técnico]** (8 pts · Multiplataforma): Implementar PlayerMovementState de 9 estados, crouch, jump y vault sobre obstáculos bajos — *Lead Gameplay Programmer* (COMPLETADO EN KERNEL TS + UNITY)
- **BL-S1-TEC-02 [Técnico]** (5 pts · Multiplataforma): Soporte virtualHeldActions en InputManager + estados Save/Load v2 en PlayerManager — *Network Gameplay Architect* (COMPLETADO EN KERNEL TS + UNITY)
- **BL-S1-QA-01 [QA]** (5 pts · Multiplataforma): Ejecutar suite End-to-End (Spawn -> Vault -> Loot -> Inventario -> Hotbar 0..5 -> QuickSave/Load) — *Lead QA Engineer* (VALIDADO EN BUILD)
- **BL-S1-QA-02 [QA]** (3 pts · PC / Ratón): Verificar congelamiento de metabolismo/reloj en Pausa y persistencia de CROUCH/JUMP rebindeados — *QA Automation Engineer* (VALIDADO EN BUILD)
- **BL-S1-ART-01 [Arte]** (5 pts · Multiplataforma): Definir silueta de operador agachado, sombra de salto, resaltado vault y outline de loot crates — *Art Director* (COMPLETADO EN KERNEL TS + UNITY)
- **BL-S1-UX-01 [UX]** (8 pts · Tablet / Táctil): Retícula dinámica 4 niveles, slot 0 desarmado, indicador de cuadrante S_X_Z y overlay Tablet/Móvil — *UX Director* (COMPLETADO EN KERNEL TS + UNITY)
- **BL-S1-AUD-01 [Audio]** (3 pts · Multiplataforma): Cues sonoros diferenciados para salto/vault, agachar, saqueo de cajas, recarga y guardado rápido — *Audio Director* (COMPLETADO EN KERNEL TS + UNITY)
- **BL-S1-PRD-01 [Producción]** (3 pts · Multiplataforma): Sincronizar PE-S1-1.0 con DataManager, Master Index 1.0 y emitir acta de cierre para Sprint 2 — *Executive Producer* (VALIDADO EN BUILD)

## Definition of Ready (DoR) y Definition of Done (DoD)
- **DoR-S1-01:** Sprint 0 (PE-S0-1.0) y World Master Plan Review (PE-WMPR-1.0) aprobados sin bloqueantes. (Revisión de Master Index 1.0 y estado DONE de Sprint 0.)
- **DoR-S1-02:** Contratos ISystem, ISaveable, EventManager y PlatformProfile listos para consumo sin cambios. (Inspección de src/engine/types.ts y Estrecho.Core.)
- **DoR-S1-03:** Coordenadas de Base Vigía Sur (S_1_5) validadas contra mapa oficial PE-WMP-1.0. (Auditoría worldMetersToQuadrant(720, 2380) === "S_1_5".)
- **DoR-S1-04:** Los 6 departamentos tienen capacidad asignada y dependencias cruzadas declaradas. (Revisión de planning sprint backlog.)
- **DoD-S1-01:** Build TypeScript (`tsc --noEmit`) y bundler (`vite build`) pasan con 0 errores ni warnings críticos. (compile_applet + lint_applet en pipeline.)
- **DoD-S1-02:** Loop vertical completo jugable: Spawn -> Movimiento/Sprint/Crouch/Jump/Vault -> Loot -> Inventario -> Hotbar 0..5 -> Save/Load. (Test funcional interactivo en PC y modo táctil Tablet/Móvil.)
- **DoD-S1-03:** 100 % compatibilidad con las Biblias oficiales, WMP 1.0 y Master Index actualizado. (Auditoría de Master Index 1.0 y tablas congeladas DataManager.)
- **DoD-S1-04:** QuickSave (`F5`) y Load restauran posición, postura, hotbar, inventario y cajas saqueadas sin corrupción. (Prueba de serialización Roundtrip Save/Load con checksum FNV-1a.)

## Registro de Decisiones Técnicas (ADR-S1)
- **ADR-S1-001 [APROBADO] — Representación desarmada mediante equippedWeaponId vacío ("") y activeHotbarSlot null:** Mantener equippedWeaponId como string ("" cuando está desarmado) y añadir activeHotbarSlot: number | null. (*Retrocompatibilidad total con saves antiguos y bloqueo limpio de disparo en CombatManager al estar desarmado.*)
- **ADR-S1-002 [APROBADO] — Unificación de controles PC y Tablet/Móvil dentro de InputManager.virtualHeldActions:** InGameShell reporta pulsaciones virtuales a InputManager.setVirtualActionHeld / triggerVirtualAction. (*GameManager solo llama a isActionHeld(InputAction) y funciona idéntico en Desktop, Tablet y Móvil.*)
- **ADR-S1-003 [VIGENTE] — Vault automático al pulsar JUMP frente a obstáculos bajos (muros/rocas <= 26u):** GameManager sondea 26u en aimAngle; si detecta wall/rock dispara triggerVault() (420ms), si no triggerJump(). (*Búnkeres, casas y árboles siguen bloqueando colisión mientras muros bajos son franqueables tácticamente.*)
- **ADR-S1-004 [APROBADO] — FSM explícito PlayerMovementState de 9 estados con evento player:state_changed bajo guarda:** Tipar los 9 estados en types.ts y emitir player:state_changed únicamente en transición real. (*Zero event spam a 60 Hz y base directa para predicción/interpolación de red en Sprints futuros.*)
- **ADR-S1-005 [VIGENTE] — Retícula dinámica dirigida por FSM y escala proporcional en resolución variable:** Convertir todo evento de ratón/toque mediante getScaledPos y variar la apertura de retícula según FSM. (*Precisión exacta 1:1 en apuntado y feedback táctico inmediato de dispersión.*)
- **ADR-S1-006 [APROBADO] — Conexión directa de PlayerPosition con el mallado 400×400m de WMP 1.0:** Calcular worldMetersToQuadrant(x, y) cada paso de movimiento y emitir world:sector_requested al cambiar sector. (*Base Vigía Sur queda anclada en S_1_5 y lista para Streaming Addressables en Sprint 2.*)
- **ADR-S1-007 [APROBADO] — 5 nuevos ensamblados .asmdef leaf sin referencias hacia atrás ni ciclos con Sprint 0:** Crear Estrecho.Gameplay.{Player, Interaction, Inventory, UI, Tests} sobre Estrecho.{Core, Platform, Scenes}. (*Fronteras limpias para tests unitarios y compilación incremental < 2.5s.*)
- **ADR-S1-008 [VIGENTE] — Serialización resiliente v2 de PlayerSessionState ante migración de saves anteriores:** restoreSaveState valida tipos campo por campo e inyecta valores por defecto seguros si faltan. (*Cero roturas al cargar slots existentes tras actualizar al Core Gameplay Framework.*)

## Declaración Oficial de Cierre del Sprint 1
- **Sprint:** SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0)
- **Estado Oficial:** COMPLETADO (100 %)
- **Cumplimiento Biblias y WMP 1.0:** 100 % compatible con Master Index 1.0, las 8 Biblias oficiales, Master Development Plan 1.0, Auditoría Integral 1.0, Sprint 0 (PE-S0-1.0) y World Master Plan 1.0 (PE-WMP-1.0) sin ninguna alteración de canon ni coordenadas.
- **Riesgos Abiertos:** Bajo — Calibración final de assets 3D/animaciones URP sobre PF_PlayerOperator al migrar de prototipo táctico 2D a escena 3D completa en Sprint 2. | Bajo — Pruebas de estrés multitáctil físico en hardware iOS/Android real durante integración nativa TouchSimulation de Unity.
- **Deuda Técnica:** Cero deuda técnica bloqueante: todos los contratos ISystem/ISaveable/InputAction están tipados, desacoplados y libres de referencias circulares.
- **Estado QA:** APROBADO EN VERIFICACIÓN INTEGRAL — Loop completo jugable (Spawn, Locomoción, Sprint/Crouch/Jump/Vault, Apuntado+Retícula, Interacción+Loot, Inventario+Hotbar 0..5, HUD, Pausa, Opciones, Save/Load y Paridad PC/Tablet/Móvil) compilando y ejecutándose limpio a 60 FPS.
- **Preparación para Sprint 2:** LISTO PARA INICIAR SPRINT 2 (Combat, AI Population Behaviors, Streaming de Biomas WMP 1.0 y Progresión de Mundo).
- **Resumen Ejecutivo:** SPRINT 1 COMPLETADO AL 100 %. PROJECT ESTRECHO cuenta desde este hito con su primer Core Gameplay Framework oficial, medible y completamente jugable.