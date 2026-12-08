import {
  SprintZeroDocumentControl,
  SprintZeroNamespaceSpec,
  SprintZeroPartMeta,
  SprintZeroSection,
} from './types';

export const S0_DOCUMENT_CONTROL: SprintZeroDocumentControl = {
  code: 'PE-S0-1.0',
  title: 'PROJECT ESTRECHO — SPRINT 0: FOUNDATION / KERNEL (PE-S0-1.0)',
  subtitle:
    'Documento Técnico y Plan de Ejecución del Núcleo Fundacional Unity 6 LTS & Contrato Arquitectónico Multiplataforma',
  classification: 'Documento Técnico de Ejecución — Primer Sprint Oficial (No Biblia)',
  status: 'APROBADO · EJECUCIÓN SPRINT 0 ACTIVA',
  version: '1.0',
  sprintWindow: 'Semanas 1–4 · Pre-Vertical Slice (M0 → M1 KERNEL)',
  unityVersion: 'Unity 6 LTS (6000.0.x LTS) · URP Multiplataforma · IL2CPP',
  governanceRule:
    'Sprint 0 NO crea nuevas mecánicas, NO modifica ninguna Biblia aprobada y NO redefine sistemas del canon. Su mandato exclusivo es implementar los cimientos técnicos aprobados en PE-GDB-1.0, PE-TB-1.0, PE-PR-1.0, PE-QA-1.0, PE-MDP-1.0 y atender las observaciones M1 de PE-AI-1.0.',
  philosophyPillars: [
    'Foundation First.',
    'Modularidad.',
    'Escalabilidad.',
    'Reutilización.',
    'Bajo acoplamiento.',
    'Alta cohesión.',
    'Código limpio.',
    'Cero deuda técnica innecesaria.',
    'Arquitectura preparada para 5+ años de evolución.',
    'Multiplataforma desde el primer día (PC, Tablets y Teléfonos móviles).',
  ],
  leadershipTeam: [
    'Chief Technology Officer (CTO)',
    'Lead Software Architect',
    'Technical Director',
    'Lead Gameplay Programmer',
    'DevOps Lead',
    'Principal Unity Engineer',
  ],
  executiveSummary:
    'Sprint 0 (PE-S0-1.0) inaugura la producción técnica real de PROJECT ESTRECHO cerrando el puente entre la especificación aprobada (12 documentos oficiales) y el repositorio Unity 6 LTS + servidor autoritativo. Establece los límites modulares `.asmdef`, Git Flow, pipeline CI/CD automatizado, Bootstrap determinista, Service Locator + Contenedor DI explícito sin magia oculta, EventBus tipado, Save System versionado ISaveable con escritura atómica, SceneLoader con Addressables y streaming base 400×400m, perfiles estrictos de PC/Tablet/Móvil (6 GB RAM), Remote Config anti-P2W, observabilidad sin PII y las puertas técnicas exigidas para habilitar el hito M2 Vertical Slice sin deuda técnica crítica.',
  closureStatement:
    'Al superar las 4 Puertas de Calidad oficiales — Gate A (Funcional), Gate B (Rendimiento), Gate C (QA con 0 Sev-0/Sev-1) y Gate D (Integración con Biblias, WMP 1.0 y MDP 1.0) — además de la Checklist (CHK-S0-01..06) y DoD, el Kernel de PROJECT ESTRECHO queda sellado y certificado en rama `main` para PC, Tablet y Android (6 GB RAM), habilitando formalmente Sprint 1 (M2).',
};

export const S0_PARTS: readonly SprintZeroPartMeta[] = [
  {
    id: 's0_part_1_foundations_unity_git',
    numeral: 'I',
    title: 'Objetivos, Alcance, Arquitectura Unity 6 LTS y Git Flow',
    sectionRange: 'S0-01 a S0-10',
  },
  {
    id: 's0_part_2_cicd_packages_input_config',
    numeral: 'II',
    title: 'CI/CD, Paquetes Oficiales, Addressables, Input Multiplataforma y Settings',
    sectionRange: 'S0-11 a S0-15',
  },
  {
    id: 's0_part_3_kernel_core_scenes',
    numeral: 'III',
    title: 'Núcleo Core (Bootstrap, DI, EventBus, Save, Player, Escenas y Streaming)',
    sectionRange: 'S0-16 a S0-29',
  },
  {
    id: 's0_part_4_profiles_telemetry_pipelines',
    numeral: 'IV',
    title: 'Perfiles PC/Tablet/Móvil, Logging, Telemetría, Tools y Pipelines CI',
    sectionRange: 'S0-30 a S0-40',
  },
  {
    id: 's0_part_5_qa_security_dod_backlog_closure',
    numeral: 'V',
    title: 'QA, LiveOps, Seguridad, DoR/DoD, Backlog, Riesgos, ADR-S0 y Cierre',
    sectionRange: 'S0-41 a S0-50',
  },
];

export const S0_UNITY_FOLDER_TREE = `PROJECT_ESTRECHO_UNITY/
├── .github/workflows/                 # CI/CD PR checks, Addressables, Multiplatform Nightly Builds
├── Assets/
│   ├── _Project/                      # TODO el contenido propietario separado de Terceros
│   │   ├── Art/
│   │   │   ├── Environment/           # Kits modulares Bahía, Puerto, Acantilado, Gibraltar
│   │   │   ├── Characters/            # Rigs base neutros placeholder Sprint 0
│   │   │   ├── UI/                    # Iconografía, fuentes, ATLAS multiplataforma
│   │   │   └── Materials/             # Shaders URP maestros y presets PBR 60-30-10
│   │   ├── Audio/
│   │   │   ├── Mixers/                # Bus Master + 10 buses PE-AU-1.0 (HDR)
│   │   │   └── Snapshots/             # Underwater, Indoor, Radio_144_8MHz, Pause
│   │   ├── Config/
│   │   │   ├── Input/                 # ProjectEstrecho.inputactions (PC + Touch + Gamepad)
│   │   │   ├── PlatformProfiles/      # SO_Profile_PC, SO_Profile_Tablet, SO_Profile_Mobile6GB
│   │   │   ├── RemoteConfigDefaults/  # Fallback JSON cifrado offline y Feature Flags M0
│   │   │   └── URP/                   # URP_PC_High, URP_Tablet_Balanced, URP_Mobile_6GB
│   │   ├── Prefabs/
│   │   │   ├── Core/                  # PF_GameBootstrapper, PF_DebugConsole, PF_AudioRoot
│   │   │   ├── Player/                # PF_PlayerShell (solo cámara, input, collider, ISaveable)
│   │   │   └── Streaming/             # PF_StreamZoneAnchor, PF_EmptySectorMarker
│   │   ├── Scenes/
│   │   │   ├── 00_Boot.unity          # Única escena inicial ligera (< 15 MB)
│   │   │   ├── 01_MainMenu.unity      # Shell de menú y selección de ranura / ajustes
│   │   │   ├── 02_WorldPersistent.unity # Iluminación base, Océano/Clima vacío y cámaras
│   │   │   └── TestSandboxes/         # Dev_KernelSmoke.unity (NO incluida en Builds Release)
│   │   ├── ScriptableObjects/
│   │   │   ├── Databases/             # Tablas inmutables importadas desde JSON/DataManager
│   │   │   ├── Events/                # Canales SO opcionales para diseñadores sin acoplamiento
│   │   │   └── Settings/              # Defaults audio/vídeo/accesibilidad/sensibilidad
│   │   └── Scripts/
│   │       ├── Core/                  # Estrecho.Core (.asmdef sin dependencias de Dominio)
│   │       ├── Infrastructure/        # Estrecho.Infrastructure (EventBus, DI, Save, Logging, Remote)
│   │       ├── Platform/              # Estrecho.Platform (PC, iOS, Android profiles & Input)
│   │       ├── Scenes/                # Estrecho.Scenes (SceneLoader, Addressables, StreamingGrid)
│   │       ├── Telemetry/             # Estrecho.Telemetry (Métricas anónimas, PerfMarkers)
│   │       ├── UIFramework/           # Estrecho.UIFramework (Canvas safe-area, HUD anchors)
│   │       ├── Debug/                 # Estrecho.Debug (#if PE_DEV_TOOLS · stripped en Release)
│   │       ├── Editor/                # Estrecho.Editor (Validators, AssetBudgetGate, BuildCLI)
│   │       └── Tests/
│   │           ├── EditMode/          # Tests unitarios rápidos (< 5 s en CI)
│   │           └── PlayMode/          # Smoke Boot -> Menu -> Save -> StreamGrid -> Shutdown
│   ├── Plugins/                       # SDKs nativos auditados (Steamworks, Apple/Google Billing)
│   ├── Settings/                      # Unity Graphics, Quality, TagsAndLayers bloqueados
│   └── TextMesh Pro/                  # Solo fuentes licenciadas y fallback Unicode
├── Packages/
│   ├── manifest.json                  # Versiones pinneadas exactas (cero floating versions)
│   └── packages-lock.json             # Hashes inmutables verificados por DevOps
├── ProjectSettings/                   # AssetSerialization: Force Text, Visible Meta Files
└── Tools/
    ├── CI/                            # Scripts PowerShell/Bash de validación y reporting JUnit
    └── Schemas/                       # Esquemas JSON compatibles con DataManager v1.1`;

export const S0_GIT_REPO_TREE = `repo-project-estrecho/
├── .gitattributes                     # Reglas Git LFS estrictas (*.fbx, *.png, *.wav, *.exr, etc.)
├── .gitignore                         # Excluye Library/, Temp/, Obj/, Builds/, *.apk, *.ipa, .env
├── .editorconfig                      # 4 espacios C#, UTF-8 LF/CRLF homogéneo, reglas estilo Roslyn
├── .githooks/                         # pre-commit check (tamaño > 50 MB sin LFS, formatos, .meta)
├── ci/
│   ├── workflows/
│   │   ├── pr-validation.yml          # EditMode + PlayMode smoke + Roslyn Analyzer + Asset Gate
│   │   ├── nightly-multiplatform.yml  # Compilación PC Win64 + Android APK (IL2CPP) + Test Report
│   │   └── addressables-verify.yml    # Verificación de grupos, dependencias duplicadas y bundles
│   └── scripts/
│       ├── run_unity_tests.sh
│       └── check_budget_6gb.py
├── docs -> /                          # Espejo sincronizado PE-MI-1.0, TB, PR, QA, MDP, AI, S0
├── server/                            # Esqueleto servidor autoritativo .NET 8 / C# compartido (contratos)
│   └── Estrecho.SharedContracts/      # DTOs red/tick/anti-P2W compilables en Unity y Servidor
└── unity-client/                      # Raíz del proyecto Unity 6 LTS arriba detallado`;

export const S0_NAMESPACES_ASMDEF: readonly SprintZeroNamespaceSpec[] = [
  {
    id: 'ns_core',
    assemblyName: 'Estrecho.Core.asmdef',
    rootNamespace: 'Estrecho.Core',
    folderPath: 'Assets/_Project/Scripts/Core',
    allowedDependencies: ['Estrecho.SharedContracts (DTO puros)'],
    purpose: 'Contratos base (IGameService, ISaveable, SystemInitPhase, tipos de plataforma e invariantes puros sin lógica de escena).',
  },
  {
    id: 'ns_infra',
    assemblyName: 'Estrecho.Infrastructure.asmdef',
    rootNamespace: 'Estrecho.Infrastructure',
    folderPath: 'Assets/_Project/Scripts/Infrastructure',
    allowedDependencies: ['Estrecho.Core', 'Unity.Addressables', 'Unity.ResourceManager'],
    purpose: 'Implementación del EventBus tipado, ServiceLocator, SimpleDIContainer, SaveSystem atómico, SettingsService, RemoteConfigService y GameLogger.',
  },
  {
    id: 'ns_platform',
    assemblyName: 'Estrecho.Platform.asmdef',
    rootNamespace: 'Estrecho.Platform',
    folderPath: 'Assets/_Project/Scripts/Platform',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Unity.InputSystem'],
    purpose: 'Detección de hardware, perfiles PC/Tablet/Mobile 6 GB, adaptadores Input System multiplataforma y SafeArea.',
  },
  {
    id: 'ns_scenes',
    assemblyName: 'Estrecho.Scenes.asmdef',
    rootNamespace: 'Estrecho.Scenes',
    folderPath: 'Assets/_Project/Scripts/Scenes',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Unity.Addressables'],
    purpose: 'GameBootstrapper, GameManager, SceneLoader asíncrono con transición limpia y StreamGridManager (cuadrantes 400x400m).',
  },
  {
    id: 'ns_telemetry',
    assemblyName: 'Estrecho.Telemetry.asmdef',
    rootNamespace: 'Estrecho.Telemetry',
    folderPath: 'Assets/_Project/Scripts/Telemetry',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Estrecho.Platform'],
    purpose: 'Captura estructurada de latencias de carga, uso de memoria RAM/VRAM, thermal throttling y errores fatales sin PII.',
  },
  {
    id: 'ns_ui',
    assemblyName: 'Estrecho.UIFramework.asmdef',
    rootNamespace: 'Estrecho.UIFramework',
    folderPath: 'Assets/_Project/Scripts/UIFramework',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Estrecho.Platform', 'Unity.TextMeshPro'],
    purpose: 'Controles reutilizables, router de vistas sin acoplamiento a sistemas de juego, adaptación táctil vs ratón/teclado.',
  },
  {
    id: 'ns_debug',
    assemblyName: 'Estrecho.Debug.asmdef',
    rootNamespace: 'Estrecho.DebugTools',
    folderPath: 'Assets/_Project/Scripts/Debug',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Estrecho.Platform', 'Estrecho.Scenes', 'Estrecho.Telemetry'],
    purpose: 'Consola in-game, overlay FPS/RAM/Chunks y selector rápido de perfil hardware. Excluido mediante define constraints en Release.',
  },
  {
    id: 'ns_editor',
    assemblyName: 'Estrecho.Editor.asmdef',
    rootNamespace: 'Estrecho.EditorTools',
    folderPath: 'Assets/_Project/Scripts/Editor',
    allowedDependencies: ['Estrecho.Core', 'Estrecho.Infrastructure', 'Estrecho.Scenes', 'Unity.Addressables.Editor'],
    purpose: 'Solo Editor: AssetBudgetGate, validadores de prefabs/escenas, build CLI multiplataforma y generador de tablas DataManager.',
  },
];

export const S0_SECTIONS_PART_1: readonly SprintZeroSection[] = [
  {
    id: 's0_sec_01',
    number: 1,
    code: 'S0-01',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Objetivos del Sprint',
    owners: ['CTO', 'Technical Director', 'DevOps Lead'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Construir, compilar y validar el Kernel oficial de PROJECT ESTRECHO en Unity 6 LTS sin lógica de juego inventada fuera del canon.',
      'Establecer el orden determinista de arranque (`Boot -> Platform -> Simulation/Streaming -> Shell Menu`) y la infraestructura modular `.asmdef`.',
      'Cumplir la recomendación `OBS-03` de `PE-AI-1.0` instrumentando medición física de memoria, tiempo de arranque y streaming desde el Sprint 0.',
    ],
    deliverables: [
      'Repositorio Git inicializado con estructura modular `.asmdef` y proyecto Unity 6 LTS operativo.',
      'Pipeline CI verde en Pull Requests con tests EditMode/PlayMode y validación automática de prefabs/assets.',
      'Kernel mínimo ejecutable en PC Windows/Linux, Android (6 GB RAM) y perfil Tablet/iOS.',
    ],
    technicalTasks: [
      'Alinear contratos entre `PE-TB-1.0`, `PE-MDP-1.0 (Fase 1 M1)` y la base demostrativa `src/engine/` en TypeScript.',
      'Inicializar proyecto Unity 6000.0.x LTS con URP y configuración de texto forzado para todos los `.meta`.',
      'Crear suite mínima de Smoke Test automatizado Boot → Menu → Save Roundtrip → Exit.',
    ],
    dependencies: ['PE-MI-1.0', 'PE-TB-1.0', 'PE-MDP-1.0', 'PE-AI-1.0 (Dictamen Certificado c/ Obs.)'],
    acceptanceCriteria: [
      'Cero referencias circulares entre ensamblados `.asmdef`.',
      'La escena `00_Boot` arranca el Kernel completo en menos de 1.8 s en PC y 3.0 s en móvil de 6 GB RAM.',
      'Todos los 50 apartados de `PE-S0-1.0` disponen de responsable y puerta verificable en CI.',
    ],
    risks: ['Deriva arquitectónica temprana si programadores empiezan prototipos de gameplay directamente en `MonoBehaviour` globales sin pasar por Kernel.'],
    mitigations: ['Bloqueo estricto de ramas mediante Branch Protection, Roslyn Analyzers y `.asmdef` que impiden referencias directas no autorizadas.'],
    bibleRelations: ['PE-TB-1.0 (TB-01..TB-06)', 'PE-MDP-1.0 (MDP-17)', 'PE-AI-1.0 (OBS-03)'],
  },
  {
    id: 's0_sec_02',
    number: 2,
    code: 'S0-02',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Alcance',
    owners: ['Technical Director', 'Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Delimitar con precisión quirúrgica lo que entra en Sprint 0: infraestructura, herramientas, build, perfiles multiplataforma, núcleo DI/EventBus/Save/Scenes y puertas QA.',
      'Garantizar que todo sistema construido sea 100 % reutilizable durante los 5+ años de operación en vivo definidos en `PE-PR-1.0` y `PE-LO-1.2.5`.',
    ],
    deliverables: [
      'Documento vivo ejecutable `PE-S0-1.0` + checklist de cobertura 100 % de infraestructura.',
      'Módulos núcleo compilando y cubiertos por tests unitarios automatizados.',
    ],
    technicalTasks: [
      'Definir fronteras entre `Estrecho.Core` (agnóstico), `Estrecho.Infrastructure` y futuras capas de dominio (`Estrecho.Gameplay` en Sprint 1).',
      'Implementar interfaces y clases base listas para que Sprint 1 (Vertical Slice) solo conecte sistemas sobre contratos firmes.',
    ],
    dependencies: ['S0-01'],
    acceptanceCriteria: [
      '100 % del alcance trazado directamente a capítulos aprobados de `PE-TB-1.0`, `PE-PR-1.0` y `PE-QA-1.0`.',
      'Aprobación unánime de CTO, Lead Software Architect y QA Lead antes de congelar Sprint 0.',
    ],
    risks: ['Infiltración de tareas de Vertical Slice (ej. IA enemiga o vehículos) dentro de Sprint 0 retrasando los cimientos.'],
    mitigations: ['Rechazo automático en Sprint Planning de cualquier ticket de mecánica jugable; usar exclusivamente `Dev_KernelSmoke.unity`.'],
    bibleRelations: ['PE-MDP-1.0 (Fase 1 M1)', 'PE-PR-1.0 (Gate G1)'],
  },
  {
    id: 's0_sec_03',
    number: 3,
    code: 'S0-03',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Exclusiones',
    owners: ['CTO', 'Lead Gameplay Programmer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Evitar pérdida de foco y deuda técnica prematura prohibiendo explícitamente contenido y mecánicas de gameplay en Sprint 0.',
    ],
    deliverables: [
      'Lista negativa auditada y vinculada en Jira/Linear para revisión diaria de alcance.',
    ],
    technicalTasks: [
      'Excluir explícitamente: combate/armas reales, IA de infectados o facciones, vehículos/barcos jugables, misiones `M-01..50`, shaders finales de agua/follaje, UI artística definitiva, tienda cosmética y servidor multijugador dedicado completo (solo DTOs compartidos y contratos IReplicable).',
      'Aislar cualquier stub visual bajo `TestSandboxes/` con etiqueta de descarte post-M1.',
    ],
    dependencies: ['S0-02', 'PE-MDP-1.0 (MDP-24 VS)'],
    acceptanceCriteria: [
      'Cero código de reglas de combate, crafteo o economía en ramas integradas durante Sprint 0.',
      'Ningún asset de arte definitivo de gran peso (> 5 MB por textura) introducido en el repositorio.',
    ],
    risks: ['Presión visual externa pidiendo capturas "bonitas" antes de cerrar la estabilidad del Kernel.'],
    mitigations: ['Comunicación ejecutiva basada en métricas de ingeniería (boot time, 0 B GC, CI verde, streaming determinista) durante la Review del Sprint 0.'],
    bibleRelations: ['PE-MI-1.0 (No Duplicidad)', 'PE-PR-1.0 (Anti-Scope Creep)'],
  },
  {
    id: 's0_sec_04',
    number: 4,
    code: 'S0-04',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Arquitectura del proyecto Unity',
    owners: ['Lead Software Architect', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implantar arquitectura limpia por capas y límites estrictos `.asmdef` que imposibiliten dependencias circulares y garanticen tiempos de compilación sub-5 segundos.',
    ],
    deliverables: [
      '8 archivos `.asmdef` productivos + 2 `.asmdef` de testing (`EditMode` y `PlayMode`) con grafo acíclico dirigido (DAG).',
      'Diagrama UML / Mermaid oficial de dependencias de módulos.',
    ],
    technicalTasks: [
      'Configurar `overrideReferences` y `autoReferenced: false` en todos los `.asmdef` del proyecto.',
      'Añadir analizador CI que aborte el PR si `Estrecho.Core` o `Estrecho.Infrastructure` referencian ensamblados de nivel superior.',
    ],
    dependencies: ['S0-01', 'PE-TB-1.0 (TB-08)'],
    acceptanceCriteria: [
      'Recompilación incremental de un script en `Estrecho.Core` o `Estrecho.UIFramework` menor de 4.5 s en workstation de desarrollo.',
      'Grafo DAG verificado automáticamente sin ciclos.',
    ],
    risks: ['Acoplar UI o Debug directamente con sistemas internos sin pasar por interfaces `Estrecho.Core`.'],
    mitigations: ['Inyección exclusiva mediante interfaces (`ISettingsService`, `ISaveService`, `IEventBus`, `IPlatformProfileService`).'],
    bibleRelations: ['PE-TB-1.0 (TB-08, TB-09)', 'PE-MDP-1.0 (MDP-18)'],
    mermaidDiagram: `flowchart TB
  Shared[Estrecho.SharedContracts] --> Core[Estrecho.Core]
  Core --> Infra[Estrecho.Infrastructure]
  Infra --> Platform[Estrecho.Platform]
  Infra --> Scenes[Estrecho.Scenes]
  Platform --> Telemetry[Estrecho.Telemetry]
  Platform --> UI[Estrecho.UIFramework]
  Scenes --> Debug[Estrecho.Debug (#if PE_DEV_TOOLS)]
  Telemetry --> Debug
  Editor[Estrecho.Editor (Editor Only)] --> Infra
  Editor --> Scenes`,
  },
  {
    id: 's0_sec_05',
    number: 5,
    code: 'S0-05',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Organización definitiva de carpetas',
    owners: ['Principal Unity Engineer', 'Technical Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Estandarizar la taxonomía física única en disco (`Assets/_Project/*`) separando código propietario, assets externos y escenas Sandbox.',
    ],
    deliverables: [
      'Árbol definitivo de carpetas en repositorio con ficheros `.keep` documentados y bloqueados.',
      'Regla `FolderStructureValidator` en `Estrecho.Editor`.',
    ],
    technicalTasks: [
      'Crear jerarquía completa `_Project/{Art,Audio,Config,Prefabs,Scenes,ScriptableObjects,Scripts}` y aislar SDKs de terceros en `/Assets/Plugins`.',
      'Configurar exclusión estricta de `TestSandboxes/` en `EditorBuildSettings` para builds Staging/Release.',
    ],
    dependencies: ['S0-04'],
    acceptanceCriteria: [
      'Ningún script o prefab propietario reside en la raíz de `Assets/`.',
      'Validador automático de estructura pasa en el 100 % de commits.',
    ],
    risks: ['Paquetes de la Asset Store o SDKs ensuciando rutas raíz con colisiones de archivos.'],
    mitigations: ['Cuarentena obligatoria de terceros dentro de `/Assets/ThirdParty/<Vendor>` revisada por Technical Lead antes de importar.'],
    bibleRelations: ['PE-AB-1.0 (Nomenclatura Unity)', 'PE-TB-1.0 (TB-07)', 'PE-AI-1.0 (AI-12)'],
  },
  {
    id: 's0_sec_06',
    number: 6,
    code: 'S0-06',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Convenciones de nomenclatura',
    owners: ['Lead Software Architect', 'Technical Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Unificar prefijos de prefabs, ScriptableObjects, escenas, namespaces C#, eventos y archivos de entrada para eliminar fricción entre programación, arte y diseño.',
    ],
    deliverables: [
      'Documento `.editorconfig` + reglas Roslyn + guía rápida integrada en `Estrecho.Editor`.',
    ],
    technicalTasks: [
      'Aplicar convenciones: Interfaces `IName`, ScriptableObjects `SO_Domain_Name`, Prefabs `PF_Domain_Name`, Materiales `M_Domain_Surface`, Texturas `T_Asset_D/N/MRO`, Escenas `XX_Name`, Eventos `On<PastTense>Event` (`struct readonly`).',
      'Enforzar nomenclatura PascalCase para métodos públicos, `_camelCase` para campos privados y `camelCase` para parámetros.',
    ],
    dependencies: ['S0-05', 'PE-AB-1.0'],
    acceptanceCriteria: [
      'Cero warnings Roslyn bloqueantes en los ensamblados Kernel.',
      'Validador automático rechaza assets nuevos que incumplan el prefijo del directorio destino.',
    ],
    risks: ['Inconsistencias menores cuando se incorpore personal externo en Alpha (`M3`).'],
    mitigations: ['Verificación en pre-commit/PR y auto-renombrador asistido en herramientas de Editor (`S0-36`).'],
    bibleRelations: ['PE-AI-1.0 (AI-12)', 'PE-AB-1.0 (AB-44)', 'PE-MDP-1.0 (MDP-19)'],
  },
  {
    id: 's0_sec_07',
    number: 7,
    code: 'S0-07',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Configuración de Unity 6 LTS',
    owners: ['Principal Unity Engineer', 'CTO'],
    status: 'LISTO PARA VALIDACIÓN',
    objectives: [
      'Bloquear la versión exacta de Unity 6 LTS, backend de scripting IL2CPP, URP Multiplataforma y ajustes de compilación/serialización deterministas.',
    ],
    deliverables: [
      'Archivo `ProjectSettings/ProjectVersion.txt` bloqueado en `6000.0.x LTS`.',
      '3 presets `UniversalRenderPipelineAsset` (`PC`, `Tablet`, `Mobile_6GB`) y `ProjectSettings/` auditados.',
    ],
    technicalTasks: [
      'Configurar `Asset Serialization Mode: Force Text`, `Version Control Mode: Visible Meta Files`, `.NET Standard 2.1`, `IL2CPP` y `Managed Stripping Level: Medium` (con `link.xml` verificado).',
      'Activar `Incremental GC`, desactivar módulos físicos/AR/VR no usados y fijar Linear Color Space en todas las plataformas.',
      'Activar `Enter Play Mode Options` (sin domain reload opcional solo en sandboxes dev, completo en CI).',
    ],
    dependencies: ['S0-01', 'PE-TB-1.0 (TB-10)'],
    acceptanceCriteria: [
      'ProjectSettings compila limpiamente en Windows/Linux Editor y CLI headless de CI sin intervención manual.',
      'Color Space Linear y URP verificados en las 3 configuraciones de calidad.',
    ],
    risks: ['Actualizaciones menores automáticas de Unity introduciendo cambios en shaders o Addressables entre máquinas del equipo.'],
    mitigations: ['Versión exacta pinneada en `ProjectVersion.txt` e instalador estandarizado mediante script DevOps (`Unity Hub CLI`).'],
    bibleRelations: ['PE-TB-1.0 (TB-01, TB-10, TB-31)', 'PE-MDP-1.0 (MDP-17)'],
  },
  {
    id: 's0_sec_08',
    number: 8,
    code: 'S0-08',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Configuración del proyecto Git',
    owners: ['DevOps Lead', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Configurar Git + Git LFS de alto rendimiento para evitar bloat de repositorio con archivos binarios pesados y conflictos en YAML de Unity.',
    ],
    deliverables: [
      '`.gitignore`, `.gitattributes` (LFS), `.githooks/pre-commit` y `SmartMerge (UnityYAMLMerge)` documentado.',
    ],
    technicalTasks: [
      'Rastrear en Git LFS: `.fbx`, `.blend`, `.png`, `.tga`, `.exr`, `.psd`, `.wav`, `.ogg`, `.mp4`, `.cubemap`, `.asset` binarios.',
      'Prohibir mediante hook `pre-commit` la subida de archivos > 20 MB fuera de LFS o escenas sin su `.meta` emparejado.',
      'Activar `file-locking` de LFS para escenas `.unity` y prefabs críticos `PF_Core*`.',
    ],
    dependencies: ['S0-05'],
    acceptanceCriteria: [
      'Simulación de commit con PNG sin LFS o `.meta` huérfano es rechazada automáticamente por el hook.',
      'Clonado inicial limpio con LFS bajo demanda menor de 3 minutos en fibra estándar.',
    ],
    risks: ['Corrupción silenciosa de escenas por merges concurrentes de texto en YAML complejo.'],
    mitigations: ['Política de prefabs atómicos por área, escena `02_WorldPersistent` minimalista y `git lfs lock` en escenas compartidas.'],
    bibleRelations: ['PE-PR-1.0 (PR-31)', 'PE-MDP-1.0 (MDP-20)'],
  },
  {
    id: 's0_sec_09',
    number: 9,
    code: 'S0-09',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Estrategia Git Flow',
    owners: ['DevOps Lead', 'Technical Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implantar modelo de ramas disciplinado (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`) alineado con despliegues Canary y Stage-Gates.',
    ],
    deliverables: [
      'Reglas de protección activas en servidor Git y plantilla oficial de Pull Request.',
    ],
    technicalTasks: [
      'Configurar `main` (siempre desplegable, etiquetada `vMAJOR.MINOR.PATCH-build.N`) y `develop` (integración continua diaria).',
      'Exigir 2 aprobaciones en PR (`Architecture/Domain Reviewer` + `CI Green Check`) con rebase o squash limpio y prefijos semánticos (`feat:`, `fix:`, `perf:`, `chore:`).',
    ],
    dependencies: ['S0-08', 'PE-PR-1.0', 'PE-QA-1.0'],
    acceptanceCriteria: [
      'Imposible hacer push directo a `main` o `develop`.',
      'Toda rama `feature/*` caduca o se re-integra antes de 5 días hábiles para evitar merges gigantes.',
    ],
    risks: ['Ramas largas desincronizadas generando conflictos destructivos en Addressables o prefabs.'],
    mitigations: ['Integración basada en Feature Flags (`RemoteConfig`) que permite mergear código incompleto apagado con seguridad.'],
    bibleRelations: ['PE-PR-1.0 (PR-31, PR-32)', 'PE-QA-1.0 (Release & Canary)', 'PE-MDP-1.0 (MDP-20)'],
    mermaidDiagram: `gitGraph
  commit id: "m0-init"
  branch develop
  checkout develop
  commit id: "s0-core-asmdef"
  branch feature/s0-di-eventbus
  checkout feature/s0-di-eventbus
  commit id: "impl-service-locator"
  commit id: "impl-typed-eventbus"
  checkout develop
  merge feature/s0-di-eventbus tag: "pr-ci-green"
  branch release/m1-kernel
  checkout release/m1-kernel
  commit id: "soak-6gb-mobile"
  checkout main
  merge release/m1-kernel tag: "v0.1.0-m1"`,
  },
  {
    id: 's0_sec_10',
    number: 10,
    code: 'S0-10',
    partId: 's0_part_1_foundations_unity_git',
    title: 'Configuración CI/CD',
    owners: ['DevOps Lead', 'CTO'],
    status: 'LISTO PARA VALIDACIÓN',
    objectives: [
      'Automatizar verificación en cada Pull Request y compilación nocturna multiplataforma sin dependencia de máquinas locales de desarrolladores.',
    ],
    deliverables: [
      '3 workflows CI/CD (`pr-validation.yml`, `nightly-multiplatform.yml`, `addressables-verify.yml`) con caché persistente de `Library/`.',
    ],
    technicalTasks: [
      'Configurar runner headless Unity 6 LTS con caché de `Library/` para reducir tiempos PR bajo 12 minutos.',
      'Integrar reporte JUnit de EditMode/PlayMode, análisis estático Roslyn, chequeo de tamaño de build y firma temporal de artefactos.',
      'Publicar artefactos nocturnos trazables (`Win64` + `Android ARM64 APK`) en almacenamiento interno para QA.',
    ],
    dependencies: ['S0-07', 'S0-09'],
    acceptanceCriteria: [
      'Un PR que rompa compilación IL2CPP o falle un test del Kernel bloquea el merge automáticamente.',
      'Build nocturno genera artefactos descargables y reporte de huella RAM/tamaño de disco antes de las 07:00 UTC.',
    ],
    risks: ['Tiempos de CI lentos por invalidación de caché `Library/` ralentizando al equipo en horas pico.'],
    mitigations: ['Separar Pipeline PR rápido (EditMode + PC Smoke < 10 min) de compilación pesada Android/iOS IL2CPP en cola nocturna y pre-release.'],
    bibleRelations: ['PE-PR-1.0 (PR-32..34)', 'PE-QA-1.0 (QA-15..18)', 'PE-AI-1.0 (REC-01)'],
  },
  {
    id: 's0_sec_11',
    number: 11,
    code: 'S0-11',
    partId: 's0_part_2_cicd_packages_input_config',
    title: 'Paquetes oficiales',
    owners: ['Principal Unity Engineer', 'Technical Director'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Fijar la lista blanca estricta de paquetes UPM de Unity 6 LTS con versiones pinneadas, prohibiendo dependencias experimentales inestables en Kernel.',
    ],
    deliverables: [
      '`Packages/manifest.json` y `Packages/packages-lock.json` auditados y sellados.',
    ],
    technicalTasks: [
      'Incluir estrictamente: `com.unity.render-pipelines.universal`, `com.unity.inputsystem`, `com.unity.addressables`, `com.unity.textmeshpro` (integrado en UGUI 6), `com.unity.test-framework`, `com.unity.profiling.core`, `com.unity.burst` y `com.unity.collections` (para futuros jobs sin GC).',
      'Eliminar paquetes innecesarios (Visual Scripting, Analytics heredado legacy, Timeline si no se usa en S0, Collaborate).',
    ],
    dependencies: ['S0-07'],
    acceptanceCriteria: [
      'Cero paquetes en versión `-preview` o `-exp` dentro del `manifest.json` de producción.',
      'Licencias auditadas al 100 % compatibles con distribución comercial Steam/Apple/Google.',
    ],
    risks: ['Instalación ad-hoc de paquetes experimentales por conveniencia que luego rompen exportación móvil IL2CPP.'],
    mitigations: ['Cambio de `manifest.json` y `packages-lock.json` restringido exclusivamente a revisores de `Technical Director` / `CTO`.'],
    bibleRelations: ['PE-TB-1.0 (TB-11)', 'PE-SM-1.0 (Seguridad Licencias/IP)'],
  },
  {
    id: 's0_sec_12',
    number: 12,
    code: 'S0-12',
    partId: 's0_part_2_cicd_packages_input_config',
    title: 'Addressables',
    owners: ['Principal Unity Engineer', 'Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Configurar `Unity Addressables` como sistema único de carga desacoplada y liberación determinista de memoria para escenas, prefabs y audio.',
    ],
    deliverables: [
      'Grupos base creados (`Core_Local`, `UI_Shell`, `World_Sectors`, `Test_Sandbox_Excluded`) con políticas `LZ4` local y `Cache` preparado para futuro contenido remoto estacional.',
      'Wrapper `IAssetHandle<T>` / `IAddressableProvider` con tracking de fugas de referencias.',
    ],
    technicalTasks: [
      'Desactivar carga implícita desde carpetas `Resources/` prohibiendo su creación en el validador de assets.',
      'Configurar esquemas de compresión diferenciados (`LZ4` rápido para carga móvil sin picos de CPU).',
      'Implementar chequeo de duplicados en CI (`Analyze Rules -> Check Duplicate Bundle Dependencies`).',
    ],
    dependencies: ['S0-11', 'S0-05'],
    acceptanceCriteria: [
      'Build limpia construye catálogo Addressables sin duplicados ni errores en PC y Android.',
      'Test automatizado de carga y `Release()` verifica retorno de memoria manejada al baseline.',
    ],
    risks: ['Fugas de `AsyncOperationHandle` provocando crecimiento continuo de RAM tras transiciones repetidas de escena o sectores.'],
    mitigations: ['Contenedor `HandleScope` ligado al ciclo de vida de cada escena/cuadrante que libera automáticamente todo handle al descargar.'],
    bibleRelations: ['PE-TB-1.0 (TB-19, TB-31)', 'PE-MDP-1.0 (MDP-18)', 'PE-AI-1.0 (AI-38)'],
  },
  {
    id: 's0_sec_13',
    number: 13,
    code: 'S0-13',
    partId: 's0_part_2_cicd_packages_input_config',
    title: 'Input System',
    owners: ['Lead Gameplay Programmer', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Migrar toda captura de entrada al Nuevo Unity Input System (`com.unity.inputsystem`) desacoplando hardware físico de acciones lógicas.',
    ],
    deliverables: [
      'Asset `ProjectEstrecho.inputactions` generando clase C# tipada (`EstrechoInputActions`) + servicio `IInputRouter`.',
      'Mapas iniciales estrictos de Kernel: `UI` (navegación menús) y `PlayerCore` (Move, Look, Interact, Sprint, Pause).',
    ],
    technicalTasks: [
      'Prohibir lecturas directas de `UnityEngine.Input.*` mediante regla Roslyn en código nuevo.',
      'Implementar persistencia JSON de rebinding de teclas en `SettingsService` respetando `ISaveable`.',
    ],
    dependencies: ['S0-11', 'PE-TB-1.0 (TB-16)'],
    acceptanceCriteria: [
      'Cambiar mapa `UI <-> PlayerCore` detiene al instante acciones residuales del mapa previo.',
      'Rebinding personalizado sobrevive reinicio completo del cliente.',
    ],
    risks: ['Lecturas directas dispersas en futuros scripts rompiendo soporte de mando o accesibilidad.'],
    mitigations: ['Único punto de verdad en `IInputRouter` emitido como eventos/comandos hacia consumidores.'],
    bibleRelations: ['PE-TB-1.0 (TB-16)', 'PE-AB-1.0 (Accesibilidad)', 'InputManager.ts'],
  },
  {
    id: 's0_sec_14',
    number: 14,
    code: 'S0-14',
    partId: 's0_part_2_cicd_packages_input_config',
    title: 'Nuevo Input multiplataforma',
    owners: ['Lead Gameplay Programmer', 'UI Technical Lead'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Garantizar paridad justa e intuitiva entre Teclado+Ratón (PC), Mando y Controles Táctiles Dinámicos (Tablet/Móvil) sin ventaja injusta automática.',
    ],
    deliverables: [
      'Detección en caliente (`InputDeviceSwitch`) con evento `OnInputSchemeChanged(InputScheme)` para adaptar iconos HUD y UI táctil al instante.',
      'Capa base de Joystick Virtual flotante y zonas táctiles configurables en `Estrecho.Platform`.',
    ],
    technicalTasks: [
      'Implementar `TouchControlOverlay` sensible a `SafeArea` de iOS/Android con zona muerta configurable y curva de sensibilidad independiente.',
      'Exponer metadatos de esquema de entrada activo para futuro matchmaking equilibrado (`OBS-03` / `AI-40`).',
    ],
    dependencies: ['S0-13', 'S0-31', 'S0-32'],
    acceptanceCriteria: [
      'Conectar o tocar teclado, gamepad o pantalla táctil actualiza en < 100 ms el esquema activo y los glifos mostrados en UI.',
      'Cero errores de toque fantasma o colisión con gestos del sistema operativo en bordes Android/iOS.',
    ],
    risks: ['Ventajas competitivas o latencia asimétrica entre entrada táctil y ratón en combate futuro.'],
    mitigations: ['Separación lógica del esquema reportado al protocolo de sesión y parametrización de asistencia táctil estrictamente acotada por `PE-GDB-1.0`.'],
    bibleRelations: ['PE-GDB-1.0 (Paridad Anti-P2W)', 'PE-AI-1.0 (AI-40)', 'PE-TB-1.0 (TB-16)'],
  },
  {
    id: 's0_sec_15',
    number: 15,
    code: 'S0-15',
    partId: 's0_part_2_cicd_packages_input_config',
    title: 'Sistema de configuración global',
    owners: ['Technical Director', 'Lead Software Architect'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Centralizar todos los ajustes del usuario y del cliente (Gráficos, Audio, Controles, Red/Idioma y Accesibilidad) con persistencia atómica y aplicación reactiva.',
    ],
    deliverables: [
      'Interfaz `ISettingsService` e implementación `SettingsService` sincronizada con las 5 categorías de `SettingsManager.ts`.',
      'Contrato de lectura/escritura inmediata con validación de rangos seguros.',
    ],
    technicalTasks: [
      'Mapear 5 categorías oficiales: `Video/Quality`, `Audio (10 buses)`, `Controls/Input`, `Gameplay/Language (es/en)` y `Accessibility (subtítulos, contraste, daltonismo)`.',
      'Aplicar defaults automáticos según el `PlatformProfile` detectado en el primer arranque.',
    ],
    dependencies: ['S0-14', 'S0-22', 'S0-30', 'S0-31', 'S0-32'],
    acceptanceCriteria: [
      'Modificar volumen, idioma (`es/en`) o calidad gráfica aplica cambios sin reiniciar el juego ni provocar fugas.',
      'Archivo corrupto de settings revierte limpiamente a valores por defecto del perfil hardware activo.',
    ],
    risks: ['Uso anárquico de `PlayerPrefs` sueltos imposibles de migrar o sincronizar entre dispositivos.'],
    mitigations: ['Prohibición total de `PlayerPrefs` en reglas Roslyn; todo ajuste reside en `SettingsData v1` serializado por `SaveSystem`.'],
    bibleRelations: ['PE-TB-1.0 (TB-14)', 'SettingsManager.ts', 'PE-AU-1.0 (Accesibilidad)'],
  },
  {
    id: 's0_sec_16',
    number: 16,
    code: 'S0-16',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'Bootstrap del proyecto',
    owners: ['Lead Software Architect', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Garantizar un único punto de entrada determinista sin condiciones de carrera (`Race Conditions`), independientemente de qué escena se abra en el Editor.',
    ],
    deliverables: [
      'Secuencia `RuntimeInitializeOnLoadMethod(BeforeSceneLoad)` + escena `00_Boot.unity`.',
      'Contrato topológico en 4 fases idéntico a `SystemInitPhase` (`FOUNDATION -> PLATFORM -> SIMULATION -> DOMAIN`).',
    ],
    technicalTasks: [
      'Asegurar que abrir cualquier escena de prueba en Unity Editor invoca automáticamente el Bootstrap kernel si aún no está inicializado.',
      'Medir cronométricamente el tiempo de inicialización de cada fase en consola y telemetría local.',
    ],
    dependencies: ['S0-04', 'S0-12'],
    acceptanceCriteria: [
      'Arrancar desde `00_Boot` o directamente desde `Dev_KernelSmoke` produce exactamente el mismo estado inicial de servicios sin excepciones NullReference.',
    ],
    risks: ['`Awake()` arbitrarios entre objetos de escena ejecutándose antes de que `EventBus` o `SettingsService` existan.'],
    mitigations: ['Ningún `MonoBehaviour` de infraestructura usa `Awake()` para lógica de negocio; toda inicialización pasa por el orden explícito de `GameBootstrapper`.'],
    bibleRelations: ['PE-TB-1.0 (TB-12)', 'EngineBootstrap.ts', 'PE-MDP-1.0 (MDP-17)'],
  },
  {
    id: 's0_sec_17',
    number: 17,
    code: 'S0-17',
    partId: 's0_part_3_kernel_core_scenes',
    title: 'GameBootstrapper',
    owners: ['Lead Software Architect', 'Principal Unity Engineer'],
    status: 'IMPLEMENTADO BASE',
    objectives: [
      'Implementar la raíz de composición (`Composition Root`) física y ligera que ensambla los servicios Kernel, ejecuta su inicialización asíncrona y protege su ciclo de vida (`DontDestroyOnLoad`).',
    ],
    deliverables: [
      'Clase `GameBootstrapper` y prefab `PF_GameBootstrapper` sin dependencias de gameplay.',
      'Manejo explícito de fallo en arranque (`BootRecoveryState`) con logs diagnósticos claros.',
    ],
    technicalTasks: [
      'Registrar servicios Kernel en `SimpleDIContainer` y `ServiceLocator` en orden topológico.',
      'Suscribir apagado ordenado en `OnApplicationQuit` y suspensión/reanudación segura móvil (`OnApplicationPause` / `OnApplicationFocus`).',
    ],
    dependencies: ['S0-16', 'S0-19', 'S0-20'],
    acceptanceCriteria: [
      'El apagado limpia todos los handles Addressables y suscripciones de `EventBus` sin memoria colgada en Domain Reload o salida.',
      'Pausa y reanudación en segundo plano Android/iOS preserva estado y flushea guardado si procede.',
    ],
    risks: ['Fugas de eventos estáticos si `Domain Reload` está deshabilitado durante iteración en Editor.'],
    mitigations: ['Limpieza explícita de cachés estáticas en `[RuntimeInitializeOnLoadMethod(SubsystemRegistration)]` y `Teardown()`.'],
    bibleRelations: ['PE-TB-1.0 (TB-12)', 'EngineBootstrap.ts'],
    codeExampleTitle: 'Assets/_Project/Scripts/Scenes/GameBootstrapper.cs',
    codeExampleCSharp: `using System.Threading;
using System.Threading.Tasks;
using UnityEngine;
using Estrecho.Core;
using Estrecho.Infrastructure;
using Estrecho.Platform;

namespace Estrecho.Scenes
{
    public sealed class GameBootstrapper : MonoBehaviour
    {
        [SerializeField] private PlatformProfileCatalogSO _profileCatalog;
        private SimpleDIContainer _container;
        private IGameManager _gameManager;
        private static bool _isBootstrapped;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => _isBootstrapped = false;

        private async void Start()
        {
            if (_isBootstrapped) { Destroy(gameObject); return; }
            _isBootstrapped = true;
            DontDestroyOnLoad(gameObject);
            await InitializeKernelAsync(destroyCancellationToken);
        }

        private async Task InitializeKernelAsync(CancellationToken ct)
        {
            _container = new SimpleDIContainer();
            var eventBus = new TypedEventBus();
            var logger = new GameLogger(eventBus);
            var profileService = new PlatformProfileService(_profileCatalog, logger);
            var settingsService = new SettingsService(eventBus, profileService);
            var saveSystem = new AtomicSaveSystem(eventBus, logger);

            _container.Register<IEventBus>(eventBus);
            _container.Register<IGameLogger>(logger);
            _container.Register<IPlatformProfileService>(profileService);
            _container.Register<ISettingsService>(settingsService);
            _container.Register<ISaveSystem>(saveSystem);

            ServiceLocator.AttachContainer(_container);
            _gameManager = new GameManager(_container, eventBus, logger);
            await _gameManager.InitializeKernelAsync(ct);
        }

        private void OnApplicationPause(bool paused) => _gameManager?.HandleApplicationPause(paused);
        private void OnDestroy()
        {
            _gameManager?.ShutdownKernel();
            ServiceLocator.Detach();
            _container?.Dispose();
            _isBootstrapped = false;
        }
    }
}`,
  },
];
