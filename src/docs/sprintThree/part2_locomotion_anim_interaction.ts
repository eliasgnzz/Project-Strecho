import {
  SprintThreeAssetSpec,
  SprintThreeChapter,
  SprintThreeContractSnippet,
} from './types';

export const S3_MORE_CSHARP_CONTRACTS: readonly SprintThreeContractSnippet[] = [
  {
    id: 's3_cs_anim_bridge',
    title: 'AnimatorControllerBridge.cs — Sincronización Parameter Hashing, Blend Trees y Capas',
    filePath: 'Assets/_Project/Scripts/Characters/Animation/AnimatorControllerBridge.cs',
    category: 'Animation',
    summary:
      'Convierte MovementComponentState y EquipmentComponentState en hashes Animator precomputados sin allocations (Zero-GC), gobernando Base Locomotion, UpperBody (armas/consumo), Hurt y Death.',
    codeCSharp: `using UnityEngine;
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
}`,
  },
  {
    id: 's3_cs_ik_solver',
    title: 'FootHandIKSolver.cs — Inverse Kinematics Modular y Culling por Plataforma',
    filePath: 'Assets/_Project/Scripts/Characters/Animation/FootHandIKSolver.cs',
    category: 'Animation',
    summary:
      'Resuelve IK de pies sobre pendientes y acantilados del Estrecho y Hand IK en armas/volantes, con degradación escalonada por presupuesto LOD y plataforma (PC/Tablet/Mobile 6 GB).',
    codeCSharp: `using UnityEngine;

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
}`,
  },
  {
    id: 's3_cs_net_serializer',
    title: 'CharacterNetworkSerializer.cs — Snapshots IReplicable Compactos y Cuantizados',
    filePath: 'Assets/_Project/Scripts/Characters/Network/CharacterNetworkSerializer.cs',
    category: 'Network',
    summary:
      'Serializa exclusivamente deltas esenciales (NetId, cuadrante, posición cuantizada, ángulo de mira, Health/MovementState, weaponSlot) respetando el tope < 64 B/entidad en red.',
    codeCSharp: `using Estrecho.SharedContracts;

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
}`,
  },
];

export const S3_ASSETS_AND_TOOLS: readonly SprintThreeAssetSpec[] = [
  {
    id: 's3_asset_so_profiles',
    kind: 'ScriptableObject',
    assetName: 'SO_CharProfile_Player / SO_CharProfile_Civilian / SO_CharProfile_Military / SO_CharProfile_Infected / SO_CharProfile_Fauna',
    folderOrShortcut: 'Assets/_Project/ScriptableObjects/Characters/Profiles/',
    details: 'Configuraciones inmutables de metabolismo, velocidades, inventario y flags de red por arquetipo (10 perfiles base).',
    purpose: 'Evita duplicar prefabs y permite balancear arquetipos sin recompilar C#.',
  },
  {
    id: 's3_asset_so_definitions',
    kind: 'ScriptableObject',
    assetName: 'SO_CharDef_Catalina / SO_CharDef_Guardia / SO_CharDef_Raider / SO_CharDef_Colossus / SO_CharDef_ExtensibleY5',
    folderOrShortcut: 'Assets/_Project/ScriptableObjects/Characters/Definitions/',
    details: 'Catálogo de 14 definiciones canónicas de personaje vinculadas a facciones de PE-WMP-1.0 y PE-NB-1.0.',
    purpose: 'Alimentan tanto CharacterRegistry de Runtime como Spawners de WorldStreamingManager.',
  },
  {
    id: 's3_asset_so_loco_anim',
    kind: 'ScriptableObject',
    assetName: 'SO_LocomotionStates_Default · SO_AnimationLayers_Matrix',
    folderOrShortcut: 'Assets/_Project/ScriptableObjects/Characters/Locomotion/',
    details: 'Curvas de aceleración, costos de resistencia por salto/vault/escalada y matriz de pesos UpperBody/IK.',
    purpose: 'Unifica respuesta física entre PC Teclado/Ratón y controles táctiles Mobile/Tablet.',
  },
  {
    id: 's3_asset_prefab_universal',
    kind: 'Prefab',
    assetName: 'PF_CharacterUniversalRoot.prefab',
    folderOrShortcut: 'Assets/_Project/Prefabs/Characters/PF_CharacterUniversalRoot.prefab',
    details: 'Prefab raíz único con EntityBase, CharacterBase, Animator, FootHandIKSolver y los 15 slots de componente configurables.',
    purpose: 'Garantiza que Jugador, NPC, Policía, Militar, Infectado y Fauna compartan ciclo de vida y pooling.',
  },
  {
    id: 's3_asset_prefab_variants',
    kind: 'Prefab',
    assetName: 'PF_Player_Main · PF_NPC_Trader · PF_NPC_Military · PF_Enemy_Infected · PF_Fauna_Base (Prefab Variants)',
    folderOrShortcut: 'Assets/_Project/Prefabs/Characters/Variants/',
    details: 'Variantes ligeras que únicamente sobreescriben SO_CharProfile, malla modular e hitboxes.',
    purpose: 'Cero divergencia estructural: cualquier fix en PF_CharacterUniversalRoot propaga al 100 % del reparto.',
  },
  {
    id: 's3_asset_scene_gym',
    kind: 'TestScene',
    assetName: 'S3_CharacterGym.unity',
    folderOrShortcut: 'Assets/_Project/Scenes/Dev/S3_CharacterGym.unity',
    details: 'Escena de laboratorio con rampas 15°–45° (Foot IK), muros 1.1m (Vault), agua superficial (Natación) y galería de las 10 categorías.',
    purpose: 'Permite QA funcional aislada de locomoción, estados, inventario, equipo e IK antes de entrar al mundo abierto.',
  },
  {
    id: 's3_asset_scene_stress',
    kind: 'TestScene',
    assetName: 'S3_CharacterStreamingStress.unity',
    folderOrShortcut: 'Assets/_Project/Scenes/Dev/S3_CharacterStreamingStress.unity',
    details: 'Escena de estrés con 64 entidades cruzando fronteras de cuadrantes 400×400 m y validando pooling bajo tope Mobile 6 GB.',
    purpose: 'Certifica Gate C (Rendimiento) y Gate E (Integración Sprint 2) con 0 B GC sostenido.',
  },
  {
    id: 's3_asset_tool_inspector',
    kind: 'DebugTool',
    assetName: 'CharacterInspectorWindow & Live Web Registry Inspector',
    folderOrShortcut: 'Window > Project Estrecho > Character Inspector / Pestaña "Inspector Vivo"',
    details: 'Inspecciona en tiempo real los 15 componentes de cualquier entidad, permite forzar estados FSM, alternar Foot IK y probar curación.',
    purpose: 'Acelera depuración de ingeniería, animación, IA y QA cumpliendo la regla de reutilización en herramientas internas.',
  },
  {
    id: 's3_asset_tool_spawner',
    kind: 'DebugTool',
    assetName: 'CharacterStressSpawner (PE_DEV_TOOLS)',
    folderOrShortcut: 'Tools > Estrecho Dev > Spawn Character Batch',
    details: 'Genera oleadas controladas de NPCs/Infectados/Fauna para medir presupuesto CPU/RAM/Red en vivo; excluido en builds Release.',
    purpose: 'Detecta cuellos de botella de IK, Animator o NetworkSnapshot antes de Merge a main.',
  },
];

export const S3_PART2_CHAPTERS: readonly SprintThreeChapter[] = [
  {
    id: 's3_18',
    number: 18,
    code: 'S3-18',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Sed',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Gestionar hidratación dentro de StatsComponent compartiendo reglas con PE-GDB-1.0 y PlayerManager.',
    ],
    functionalDescription:
      'Desciende de forma continua según actividad física (sprint incrementa consumo) en entidades con metabolismo activo y se repone con bebidas.',
    architecture: 'Campo thirst [0..100] en StatsComponentState acoplado a MovementComponentState para penalizar sprint prolongado.',
    involvedClasses: ['StatsComponentState', 'PlayerManager', 'CharacterFrameworkManager'],
    interfaces: ['ISurvivalMetabolism'],
    events: ['player:vitals_changed'],
    technicalFlow: ['Tick metabolismo -> Aplica factor calor/sprint -> Baja thirst -> Si == 0 drena salud.'],
    dependencies: ['S3-17 Hambre'],
    risks: ['Desincronización entre HUD de Sprint 1 y StatsComponent de Sprint 3.'],
    mitigations: ['Sincronización unidireccional desde PlayerManager hacia CharacterFrameworkManager en cada tick.'],
    owners: ['Gameplay Systems Designer', 'Lead Gameplay Programmer'],
    testCases: ['TC-S3-18: Consumir agua y verificar restauración síncrona en HUD y Character Registry Inspector.'],
    metrics: ['0 ms desviación entre HUD y StatsComponent'],
    pcCompatibility: 'Lectura exacta en HUD 2.5 Hz.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_19',
    number: 19,
    code: 'S3-19',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Fatiga',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Modelar cansancio acumulado por esfuerzo continuo y falta de descanso para preparar mecánicas de resistencia y combate.',
    ],
    functionalDescription:
      'Calcula un índice de fatiga (0..100) que modula la velocidad máxima de recuperación de StaminaComponent.',
    architecture: 'Propiedad fatigue en StatsComponentState ligada a ciclos de sueño/refugio y consumo sostenido de stamina.',
    involvedClasses: ['StatsComponentState', 'StaminaComponentState', 'CharacterFrameworkManager'],
    interfaces: ['IStaminaConsumer'],
    events: ['character:component_updated'],
    technicalFlow: ['Uso intensivo stamina -> Sube fatigue -> Reduce tope efectivo recuperación -> Descanso restaura.'],
    dependencies: ['S3-16 Resistencia', 'S3-18 Sed'],
    risks: ['Penalización punitiva que bloquee al jugador sin posibilidad de desplazarse.'],
    mitigations: ['Caminar lento siempre permanece exento de bloqueo por fatiga o stamina agotada.'],
    owners: ['Character Director'],
    testCases: ['TC-S3-19: Verificar que caminar sigue operativo aunque fatiga alcance 95 %.'],
    metrics: ['0 bloqueos suaves de desplazamiento base'],
    pcCompatibility: 'Cálculo continuo cada tick.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_20',
    number: 20,
    code: 'S3-20',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Peso transportado',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Conectar la carga de InventoryComponent y EquipmentComponent con la movilidad real del personaje sin duplicar reglas.',
    ],
    functionalDescription:
      'Evalúa carryWeightKg frente a maxCarryWeightKg (45 kg en Operador base) reduciendo velocidad de sprint y aumentando consumo de stamina al sobrecargarse.',
    architecture: 'Sincronización directa desde InventoryManager.getTotalWeightKg() a StatsComponentState y MovementComponentState.',
    involvedClasses: ['InventoryManager', 'StatsComponentState', 'MovementComponentState'],
    interfaces: ['IEncumbranceProvider'],
    events: ['inventory:changed'],
    technicalFlow: ['Cambio inventario -> Recalcula kg -> Actualiza carryWeightKg -> Ajusta factor velocidad en MovementComponent.'],
    dependencies: ['S3-28 Inventario del personaje'],
    risks: ['Cálculo de peso O(n) cada frame generando latencia al tener decenas de NPCs.'],
    mitigations: ['Caché sucia recalculada exclusivamente al dispararse inventory:changed.'],
    owners: ['Lead Gameplay Programmer'],
    testCases: ['TC-S3-20: Superar 45 kg en mochila y validar flag de sobrecarga sin costo CPU por frame.'],
    metrics: ['0 recalculaciones en frames sin cambio de inventario'],
    pcCompatibility: 'Actualización inmediata en Inventario y Status.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_21',
    number: 21,
    code: 'S3-21',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Movimiento avanzado',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Unificar locomoción 3D/2.5D con aceleración, inercia, rotación suave de mira, agachado y transición de postura bajo MovementComponent.',
    ],
    functionalDescription:
      'Soporta IDLE, WALK, RUN, SPRINT, CROUCH, JUMP, VAULT, SWIMMING y DEAD con parametrización por perfil para humanos y cuadrúpedos.',
    architecture: 'MovementComponentState alimenta tanto a PlayerManager (input directo) como a AIManager (steering vector) compartiendo reglas de colisión.',
    involvedClasses: ['MovementComponentState', 'PlayerManager', 'AIManager', 'CharacterFrameworkManager'],
    interfaces: ['IMovableEntity'],
    events: ['player:state_changed', 'character:component_updated'],
    technicalFlow: ['Vector entrada/IA -> Aplica multiplicador agachado/peso -> Resuelve colisión WMP -> Actualiza velocityX/velocityY -> FSM.'],
    dependencies: ['PE-S1-1.0 Locomoción', 'S3-16 Resistencia'],
    risks: ['Movimientos robotizados en NPCs al carecer de suavizado angular.'],
    mitigations: ['Damping parametrizado por velocidad angular máxima en CharacterProfile.'],
    owners: ['Principal Gameplay Architect', 'Animation Director'],
    testCases: ['TC-S3-21: Conmutar todos los estados FSM de locomoción en Inspector Vivo y validar respuesta física.'],
    metrics: ['Transición < 80 ms', 'Paridad exacta entre PC y Mobile'],
    pcCompatibility: 'WASD + Ratón 60 Hz.',
    tabletCompatibility: 'Joystick virtual continuo.',
    mobileCompatibility: 'Joystick virtual con umbral walk/run automático.',
  },
  {
    id: 's3_22',
    number: 22,
    code: 'S3-22',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Vaulting',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Consolidar el salto de obstáculos bajos (vallas portuarias, muros de aduana, cajas) dentro de la FSM de MovementComponent.',
    ],
    functionalDescription:
      'Detecta obstáculos franqueables mediante sonda frontal al accionar JUMP/VAULT, activando arco balístico protegido y trigger de animación.',
    architecture: 'Flag isVaulting en MovementComponentState y PlayerManager con bloqueo temporal de disparo en armas pesadas.',
    involvedClasses: ['PlayerManager', 'MovementComponentState', 'AnimatorControllerBridge'],
    interfaces: ['IMovableEntity', 'IStaminaConsumer'],
    events: ['player:state_changed'],
    technicalFlow: ['Input JUMP cerca de muro -> Sonda altura <= 1.25 m -> Estado VAULTING -> Trayectoria suave -> Regreso a GROUNDED.'],
    dependencies: ['S3-21 Movimiento avanzado'],
    risks: ['Atraviesa geometría cerrada si el chequeo de aterrizaje detrás del muro falla.'],
    mitigations: ['SphereCast de validación en destino libre antes de autorizar inicio del vault.'],
    owners: ['Gameplay Programmer', 'Animation Director'],
    testCases: ['TC-S3-22: Ejecutar Vault sobre muro de 1.1m en S3_CharacterGym verificando cero penetración.'],
    metrics: ['Duración vault 0.48 s determinista'],
    pcCompatibility: 'Tecla Espacio contextual sobre obstáculo.',
    tabletCompatibility: 'Botón táctil Jump/Vault unificado.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_23',
    number: 23,
    code: 'S3-23',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Escalada (preparación)',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Dejar preparada la arquitectura y contratos de escalada (escaleras portuarias, torres de vigilancia, riscos) sin introducir mecánicas no autorizadas.',
    ],
    functionalDescription:
      'Reserva el flag isClimbing en MovementComponentState, hooks de animación y reserva de Layer para futuras expansiones o fases avanzadas.',
    architecture: 'Extensión pasiva de MovementComponentState y AnimationLayer Matrix sin activar lógica intrusiva fuera del canon actual.',
    involvedClasses: ['MovementComponentState', 'CharacterProfile', 'AnimationComponentState'],
    interfaces: ['IClimbSurfaceHook'],
    events: ['character:component_updated'],
    technicalFlow: ['Detección volumen Climbable (futuro) -> Desactiva gravedad estándar -> Mapea eje vertical a altura -> Salida en cornisa.'],
    dependencies: ['S3-21 Movimiento avanzado'],
    risks: ['Dejar interfaces ambiguas que obliguen a refactorizar MovementComponent en el futuro.'],
    mitigations: ['Contrato vertical zHeight e isClimbing ya integrados en estado serializable base.'],
    owners: ['Principal Gameplay Architect'],
    testCases: ['TC-S3-23: Verificar serialización e integración limpia del estado preparado sin afectar gameplay actual.'],
    metrics: ['0 refactors futuros requeridos en MovementComponent'],
    pcCompatibility: 'Hook pasivo de costo 0 CPU.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_24',
    number: 24,
    code: 'S3-24',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Natación (preparación)',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Preparar el comportamiento acuático del personaje sobre las aguas del Estrecho de Gibraltar en coordinación con WorldManager.isWaterAt().',
    ],
    functionalDescription:
      'Detecta inmersión automáticamente leyendo WorldManager.isWaterAt(x, y), activando isSwimming y modulando velocidad y audio de chapoteo.',
    architecture: 'Sonda acuática en CharacterFrameworkManager.syncPlayerEntityFromManager y MovementComponentState.',
    involvedClasses: ['CharacterFrameworkManager', 'WorldManager', 'MovementComponentState'],
    interfaces: ['IAquaticResponse'],
    events: ['character:component_updated'],
    technicalFlow: ['Coordenada (x,y) -> Consulta WorldManager.isWaterAt() -> Activa movement.isSwimming -> Ajusta Animator & Audio.'],
    dependencies: ['WorldManager Agua Estrecho', 'S3-21 Movimiento avanzado'],
    risks: ['Falsos positivos de agua en muelles elevados de Puerto Bahía o Gibraltar.'],
    mitigations: ['Evaluación combinada de cota zHeight sobre tablero de muelle antes de marcar inmersión.'],
    owners: ['Technical World Architect', 'Character Director'],
    testCases: ['TC-S3-24: Caminar hacia la orilla de Bahía de Algeciras y confirmar activación de movement.isSwimming.'],
    metrics: ['Detección O(1) < 0.01 ms por entidad cercana'],
    pcCompatibility: 'Transición flotabilidad y audio activo.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
  {
    id: 's3_25',
    number: 25,
    code: 'S3-25',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Sistema de Estados',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Estandarizar estados temporales y modificadores transversales (sangrado, infección, agotamiento, aturdimiento, diálogo, conducción).',
    ],
    functionalDescription:
      'Desacopla condiciones transitorias de la lógica de entrada mediante flags estructurados dentro de los componentes Health, Stamina, Stats e Interaction.',
    architecture: 'Estado ortogonal en componentes evitando explosión combinatoria de clases o booleanos sueltos.',
    involvedClasses: ['HealthComponentState', 'StaminaComponentState', 'InteractionComponentState'],
    interfaces: ['IStatusEffectTarget'],
    events: ['character:component_updated', 'player:vitals_changed'],
    technicalFlow: ['Estímulo (disparo/tóxico/diálogo) -> Actualiza estado componente -> Suscriptores (HUD/Anim/Audio) reaccionan.'],
    dependencies: ['S3-02 Arquitectura Base'],
    risks: ['Estados huérfanos que nunca se limpian al interrumpir un diálogo o salir de un vehículo.'],
    mitigations: ['Cada estado temporal declara timeout o método ExitClean() obligatorio en despawn/cambio de escena.'],
    owners: ['Lead Gameplay Programmer'],
    testCases: ['TC-S3-25: Activar estado agotado + sangrado y validar limpieza completa al morir o cargar partida.'],
    metrics: ['0 estados colgados tras transición de escena'],
    pcCompatibility: 'Evaluación uniforme.',
    tabletCompatibility: 'Evaluación uniforme.',
    mobileCompatibility: 'Evaluación uniforme.',
  },
  {
    id: 's3_26',
    number: 26,
    code: 'S3-26',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Máquina de Estados',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Formalizar la FSM determinista de locomoción/acción reutilizable por el Jugador e IA con matriz estricta de transiciones válidas.',
    ],
    functionalDescription:
      'Gobierna estados IDLE, WALK, RUN, SPRINT, CROUCH, JUMP, VAULT, INTERACT, COMBAT_AIM y DEAD evitando transiciones ilegales (ej. Sprint desde Dead).',
    architecture: 'FSM declarativa en MovementComponentState.locomotionState validada antes de emitir eventos player:state_changed.',
    involvedClasses: ['PlayerManager', 'MovementComponentState', 'CharacterFrameworkManager'],
    interfaces: ['ICharacterStateMachine'],
    events: ['player:state_changed', 'character:component_updated'],
    technicalFlow: ['Solicitud nuevo estado -> Guardas stamina/salud/agua -> OnExit previo -> OnEnter nuevo -> Notifica Animator.'],
    dependencies: ['S3-21 Movimiento avanzado', 'S3-25 Sistema de Estados'],
    risks: ['Spaguetti condicional en múltiples scripts mutando movimiento a la vez.'],
    mitigations: ['Único punto mutador TransitionTo(state) con guarda !health.isDead.'],
    owners: ['Principal Gameplay Architect'],
    testCases: ['TC-S3-26: Intentar transición DEAD -> SPRINT en debug; confirmar rechazo automático por FSM.'],
    metrics: ['100 % transiciones auditables', '0 estados indefinidos'],
    pcCompatibility: 'Determinista a 60 Hz.',
    tabletCompatibility: 'Determinista a 60 Hz.',
    mobileCompatibility: 'Determinista a 30/45 Hz.',
  },
  {
    id: 's3_27',
    number: 27,
    code: 'S3-27',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Sistema de Equipamiento',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Unificar el equipado de armas, herramientas, blindaje y mochila táctica mediante EquipmentComponent para jugador, soldados y NPCs.',
    ],
    functionalDescription:
      'Administra qué ítem está activo en mano, proyecta su grip hacia AnimationComponent/IK y sincroniza el modelo visual modular.',
    architecture: 'EquipmentComponentState enlaza WeaponDefinition/ItemDefinition con sockets visuales sin hardcodear armas al controlador del jugador.',
    involvedClasses: ['EquipmentComponentState', 'InventoryManager', 'CharacterFrameworkManager'],
    interfaces: ['IEquippable', 'IEquipmentHolder'],
    events: ['inventory:weapon_equipped', 'character:component_updated'],
    technicalFlow: ['Selección hotbar / loadout IA -> Valida compatibilidad slot -> Equipa ítem -> Activa capa UpperBody Animator.'],
    dependencies: ['PE-S1-1.0 Hotbar', 'S3-28 Inventario del personaje'],
    risks: ['Desincronización entre arma lógica que dispara y arma visible en el socket de mano.'],
    mitigations: ['Única fuente de verdad equippedWeaponId en EquipmentComponentState leída por combate y malla.'],
    owners: ['Gameplay Director', 'Art Director'],
    testCases: ['TC-S3-27: Cambiar arma en teclas 1-5 y verificar actualización inmediata de EquipmentComponentState.'],
    metrics: ['Swap < 0.25 s con feedback sonoro AudioManager'],
    pcCompatibility: 'Teclas numéricas 1–5 y rueda ratón.',
    tabletCompatibility: 'Botones táctiles de hotbar.',
    mobileCompatibility: 'Selector táctil compacto de arma.',
  },
  {
    id: 's3_28',
    number: 28,
    code: 'S3-28',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Inventario del personaje',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Reutilizar el modelo de slots, peso y apilado (24 slots / 45 kg jugador; tablas propias en mercaderes y botín IA) dentro de InventoryComponent.',
    ],
    functionalDescription:
      'Permite al jugador cargar botín, a comerciantes exponer inventario vendible y a enemigos soltar loot coherente al morir.',
    architecture: 'InventoryComponentState almacena referencia tabular, capacidad y estado encapsulado conectado a InventoryManager y Trade.',
    involvedClasses: ['InventoryComponentState', 'InventoryManager', 'FactionEconomyManager'],
    interfaces: ['IInventoryContainer'],
    events: ['inventory:changed', 'world:loot_collected'],
    technicalFlow: ['AddItem / Trade -> Comprueba maxSlots y maxWeightKg -> Persiste en SaveComponent -> Notifica peso a Stats.'],
    dependencies: ['PE-S1-1.0 Inventario 24 slots', 'S3-20 Peso transportado'],
    risks: ['Crear inventarios completos de 24 slots para 200 ciervos o gaviotas desperdiciando memoria.'],
    mitigations: ['Fauna usa maxSlots = 2 (despiece) y tablas compartidas en DataManager hasta evento de muerte.'],
    owners: ['Lead Gameplay Programmer', 'Economy Designer'],
    testCases: ['TC-S3-28: Comprobar capacidad 24 slots en Jugador, 18 en Mercader y 2 en Fauna.'],
    metrics: ['0 desperdicio memoria en entidades sin botín activo'],
    pcCompatibility: 'Grid completo en Panel Inventario [I].',
    tabletCompatibility: 'Grid táctil drag/tap.',
    mobileCompatibility: 'Lista compacta apilada con botones rápidos.',
  },
  {
    id: 's3_29',
    number: 29,
    code: 'S3-29',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Slots de equipamiento',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Definir los 8 sockets estandarizados de equipamiento aplicables a personajes humanoides del universo.',
    ],
    functionalDescription:
      'Declara slots tipados: HEAD, TORSO, LEGS, BACKPACK, PRIMARY_WEAPON, SECONDARY_WEAPON, MELEE y UTILITY_BELT.',
    architecture: 'Enum EquipmentSlotId en CharacterComponents.ts mapeado directamente a Transform anchors del Rig universal.',
    involvedClasses: ['EquipmentComponentState', 'EquipmentSlotId'],
    interfaces: ['IEquipmentSlotMap'],
    events: ['character:component_updated'],
    technicalFlow: ['Item define TargetSlot -> Valida regla de ocupación -> Adjunta prefab visual al hueso correspondiente -> Recalcula blindaje.'],
    dependencies: ['S3-27 Sistema de Equipamiento'],
    risks: ['Nombres de huesos inconsistentes entre trajes de Guardia, Cartel y Jugador rompiendo sockets.'],
    mitigations: ['Contrato obligatorio de Rig humanoide unificado Estrecho_HumanRig_v1 con socket names fijos.'],
    owners: ['Art Director', 'Technical Animator'],
    testCases: ['TC-S3-29: Verificar los 8 EquipmentSlotId presentes en definiciones de Jugador, Policía y Militar.'],
    metrics: ['8 slots universales tipados', '0 hardcode por facción'],
    pcCompatibility: 'Visibilidad completa de todos los sockets.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Utility belt agrupada en LOD >= 2.',
  },
  {
    id: 's3_30',
    number: 30,
    code: 'S3-30',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Apariencia modular',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Ensamblar vestimenta, chalecos, insignias de facción y variantes faciales por composición sin multiplicar modelos únicos.',
    ],
    functionalDescription:
      'EquipmentComponent.modularAppearance almacena headMeshId, torsoVariantId, factionUniformId y skinToneHex para generar diversidad visual barata.',
    architecture: 'Material Property Blocks + instanciado de sub-mallas compatibles con SRP Batcher y Art Bible 1.0.',
    involvedClasses: ['EquipmentComponentState', 'CharacterProfile'],
    interfaces: ['IModularAppearanceProvider'],
    events: ['character:component_updated'],
    technicalFlow: ['Spawn entidad -> Lee modularAppearance -> Activa sub-mallas y tintes GPU Instanced -> Aplica LOD según distancia.'],
    dependencies: ['PE-AB-1.0 Dirección de Arte', 'S3-29 Slots de equipamiento'],
    risks: ['Disparar los Draw Calls en Mobile 6 GB si cada prenda crea un material único sin SRP Batcher.'],
    mitigations: ['Atlas compartido por facción y MaterialPropertyBlock para colores sin clonar materiales.'],
    owners: ['Art Director', 'Rendering Optimization Lead'],
    testCases: ['TC-S3-30: Renderizar 25 NPCs con variantes modulares manteniendo <= 480 Draw Calls en perfil Mobile.'],
    metrics: ['<= 1 Material Base por personaje humanoide en LOD1/LOD2'],
    pcCompatibility: 'Sub-mallas detalladas + normal maps completos.',
    tabletCompatibility: 'Atlas 1K/2K equilibrado.',
    mobileCompatibility: 'Fusión de malla (SkinnedMesh Combiner) en LOD >= 2.',
  },
  {
    id: 's3_31',
    number: 31,
    code: 'S3-31',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Sistema de Animación',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Desacoplar la máquina visual de animación del núcleo lógico mediante AnimationComponent y AnimatorControllerBridge.',
    ],
    functionalDescription:
      'Sincroniza estado de locomoción, mira, arma, herida y muerte hacia Unity Animator usando exclusivamente hashes precalculados.',
    architecture: 'AnimationComponentState actúa como DTO puente Zero-GC entre MovementComponent/EquipmentComponent y Animator.',
    involvedClasses: ['AnimationComponentState', 'AnimatorControllerBridge'],
    interfaces: ['IAnimationDriver'],
    events: ['player:state_changed'],
    technicalFlow: ['Tick simulación -> Actualiza AnimationComponentState -> En modo LOD visible, AnimatorControllerBridge escribe hashes.'],
    dependencies: ['S3-21 Movimiento avanzado', 'S3-27 Sistema de Equipamiento'],
    risks: ['Evaluar esqueletos de 60 entidades fuera de pantalla consumiendo el presupuesto entero de CPU móvil.'],
    mitigations: ['Animator.cullingMode = CullUpdateTransforms y tasa reducida a 15 Hz a > 30 m en Mobile.'],
    owners: ['Animation Director', 'Principal Unity Engineer'],
    testCases: ['TC-S3-31: Verificar uso de StringToHash estático y desactivación de evaluación Animator en STREAMED_OUT.'],
    metrics: ['0 strings por frame en Animator', '< 0.8 ms CPU animación total Mobile'],
    pcCompatibility: '60 Hz completos en vista cercana.',
    tabletCompatibility: '60 Hz cercanos / 30 Hz medios.',
    mobileCompatibility: '30 Hz cercanos / 15 Hz lejanos.',
  },
  {
    id: 's3_32',
    number: 32,
    code: 'S3-32',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Animator Controller',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Establecer un único Animator Controller maestro (AC_EstrechoUniversal) reutilizable mediante AnimatorOverrideController.',
    ],
    functionalDescription:
      'Todos los humanoides comparten la misma topología de estados y parámetros, sustituyendo únicamente clips de arma, facción o personalidad.',
    architecture: 'Un grafo base maestro + Override Controllers por categoría (Jugador, Guardia, Infectado, Fauna con controlador cuadrúpedo separado).',
    involvedClasses: ['AnimatorControllerBridge', 'AnimationComponentState'],
    interfaces: ['IAnimationDriver'],
    events: ['character:component_updated'],
    technicalFlow: ['Spawn entidad -> Asigna AnimatorOverrideController del CharacterDefinition -> Conecta parámetros hashed.'],
    dependencies: ['S3-31 Sistema de Animación'],
    risks: ['Clonar decenas de Animator Controllers imposibles de mantener cada vez que se ajusta una transición.'],
    mitigations: ['Prohibición explícita de duplicar grafos: obligatorio AnimatorOverrideController sobre el controlador maestro.'],
    owners: ['Animation Director', 'Technical Animator'],
    testCases: ['TC-S3-32: Sustituir clips de Infectado sobre el controlador maestro verificando todas las transiciones.'],
    metrics: ['1 controlador humanoide maestro + 1 cuadrúpedo para todo el proyecto'],
    pcCompatibility: 'Soportado al 100 %.',
    tabletCompatibility: 'Soportado al 100 %.',
    mobileCompatibility: 'Mismo grafo sin sub-grafos pesados.',
  },
  {
    id: 's3_33',
    number: 33,
    code: 'S3-33',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Blend Trees',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Suavizar transiciones Idle -> Walk -> Run -> Sprint y desplazamiento omnidireccional mediante Blend Trees 2D paramétricos.',
    ],
    functionalDescription:
      'Parametriza SpeedNormalized (0..1) y AimAngle para eliminar deslizamiento de pies (foot sliding) al caminar lateral o retroceder apuntando.',
    architecture: 'Blend Tree 1D/2D Freeform Directional gobernado por damped floats en AnimatorControllerBridge.',
    involvedClasses: ['AnimatorControllerBridge', 'AnimationComponentState'],
    interfaces: ['IAnimationDriver'],
    events: ['character:component_updated'],
    technicalFlow: ['Velocity local -> Calcula BlendTree X/Y y SpeedNormalized -> Damping 0.08 s -> Interpolación pose fluida.'],
    dependencies: ['S3-32 Animator Controller'],
    risks: ['Transiciones bruscas al invertir dirección 180° en teclado digital WASD.'],
    mitigations: ['Damping parametrizado (_dampTime = 0.08f) amortigua escalones digitales de teclado.'],
    owners: ['Animation Director'],
    testCases: ['TC-S3-33: Oscilar velocidad de 0 a 1 en Inspector Vivo validando suavidad de activeBlendTree.'],
    metrics: ['0 saltos visuales entre caminar/correr/sprintar'],
    pcCompatibility: 'Blend Tree 2D completo.',
    tabletCompatibility: 'Blend Tree 2D aprovechando vector analógico táctil.',
    mobileCompatibility: 'Blend Tree 1D/2D ligero.',
  },
  {
    id: 's3_34',
    number: 34,
    code: 'S3-34',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Animation Layers',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Separar tren inferior, tren superior (armas/linterna/consumibles), expresiones reactivas y muerte mediante 4 Animation Layers con AvatarMasks.',
    ],
    functionalDescription:
      'Permite correr o agacharse mientras se apunta, recarga, bebe agua o se reacciona a un impacto sin cortar la locomoción.',
    architecture: '4 capas declaradas en AnimationLayerId: BaseLocomotion, UpperBodyAction, AdditiveHurt y FullBodyOverride.',
    involvedClasses: ['AnimationComponentState', 'AnimatorControllerBridge'],
    interfaces: ['IAnimationDriver'],
    events: ['combat:weapon_fired', 'character:component_updated'],
    technicalFlow: ['Base dicta piernas -> UpperBodyMask aplica arma/recarga -> AdditiveHurt vibra impacto -> Death toma peso 1.0 FullBody.'],
    dependencies: ['S3-32 Animator Controller'],
    risks: ['Pérdida de peso en UpperBodyMask produciendo torsiones antinaturales de columna al apuntar.'],
    mitigations: ['AvatarMask calibrada desde clavícula/columna alta con curva de aim pitch acotada a ±65°.'],
    owners: ['Animation Director', 'Technical Animator'],
    testCases: ['TC-S3-34: Confirmar activación simultánea de BaseLocomotion + UpperBodyAction al equipar arma.'],
    metrics: ['4 capas normalizadas reutilizables por humanos'],
    pcCompatibility: '4 capas activas.',
    tabletCompatibility: '4 capas activas.',
    mobileCompatibility: 'Desactiva AdditiveHurt en NPCs > 25 m para ahorrar evaluación.',
  },
  {
    id: 's3_35',
    number: 35,
    code: 'S3-35',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'IK (Inverse Kinematics)',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Asegurar contacto realista de pies en pendientes/escaleras y sujeción exacta de manos en armas mediante FootHandIKSolver.',
    ],
    functionalDescription:
      'Ajusta altura e inclinación de pies sobre el terreno del Estrecho y posiciona la mano secundaria sobre el guardamanos del rifle.',
    architecture: 'FootHandIKSolver con control dinámico footIkEnabled / handIkEnabled en AnimationComponentState y apagado por distancia.',
    involvedClasses: ['FootHandIKSolver', 'AnimationComponentState', 'CharacterFrameworkManager'],
    interfaces: ['IInverseKinematicsDriver'],
    events: ['character:component_updated'],
    technicalFlow: ['OnAnimatorIK -> Verifica presupuesto distancia -> Raycast suelo pies -> Ajusta peso IK y rotación tobillo.'],
    dependencies: ['S3-31 Sistema de Animación'],
    risks: ['Coste prohibitivo de raycasts IK si se ejecutan en toda la ciudad simultáneamente en móvil.'],
    mitigations: ['Solo Jugador y NPCs a < 18 m (PC) / < 10 m (Tablet) / solo Jugador (Mobile 6 GB) ejecutan Foot IK activo.'],
    owners: ['Animation Director', 'Performance Director'],
    testCases: ['TC-S3-35: Alternar Foot IK en vivo desde Inspector Vivo y medir coste <= 0.15 ms por personaje activo.'],
    metrics: ['0 raycasts IK fuera de radio permitido por perfil plataforma'],
    pcCompatibility: 'Foot + Hand + Head Look-At IK activos.',
    tabletCompatibility: 'Foot IK en radio 10 m + Hand IK armas.',
    mobileCompatibility: 'Foot IK solo jugador; Hand IK desactivable por LOD distancia.',
  },
  {
    id: 's3_36',
    number: 36,
    code: 'S3-36',
    partId: 's3_part_2_locomotion_anim_interaction',
    title: 'Root Motion',
    status: 'IMPLEMENTADO BASE COMPONENTE',
    objectives: [
      'Controlar de manera estricta cuándo manda el motor físico y cuándo Root Motion para evitar desincronizaciones en red e IA.',
    ],
    functionalDescription:
      'Mantiene Root Motion DESACTIVADO por defecto en locomoción para respuesta instantánea y predictibilidad de red, activándolo solo en vault, escalada o remates puntuales.',
    architecture: 'Bandera rootMotionEnabled en AnimationComponentState sincronizada con MovementComponentState.',
    involvedClasses: ['AnimationComponentState', 'RootMotionCoordinator', 'MovementComponentState'],
    interfaces: ['IMovableEntity'],
    events: ['player:state_changed'],
    technicalFlow: ['Locomoción normal -> rootMotion=false (manda física) -> Inicia Vault -> rootMotion=true temporal -> Fin Vault restaura física.'],
    dependencies: ['S3-22 Vaulting', 'S3-31 Sistema de Animación'],
    risks: ['Desviación posicional irreversible entre servidor y cliente si IA usa Root Motion continuo.'],
    mitigations: ['Root Motion estrictamente prohibido en locomoción estándar multijugador e IA; solo curvas verificadas.'],
    owners: ['Network Gameplay Architect', 'Animation Director'],
    testCases: ['TC-S3-36: Confirmar rootMotionEnabled = false en IDLE/WALK/RUN/SPRINT y activación controlada solo en acciones puntuales.'],
    metrics: ['0 mm deriva de posición en red durante desplazamiento continuo'],
    pcCompatibility: 'Control híbrido sin artefactos.',
    tabletCompatibility: 'Idéntico.',
    mobileCompatibility: 'Idéntico.',
  },
];
