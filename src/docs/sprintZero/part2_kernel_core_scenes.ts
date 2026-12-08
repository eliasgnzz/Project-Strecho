import { SprintZeroSection } from './types';

export const S0_SECTIONS_PART_2: readonly SprintZeroSection[] = [
  {
    id: 's0_sec_18',
    number: 18,
    code: 'S0-18',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'GameManager',
    owners: ['Technical Director', 'Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implementar la máquina de estados maestra del ciclo de vida del cliente (`Booting -> MainMenu -> LoadingWorld -> ActiveSession -> Paused -> Shutdown`) sin contener reglas de combate ni economía.',
    ],
    deliverables: [
      'Interfaz `IGameManager` y clase `GameManager` conectada por `EventBus` y validada frente a `GameManager.ts`.',
    ],
    technicalTasks: [
      'Implementar transiciones de estado atómicas validadas por tabla de adyacencia (rechazar saltos ilegales como `Booting -> Paused`).',
      'Ejecutar el ciclo de inicialización ordenado de `IGameService` por `SystemInitPhase`.',
    ],
    dependencies: ['S0-17', 'S0-21'],
    acceptanceCriteria: [
      'Cualquier transición de estado emite `OnGameStateChangedEvent` después de completar la salida/entrada de escena.',
      'Reintento seguro si la transición de escena falla (`Rollback -> MainMenu`).',
    ],
    risks: ['Convertir `GameManager` en un "God Object" que conozca todos los futuros módulos de juego.'],
    mitigations: ['`GameManager` solo orquesta fases de arranque y estado macro de sesión; se comunica exclusivamente vía interfaces `IGameService` y `IEventBus`.'],
    bibleRelations: ['PE-TB-1.0 (TB-12)', 'GameManager.ts'],
    mermaidDiagram: `stateDiagram-v2
  [*] --> Booting
  Booting --> MainMenu: KernelReady
  MainMenu --> LoadingWorld: StartSession / ContinueSlot
  LoadingWorld --> ActiveSession: PersistentAndRing0Ready
  LoadingWorld --> MainMenu: LoadFailedRecoverable
  ActiveSession --> Paused: PauseRequested / MobileFocusLost
  Paused --> ActiveSession: ResumeRequested
  ActiveSession --> LoadingWorld: SectorTeleport / QuitToMenuLoading
  ActiveSession --> Shutdown: AppQuit
  Paused --> Shutdown: AppQuit`,
  },
  {
    id: 's0_sec_19',
    number: 19,
    code: 'S0-19',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Service Locator',
    owners: ['Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Proveer acceso controlado O(1) para bordes de Unity (`MonoBehaviour` de escenas dinámicas/UI) hacia los servicios registrados sin crear Singletons globales dispersos.',
    ],
    deliverables: [
      'Clase estática delgada `ServiceLocator` delegando exclusivamente al `SimpleDIContainer` activo (`ServiceRegistry`).',
    ],
    technicalTasks: [
      'Restringir uso mediante regla arquitectónica: permitido en capas de vista/scene adapters; prohibido entre servicios del Kernel (que usan DI por constructor).',
      'Soportar reemplazo limpio por Mocks en tests EditMode/PlayMode sin estado residual.',
    ],
    dependencies: ['S0-20', 'ServiceRegistry.ts'],
    acceptanceCriteria: [
      'Resolve lanza excepción descriptiva inmediata si un servicio aún no está registrado.',
      '`TryResolve<T>` permite degradación elegante en escenas Sandbox aisladas.',
    ],
    risks: ['Abuso generalizado de `ServiceLocator.Get<T>()` ocultando dependencias entre clases de lógica pura.'],
    mitigations: ['Code Review + analizador arquitectónico que marca llamadas de `ServiceLocator` dentro de `Estrecho.Infrastructure`.'],
    bibleRelations: ['PE-TB-1.0 (TB-08)', 'ServiceRegistry.ts'],
    codeExampleTitle: 'Assets/_Project/Scripts/Infrastructure/ServiceLocator.cs',
    codeExampleCSharp: `using System;
using Estrecho.Core;

namespace Estrecho.Infrastructure
{
    public static class ServiceLocator
    {
        private static SimpleDIContainer _container;

        public static void AttachContainer(SimpleDIContainer container)
            => _container = container ?? throw new ArgumentNullException(nameof(container));

        public static void Detach() => _container = null;

        public static T Resolve<T>() where T : class, IGameService
        {
            if (_container == null)
                throw new InvalidOperationException($"[ServiceLocator] No active container while resolving {typeof(T).Name}.");
            return _container.Resolve<T>();
        }

        public static bool TryResolve<T>(out T service) where T : class, IGameService
        {
            service = null;
            return _container != null && _container.TryResolve(out service);
        }
    }
}`,
  },
  {
    id: 's0_sec_20',
    number: 20,
    code: 'S0-20',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Dependency Injection',
    owners: ['Lead Software Architect', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Establecer inyección de dependencias por constructor rápida, sin reflexión pesada en tiempo de ejecución ni código oculto incompatible con IL2CPP / AOT móvil.',
    ],
    deliverables: [
      '`SimpleDIContainer` explícito (registro manual O(1) sin Reflection Emit) compatible con Unity IL2CPP iOS/Android.',
    ],
    technicalTasks: [
      'Garantizar 0 asignaciones dinámicas durante gameplay (resolución únicamente durante fases de Bootstrap y carga de escena).',
      'Soportar ciclos de vida `Singleton` (Kernel) y `Scoped` (por sesión cargada).',
    ],
    dependencies: ['S0-04', 'S0-07'],
    acceptanceCriteria: [
      'Cero errores de stripping IL2CPP en Android/iOS Release builds.',
      'Tests unitarios inyectan dobles/fakes en constructores sin necesitar arrancar escena Unity.',
    ],
    risks: ['Adoptar frameworks DI basados en reflexión dinámica (Zenject/Reflex mal configurado) causando tirones en boot móvil o fallos de AOT.'],
    mitigations: ['Contenedor explícito ultraligero (< 150 líneas C#) totalmente AOT-safe y auditado (`ADR-S0-001`).'],
    bibleRelations: ['PE-TB-1.0 (TB-08, TB-31)', 'EngineBootstrap.ts'],
  },
  {
    id: 's0_sec_21',
    number: 21,
    code: 'S0-21',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Event Bus',
    owners: ['Lead Software Architect', 'Lead Gameplay Programmer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implementar bus de eventos fuertemente tipado con structs `readonly` (cero boxing/allocations), prioridad y cola diferida de fin de frame equivalente a `EventManager.ts`.',
    ],
    deliverables: [
      'Interfaz `IEventBus` y `TypedEventBus` con `Subscribe<T>()`, `Publish<T>()` y `Queue<T>()`/`FlushQueue()`.',
      'Manejo de suscripciones mediante `IDisposable` sin fugas de memoria.',
    ],
    technicalTasks: [
      'Implementar lista de canales indexada por tipo genérico estático (`Channel<TEvent>`) logrando `0 B GC Alloc` en emisiones frecuentes.',
      'Aislar excepciones de un suscriptor para no abortar el despacho al resto ni congelar el bucle principal.',
    ],
    dependencies: ['S0-04', 'EventBus.ts'],
    acceptanceCriteria: [
      '10.000 publicaciones en benchmark móvil registran `0 B` de asignación en GC Heap.',
      'Unsubscribe durante un `Publish()` es seguro sin `InvalidOperationException`.',
    ],
    risks: ['Fugas de `MonoBehaviour` destruidos que olvidaron disponer su suscripción al descargar un sector.'],
    mitigations: ['Extensión `SubscribeTo(bus, handler, destroyCancellationToken)` vinculada automáticamente al token de destrucción Unity 6.'],
    bibleRelations: ['PE-TB-1.0 (TB-09)', 'EventBus.ts', 'PE-AI-1.0 (AI-15)'],
    codeExampleTitle: 'Assets/_Project/Scripts/Infrastructure/TypedEventBus.cs',
    codeExampleCSharp: `using System;
using System.Collections.Generic;
using Estrecho.Core;

namespace Estrecho.Infrastructure
{
    public interface IKernelEvent { }

    public interface IEventBus : IGameService
    {
        IDisposable Subscribe<T>(Action<T> handler) where T : struct, IKernelEvent;
        void Publish<T>(in T evt) where T : struct, IKernelEvent;
        void Queue<T>(in T evt) where T : struct, IKernelEvent;
        void FlushQueue();
    }
}`,
  },
  {
    id: 's0_sec_22',
    number: 22,
    code: 'S0-22',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Save System',
    owners: ['Technical Director', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Construir persistencia local atómica, versionada (`SaveEnvelope v1`) con checksum SHA-256 e interfaces `ISaveable` idénticas conceptualmente a `SaveManager.ts`.',
    ],
    deliverables: [
      'Contratos `ISaveable` (`SaveKey`, `CaptureStateJson()`, `RestoreStateJson(schemaVersion, json)`) + `AtomicSaveSystem`.',
      'Migrador automático de esquema y respaldo `.bak` ante escritura interrumpida.',
    ],
    technicalTasks: [
      'Implementar patrón `write-to-temp -> flush -> verify checksum -> atomic rename -> rotate .bak` para tolerar cortes de energía o kill en móvil.',
      'Separar almacenamiento de `Settings` (global) y `SaveSlots 1..N` (partidas).',
    ],
    dependencies: ['S0-21', 'PE-TB-1.0 (TB-20)', 'SaveManager.ts'],
    acceptanceCriteria: [
      'Simular corrupción deliberada del fichero principal restaura limpiamente el respaldo `.bak` sin crashear.',
      'Guardar 5 MB de estado simulado tarda < 60 ms en hilo background sin bloquear framerate.',
    ],
    risks: ['Corrupción de partida en iOS/Android si el usuario cierra la app deslizando durante un autoguardado.'],
    mitigations: ['Escritura asíncrona en buffer temporal + swap atómico POSIX/Win32 y anillo de 2 backups validados por hash.'],
    bibleRelations: ['PE-TB-1.0 (TB-20)', 'PE-QA-1.0 (Sev-0 Cero Corrupción)', 'PE-AI-1.0 (AI-42)'],
  },
  {
    id: 's0_sec_23',
    number: 23,
    code: 'S0-23',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Configuración del Player',
    owners: ['Lead Gameplay Programmer', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Crear la carcasa estructural mínima del jugador (`PF_PlayerShell`) desacoplada de mecánicas futuras para validar cámara, posición espacial, `StreamZoneAnchor` y persistencia `ISaveable`.',
    ],
    deliverables: [
      'Prefab `PF_PlayerShell` (Anchor Transform, `CharacterController` neutro o proxy cápsula Sandbox, `AudioListener` único, `PlayerSessionIdentity` `ISaveable`).',
    ],
    technicalTasks: [
      'Verificar que solo existe exactamente 1 `AudioListener` activo en escena durante toda transición.',
      'Conectar lectura pasiva de `IInputRouter` únicamente en `Dev_KernelSmoke` para desplazar la cámara/anchor entre cuadrantes de streaming.',
    ],
    dependencies: ['S0-13', 'S0-22', 'S0-26'],
    acceptanceCriteria: [
      'El proxy Player navega por los bordes 400×400m disparando carga/descarga de cuadrantes y guarda/restaura su coordenada exacta tras reiniciar.',
    ],
    risks: ['Mezclar ya estadísticas de hambre/combate en el shell base violando la separación entre Sprint 0 y Sprint 1.'],
    mitigations: ['Mantener `PlayerShell` limitado a Transform, InputAnchor y AudioListener; las estadísticas vivirán en componentes acoplados en Sprint 1.'],
    bibleRelations: ['PE-TB-1.0 (TB-17, TB-31)', 'PE-AU-1.0 (Listener Único)'],
  },
  {
    id: 's0_sec_24',
    number: 24,
    code: 'S0-24',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Sistema de escenas',
    owners: ['Principal Unity Engineer', 'Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Definir topología multi-escena aditiva oficial (`00_Boot`, `01_MainMenu`, `02_WorldPersistent` + sectores aditivos) eliminando monolith scenes imposibles de versionar en equipo.',
    ],
    deliverables: [
      '3 escenas núcleo bloqueadas en repositorio + catálogo tipado `SceneCatalogSO` sin strings mágicos.',
    ],
    technicalTasks: [
      'Prohibir `SceneManager.LoadScene("NombreEnTexto")` mediante análisis estático; exigir `SceneId` tipado.',
      'Separar iluminación global persistente en `02_WorldPersistent` de geometría regional aditiva.',
    ],
    dependencies: ['S0-05', 'S0-12'],
    acceptanceCriteria: [
      'Cada escena base pesa < 5 MB sin referencias pesadas innecesarias.',
      'Equipos múltiples pueden editar regiones aditivas futuras en paralelo sin colisionar en Git.',
    ],
    risks: ['Duplicación de `EventSystem`, `AudioListener` o cámaras activas al combinar escenas aditivas.'],
    mitigations: ['`SceneIntegrityValidator` en CI verifica que sub-escenas aditivas no contengan `MainCamera`, `EventSystem` ni `AudioListener` duplicados.'],
    bibleRelations: ['PE-TB-1.0 (TB-18, TB-19)', 'PE-MDP-1.0 (MDP-18)'],
  },
  {
    id: 's0_sec_25',
    number: 25,
    code: 'S0-25',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Scene Loader',
    owners: ['Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Construir cargador asíncrono con reporte real de progreso (`0..1`), pantalla de transición anti-hitching, limpieza de memoria y cancelación segura.',
    ],
    deliverables: [
      'Interfaz `ISceneLoader` y servicio `AddressableSceneLoader` con transición mínima suavizada.',
    ],
    technicalTasks: [
      'Implementar pipeline: FadeOut -> Unload prev scene -> `Resources.UnloadUnusedAssets()` + `GC.Collect(1)` controlado en pantalla negra -> Load Addressable scene async -> Activate -> Notify EventBus -> FadeIn.',
      'Incluir watchdog de timeout para detectar escenas bloqueadas en móviles lentos.',
    ],
    dependencies: ['S0-12', 'S0-24', 'S0-21'],
    acceptanceCriteria: [
      '50 ciclos consecutivos `MainMenu <-> WorldPersistent` en PlayMode Test dejan la memoria RAM estabilizada (< 2 % deriva).',
    ],
    risks: ['Invocar `GC.Collect` durante gameplay activo o solapar dos peticiones concurrentes de carga de escena.'],
    mitigations: ['Mutex lógico `_isTransitioning` que encola o rechaza dobles clics y ejecuta colección únicamente con transición visual opaca activa.'],
    bibleRelations: ['PE-TB-1.0 (TB-19)', 'PE-QA-1.0 (Soak Memory Test)'],
  },
  {
    id: 's0_sec_26',
    number: 26,
    code: 'S0-26',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Streaming base',
    owners: ['Principal Unity Engineer', 'Technical Director'],
    status: 'LISTO PARA VALIDACIÓN',
    objectives: [
      'Implementar el motor espacial de rejilla 8×8 de cuadrantes `400×400m` (`3200×3200m` totales) cargando por anillos alrededor del Player sin congelar el hilo principal.',
    ],
    deliverables: [
      '`StreamGridManager` y prefabs `PF_StreamZoneAnchor` con presets placeholder vacíos validando anillos (`Ring 0 Active`, `Ring 1 Preload`, `Unload Hysteresis`).',
    ],
    technicalTasks: [
      'Aplicar histéresis espacial (+40m en descarga) para impedir thrashing si el jugador camina oscilando sobre la frontera exacta de un cuadrante.',
      'Limitar cargas/descargas simultáneas según el perfil activo (`PC: 4 concurrent`, `Tablet: 2`, `Mobile 6GB: 1`).',
    ],
    dependencies: ['S0-24', 'S0-25', 'S0-30', 'S0-31', 'S0-32', 'WorldManager.ts'],
    acceptanceCriteria: [
      'Cruzar bordes a velocidad máxima de vehículo proxy no genera tirones > 16.6 ms en PC ni > 33.3 ms en móvil.',
      'Solo los cuadrantes autorizados por el `PlatformProfile` permanecen cargados simultáneamente.',
    ],
    risks: ['Picos de lectura flash en móviles de 6 GB si intenta activar dos cuadrantes simultáneamente al girar rápido.'],
    mitigations: ['Cola priorizada por vector de mirada + velocidad, límite estricto de 1 activación por intervalo en perfil Móvil (`OBS-03`).'],
    bibleRelations: ['PE-TB-1.0 (TB-18, TB-19)', 'PE-GDB-1.0 (Mapa 3200x3200m)', 'PE-AI-1.0 (OBS-03)'],
    mermaidDiagram: `flowchart LR
  PlayerPos[Posicion Player] --> Grid[Calculo Coordenada X,Z / 400m]
  Grid --> Diff{Cambió Cuadrante?}
  Diff -- No --> Idle[Mantener Estado]
  Diff -- Si --> Priority[Ordenar Anillo 3x3 por Direccion]
  Priority --> Queue[Cola Bounded segun PlatformProfile]
  Queue --> Load[Addressables LoadSceneAsync Additive]
  Grid --> Hysteresis[Distancia > Radio + 40m?]
  Hysteresis -- Si --> Unload[UnloadSceneAsync + ReleaseHandle]`,
  },
  {
    id: 's0_sec_27',
    number: 27,
    code: 'S0-27',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Arquitectura de prefabs',
    owners: ['Principal Unity Engineer', 'Art/Tech Liaison'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Definir estándares de Prefabs Anidados y Prefab Variants para maximizar reutilización y evitar prefabs monolíticos frágiles.',
    ],
    deliverables: [
      'Guía técnica de Prefabs (`Base -> Variant -> Override mínimo`) y regla automática `PrefabSanityValidator`.',
    ],
    technicalTasks: [
      'Separar prefabs en jerarquía estándar: `Root (Logic/Collider) / Visuals (Meshes/LODs) / Audio (Emitters) / Anchors`.',
      'Prohibir `Missing Script` o `Missing Prefab` en cualquier commit mediante chequeo automático de Editor.',
    ],
    dependencies: ['S0-05', 'S0-06'],
    acceptanceCriteria: [
      '0 `Missing Script` en el 100 % de prefabs del repositorio verificado en cada PR.',
    ],
    risks: ['Desincronización por rompe-enlaces (`Unpack Prefab`) indiscriminado entre diseñadores de niveles.'],
    mitigations: ['Validador avisa ante copias redundantes sin variante base y formación práctica en el onboarding (`PE-SM-1.0`).'],
    bibleRelations: ['PE-TB-1.0 (TB-22)', 'PE-AB-1.0 (Kits Modulares)'],
  },
  {
    id: 's0_sec_28',
    number: 28,
    code: 'S0-28',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Arquitectura de Scriptable Objects',
    owners: ['Lead Software Architect', 'Technical Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Establecer patrón `Immutable Config SO` para datos estáticos y `PlatformProfileSO`, separando estrictamente configuración inmutable de estado mutable de runtime.',
    ],
    deliverables: [
      'Clase base `IdentifiableConfigSO` con `StableId` único validado + `PlatformProfileCatalogSO`.',
    ],
    technicalTasks: [
      'Prohibir mutación de campos de un `ScriptableObject` en tiempo de ejecución (evita bugs fantasma entre sesiones Editor y corrupción móvil).',
      'Implementar verificador de `StableId` duplicado al guardar o compilar.',
    ],
    dependencies: ['S0-06', 'DataManager.ts'],
    acceptanceCriteria: [
      'Cero `ScriptableObject` usados como almacén de estado mutable de sesión.',
      'Paridad 1:1 en contratos de ID respecto a las tablas inmutables de `DataManager.ts`.',
    ],
    risks: ['Diseñadores editando un SO durante PlayMode creyendo que es estado temporal, dejando cambios sucios en repositorio.'],
    mitigations: ['Marcado `readonly` / `OnValidate()` defensivo y separación estricta `RuntimeState` en clases C# puras `ISaveable`.'],
    bibleRelations: ['PE-TB-1.0 (TB-13)', 'DataManager.ts'],
  },
  {
    id: 's0_sec_29',
    number: 29,
    code: 'S0-29',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Sistema de configuración remota',
    owners: ['DevOps Lead', 'Live Operations Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implementar fachada `IRemoteConfigService` con caché local firmada, Feature Flags y Kill Switches listos para Canary Rings sin bloquear arranque offline.',
    ],
    deliverables: [
      '`RemoteConfigService` con respaldo local embebido, timeout corto (< 1.5 s) en Boot y actualización asíncrona.',
      'Flags iniciales de Kernel: `telemetry_sample_rate`, `streaming_preload_enabled`, `maintenance_banner_mode`, `kill_switch_shop_preview` (inactivo en S0).',
    ],
    technicalTasks: [
      'Garantizar que un fallo de red o DNS nunca impida pasar de `00_Boot` a `01_MainMenu` (`Offline Fallback First`).',
      'Bloquear tipos permitidos en Remote Config para que jamás puedan alterar reglas anti-P2W prohibidas.',
    ],
    dependencies: ['S0-15', 'S0-42', 'PE-QA-1.0'],
    acceptanceCriteria: [
      'Arrancar sin conexión activa cae a defaults firmados locales en < 50 ms.',
      'Cambiar un flag remoto en entorno Staging actualiza receptores suscritos sin reiniciar la aplicación.',
    ],
    risks: ['Bloqueo del menú principal si el endpoint remoto cae o responde lentamente durante el estreno.'],
    mitigations: ['Lectura asíncrona no bloqueante en paralelo con descarga de defaults locales verificados por firma HMAC.'],
    bibleRelations: ['PE-QA-1.0 (Canary & Kill Switches)', 'PE-LO-1.2.5'],
  },
  {
    id: 's0_sec_30',
    number: 30,
    code: 'S0-30',
    partId: 's0_part_4_profiles_telemetry_pipelines',
    title: 'Gestión de perfiles PC',
    owners: ['Principal Unity Engineer', 'Technical Director'],
    status: 'LISTO PARA VALIDACIÓN',
    objectives: [
      'Configurar el perfil hardware PC (`PC_DESKTOP`) con objetivos de 60+ FPS, render scale 100 %, anillo streaming extendido y soporte completo ratón/teclado + mando.',
    ],
    deliverables: [
      'Preset `SO_Profile_PC` + `URP_PC_High` + tabla de presupuestos en código (`PlatformProfile.ts` y Unity C#).',
    ],
    technicalTasks: [
      'Fijar techos PC Sprint 0: `TargetFPS = 60` (configurable), `MaxActiveRAM = 4096 MB`, `MaxDrawCalls = 1800`, `MaxAudioChannels = 32`, streaming anillos `3×3 + preload`.',
      'Activar soporte ventana/pantalla completa sin bordes y detección automática de relación de aspecto panorámica.',
    ],
    dependencies: ['S0-07', 'S0-26'],
    acceptanceCriteria: [
      'Build PC Win64 pasa soak test Kernel a >= 60 FPS sin spikes > 16.6 ms.',
    ],
    risks: ['Permitir ajustes PC sin tope afectando a servidores compartidos o pruebas de paridad visual.'],
    mitigations: ['Visibilidad mínima táctica de siluetas y distancia base garantizadas idénticas entre PC, Tablet y Móvil (`PE-GDB-1.0`).'],
    bibleRelations: ['PE-TB-1.0 (TB-31)', 'PE-AB-1.0 (Visibilidad)', 'PE-QA-1.0'],
  },
  {
    id: 's0_sec_31',
    number: 31,
    code: 'S0-31',
    partId: 's0_part_4_profiles_telemetry_pipelines',
    title: 'Gestión de perfiles Tablet',
    owners: ['Principal Unity Engineer', 'Mobile Performance Lead'],
    status: 'LISTO PARA VALIDACIÓN',
    objectives: [
      'Configurar el perfil intermedio `TABLET_HIGH` (iPad / Tablets Android de gama media-alta) optimizado para pantallas táctiles grandes y control térmico sostenido.',
    ],
    deliverables: [
      'Preset `SO_Profile_Tablet` + `URP_Tablet_Balanced` + escalado de UI específico para proporciones `4:3` y `16:10`.',
    ],
    technicalTasks: [
      'Fijar techos Tablet: `TargetFPS = 60/30` adaptativo térmico, `MaxActiveRAM = 3072 MB`, `MaxDrawCalls = 950`, `MaxAudioChannels = 16`, ASTC texture compression.',
      'Validar `SafeArea` y alternancia transparente entre HUD táctil y teclado/mando Bluetooth en Tablet.',
    ],
    dependencies: ['S0-14', 'S0-26', 'S0-30'],
    acceptanceCriteria: [
      '30 minutos continuos en escena de estrés no disparan caída térmica grave ni recortan menús en bordes.',
    ],
    risks: ['Tratar las Tablets simplemente como "Móviles grandes" dejando interfaces minúsculas o sobrecargando resoluciones Retina nativas 2K+ sin `RenderScale`.'],
    mitigations: ['Cap de `RenderScale` (`0.75–0.90`) respecto a densidad DPI física + anclaje dedicado para Tablet.'],
    bibleRelations: ['PE-TB-1.0 (TB-31)', 'PE-QA-1.0 (Matriz Dispositivos)', 'PE-AB-1.0 (UI Multiplataforma)'],
  },
  {
    id: 's0_sec_32',
    number: 32,
    code: 'S0-32',
    partId: 's0_part_4_profiles_telemetry_pipelines',
    title: 'Gestión de perfiles Mobile',
    owners: ['Mobile Performance Lead', 'CTO', 'Principal Unity Engineer'],
    status: 'BLOQUEANTE VS',
    objectives: [
      'Proteger de forma innegociable el presupuesto estricto de dispositivos móviles de **6 GB RAM totales** (`<= 2.4 GB` huella activa del juego) cumpliendo `OBS-03` de `PE-AI-1.0`.',
    ],
    deliverables: [
      'Preset `SO_Profile_Mobile6GB` + `URP_Mobile_6GB` + Guardrail automático que aborta en CI si el Kernel supera la cuota de memoria móvil.',
    ],
    technicalTasks: [
      'Fijar techos Móvil 6 GB: `TargetFPS = 30/60 (cap térmico 30s)`, `MaxActiveRAM = 2400 MB`, `MaxGCAllocPerFrame = 0 B`, `MaxDrawCalls = 550`, `MaxAudioChannels = 8` (alineado `PE-AU-1.0`), streaming secuencial `1 cuadrante a la vez`.',
      'Configurar alerta temprana `Application.lowMemory` conectada al `StreamGridManager` y caché de Addressables para purga inmediata no bloqueante.',
    ],
    dependencies: ['S0-12', 'S0-26', 'PE-AI-1.0 (OBS-03)'],
    acceptanceCriteria: [
      'Dispositivo físico Android de 6 GB RAM ejecuta `Dev_KernelSmoke` durante 30 minutos con RAM activa < 1.2 GB en Sprint 0 (dejando > 1.2 GB libres para assets de Vertical Slice) y 0 crashes OOM.',
    ],
    risks: ['OOM kills por parte de iOS Jetsam o Android LMK si se excede el umbral del sistema operativo.'],
    mitigations: ['Presupuesto duro en 2.4 GB totales verificados cada noche + reacción inmediata a `lowMemory` liberando anillos lejanos.'],
    bibleRelations: ['PE-TB-1.0 (TB-31)', 'PE-AU-1.0 (8 Canales Móvil)', 'PE-AI-1.0 (OBS-03)'],
  },
  {
    id: 's0_sec_33',
    number: 33,
    code: 'S0-33',
    partId: 's0_part_4_profiles_telemetry_pipelines',
    title: 'Logging',
    owners: ['Lead Software Architect', 'DevOps Lead'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Sustituir `Debug.Log` dispersos por un sistema estructurado `IGameLogger` por categorías, severidades y buffer circular para diagnóstico de bugs QA sin coste en Release.',
    ],
    deliverables: [
      '`IGameLogger` y `GameLogger` con canales (`Kernel`, `Scenes`, `Save`, `Platform`, `Remote`, `Security`) y volcado automático a fichero de sesión rotativo.',
    ],
    technicalTasks: [
      'Eliminar logs `Verbose/Debug` mediante atributos `[Conditional("PE_DEV_TOOLS")]` en builds Release logrando 0 overhead de formato de cadenas.',
      'Prohibir `Debug.Log` crudo vía regla Roslyn obligando uso de `IGameLogger` con contexto estructurado.',
    ],
    dependencies: ['S0-06', 'S0-21'],
    acceptanceCriteria: [
      'Release build compila con cero asignaciones de strings diagnósticos en bucle de simulación.',
      'Cada fallo crítico guarda automáticamente las últimas 500 líneas estructuradas para adjuntar en reportes QA.',
    ],
    risks: ['Concatenación masiva de strings en `Update()` generando basura de memoria en móvil.'],
    mitigations: ['Uso obligatorio de `Conditional` compilation y plantillas sin formato hasta confirmar nivel de log activo.'],
    bibleRelations: ['PE-TB-1.0 (TB-42)', 'PE-QA-1.0 (SOP-QA)'],
  },
  {
    id: 's0_sec_34',
    number: 34,
    code: 'S0-34',
    partId: 's0_part_4_profiles_telemetry_pipelines',
    title: 'Telemetría base',
    owners: ['DevOps Lead', 'QA Director', 'Security Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Capturar métricas técnicas anónimas de salud del Kernel (tiempo de boot, fps p99, uso RAM/VRAM, transiciones de cuadrante y crashes) con cumplimiento estricto GDPR/LOPDGDD.',
    ],
    deliverables: [
      '`ITelemetryService` con batching offline-safe, muestreo controlado por `RemoteConfig` y opt-out de analíticas no esenciales.',
    ],
    technicalTasks: [
      'Registrar únicamente `session_uuid` efímero/hash anónimo, modelo de hardware, versión build, tiempos de fase y picos de memoria.',
      'Garantizar 0 captura de IPs en claro, correos, nombres de archivo de usuario ni PII innecesaria.',
    ],
    dependencies: ['S0-29', 'S0-33', 'S0-43'],
    acceptanceCriteria: [
      'Auditoría de payloads salientes confirma ausencia absoluta de datos personales (`PII Free`).',
      'Cola local acotada (max 256 KB) descarta eventos antiguos si el usuario juega offline indefinidamente.',
    ],
    risks: ['Sobrecargar red móvil o infringir requisitos de privacidad de Apple App Tracking Transparency / GDPR.'],
    mitigations: ['Solo telemetría técnica agregada y anónima de estabilidad, validada por Security Director (`PE-QA-1.0` / `PE-SM-1.0`).'],
    bibleRelations: ['PE-QA-1.0 (Telemetría & Privacidad)', 'PE-SM-1.0 (GDPR/LOPDGDD)', 'PE-AI-1.0 (AI-43)'],
  },
];
