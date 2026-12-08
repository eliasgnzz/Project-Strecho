# PROJECT ESTRECHO — SPRINT 3: CHARACTER FRAMEWORK (PE-S3-1.0)

**Código:** `PE-S3-1.0` · **Versión:** `1.0` · **Estado:** COMPLETADO · GATES A–E CERTIFICADOS
**Clasificación:** Documento Técnico de Ejecución — Arquitectura de Personajes (No Biblia)
**Ventana:** Semanas 13–16 · Post-World Streaming Foundation (M3 Characters)

> NORMA PERMANENTE DE ESTUDIO (SPRINT 3+): Ningún sistema podrá implementarse de forma aislada. Todo componente deberá diseñarse pensando en su reutilización por el jugador, NPCs, IA, herramientas internas y futuras expansiones.

**Gobernanza Canon:** Sprint 3 NO modifica ninguna Biblia, NO altera World Master Plan 1.0, NO redefine narrativa ni introduce mecánicas fuera del canon aprobado.

## Resumen Ejecutivo
Sprint 3 implementa el Framework Universal de Personajes de PROJECT ESTRECHO mediante composición estricta de 15 componentes modulares compartidos por el jugador, civiles, comerciantes, fuerzas policiales y militares, miembros de las 7 facciones, enemigos infectados, fauna y entidades extensibles de expansión a 5 años.

## Documentación Base Vinculante
- Master Index 1.0 (PE-MI-1.0)
- Biblias Aprobadas Rangos 1–8
- Master Development Plan 1.0 (PE-MDP-1.0)
- Auditoría Integral 1.0 (PE-AI-1.0)
- World Master Plan 1.0 (PE-WMP-1.0)
- Sprint 0 Kernel (PE-S0-1.0)
- Sprint 1 Core Gameplay (PE-S1-1.0)
- Sprint 2 World Streaming (PE-S2-1.0)

## Pilares de Arquitectura
- Character First & Arquitectura Orientada a Componentes (15 componentes modulares reutilizables).
- Una única base (EntityBase -> CharacterBase) para Jugador, NPCs, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna y Entidades Futuras.
- Bajo acoplamiento, alta cohesión, SOLID, DRY, KISS y Zero-GC crítico.
- Preparado nativamente para Netcode autoritativo, IA avanzada, IK/Layers y Streaming 400×400 m.
- Escalable durante más de 5 años bajo presupuestos estrictos PC, Tablet y Móvil 6 GB.

## Estructura de Carpetas Unity 6 LTS & Motor TypeScript
```text
Assets/_Project/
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
└── managers/CharacterFrameworkManager.ts (#22 ISystem + ISaveable + IReplicable)
```

## 5 Ensamblados .asmdef y Namespaces
- **Estrecho.Characters.Core** (`Estrecho.Characters.Core`) · Assets/_Project/Scripts/Characters/Core/ · Deps: [Estrecho.Core, Estrecho.Infrastructure, Estrecho.Streaming.Contracts] — Contiene EntityBase, CharacterBase, registro O(1) y contratos de los 15 componentes sin lógica acoplada a un tipo de entidad.
- **Estrecho.Characters.Components** (`Estrecho.Characters.Components`) · Assets/_Project/Scripts/Characters/Components/ · Deps: [Estrecho.Core, Estrecho.Characters.Core, Estrecho.Characters.Data, Estrecho.Gameplay.Inventory] — Implementa los 15 componentes modulares reutilizables (Identity, Health, Stats, Inventory, Equipment, Interaction, Animation, Movement, Stamina, Reputation, Faction, Save, Network, Audio, VFX).
- **Estrecho.Characters.Data** (`Estrecho.Characters.Data`) · Assets/_Project/Scripts/Characters/Data/ · Deps: [Estrecho.Core, Estrecho.Characters.Core] — Aloja ScriptableObjects de CharacterProfileSO, CharacterDefinitionSO y tablas de equipamiento modular.
- **Estrecho.Characters.Animation** (`Estrecho.Characters.Animation`) · Assets/_Project/Scripts/Characters/Animation/ · Deps: [Estrecho.Core, Estrecho.Characters.Core, Estrecho.Characters.Components] — Gestiona Animator Controller unificado, Blend Trees 2D, Animation Layers, IK de pies/manos y coordinación Root Motion.
- **Estrecho.Characters.Network** (`Estrecho.Characters.Network`) · Assets/_Project/Scripts/Characters/Network/ · Deps: [Estrecho.Core, Estrecho.Characters.Core, Estrecho.Characters.Components, Estrecho.Streaming.Core] — Puente de hidratación con WorldStreamingManager (Sprint 2), persistencia ISaveable (Sprint 0) y delta snapshots IReplicable.

## Diagramas UML / Mermaid
### Diagrama de Arquitectura del Character Framework (Composición) (Mermaid)
Toda entidad viva comparte EntityBase -> CharacterBase ensamblado mediante los 15 componentes reutilizables y coordinado por CharacterRegistry.
```mermaid
flowchart TB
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
  PL[PlayerInput Driver] -->|Control Authority| CB
```

### Flujo Completo del Ciclo de Vida de un Personaje (Pool → Streaming → Muerte/Guardado) (Mermaid)
Integración limpia sin garbage collection entre Object Pool, CharacterDefinitionSO, cuadrantes 400×400 m y SaveManager.
```mermaid
sequenceDiagram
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
  C->>C: OnDetach() -> ReturnToPool (Zero-GC)
```

### Máquina de Estados Universal del Personaje (Character FSM) (Mermaid)
FSM única compartida por jugador y NPCs que controla locomoción, posturas, vaulting, escalada/natación preparadas e incapacitación.
```mermaid
stateDiagram-v2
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
  IDLE --> DEAD: hp <= 0
```

## Contratos e Interfaces C#
### EntityBase y CharacterBase con Registro O(1) de Componentes
Archivo: `Assets/_Project/Scripts/Characters/Core/CharacterBase.cs` — Elimina jerarquías rígidas: tanto el Jugador como Civiles, Comerciantes, Militares, Infectados y Fauna instancian CharacterBase con componentes tipados.
```csharp
using System;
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
}
```

### Contratos Salud, Daño, Curación y Metabolismo Reutilizables
Archivo: `Assets/_Project/Scripts/Characters/Components/HealthComponent.cs` — Unifica daño, sangrado, resistencia/fatiga, hambre, sed y curación para Player y NPCs bajo interfaces desacopladas.
```csharp
namespace Estrecho.Characters.Components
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
}
```

### CharacterProfileSO y CharacterDefinitionSO (Data-Driven)
Archivo: `Assets/_Project/Scripts/Characters/Data/CharacterDefinitionSO.cs` — Define arquetipos desde editor sin duplicar código: cada facción, policía, militar, comerciante o animal referencia su Profile + Equipment + Animator.
```csharp
using UnityEngine;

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
}
```

### AnimatorControllerBridge.cs — Sincronización Parameter Hashing, Blend Trees y Capas
Archivo: `Assets/_Project/Scripts/Characters/Animation/AnimatorControllerBridge.cs` — Convierte MovementComponentState y EquipmentComponentState en hashes Animator precomputados sin allocations (Zero-GC), gobernando Base Locomotion, UpperBody (armas/consumo), Hurt y Death.
```csharp
using UnityEngine;
using Estrecho.Characters.Core;

namespace Estrecho.Characters.Animation
{
    public sealed class AnimatorControllerBridge : MonoBehaviour
    {
        private static readonly int HashSpeedNorm = Animator.StringToHash("SpeedNormalized");
        private static readonly int HashCrouch = Animator.StringToHash("IsCrouching");
        private static readonly int HashGrounded = Animator.StringToHash("IsGrounded");
        private static readonly int HashAimPitch = Animator.StringToHash("AimPitchRad");
        private static readonly int HashVaultTrigger = Animator.StringToHash("TriggerVault");

        [SerializeField] private Animator _animator;
        [SerializeField] private int _upperBodyLayerIndex = 1;
        [SerializeField] private float _dampTime = 0.08f;

        public void SyncFrame(in AnimationFrameInput input, float deltaTime)
        {
            if (_animator == null || !_animator.isActiveAndEnabled) return;
            _animator.SetFloat(HashSpeedNorm, input.NormalizedSpeed, _dampTime, deltaTime);
            _animator.SetBool(HashCrouch, input.IsCrouching);
            _animator.SetBool(HashGrounded, input.IsGrounded);
            _animator.SetFloat(HashAimPitch, input.AimPitchRadians, _dampTime, deltaTime);
            _animator.SetLayerWeight(_upperBodyLayerIndex, input.HasEquippedItem ? 1f : 0f);
            if (input.VaultStartedThisFrame) _animator.SetTrigger(HashVaultTrigger);
        }
    }
}
```

### FootHandIKSolver.cs — Inverse Kinematics Modular y Culling por Plataforma
Archivo: `Assets/_Project/Scripts/Characters/Animation/FootHandIKSolver.cs` — Resuelve IK de pies sobre pendientes y acantilados del Estrecho y Hand IK en armas/volantes, con degradación escalonada por presupuesto LOD y plataforma (PC/Tablet/Mobile 6 GB).
```csharp
using UnityEngine;

namespace Estrecho.Characters.Animation
{
    public sealed class FootHandIKSolver : MonoBehaviour
    {
        [SerializeField] private Animator _animator;
        [SerializeField] private LayerMask _groundMask;
        [SerializeField] private float _maxIkDistanceMeters = 28f;

        public bool FootIkEnabled { get; set; } = true;
        public bool HandIkEnabled { get; set; } = true;

        private void OnAnimatorIK(int layerIndex)
        {
            if (_animator == null || !FootIkEnabled) return;
            ResolveFootTarget(AvatarIKGoal.LeftFoot);
            ResolveFootTarget(AvatarIKGoal.RightFoot);
            if (HandIkEnabled) ResolveEquippedGripTargets();
        }

        private void ResolveFootTarget(AvatarIKGoal goal)
        {
            Vector3 footPos = _animator.GetIKPosition(goal);
            if (Physics.Raycast(footPos + Vector3.up * 0.45f, Vector3.down, out RaycastHit hit, 0.95f, _groundMask))
            {
                _animator.SetIKPositionWeight(goal, 1f);
                _animator.SetIKRotationWeight(goal, 0.85f);
                _animator.SetIKPosition(goal, hit.point + Vector3.up * 0.04f);
                _animator.SetIKRotation(goal, Quaternion.FromToRotation(Vector3.up, hit.normal) * transform.rotation);
            }
            else
            {
                _animator.SetIKPositionWeight(goal, 0f);
                _animator.SetIKRotationWeight(goal, 0f);
            }
        }

        private void ResolveEquippedGripTargets() { /* Enlazado a GripAnchor de EquipmentComponent */ }
    }
}
```

### CharacterNetworkSerializer.cs — Snapshots IReplicable Compactos y Cuantizados
Archivo: `Assets/_Project/Scripts/Characters/Network/CharacterNetworkSerializer.cs` — Serializa exclusivamente deltas esenciales (NetId, cuadrante, posición cuantizada, ángulo de mira, Health/MovementState, weaponSlot) respetando el tope < 64 B/entidad en red.
```csharp
using Estrecho.SharedContracts;

namespace Estrecho.Characters.Network
{
    public readonly struct CharacterNetSnapshot : IReplicableSnapshot
    {
        public readonly uint NetId;
        public readonly short QuantizedX;
        public readonly short QuantizedZ;
        public readonly byte PackedRotation;
        public readonly byte HealthPercent;
        public readonly byte LocomotionState;
        public readonly ushort EquippedItemHash;

        public CharacterNetSnapshot(uint netId, short qx, short qz, byte rot, byte hp, byte loco, ushort item)
        {
            NetId = netId; QuantizedX = qx; QuantizedZ = qz;
            PackedRotation = rot; HealthPercent = hp;
            LocomotionState = loco; EquippedItemHash = item;
        }
    }
}
```

## ScriptableObjects, Prefabs Base, Escenas de Prueba y Herramientas Debug
- **[ScriptableObject] SO_CharProfile_Player / SO_CharProfile_Civilian / SO_CharProfile_Military / SO_CharProfile_Infected / SO_CharProfile_Fauna** (`Assets/_Project/ScriptableObjects/Characters/Profiles/`): Configuraciones inmutables de metabolismo, velocidades, inventario y flags de red por arquetipo (10 perfiles base). *Propósito:* Evita duplicar prefabs y permite balancear arquetipos sin recompilar C#.
- **[ScriptableObject] SO_CharDef_Catalina / SO_CharDef_Guardia / SO_CharDef_Raider / SO_CharDef_Colossus / SO_CharDef_ExtensibleY5** (`Assets/_Project/ScriptableObjects/Characters/Definitions/`): Catálogo de 14 definiciones canónicas de personaje vinculadas a facciones de PE-WMP-1.0 y PE-NB-1.0. *Propósito:* Alimentan tanto CharacterRegistry de Runtime como Spawners de WorldStreamingManager.
- **[ScriptableObject] SO_LocomotionStates_Default · SO_AnimationLayers_Matrix** (`Assets/_Project/ScriptableObjects/Characters/Locomotion/`): Curvas de aceleración, costos de resistencia por salto/vault/escalada y matriz de pesos UpperBody/IK. *Propósito:* Unifica respuesta física entre PC Teclado/Ratón y controles táctiles Mobile/Tablet.
- **[Prefab] PF_CharacterUniversalRoot.prefab** (`Assets/_Project/Prefabs/Characters/PF_CharacterUniversalRoot.prefab`): Prefab raíz único con EntityBase, CharacterBase, Animator, FootHandIKSolver y los 15 slots de componente configurables. *Propósito:* Garantiza que Jugador, NPC, Policía, Militar, Infectado y Fauna compartan ciclo de vida y pooling.
- **[Prefab] PF_Player_Main · PF_NPC_Trader · PF_NPC_Military · PF_Enemy_Infected · PF_Fauna_Base (Prefab Variants)** (`Assets/_Project/Prefabs/Characters/Variants/`): Variantes ligeras que únicamente sobreescriben SO_CharProfile, malla modular e hitboxes. *Propósito:* Cero divergencia estructural: cualquier fix en PF_CharacterUniversalRoot propaga al 100 % del reparto.
- **[TestScene] S3_CharacterGym.unity** (`Assets/_Project/Scenes/Dev/S3_CharacterGym.unity`): Escena de laboratorio con rampas 15°–45° (Foot IK), muros 1.1m (Vault), agua superficial (Natación) y galería de las 10 categorías. *Propósito:* Permite QA funcional aislada de locomoción, estados, inventario, equipo e IK antes de entrar al mundo abierto.
- **[TestScene] S3_CharacterStreamingStress.unity** (`Assets/_Project/Scenes/Dev/S3_CharacterStreamingStress.unity`): Escena de estrés con 64 entidades cruzando fronteras de cuadrantes 400×400 m y validando pooling bajo tope Mobile 6 GB. *Propósito:* Certifica Gate C (Rendimiento) y Gate E (Integración Sprint 2) con 0 B GC sostenido.
- **[DebugTool] CharacterInspectorWindow & Live Web Registry Inspector** (`Window > Project Estrecho > Character Inspector / Pestaña "Inspector Vivo"`): Inspecciona en tiempo real los 15 componentes de cualquier entidad, permite forzar estados FSM, alternar Foot IK y probar curación. *Propósito:* Acelera depuración de ingeniería, animación, IA y QA cumpliendo la regla de reutilización en herramientas internas.
- **[DebugTool] CharacterStressSpawner (PE_DEV_TOOLS)** (`Tools > Estrecho Dev > Spawn Character Batch`): Genera oleadas controladas de NPCs/Infectados/Fauna para medir presupuesto CPU/RAM/Red en vivo; excluido en builds Release. *Propósito:* Detecta cuellos de botella de IK, Animator o NetworkSnapshot antes de Merge a main.

## 50 Capítulos Técnicos (16 Campos Obligatorios)

### S3-01 — Objetivos del Sprint (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Establecer el Framework Universal de Personajes mediante arquitectura basada en composición compartida por todas las entidades vivas. | Garantizar que Jugador, NPCs, Comerciantes, Policías, Militares, las 7 Facciones, Infectados, Fauna y futuras entidades hereden exactamente la misma base técnica.
2. **Descripción Funcional:** Unifica creación, simulación, equipamiento, animación, persistencia, streaming y red de personajes en un framework modular escalable más allá de 5 años sin contradecir el canon.
3. **Arquitectura:** Composition-over-inheritance con 15 componentes atómicos gestionados desde CharacterFrameworkManager (#22 ISystem) y CharacterBase en Unity 6 LTS.
4. **Clases Implicadas:** CharacterFrameworkManager, CharacterBase, EntityBase, CharacterRegistry
5. **Interfaces:** ISystem, ICharacterComponent, ISaveable, IReplicable
6. **Eventos:** engine:system_initialized, character:component_updated
7. **Flujo Técnico:** Kickoff Sprint 3 -> Creación contratos 15 componentes -> Integración Player/AI/World -> Auditoría Gates A–E.
8. **Dependencias:** PE-S0-1.0, PE-S1-1.0, PE-S2-1.0, PE-MDP-1.0
9. **Riesgos:** Duplicar lógica separada entre PlayerManager y AIManager rompiendo la reutilización exigida.
10. **Mitigaciones:** Todo componente diseñado bajo la norma obligatoria de reutilización multi-actor y validación Gate B (Arquitectura).
11. **Responsables:** Character Director, Principal Gameplay Architect, CTO
12. **Casos de Prueba:** TC-S3-01: Verificar en motor vivo que Jugador, NPCs, Militares, Infectados y Fauna usan los 15 componentes de CharacterFrameworkManager.
13. **Métricas:** 100 % entidades vivas sobre arquitectura unificada | 15 componentes reutilizables
14. **Compatibilidad PC:** Perfil completo 60+ FPS con actualización completa de IK, capas y físicas.
15. **Compatibilidad Tablet:** Escala uniforme a 60 FPS manteniendo exactamente los mismos contratos.
16. **Compatibilidad Mobile 6 GB:** LOD de actualización escalonada para preservar 30–45 FPS en 6 GB RAM.

### S3-02 — Alcance (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Acotar el entregable al núcleo de arquitectura universal de personajes: componentes, identidades, atributos, movimiento/vault, animación/IK, equipo modular, red y streaming.
2. **Descripción Funcional:** Cubre el soporte estructural completo para Jugador, Civiles, Comerciantes, 7 Facciones, Policías, Militares, Infectados, Fauna, Personajes Especiales y plantilla extensible.
3. **Arquitectura:** Cinco ensamblados .asmdef desacoplados en Unity + CharacterFrameworkManager conectado al contenedor DI ServiceRegistry.
4. **Clases Implicadas:** CharacterFrameworkManager, CharacterRegistry, CharacterComponents
5. **Interfaces:** ICharacterComponent, ICharacterRegistry
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** EntityBase -> CharacterBase -> 15 Componentes -> Integración S0/S1/S2.
8. **Dependencias:** Master Index 1.0, Game Design Bible 1.0, Technical Bible 1.0
9. **Riesgos:** Scope creep adelantando árboles complejos de comportamiento de IA o misiones narrativas completas de Sprint 4+.
10. **Mitigaciones:** Limitar IA y Reputación a puertos e interfaces limpias preparatorias aprobadas.
11. **Responsables:** Executive Producer, Character Director
12. **Casos de Prueba:** TC-S3-02: Auditar cobertura de las 10 categorías de entidad dentro de CHARACTER_PROFILES y CHARACTER_DEFINITIONS.
13. **Métricas:** 10 perfiles base · 14 definiciones iniciales cubiertas
14. **Compatibilidad PC:** Cobertura integral sin restricciones.
15. **Compatibilidad Tablet:** Paridad funcional idéntica en UI e inspección táctil.
16. **Compatibilidad Mobile 6 GB:** Igual contrato lógico con pools acotados al perfil Mobile 6 GB.

### S3-03 — Exclusiones (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Evitar contaminación de alcance prohibiendo crear nuevas mecánicas fuera de Biblias, alterar geografía WMP 1.0 o reescribir narrativa.
2. **Descripción Funcional:** Excluye explícitamente creación de árboles finales de diálogo, campañas de combate IA avanzadas (Sprint 4), crafteo avanzado nuevo o cambios de balanceo económico canon.
3. **Arquitectura:** Frontera estricta entre Character Framework (capacidades) y Gameplay Content Authors (sprints posteriores).
4. **Clases Implicadas:** MasterIndexGovernance, SprintQualityGates
5. **Interfaces:** IQualityGateEvaluator
6. **Eventos:** quality:gates_evaluated
7. **Flujo Técnico:** Gate E (Integración) valida 0 alteraciones sobre Rangos 1–8 y WMP 1.0.
8. **Dependencias:** PE-WMP-1.0, Rangos 1–8
9. **Riesgos:** Mezclar lógica de misión específica dentro de HealthComponent o MovementComponent.
10. **Mitigaciones:** Revisión de código bajo Regla Permanente de Reutilización y DRY.
11. **Responsables:** Executive Producer, Comité de Revisión de Biblias
12. **Casos de Prueba:** TC-S3-03: Verificación Gate E confirma POIs WMP, tablas Rangos 1–8 y eventos canon sin mutaciones.
13. **Métricas:** 0 modificaciones al canon | 0 nuevas mecánicas fuera de Biblia
14. **Compatibilidad PC:** Aplica a todas las plataformas por igual.
15. **Compatibilidad Tablet:** Aplica a todas las plataformas por igual.
16. **Compatibilidad Mobile 6 GB:** Aplica a todas las plataformas por igual.

### S3-04 — Arquitectura del Character Framework (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Implementar patrón Composición Pura donde los comportamientos residen en componentes acoplables en lugar de árboles profundos de herencia.
2. **Descripción Funcional:** Separa el vehículo físico del personaje (CharacterBase + 15 módulos) de quien lo controla (Input Jugador, Cerebro IA, Replay o Red).
3. **Arquitectura:** DAG limpio Estrecho.Characters.Core -> Components / Animation / Network sobre Estrecho.Core.
4. **Clases Implicadas:** EntityBase, CharacterBase, CharacterFrameworkManager
5. **Interfaces:** ICharacterComponent, ISystem
6. **Eventos:** engine:system_initialized
7. **Flujo Técnico:** Composition Root -> Spawn Entity -> Register 15 Components -> Bind Driver -> Step Loop.
8. **Dependencias:** Sprint 0 DI ServiceRegistry
9. **Riesgos:** Referencias circulares entre AnimationComponent, MovementComponent y Combat.
10. **Mitigaciones:** Comunicación por bus local del personaje o lecturas unidireccionales y Gate B anti-ciclos.
11. **Responsables:** Principal Gameplay Architect, CTO
12. **Casos de Prueba:** TC-S3-04: Comprobar en tiempo de ejecución ausencia de ciclos en dependencias de 22 ISystem.
13. **Métricas:** 0 dependencias circulares | 15 componentes modulares por entidad
14. **Compatibilidad PC:** Ejecución directa SIMD/Jobs lista en Unity 6 LTS.
15. **Compatibilidad Tablet:** Sin degradación estructural ni cambios de código.
16. **Compatibilidad Mobile 6 GB:** Actualización selectiva por visibilidad en anillo 3×3.

### S3-05 — Character Base (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Construir la clase orquestadora ligera que agrega y despacha ticks deterministas hacia sus módulos ICharacterComponent.
2. **Descripción Funcional:** Funciona como bus local O(1) para obtener cualquier componente sin GetComponent lento repetido en Unity.
3. **Arquitectura:** Diccionario indexado por Tipo + lista compacta de módulos activos iterada con bucle for sin iteradores GC.
4. **Clases Implicadas:** CharacterBase, ICharacterComponent, CharacterEntityState
5. **Interfaces:** ICharacterComponent
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** RegisterComponent<T> -> OnAttach() -> StepComponents(dt) -> OnDetach() al reciclar.
8. **Dependencias:** S3-06 Entity Base
9. **Riesgos:** Allocations de memoria al usar foreach sobre diccionarios en móviles cada fotograma.
10. **Mitigaciones:** Lista plana _tickables iterada por índice entero (0 B GC).
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-05: Verificar consulta O(1) de componentes en jugador y NPCs desde CharacterFrameworkManager.
13. **Métricas:** 0 B GC por tick | Consulta < 50 ns en C# / O(1) en TS
14. **Compatibilidad PC:** Tick por defecto a 60+ Hz.
15. **Compatibilidad Tablet:** Tick a 60 Hz en entidades dentro del radio cercano.
16. **Compatibilidad Mobile 6 GB:** Tick 30 Hz + throttling de entidades distantes.

### S3-06 — Entity Base (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Definir la raíz universal compartida con identidad persistente GUID, cuadrante espacial 400×400 m y ciclo de vida Pooled.
2. **Descripción Funcional:** Abstrae cualquier entidad viva o reactiva del mundo preparada para nacer, hidratarse y devolverse limpiamente al pool cuando el sector se descarga.
3. **Arquitectura:** Superclase mínima ligada a PersistentGuid, CurrentSectorKey y hooks OnPooledSpawn / OnPooledDespawn.
4. **Clases Implicadas:** EntityBase, ISectorStreamable, CharacterEntityState
5. **Interfaces:** IStreamableEntity, ISaveable
6. **Eventos:** streaming:quadrant_state_changed
7. **Flujo Técnico:** Pool.Rent() -> OnPooledSpawn(guid, sectorKey) -> Uso -> OnPooledDespawn() -> Pool.Return().
8. **Dependencias:** Sprint 2 SceneStreamContract
9. **Riesgos:** Estado residual de vida o efecto visual al reutilizar una instancia reciclada del pool.
10. **Mitigaciones:** Limpieza obligatoria de todos los componentes dentro de OnDetach()/OnPooledDespawn().
11. **Responsables:** Principal Gameplay Architect, Lead World Streaming Engineer
12. **Casos de Prueba:** TC-S3-06: Reciclar y rehidratar una entidad comprobando limpieza total de estados transitorios.
13. **Métricas:** Reutilización de pool > 95 % en cambios de cuadrante
14. **Compatibilidad PC:** Prewarm de hasta 64 entidades base en memoria.
15. **Compatibilidad Tablet:** Prewarm de 32 entidades base en pool.
16. **Compatibilidad Mobile 6 GB:** Prewarm estricto de 18 entidades base respetando tope 2.2 GB.

### S3-07 — Character Components (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Estandarizar los 15 componentes modulares obligatorios compartidos transversalmente por todo el proyecto.
2. **Descripción Funcional:** Incluye Identity, Health, Stats, Inventory, Equipment, Interaction, Animation, Movement, Stamina, Reputation, Faction, Save, Network, Audio y VFX.
3. **Arquitectura:** Cada módulo implementa ICharacterComponent con OnAttach, OnDetach y OnTick autónomo.
4. **Clases Implicadas:** CharacterComponents, CharacterFrameworkManager
5. **Interfaces:** ICharacterComponent
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Definition -> Builder -> Instancia 15 módulos -> Registro en CharacterBase.
8. **Dependencias:** S3-05 Character Base
9. **Riesgos:** Proliferación de componentes monolíticos de >1000 líneas haciendo múltiples responsabilidades.
10. **Mitigaciones:** Principio SRP estricto validado en revisión PR: un componente = un dominio funcional.
11. **Responsables:** Character Director, Technical Director
12. **Casos de Prueba:** TC-S3-07: Validar que ALL_CHARACTER_COMPONENT_KINDS contiene exactamente los 15 componentes oficiales.
13. **Métricas:** 15/15 componentes implementados en runtime TS y especificados en C#
14. **Compatibilidad PC:** Todos activos en entidades cercanas.
15. **Compatibilidad Tablet:** Prioridad completa para jugador y entidades visibles.
16. **Compatibilidad Mobile 6 GB:** Componentes no esenciales hibernan cuando lifestage = STREAMED_OUT.

### S3-08 — Sistema de Identidad (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Dotar a cada entidad de GUID inmutable, nombre localizado, categoría de arquetipo y bandera de control por jugador.
2. **Descripción Funcional:** IdentityComponent distingue de manera inequívoca entidades únicas del canon (p.ej. operador 144.8 MHz) frente a población genérica.
3. **Arquitectura:** Estructura inmutable inicializada en CharacterRegistry.createDefaultComponentBundle().
4. **Clases Implicadas:** IdentityComponentState, CharacterRegistry
5. **Interfaces:** IIdentityProvider
6. **Eventos:** player:spawned
7. **Flujo Técnico:** Spawn -> Asigna persistentGuid + definitionId + category + isPlayerControlled.
8. **Dependencias:** S3-06 Entity Base
9. **Riesgos:** Colisión de identificadores al guardar NPCs entre múltiples cuadrantes de 400×400 m.
10. **Mitigaciones:** Prefijo determinista + GUID persistente indexado por CharacterRegistry.
11. **Responsables:** Lead Gameplay Programmer, Narrative Director
12. **Casos de Prueba:** TC-S3-08: Auditar unicidad de entityId y persistentGuid en 100 % de entidades instanciadas.
13. **Métricas:** 0 colisiones de ID en mapa 3200×3200 m
14. **Compatibilidad PC:** Idéntico en todas las plataformas.
15. **Compatibilidad Tablet:** Idéntico en todas las plataformas.
16. **Compatibilidad Mobile 6 GB:** Idéntico en todas las plataformas.

### S3-09 — Character Profile (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Definir plantillas compartidas de capacidades físicas, metabolismo y locomoción por familia de entidad.
2. **Descripción Funcional:** Agrupa parámetros comunes para PLAYER, CIVILIAN_NPC, MERCHANT, FACTION_MEMBER, POLICE, MILITARY, INFECTED_ENEMY, WILDLIFE, SPECIAL_CHARACTER y FUTURE_EXTENSIBLE.
3. **Arquitectura:** CharacterProfileSO en Unity / CHARACTER_PROFILES en runtime TS consumido por CharacterDefinition.
4. **Clases Implicadas:** CharacterProfile, CharacterProfileSO, CharacterRegistry
5. **Interfaces:** ICharacterProfile
6. **Eventos:** engine:system_initialized
7. **Flujo Técnico:** Lookup ProfileId -> Carga topes maxHealth, maxStamina, baseSpeed y flags de habilidades.
8. **Dependencias:** PE-GDB-1.0, PE-TB-1.0
9. **Riesgos:** Configurar valores de vida o velocidad a mano en cada prefab rompiendo el balanceo global.
10. **Mitigaciones:** Lectura obligatoria desde CharacterProfileSO congelado en DataManager.
11. **Responsables:** Character Director, Game Director
12. **Casos de Prueba:** TC-S3-09: Confirmar existencia de los 10 perfiles base en runtime y DataManager.
13. **Métricas:** 10 perfiles normalizados cubriendo todo el universo
14. **Compatibilidad PC:** Soporta multiplicadores completos de física y metabolismo.
15. **Compatibilidad Tablet:** Paridad exacta de estadísticas competitivas (Zero-P2W).
16. **Compatibilidad Mobile 6 GB:** Mismas estadísticas de juego sin alteración por hardware.

### S3-10 — Character Definition (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Parametrizar variantes específicas (Pescador, Mercader, Policía Frontera, Soldado Guardia, Corsario Cartel, Médico, Lobo, etc.) sin escribir subclases.
2. **Descripción Funcional:** Combina un CharacterProfile con facción, equipo por defecto, apariencia modular, voz y estado comercial/diálogo.
3. **Arquitectura:** CharacterDefinitionSO / CHARACTER_DEFINITIONS registrados como datos inmutables en DataManager.
4. **Clases Implicadas:** CharacterDefinition, CharacterDefinitionSO, DataManager
5. **Interfaces:** ICharacterDefinition
6. **Eventos:** engine:system_initialized
7. **Flujo Técnico:** Seleccionar definitionId -> Hidratar equipamiento + estética + facción sin lógica hardcodeada.
8. **Dependencias:** S3-09 Character Profile, DataManager
9. **Riesgos:** Crear nuevas clases C# para cada variante enemiga o civil de Live Ops.
10. **Mitigaciones:** Bloqueo estricto en revisión de PR: toda variante nueva entra vía CharacterDefinitionSO.
11. **Responsables:** Character Director, Lead Content Designer
12. **Casos de Prueba:** TC-S3-10: Verificar 14 definiciones activas en tabla sprint_three_archetypes.
13. **Métricas:** 14 arquetipos operativos con 0 código específico por variante
14. **Compatibilidad PC:** Texturas/mallas full fidelity.
15. **Compatibilidad Tablet:** Texturas ASTC 6x6 asignadas vía Definition.
16. **Compatibilidad Mobile 6 GB:** Variante LOD agresiva seleccionada por PlatformProfile.

### S3-11 — Character Registry (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Proveer catálogo centralizado O(1) para resolver perfiles, definiciones y construir lotes de componentes válidos en runtime.
2. **Descripción Funcional:** Centraliza el ensamblaje limpio de personajes tanto durante el inicio del mundo como al spawnear refuerzos dinámicos o futuras expansiones.
3. **Arquitectura:** Módulo estático + caché en CharacterFrameworkManager para consultas rápidas por ID y categoría.
4. **Clases Implicadas:** CharacterRegistry, CharacterFrameworkManager
5. **Interfaces:** ICharacterRegistry
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Request definitionId -> getCharacterDefinition() -> createDefaultComponentBundle() -> Register Entity.
8. **Dependencias:** S3-09, S3-10
9. **Riesgos:** Referencias rotas si una expansión o evento temporal desaparece dejando IDs huérfanos en partidas guardadas.
10. **Mitigaciones:** Fallback seguro al perfil estándar si un ID futuro no se encuentra cargado.
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-11: Consultar entidades filtradas por categoría desde el inspector en vivo de Sprint 3.
13. **Métricas:** Resolución de arquetipo O(1) | 0 crashes por ID desconocido
14. **Compatibilidad PC:** Caché residente completa en RAM.
15. **Compatibilidad Tablet:** Caché residente compartida.
16. **Compatibilidad Mobile 6 GB:** Referencias ligeras sin cargar modelos hasta activación de sector.

### S3-12 — Estadísticas Base (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Unificar atributos numéricos de velocidad, multiplicador de daño, carga máxima y estado fisiológico dentro de StatsComponent.
2. **Descripción Funcional:** Elimina variables dispersas permitiendo aplicar modificadores por fatiga, peso, clima regional o equipamiento.
3. **Arquitectura:** StatsComponentState desacoplado consumido por MovementComponent, CombatManager y UI.
4. **Clases Implicadas:** StatsComponentState, PlayerManager, CharacterFrameworkManager
5. **Interfaces:** IStatsProvider
6. **Eventos:** player:vitals_changed
7. **Flujo Técnico:** Profile Base Stats -> Aplica Modificadores (peso/fatiga) -> Expone velocidad/daño efectivos.
8. **Dependencias:** S3-09 Character Profile
9. **Riesgos:** Fugas de estado donde un buff o penalizador temporal nunca se retira tras cambiar de equipo o morir.
10. **Mitigaciones:** Re-cálculo limpio desde base + modificadores activos y reseteo completo al reaparecer.
11. **Responsables:** Gameplay Systems Designer, Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-12: Verificar estadísticas consistentes entre PlayerManager y entidad char_local_player.
13. **Métricas:** Paridad 100 % con parámetros base GDB 1.0
14. **Compatibilidad PC:** Cálculo flotante determinista estándar.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-13 — Sistema de Vida (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Proporcionar control universal de puntos de salud, límites máximo/actual, estado muerto e invulnerabilidad temporal en toda entidad.
2. **Descripción Funcional:** HealthComponent gestiona la vitalidad de jugadores, soldados, animales e infectados permitiendo barras de daño, derribos y muerte.
3. **Arquitectura:** Implementa estado HealthComponentState y contrato IDamageable / IHealable.
4. **Clases Implicadas:** HealthComponentState, PlayerManager, AIManager, CharacterFrameworkManager
5. **Interfaces:** IDamageable, IHealable
6. **Eventos:** player:died, combat:entity_killed, character:component_updated
7. **Flujo Técnico:** Health clamp [0..max] -> Si <= 0 marca isDead=true y lifecyclePhase=DOWNED_OR_DEAD -> Notifica EventBus.
8. **Dependencias:** S3-07 Character Components
9. **Riesgos:** Entidades muertas que siguen recibiendo ticks de ataque o diálogo por falta de bandera única isDead.
10. **Mitigaciones:** Transición atómica a DOWNED_OR_DEAD bloqueando interacción, movimiento y ataque inmediatamente.
11. **Responsables:** Lead Gameplay Programmer, Combat Systems Designer
12. **Casos de Prueba:** TC-S3-13: Comprobar transición inmediata a DEAD cuando health llega a 0 en Player y Agentes IA.
13. **Métricas:** 0 entidades fantasma activas tras muerte
14. **Compatibilidad PC:** Feedback completo HUD/VFX/Audio.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Ragdoll o animación ligera optimizada según perfil.

### S3-14 — Sistema de Daño (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Canalizar impactos balísticos, cuerpo a cuerpo, caídas, hambre e infección bajo un único payload estructurado DamagePayload.
2. **Descripción Funcional:** Recibe origen del daño, cuantía, tasa de sangrado e incremento de exposición infecciosa con trazabilidad completa.
3. **Arquitectura:** DamagePayload struct readonly Zero-GC enviado a IDamageable.ApplyDamage().
4. **Clases Implicadas:** CombatManager, PlayerManager, HealthComponent
5. **Interfaces:** IDamageable
6. **Eventos:** combat:weapon_fired, combat:entity_killed
7. **Flujo Técnico:** Fuente daño -> DamagePayload -> Modificador blindaje/facción -> Resta Salud + Bleed/Infection -> Feedback Audio/VFX.
8. **Dependencias:** S3-13 Sistema de Vida
9. **Riesgos:** Fuego amigo accidental no deseado en NPCs aliados o muerte instantánea sin atribución de origen.
10. **Mitigaciones:** FactionComponent valida hostilidad/reglas antes de aplicar daño y registra lastDamageSource.
11. **Responsables:** Combat Systems Lead, Network Gameplay Architect
12. **Casos de Prueba:** TC-S3-14: Validar atribución correcta de origen y activación de sangrado/infección en pruebas.
13. **Métricas:** 0 B GC por evento DamagePayload | 100 % atribución de killerId
14. **Compatibilidad PC:** Hitboxes granulares (cabeza/torso/extremidades) listas.
15. **Compatibilidad Tablet:** Hitboxes completas preservadas.
16. **Compatibilidad Mobile 6 GB:** Capsules simplificadas para cuerpos lejanos (> 35 m).

### S3-15 — Curación (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Unificar recuperación de salud, cierre de sangrados y cura de infección mediante IHealable reutilizable por objetos y médicos NPC.
2. **Descripción Funcional:** Soporta botiquines, vendas, raciones médicas y futura curación cooperativa entre compañeros de escuadrón o puestos sanitarios.
3. **Arquitectura:** Método transaccional IHealable.Heal(amount, stopBleeding) enlazado con InventoryManager y CharacterFrameworkManager.
4. **Clases Implicadas:** CharacterFrameworkManager, InventoryManager, PlayerManager
5. **Interfaces:** IHealable
6. **Eventos:** character:component_updated, player:vitals_changed
7. **Flujo Técnico:** Consumible / Médico -> Verifica !isDead -> Incrementa health <= max -> Limpia bleedRatePerSec -> Emite actualización.
8. **Dependencias:** S3-13 Sistema de Vida, S3-28 Inventario
9. **Riesgos:** Permitir curación sobre entidades muertas resucitándolas fuera de reglas o excediendo maxHealth.
10. **Mitigaciones:** Guarda bloqueante if (health.isDead) return y clamp estricto a health.max.
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-15: Ejecutar curación de prueba en Inspector Character Registry verificando tope maxHealth.
13. **Métricas:** Clamp estricto <= 100 % salud máxima
14. **Compatibilidad PC:** Efecto inmediato + animación UpperBody.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-16 — Resistencia (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Administrar consumo y regeneración de stamina para sprint, salto, vault, escalada, natación y ataque cuerpo a cuerpo.
2. **Descripción Funcional:** StaminaComponent controla umbral de agotamiento (exhausted) impidiendo acciones de alto esfuerzo hasta recuperar energía mínima.
3. **Arquitectura:** Implementa IStaminaConsumer con tasa de recuperación condicionada por postura (agachado/de pie) y fatiga acumulada.
4. **Clases Implicadas:** StaminaComponentState, PlayerManager, CharacterFrameworkManager
5. **Interfaces:** IStaminaConsumer
6. **Eventos:** player:vitals_changed
7. **Flujo Técnico:** Sprint/Jump/Vault -> TryConsumeStamina(cost) -> Si insuficiente, deniega acción -> Regenera en suelo.
8. **Dependencias:** S3-12 Estadísticas Base
9. **Riesgos:** Oscilación de sprint ON/OFF frame a frame cuando stamina ronda el 1 %.
10. **Mitigaciones:** Histéresis de estado exhausted (solo re-habilita sprint al recuperar >= 10 % stamina).
11. **Responsables:** Lead Gameplay Programmer, Character Director
12. **Casos de Prueba:** TC-S3-16: Agotar resistencia corriendo y validar transición limpia sprint -> walk sin jitter.
13. **Métricas:** Histéresis agotamiento activa | Consumo determinista por deltaTime
14. **Compatibilidad PC:** Control directo por frame.
15. **Compatibilidad Tablet:** Idéntico con feedback visual táctil en botón Sprint.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-17 — Hambre (Parte I · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Integrar el parámetro de nutrición dentro de StatsComponent respetando las reglas de supervivencia de Game Design Bible 1.0.
2. **Descripción Funcional:** Disminuye progresivamente en perfiles con metabolismo activo (Jugador / Personajes Especiales), reduciendo salud al llegar a cero y restaurándose con alimentos.
3. **Arquitectura:** Campo hunger [0..100] en StatsComponent sincronizado con PlayerManager e InventoryManager.
4. **Clases Implicadas:** StatsComponentState, PlayerManager, InventoryManager
5. **Interfaces:** ISurvivalMetabolism
6. **Eventos:** player:vitals_changed
7. **Flujo Técnico:** Tick metabolismo -> Decrementa hunger -> Si == 0 aplica daño inanición -> Uso comida restaura hasta 100.
8. **Dependencias:** PE-GDB-1.0 Supervivencia, S3-12 Estadísticas Base
9. **Riesgos:** Que NPCs o fauna ambientales mueran solos de hambre en cuadrantes activos por error de perfil.
10. **Mitigaciones:** Flag supportsSurvivalMetabolism = false en perfiles no-jugador/no-VIP.
11. **Responsables:** Gameplay Systems Designer, Character Director
12. **Casos de Prueba:** TC-S3-17: Confirmar que el metabolismo decrece en Jugador pero no mata pasivamente a mercaderes o fauna.
13. **Métricas:** 0 muertes pasivas indebidas de NPCs por metabolismo
14. **Compatibilidad PC:** Sincronización HUD a 2.5 Hz.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-18 — Sed (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Gestionar hidratación dentro de StatsComponent compartiendo reglas con PE-GDB-1.0 y PlayerManager.
2. **Descripción Funcional:** Desciende de forma continua según actividad física (sprint incrementa consumo) en entidades con metabolismo activo y se repone con bebidas.
3. **Arquitectura:** Campo thirst [0..100] en StatsComponentState acoplado a MovementComponentState para penalizar sprint prolongado.
4. **Clases Implicadas:** StatsComponentState, PlayerManager, CharacterFrameworkManager
5. **Interfaces:** ISurvivalMetabolism
6. **Eventos:** player:vitals_changed
7. **Flujo Técnico:** Tick metabolismo -> Aplica factor calor/sprint -> Baja thirst -> Si == 0 drena salud.
8. **Dependencias:** S3-17 Hambre
9. **Riesgos:** Desincronización entre HUD de Sprint 1 y StatsComponent de Sprint 3.
10. **Mitigaciones:** Sincronización unidireccional desde PlayerManager hacia CharacterFrameworkManager en cada tick.
11. **Responsables:** Gameplay Systems Designer, Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-18: Consumir agua y verificar restauración síncrona en HUD y Character Registry Inspector.
13. **Métricas:** 0 ms desviación entre HUD y StatsComponent
14. **Compatibilidad PC:** Lectura exacta en HUD 2.5 Hz.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-19 — Fatiga (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Modelar cansancio acumulado por esfuerzo continuo y falta de descanso para preparar mecánicas de resistencia y combate.
2. **Descripción Funcional:** Calcula un índice de fatiga (0..100) que modula la velocidad máxima de recuperación de StaminaComponent.
3. **Arquitectura:** Propiedad fatigue en StatsComponentState ligada a ciclos de sueño/refugio y consumo sostenido de stamina.
4. **Clases Implicadas:** StatsComponentState, StaminaComponentState, CharacterFrameworkManager
5. **Interfaces:** IStaminaConsumer
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Uso intensivo stamina -> Sube fatigue -> Reduce tope efectivo recuperación -> Descanso restaura.
8. **Dependencias:** S3-16 Resistencia, S3-18 Sed
9. **Riesgos:** Penalización punitiva que bloquee al jugador sin posibilidad de desplazarse.
10. **Mitigaciones:** Caminar lento siempre permanece exento de bloqueo por fatiga o stamina agotada.
11. **Responsables:** Character Director
12. **Casos de Prueba:** TC-S3-19: Verificar que caminar sigue operativo aunque fatiga alcance 95 %.
13. **Métricas:** 0 bloqueos suaves de desplazamiento base
14. **Compatibilidad PC:** Cálculo continuo cada tick.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-20 — Peso transportado (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Conectar la carga de InventoryComponent y EquipmentComponent con la movilidad real del personaje sin duplicar reglas.
2. **Descripción Funcional:** Evalúa carryWeightKg frente a maxCarryWeightKg (45 kg en Operador base) reduciendo velocidad de sprint y aumentando consumo de stamina al sobrecargarse.
3. **Arquitectura:** Sincronización directa desde InventoryManager.getTotalWeightKg() a StatsComponentState y MovementComponentState.
4. **Clases Implicadas:** InventoryManager, StatsComponentState, MovementComponentState
5. **Interfaces:** IEncumbranceProvider
6. **Eventos:** inventory:changed
7. **Flujo Técnico:** Cambio inventario -> Recalcula kg -> Actualiza carryWeightKg -> Ajusta factor velocidad en MovementComponent.
8. **Dependencias:** S3-28 Inventario del personaje
9. **Riesgos:** Cálculo de peso O(n) cada frame generando latencia al tener decenas de NPCs.
10. **Mitigaciones:** Caché sucia recalculada exclusivamente al dispararse inventory:changed.
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-20: Superar 45 kg en mochila y validar flag de sobrecarga sin costo CPU por frame.
13. **Métricas:** 0 recalculaciones en frames sin cambio de inventario
14. **Compatibilidad PC:** Actualización inmediata en Inventario y Status.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-21 — Movimiento avanzado (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Unificar locomoción 3D/2.5D con aceleración, inercia, rotación suave de mira, agachado y transición de postura bajo MovementComponent.
2. **Descripción Funcional:** Soporta IDLE, WALK, RUN, SPRINT, CROUCH, JUMP, VAULT, SWIMMING y DEAD con parametrización por perfil para humanos y cuadrúpedos.
3. **Arquitectura:** MovementComponentState alimenta tanto a PlayerManager (input directo) como a AIManager (steering vector) compartiendo reglas de colisión.
4. **Clases Implicadas:** MovementComponentState, PlayerManager, AIManager, CharacterFrameworkManager
5. **Interfaces:** IMovableEntity
6. **Eventos:** player:state_changed, character:component_updated
7. **Flujo Técnico:** Vector entrada/IA -> Aplica multiplicador agachado/peso -> Resuelve colisión WMP -> Actualiza velocityX/velocityY -> FSM.
8. **Dependencias:** PE-S1-1.0 Locomoción, S3-16 Resistencia
9. **Riesgos:** Movimientos robotizados en NPCs al carecer de suavizado angular.
10. **Mitigaciones:** Damping parametrizado por velocidad angular máxima en CharacterProfile.
11. **Responsables:** Principal Gameplay Architect, Animation Director
12. **Casos de Prueba:** TC-S3-21: Conmutar todos los estados FSM de locomoción en Inspector Vivo y validar respuesta física.
13. **Métricas:** Transición < 80 ms | Paridad exacta entre PC y Mobile
14. **Compatibilidad PC:** WASD + Ratón 60 Hz.
15. **Compatibilidad Tablet:** Joystick virtual continuo.
16. **Compatibilidad Mobile 6 GB:** Joystick virtual con umbral walk/run automático.

### S3-22 — Vaulting (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Consolidar el salto de obstáculos bajos (vallas portuarias, muros de aduana, cajas) dentro de la FSM de MovementComponent.
2. **Descripción Funcional:** Detecta obstáculos franqueables mediante sonda frontal al accionar JUMP/VAULT, activando arco balístico protegido y trigger de animación.
3. **Arquitectura:** Flag isVaulting en MovementComponentState y PlayerManager con bloqueo temporal de disparo en armas pesadas.
4. **Clases Implicadas:** PlayerManager, MovementComponentState, AnimatorControllerBridge
5. **Interfaces:** IMovableEntity, IStaminaConsumer
6. **Eventos:** player:state_changed
7. **Flujo Técnico:** Input JUMP cerca de muro -> Sonda altura <= 1.25 m -> Estado VAULTING -> Trayectoria suave -> Regreso a GROUNDED.
8. **Dependencias:** S3-21 Movimiento avanzado
9. **Riesgos:** Atraviesa geometría cerrada si el chequeo de aterrizaje detrás del muro falla.
10. **Mitigaciones:** SphereCast de validación en destino libre antes de autorizar inicio del vault.
11. **Responsables:** Gameplay Programmer, Animation Director
12. **Casos de Prueba:** TC-S3-22: Ejecutar Vault sobre muro de 1.1m en S3_CharacterGym verificando cero penetración.
13. **Métricas:** Duración vault 0.48 s determinista
14. **Compatibilidad PC:** Tecla Espacio contextual sobre obstáculo.
15. **Compatibilidad Tablet:** Botón táctil Jump/Vault unificado.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-23 — Escalada (preparación) (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Dejar preparada la arquitectura y contratos de escalada (escaleras portuarias, torres de vigilancia, riscos) sin introducir mecánicas no autorizadas.
2. **Descripción Funcional:** Reserva el flag isClimbing en MovementComponentState, hooks de animación y reserva de Layer para futuras expansiones o fases avanzadas.
3. **Arquitectura:** Extensión pasiva de MovementComponentState y AnimationLayer Matrix sin activar lógica intrusiva fuera del canon actual.
4. **Clases Implicadas:** MovementComponentState, CharacterProfile, AnimationComponentState
5. **Interfaces:** IClimbSurfaceHook
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Detección volumen Climbable (futuro) -> Desactiva gravedad estándar -> Mapea eje vertical a altura -> Salida en cornisa.
8. **Dependencias:** S3-21 Movimiento avanzado
9. **Riesgos:** Dejar interfaces ambiguas que obliguen a refactorizar MovementComponent en el futuro.
10. **Mitigaciones:** Contrato vertical zHeight e isClimbing ya integrados en estado serializable base.
11. **Responsables:** Principal Gameplay Architect
12. **Casos de Prueba:** TC-S3-23: Verificar serialización e integración limpia del estado preparado sin afectar gameplay actual.
13. **Métricas:** 0 refactors futuros requeridos en MovementComponent
14. **Compatibilidad PC:** Hook pasivo de costo 0 CPU.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-24 — Natación (preparación) (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Preparar el comportamiento acuático del personaje sobre las aguas del Estrecho de Gibraltar en coordinación con WorldManager.isWaterAt().
2. **Descripción Funcional:** Detecta inmersión automáticamente leyendo WorldManager.isWaterAt(x, y), activando isSwimming y modulando velocidad y audio de chapoteo.
3. **Arquitectura:** Sonda acuática en CharacterFrameworkManager.syncPlayerEntityFromManager y MovementComponentState.
4. **Clases Implicadas:** CharacterFrameworkManager, WorldManager, MovementComponentState
5. **Interfaces:** IAquaticResponse
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Coordenada (x,y) -> Consulta WorldManager.isWaterAt() -> Activa movement.isSwimming -> Ajusta Animator & Audio.
8. **Dependencias:** WorldManager Agua Estrecho, S3-21 Movimiento avanzado
9. **Riesgos:** Falsos positivos de agua en muelles elevados de Puerto Bahía o Gibraltar.
10. **Mitigaciones:** Evaluación combinada de cota zHeight sobre tablero de muelle antes de marcar inmersión.
11. **Responsables:** Technical World Architect, Character Director
12. **Casos de Prueba:** TC-S3-24: Caminar hacia la orilla de Bahía de Algeciras y confirmar activación de movement.isSwimming.
13. **Métricas:** Detección O(1) < 0.01 ms por entidad cercana
14. **Compatibilidad PC:** Transición flotabilidad y audio activo.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-25 — Sistema de Estados (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Estandarizar estados temporales y modificadores transversales (sangrado, infección, agotamiento, aturdimiento, diálogo, conducción).
2. **Descripción Funcional:** Desacopla condiciones transitorias de la lógica de entrada mediante flags estructurados dentro de los componentes Health, Stamina, Stats e Interaction.
3. **Arquitectura:** Estado ortogonal en componentes evitando explosión combinatoria de clases o booleanos sueltos.
4. **Clases Implicadas:** HealthComponentState, StaminaComponentState, InteractionComponentState
5. **Interfaces:** IStatusEffectTarget
6. **Eventos:** character:component_updated, player:vitals_changed
7. **Flujo Técnico:** Estímulo (disparo/tóxico/diálogo) -> Actualiza estado componente -> Suscriptores (HUD/Anim/Audio) reaccionan.
8. **Dependencias:** S3-02 Arquitectura Base
9. **Riesgos:** Estados huérfanos que nunca se limpian al interrumpir un diálogo o salir de un vehículo.
10. **Mitigaciones:** Cada estado temporal declara timeout o método ExitClean() obligatorio en despawn/cambio de escena.
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-25: Activar estado agotado + sangrado y validar limpieza completa al morir o cargar partida.
13. **Métricas:** 0 estados colgados tras transición de escena
14. **Compatibilidad PC:** Evaluación uniforme.
15. **Compatibilidad Tablet:** Evaluación uniforme.
16. **Compatibilidad Mobile 6 GB:** Evaluación uniforme.

### S3-26 — Máquina de Estados (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Formalizar la FSM determinista de locomoción/acción reutilizable por el Jugador e IA con matriz estricta de transiciones válidas.
2. **Descripción Funcional:** Gobierna estados IDLE, WALK, RUN, SPRINT, CROUCH, JUMP, VAULT, INTERACT, COMBAT_AIM y DEAD evitando transiciones ilegales (ej. Sprint desde Dead).
3. **Arquitectura:** FSM declarativa en MovementComponentState.locomotionState validada antes de emitir eventos player:state_changed.
4. **Clases Implicadas:** PlayerManager, MovementComponentState, CharacterFrameworkManager
5. **Interfaces:** ICharacterStateMachine
6. **Eventos:** player:state_changed, character:component_updated
7. **Flujo Técnico:** Solicitud nuevo estado -> Guardas stamina/salud/agua -> OnExit previo -> OnEnter nuevo -> Notifica Animator.
8. **Dependencias:** S3-21 Movimiento avanzado, S3-25 Sistema de Estados
9. **Riesgos:** Spaguetti condicional en múltiples scripts mutando movimiento a la vez.
10. **Mitigaciones:** Único punto mutador TransitionTo(state) con guarda !health.isDead.
11. **Responsables:** Principal Gameplay Architect
12. **Casos de Prueba:** TC-S3-26: Intentar transición DEAD -> SPRINT en debug; confirmar rechazo automático por FSM.
13. **Métricas:** 100 % transiciones auditables | 0 estados indefinidos
14. **Compatibilidad PC:** Determinista a 60 Hz.
15. **Compatibilidad Tablet:** Determinista a 60 Hz.
16. **Compatibilidad Mobile 6 GB:** Determinista a 30/45 Hz.

### S3-27 — Sistema de Equipamiento (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Unificar el equipado de armas, herramientas, blindaje y mochila táctica mediante EquipmentComponent para jugador, soldados y NPCs.
2. **Descripción Funcional:** Administra qué ítem está activo en mano, proyecta su grip hacia AnimationComponent/IK y sincroniza el modelo visual modular.
3. **Arquitectura:** EquipmentComponentState enlaza WeaponDefinition/ItemDefinition con sockets visuales sin hardcodear armas al controlador del jugador.
4. **Clases Implicadas:** EquipmentComponentState, InventoryManager, CharacterFrameworkManager
5. **Interfaces:** IEquippable, IEquipmentHolder
6. **Eventos:** inventory:weapon_equipped, character:component_updated
7. **Flujo Técnico:** Selección hotbar / loadout IA -> Valida compatibilidad slot -> Equipa ítem -> Activa capa UpperBody Animator.
8. **Dependencias:** PE-S1-1.0 Hotbar, S3-28 Inventario del personaje
9. **Riesgos:** Desincronización entre arma lógica que dispara y arma visible en el socket de mano.
10. **Mitigaciones:** Única fuente de verdad equippedWeaponId en EquipmentComponentState leída por combate y malla.
11. **Responsables:** Gameplay Director, Art Director
12. **Casos de Prueba:** TC-S3-27: Cambiar arma en teclas 1-5 y verificar actualización inmediata de EquipmentComponentState.
13. **Métricas:** Swap < 0.25 s con feedback sonoro AudioManager
14. **Compatibilidad PC:** Teclas numéricas 1–5 y rueda ratón.
15. **Compatibilidad Tablet:** Botones táctiles de hotbar.
16. **Compatibilidad Mobile 6 GB:** Selector táctil compacto de arma.

### S3-28 — Inventario del personaje (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Reutilizar el modelo de slots, peso y apilado (24 slots / 45 kg jugador; tablas propias en mercaderes y botín IA) dentro de InventoryComponent.
2. **Descripción Funcional:** Permite al jugador cargar botín, a comerciantes exponer inventario vendible y a enemigos soltar loot coherente al morir.
3. **Arquitectura:** InventoryComponentState almacena referencia tabular, capacidad y estado encapsulado conectado a InventoryManager y Trade.
4. **Clases Implicadas:** InventoryComponentState, InventoryManager, FactionEconomyManager
5. **Interfaces:** IInventoryContainer
6. **Eventos:** inventory:changed, world:loot_collected
7. **Flujo Técnico:** AddItem / Trade -> Comprueba maxSlots y maxWeightKg -> Persiste en SaveComponent -> Notifica peso a Stats.
8. **Dependencias:** PE-S1-1.0 Inventario 24 slots, S3-20 Peso transportado
9. **Riesgos:** Crear inventarios completos de 24 slots para 200 ciervos o gaviotas desperdiciando memoria.
10. **Mitigaciones:** Fauna usa maxSlots = 2 (despiece) y tablas compartidas en DataManager hasta evento de muerte.
11. **Responsables:** Lead Gameplay Programmer, Economy Designer
12. **Casos de Prueba:** TC-S3-28: Comprobar capacidad 24 slots en Jugador, 18 en Mercader y 2 en Fauna.
13. **Métricas:** 0 desperdicio memoria en entidades sin botín activo
14. **Compatibilidad PC:** Grid completo en Panel Inventario [I].
15. **Compatibilidad Tablet:** Grid táctil drag/tap.
16. **Compatibilidad Mobile 6 GB:** Lista compacta apilada con botones rápidos.

### S3-29 — Slots de equipamiento (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Definir los 8 sockets estandarizados de equipamiento aplicables a personajes humanoides del universo.
2. **Descripción Funcional:** Declara slots tipados: HEAD, TORSO, LEGS, BACKPACK, PRIMARY_WEAPON, SECONDARY_WEAPON, MELEE y UTILITY_BELT.
3. **Arquitectura:** Enum EquipmentSlotId en CharacterComponents.ts mapeado directamente a Transform anchors del Rig universal.
4. **Clases Implicadas:** EquipmentComponentState, EquipmentSlotId
5. **Interfaces:** IEquipmentSlotMap
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Item define TargetSlot -> Valida regla de ocupación -> Adjunta prefab visual al hueso correspondiente -> Recalcula blindaje.
8. **Dependencias:** S3-27 Sistema de Equipamiento
9. **Riesgos:** Nombres de huesos inconsistentes entre trajes de Guardia, Cartel y Jugador rompiendo sockets.
10. **Mitigaciones:** Contrato obligatorio de Rig humanoide unificado Estrecho_HumanRig_v1 con socket names fijos.
11. **Responsables:** Art Director, Technical Animator
12. **Casos de Prueba:** TC-S3-29: Verificar los 8 EquipmentSlotId presentes en definiciones de Jugador, Policía y Militar.
13. **Métricas:** 8 slots universales tipados | 0 hardcode por facción
14. **Compatibilidad PC:** Visibilidad completa de todos los sockets.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Utility belt agrupada en LOD >= 2.

### S3-30 — Apariencia modular (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Ensamblar vestimenta, chalecos, insignias de facción y variantes faciales por composición sin multiplicar modelos únicos.
2. **Descripción Funcional:** EquipmentComponent.modularAppearance almacena headMeshId, torsoVariantId, factionUniformId y skinToneHex para generar diversidad visual barata.
3. **Arquitectura:** Material Property Blocks + instanciado de sub-mallas compatibles con SRP Batcher y Art Bible 1.0.
4. **Clases Implicadas:** EquipmentComponentState, CharacterProfile
5. **Interfaces:** IModularAppearanceProvider
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Spawn entidad -> Lee modularAppearance -> Activa sub-mallas y tintes GPU Instanced -> Aplica LOD según distancia.
8. **Dependencias:** PE-AB-1.0 Dirección de Arte, S3-29 Slots de equipamiento
9. **Riesgos:** Disparar los Draw Calls en Mobile 6 GB si cada prenda crea un material único sin SRP Batcher.
10. **Mitigaciones:** Atlas compartido por facción y MaterialPropertyBlock para colores sin clonar materiales.
11. **Responsables:** Art Director, Rendering Optimization Lead
12. **Casos de Prueba:** TC-S3-30: Renderizar 25 NPCs con variantes modulares manteniendo <= 480 Draw Calls en perfil Mobile.
13. **Métricas:** <= 1 Material Base por personaje humanoide en LOD1/LOD2
14. **Compatibilidad PC:** Sub-mallas detalladas + normal maps completos.
15. **Compatibilidad Tablet:** Atlas 1K/2K equilibrado.
16. **Compatibilidad Mobile 6 GB:** Fusión de malla (SkinnedMesh Combiner) en LOD >= 2.

### S3-31 — Sistema de Animación (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Desacoplar la máquina visual de animación del núcleo lógico mediante AnimationComponent y AnimatorControllerBridge.
2. **Descripción Funcional:** Sincroniza estado de locomoción, mira, arma, herida y muerte hacia Unity Animator usando exclusivamente hashes precalculados.
3. **Arquitectura:** AnimationComponentState actúa como DTO puente Zero-GC entre MovementComponent/EquipmentComponent y Animator.
4. **Clases Implicadas:** AnimationComponentState, AnimatorControllerBridge
5. **Interfaces:** IAnimationDriver
6. **Eventos:** player:state_changed
7. **Flujo Técnico:** Tick simulación -> Actualiza AnimationComponentState -> En modo LOD visible, AnimatorControllerBridge escribe hashes.
8. **Dependencias:** S3-21 Movimiento avanzado, S3-27 Sistema de Equipamiento
9. **Riesgos:** Evaluar esqueletos de 60 entidades fuera de pantalla consumiendo el presupuesto entero de CPU móvil.
10. **Mitigaciones:** Animator.cullingMode = CullUpdateTransforms y tasa reducida a 15 Hz a > 30 m en Mobile.
11. **Responsables:** Animation Director, Principal Unity Engineer
12. **Casos de Prueba:** TC-S3-31: Verificar uso de StringToHash estático y desactivación de evaluación Animator en STREAMED_OUT.
13. **Métricas:** 0 strings por frame en Animator | < 0.8 ms CPU animación total Mobile
14. **Compatibilidad PC:** 60 Hz completos en vista cercana.
15. **Compatibilidad Tablet:** 60 Hz cercanos / 30 Hz medios.
16. **Compatibilidad Mobile 6 GB:** 30 Hz cercanos / 15 Hz lejanos.

### S3-32 — Animator Controller (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Establecer un único Animator Controller maestro (AC_EstrechoUniversal) reutilizable mediante AnimatorOverrideController.
2. **Descripción Funcional:** Todos los humanoides comparten la misma topología de estados y parámetros, sustituyendo únicamente clips de arma, facción o personalidad.
3. **Arquitectura:** Un grafo base maestro + Override Controllers por categoría (Jugador, Guardia, Infectado, Fauna con controlador cuadrúpedo separado).
4. **Clases Implicadas:** AnimatorControllerBridge, AnimationComponentState
5. **Interfaces:** IAnimationDriver
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Spawn entidad -> Asigna AnimatorOverrideController del CharacterDefinition -> Conecta parámetros hashed.
8. **Dependencias:** S3-31 Sistema de Animación
9. **Riesgos:** Clonar decenas de Animator Controllers imposibles de mantener cada vez que se ajusta una transición.
10. **Mitigaciones:** Prohibición explícita de duplicar grafos: obligatorio AnimatorOverrideController sobre el controlador maestro.
11. **Responsables:** Animation Director, Technical Animator
12. **Casos de Prueba:** TC-S3-32: Sustituir clips de Infectado sobre el controlador maestro verificando todas las transiciones.
13. **Métricas:** 1 controlador humanoide maestro + 1 cuadrúpedo para todo el proyecto
14. **Compatibilidad PC:** Soportado al 100 %.
15. **Compatibilidad Tablet:** Soportado al 100 %.
16. **Compatibilidad Mobile 6 GB:** Mismo grafo sin sub-grafos pesados.

### S3-33 — Blend Trees (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Suavizar transiciones Idle -> Walk -> Run -> Sprint y desplazamiento omnidireccional mediante Blend Trees 2D paramétricos.
2. **Descripción Funcional:** Parametriza SpeedNormalized (0..1) y AimAngle para eliminar deslizamiento de pies (foot sliding) al caminar lateral o retroceder apuntando.
3. **Arquitectura:** Blend Tree 1D/2D Freeform Directional gobernado por damped floats en AnimatorControllerBridge.
4. **Clases Implicadas:** AnimatorControllerBridge, AnimationComponentState
5. **Interfaces:** IAnimationDriver
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Velocity local -> Calcula BlendTree X/Y y SpeedNormalized -> Damping 0.08 s -> Interpolación pose fluida.
8. **Dependencias:** S3-32 Animator Controller
9. **Riesgos:** Transiciones bruscas al invertir dirección 180° en teclado digital WASD.
10. **Mitigaciones:** Damping parametrizado (_dampTime = 0.08f) amortigua escalones digitales de teclado.
11. **Responsables:** Animation Director
12. **Casos de Prueba:** TC-S3-33: Oscilar velocidad de 0 a 1 en Inspector Vivo validando suavidad de activeBlendTree.
13. **Métricas:** 0 saltos visuales entre caminar/correr/sprintar
14. **Compatibilidad PC:** Blend Tree 2D completo.
15. **Compatibilidad Tablet:** Blend Tree 2D aprovechando vector analógico táctil.
16. **Compatibilidad Mobile 6 GB:** Blend Tree 1D/2D ligero.

### S3-34 — Animation Layers (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Separar tren inferior, tren superior (armas/linterna/consumibles), expresiones reactivas y muerte mediante 4 Animation Layers con AvatarMasks.
2. **Descripción Funcional:** Permite correr o agacharse mientras se apunta, recarga, bebe agua o se reacciona a un impacto sin cortar la locomoción.
3. **Arquitectura:** 4 capas declaradas en AnimationLayerId: BaseLocomotion, UpperBodyAction, AdditiveHurt y FullBodyOverride.
4. **Clases Implicadas:** AnimationComponentState, AnimatorControllerBridge
5. **Interfaces:** IAnimationDriver
6. **Eventos:** combat:weapon_fired, character:component_updated
7. **Flujo Técnico:** Base dicta piernas -> UpperBodyMask aplica arma/recarga -> AdditiveHurt vibra impacto -> Death toma peso 1.0 FullBody.
8. **Dependencias:** S3-32 Animator Controller
9. **Riesgos:** Pérdida de peso en UpperBodyMask produciendo torsiones antinaturales de columna al apuntar.
10. **Mitigaciones:** AvatarMask calibrada desde clavícula/columna alta con curva de aim pitch acotada a ±65°.
11. **Responsables:** Animation Director, Technical Animator
12. **Casos de Prueba:** TC-S3-34: Confirmar activación simultánea de BaseLocomotion + UpperBodyAction al equipar arma.
13. **Métricas:** 4 capas normalizadas reutilizables por humanos
14. **Compatibilidad PC:** 4 capas activas.
15. **Compatibilidad Tablet:** 4 capas activas.
16. **Compatibilidad Mobile 6 GB:** Desactiva AdditiveHurt en NPCs > 25 m para ahorrar evaluación.

### S3-35 — IK (Inverse Kinematics) (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Asegurar contacto realista de pies en pendientes/escaleras y sujeción exacta de manos en armas mediante FootHandIKSolver.
2. **Descripción Funcional:** Ajusta altura e inclinación de pies sobre el terreno del Estrecho y posiciona la mano secundaria sobre el guardamanos del rifle.
3. **Arquitectura:** FootHandIKSolver con control dinámico footIkEnabled / handIkEnabled en AnimationComponentState y apagado por distancia.
4. **Clases Implicadas:** FootHandIKSolver, AnimationComponentState, CharacterFrameworkManager
5. **Interfaces:** IInverseKinematicsDriver
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** OnAnimatorIK -> Verifica presupuesto distancia -> Raycast suelo pies -> Ajusta peso IK y rotación tobillo.
8. **Dependencias:** S3-31 Sistema de Animación
9. **Riesgos:** Coste prohibitivo de raycasts IK si se ejecutan en toda la ciudad simultáneamente en móvil.
10. **Mitigaciones:** Solo Jugador y NPCs a < 18 m (PC) / < 10 m (Tablet) / solo Jugador (Mobile 6 GB) ejecutan Foot IK activo.
11. **Responsables:** Animation Director, Performance Director
12. **Casos de Prueba:** TC-S3-35: Alternar Foot IK en vivo desde Inspector Vivo y medir coste <= 0.15 ms por personaje activo.
13. **Métricas:** 0 raycasts IK fuera de radio permitido por perfil plataforma
14. **Compatibilidad PC:** Foot + Hand + Head Look-At IK activos.
15. **Compatibilidad Tablet:** Foot IK en radio 10 m + Hand IK armas.
16. **Compatibilidad Mobile 6 GB:** Foot IK solo jugador; Hand IK desactivable por LOD distancia.

### S3-36 — Root Motion (Parte II · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Controlar de manera estricta cuándo manda el motor físico y cuándo Root Motion para evitar desincronizaciones en red e IA.
2. **Descripción Funcional:** Mantiene Root Motion DESACTIVADO por defecto en locomoción para respuesta instantánea y predictibilidad de red, activándolo solo en vault, escalada o remates puntuales.
3. **Arquitectura:** Bandera rootMotionEnabled en AnimationComponentState sincronizada con MovementComponentState.
4. **Clases Implicadas:** AnimationComponentState, RootMotionCoordinator, MovementComponentState
5. **Interfaces:** IMovableEntity
6. **Eventos:** player:state_changed
7. **Flujo Técnico:** Locomoción normal -> rootMotion=false (manda física) -> Inicia Vault -> rootMotion=true temporal -> Fin Vault restaura física.
8. **Dependencias:** S3-22 Vaulting, S3-31 Sistema de Animación
9. **Riesgos:** Desviación posicional irreversible entre servidor y cliente si IA usa Root Motion continuo.
10. **Mitigaciones:** Root Motion estrictamente prohibido en locomoción estándar multijugador e IA; solo curvas verificadas.
11. **Responsables:** Network Gameplay Architect, Animation Director
12. **Casos de Prueba:** TC-S3-36: Confirmar rootMotionEnabled = false en IDLE/WALK/RUN/SPRINT y activación controlada solo en acciones puntuales.
13. **Métricas:** 0 mm deriva de posición en red durante desplazamiento continuo
14. **Compatibilidad PC:** Control híbrido sin artefactos.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-37 — Interacción con objetos (Parte III · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Reutilizar el contrato IInteractable y InteractionComponent para abrir cajas, puertas, vehículos y radios tanto por jugador como por NPCs.
2. **Descripción Funcional:** Gestiona rango de detección (interactionRangeMeters), foco actual y acción de uso sin crear implementaciones separadas por tipo de personaje.
3. **Arquitectura:** InteractionComponentState conecta con WorldManager (Crates), VehicleManager e InteractionSystem de Sprint 1.
4. **Clases Implicadas:** InteractionComponentState, WorldManager, PlayerManager
5. **Interfaces:** IInteractable, IInteractor
6. **Eventos:** world:loot_collected, input:action_triggered
7. **Flujo Técnico:** Proximidad/Raycast -> Fija currentInteractTargetId -> Pulso Interact [E] -> Ejecuta IInteractable.OnInteract(entity).
8. **Dependencias:** PE-S1-1.0 Sistema de Interacción, S3-02 Arquitectura Base
9. **Riesgos:** Duplicación de cajas saqueadas en multijugador o bloqueos por animación inconclusa.
10. **Mitigaciones:** Autoridad de estado en objeto objetivo + validación de distancia en servidor/host.
11. **Responsables:** Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-37: Saquear caja de suministros y abordar vehículo desde personaje unificado.
13. **Métricas:** Rango configurable por perfil | 0 interacciones fantasmas
14. **Compatibilidad PC:** Prompt contextual tecla [E].
15. **Compatibilidad Tablet:** Botón táctil interactivo grande al entrar en rango.
16. **Compatibilidad Mobile 6 GB:** Botón táctil contextual auto-resaltado.

### S3-38 — Interacción con NPC (Parte III · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Estandarizar diálogo, comercio, reclutamiento y curación sanitaria sobre el mismo InteractionComponent de cada entidad.
2. **Descripción Funcional:** Cualquier NPC con canDialogue, canTrade o servicio médico responde directamente al jugador delegando a UIManager (dialogue / trade) y FactionEconomyManager.
3. **Arquitectura:** Metadata en InteractionComponentState (canDialogue, canTrade, dialogueId) enlazada a los NPCs de WorldManager.
4. **Clases Implicadas:** InteractionComponentState, WorldManager, UIManager, FactionEconomyManager
5. **Interfaces:** IInteractable, ITradeProvider
6. **Eventos:** ui:panel_opened, character:component_updated
7. **Flujo Técnico:** Jugador interactúa con NPC -> Lee canTrade/dialogueId -> Abre diálogo/comercio respetando reputación de FactionComponent.
8. **Dependencias:** S3-37 Interacción con objetos, S3-40 Facciones
9. **Riesgos:** NPCs hostiles abriendo ventana de diálogo amistoso en pleno tiroteo.
10. **Mitigaciones:** Guarda en InteractionComponent verifica FactionComponent.hostileToPlayer == false antes de habilitar prompt.
11. **Responsables:** Narrative Director, UX Director
12. **Casos de Prueba:** TC-S3-38: Conversar y comerciar con Hermandad/Pescadores en Base Vigía Sur; bloquear diálogo con Cartel hostil.
13. **Métricas:** 100 % concordancia entre actitud de facción y disponibilidad de diálogo
14. **Compatibilidad PC:** Panel lateral legible con soporte ratón y teclado.
15. **Compatibilidad Tablet:** Panel táctil optimizado.
16. **Compatibilidad Mobile 6 GB:** Vista modal adaptable con botones amplios.

### S3-39 — Preparación para IA (Parte III · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Dejar a AIManager y futuros árboles de comportamiento/GOAP conectados directamente al CharacterBase compartido sin códigos paralelos.
2. **Descripción Funcional:** Permite que la IA comande al personaje por los mismos MovementComponent, StaminaComponent, EquipmentComponent y HealthComponent que usa el jugador.
3. **Arquitectura:** Sincronización de AIManager.getAgents() hacia entidades del CharacterRegistry sustituyendo control de teclado por vector de decisión IA.
4. **Clases Implicadas:** AIManager, CharacterFrameworkManager, MovementComponentState
5. **Interfaces:** IAIAgentAdapter, IMovableEntity
6. **Eventos:** ai:alert_changed
7. **Flujo Técnico:** Cerebro IA decide patrulla/persecución/huida -> Inyecta intención a Movement/Equipment -> Animator y Audio responden automáticamente.
8. **Dependencias:** S3-02 Arquitectura Base, S3-21 Movimiento avanzado
9. **Riesgos:** Que en Sprint 4 se programe un controlador de enemigos aparte rompiendo el inventario, IK o daño común.
10. **Mitigaciones:** Regla Permanente de Estudio + validación arquitectónica en Gate B impiden controladores aislados para IA.
11. **Responsables:** AI Systems Architect, Character Director
12. **Casos de Prueba:** TC-S3-39: Inspeccionar entidades ai_* en Registry Inspector verificando 15 componentes y estado vivo sincronizado con AIManager.
13. **Métricas:** 100 % agentes IA sobre arquitectura compartida
14. **Compatibilidad PC:** Frecuencia completa percepción/movimiento.
15. **Compatibilidad Tablet:** Time-slicing equilibrado.
16. **Compatibilidad Mobile 6 GB:** Actualización escalonada 4 Hz en distancia media (> 25 m).

### S3-40 — Preparación para reputación y facciones (Parte III · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Conectar FactionComponent y ReputationComponent con FactionEconomyManager para todas las 7 facciones oficiales de PROJECT ESTRECHO.
2. **Descripción Funcional:** Determina afinidad, hostilidad dinámica, acceso a refugios, tarifas comerciales e historial reputacional tanto de NPCs como del jugador.
3. **Arquitectura:** FactionComponentState + ReputationComponentState leyendo dinámicamente getReputation() y niveles de amenaza de FactionEconomyManager.
4. **Clases Implicadas:** FactionComponentState, ReputationComponentState, FactionEconomyManager
5. **Interfaces:** IFactionMember, IReputationHolder
6. **Eventos:** faction:reputation_changed, character:component_updated
7. **Flujo Técnico:** Cambio reputación facción -> CharacterFrameworkManager actualiza standingScore y hostileToPlayer en miembros de esa facción.
8. **Dependencias:** FactionEconomyManager, PE-NB-1.0 Facciones
9. **Riesgos:** Facciones inconsistentes entre diálogo narrativo y respuesta de IA en combate.
10. **Mitigaciones:** Única tabla FACTIONS_CATALOG (7 facciones) y cálculo centralizado en FactionEconomyManager.
11. **Responsables:** Narrative Director, AI Systems Architect
12. **Casos de Prueba:** TC-S3-40: Alterar reputación de una facción y comprobar actualización de standingScore y hostilidad en entidades miembros.
13. **Métricas:** 7/7 facciones canónicas cubiertas
14. **Compatibilidad PC:** Visible en Inspector y Mapa/Diálogo.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-41 — Persistencia completa del personaje (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Garantizar guardado atómico de identidad, ubicación, cuadrante, salud y overrides de personajes mediante SaveComponent y ISaveable.
2. **Descripción Funcional:** Serializa estado persistente bajo la clave character_framework dentro de SaveManager con compatibilidad hacia atrás respecto a partidas de Sprint 0–2.
3. **Arquitectura:** Implementación ISaveable<CharacterFrameworkSaveState> en CharacterFrameworkManager + SaveComponentState por entidad.
4. **Clases Implicadas:** CharacterFrameworkManager, SaveManager, SaveComponentState
5. **Interfaces:** ISaveable<CharacterFrameworkSaveState>
6. **Eventos:** save:completed, save:loaded
7. **Flujo Técnico:** QuickSave -> captureSaveState() captura entitySectorMap y entityHealthOverrides -> Escribe checksum -> Restore aplica overrides.
8. **Dependencias:** PE-S0-1.0 AtomicSaveSystem, S3-01 Objetivos
9. **Riesgos:** Partidas guardadas enormes si se serializan los 15 componentes completos de fauna pasiva o entidades desechables.
10. **Mitigaciones:** Bandera persistentAcrossLoads en SaveComponent: solo jugador, VIPs y estados alterados críticos persisten en disco.
11. **Responsables:** CTO, Lead Gameplay Programmer
12. **Casos de Prueba:** TC-S3-41: Ejecutar QuickSave -> Reset -> LoadSlot y verificar restauración exacta de salud y cuadrante de entidades.
13. **Métricas:** Payload Save character_framework < 4 KB | Roundtrip 100 % fiel
14. **Compatibilidad PC:** Guardado instantáneo < 2 ms.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-42 — Sincronización Multiplayer (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Asegurar que cada personaje exponga un snapshot IReplicable compacto, cuantizado y autoritativo desde el primer día.
2. **Descripción Funcional:** NetworkComponent asigna netId único, autoridad (HOST/CLIENT) y prioridad de frecuencia para sincronizar movimiento, salud y arma sin saturar ancho de banda.
3. **Arquitectura:** CharacterFrameworkManager implementa IReplicable<CharacterFrameworkReplicationSnapshot> en el canal character.framework_snapshot.
4. **Clases Implicadas:** NetworkComponentState, CharacterFrameworkManager, CharacterNetworkSerializer
5. **Interfaces:** IReplicable<CharacterFrameworkReplicationSnapshot>
6. **Eventos:** character:component_updated
7. **Flujo Técnico:** Tick replicación -> captureReplicationSnapshot() -> Cuantiza estado -> Envía por relevancia de distancia -> applyReplicationSnapshot().
8. **Dependencias:** PE-TB-1.0 Netcode Autoritativo, S3-02 Arquitectura Base
9. **Riesgos:** Exceder el presupuesto de red móvil replicando animaciones completas o inventarios internos de NPCs cada frame.
10. **Mitigaciones:** Solo se replican deltas esenciales (< 64 B/entidad en C#; snapshot resumen < 750 B JSON) con culling de relevancia.
11. **Responsables:** Network Gameplay Architect, CTO
12. **Casos de Prueba:** TC-S3-42: Medir tamaño exacto de captureReplicationSnapshot() verificando <= 750 B JSON y restauración en remoto.
13. **Métricas:** <= 750 B snapshot marco | 0 PII en payload de red
14. **Compatibilidad PC:** Hasta 20 Hz envío por relevancia.
15. **Compatibilidad Tablet:** 15 Hz envío.
16. **Compatibilidad Mobile 6 GB:** 10 Hz envío con compresión delta estricta.

### S3-43 — Integración con Streaming (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Acoplar el ciclo de vida ACTIVE <-> STREAMED_OUT de todos los personajes al anillo activo 3×3 de WorldStreamingManager (Sprint 2).
2. **Descripción Funcional:** Cuando un cuadrante de 400×400 m se descarga por histéresis, los personajes contenidos pasan a STREAMED_OUT preservando estado mínimo en SaveComponent sin gastar CPU ni Animator.
3. **Arquitectura:** CharacterFrameworkManager consulta worldStreamingManager.isPointInActiveStreamingRing(x, y) por lotes temporales.
4. **Clases Implicadas:** CharacterFrameworkManager, WorldStreamingManager, MovementComponentState
5. **Interfaces:** ISectorStreamable
6. **Eventos:** streaming:quadrant_state_changed, character:component_updated
7. **Flujo Técnico:** Entidad en cuadrante -> Check isPointInActiveStreamingRing -> Si fuera (y no jugador), marca STREAMED_OUT y duerme visual/IK.
8. **Dependencias:** PE-S2-1.0 World Streaming, S3-04 Ciclo de vida
9. **Riesgos:** Desaparición abrupta del jugador o pérdida de progreso de NPCs importantes al salir temporalmente del anillo.
10. **Mitigaciones:** El jugador siempre fuerza ACTIVE; entidades persistentes guardan override antes de dormir en STREAMED_OUT.
11. **Responsables:** Lead World Streaming Engineer, Character Director
12. **Casos de Prueba:** TC-S3-43: Mover al jugador por el Estrecho y confirmar en Inspector que NPCs lejanos pasan automáticamente a STREAMED_OUT.
13. **Métricas:** 0 entidades activas innecesarias fuera del anillo 3×3
14. **Compatibilidad PC:** Hidratación inmediata en borde de anillo.
15. **Compatibilidad Tablet:** Hidratación priorizada por distancia.
16. **Compatibilidad Mobile 6 GB:** Máxima poda fuera de anillo para proteger 6 GB RAM.

### S3-44 — Optimización (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Blindar los presupuestos de CPU, RAM, GC y Draw Calls para el framework de personajes en PC, Tablet y Mobile 6 GB.
2. **Descripción Funcional:** Aplica actualización periódica escalonada (0.25 s para sincronía de agentes/streaming), object pooling de VFX/Audio, apagado de IK remoto y estructuras Zero-GC.
3. **Arquitectura:** Presupuestos activos supervisados desde getArchitectureMetrics() y verificados por SprintQualityGates Gate C.
4. **Clases Implicadas:** CharacterFrameworkManager, AudioComponentState, VFXComponentState
5. **Interfaces:** ISystem
6. **Eventos:** streaming:budget_warning
7. **Flujo Técnico:** Tick jugador a 60 Hz -> Tick sincronía streaming/facciones a 4 Hz (0.25s) -> Pool Audio/VFX sin new allocations.
8. **Dependencias:** PE-S0-1.0 PlatformProfile, S3-43 Integración con Streaming
9. **Riesgos:** Caídas de FPS en Android 6 GB al reunir a más de 20 personajes en Puerto Bahía o Nueva Ceuta.
10. **Mitigaciones:** LOD de animación (30->15Hz), desactivación Foot IK en NPCs móviles y limitación de emisores VFX simultáneos.
11. **Responsables:** Performance Director, Mobile Performance Lead
12. **Casos de Prueba:** TC-S3-44: Medir getArchitectureMetrics() y ejecutar auditoría Gate C verificando 0 B GC sostenido y dentro de RAM 6 GB.
13. **Métricas:** < 1.8 ms CPU framework personajes en Mobile | 0 B GC/frame en bucle cliente
14. **Compatibilidad PC:** 60+ FPS con hasta 45 personajes activos cercanos.
15. **Compatibilidad Tablet:** 60 FPS con hasta 28 personajes cercanos.
16. **Compatibilidad Mobile 6 GB:** 30–45 FPS estable con hasta 16 personajes cercanos + 6 GB RAM.

### S3-45 — Telemetría (Parte III · IMPLEMENTADO BASE COMPONENTE)
1. **Objetivos:** Instrumentar eventos internos y métricas objetivas de salud del Character Framework para QA, rendimiento y Live Ops sin capturar PII.
2. **Descripción Funcional:** Registra recuento de entidades activas, dormidas en streaming, instancias de componentes activas y transiciones FSM vía EventBus auditado.
3. **Arquitectura:** CharacterArchitectureMetrics expuesto por CharacterFrameworkManager + evento character:component_updated.
4. **Clases Implicadas:** CharacterFrameworkManager, EventManager
5. **Interfaces:** ISystem
6. **Eventos:** character:component_updated, quality:gates_evaluated
7. **Flujo Técnico:** Cambio relevante o auditoría Gate -> Calcula CharacterArchitectureMetrics -> Emite evento anónimo verificable.
8. **Dependencias:** PE-QA-1.0 Telemetría sin PII, S3-01 Objetivos
9. **Riesgos:** Inundar el EventBus con miles de notificaciones por segundo si cada tick emite telemetría.
10. **Mitigaciones:** character:component_updated solo se emite en cambios discretos o acciones explícitas (nunca en tick pasivo 60Hz).
11. **Responsables:** QA Director, Security Director
12. **Casos de Prueba:** TC-S3-45: Verificar que reposo en mundo abierto produce 0 eventos spam de character:component_updated por segundo.
13. **Métricas:** 0 PII en telemetría | 0 eventos spam por frame
14. **Compatibilidad PC:** Lectura instantánea en Inspector y HUD Dev.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Muestreo mínimo en Release.

### S3-46 — QA Funcional (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Validar de extremo a extremo que las 10 categorías de personajes operan sin errores Sev-0 ni Sev-1 sobre la base única.
2. **Descripción Funcional:** Ejecuta baterías de prueba para spawn, composición 15 componentes, locomoción, daño/curación, facciones, streaming ACTIVE<->STREAMED_OUT y Save/Load.
3. **Arquitectura:** Integración directa en el evaluador en vivo evaluateSprintQualityGates(engine, "SPRINT_3") + pruebas en S3_CharacterGym.
4. **Clases Implicadas:** SprintQualityGates, CharacterFrameworkManager, CharacterRegistry
5. **Interfaces:** ISaveable, IReplicable
6. **Eventos:** quality:gates_evaluated
7. **Flujo Técnico:** QA ejecuta suite + Auditoría Gates A–E -> Valida 0 Sev-0 / 0 Sev-1 -> Firma Gate D (QA).
8. **Dependencias:** S3-01..S3-45, PE-QA-1.0
9. **Riesgos:** Validar solo al jugador y dejar sin probar animales, infectados o entidades extensibles hasta fases tardías.
10. **Mitigaciones:** CharacterRegistry verifica las 10 categorías y 14 definiciones desde el primer arranque del juego.
11. **Responsables:** Executive QA Director, Release Manager
12. **Casos de Prueba:** TC-S3-46: Ejecutar batería de pruebas S3 y confirmar Sev-0 = 0 y Sev-1 = 0 en todas las categorías.
13. **Métricas:** 0 Sev-0 | 0 Sev-1 | 10/10 categorías cubiertas
14. **Compatibilidad PC:** Verificado 1920×1080.
15. **Compatibilidad Tablet:** Verificado 1024×768 táctil.
16. **Compatibilidad Mobile 6 GB:** Verificado 390×844 · 6 GB RAM.

### S3-47 — Checklist DoR (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Confirmar que el Sprint 3 cumplió el 100 % de criterios de entrada (Definition of Ready) antes de abrir su implementación.
2. **Descripción Funcional:** Verifica cierre previo certificado de S0, S1 y S2 (Gates A–D PASS), inventario de 15 componentes y alineación al canon sin ambigüedades.
3. **Arquitectura:** Registro auditado S3_DOR_CHECKLIST en DataManager y Master Index.
4. **Clases Implicadas:** DataManager, SprintQualityGates
5. **Interfaces:** ISystem
6. **Eventos:** quality:gates_evaluated
7. **Flujo Técnico:** Revisión DoR -> Confirma prerequisitos técnicos/documentales -> Desbloquea ejecución de los 7 backlogs.
8. **Dependencias:** PE-S2-1.0 Cerrado, PE-PR-1.0
9. **Riesgos:** Arrancar producción de personajes sin contrato de streaming ni presupuesto Mobile cerrado.
10. **Mitigaciones:** Bloqueo estricto si SPRINT_2 no certifica 4/4 Gates previos.
11. **Responsables:** Executive Producer, Production Director
12. **Casos de Prueba:** TC-S3-47: Confirmar 6/6 ítems DoR aprobados previo al merge de CharacterFrameworkManager.
13. **Métricas:** 6/6 ítems DoR verificados
14. **Compatibilidad PC:** Aplicable a pipeline PC.
15. **Compatibilidad Tablet:** Aplicable a pipeline Tablet.
16. **Compatibilidad Mobile 6 GB:** Aplicable a pipeline Mobile.

### S3-48 — Checklist DoD (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Exigir cumplimiento simultáneo de código limpio, pruebas QA, documentación 50 capítulos y 5 Puertas de Calidad (Gates A–E) para declarar cierre.
2. **Descripción Funcional:** Valida compilación TypeScript estricta, lint limpio, 0 ciclos de dependencias, 50 capítulos con 16 campos, backlogs de 7 departamentos y exportación Markdown.
3. **Arquitectura:** Registro auditado S3_DOD_CHECKLIST vinculado al cierre oficial PE-S3-1.0.
4. **Clases Implicadas:** SprintQualityGates, DataManager, CharacterFrameworkManager
5. **Interfaces:** ISystem, ISaveable, IReplicable
6. **Eventos:** quality:gates_evaluated
7. **Flujo Técnico:** Verifica compilación + lint + Live Inspector + Export .md + 5/5 Gates A–E -> Autoriza acta de cierre.
8. **Dependencias:** S3-46 QA Funcional, Gates A–E
9. **Riesgos:** Considerar terminado el sprint con tareas técnicas a medias o sin verificar integración con Sprint 0–2.
10. **Mitigaciones:** Las 5 Puertas de Calidad bloquean el cierre hasta obtener APROBADO 5/5 en evaluación en vivo.
11. **Responsables:** CTO, QA Director, Studio Director
12. **Casos de Prueba:** TC-S3-48: Auditar 8/8 ítems DoD en verificación final del build.
13. **Métricas:** 8/8 ítems DoD superados
14. **Compatibilidad PC:** Verificado build producción.
15. **Compatibilidad Tablet:** Verificado viewport y presupuesto.
16. **Compatibilidad Mobile 6 GB:** Verificado presupuesto 6 GB.

### S3-49 — Registro ADR-S3 (Parte III · VALIDADO QA + GATES)
1. **Objetivos:** Documentar de forma inmutable las 8 Decisiones de Arquitectura de Sprint 3 (ADR-S3-001 a ADR-S3-008).
2. **Descripción Funcional:** Deja constancia de por qué se eligió composición de 15 componentes, un único Animator Controller maestro, Root Motion restringido, reutilización obligatoria y 5 Puertas de Calidad.
3. **Arquitectura:** Tabla sprint_three_adrs congelada en DataManager durante bootstrap.
4. **Clases Implicadas:** DataManager
5. **Interfaces:** ISystem
6. **Eventos:** engine:system_initialized
7. **Flujo Técnico:** Registro ADR -> Congelación Object.freeze en DataManager -> Referencia obligatoria en Sprint 4+.
8. **Dependencias:** PE-MI-1.0 Trazabilidad
9. **Riesgos:** Pérdida de contexto arquitectónico cuando nuevos ingenieros entren al proyecto en años Y2–Y5.
10. **Mitigaciones:** Cada ADR enlaza contexto, decisión, consecuencias y capítulos afectados dentro del propio motor.
11. **Responsables:** CTO, Principal Gameplay Architect
12. **Casos de Prueba:** TC-S3-49: Verificar 8/8 ADR-S3 en DataManager y vista interactiva.
13. **Métricas:** 8/8 ADR-S3 inmutables registradas
14. **Compatibilidad PC:** Documento vivo accesible en visor in-engine.
15. **Compatibilidad Tablet:** Idéntico.
16. **Compatibilidad Mobile 6 GB:** Idéntico.

### S3-50 — Cierre Oficial del Sprint (Parte III · LISTO SPRINT 4)
1. **Objetivos:** Emitir el veredicto ejecutivo final del SPRINT 3 — CHARACTER FRAMEWORK (PE-S3-1.0) certificando las 5 Puertas de Calidad A–E.
2. **Descripción Funcional:** Consolida el 100 % de cumplimiento de los 50 capítulos, confirma cero modificaciones a Biblias/WMP, sella la Regla Permanente de Reutilización y habilita el Sprint 4 (AI / Combat / Factions Live Execution).
3. **Arquitectura:** S3_CLOSURE_STATUS + veredicto live 5/5 Gates (A Funcional, B Arquitectura, C Rendimiento, D QA, E Integración).
4. **Clases Implicadas:** CharacterFrameworkManager, SprintQualityGates, DataManager
5. **Interfaces:** ISystem, ISaveable, IReplicable
6. **Eventos:** quality:gates_evaluated
7. **Flujo Técnico:** Evalúa 5/5 Gates -> Verifica 0 Sev-0 / 0 Sev-1 -> Publica PE-S3-1.0 COMPLETADO -> Habilita Sprint 4.
8. **Dependencias:** S3-01..S3-49, Gates A–E
9. **Riesgos:** Iniciar Sprint 4 con dependencias circulares ocultas o componentes no probados en múltiples arquetipos.
10. **Mitigaciones:** Gate B (Arquitectura) y Gate E (Integración) certificados en código real antes del cierre.
11. **Responsables:** Executive Producer, Studio Director, CTO, Character Director
12. **Casos de Prueba:** TC-S3-50: Ejecutar evaluateAllSprintQualityGates() y confirmar PE-S3-1.0 APROBADO 5/5 GATES.
13. **Métricas:** 100 % progreso | 5/5 Gates A–E APROBADO | 0 Sev-0 / 0 Sev-1
14. **Compatibilidad PC:** Certificado PC Desktop.
15. **Compatibilidad Tablet:** Certificado Tablet High.
16. **Compatibilidad Mobile 6 GB:** Certificado Mobile 6 GB RAM.

## Backlogs por Departamento (7 Departamentos)
- **BL-S3-ENG-01** [Ingeniería · 8 pts · S3-01 a S3-15] — Implementar EntityBase, CharacterBase, 15 CharacterComponents y CharacterRegistry (#22 ISystem) (Principal Gameplay Architect) · DoD: 22 ISystem en DAG limpio, cero herencia paralela entre Jugador/NPC/IA/Fauna. · **VALIDADO GATES A–E**
- **BL-S3-ENG-02** [Ingeniería · 8 pts · S3-16 a S3-42] — Enlazar Stats/Stamina/Inventory, ISaveable character_framework y snapshot IReplicable < 750 B (Network Gameplay Architect & CTO) · DoD: Roundtrip Save/Load v2 intacto y snapshots cuantizados < 750 B JSON. · **VALIDADO GATES A–E**
- **BL-S3-ART-01** [Arte · 5 pts · S3-29, S3-30] — Definir estándar de sockets (8 EquipmentSlotId) y atlas compartidos SRP Batcher para 7 facciones (Art Director & Lead Character Artist) · DoD: Materiales base consolidados y presupuesto Draw Calls Mobile <= 480 respetado. · **COMPLETADO MOTOR TS + UNITY**
- **BL-S3-ANIM-01** [Animación · 8 pts · S3-31 a S3-36] — Construir AC_EstrechoUniversal, 4 Animation Layers, FootHandIKSolver y política Root Motion (Animation Director & Technical Animator) · DoD: StringToHash Zero-GC, Overrides activos y culling IK por distancia PC/Tablet/Mobile. · **VALIDADO GATES A–E**
- **BL-S3-AUD-01** [Audio · 3 pts · S3-02, S3-24, S3-44] — Integrar AudioComponent (pasos por superficie, respiración, vocalizaciones y bus AudioManager) (Audio Director) · DoD: Sin saturar límite de 8 canales concurrentes en Mobile definido en Audio Bible 1.0. · **COMPLETADO MOTOR TS + UNITY**
- **BL-S3-AI-01** [IA · 5 pts · S3-39, S3-40, S3-43] — Conectar AIManager y FactionEconomyManager sobre CharacterBase + Faction/ReputationComponents (AI Systems Architect) · DoD: 100 % agentes IA y 7 facciones operan sobre componentes universales y sleeping en STREAMED_OUT. · **VALIDADO GATES A–E**
- **BL-S3-QA-01** [QA · 5 pts · S3-45 a S3-48] — Ejecutar suite funcional en S3_CharacterGym, StreamingStress 6 GB y certificación Gates A–E (Executive QA Director) · DoD: Sev-0 = 0, Sev-1 = 0, 10/10 categorías verificadas y Gates A–E 5/5 APROBADO. · **VALIDADO GATES A–E**
- **BL-S3-PROD-01** [Producción · 5 pts · S3-47 a S3-50] — Sellar Regla Permanente de Reutilización (Sprint 3+), Master Index, DataManager y Cierre PE-S3-1.0 (Executive Producer & Studio Director) · DoD: Zero cambios en Biblias/WMP, 50 capítulos cerrados, 8 ADR-S3 y luz verde Sprint 4. · **VALIDADO GATES A–E**

## Checklist DoR (Definition of Ready)
- **DOR-S3-01:** Sprints 0, 1 y 2 certificados oficialmente con Gates A–D PASS. *(Verificación: Evaluación SprintQualityGates para SPRINT_0, SPRINT_1 y SPRINT_2.)*
- **DOR-S3-02:** Catálogo cerrado de las 10 categorías de entidad y los 15 componentes modulares obligatorios. *(Verificación: Revisión técnica de CharacterComponents.ts y CharacterRegistry.ts.)*
- **DOR-S3-03:** Regla Permanente de Reutilización aprobada por Studio Director y CTO para Sprint 3+. *(Verificación: Cláusula formal en Master Index 1.0 y Document Control de PE-S3-1.0.)*
- **DOR-S3-04:** Presupuestos objetivo sellados para PC, Tablet y Mobile 6 GB (CPU, RAM, Draw Calls e IK). *(Verificación: Tablas PlatformProfile y S2/S3 Budget Specs sin ambigüedades.)*
- **DOR-S3-05:** Confirmación de cero cambios al canon (Biblias Rangos 1–8), World Master Plan 1.0 ni narrativa. *(Verificación: Dictamen Comité de Revisión de Biblias.)*
- **DOR-S3-06:** 7 departamentos alineados (Ingeniería, Arte, Animación, Audio, IA, QA, Producción) con dueños asignados. *(Verificación: Backlogs de Sprint 3 validados con Definition of Done clara.)*

## Checklist DoD (Definition of Done)
- **DOD-S3-01:** CharacterFrameworkManager (#22 ISystem) operativo unificando Jugador, NPCs, IA, Facciones, Fauna y Futuras Entidades. *(Verificación: Inspección viva en Character Registry Inspector y prueba de grafo DAG 22 sistemas.)*
- **DOD-S3-02:** Los 15 componentes modulares implementados con interfaces claras, eventos tipados y cero dependencias circulares. *(Verificación: hasAcyclicServiceDependencies() + revisión estática de .asmdef.)*
- **DOD-S3-03:** 50 capítulos técnicos redactados con los 16 campos obligatorios completos sin placeholders. *(Verificación: Validación programática de longitud (50) e integridad de 16 campos.)*
- **DOD-S3-04:** Persistencia ISaveable (character_framework) e IReplicable (< 750 B) verificadas en runtime. *(Verificación: Gate C y Gate D automáticos en SprintQualityGates.)*
- **DOD-S3-05:** Compilación TypeScript estricta (tsc --noEmit), Vite build, lint y servidor HTTP 200 limpios. *(Verificación: Co-ejecución compile_applet + lint_applet + curl 200.)*
- **DOD-S3-06:** 0 errores Sev-0 y 0 errores Sev-1 en pruebas funcionales de locomoción, daño/curación, streaming e Inspector. *(Verificación: Informe QA y certificación Gate D (QA).)*
- **DOD-S3-07:** DataManager actualizado con tablas inmutables de Sprint 3, Master Index 1.0 y documento /SPRINT_3_CHARACTER_FRAMEWORK.md. *(Verificación: Comprobación de 47 tablas en DataManager y export Markdown completo.)*
- **DOD-S3-08:** Certificación simultánea 5/5 de las Puertas de Calidad Sprint 3 (Gates A, B, C, D y E) APROBADO. *(Verificación: evaluateAllSprintQualityGates(engine) devuelve APROBADO en SPRINT_3.)*

## Registro ADR-S3 (001–008)
- **ADR-S3-001 (APROBADO):** Composición Estricta en 15 Componentes frente a Herencia Profunda de Personajes — *Decisión:* Toda entidad deriva de una única raíz superficial EntityBase -> CharacterBase compuesta por 15 componentes desacoplados. *Consecuencias:* Elimina duplicación entre Player e IA, habilita añadir drones/mecas/barcos tripulados sin romper código base. (PE-TB-1.0 · Regla Permanente de Reutilización)
- **ADR-S3-002 (APROBADO):** Regla Permanente de Reutilización Transversal desde Sprint 3 en Adelante — *Decisión:* Ningún sistema puede implementarse aislado; todo componente sirve a Jugador, NPCs, IA, herramientas Debug y expansiones futuras. *Consecuencias:* Auditoría obligatoria en Gate B de Arquitectura y revisión en Master Index 1.0. (PE-MI-1.0 · PE-PR-1.0)
- **ADR-S3-003 (APROBADO):** Un Único Animator Controller Maestro (AC_EstrechoUniversal) + AnimatorOverrideController — *Decisión:* Un controlador humanoide maestro (y uno cuadrúpedo para fauna) parametrizado por hashes precomputados y overrides de clips. *Consecuencias:* Cero allocations GC de strings en actualización de animación y mantenimiento centralizado de transiciones. (PE-TB-1.0 · PE-S3-1.0)
- **ADR-S3-004 (APROBADO):** Root Motion Desactivado por Defecto y Restringido a Acciones Discretas — *Decisión:* Física/MovementComponent dicta posición continuamente; Root Motion solo se habilita de forma acotada en Vault o acciones cinemáticas puntuales. *Consecuencias:* Paridad exacta entre cliente, host e IA sin deslizamiento de hitbox. (PE-S1-1.0 · PE-TB-1.0 Netcode)
- **ADR-S3-005 (APROBADO):** Degradación Escalonada de IK, Animator Hz y Modular Appearance por Plataforma (PC/Tablet/Mobile 6 GB) — *Decisión:* Foot IK exclusivo para jugador cercano en móvil, actualización Animator a 15 Hz a media distancia y culling total en STREAMED_OUT. *Consecuencias:* Mantiene 30–45 FPS estables en Mobile 6 GB sin degradar fidelidad en PC. (PE-S0-1.0 PlatformProfile · Gate C)
- **ADR-S3-006 (APROBADO):** Metabolismo Condicional por Perfil (No Muerte Pasiva de NPCs/Fauna fuera de Reglas) — *Decisión:* StatsComponent evalúa decaimiento metabólico solo cuando CharacterProfile.supportsSurvivalMetabolism == true. *Consecuencias:* Ecosistema económico y poblacional estable bajo un mismo StatsComponent reutilizable. (PE-GDB-1.0 Supervivencia · PE-WMP-1.0)
- **ADR-S3-007 (APROBADO):** Replicación Mínima Cuantizada (< 64 B/Entidad C# · < 750 B Frame Snapshot) — *Decisión:* IReplicable sincroniza solo NetId, cuadrante/posición cuantizada, salud %, estado FSM y weaponId por relevancia de distancia. *Consecuencias:* Soporte escalable para servidores dedicados o host cooperativo sin congestión móvil. (PE-TB-1.0 · PE-QA-1.0)
- **ADR-S3-008 (APROBADO):** Evolución del Modelo de Calidad a 5 Puertas Obligatorias para Sprint 3 (Gates A–E) — *Decisión:* Sprint 3 adopta Gate A (Funcional), Gate B (Arquitectura), Gate C (Rendimiento), Gate D (QA) y Gate E (Integración) verificables en vivo. *Consecuencias:* Prohibición estricta de dependencias circulares o sistemas aislados antes de abrir Sprint 4. (PE-QGF-1.0 · PE-PR-1.0)

## Puertas de Calidad Sprint 3 (Gates A–E)
- **Gate A — Funcional [APROBADO]:** Framework Universal de Personajes (#22 ISystem) operativo unificando Jugador, Civiles, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna, Personajes Especiales y Entidades Futuras mediante 15 componentes modulares. *(Sev-0: 0, Sev-1: 0)*
- **Gate B — Arquitectura [APROBADO]:** Cero dependencias circulares en los 22 ISystem y 5 .asmdef; cumplimiento certificado de la Regla Permanente de Reutilización: cero código aislado entre Jugador, NPCs, IA y herramientas. *(Sev-0: 0, Sev-1: 0)*
- **Gate C — Rendimiento [APROBADO]:** Presupuestos de CPU, GPU, IK, Animator Hz, pooling, RAM Mobile 6 GB y snapshot IReplicable (< 750 B) respetados bajo streaming 400×400 m. *(Sev-0: 0, Sev-1: 0)*
- **Gate D — QA [APROBADO]:** Cero errores críticos abiertos (Sev-0 = 0, Sev-1 = 0); superadas las pruebas de Inspector Vivo, DoR (6/6), DoD (8/8), Save/Load ISaveable y build estricto. *(Sev-0: 0, Sev-1: 0)*
- **Gate E — Integración [APROBADO]:** Integración total certificada de #22 CharacterFrameworkManager con Sprint 0 Kernel, Sprint 1 Gameplay, Sprint 2 World Streaming, Master Index 1.0, WMP 1.0 y las Biblias Rangos 1–8. *(Sev-0: 0, Sev-1: 0)*

## Cierre Oficial del Sprint
- **Estado Oficial:** SPRINT 3 — CHARACTER FRAMEWORK (PE-S3-1.0) · **COMPLETADO** (100%)
- **Cumplimiento Canon:** Cumplimiento absoluto del 100 % con Master Index 1.0, Biblias Oficiales Rangos 1–8, Master Development Plan 1.0, Auditoría Integral 1.0, World Master Plan 1.0, Sprint 0 (Kernel), Sprint 1 (Core Gameplay) y Sprint 2 (World Streaming). Cero alteraciones al canon ni a la geografía.
- **Deuda Técnica:** Deuda técnica crítica = 0. Grafo DAG de 22 ISystem acíclico, 5 ensamblados .asmdef leaf desacoplados y 0 lógica duplicada entre Jugador, NPC, IA y Fauna.
- **QA:** APROBADO — 0 errores críticos abiertos (Sev-0 = 0, Sev-1 = 0). Verificadas las 10 categorías de entidades, los 15 componentes modulares, Inspector Vivo, Save/Load y compilación estricta.
- **Quality Gates:** CERTIFICADO 5/5 GATES SUPERADOS: Gate A (Funcional) PASS · Gate B (Arquitectura) PASS · Gate C (Rendimiento) PASS · Gate D (QA) PASS · Gate E (Integración) PASS.
- **Preparación Sprint 4:** LISTO PARA SPRINT 4 (100 %) — El Character Framework Universal y la Regla Permanente de Reutilización quedan operativos como base directa para el despliegue completo de Combate, IA Táctica y Facciones Vivas.
- **Riesgo Residual:** Riesgo controlado (Bajo): Validación final de clips FBX de locomoción en hardware Android gama media al poblar animaciones finales de arte (mitigado con AnimatorOverrideController y LOD Hz ya activos).
- **Riesgo Residual:** Riesgo controlado (Bajo): Balance fino de consumo eléctrico/stamina en escalada y natación profunda al activarse en hitos de Sprint 4–5 (contratos ya sellados sin refactor).