# PROJECT ESTRECHO — SPRINT 0: FOUNDATION / KERNEL (PE-S0-1.0)

**Código:** `PE-S0-1.0` · **Clasificación:** Documento Técnico de Ejecución — Primer Sprint Oficial (No Biblia) · **Estado:** APROBADO · EJECUCIÓN SPRINT 0 ACTIVA · **Versión:** `1.0` · **Ventana:** Semanas 1–4 · Pre-Vertical Slice (M0 → M1 KERNEL) · **Motor:** Unity 6 LTS (6000.0.x LTS) · URP Multiplataforma · IL2CPP

> **Mandato Kernel:** Sprint 0 NO crea nuevas mecánicas, NO modifica ninguna Biblia aprobada y NO redefine sistemas del canon. Su mandato exclusivo es implementar los cimientos técnicos aprobados en PE-GDB-1.0, PE-TB-1.0, PE-PR-1.0, PE-QA-1.0, PE-MDP-1.0 y atender las observaciones M1 de PE-AI-1.0.

## Resumen Ejecutivo
Sprint 0 (PE-S0-1.0) inaugura la producción técnica real de PROJECT ESTRECHO cerrando el puente entre la especificación aprobada (12 documentos oficiales) y el repositorio Unity 6 LTS + servidor autoritativo. Establece los límites modulares `.asmdef`, Git Flow, pipeline CI/CD automatizado, Bootstrap determinista, Service Locator + Contenedor DI explícito sin magia oculta, EventBus tipado, Save System versionado ISaveable con escritura atómica, SceneLoader con Addressables y streaming base 400×400m, perfiles estrictos de PC/Tablet/Móvil (6 GB RAM), Remote Config anti-P2W, observabilidad sin PII y las puertas técnicas exigidas para habilitar el hito M2 Vertical Slice sin deuda técnica crítica.

## Filosofía del Sprint 0 (10 Pilares)
1. Foundation First.
2. Modularidad.
3. Escalabilidad.
4. Reutilización.
5. Bajo acoplamiento.
6. Alta cohesión.
7. Código limpio.
8. Cero deuda técnica innecesaria.
9. Arquitectura preparada para 5+ años de evolución.
10. Multiplataforma desde el primer día (PC, Tablets y Teléfonos móviles).

## Dirección Técnica Responsable
- Chief Technology Officer (CTO)
- Lead Software Architect
- Technical Director
- Lead Gameplay Programmer
- DevOps Lead
- Principal Unity Engineer

## Árbol Oficial del Proyecto Unity 6 LTS
```text
PROJECT_ESTRECHO_UNITY/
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
    └── Schemas/                       # Esquemas JSON compatibles con DataManager v1.1
```

## Árbol del Repositorio Git + LFS + CI/CD
```text
repo-project-estrecho/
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
└── unity-client/                      # Raíz del proyecto Unity 6 LTS arriba detallado
```

## Arquitectura de Namespaces y Ensamblados (`.asmdef` Acíclicos)
| Assembly | Namespace Raíz | Ruta | Dependencias Permitidas | Propósito |
|---|---|---|---|---|
| `Estrecho.Core.asmdef` | `Estrecho.Core` | `Assets/_Project/Scripts/Core` | Estrecho.SharedContracts (DTO puros) | Contratos base (IGameService, ISaveable, SystemInitPhase, tipos de plataforma e invariantes puros sin lógica de escena). |
| `Estrecho.Infrastructure.asmdef` | `Estrecho.Infrastructure` | `Assets/_Project/Scripts/Infrastructure` | Estrecho.Core, Unity.Addressables, Unity.ResourceManager | Implementación del EventBus tipado, ServiceLocator, SimpleDIContainer, SaveSystem atómico, SettingsService, RemoteConfigService y GameLogger. |
| `Estrecho.Platform.asmdef` | `Estrecho.Platform` | `undefined` | Estrecho.Core, Estrecho.Infrastructure, Unity.InputSystem | Detección de hardware, perfiles PC/Tablet/Mobile 6 GB, adaptadores Input System multiplataforma y SafeArea. |
| `Estrecho.Scenes.asmdef` | `Estrecho.Scenes` | `undefined` | Estrecho.Core, Estrecho.Infrastructure, Unity.Addressables | GameBootstrapper, GameManager, SceneLoader asíncrono con transición limpia y StreamGridManager (cuadrantes 400x400m). |
| `Estrecho.Telemetry.asmdef` | `Estrecho.Telemetry` | `undefined` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Platform | Captura estructurada de latencias de carga, uso de memoria RAM/VRAM, thermal throttling y errores fatales sin PII. |
| `Estrecho.UIFramework.asmdef` | `Estrecho.UIFramework` | `undefined` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Platform, Unity.TextMeshPro | Controles reutilizables, router de vistas sin acoplamiento a sistemas de juego, adaptación táctil vs ratón/teclado. |
| `Estrecho.Debug.asmdef` | `Estrecho.DebugTools` | `Assets/_Project/Scripts/Debug` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Platform, Estrecho.Scenes, Estrecho.Telemetry | Consola in-game, overlay FPS/RAM/Chunks y selector rápido de perfil hardware. Excluido mediante define constraints en Release. |
| `Estrecho.Editor.asmdef` | `Estrecho.EditorTools` | `Assets/_Project/Scripts/Editor` | Estrecho.Core, Estrecho.Infrastructure, Estrecho.Scenes, Unity.Addressables.Editor | Solo Editor: AssetBudgetGate, validadores de prefabs/escenas, build CLI multiplataforma y generador de tablas DataManager. |

## Presupuestos de Plataforma Oficiales (PC / Tablet / Móvil 6 GB)
| Perfil | Target FPS | RAM Activa Máx | GC Alloc/Frame | Draw Calls | Audio Channels | Texture Compression | Streaming |
|---|---:|---:|---:|---:|---:|---|---|
| **PC Escritorio (Win64 / Steam)** | 60 | 4096 MB | 0 B | 1800 | 32 | BC7 / DXT5 | Anillo 3x3 activo + Preload direccional (4 cargas async max) |
| **Tablet (iPadOS / Android Tablet)** | 60 | 3072 MB | 0 B | 950 | 16 | ASTC 6x6 | Anillo 3x3 acotado (2 cargas async max) |
| **Teléfono Móvil (Floor 6 GB RAM)** | 30 | 2400 MB | 0 B | 550 | 8 | ASTC 8x8 / 6x6 UI | Secuencial estricto (1 carga async a la vez + purga lowMemory) |

## Índice Jerárquico de los 50 Apartados Técnicos
- **Parte I (S0-01 a S0-10):** Objetivos, Alcance, Arquitectura Unity 6 LTS y Git Flow
- **Parte II (S0-11 a S0-15):** CI/CD, Paquetes Oficiales, Addressables, Input Multiplataforma y Settings
- **Parte III (S0-16 a S0-29):** Núcleo Core (Bootstrap, DI, EventBus, Save, Player, Escenas y Streaming)
- **Parte IV (S0-30 a S0-40):** Perfiles PC/Tablet/Móvil, Logging, Telemetría, Tools y Pipelines CI
- **Parte V (S0-41 a S0-50):** QA, LiveOps, Seguridad, DoR/DoD, Backlog, Riesgos, ADR-S0 y Cierre

---
## Parte I — Objetivos, Alcance, Arquitectura Unity 6 LTS y Git Flow (S0-01 a S0-10)

### S0-01. Objetivos del Sprint
- **Estado:** IMPLEMENTADO BASE · **Responsables:** CTO, Technical Director, DevOps Lead · **Dependencias:** PE-MI-1.0, PE-TB-1.0, PE-MDP-1.0, PE-AI-1.0 (Dictamen Certificado c/ Obs.)
- **Relación con Biblias:** PE-TB-1.0 (TB-01..TB-06), PE-MDP-1.0 (MDP-17), PE-AI-1.0 (OBS-03)
- **Objetivos:**
  - Construir, compilar y validar el Kernel oficial de PROJECT ESTRECHO en Unity 6 LTS sin lógica de juego inventada fuera del canon.
  - Establecer el orden determinista de arranque (`Boot -> Platform -> Simulation/Streaming -> Shell Menu`) y la infraestructura modular `.asmdef`.
  - Cumplir la recomendación `OBS-03` de `PE-AI-1.0` instrumentando medición física de memoria, tiempo de arranque y streaming desde el Sprint 0.
- **Entregables:**
  - Repositorio Git inicializado con estructura modular `.asmdef` y proyecto Unity 6 LTS operativo.
  - Pipeline CI verde en Pull Requests con tests EditMode/PlayMode y validación automática de prefabs/assets.
  - Kernel mínimo ejecutable en PC Windows/Linux, Android (6 GB RAM) y perfil Tablet/iOS.
- **Tareas Técnicas:**
  - Alinear contratos entre `PE-TB-1.0`, `PE-MDP-1.0 (Fase 1 M1)` y la base demostrativa `src/engine/` en TypeScript.
  - Inicializar proyecto Unity 6000.0.x LTS con URP y configuración de texto forzado para todos los `.meta`.
  - Crear suite mínima de Smoke Test automatizado Boot → Menu → Save Roundtrip → Exit.
- **Criterios de Aceptación:**
  - Cero referencias circulares entre ensamblados `.asmdef`.
  - La escena `00_Boot` arranca el Kernel completo en menos de 1.8 s en PC y 3.0 s en móvil de 6 GB RAM.
  - Todos los 50 apartados de `PE-S0-1.0` disponen de responsable y puerta verificable en CI.
- **Riesgos:**
  - Deriva arquitectónica temprana si programadores empiezan prototipos de gameplay directamente en `MonoBehaviour` globales sin pasar por Kernel.
- **Mitigaciones:**
  - Bloqueo estricto de ramas mediante Branch Protection, Roslyn Analyzers y `.asmdef` que impiden referencias directas no autorizadas.

### S0-02. Alcance
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Director, Lead Software Architect · **Dependencias:** S0-01
- **Relación con Biblias:** PE-MDP-1.0 (Fase 1 M1), PE-PR-1.0 (Gate G1)
- **Objetivos:**
  - Delimitar con precisión quirúrgica lo que entra en Sprint 0: infraestructura, herramientas, build, perfiles multiplataforma, núcleo DI/EventBus/Save/Scenes y puertas QA.
  - Garantizar que todo sistema construido sea 100 % reutilizable durante los 5+ años de operación en vivo definidos en `PE-PR-1.0` y `PE-LO-1.2.5`.
- **Entregables:**
  - Documento vivo ejecutable `PE-S0-1.0` + checklist de cobertura 100 % de infraestructura.
  - Módulos núcleo compilando y cubiertos por tests unitarios automatizados.
- **Tareas Técnicas:**
  - Definir fronteras entre `Estrecho.Core` (agnóstico), `Estrecho.Infrastructure` y futuras capas de dominio (`Estrecho.Gameplay` en Sprint 1).
  - Implementar interfaces y clases base listas para que Sprint 1 (Vertical Slice) solo conecte sistemas sobre contratos firmes.
- **Criterios de Aceptación:**
  - 100 % del alcance trazado directamente a capítulos aprobados de `PE-TB-1.0`, `PE-PR-1.0` y `PE-QA-1.0`.
  - Aprobación unánime de CTO, Lead Software Architect y QA Lead antes de congelar Sprint 0.
- **Riesgos:**
  - Infiltración de tareas de Vertical Slice (ej. IA enemiga o vehículos) dentro de Sprint 0 retrasando los cimientos.
- **Mitigaciones:**
  - Rechazo automático en Sprint Planning de cualquier ticket de mecánica jugable; usar exclusivamente `Dev_KernelSmoke.unity`.

### S0-03. Exclusiones
- **Estado:** IMPLEMENTADO BASE · **Responsables:** CTO, Lead Gameplay Programmer · **Dependencias:** S0-02, PE-MDP-1.0 (MDP-24 VS)
- **Relación con Biblias:** PE-MI-1.0 (No Duplicidad), PE-PR-1.0 (Anti-Scope Creep)
- **Objetivos:**
  - Evitar pérdida de foco y deuda técnica prematura prohibiendo explícitamente contenido y mecánicas de gameplay en Sprint 0.
- **Entregables:**
  - Lista negativa auditada y vinculada en Jira/Linear para revisión diaria de alcance.
- **Tareas Técnicas:**
  - Excluir explícitamente: combate/armas reales, IA de infectados o facciones, vehículos/barcos jugables, misiones `M-01..50`, shaders finales de agua/follaje, UI artística definitiva, tienda cosmética y servidor multijugador dedicado completo (solo DTOs compartidos y contratos IReplicable).
  - Aislar cualquier stub visual bajo `TestSandboxes/` con etiqueta de descarte post-M1.
- **Criterios de Aceptación:**
  - Cero código de reglas de combate, crafteo o economía en ramas integradas durante Sprint 0.
  - Ningún asset de arte definitivo de gran peso (> 5 MB por textura) introducido en el repositorio.
- **Riesgos:**
  - Presión visual externa pidiendo capturas "bonitas" antes de cerrar la estabilidad del Kernel.
- **Mitigaciones:**
  - Comunicación ejecutiva basada en métricas de ingeniería (boot time, 0 B GC, CI verde, streaming determinista) durante la Review del Sprint 0.

### S0-04. Arquitectura del proyecto Unity
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Principal Unity Engineer · **Dependencias:** S0-01, PE-TB-1.0 (TB-08)
- **Relación con Biblias:** PE-TB-1.0 (TB-08, TB-09), PE-MDP-1.0 (MDP-18)
- **Objetivos:**
  - Implantar arquitectura limpia por capas y límites estrictos `.asmdef` que imposibiliten dependencias circulares y garanticen tiempos de compilación sub-5 segundos.
- **Entregables:**
  - 8 archivos `.asmdef` productivos + 2 `.asmdef` de testing (`EditMode` y `PlayMode`) con grafo acíclico dirigido (DAG).
  - Diagrama UML / Mermaid oficial de dependencias de módulos.
- **Tareas Técnicas:**
  - Configurar `overrideReferences` y `autoReferenced: false` en todos los `.asmdef` del proyecto.
  - Añadir analizador CI que aborte el PR si `Estrecho.Core` o `Estrecho.Infrastructure` referencian ensamblados de nivel superior.
- **Criterios de Aceptación:**
  - Recompilación incremental de un script en `Estrecho.Core` o `Estrecho.UIFramework` menor de 4.5 s en workstation de desarrollo.
  - Grafo DAG verificado automáticamente sin ciclos.
- **Riesgos:**
  - Acoplar UI o Debug directamente con sistemas internos sin pasar por interfaces `Estrecho.Core`.
- **Mitigaciones:**
  - Inyección exclusiva mediante interfaces (`ISettingsService`, `ISaveService`, `IEventBus`, `IPlatformProfileService`).
```mermaid
flowchart TB
  Shared[Estrecho.SharedContracts] --> Core[Estrecho.Core]
  Core --> Infra[Estrecho.Infrastructure]
  Infra --> Platform[Estrecho.Platform]
  Infra --> Scenes[Estrecho.Scenes]
  Platform --> Telemetry[Estrecho.Telemetry]
  Platform --> UI[Estrecho.UIFramework]
  Scenes --> Debug[Estrecho.Debug (#if PE_DEV_TOOLS)]
  Telemetry --> Debug
  Editor[Estrecho.Editor (Editor Only)] --> Infra
  Editor --> Scenes
```

### S0-05. Organización definitiva de carpetas
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Technical Director · **Dependencias:** S0-04
- **Relación con Biblias:** PE-AB-1.0 (Nomenclatura Unity), PE-TB-1.0 (TB-07), PE-AI-1.0 (AI-12)
- **Objetivos:**
  - Estandarizar la taxonomía física única en disco (`Assets/_Project/*`) separando código propietario, assets externos y escenas Sandbox.
- **Entregables:**
  - Árbol definitivo de carpetas en repositorio con ficheros `.keep` documentados y bloqueados.
  - Regla `FolderStructureValidator` en `Estrecho.Editor`.
- **Tareas Técnicas:**
  - Crear jerarquía completa `_Project/{Art,Audio,Config,Prefabs,Scenes,ScriptableObjects,Scripts}` y aislar SDKs de terceros en `/Assets/Plugins`.
  - Configurar exclusión estricta de `TestSandboxes/` en `EditorBuildSettings` para builds Staging/Release.
- **Criterios de Aceptación:**
  - Ningún script o prefab propietario reside en la raíz de `Assets/`.
  - Validador automático de estructura pasa en el 100 % de commits.
- **Riesgos:**
  - Paquetes de la Asset Store o SDKs ensuciando rutas raíz con colisiones de archivos.
- **Mitigaciones:**
  - Cuarentena obligatoria de terceros dentro de `/Assets/ThirdParty/<Vendor>` revisada por Technical Lead antes de importar.

### S0-06. Convenciones de nomenclatura
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Technical Director · **Dependencias:** S0-05, PE-AB-1.0
- **Relación con Biblias:** PE-AI-1.0 (AI-12), PE-AB-1.0 (AB-44), PE-MDP-1.0 (MDP-19)
- **Objetivos:**
  - Unificar prefijos de prefabs, ScriptableObjects, escenas, namespaces C#, eventos y archivos de entrada para eliminar fricción entre programación, arte y diseño.
- **Entregables:**
  - Documento `.editorconfig` + reglas Roslyn + guía rápida integrada en `Estrecho.Editor`.
- **Tareas Técnicas:**
  - Aplicar convenciones: Interfaces `IName`, ScriptableObjects `SO_Domain_Name`, Prefabs `PF_Domain_Name`, Materiales `M_Domain_Surface`, Texturas `T_Asset_D/N/MRO`, Escenas `XX_Name`, Eventos `On<PastTense>Event` (`struct readonly`).
  - Enforzar nomenclatura PascalCase para métodos públicos, `_camelCase` para campos privados y `camelCase` para parámetros.
- **Criterios de Aceptación:**
  - Cero warnings Roslyn bloqueantes en los ensamblados Kernel.
  - Validador automático rechaza assets nuevos que incumplan el prefijo del directorio destino.
- **Riesgos:**
  - Inconsistencias menores cuando se incorpore personal externo en Alpha (`M3`).
- **Mitigaciones:**
  - Verificación en pre-commit/PR y auto-renombrador asistido en herramientas de Editor (`S0-36`).

### S0-07. Configuración de Unity 6 LTS
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Principal Unity Engineer, CTO · **Dependencias:** S0-01, PE-TB-1.0 (TB-10)
- **Relación con Biblias:** PE-TB-1.0 (TB-01, TB-10, TB-31), PE-MDP-1.0 (MDP-17)
- **Objetivos:**
  - Bloquear la versión exacta de Unity 6 LTS, backend de scripting IL2CPP, URP Multiplataforma y ajustes de compilación/serialización deterministas.
- **Entregables:**
  - Archivo `ProjectSettings/ProjectVersion.txt` bloqueado en `6000.0.x LTS`.
  - 3 presets `UniversalRenderPipelineAsset` (`PC`, `Tablet`, `Mobile_6GB`) y `ProjectSettings/` auditados.
- **Tareas Técnicas:**
  - Configurar `Asset Serialization Mode: Force Text`, `Version Control Mode: Visible Meta Files`, `.NET Standard 2.1`, `IL2CPP` y `Managed Stripping Level: Medium` (con `link.xml` verificado).
  - Activar `Incremental GC`, desactivar módulos físicos/AR/VR no usados y fijar Linear Color Space en todas las plataformas.
  - Activar `Enter Play Mode Options` (sin domain reload opcional solo en sandboxes dev, completo en CI).
- **Criterios de Aceptación:**
  - ProjectSettings compila limpiamente en Windows/Linux Editor y CLI headless de CI sin intervención manual.
  - Color Space Linear y URP verificados en las 3 configuraciones de calidad.
- **Riesgos:**
  - Actualizaciones menores automáticas de Unity introduciendo cambios en shaders o Addressables entre máquinas del equipo.
- **Mitigaciones:**
  - Versión exacta pinneada en `ProjectVersion.txt` e instalador estandarizado mediante script DevOps (`Unity Hub CLI`).

### S0-08. Configuración del proyecto Git
- **Estado:** IMPLEMENTADO BASE · **Responsables:** DevOps Lead, Principal Unity Engineer · **Dependencias:** S0-05
- **Relación con Biblias:** PE-PR-1.0 (PR-31), PE-MDP-1.0 (MDP-20)
- **Objetivos:**
  - Configurar Git + Git LFS de alto rendimiento para evitar bloat de repositorio con archivos binarios pesados y conflictos en YAML de Unity.
- **Entregables:**
  - `.gitignore`, `.gitattributes` (LFS), `.githooks/pre-commit` y `SmartMerge (UnityYAMLMerge)` documentado.
- **Tareas Técnicas:**
  - Rastrear en Git LFS: `.fbx`, `.blend`, `.png`, `.tga`, `.exr`, `.psd`, `.wav`, `.ogg`, `.mp4`, `.cubemap`, `.asset` binarios.
  - Prohibir mediante hook `pre-commit` la subida de archivos > 20 MB fuera de LFS o escenas sin su `.meta` emparejado.
  - Activar `file-locking` de LFS para escenas `.unity` y prefabs críticos `PF_Core*`.
- **Criterios de Aceptación:**
  - Simulación de commit con PNG sin LFS o `.meta` huérfano es rechazada automáticamente por el hook.
  - Clonado inicial limpio con LFS bajo demanda menor de 3 minutos en fibra estándar.
- **Riesgos:**
  - Corrupción silenciosa de escenas por merges concurrentes de texto en YAML complejo.
- **Mitigaciones:**
  - Política de prefabs atómicos por área, escena `02_WorldPersistent` minimalista y `git lfs lock` en escenas compartidas.

### S0-09. Estrategia Git Flow
- **Estado:** IMPLEMENTADO BASE · **Responsables:** DevOps Lead, Technical Director · **Dependencias:** S0-08, PE-PR-1.0, PE-QA-1.0
- **Relación con Biblias:** PE-PR-1.0 (PR-31, PR-32), PE-QA-1.0 (Release & Canary), PE-MDP-1.0 (MDP-20)
- **Objetivos:**
  - Implantar modelo de ramas disciplinado (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`) alineado con despliegues Canary y Stage-Gates.
- **Entregables:**
  - Reglas de protección activas en servidor Git y plantilla oficial de Pull Request.
- **Tareas Técnicas:**
  - Configurar `main` (siempre desplegable, etiquetada `vMAJOR.MINOR.PATCH-build.N`) y `develop` (integración continua diaria).
  - Exigir 2 aprobaciones en PR (`Architecture/Domain Reviewer` + `CI Green Check`) con rebase o squash limpio y prefijos semánticos (`feat:`, `fix:`, `perf:`, `chore:`).
- **Criterios de Aceptación:**
  - Imposible hacer push directo a `main` o `develop`.
  - Toda rama `feature/*` caduca o se re-integra antes de 5 días hábiles para evitar merges gigantes.
- **Riesgos:**
  - Ramas largas desincronizadas generando conflictos destructivos en Addressables o prefabs.
- **Mitigaciones:**
  - Integración basada en Feature Flags (`RemoteConfig`) que permite mergear código incompleto apagado con seguridad.
```mermaid
gitGraph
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
  merge release/m1-kernel tag: "v0.1.0-m1"
```

### S0-10. Configuración CI/CD
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** DevOps Lead, CTO · **Dependencias:** S0-07, S0-09
- **Relación con Biblias:** PE-PR-1.0 (PR-32..34), PE-QA-1.0 (QA-15..18), PE-AI-1.0 (REC-01)
- **Objetivos:**
  - Automatizar verificación en cada Pull Request y compilación nocturna multiplataforma sin dependencia de máquinas locales de desarrolladores.
- **Entregables:**
  - 3 workflows CI/CD (`pr-validation.yml`, `nightly-multiplatform.yml`, `addressables-verify.yml`) con caché persistente de `Library/`.
- **Tareas Técnicas:**
  - Configurar runner headless Unity 6 LTS con caché de `Library/` para reducir tiempos PR bajo 12 minutos.
  - Integrar reporte JUnit de EditMode/PlayMode, análisis estático Roslyn, chequeo de tamaño de build y firma temporal de artefactos.
  - Publicar artefactos nocturnos trazables (`Win64` + `Android ARM64 APK`) en almacenamiento interno para QA.
- **Criterios de Aceptación:**
  - Un PR que rompa compilación IL2CPP o falle un test del Kernel bloquea el merge automáticamente.
  - Build nocturno genera artefactos descargables y reporte de huella RAM/tamaño de disco antes de las 07:00 UTC.
- **Riesgos:**
  - Tiempos de CI lentos por invalidación de caché `Library/` ralentizando al equipo en horas pico.
- **Mitigaciones:**
  - Separar Pipeline PR rápido (EditMode + PC Smoke < 10 min) de compilación pesada Android/iOS IL2CPP en cola nocturna y pre-release.

---
## Parte II — CI/CD, Paquetes Oficiales, Addressables, Input Multiplataforma y Settings (S0-11 a S0-15)

### S0-11. Paquetes oficiales
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Technical Director · **Dependencias:** S0-07
- **Relación con Biblias:** PE-TB-1.0 (TB-11), PE-SM-1.0 (Seguridad Licencias/IP)
- **Objetivos:**
  - Fijar la lista blanca estricta de paquetes UPM de Unity 6 LTS con versiones pinneadas, prohibiendo dependencias experimentales inestables en Kernel.
- **Entregables:**
  - `Packages/manifest.json` y `Packages/packages-lock.json` auditados y sellados.
- **Tareas Técnicas:**
  - Incluir estrictamente: `com.unity.render-pipelines.universal`, `com.unity.inputsystem`, `com.unity.addressables`, `com.unity.textmeshpro` (integrado en UGUI 6), `com.unity.test-framework`, `com.unity.profiling.core`, `com.unity.burst` y `com.unity.collections` (para futuros jobs sin GC).
  - Eliminar paquetes innecesarios (Visual Scripting, Analytics heredado legacy, Timeline si no se usa en S0, Collaborate).
- **Criterios de Aceptación:**
  - Cero paquetes en versión `-preview` o `-exp` dentro del `manifest.json` de producción.
  - Licencias auditadas al 100 % compatibles con distribución comercial Steam/Apple/Google.
- **Riesgos:**
  - Instalación ad-hoc de paquetes experimentales por conveniencia que luego rompen exportación móvil IL2CPP.
- **Mitigaciones:**
  - Cambio de `manifest.json` y `packages-lock.json` restringido exclusivamente a revisores de `Technical Director` / `CTO`.

### S0-12. Addressables
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Lead Software Architect · **Dependencias:** S0-11, S0-05
- **Relación con Biblias:** PE-TB-1.0 (TB-19, TB-31), PE-MDP-1.0 (MDP-18), PE-AI-1.0 (AI-38)
- **Objetivos:**
  - Configurar `Unity Addressables` como sistema único de carga desacoplada y liberación determinista de memoria para escenas, prefabs y audio.
- **Entregables:**
  - Grupos base creados (`Core_Local`, `UI_Shell`, `World_Sectors`, `Test_Sandbox_Excluded`) con políticas `LZ4` local y `Cache` preparado para futuro contenido remoto estacional.
  - Wrapper `IAssetHandle<T>` / `IAddressableProvider` con tracking de fugas de referencias.
- **Tareas Técnicas:**
  - Desactivar carga implícita desde carpetas `Resources/` prohibiendo su creación en el validador de assets.
  - Configurar esquemas de compresión diferenciados (`LZ4` rápido para carga móvil sin picos de CPU).
  - Implementar chequeo de duplicados en CI (`Analyze Rules -> Check Duplicate Bundle Dependencies`).
- **Criterios de Aceptación:**
  - Build limpia construye catálogo Addressables sin duplicados ni errores en PC y Android.
  - Test automatizado de carga y `Release()` verifica retorno de memoria manejada al baseline.
- **Riesgos:**
  - Fugas de `AsyncOperationHandle` provocando crecimiento continuo de RAM tras transiciones repetidas de escena o sectores.
- **Mitigaciones:**
  - Contenedor `HandleScope` ligado al ciclo de vida de cada escena/cuadrante que libera automáticamente todo handle al descargar.

### S0-13. Input System
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Gameplay Programmer, Principal Unity Engineer · **Dependencias:** S0-11, PE-TB-1.0 (TB-16)
- **Relación con Biblias:** PE-TB-1.0 (TB-16), PE-AB-1.0 (Accesibilidad), InputManager.ts
- **Objetivos:**
  - Migrar toda captura de entrada al Nuevo Unity Input System (`com.unity.inputsystem`) desacoplando hardware físico de acciones lógicas.
- **Entregables:**
  - Asset `ProjectEstrecho.inputactions` generando clase C# tipada (`EstrechoInputActions`) + servicio `IInputRouter`.
  - Mapas iniciales estrictos de Kernel: `UI` (navegación menús) y `PlayerCore` (Move, Look, Interact, Sprint, Pause).
- **Tareas Técnicas:**
  - Prohibir lecturas directas de `UnityEngine.Input.*` mediante regla Roslyn en código nuevo.
  - Implementar persistencia JSON de rebinding de teclas en `SettingsService` respetando `ISaveable`.
- **Criterios de Aceptación:**
  - Cambiar mapa `UI <-> PlayerCore` detiene al instante acciones residuales del mapa previo.
  - Rebinding personalizado sobrevive reinicio completo del cliente.
- **Riesgos:**
  - Lecturas directas dispersas en futuros scripts rompiendo soporte de mando o accesibilidad.
- **Mitigaciones:**
  - Único punto de verdad en `IInputRouter` emitido como eventos/comandos hacia consumidores.

### S0-14. Nuevo Input multiplataforma
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Gameplay Programmer, UI Technical Lead · **Dependencias:** S0-13, S0-31, S0-32
- **Relación con Biblias:** PE-GDB-1.0 (Paridad Anti-P2W), PE-AI-1.0 (AI-40), PE-TB-1.0 (TB-16)
- **Objetivos:**
  - Garantizar paridad justa e intuitiva entre Teclado+Ratón (PC), Mando y Controles Táctiles Dinámicos (Tablet/Móvil) sin ventaja injusta automática.
- **Entregables:**
  - Detección en caliente (`InputDeviceSwitch`) con evento `OnInputSchemeChanged(InputScheme)` para adaptar iconos HUD y UI táctil al instante.
  - Capa base de Joystick Virtual flotante y zonas táctiles configurables en `Estrecho.Platform`.
- **Tareas Técnicas:**
  - Implementar `TouchControlOverlay` sensible a `SafeArea` de iOS/Android con zona muerta configurable y curva de sensibilidad independiente.
  - Exponer metadatos de esquema de entrada activo para futuro matchmaking equilibrado (`OBS-03` / `AI-40`).
- **Criterios de Aceptación:**
  - Conectar o tocar teclado, gamepad o pantalla táctil actualiza en < 100 ms el esquema activo y los glifos mostrados en UI.
  - Cero errores de toque fantasma o colisión con gestos del sistema operativo en bordes Android/iOS.
- **Riesgos:**
  - Ventajas competitivas o latencia asimétrica entre entrada táctil y ratón en combate futuro.
- **Mitigaciones:**
  - Separación lógica del esquema reportado al protocolo de sesión y parametrización de asistencia táctil estrictamente acotada por `PE-GDB-1.0`.

### S0-15. Sistema de configuración global
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Director, Lead Software Architect · **Dependencias:** S0-14, S0-22, S0-30, S0-31, S0-32
- **Relación con Biblias:** PE-TB-1.0 (TB-14), SettingsManager.ts, PE-AU-1.0 (Accesibilidad)
- **Objetivos:**
  - Centralizar todos los ajustes del usuario y del cliente (Gráficos, Audio, Controles, Red/Idioma y Accesibilidad) con persistencia atómica y aplicación reactiva.
- **Entregables:**
  - Interfaz `ISettingsService` e implementación `SettingsService` sincronizada con las 5 categorías de `SettingsManager.ts`.
  - Contrato de lectura/escritura inmediata con validación de rangos seguros.
- **Tareas Técnicas:**
  - Mapear 5 categorías oficiales: `Video/Quality`, `Audio (10 buses)`, `Controls/Input`, `Gameplay/Language (es/en)` y `Accessibility (subtítulos, contraste, daltonismo)`.
  - Aplicar defaults automáticos según el `PlatformProfile` detectado en el primer arranque.
- **Criterios de Aceptación:**
  - Modificar volumen, idioma (`es/en`) o calidad gráfica aplica cambios sin reiniciar el juego ni provocar fugas.
  - Archivo corrupto de settings revierte limpiamente a valores por defecto del perfil hardware activo.
- **Riesgos:**
  - Uso anárquico de `PlayerPrefs` sueltos imposibles de migrar o sincronizar entre dispositivos.
- **Mitigaciones:**
  - Prohibición total de `PlayerPrefs` en reglas Roslyn; todo ajuste reside en `SettingsData v1` serializado por `SaveSystem`.

---
## Parte III — Núcleo Core (Bootstrap, DI, EventBus, Save, Player, Escenas y Streaming) (S0-16 a S0-29)

### S0-16. Bootstrap del proyecto
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Principal Unity Engineer · **Dependencias:** S0-04, S0-12
- **Relación con Biblias:** PE-TB-1.0 (TB-12), EngineBootstrap.ts, PE-MDP-1.0 (MDP-17)
- **Objetivos:**
  - Garantizar un único punto de entrada determinista sin condiciones de carrera (`Race Conditions`), independientemente de qué escena se abra en el Editor.
- **Entregables:**
  - Secuencia `RuntimeInitializeOnLoadMethod(BeforeSceneLoad)` + escena `00_Boot.unity`.
  - Contrato topológico en 4 fases idéntico a `SystemInitPhase` (`FOUNDATION -> PLATFORM -> SIMULATION -> DOMAIN`).
- **Tareas Técnicas:**
  - Asegurar que abrir cualquier escena de prueba en Unity Editor invoca automáticamente el Bootstrap kernel si aún no está inicializado.
  - Medir cronométricamente el tiempo de inicialización de cada fase en consola y telemetría local.
- **Criterios de Aceptación:**
  - Arrancar desde `00_Boot` o directamente desde `Dev_KernelSmoke` produce exactamente el mismo estado inicial de servicios sin excepciones NullReference.
- **Riesgos:**
  - `Awake()` arbitrarios entre objetos de escena ejecutándose antes de que `EventBus` o `SettingsService` existan.
- **Mitigaciones:**
  - Ningún `MonoBehaviour` de infraestructura usa `Awake()` para lógica de negocio; toda inicialización pasa por el orden explícito de `GameBootstrapper`.

### S0-17. GameBootstrapper
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Principal Unity Engineer · **Dependencias:** S0-16, S0-19, S0-20
- **Relación con Biblias:** PE-TB-1.0 (TB-12), EngineBootstrap.ts
- **Objetivos:**
  - Implementar la raíz de composición (`Composition Root`) física y ligera que ensambla los servicios Kernel, ejecuta su inicialización asíncrona y protege su ciclo de vida (`DontDestroyOnLoad`).
- **Entregables:**
  - Clase `GameBootstrapper` y prefab `PF_GameBootstrapper` sin dependencias de gameplay.
  - Manejo explícito de fallo en arranque (`BootRecoveryState`) con logs diagnósticos claros.
- **Tareas Técnicas:**
  - Registrar servicios Kernel en `SimpleDIContainer` y `ServiceLocator` en orden topológico.
  - Suscribir apagado ordenado en `OnApplicationQuit` y suspensión/reanudación segura móvil (`OnApplicationPause` / `OnApplicationFocus`).
- **Criterios de Aceptación:**
  - El apagado limpia todos los handles Addressables y suscripciones de `EventBus` sin memoria colgada en Domain Reload o salida.
  - Pausa y reanudación en segundo plano Android/iOS preserva estado y flushea guardado si procede.
- **Riesgos:**
  - Fugas de eventos estáticos si `Domain Reload` está deshabilitado durante iteración en Editor.
- **Mitigaciones:**
  - Limpieza explícita de cachés estáticas en `[RuntimeInitializeOnLoadMethod(SubsystemRegistration)]` y `Teardown()`.
- **Implementación C# Base (Assets/_Project/Scripts/Scenes/GameBootstrapper.cs):**
```csharp
using System.Threading;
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
}
```

### S0-18. GameManager
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Director, Lead Software Architect · **Dependencias:** S0-17, S0-21
- **Relación con Biblias:** PE-TB-1.0 (TB-12), GameManager.ts
- **Objetivos:**
  - Implementar la máquina de estados maestra del ciclo de vida del cliente (`Booting -> MainMenu -> LoadingWorld -> ActiveSession -> Paused -> Shutdown`) sin contener reglas de combate ni economía.
- **Entregables:**
  - Interfaz `IGameManager` y clase `GameManager` conectada por `EventBus` y validada frente a `GameManager.ts`.
- **Tareas Técnicas:**
  - Implementar transiciones de estado atómicas validadas por tabla de adyacencia (rechazar saltos ilegales como `Booting -> Paused`).
  - Ejecutar el ciclo de inicialización ordenado de `IGameService` por `SystemInitPhase`.
- **Criterios de Aceptación:**
  - Cualquier transición de estado emite `OnGameStateChangedEvent` después de completar la salida/entrada de escena.
  - Reintento seguro si la transición de escena falla (`Rollback -> MainMenu`).
- **Riesgos:**
  - Convertir `GameManager` en un "God Object" que conozca todos los futuros módulos de juego.
- **Mitigaciones:**
  - `GameManager` solo orquesta fases de arranque y estado macro de sesión; se comunica exclusivamente vía interfaces `IGameService` y `IEventBus`.
```mermaid
stateDiagram-v2
  [*] --> Booting
  Booting --> MainMenu: KernelReady
  MainMenu --> LoadingWorld: StartSession / ContinueSlot
  LoadingWorld --> ActiveSession: PersistentAndRing0Ready
  LoadingWorld --> MainMenu: LoadFailedRecoverable
  ActiveSession --> Paused: PauseRequested / MobileFocusLost
  Paused --> ActiveSession: ResumeRequested
  ActiveSession --> LoadingWorld: SectorTeleport / QuitToMenuLoading
  ActiveSession --> Shutdown: AppQuit
  Paused --> Shutdown: AppQuit
```

### S0-19. Service Locator
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect · **Dependencias:** S0-20, ServiceRegistry.ts
- **Relación con Biblias:** PE-TB-1.0 (TB-08), ServiceRegistry.ts
- **Objetivos:**
  - Proveer acceso controlado O(1) para bordes de Unity (`MonoBehaviour` de escenas dinámicas/UI) hacia los servicios registrados sin crear Singletons globales dispersos.
- **Entregables:**
  - Clase estática delgada `ServiceLocator` delegando exclusivamente al `SimpleDIContainer` activo (`ServiceRegistry`).
- **Tareas Técnicas:**
  - Restringir uso mediante regla arquitectónica: permitido en capas de vista/scene adapters; prohibido entre servicios del Kernel (que usan DI por constructor).
  - Soportar reemplazo limpio por Mocks en tests EditMode/PlayMode sin estado residual.
- **Criterios de Aceptación:**
  - Resolve lanza excepción descriptiva inmediata si un servicio aún no está registrado.
  - `TryResolve<T>` permite degradación elegante en escenas Sandbox aisladas.
- **Riesgos:**
  - Abuso generalizado de `ServiceLocator.Get<T>()` ocultando dependencias entre clases de lógica pura.
- **Mitigaciones:**
  - Code Review + analizador arquitectónico que marca llamadas de `ServiceLocator` dentro de `Estrecho.Infrastructure`.
- **Implementación C# Base (Assets/_Project/Scripts/Infrastructure/ServiceLocator.cs):**
```csharp
using System;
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
}
```

### S0-20. Dependency Injection
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Principal Unity Engineer · **Dependencias:** S0-04, S0-07
- **Relación con Biblias:** PE-TB-1.0 (TB-08, TB-31), EngineBootstrap.ts
- **Objetivos:**
  - Establecer inyección de dependencias por constructor rápida, sin reflexión pesada en tiempo de ejecución ni código oculto incompatible con IL2CPP / AOT móvil.
- **Entregables:**
  - `SimpleDIContainer` explícito (registro manual O(1) sin Reflection Emit) compatible con Unity IL2CPP iOS/Android.
- **Tareas Técnicas:**
  - Garantizar 0 asignaciones dinámicas durante gameplay (resolución únicamente durante fases de Bootstrap y carga de escena).
  - Soportar ciclos de vida `Singleton` (Kernel) y `Scoped` (por sesión cargada).
- **Criterios de Aceptación:**
  - Cero errores de stripping IL2CPP en Android/iOS Release builds.
  - Tests unitarios inyectan dobles/fakes en constructores sin necesitar arrancar escena Unity.
- **Riesgos:**
  - Adoptar frameworks DI basados en reflexión dinámica (Zenject/Reflex mal configurado) causando tirones en boot móvil o fallos de AOT.
- **Mitigaciones:**
  - Contenedor explícito ultraligero (< 150 líneas C#) totalmente AOT-safe y auditado (`ADR-S0-001`).

### S0-21. Event Bus
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Lead Gameplay Programmer · **Dependencias:** S0-04, EventBus.ts
- **Relación con Biblias:** PE-TB-1.0 (TB-09), EventBus.ts, PE-AI-1.0 (AI-15)
- **Objetivos:**
  - Implementar bus de eventos fuertemente tipado con structs `readonly` (cero boxing/allocations), prioridad y cola diferida de fin de frame equivalente a `EventManager.ts`.
- **Entregables:**
  - Interfaz `IEventBus` y `TypedEventBus` con `Subscribe<T>()`, `Publish<T>()` y `Queue<T>()`/`FlushQueue()`.
  - Manejo de suscripciones mediante `IDisposable` sin fugas de memoria.
- **Tareas Técnicas:**
  - Implementar lista de canales indexada por tipo genérico estático (`Channel<TEvent>`) logrando `0 B GC Alloc` en emisiones frecuentes.
  - Aislar excepciones de un suscriptor para no abortar el despacho al resto ni congelar el bucle principal.
- **Criterios de Aceptación:**
  - 10.000 publicaciones en benchmark móvil registran `0 B` de asignación en GC Heap.
  - Unsubscribe durante un `Publish()` es seguro sin `InvalidOperationException`.
- **Riesgos:**
  - Fugas de `MonoBehaviour` destruidos que olvidaron disponer su suscripción al descargar un sector.
- **Mitigaciones:**
  - Extensión `SubscribeTo(bus, handler, destroyCancellationToken)` vinculada automáticamente al token de destrucción Unity 6.
- **Implementación C# Base (Assets/_Project/Scripts/Infrastructure/TypedEventBus.cs):**
```csharp
using System;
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
}
```

### S0-22. Save System
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Director, Principal Unity Engineer · **Dependencias:** S0-21, PE-TB-1.0 (TB-20), SaveManager.ts
- **Relación con Biblias:** PE-TB-1.0 (TB-20), PE-QA-1.0 (Sev-0 Cero Corrupción), PE-AI-1.0 (AI-42)
- **Objetivos:**
  - Construir persistencia local atómica, versionada (`SaveEnvelope v1`) con checksum SHA-256 e interfaces `ISaveable` idénticas conceptualmente a `SaveManager.ts`.
- **Entregables:**
  - Contratos `ISaveable` (`SaveKey`, `CaptureStateJson()`, `RestoreStateJson(schemaVersion, json)`) + `AtomicSaveSystem`.
  - Migrador automático de esquema y respaldo `.bak` ante escritura interrumpida.
- **Tareas Técnicas:**
  - Implementar patrón `write-to-temp -> flush -> verify checksum -> atomic rename -> rotate .bak` para tolerar cortes de energía o kill en móvil.
  - Separar almacenamiento de `Settings` (global) y `SaveSlots 1..N` (partidas).
- **Criterios de Aceptación:**
  - Simular corrupción deliberada del fichero principal restaura limpiamente el respaldo `.bak` sin crashear.
  - Guardar 5 MB de estado simulado tarda < 60 ms en hilo background sin bloquear framerate.
- **Riesgos:**
  - Corrupción de partida en iOS/Android si el usuario cierra la app deslizando durante un autoguardado.
- **Mitigaciones:**
  - Escritura asíncrona en buffer temporal + swap atómico POSIX/Win32 y anillo de 2 backups validados por hash.

### S0-23. Configuración del Player
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Gameplay Programmer, Principal Unity Engineer · **Dependencias:** S0-13, S0-22, S0-26
- **Relación con Biblias:** PE-TB-1.0 (TB-17, TB-31), PE-AU-1.0 (Listener Único)
- **Objetivos:**
  - Crear la carcasa estructural mínima del jugador (`PF_PlayerShell`) desacoplada de mecánicas futuras para validar cámara, posición espacial, `StreamZoneAnchor` y persistencia `ISaveable`.
- **Entregables:**
  - Prefab `PF_PlayerShell` (Anchor Transform, `CharacterController` neutro o proxy cápsula Sandbox, `AudioListener` único, `PlayerSessionIdentity` `ISaveable`).
- **Tareas Técnicas:**
  - Verificar que solo existe exactamente 1 `AudioListener` activo en escena durante toda transición.
  - Conectar lectura pasiva de `IInputRouter` únicamente en `Dev_KernelSmoke` para desplazar la cámara/anchor entre cuadrantes de streaming.
- **Criterios de Aceptación:**
  - El proxy Player navega por los bordes 400×400m disparando carga/descarga de cuadrantes y guarda/restaura su coordenada exacta tras reiniciar.
- **Riesgos:**
  - Mezclar ya estadísticas de hambre/combate en el shell base violando la separación entre Sprint 0 y Sprint 1.
- **Mitigaciones:**
  - Mantener `PlayerShell` limitado a Transform, InputAnchor y AudioListener; las estadísticas vivirán en componentes acoplados en Sprint 1.

### S0-24. Sistema de escenas
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Lead Software Architect · **Dependencias:** S0-05, S0-12
- **Relación con Biblias:** PE-TB-1.0 (TB-18, TB-19), PE-MDP-1.0 (MDP-18)
- **Objetivos:**
  - Definir topología multi-escena aditiva oficial (`00_Boot`, `01_MainMenu`, `02_WorldPersistent` + sectores aditivos) eliminando monolith scenes imposibles de versionar en equipo.
- **Entregables:**
  - 3 escenas núcleo bloqueadas en repositorio + catálogo tipado `SceneCatalogSO` sin strings mágicos.
- **Tareas Técnicas:**
  - Prohibir `SceneManager.LoadScene("NombreEnTexto")` mediante análisis estático; exigir `SceneId` tipado.
  - Separar iluminación global persistente en `02_WorldPersistent` de geometría regional aditiva.
- **Criterios de Aceptación:**
  - Cada escena base pesa < 5 MB sin referencias pesadas innecesarias.
  - Equipos múltiples pueden editar regiones aditivas futuras en paralelo sin colisionar en Git.
- **Riesgos:**
  - Duplicación de `EventSystem`, `AudioListener` o cámaras activas al combinar escenas aditivas.
- **Mitigaciones:**
  - `SceneIntegrityValidator` en CI verifica que sub-escenas aditivas no contengan `MainCamera`, `EventSystem` ni `AudioListener` duplicados.

### S0-25. Scene Loader
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer · **Dependencias:** S0-12, S0-24, S0-21
- **Relación con Biblias:** PE-TB-1.0 (TB-19), PE-QA-1.0 (Soak Memory Test)
- **Objetivos:**
  - Construir cargador asíncrono con reporte real de progreso (`0..1`), pantalla de transición anti-hitching, limpieza de memoria y cancelación segura.
- **Entregables:**
  - Interfaz `ISceneLoader` y servicio `AddressableSceneLoader` con transición mínima suavizada.
- **Tareas Técnicas:**
  - Implementar pipeline: FadeOut -> Unload prev scene -> `Resources.UnloadUnusedAssets()` + `GC.Collect(1)` controlado en pantalla negra -> Load Addressable scene async -> Activate -> Notify EventBus -> FadeIn.
  - Incluir watchdog de timeout para detectar escenas bloqueadas en móviles lentos.
- **Criterios de Aceptación:**
  - 50 ciclos consecutivos `MainMenu <-> WorldPersistent` en PlayMode Test dejan la memoria RAM estabilizada (< 2 % deriva).
- **Riesgos:**
  - Invocar `GC.Collect` durante gameplay activo o solapar dos peticiones concurrentes de carga de escena.
- **Mitigaciones:**
  - Mutex lógico `_isTransitioning` que encola o rechaza dobles clics y ejecuta colección únicamente con transición visual opaca activa.

### S0-26. Streaming base
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Principal Unity Engineer, Technical Director · **Dependencias:** S0-24, S0-25, S0-30, S0-31, S0-32, WorldManager.ts
- **Relación con Biblias:** PE-TB-1.0 (TB-18, TB-19), PE-GDB-1.0 (Mapa 3200x3200m), PE-AI-1.0 (OBS-03)
- **Objetivos:**
  - Implementar el motor espacial de rejilla 8×8 de cuadrantes `400×400m` (`3200×3200m` totales) cargando por anillos alrededor del Player sin congelar el hilo principal.
- **Entregables:**
  - `StreamGridManager` y prefabs `PF_StreamZoneAnchor` con presets placeholder vacíos validando anillos (`Ring 0 Active`, `Ring 1 Preload`, `Unload Hysteresis`).
- **Tareas Técnicas:**
  - Aplicar histéresis espacial (+40m en descarga) para impedir thrashing si el jugador camina oscilando sobre la frontera exacta de un cuadrante.
  - Limitar cargas/descargas simultáneas según el perfil activo (`PC: 4 concurrent`, `Tablet: 2`, `Mobile 6GB: 1`).
- **Criterios de Aceptación:**
  - Cruzar bordes a velocidad máxima de vehículo proxy no genera tirones > 16.6 ms en PC ni > 33.3 ms en móvil.
  - Solo los cuadrantes autorizados por el `PlatformProfile` permanecen cargados simultáneamente.
- **Riesgos:**
  - Picos de lectura flash en móviles de 6 GB si intenta activar dos cuadrantes simultáneamente al girar rápido.
- **Mitigaciones:**
  - Cola priorizada por vector de mirada + velocidad, límite estricto de 1 activación por intervalo en perfil Móvil (`OBS-03`).
```mermaid
flowchart LR
  PlayerPos[Posicion Player] --> Grid[Calculo Coordenada X,Z / 400m]
  Grid --> Diff{Cambió Cuadrante?}
  Diff -- No --> Idle[Mantener Estado]
  Diff -- Si --> Priority[Ordenar Anillo 3x3 por Direccion]
  Priority --> Queue[Cola Bounded segun PlatformProfile]
  Queue --> Load[Addressables LoadSceneAsync Additive]
  Grid --> Hysteresis[Distancia > Radio + 40m?]
  Hysteresis -- Si --> Unload[UnloadSceneAsync + ReleaseHandle]
```

### S0-27. Arquitectura de prefabs
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Art/Tech Liaison · **Dependencias:** S0-05, S0-06
- **Relación con Biblias:** PE-TB-1.0 (TB-22), PE-AB-1.0 (Kits Modulares)
- **Objetivos:**
  - Definir estándares de Prefabs Anidados y Prefab Variants para maximizar reutilización y evitar prefabs monolíticos frágiles.
- **Entregables:**
  - Guía técnica de Prefabs (`Base -> Variant -> Override mínimo`) y regla automática `PrefabSanityValidator`.
- **Tareas Técnicas:**
  - Separar prefabs en jerarquía estándar: `Root (Logic/Collider) / Visuals (Meshes/LODs) / Audio (Emitters) / Anchors`.
  - Prohibir `Missing Script` o `Missing Prefab` en cualquier commit mediante chequeo automático de Editor.
- **Criterios de Aceptación:**
  - 0 `Missing Script` en el 100 % de prefabs del repositorio verificado en cada PR.
- **Riesgos:**
  - Desincronización por rompe-enlaces (`Unpack Prefab`) indiscriminado entre diseñadores de niveles.
- **Mitigaciones:**
  - Validador avisa ante copias redundantes sin variante base y formación práctica en el onboarding (`PE-SM-1.0`).

### S0-28. Arquitectura de Scriptable Objects
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, Technical Director · **Dependencias:** S0-06, DataManager.ts
- **Relación con Biblias:** PE-TB-1.0 (TB-13), DataManager.ts
- **Objetivos:**
  - Establecer patrón `Immutable Config SO` para datos estáticos y `PlatformProfileSO`, separando estrictamente configuración inmutable de estado mutable de runtime.
- **Entregables:**
  - Clase base `IdentifiableConfigSO` con `StableId` único validado + `PlatformProfileCatalogSO`.
- **Tareas Técnicas:**
  - Prohibir mutación de campos de un `ScriptableObject` en tiempo de ejecución (evita bugs fantasma entre sesiones Editor y corrupción móvil).
  - Implementar verificador de `StableId` duplicado al guardar o compilar.
- **Criterios de Aceptación:**
  - Cero `ScriptableObject` usados como almacén de estado mutable de sesión.
  - Paridad 1:1 en contratos de ID respecto a las tablas inmutables de `DataManager.ts`.
- **Riesgos:**
  - Diseñadores editando un SO durante PlayMode creyendo que es estado temporal, dejando cambios sucios en repositorio.
- **Mitigaciones:**
  - Marcado `readonly` / `OnValidate()` defensivo y separación estricta `RuntimeState` en clases C# puras `ISaveable`.

### S0-29. Sistema de configuración remota
- **Estado:** IMPLEMENTADO BASE · **Responsables:** DevOps Lead, Live Operations Architect · **Dependencias:** S0-15, S0-42, PE-QA-1.0
- **Relación con Biblias:** PE-QA-1.0 (Canary & Kill Switches), PE-LO-1.2.5
- **Objetivos:**
  - Implementar fachada `IRemoteConfigService` con caché local firmada, Feature Flags y Kill Switches listos para Canary Rings sin bloquear arranque offline.
- **Entregables:**
  - `RemoteConfigService` con respaldo local embebido, timeout corto (< 1.5 s) en Boot y actualización asíncrona.
  - Flags iniciales de Kernel: `telemetry_sample_rate`, `streaming_preload_enabled`, `maintenance_banner_mode`, `kill_switch_shop_preview` (inactivo en S0).
- **Tareas Técnicas:**
  - Garantizar que un fallo de red o DNS nunca impida pasar de `00_Boot` a `01_MainMenu` (`Offline Fallback First`).
  - Bloquear tipos permitidos en Remote Config para que jamás puedan alterar reglas anti-P2W prohibidas.
- **Criterios de Aceptación:**
  - Arrancar sin conexión activa cae a defaults firmados locales en < 50 ms.
  - Cambiar un flag remoto en entorno Staging actualiza receptores suscritos sin reiniciar la aplicación.
- **Riesgos:**
  - Bloqueo del menú principal si el endpoint remoto cae o responde lentamente durante el estreno.
- **Mitigaciones:**
  - Lectura asíncrona no bloqueante en paralelo con descarga de defaults locales verificados por firma HMAC.

---
## Parte IV — Perfiles PC/Tablet/Móvil, Logging, Telemetría, Tools y Pipelines CI (S0-30 a S0-40)

### S0-30. Gestión de perfiles PC
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Principal Unity Engineer, Technical Director · **Dependencias:** S0-07, S0-26
- **Relación con Biblias:** PE-TB-1.0 (TB-31), PE-AB-1.0 (Visibilidad), PE-QA-1.0
- **Objetivos:**
  - Configurar el perfil hardware PC (`PC_DESKTOP`) con objetivos de 60+ FPS, render scale 100 %, anillo streaming extendido y soporte completo ratón/teclado + mando.
- **Entregables:**
  - Preset `SO_Profile_PC` + `URP_PC_High` + tabla de presupuestos en código (`PlatformProfile.ts` y Unity C#).
- **Tareas Técnicas:**
  - Fijar techos PC Sprint 0: `TargetFPS = 60` (configurable), `MaxActiveRAM = 4096 MB`, `MaxDrawCalls = 1800`, `MaxAudioChannels = 32`, streaming anillos `3×3 + preload`.
  - Activar soporte ventana/pantalla completa sin bordes y detección automática de relación de aspecto panorámica.
- **Criterios de Aceptación:**
  - Build PC Win64 pasa soak test Kernel a >= 60 FPS sin spikes > 16.6 ms.
- **Riesgos:**
  - Permitir ajustes PC sin tope afectando a servidores compartidos o pruebas de paridad visual.
- **Mitigaciones:**
  - Visibilidad mínima táctica de siluetas y distancia base garantizadas idénticas entre PC, Tablet y Móvil (`PE-GDB-1.0`).

### S0-31. Gestión de perfiles Tablet
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Principal Unity Engineer, Mobile Performance Lead · **Dependencias:** S0-14, S0-26, S0-30
- **Relación con Biblias:** PE-TB-1.0 (TB-31), PE-QA-1.0 (Matriz Dispositivos), PE-AB-1.0 (UI Multiplataforma)
- **Objetivos:**
  - Configurar el perfil intermedio `TABLET_HIGH` (iPad / Tablets Android de gama media-alta) optimizado para pantallas táctiles grandes y control térmico sostenido.
- **Entregables:**
  - Preset `SO_Profile_Tablet` + `URP_Tablet_Balanced` + escalado de UI específico para proporciones `4:3` y `16:10`.
- **Tareas Técnicas:**
  - Fijar techos Tablet: `TargetFPS = 60/30` adaptativo térmico, `MaxActiveRAM = 3072 MB`, `MaxDrawCalls = 950`, `MaxAudioChannels = 16`, ASTC texture compression.
  - Validar `SafeArea` y alternancia transparente entre HUD táctil y teclado/mando Bluetooth en Tablet.
- **Criterios de Aceptación:**
  - 30 minutos continuos en escena de estrés no disparan caída térmica grave ni recortan menús en bordes.
- **Riesgos:**
  - Tratar las Tablets simplemente como "Móviles grandes" dejando interfaces minúsculas o sobrecargando resoluciones Retina nativas 2K+ sin `RenderScale`.
- **Mitigaciones:**
  - Cap de `RenderScale` (`0.75–0.90`) respecto a densidad DPI física + anclaje dedicado para Tablet.

### S0-32. Gestión de perfiles Mobile
- **Estado:** BLOQUEANTE VS · **Responsables:** Mobile Performance Lead, CTO, Principal Unity Engineer · **Dependencias:** S0-12, S0-26, PE-AI-1.0 (OBS-03)
- **Relación con Biblias:** PE-TB-1.0 (TB-31), PE-AU-1.0 (8 Canales Móvil), PE-AI-1.0 (OBS-03)
- **Objetivos:**
  - Proteger de forma innegociable el presupuesto estricto de dispositivos móviles de **6 GB RAM totales** (`<= 2.4 GB` huella activa del juego) cumpliendo `OBS-03` de `PE-AI-1.0`.
- **Entregables:**
  - Preset `SO_Profile_Mobile6GB` + `URP_Mobile_6GB` + Guardrail automático que aborta en CI si el Kernel supera la cuota de memoria móvil.
- **Tareas Técnicas:**
  - Fijar techos Móvil 6 GB: `TargetFPS = 30/60 (cap térmico 30s)`, `MaxActiveRAM = 2400 MB`, `MaxGCAllocPerFrame = 0 B`, `MaxDrawCalls = 550`, `MaxAudioChannels = 8` (alineado `PE-AU-1.0`), streaming secuencial `1 cuadrante a la vez`.
  - Configurar alerta temprana `Application.lowMemory` conectada al `StreamGridManager` y caché de Addressables para purga inmediata no bloqueante.
- **Criterios de Aceptación:**
  - Dispositivo físico Android de 6 GB RAM ejecuta `Dev_KernelSmoke` durante 30 minutos con RAM activa < 1.2 GB en Sprint 0 (dejando > 1.2 GB libres para assets de Vertical Slice) y 0 crashes OOM.
- **Riesgos:**
  - OOM kills por parte de iOS Jetsam o Android LMK si se excede el umbral del sistema operativo.
- **Mitigaciones:**
  - Presupuesto duro en 2.4 GB totales verificados cada noche + reacción inmediata a `lowMemory` liberando anillos lejanos.

### S0-33. Logging
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Lead Software Architect, DevOps Lead · **Dependencias:** S0-06, S0-21
- **Relación con Biblias:** PE-TB-1.0 (TB-42), PE-QA-1.0 (SOP-QA)
- **Objetivos:**
  - Sustituir `Debug.Log` dispersos por un sistema estructurado `IGameLogger` por categorías, severidades y buffer circular para diagnóstico de bugs QA sin coste en Release.
- **Entregables:**
  - `IGameLogger` y `GameLogger` con canales (`Kernel`, `Scenes`, `Save`, `Platform`, `Remote`, `Security`) y volcado automático a fichero de sesión rotativo.
- **Tareas Técnicas:**
  - Eliminar logs `Verbose/Debug` mediante atributos `[Conditional("PE_DEV_TOOLS")]` en builds Release logrando 0 overhead de formato de cadenas.
  - Prohibir `Debug.Log` crudo vía regla Roslyn obligando uso de `IGameLogger` con contexto estructurado.
- **Criterios de Aceptación:**
  - Release build compila con cero asignaciones de strings diagnósticos en bucle de simulación.
  - Cada fallo crítico guarda automáticamente las últimas 500 líneas estructuradas para adjuntar en reportes QA.
- **Riesgos:**
  - Concatenación masiva de strings en `Update()` generando basura de memoria en móvil.
- **Mitigaciones:**
  - Uso obligatorio de `Conditional` compilation y plantillas sin formato hasta confirmar nivel de log activo.

### S0-34. Telemetría base
- **Estado:** IMPLEMENTADO BASE · **Responsables:** DevOps Lead, QA Director, Security Director · **Dependencias:** S0-29, S0-33, S0-43
- **Relación con Biblias:** PE-QA-1.0 (Telemetría & Privacidad), PE-SM-1.0 (GDPR/LOPDGDD), PE-AI-1.0 (AI-43)
- **Objetivos:**
  - Capturar métricas técnicas anónimas de salud del Kernel (tiempo de boot, fps p99, uso RAM/VRAM, transiciones de cuadrante y crashes) con cumplimiento estricto GDPR/LOPDGDD.
- **Entregables:**
  - `ITelemetryService` con batching offline-safe, muestreo controlado por `RemoteConfig` y opt-out de analíticas no esenciales.
- **Tareas Técnicas:**
  - Registrar únicamente `session_uuid` efímero/hash anónimo, modelo de hardware, versión build, tiempos de fase y picos de memoria.
  - Garantizar 0 captura de IPs en claro, correos, nombres de archivo de usuario ni PII innecesaria.
- **Criterios de Aceptación:**
  - Auditoría de payloads salientes confirma ausencia absoluta de datos personales (`PII Free`).
  - Cola local acotada (max 256 KB) descarta eventos antiguos si el usuario juega offline indefinidamente.
- **Riesgos:**
  - Sobrecargar red móvil o infringir requisitos de privacidad de Apple App Tracking Transparency / GDPR.
- **Mitigaciones:**
  - Solo telemetría técnica agregada y anónima de estabilidad, validada por Security Director (`PE-QA-1.0` / `PE-SM-1.0`).

### S0-35. Debug Tools
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, QA Lead · **Dependencias:** S0-04, S0-32, S0-43
- **Relación con Biblias:** PE-TB-1.0 (TB-42), PE-QA-1.0 (QA Tools)
- **Objetivos:**
  - Dotar al equipo y QA de una consola in-game y overlay ligero (`FPS / FrameTime / RAM / Cuadrante / InputScheme`) completamente ausentes en Release.
- **Entregables:**
  - Ensamblado aislado `Estrecho.Debug.asmdef` con overlay compacto activable por `F1` (PC) o gesto de 3 dedos (Móvil/Tablet).
- **Tareas Técnicas:**
  - Incluir acciones Kernel seguras: `ForceLowMemoryGC`, `SwitchPlatformProfileSim`, `DumpSaveEnvelope`, `TeleportGridCoord(x,z)`.
  - Verificar exclusión absoluta mediante `#if PE_DEV_TOOLS` en builds comerciales.
- **Criterios de Aceptación:**
  - El overlay consume < 0.2 ms/frame en Profiler cuando está visible y 0 bytes compilados en Release.
- **Riesgos:**
  - Olvidar símbolo `PE_DEV_TOOLS` encendido al empaquetar Release Candidate.
- **Mitigaciones:**
  - Script CLI de build Release aborta si `PE_DEV_TOOLS` figura en `PlayerSettings.GetScriptingDefineSymbols`.

### S0-36. Editor Tools
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Principal Unity Engineer, Technical Artist · **Dependencias:** S0-05, S0-06, S0-27, S0-28
- **Relación con Biblias:** PE-AB-1.0 (Nomenclatura), PE-MDP-1.0 (MDP-19)
- **Objetivos:**
  - Acelerar el flujo diario dentro de Unity Editor reduciendo errores humanos mediante validadores y menús de arranque directo.
- **Entregables:**
  - Menú `Estrecho/Kernel/*`: `Play From Boot`, `Validate Folder & Naming`, `Validate Prefabs & SOs`, `Switch Profile Preview`.
- **Tareas Técnicas:**
  - Implementar `BootstrapperToolbarOverlay` para arrancar `00_Boot` con 1 clic sin perder la escena que el diseñador estaba editando.
  - Añadir detector automático de prefabs sin LODs o materiales fuera de shader URP aprobado.
- **Criterios de Aceptación:**
  - Ejecución completa de validadores de Editor tarda < 3 s en proyecto limpio.
- **Riesgos:**
  - Código de Editor colándose por error en ensamblados runtime rompiendo la compilación de jugador.
- **Mitigaciones:**
  - Aislamiento estricto bajo `Estrecho.Editor.asmdef` con plataforma única `"Editor"`.

### S0-37. Herramientas para desarrolladores
- **Estado:** IMPLEMENTADO BASE · **Responsables:** DevOps Lead, Technical Director · **Dependencias:** S0-08, S0-10, PE-SM-1.0 (Onboarding)
- **Relación con Biblias:** PE-SM-1.0 (SM-22 Onboarding), PE-AI-1.0 (AI-39)
- **Objetivos:**
  - Garantizar incorporación en < 30 minutos para cualquier ingeniero nuevo mediante scripts de entorno reproducible.
- **Entregables:**
  - Script `Tools/setup-dev-env.sh/.ps1` (instala Git LFS, hooks `.githooks/`, `.editorconfig` y verifica Unity CLI) + `Schemas/`.
- **Tareas Técnicas:**
  - Documentar comandos de test local idénticos a los ejecutados por CI.
  - Sincronizar esquemas JSON compartidos entre `DataManager.ts` y deserializadores C# de Unity.
- **Criterios de Aceptación:**
  - Simulación de máquina limpia llega a compilar y pasar EditMode tests en < 25 min siguiendo la guía sin asistencia manual.
- **Riesgos:**
  - Divergencia silenciosa entre entorno local Windows/macOS y runner Linux de CI.
- **Mitigaciones:**
  - Uso común de `Docker/CLI` estandarizado y scripts compartidos en `/Tools/CI/`.

### S0-38. Pipeline de Assets
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Artist, Principal Unity Engineer · **Dependencias:** S0-05, S0-06, S0-12
- **Relación con Biblias:** PE-AB-1.0 (LOD/Materiales), PE-TB-1.0 (TB-31), PE-AI-1.0 (REC-01)
- **Objetivos:**
  - Automatizar la importación determinista (`AssetPostprocessor`) evitando texturas 4K sin compresión o mallas con Read/Write activado disparando la RAM móvil.
- **Entregables:**
  - `EstrechoAssetPostprocessor` + `AssetBudgetGate` CI bloqueante.
- **Tareas Técnicas:**
  - Aplicar presets automáticos por ruta: desactivar `Read/Write Enabled` por defecto, activar mipmaps y aplicar `ASTC 6x6/8x8` en móvil y `BC7` en PC.
  - Generar advertencia bloqueante en PR si un asset nuevo excede techo de polígonos o peso definido en `PE-TB-1.0`.
- **Criterios de Aceptación:**
  - Importar un PNG 4K de prueba activa automáticamente compresión platform-specific sin intervención artística manual.
- **Riesgos:**
  - Un lote masivo de arte externo importado en Sprint 1 disparando de golpe 1.5 GB extra de VRAM.
- **Mitigaciones:**
  - `AssetBudgetGate` en CI rechaza la entrada de assets fuera de rango antes de llegar a `develop` (`PE-AI-1.0 REC-01`).

### S0-39. Pipeline de Builds
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** DevOps Lead, Release Manager · **Dependencias:** S0-10, S0-12
- **Relación con Biblias:** PE-PR-1.0 (PR-32), PE-QA-1.0 (QA-17), PE-AI-1.0 (AI-28)
- **Objetivos:**
  - Construir compilador CLI reproducible multiplataforma capaz de producir artefactos trazables `Development`, `Staging/PTR` y `Release` sin intervención humana.
- **Entregables:**
  - Clase `EstrechoBuildPipelineCLI.cs` + scripts de salida para `Win64`, `Android ARM64 (APK/AAB)` y preparación `Xcode iOS`.
- **Tareas Técnicas:**
  - Inyectar automáticamente versión semántica + hash de commit Git + canal (`dev/qa/rc`) en el manifiesto del cliente.
  - Construir siempre primero grupos `Addressables` antes del player binario y generar hashes `SHA-256` + `SBOM` básico de paquetes.
- **Criterios de Aceptación:**
  - El mismo commit produce artefactos consistentes desde CLI headless con log estructurado.
- **Riesgos:**
  - Cambiar opciones manuales en el Editor de alguien generando builds locales no reproducibles ("en mi PC compila").
- **Mitigaciones:**
  - Solo se aceptan en QA builds producidos por el servidor CI desde commits etiquetados (`PE-PR-1.0` / `PE-QA-1.0`).

### S0-40. Pipeline de Testing
- **Estado:** IMPLEMENTADO BASE · **Responsables:** QA Engineering Lead, Lead Software Architect · **Dependencias:** S0-10, S0-11, S0-25
- **Relación con Biblias:** PE-QA-1.0 (QA-15..18), PE-MDP-1.0 (MDP-21)
- **Objetivos:**
  - Implementar pirámide automatizada de pruebas en Unity Test Framework (`EditMode` ultrarrápido + `PlayMode` de integración Kernel).
- **Entregables:**
  - Suites `Estrecho.Tests.EditMode` (DI, EventBus, SaveHash, PlatformProfiles) y `Estrecho.Tests.PlayMode` (Boot, SceneLoader, StreamGrid).
- **Tareas Técnicas:**
  - Exigir cobertura >= 85 % en lógica pura de `Estrecho.Core` y `Estrecho.Infrastructure`.
  - Exportar resultados en XML JUnit visibles directamente en cada Pull Request.
- **Criterios de Aceptación:**
  - Suite EditMode completa < 8 s; PlayMode Smoke completo < 45 s en CI.
- **Riesgos:**
  - Tests PlayMode inestables (`flaky`) por timeouts dependientes de framerate lento de máquina virtual.
- **Mitigaciones:**
  - Uso de relojes deterministas inyectados y espera por eventos reales en lugar de `WaitForSeconds` arbitrarios.

---
## Parte V — QA, LiveOps, Seguridad, DoR/DoD, Backlog, Riesgos, ADR-S0 y Cierre (S0-41 a S0-50)

### S0-41. Integración con QA
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Executive QA Director, DevOps Lead · **Dependencias:** S0-33, S0-39, S0-40
- **Relación con Biblias:** PE-QA-1.0 (Sev-0..3 & Veto), PE-AI-1.0 (REC-02, AI-42)
- **Objetivos:**
  - Conectar las entregas nocturnas del Sprint 0 directamente con el laboratorio físico mínimo de QA (`PC`, `Tablet`, `Android 6 GB RAM`) y flujo de reporte `Sev-0..3`.
- **Entregables:**
  - Canal automatizado de distribución de builds nocturnos hacia QA + plantilla de bug con adjunto automático de log estructurado y commit hash.
- **Tareas Técnicas:**
  - Configurar reporte directo de commit SHA + perfil activo dentro de esquina discreta en builds `QA` (no Release).
  - Validar junto a QA la lista de smoke checks antes de declarar el Kernel apto para Sprint 1.
- **Criterios de Aceptación:**
  - QA recibe e instala en Android físico el build nocturno de CI en < 5 minutos sin asistencia de programación.
- **Riesgos:**
  - Testers probando versiones desactualizadas sin identificador de commit dificultando reproducir fallos.
- **Mitigaciones:**
  - Marca de versión + commit SHA inyectada por CI en pantalla de título para builds internos (`QA/Dev`).

### S0-42. Integración con Live Operations
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Live Operations Director, Lead Software Architect · **Dependencias:** S0-12, S0-29, LiveOpsManager.ts
- **Relación con Biblias:** PE-LO-1.2.5, PE-QA-1.0 (Canary Rings), LiveOpsManager.ts
- **Objetivos:**
  - Preparar los ganchos arquitectónicos vacíos pero funcionales (`RemoteConfig`, `Kill Switches`, `EventCalendarHook`, `Anti-P2W Guardrail`) que habilitarán Live Ops sin reescribir el Kernel.
- **Entregables:**
  - Contratos de lectura `RemoteConfig -> CanaryRing` y esquema de datos sincronizado con `LiveOpsManager.ts` y `PE-LO-1.2.5`.
- **Tareas Técnicas:**
  - Verificar que el Kernel soporta descarga futura de catálogos estacionales cosméticos vía Addressables remotos sin parchear binario.
  - Blindar mediante validación estática que ningún modificador remoto altera estadísticas competitivas (`Anti-P2W Lock`).
- **Criterios de Aceptación:**
  - Desplegar bandera de mantenimiento simulada por `RemoteConfig` activa el aviso seguro en `01_MainMenu` en < 10 s.
- **Riesgos:**
  - Retrasar las costuras de Live Ops hasta Beta obligando a refactorizar carga de menú o economía.
- **Mitigaciones:**
  - Diseño modular desde Sprint 0 respetando exactamente los 12 pilares aprobados de `PE-LO-1.2.5`.

### S0-43. Seguridad del proyecto
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Security Director, CTO · **Dependencias:** S0-08, S0-22, S0-35
- **Relación con Biblias:** PE-TB-1.0 (TB-37 Seguridad), PE-SM-1.0 (Seguridad IP), PE-QA-1.0
- **Objetivos:**
  - Asegurar desde el día cero higiene de secretos, stripping de herramientas de depuración, protección de saves y aislamiento de lógica autoritativa.
- **Entregables:**
  - Escaneo automático de secretos en CI (`gitleaks`), validación `link.xml`, verificación SHA-256 de guardado local y separación `Estrecho.SharedContracts`.
- **Tareas Técnicas:**
  - Garantizar 0 claves API, tokens de firma ni certificados privados almacenados en el repositorio Git.
  - Separar DTOs de servidor autoritativo en `Estrecho.SharedContracts` dejando listo el terreno para validación en servidor (Sprint 2+).
- **Criterios de Aceptación:**
  - Build Release tiene `PE_DEV_TOOLS` desactivado, símbolos de consola eliminados y 0 secretos en historial Git.
- **Riesgos:**
  - Filtrado accidental de credenciales de build o llaves de firma en commits tempranos de configuración CI.
- **Mitigaciones:**
  - Uso exclusivo de secretos efímeros en almacén cifrado de CI + escaneo pre-commit bloqueante.

### S0-44. Optimización inicial
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** Principal Unity Engineer, Mobile Performance Lead · **Dependencias:** S0-07, S0-21, S0-30, S0-31, S0-32
- **Relación con Biblias:** PE-TB-1.0 (TB-31), PE-AI-1.0 (AI-33, AI-40)
- **Objetivos:**
  - Instrumentar presupuestos de CPU, memoria y dibujado antes de que exista arte pesado, dejando línea base cuantitativa de 0 B GC/frame en el Kernel.
- **Entregables:**
  - Reporte base Unity Profiler (`Boot`, `MainMenu`, `StreamGridIdle`, `StreamCrossing`) en PC y Android 6 GB RAM.
- **Tareas Técnicas:**
  - Activar `SRP Batcher` en los 3 `UniversalRenderPipelineAsset`, `GPU Instancing` por defecto y pool de objetos base (`ObjectPool<T>` genérico en `Estrecho.Core`).
  - Eliminar llamadas mágicas innecesarias de `Update()` vacío en scripts plantilla.
- **Criterios de Aceptación:**
  - Loop en reposo del Kernel consume < 1.2 ms CPU total en dispositivo Android de gama media (6 GB RAM) con `0 B` de asignación GC por fotograma.
- **Riesgos:**
  - Acumular pequeñas asignaciones LINQ/Coroutines/Boxing en gestores base que multiplicadas luego destruyan la fluidez en Alpha.
- **Mitigaciones:**
  - Prohibición de `System.Linq` en bucles calientes (`Update/FixedUpdate`) verificada por analizador Roslyn.

### S0-45. Criterios Definition of Done
- **Estado:** IMPLEMENTADO BASE · **Responsables:** Technical Director, QA Director, CTO · **Dependencias:** S0-40, S0-41
- **Relación con Biblias:** PE-PR-1.0 (Gate G1), PE-QA-1.0 (QA-04)
- **Objetivos:**
  - Fijar la definición contractual binaria que todo entregable de Sprint 0 debe cumplir para considerarse terminado.
- **Entregables:**
  - Matriz oficial DoR + DoD de 8 puntos integrada en plantillas PR y tablero de seguimiento del Sprint.
- **Tareas Técnicas:**
  - Requerir por cada ticket: código revisado por par, cero warnings Roslyn, tests unitarios/smoke verdes en CI, perfilado sin fugas y trazabilidad a `PE-S0-1.0` / `PE-TB-1.0`.
- **Criterios de Aceptación:**
  - Ningún ticket del backlog `S0-TK-01..12` puede cerrarse como `DONE` sin cumplir los 4 pilares DoD (`DOD-S0-01..04`).
- **Riesgos:**
  - Dar por cerradas tareas "al 90 %" sin haberlas compilado en Android IL2CPP antes de abrir Vertical Slice.
- **Mitigaciones:**
  - Compilación y test cruzado Win64 + Android como condición obligatoria de cierre antes de Sprint Review.

### S0-46. Checklist de validación
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** CTO, QA Lead, DevOps Lead · **Dependencias:** S0-41, S0-45
- **Relación con Biblias:** PE-MDP-1.0 (M1 KERNEL), PE-AI-1.0 (OBS-03)
- **Objetivos:**
  - Establecer el protocolo final de inspección física y técnica antes de declarar completado el hito `M1 KERNEL`.
- **Entregables:**
  - 6 puntos maestros `CHK-S0-01..06` ejecutados y firmados sobre artefacto real generado por CI.
- **Tareas Técnicas:**
  - Ejecutar prueba de campo completa en laboratorio físico: boot PC, boot Tablet, soak test 30 min Android 6 GB RAM, prueba de corrupción Save y desconexión offline de RemoteConfig.
- **Criterios de Aceptación:**
  - 6/6 checks `CHK-S0-01..06` con evidencia de ejecución real adjunta y 0 bugs `Sev-0`/`Sev-1` abiertos.
- **Riesgos:**
  - Validar únicamente dentro del Editor de Unity ocultando problemas reales de lectura de disco o permisos móviles.
- **Mitigaciones:**
  - Prohibido firmar checklist usando Editor; solo cuentan ejecutables empaquetados por CI.

### S0-47. Riesgos técnicos
- **Estado:** IMPLEMENTADO BASE · **Responsables:** CTO, Technical Director, Security Director · **Dependencias:** PE-AI-1.0 (AI-33)
- **Relación con Biblias:** PE-AI-1.0 (AI-31, AI-33), PE-MDP-1.0 (MDP-38)
- **Objetivos:**
  - Consolidar los riesgos específicos del arranque Kernel (`Unity 6 LTS / IL2CPP / 6 GB RAM / LFS`) y sus planes de contingencia tempranos.
- **Entregables:**
  - Registro vivo de riesgos de Sprint 0 enlazado con `PE-AI-1.0 (AI-33)` y el futuro `PE-RR-PLAN`.
- **Tareas Técnicas:**
  - Monitorizar semanalmente: fricción Unity 6 LTS + plugins externos, estabilidad de runner CI móvil, bloat inicial de LFS y tiempo de carga Addressables en almacenamiento eMMC económico.
- **Criterios de Aceptación:**
  - Cada riesgo crítico dispone de umbral de disparo numérico y propietario responsable de mitigación.
- **Riesgos:**
  - Incompatibilidad de un SDK futuro con Unity 6 LTS descubierta tarde si se difieren pruebas de compilación ARM64.
- **Mitigaciones:**
  - Smoke build ARM64 IL2CPP desde la primera semana del Sprint 0 (`S0-10`).

### S0-48. Registro ADR-S0
- **Estado:** IMPLEMENTADO BASE · **Responsables:** CTO, Lead Software Architect · **Dependencias:** PE-TB-1.0 (ADR-001..008), PE-AI-1.0 (ADR-AI-001..008)
- **Relación con Biblias:** PE-MI-1.0, PE-TB-1.0, PE-AI-1.0
- **Objetivos:**
  - Registrar formalmente las 8 decisiones arquitectónicas del Sprint 0 (`ADR-S0-001` a `ADR-S0-008`) compatibles al 100 % con `PE-TB-1.0` y las demás Biblias.
- **Entregables:**
  - Bloque inmutable `ADR-S0-001..008` cubriendo DI AOT-Safe, EventBus Zero-GC, Addressables sin Resources/, AtomicSave, Paridad TS/Unity, Streaming 6 GB, Debug Isolation y RemoteConfig Offline-First.
- **Tareas Técnicas:**
  - Publicar los 8 ADRs dentro de `Estrecho.Core` doc y `SPRINT_0_FOUNDATION_KERNEL.md` para consulta obligatoria en revisiones PR.
- **Criterios de Aceptación:**
  - Ningún ADR-S0 contradice Rangos 1–8 ni modifica reglas funcionales de `PE-GDB-1.0`.
- **Riesgos:**
  - Reinventar patrones ya cerrados en Sprint 0 cuando crezca el equipo de gameplay en Sprint 1.
- **Mitigaciones:**
  - Lectura obligatoria de `ADR-S0-001..008` dentro de la primera semana de onboarding técnico (`PE-SM-1.0`).

### S0-49. Resumen ejecutivo
- **Estado:** IMPLEMENTADO BASE · **Responsables:** CTO, Technical Director · **Dependencias:** S0-01..S0-48
- **Relación con Biblias:** PE-MDP-1.0 (M1 KERNEL), PE-AI-1.0
- **Objetivos:**
  - Sintetizar el valor estructural entregado por el Sprint 0 para Dirección del Proyecto, Producción y los equipos que arrancan Vertical Slice.
- **Entregables:**
  - Resumen ejecutivo + gráfico UML/Mermaid integral del arranque del Kernel multiplataforma.
- **Tareas Técnicas:**
  - Confirmar paridad entre los módulos TypeScript ejecutables (`ServiceLocator`, `PlatformProfile`, `SceneStreamContract`, `DataManager` 32 tablas) y la especificación C# lista para Unity 6 LTS.
- **Criterios de Aceptación:**
  - Todo líder de disciplina comprende qué contratos y herramientas consume desde el Día 1 de Vertical Slice.
- **Riesgos:**
  - Brecha de comunicación entre lo construido en Kernel técnico y las expectativas de diseñadores/artistas en Sprint 1.
- **Mitigaciones:**
  - Sesión demostrativa en vivo ejecutando `Dev_KernelSmoke` en PC y Android 6 GB al cierre del Sprint.
```mermaid
flowchart TB
  Boot[00_Boot + GameBootstrapper] --> DI[SimpleDIContainer + ServiceLocator]
  DI --> Bus[TypedEventBus 0-GC]
  DI --> Save[AtomicSaveSystem + Settings 5 Cat]
  DI --> Plat[PlatformProfile PC / Tablet / Mobile 6GB]
  DI --> Rem[RemoteConfig Offline-First]
  Bus --> GM[GameManager StateMachine]
  GM --> Scn[SceneLoader Addressables]
  Scn --> Grid[StreamGrid 400x400m]
  Grid --> Ready[KERNEL LISTO PARA M2 VERTICAL SLICE]
```

### S0-50. Cierre del Sprint
- **Estado:** LISTO PARA VALIDACIÓN · **Responsables:** CTO, DevOps Lead, Executive QA Director, Production Director · **Dependencias:** S0-45, S0-46, S0-49
- **Relación con Biblias:** PE-PR-1.0 (Gate G1), PE-MDP-1.0 (M1 -> M2), PE-AI-1.0 (OBS-03)
- **Objetivos:**
  - Protocolo formal de retrospectiva, congelación de etiqueta `v0.1.0-m1-kernel`, cierre parcial de seguimiento `OBS-03` y traspaso limpio a Sprint 1 — Vertical Slice (`PE-VS-PLAN`).
- **Entregables:**
  - Acta de cierre `S0 -> M1`, tag Git inmutable `v0.1.0-m1`, artefactos archivados y métricas baseline registradas.
- **Tareas Técnicas:**
  - Ejecutar retrospectiva técnica enfocada en tiempos de CI, ergonomía del Editor y métricas reales en móvil 6 GB RAM.
  - Transferir backlog `S0-TK-01..12` cerrado y abrir la rama `release/m2-vertical-slice` desde `develop` estabilizada.
- **Criterios de Aceptación:**
  - Etiqueta `v0.1.0-m1` verificada por QA Director, DevOps Lead y CTO con 0 bugs `Sev-0`/`Sev-1`.
- **Riesgos:**
  - Abrir Vertical Slice arrastrando parches urgentes en Kernel que inestabilicen a artistas y diseñadores.
- **Mitigaciones:**
  - Congelación de 48h de estabilización al final de la Semana 4 garantizando base sólida antes de crear la primera carpeta de gameplay.

## Definition of Ready (DoR), Definition of Done (DoD) y Checklist de Validación
| Código | Categoría | Criterio | Método de Verificación | Responsable |
|---|---|---|---|---|
| `DOR-S0-01` | DoR | Dictamen oficial PE-AI-1.0 emitido (CERTIFICADO CON OBSERVACIONES) y corpus Rangos 1–8 congelado. | Firma PE-AI-1.0 + estado APROBADA en Master Index 1.0. | CEO / CTO |
| `DOR-S0-02` | DoR | Versión exacta Unity 6000.0.x LTS, SDK Android NDK/IL2CPP y runner CI aprovisionados. | Acceso operativo del equipo al proyecto base y runners Git. | DevOps Lead |
| `DOR-S0-03` | DoR | Dispositivos físicos de referencia disponibles (PC dev, 1 Tablet, 1 Android 6 GB RAM) desde Semana 1. | Inventario físico asignado a QA/Engineering Lab (REC-02). | Production / QA Lead |
| `DOR-S0-04` | DoR | Todo ticket Sprint 0 tiene criterios de aceptación binarios, presupuesto RAM y exclusión explícita de gameplay. | Revisión conjunta CTO + Lead Software Architect en Sprint 0 Kickoff. | Technical Director |
| `DOD-S0-01` | DoD | Código compilado sin warnings críticos bajo Roslyn + `.asmdef` acíclico en Win64 y Android ARM64 IL2CPP. | Pipeline CI verde en rama `main`. | DevOps Lead |
| `DOD-S0-02` | DoD | EditMode + PlayMode Smoke Suite (Boot -> Menu -> Save Roundtrip -> StreamGrid -> Shutdown) 100 % verde. | Reporte JUnit archivado en artefactos CI. | Lead Software Architect |
| `DOD-S0-03` | DoD | 0 B/frame de asignación GC en EventBus/Profiler Kernel y huella RAM móvil < 1.2 GB en Sandbox vacía. | Captura Unity Profiler adjunta en dispositivo físico Android 6 GB RAM. | Principal Unity Engineer |
| `DOD-S0-04` | DoD | Cero `Debug.Log` crudos, cero `PlayerPrefs`, cero `Resources/` y cero PII en payload de telemetría. | Análisis estático + inspección payload por Security Director. | Security Director |
| `CHK-S0-01` | Validación Técnica | Árbol completo `Assets/_Project/*` y Git LFS bloquean archivos pesados sin tracking o sin `.meta`. | Prueba negativa controlada en hook `pre-commit`. | DevOps Lead |
| `CHK-S0-02` | Validación Técnica | Bootstrap y `GameManager` ejecutan `00_Boot -> 01_MainMenu -> WorldPersistent` de forma idempotente. | PlayMode Test multi-escena y arranque directo desde sandbox. | Lead Software Architect |
| `CHK-S0-03` | Validación Técnica | AtomicSaveSystem recupera partida `.bak` tras fallo inducido y Settings persisten entre reinicios. | Unit Test de corrupción simulada + PlayMode restart. | Principal Unity Engineer |
| `CHK-S0-04` | Validación Técnica | Input System cambia dinámicamente entre PC Ratón/Teclado, Gamepad y Controles Táctiles < 100 ms. | Prueba manual + automatizada en Tablet y PC. | Lead Gameplay Programmer |
| `CHK-S0-05` | Validación Técnica | 50 ciclos de `SceneLoader` y cruce de cuadrantes 400×400m mantienen RAM plana sin fugas Addressables. | Soak test automatizado + Addressables Profiler. | Principal Unity Engineer |
| `CHK-S0-06` | Validación Técnica | DebugTools quedan excluidos físicamente al compilar con perfil Release (`!PE_DEV_TOOLS`). | Inspección IL2CPP de build Release. | Security Director |

## Backlog Técnico Inicial del Sprint 0 (`S0-TK-01..12`)
| Ticket | Épica | Título | Owner | Pts | Apartados | Plataforma | Estado |
|---|---|---|---|---:|---|---|---|
| `S0-TK-01` | `EP-S0-REPO` | Inicializar Repo Git + LFS, .gitignore, .editorconfig y Hooks Pre-Commit | DevOps Lead | 3 | S0-08 · S0-09 | PC / CI | LISTO PARA SPRINT |
| `S0-TK-02` | `EP-S0-UNITY` | Configurar Proyecto Unity 6 LTS + Packages Pinned + URP 3 Presets + 8 .asmdef DAG | Principal Unity Engineer | 5 | S0-04 · S0-05 · S0-07 · S0-11 | Multiplataforma | LISTO PARA SPRINT |
| `S0-TK-03` | `EP-S0-CICD` | Montar Workflows CI/CD PR-Validation, Nightly Build y AssetBudgetGate | DevOps Lead | 8 | S0-10 · S0-38 · S0-39 · S0-40 | PC / CI | LISTO PARA SPRINT |
| `S0-TK-04` | `EP-S0-CORE` | Implementar SimpleDIContainer, ServiceLocator y GameBootstrapper + GameManager | Lead Software Architect | 5 | S0-16 · S0-17 · S0-18 · S0-19 · S0-20 | Multiplataforma | COMPLETADO EN KERNEL TS / LISTO UNITY |
| `S0-TK-05` | `EP-S0-CORE` | Implementar TypedEventBus Zero-GC y Contratos IGameService / ISaveable | Lead Software Architect | 5 | S0-21 | Multiplataforma | COMPLETADO EN KERNEL TS / LISTO UNITY |
| `S0-TK-06` | `EP-S0-PERSIST` | Construir AtomicSaveSystem + SettingsService 5 Categorías (sin PlayerPrefs) | Technical Director | 5 | S0-15 · S0-22 | Multiplataforma | COMPLETADO EN KERNEL TS / LISTO UNITY |
| `S0-TK-07` | `EP-S0-INPUT` | Configurar Nuevo Input System + Detección Dinámica PC / Gamepad / Táctil | Lead Gameplay Programmer | 5 | S0-13 · S0-14 | Multiplataforma | LISTO PARA SPRINT |
| `S0-TK-08` | `EP-S0-SCENES` | Implementar Addressables + SceneLoader Async + StreamGridManager 400x400m + PlayerShell | Principal Unity Engineer | 8 | S0-12 · S0-23 · S0-24 · S0-25 · S0-26 | Multiplataforma | COMPLETADO EN KERNEL TS / LISTO UNITY |
| `S0-TK-09` | `EP-S0-PLATFORM` | Integrar PlatformProfileRegistry (PC / Tablet / Mobile 6 GB) & Benchmark Físico | Mobile Performance Lead | 5 | S0-30 · S0-31 · S0-32 · S0-44 | Móvil / Tablet | COMPLETADO EN KERNEL TS / LISTO UNITY |
| `S0-TK-10` | `EP-S0-OBS` | Implementar IGameLogger, Telemetría Anónima sin PII y RemoteConfig Offline-First | DevOps Lead | 5 | S0-29 · S0-33 · S0-34 · S0-42 | Backend / Remote | LISTO PARA SPRINT |
| `S0-TK-11` | `EP-S0-TOOLS` | Construir DebugTools (#if PE_DEV_TOOLS), Validators de Prefabs/SO y CLI Build Tool | Principal Unity Engineer | 5 | S0-27 · S0-28 · S0-35 · S0-36 · S0-37 | PC / CI | LISTO PARA SPRINT |
| `S0-TK-12` | `EP-S0-SECQA` | Hardening de Seguridad Release (Symbols Strip, Integridad Saves) & Firma QA M1 | Security Director | 3 | S0-41 · S0-43 · S0-45 · S0-46 | Multiplataforma | LISTO PARA SPRINT |

## Registro de Decisiones Arquitectónicas (`ADR-S0-001..008`)
- **ADR-S0-001 — Contenedor DI Explícito AOT-Safe en lugar de DI por Reflexión Dinámica [APROBADO]:** Implementar `SimpleDIContainer` explícito sin reflexión emitida, combinado con un `ServiceLocator` acotado estrictamente para adaptadores de escena Unity. *(Consecuencia: Boot ultrarrápido (< 1.8 s), depuración trivial y compatibilidad 100 % garantizada con IL2CPP ARM64. · Alineación: PE-TB-1.0 (TB-08, TB-31) · ServiceRegistry.ts)*
- **ADR-S0-002 — Bus de Eventos Tipado con Structs Readonly Zero-GC [APROBADO]:** Cada evento del núcleo implementa `struct readonly : IKernelEvent` con despacho directo O(n) por tabla genérica estática + cola diferida al cierre de tick. *(Consecuencia: Cero asignaciones en heap durante el bucle de simulación y trazabilidad idéntica a `EventManager.ts`. · Alineación: PE-TB-1.0 (TB-09) · EventBus.ts)*
- **ADR-S0-003 — Addressables Estándar con Prohibición Total de Carpeta Resources/ [APROBADO]:** Carga al 100 % vía `Unity Addressables` con `HandleScope` por escena/cuadrante; `Resources/` bloqueada en CI. *(Consecuencia: Control exacto de ciclo de vida de memoria y soporte nativo futuro para contenido estacional descargable sin reescribir cargadores. · Alineación: PE-TB-1.0 (TB-19, TB-31) · PE-MDP-1.0 (MDP-18))*
- **ADR-S0-004 — Escritura Atómica con Rotación `.bak` e Integridad SHA-256 en Guardado Local [APROBADO]:** Prohibir `PlayerPrefs` de producción; usar `AtomicSaveSystem` con fichero temporal -> verificación hash -> swap atómico -> backup `.bak`. *(Consecuencia: Elimina corrupción Sev-0 de ajustes y partidas guardadas en todas las plataformas. · Alineación: PE-TB-1.0 (TB-20) · PE-QA-1.0 (Sev-0) · SaveManager.ts)*
- **ADR-S0-005 — Paridad Directa de Contratos TS Kernel <-> Unity C# Kernel [VIGENTE]:** Mantener homología estricta de nombres de fases (`SystemInitPhase`), categorías de ajuste (5), perfiles (`PlatformProfile`) y rejilla `400×400m` (`SceneStreamContract`). *(Consecuencia: Permite probar esquemas y regresiones documentales al instante en web mientras CI valida física e IL2CPP en Unity. · Alineación: PE-AI-1.0 (OBS-03) · PE-TB-1.0)*
- **ADR-S0-006 — Streaming Secuencial Obligatorio (1 Cuadrante/Turno) en Perfil Móvil 6 GB [APROBADO]:** Aplicar `PlatformProfileRegistry`: PC permite hasta 4 activaciones concurrentes, Tablet 2 y Mobile 6 GB exactamente 1 secuencial + histéresis +40 m. *(Consecuencia: Frametime estable durante desplazamientos continuos por el Estrecho en dispositivos límite. · Alineación: PE-TB-1.0 (TB-18, TB-31) · PE-AI-1.0 (OBS-03))*
- **ADR-S0-007 — Aislamiento Total de DebugTools mediante Define Constraints `#if PE_DEV_TOOLS` [APROBADO]:** El ensamblado `Estrecho.Debug.asmdef` solo se compila cuando existe `PE_DEV_TOOLS`; ausente por defecto en Staging/Release. *(Consecuencia: Binario final más ligero y superficie de ataque cero por consolas olvidadas. · Alineación: PE-QA-1.0 · PE-SM-1.0 (Seguridad))*
- **ADR-S0-008 — Offline-First en RemoteConfig con Límite Estricto Anti-P2W [APROBADO]:** Arranque siempre en < 50 ms sobre defaults locales firmados, refresco asíncrono en background y whitelist de flags no jugables. *(Consecuencia: Disponibilidad inmediata de menú incluso sin red y blindaje técnico del compromiso ético anti-P2W. · Alineación: PE-LO-1.2.5 · PE-QA-1.0 (Kill Switches))*

## Cierre Oficial del Sprint 0
Al superar al 100 % la Checklist de Validación (CHK-S0-01..12) y los Criterios Definition of Done (DoD), el Kernel de PROJECT ESTRECHO queda sellado en rama `main` con build verde reproducible en PC, Android (6 GB RAM) e iOS/Tablet, habilitando formalmente la apertura del Sprint 1 — Vertical Slice (M2).