import { TechBibleChapter, TechBiblePartMeta, TechDocumentControl } from './types';

export const TB_DOCUMENT_CONTROL: TechDocumentControl = {
  documentId: 'PE-TB-1.0',
  title: 'PROJECT ESTRECHO — Technical Bible Oficial (Documento Maestro de Ingeniería)',
  version: '1.0.0',
  status: 'APROBADO · NORMATIVA DE INGENIERÍA OBLIGATORIA',
  masterReference: 'Game Design Bible 1.0 (PE-GDB-1.0) · Plan Maestro Live Ops v1.2.5',
  targetEngine: 'Unity 6 LTS (URP + Netcode + Addressables + Burst/Jobs)',
  targetPlatforms: ['PC (Windows / Linux)', 'Tablets (iPadOS / Android)', 'Teléfonos Móviles (iOS / Android)'],
  authoringRoles: ['CTO', 'Technical Director', 'Lead Software Architect', 'Principal Gameplay Engineer'],
  maintenanceNorms: [
    'Cualquier PR que introduzca un nuevo módulo o altere contratos `ISystem`/`ISaveable`/`IReplicable` debe actualizar la matriz de dependencias y el capítulo TB correspondiente.',
    'Prohibido introducir dependencias circulares entre ensamblados (Assembly Definitions `.asmdef`); el CI/CD falla automáticamente si se rompe la dirección de dependencias.',
    'Ninguna modificación técnica puede violar los invariantes de la Game Design Bible 1.0 ni la paridad estadística Anti-P2W del Plan Maestro v1.2.5.',
    'Las decisiones estructurales irreversibles o de alto coste requieren un nuevo registro ADR numerado y revisión conjunta de Lead Architect y CTO.',
  ],
  revisionHistory: [
    {
      version: '0.1',
      date: '2026-Q1',
      authorRole: 'Lead Software Architect',
      summary: 'Definición de `ServiceRegistry`, `EventBus` tipado, `ISystem` por fases y núcleo de 15 gestores.',
    },
    {
      version: '1.1',
      date: '2026-Q3',
      authorRole: 'Principal Gameplay Engineer',
      summary: 'Integración jugable de mundo abierto, balística, vehículos, IA, construcción y persistencia multi-ranura.',
    },
    {
      version: '1.2.5',
      date: '2026-Q4',
      authorRole: 'Technical Director & Backend Lead',
      summary: 'Integración de `LiveOpsManager`, tablas inmutables de tienda/pase/eventos y validación estricta sin Pay-to-Win.',
    },
    {
      version: '1.0.0 (TB)',
      date: '2026-12-04',
      authorRole: 'CTO / Technical Director / Lead Architect',
      summary: 'Redacción integral de la Technical Bible 1.0 (50 capítulos, ADRs, matriz de dependencias, estándares CI/CD y plan a 5 años).',
    },
  ],
};

export const TECH_BIBLE_PARTS: readonly TechBiblePartMeta[] = [
  { id: 'tb_part_1_vision', numeral: 'Parte I', title: 'Visión, Filosofía y Principios de Ingeniería', chapterRange: 'Capítulos 1–4' },
  { id: 'tb_part_2_project_core', numeral: 'Parte II', title: 'Estructura Unity, DI, Eventos y Escenas', chapterRange: 'Capítulos 5–11' },
  { id: 'tb_part_3_world_data', numeral: 'Parte III', title: 'Mundo Abierto, Memoria, Persistencia y Datos', chapterRange: 'Capítulos 12–15' },
  { id: 'tb_part_4_gameplay_systems', numeral: 'Parte IV', title: 'IA, Misiones, Economía, Crafteo y Construcción', chapterRange: 'Capítulos 16–22' },
  { id: 'tb_part_5_vehicles_physics', numeral: 'Parte V', title: 'Vehículos, Embarcaciones, Física y Animación', chapterRange: 'Capítulos 23–26' },
  { id: 'tb_part_6_render_platforms', numeral: 'Parte VI', title: 'Renderizado y Optimización PC / Tablet / Móvil', chapterRange: 'Capítulos 27–30' },
  { id: 'tb_part_7_audio_online', numeral: 'Parte VII', title: 'Audio, Red, Chat Espacial y Backend', chapterRange: 'Capítulos 31–34' },
  { id: 'tb_part_8_security_liveops', numeral: 'Parte VIII', title: 'Seguridad, Antitrampas, Telemetría y Live Ops', chapterRange: 'Capítulos 35–38' },
  { id: 'tb_part_9_pipelines_qa', numeral: 'Parte IX', title: 'Herramientas, Build, CI/CD, Testing, QA y Logs', chapterRange: 'Capítulos 39–45' },
  { id: 'tb_part_10_evolution_glossary', numeral: 'Parte X', title: 'Expansiones, Versiones, Riesgos, Evolución y Glosario', chapterRange: 'Capítulos 46–50' },
];

export const TB_CHAPTERS_PART_1: readonly TechBibleChapter[] = [
  {
    id: 'tb_01',
    number: 1,
    code: 'TB-01',
    partId: 'tb_part_1_vision',
    title: 'Visión técnica',
    ownerRole: 'CTO & Technical Director',
    objective:
      'Traducir la visión creativa de la Game Design Bible 1.0 en una plataforma técnica unificada sobre Unity 6 LTS capaz de sostener un mundo abierto persistente, multijugador y multiplataforma (PC, Tablets y Teléfonos móviles) durante más de cinco años de Live Operations.',
    architecture:
      'Arquitectura en capas hexagonales y orientadas a servicios: Núcleo Puro de Dominio (sin dependencia directa de MonoBehaviour) -> Bus de Eventos y Registro de Servicios -> Adaptadores de Motor Unity 6 LTS (URP, Addressables, Physics, Netcode) -> Capa de Presentación UI/HUD reactiva y Adaptadores de Plataforma.',
    diagramAscii:
      '[Presentación / UI & Platform Input]\n           |\n           v (Comandos / Consultas)\n[GameManager + 19 ISystem Desacoplados] <--> [EventBus Tipado]\n           |\n           v (Contratos IReplicable / ISaveable)\n[Unity 6 LTS Runtime (URP / Netcode / Addressables / Jobs)] <--> [Backend Servicios & CDN]',
    responsibilities: [
      'Garantizar un único repositorio y una sola base de lógica de simulación compartida entre Windows/Linux, iPadOS/Android Tablet e iOS/Android Móvil.',
      'Mantener la separación estricta entre estado autoritativo del mundo y representación audiovisual.',
      'Asegurar que la arquitectura de prototipado/validación web actual comparta exactamente los mismos contratos de servicios y eventos que la compilación final en Unity 6 LTS.',
    ],
    dependencies: ['PE-GDB-1.0 (Capítulos 1, 3, 7)', 'Unity 6 LTS SDKs', 'Backend Cloud Architecture'],
    dataFlow:
      'Input físico -> InputManager (traducción semántica) -> Sistemas de Dominio (validación autoritativa) -> EventBus -> Vista / Audio / Red / Persistencia.',
    mandatoryRules: [
      'Cualquier sistema nuevo de gameplay debe poder instanciarse y probarse en tests unitarios sin cargar escenas visuales de Unity.',
      'La lógica de simulación crítica nunca se acopla a la tasa de refresco del renderizado (`Update`); opera sobre intervalos deterministas (`FixedUpdate` / `TickContext`).',
    ],
    implementationStandards: [
      'C# 10+ sobre Unity 6 LTS (.NET Standard 2.1 / IL2CPP obligatorio en builds de distribución).',
      'Separación estricta mediante Assembly Definitions (`.asmdef`) con grafo acíclico dirigido verificado por CI.',
    ],
    bestPractices: [
      'Diseñar primero el contrato de interfaz (`ISystem`, `ISaveable`, `IReplicable`) antes de escribir el adaptador visual.',
      'Ejecutar perfiles de rendimiento simultáneamente en PC y dispositivo móvil de gama media en cada sprint.',
    ],
    commonMistakes: [
      'Poner lógica de negocio (cálculo de daño, economía, progreso de misión) dentro de scripts `MonoBehaviour` acoplados a prefabs visuales.',
      'Crear ramas de código separadas ("versión móvil" vs "versión PC") en lugar de escalar perfiles de calidad y UI adaptativa.',
    ],
    advantages: [
      'Mantenimiento unificado, paridad total en cross-play y migración fluida hacia futuras expansiones.',
    ],
    limitations: [
      'Mayor disciplina inicial en diseño de interfaces y prohibición de atajos rápidos ("spaghetti singletons") en escenas.',
    ],
    impactOnOtherAreas:
      'Arte puede iterar prefabs sin romper código; QA puede automatizar pruebas headless de economía y combate en segundos; Producción obtiene estimaciones predecibles.',
    maintenanceCriteria:
      'Auditoría trimestral del grafo de `.asmdef` y revisión de deuda técnica antes de cada expansión anual.',
    practicalExample:
      'El cálculo de dispersión de la escopeta 12G y propagación de ruido (`CombatManager`) es idéntico en un PC de 144 Hz y un móvil de 30 FPS; solo cambia la densidad de partículas de casquillos y niebla en URP.',
    technicalRisks:
      'Divergencia entre la versión móvil y PC por presión de calendario o deuda de rendimiento en dispositivos térmicamente limitados.',
    mitigationStrategies:
      'Presupuestos de CPU/GPU/RAM validados automáticamente cada noche en granjas de dispositivos y feature flags basados en hardware tier.',
    gdbRelations: ['GDB-01', 'GDB-03', 'GDB-07'],
    crossReferences: ['TB-02', 'TB-04', 'TB-08', 'TB-28', 'TB-30'],
  },
  {
    id: 'tb_02',
    number: 2,
    code: 'TB-02',
    partId: 'tb_part_1_vision',
    title: 'Filosofía de ingeniería',
    ownerRole: 'CTO & Lead Software Architect',
    objective:
      'Establecer los principios culturales y de código que rigen cada línea escrita en el estudio para impedir la degradación del código a lo largo de 5+ años de servicio en vivo.',
    architecture:
      'Ingeniería basada en contratos explícitos, inmutabilidad de datos maestros, composición sobre herencia y observabilidad de primer orden.',
    responsibilities: [
      'Defender los 12 pilares de ingeniería: modularidad absoluta, bajo acoplamiento, alta cohesión, escalabilidad horizontal, rendimiento multiplataforma, código limpio, SOA, seguridad por diseño, automatización, observabilidad, CI/CD y extensibilidad.',
    ],
    dependencies: ['TB-01', 'Studio Manual', 'CI/CD Pipeline'],
    dataFlow:
      'Código propuesto -> Revisión por pares + Análisis estático -> Suite de Tests -> Build Multiplataforma -> Telemetría Canary -> Producción.',
    mandatoryRules: [
      'Prohibido usar `GameObject.Find`, reflexión en hot-paths o singletons globales implícitos accesibles fuera del `ServiceRegistry`.',
      'Toda entrada proveniente de red, almacenamiento local o archivo de usuario se trata como no confiable y se valida con esquemas explícitos.',
      'Prohibido duplicar lógica económica o de combate entre cliente y servidor: el núcleo compartido valida en ambos extremos con autoridad del servidor.',
    ],
    implementationStandards: [
      'Cero warnings en compilación (`TreatWarningsAsErrors` activo en módulos Core).',
      'Complejidad ciclomática máxima recomendada <= 12 por método; funciones puras en cálculos numéricos.',
    ],
    bestPractices: [
      'Preferir structs inmutables o spans en memoria (`NativeArray`, `ReadOnlySpan`) dentro de bucles críticos de IA y física.',
      'Documentar el "porqué" de las restricciones técnicas no obvias directamente junto al contrato.',
    ],
    commonMistakes: [
      'Optimización prematura en rutas frías ilegibles o, por el contrario, asignaciones de memoria `new List<>()` en `Update()` causando picos de Garbage Collector en móviles.',
    ],
    advantages: [
      'Onboarding rápido de nuevos programadores senior y baja tasa de regresiones al activar eventos mundiales o expansiones.',
    ],
    limitations: [
      'Requiere revisión de código rigurosa y rechazar hacks temporales durante hitos de presión.',
    ],
    impactOnOtherAreas:
      'Reduce drásticamente el tiempo de depuración de QA y permite a Live Ops desplegar nuevas temporadas sin miedo a romper guardados antiguos.',
    maintenanceCriteria:
      'Reglas automatizadas de Roslyn Analyzers integradas en el IDE y en el pipeline de Pull Requests.',
    practicalExample:
      'Cuando `WeatherManager` cambia a `STORM` durante un Temporal de Levante, no llama directamente a `AudioManager` ni `AIManager`; emite un evento tipado que cada sistema interpreta de forma autónoma.',
    technicalRisks:
      'Sobre-ingeniería excesiva en herramientas menores o UI transitoria, ralentizando entregas del equipo de UX.',
    mitigationStrategies:
      'Aplicar rigor arquitectónico máximo en `Core`, `Simulation`, `Persistence` y `Netcode`, manteniendo agilidad pragmática en vistas UI desacopladas.',
    gdbRelations: ['GDB-02', 'GDB-42'],
    crossReferences: ['TB-04', 'TB-08', 'TB-09', 'TB-10', 'TB-41'],
  },
  {
    id: 'tb_03',
    number: 3,
    code: 'TB-03',
    partId: 'tb_part_1_vision',
    title: 'Objetivos técnicos',
    ownerRole: 'Technical Director',
    objective:
      'Fijar métricas cuantitativas no negociables de rendimiento, latencia, estabilidad y escalabilidad para todas las plataformas objetivo desde la preproducción hasta el Año 5.',
    architecture:
      'Presupuestos medibles por subsistema (Frame Budget, Memory Budget, Bandwidth Budget, Crash-Free Rate) auditados continuamente por perfiles automatizados.',
    responsibilities: [
      'PC (Perfil Recomendado 1080p/1440p): >= 60 FPS constantes (objetivo 120 FPS en gama media-alta), <= 6.5 GB RAM, tiempo de carga inicial < 10 s.',
      'Tablets (iPadOS / Android High-Tier): 60 FPS en perfil equilibrado, <= 3.2 GB RAM total de proceso, control térmico estable durante sesiones de 90 min.',
      'Teléfonos Móviles (iOS / Android Mid-Tier): >= 30 FPS estables (60 FPS modo rendimiento), huella de memoria <= 1.9 GB RAM activos, binario inicial <= 1.2 GB + Addressables bajo demanda.',
      'Estabilidad y Red: Crash-free session rate >= 99.7%, latencia autoritativa de tick servidor 20–30 Hz con ancho de banda < 35 KB/s por cliente en zonas pobladas.',
    ],
    dependencies: ['TB-27', 'TB-28', 'TB-29', 'TB-30', 'TB-32'],
    dataFlow:
      'Escenas de prueba automatizadas ("Benchmark Route Estrecho") -> Unity Profiler / Perfetto / Xcode Instruments -> Métricas históricas -> Bloqueo de PR si hay regresión > 5%.',
    mandatoryRules: [
      'Ninguna actualización pasa a producción si supera los límites de memoria móvil o provoca thermal throttling severo en 20 minutos.',
      'Cero pérdidas de datos en partidas guardadas (`SaveManager` checksum + respaldo rotativo).',
    ],
    implementationStandards: [
      'Uso obligatorio de Unity Profiler Markers en todo sistema `ISystem.Update`.',
      'Presupuesto de frame time estricto por fase (`Simulation <= 4.0ms`, `AI <= 2.5ms`, `UI <= 1.2ms` en móvil).',
    ],
    bestPractices: [
      'Ejecutar tests nocturnos de estrés con 50 IA + 16 jugadores simulados + Temporal de Levante activo.',
    ],
    commonMistakes: [
      'Probar únicamente en el editor de Unity sobre un PC con 64 GB RAM y GPU de gama entusiasta.',
    ],
    advantages: [
      'Detección temprana de cuellos de botella antes de acumular deuda imposible de perfilar en fase Beta.',
    ],
    limitations: [
      'Restringe la libertad de colocar luces dinámicas ilimitadas o materiales no agrupados en áreas urbanas densas.',
    ],
    impactOnOtherAreas:
      'Art Bible recibe límites exactos de triángulos/draw calls por sector; World Design recibe límites de densidad simultánea.',
    maintenanceCriteria:
      'Revisión semanal de métricas de rendimiento en dispositivos físicos reales (PC mid-spec, iPad Air, Android Snapdragon gama media).',
    practicalExample:
      'Si las Ruinas del Centro superan 900 draw calls en móvil al añadir un nuevo edificio, se rechaza el asset para fusionar LODs/atlases antes de fusionar a `main`.',
    technicalRisks:
      'Aumento progresivo de memoria conforme se añaden cosméticos de 10 categorías y 4 expansiones.',
    mitigationStrategies:
      'Streaming estricto mediante Addressables con descarga por conteo de referencias (`Reference Counting`) y texturas comprimidas ASTC en móvil / BC7 en PC.',
    gdbRelations: ['GDB-03', 'GDB-43'],
    crossReferences: ['TB-13', 'TB-28', 'TB-29', 'TB-30', 'TB-43'],
  },
  {
    id: 'tb_04',
    number: 4,
    code: 'TB-04',
    partId: 'tb_part_1_vision',
    title: 'Principios de arquitectura',
    ownerRole: 'Lead Software Architect',
    objective:
      'Definir los patrones estructurales fundamentales que eliminan el acoplamiento en estrella y garantizan pruebas aisladas, replicación en red limpia y evolución sin refactorizaciones.',
    architecture:
      'Inversión de Dependencias (SOLID) + Bus de Eventos de Dos Velocidades (Síncrono + Cola Diferida) + Composición por Capacidades (`ISystem`, `ISaveable`, `IReplicable`, `IDisposable`).',
    responsibilities: [
      'Prohibir referencias circulares entre sistemas hermanos.',
      'Garantizar orden determinista de arranque (`SystemInitPhase`: FOUNDATION=0, PLATFORM=1, SIMULATION=2, DOMAIN=3) y apagado inverso limpio.',
      'Mantener estado mutable encapsulado dentro de su sistema propietario; los consumidores leen snapshots inmutables o escuchan eventos.',
    ],
    dependencies: ['TB-08', 'TB-09', 'TB-10'],
    dataFlow:
      'Bootstrap -> Ordenación topológica por fase -> `Initialize()` -> Bucle de tick -> `FlushEventQueue()` -> `Shutdown()` inverso.',
    mandatoryRules: [
      'Todo módulo de UI o presentación es un observador pasivo: jamás muta directamente diccionarios internos de inventario, facciones o economía sin invocar un comando validado.',
      'Todos los datos de diseño estáticos se cargan como tablas inmutables en `DataManager` (prohibido mutar definiciones base en tiempo de ejecución).',
    ],
    implementationStandards: [
      'Interfaces pequeñas y segregadas (`ISP`).',
      'Toda suscripción a `EventBus` devuelve un token `IDisposable` que debe liberarse explícitamente en `Shutdown()`.',
    ],
    bestPractices: [
      'Separar `State` serializable (POCO limpio) de la lógica de ejecución (`Manager`).',
    ],
    commonMistakes: [
      'Olvidar cancelar suscripciones al destruir paneles UI o reiniciar sesión, generando fugas de memoria y eventos fantasma.',
    ],
    advantages: [
      'Cualquier sistema puede reemplazarse por un stub o mejorarse (ej. cambiar IA local por Director en servidor) sin alterar la UI ni el guardado.',
    ],
    limitations: [
      'Requiere definir estructuras de mensajes/eventos explícitas en lugar de llamar métodos ad-hoc entre clases.',
    ],
    impactOnOtherAreas:
      'Facilita pruebas A/B, telemetría limpia y portabilidad entre el runtime web de validación y Unity 6 LTS.',
    maintenanceCriteria:
      'Revisión arquitectónica obligatoria para cualquier sistema nuevo añadido a `SYSTEM_TOKENS`.',
    practicalExample:
      'Cuando se añadió `LiveOpsManager` en v1.2.5, se conectó escuchando `combat:entity_killed` y `quest:updated` y emitiendo cambios hacia `WeatherManager` sin tocar una sola línea de `CombatManager` ni `AIManager`.',
    technicalRisks:
      'Cascadas de eventos síncronos difíciles de trazar si un evento A dispara B y B dispara A.',
    mitigationStrategies:
      'Uso de cola diferida de fin de fotograma (`Queue`) para efectos secundarios UI/Audio y registro de auditoría (`EventAuditRecord`) con detector de bucles.',
    gdbRelations: ['GDB-02', 'GDB-42'],
    crossReferences: ['TB-08', 'TB-09', 'TB-10', 'TB-46'],
  },
  {
    id: 'tb_05',
    number: 5,
    code: 'TB-05',
    partId: 'tb_part_2_project_core',
    title: 'Estructura completa del proyecto Unity',
    ownerRole: 'Lead Software Architect & Tools Lead',
    objective:
      'Definir la topología de soluciones, ensamblados `.asmdef`, escenas raíz y paquetes UPM en Unity 6 LTS para mantener tiempos de compilación bajos (< 8 s incrementales) y aislar responsabilidades.',
    architecture:
      'Estructura modular por Assembly Definitions: `Estrecho.Core` (C# puro sin `UnityEngine` donde sea posible) -> `Estrecho.Contracts` -> `Estrecho.Simulation` -> `Estrecho.Domain` -> `Estrecho.UnityAdapters` -> `Estrecho.UI` -> `Estrecho.Tests`.',
    diagramAscii:
      'Estrecho.UI -----> Estrecho.UnityAdapters -----> Estrecho.Domain\n                         |                              |\n                         v                              v\n                 Estrecho.Simulation ----------> Estrecho.Core & Contracts\n                                                        ^\n                                                        |\n                                            Estrecho.Tests (NUnit Headless)',
    responsibilities: [
      'Aislar el núcleo de lógica de negocio (`Core`, `Simulation`, `Domain`) del motor gráfico (`UnityAdapters`) para permitir servidores dedicados headless en Linux sin carga gráfica.',
      'Controlar estrictamente las versiones de paquetes Unity Package Manager (URP, Input System, Addressables, Netcode for GameObjects/Entities, Localization).',
    ],
    dependencies: ['Unity 6 LTS (6000.x)', 'UPM Lockfile', 'CI Build Environment'],
    dataFlow:
      'Compilación incremental por ensamblado: editar un script de UI solo recompila `Estrecho.UI` (~1.5s), sin tocar `Core` ni `Domain`.',
    mandatoryRules: [
      'Prohibido colocar scripts sueltos fuera de una carpeta con `.asmdef` explícito (`Assembly-CSharp` debe permanecer prácticamente vacío).',
      'Las compilaciones de servidor dedicado utilizan directivas `#if SERVER_BUILD` únicamente en adaptadores de transporte/render, nunca bifurcando reglas de gameplay.',
    ],
    implementationStandards: [
      'Archivos `.meta` siempre versionados en Git con `Asset Serialization: Force Text` y `Visible Meta Files`.',
      'Prohibido usar Asset Store plugins con código cerrado sin encapsular tras interfaz propia.',
    ],
    bestPractices: [
      'Utilizar `Boot.unity` como escena única inicializadora de `EngineBootstrap`, cargando entornos de forma aditiva.',
    ],
    commonMistakes: [
      'Meter todos los scripts en `Assembly-CSharp` provocando compilaciones de 45 segundos tras cambiar una línea.',
    ],
    advantages: [
      'Compilación rápida para los 30+ ingenieros, builds Linux headless ligeras para servidores y pruebas unitarias instantáneas.',
    ],
    limitations: [
      'Exige disciplina al mover clases entre capas para no romper referencias entre `.asmdef`.',
    ],
    impactOnOtherAreas:
      'Acelera drásticamente el trabajo diario de programadores, artistas técnicos y builds automáticos de CI.',
    maintenanceCriteria:
      'Limpieza mensual de paquetes UPM no usados y auditoría del tiempo de recompilación de dominio.',
    practicalExample:
      'El equipo de Economía ejecuta 400 simulaciones de mercado global desde `Estrecho.Tests` en 1.2 segundos sin siquiera abrir el editor de Unity.',
    technicalRisks:
      'Actualizaciones menores de paquetes UPM que introducen regresiones en shaders móviles o Input System.',
    mitigationStrategies:
      'Versiones bloqueadas en `Packages/manifest.json` y `packages-lock.json` evaluadas en rama aislada de actualización antes de integrar.',
    gdbRelations: ['GDB-03', 'GDB-38'],
    crossReferences: ['TB-06', 'TB-08', 'TB-11', 'TB-40'],
  },
  {
    id: 'tb_06',
    number: 6,
    code: 'TB-06',
    partId: 'tb_part_2_project_core',
    title: 'Organización de carpetas',
    ownerRole: 'Technical Director & Pipeline Lead',
    objective:
      'Establecer una taxonomía de directorios inequívoca dentro de `Assets/_Project/` y fuera de ella (`Docs/`, `Tools/`, `Builds/`) para que cualquier miembro del estudio encuentre código o assets en menos de 10 segundos.',
    architecture:
      'Separación estricta entre `Assets/_Project/` (código y recursos del estudio), `Assets/ThirdParty/` (SDKs encapsulados), `Assets/AddressableData/` (chunks, eventos y expansiones) y `Packages/`.',
    diagramAscii:
      'Assets/\n ├── _Project/\n │    ├── Scripts/ (Contracts, Core, Managers, Domain, Adapters, UI)\n │    ├── Scenes/ (Boot, MainMenu, WorldBase, Regions/)\n │    ├── Prefabs/ (Player, Vehicles, Boats, Buildings, AI, Props)\n │    ├── Data/ (ScriptableObjects & Catalogs)\n │    ├── Art/ (Models, Materials, Textures, VFX, Animations)\n │    └── Audio/ (Mixers, Banks, SFX, Ambience, RefugeMusic)\n ├── AddressableData/ (WorldChunks, LiveOpsEvents, Expansions/)\n └── ThirdParty/',
    responsibilities: [
      'Asegurar que los assets temporales de prototipado (`Assets/Sandbox/`) queden excluidos por `.gitignore` o bloqueados antes de incluir en Addressables de producción.',
      'Mantener la estructura especular entre `Technical Bible`, `Art Bible` y el árbol real del repositorio.',
    ],
    dependencies: ['TB-05', 'TB-07', 'Git LFS / Perforce Rules'],
    dataFlow:
      'Artista exporta FBX -> `Art/Models/...` -> Validator Hook verifica escala/material/LOD -> Prefab en `Prefabs/...` -> Registrado en `AddressableData` o `DataManager`.',
    mandatoryRules: [
      'Prohibido almacenar archivos binarios pesados (FBX, WAV, PSD, PNG 4K) sin rastreo en Git LFS o depósito binario configurado.',
      'Prohibido referenciar assets de `Sandbox/` desde cualquier escena o ScriptableObject de producción.',
    ],
    implementationStandards: [
      'Agrupación por dominio funcional (ej. `Prefabs/Vehicles/Land/` y `Prefabs/Vehicles/Maritime/`), nunca por tipo genérico mezclado.',
    ],
    bestPractices: [
      'Incluir scripts `AssetPostprocessor` en Editor que validan carpeta de destino, compresión y nombre al importar.',
    ],
    commonMistakes: [
      'Guardar texturas dentro de carpetas de `Prefabs` o crear carpetas con nombres de persona (`Juan_Tests`).',
    ],
    advantages: [
      'Cero activos huérfanos inflando el tamaño de descarga de iOS/Android y búsquedas limpias.',
    ],
    limitations: [
      'Mover archivos de producción exige hacerse siempre desde el Editor de Unity o herramientas VCS integradas para conservar los GUID de `.meta`.',
    ],
    impactOnOtherAreas:
      'Facilita empaquetado modular de DLCs/Expansiones (Gibraltar, Aeropuerto, Islas, Sierra) sin arrastrar dependencias accidentales.',
    maintenanceCriteria:
      'Script semanal automatizado de detección de assets huérfanos y dependencias cruzadas ilegales entre expansiones.',
    practicalExample:
      'Los recursos temporales de `Halloween — Noche de Esporas` viven únicamente bajo `AddressableData/LiveOpsEvents/Halloween/` para poder cargarse solo en octubre y descargarse del caché móvil en noviembre.',
    technicalRisks:
      'Duplicación de shaders o texturas comunes entre paquetes Addressables inflando la app móvil.',
    mitigationStrategies:
      'Grupo compartido `SharedCommonAssets` analizado mediante `Addressables Analyze Tool` en cada CI.',
    gdbRelations: ['GDB-29', 'GDB-40'],
    crossReferences: ['TB-05', 'TB-07', 'TB-12', 'TB-39'],
  },
  {
    id: 'tb_07',
    number: 7,
    code: 'TB-07',
    partId: 'tb_part_2_project_core',
    title: 'Convenciones de nomenclatura',
    ownerRole: 'Lead Software Architect & Art Technical Lead',
    objective:
      'Unificar nombres de código C#, eventos, identificadores de datos, prefabs, materiales, animaciones y escenas para evitar ambigüedades entre equipos de programación, arte, datos y QA.',
    architecture:
      'Convenciones deterministas verificables por analizadores automáticos en código y validadores de proyecto en Editor.',
    responsibilities: [
      'Código C#: `PascalCase` para clases, structs, enums y métodos públicos (`VehicleManager`, `AcquireFairPack`); `camelCase` para variables locales y parámetros; `_camelCase` para campos privados.',
      'Interfaces siempre prefijadas con `I` (`ISystem`, `ISaveable`, `IReplicable`).',
      'Eventos del EventBus: formato `dominio:accion_en_pasado` en minúsculas snake_case (`combat:weapon_fired`, `weather:changed`, `liveops:world_event_changed`).',
      'IDs de Datos (`DataManager`): `categoria_subtipo_nombre` (`item_med_kit`, `wpn_rifle_assault`, `evt_temporal_levante`, `store_skin_rifle_salitre`).',
      'Assets Unity: Prefijos estandarizados (`PF_` Prefab, `M_` Material, `T_` Textura con sufijo `_D/_N/_ORM`, `SCN_` Escena, `SO_` ScriptableObject, `SFX_`/`MUS_` Audio).',
    ],
    dependencies: ['TB-05', 'TB-06', 'StyleCop / Roslyn Rules'],
    dataFlow:
      'Commit de código o asset -> Validación pre-merge por linter de nombres -> Aceptación o rechazo automático.',
    mandatoryRules: [
      'Prohibido usar abreviaturas crípticas (`mgr`, `plr`, `wp`) en APIs públicas o IDs persistentes.',
      'Todos los identificadores de código, clases y eventos se redactan en inglés técnico consistente; el contenido localizado hacia el jugador vive en tablas de idioma (`ES`/`EN`).',
    ],
    implementationStandards: [
      'Archivo `.editorconfig` raíz sincronizado entre Rider, Visual Studio y VS Code.',
    ],
    bestPractices: [
      'Los nombres de botones e IDs de telemetría mantienen estabilidad histórica para no romper dashboards de KPIs al renombrar etiquetas visibles.',
    ],
    commonMistakes: [
      'Cambiar el ID interno de un ítem (`med_kit` -> `medkit_new`) en un parche rompiendo partidas guardadas antiguas de jugadores.',
    ],
    advantages: [
      'Lectura inmediata del rol de cualquier archivo o registro JSON/ScriptableObject sin abrirlo.',
    ],
    limitations: [
      'Curva menor de adaptación inicial para colaboradores externos.',
    ],
    impactOnOtherAreas:
      'Localización, Audio, QA y Telemetría pueden cruzar errores y logs directamente por ID único sin traducir términos internos.',
    maintenanceCriteria:
      'Cero excepciones manuales sin aprobación en revisión de código.',
    practicalExample:
      'El arma conmemorativa del Pase del Estrecho usa el ID estable `store_skin_rifle_luz_cabo`, apunta al arma base `rifle` en `DataManager` y su prefab visual es `PF_Wpn_Rifle_LuzCabo.prefab`.',
    technicalRisks:
      'Colisión de nombres al integrar contenido de múltiples expansiones simultáneamente.',
    mitigationStrategies:
      'Espacios de nombres en C# (`Estrecho.Expansions.Gibraltar.*`) y prefijos de región en IDs (`exp_gib_*`, `exp_air_*`).',
    gdbRelations: ['GDB-44'],
    crossReferences: ['TB-06', 'TB-15', 'TB-41', 'TB-47'],
  },
  {
    id: 'tb_08',
    number: 8,
    code: 'TB-08',
    partId: 'tb_part_2_project_core',
    title: 'Arquitectura modular',
    ownerRole: 'Lead Software Architect',
    objective:
      'Garantizar que cada subsistema del juego funcione como una unidad autónoma conectable, reemplazable y verificable de forma aislada, evitando sistemas monolíticos.',
    architecture:
      'Modelo de 20+ sistemas `ISystem` divididos en cuatro fases estrictas de inicialización (`FOUNDATION`, `PLATFORM`, `SIMULATION`, `DOMAIN`), orquestados por `GameManager` durante el ciclo de vida.',
    diagramAscii:
      'Phase 0 (FOUNDATION) : EventManager -> DataManager -> SettingsManager -> GameManager\nPhase 1 (PLATFORM)   : InputManager -> AudioManager -> SaveManager -> UIManager\nPhase 2 (SIMULATION) : DayNightManager -> WeatherManager -> WorldManager\nPhase 3 (DOMAIN)     : Inventory -> Player -> FactionEconomy -> Combat -> Vehicle -> Building -> Quest -> AI -> LiveOps',
    responsibilities: [
      'Encapsular estado y reglas propias dentro de cada módulo (ej. `VehicleManager` no sabe cómo se dibuja el mapa táctico; `QuestManager` no sabe qué tecla pulsa el jugador).',
      'Proveer ciclos limpios `Initialize()`, `Update(TickContext)` opcional y `Shutdown()` sin fugas.',
    ],
    dependencies: ['TB-04', 'TB-09', 'TB-10'],
    dataFlow:
      '`EngineBootstrap` registra cada implementación concreta en `ServiceRegistry` -> `GameManager` arranca fases 0..3 en orden -> `TickContext` distribuye `deltaTime`, `tickCount`, `authority` e `isPaused`.',
    mandatoryRules: [
      'Un módulo de Fase N solo puede depender directamente de servicios de Fase <= N.',
      'Comunicación hacia capas superiores o módulos hermanos del mismo nivel se realiza mediante `EventBus` o contratos segregados.',
    ],
    implementationStandards: [
      'Cada `ISystem` declara explícitamente `systemId`, `phase`, `version` y `dependencies[]`.',
    ],
    bestPractices: [
      'Añadir nuevas características mayores (ej. pesca en Islas o supervivencia térmica en La Sierra) como nuevos `ISystem` de Fase 3 en lugar de engordar `PlayerManager`.',
    ],
    commonMistakes: [
      'Convertir `GameManager` en un "God Object" con miles de líneas de combate, comercio y UI.',
    ],
    advantages: [
      'Escalabilidad probada: pasamos de 15 sistemas base (v0.1) a 20 sistemas completos (v1.2.5) manteniendo estabilidad total.',
    ],
    limitations: [
      'Requiere pensar cuidadosamente a qué fase pertenece cada nuevo gestor.',
    ],
    impactOnOtherAreas:
      'Permite desactivar temporalmente módulos no esenciales en pruebas automatizadas o compilaciones de servidor dedicado (ej. omitir `AudioManager` y vistas HUD en Linux Server).',
    maintenanceCriteria:
      'Revisión automática de dependencias circulares y tamaño por clase (< 650 líneas objetivo por gestor).',
    practicalExample:
      'Para la futura Expansión IV (La Sierra), bastará registrar `ThermalSurvivalManager : ISystem, ISaveable` en Fase 3 escuchando `WeatherManager` y `BuildingManager` (fogatas), sin reescribir el núcleo.',
    technicalRisks:
      'Dependencias implícitas ocultas por orden de registro en `EngineBootstrap`.',
    mitigationStrategies:
      'Validación topológica en tiempo de arranque dentro de `ServiceRegistry` que lanza excepción clara en dev si falta una dependencia declarada.',
    gdbRelations: ['GDB-02', 'GDB-03', 'GDB-40'],
    crossReferences: ['TB-04', 'TB-09', 'TB-10', 'TB-46'],
  },
  {
    id: 'tb_09',
    number: 9,
    code: 'TB-09',
    partId: 'tb_part_2_project_core',
    title: 'Inyección de dependencias y localización de servicios',
    ownerRole: 'Lead Software Architect',
    objective:
      'Proveer un punto único y explícito de resolución de servicios (`ServiceRegistry` + `EngineBootstrap` Composition Root) evitando el antipatrón de Service Locator descontrolado dentro de la lógica de dominio.',
    architecture:
      'Constructor Injection dentro del Composition Root (`EngineBootstrap`) respaldado por `ServiceRegistry` tipado mediante `SYSTEM_TOKENS` para el orquestador raíz (`GameManager`) y adaptadores de escena Unity.',
    responsibilities: [
      'Construir el grafo de dependencias en un único lugar auditable (`EngineBootstrap`).',
      'Evitar duplicados de registro (`Duplicate system registration` lanza error inmediato).',
      'Exponer contratos de interfaz en pruebas unitarias para inyectar Mocks de `AudioManager`, `SaveStorage` o `NetworkTransport`.',
    ],
    dependencies: ['TB-04', 'TB-08'],
    dataFlow:
      'Arranque -> `ServiceRegistry.Register(token, instance)` -> Inyección explícita por constructor -> Ciclo de vida gestionado -> `Registry.Clear()` al apagar.',
    mandatoryRules: [
      'Prohibido llamar `ServiceRegistry.Resolve()` dentro de bucles `Update()` de entidades individuales o proyectiles.',
      'Los adaptadores de prefabs Unity reciben sus dependencias al inicializarse desde el pool/spawner correspondiente.',
    ],
    implementationStandards: [
      'Integración compatible con VContainer / Zenject o Composition Root ligero propio sin reflexión pesada en tiempo de ejecución móvil.',
    ],
    bestPractices: [
      'Inyectar interfaces (`IWeatherService`, `IAudioCueSink`) en lugar de clases concretas cuando existan variantes Cliente/Servidor/Test.',
    ],
    commonMistakes: [
      'Usar `ServiceRegistry` como un cajón desastre estático global al que cualquier botón o partícula llama en cualquier instante.',
    ],
    advantages: [
      'Cero magia oculta por reflexión lenta en iOS/Android (IL2CPP) y trazabilidad exacta de quién depende de quién.',
    ],
    limitations: [
      'Constructores con muchos parámetros en gestores muy integrados deben vigilarse como señal temprana para dividir responsabilidades.',
    ],
    impactOnOtherAreas:
      'Tests unitarios y de integración arrancan en milisegundos sin instanciar prefabs de Unity.',
    maintenanceCriteria:
      'Mantener `EngineBootstrap` como único Composition Root del cliente y `ServerBootstrap` para servidor dedicado.',
    practicalExample:
      '`LiveOpsManager` recibe explícitamente `eventBus`, `weatherManager`, `playerManager`, `inventoryManager` y `audioManager` en su constructor dentro de `EngineBootstrap`, haciendo explícito su radio de impacto.',
    technicalRisks:
      'Fallo en tiempo de arranque si un módulo intenta resolver otro de fase posterior durante `Initialize()`.',
    mitigationStrategies:
      'Regla estricta: dentro de `Initialize()` solo se suscriben eventos y se leen tablas `DataManager`; la interacción inicial con otros sistemas ocurre tras completar Fase 3 o al iniciar sesión.',
    gdbRelations: ['GDB-02'],
    crossReferences: ['TB-04', 'TB-08', 'TB-42'],
  },
  {
    id: 'tb_10',
    number: 10,
    code: 'TB-10',
    partId: 'tb_part_2_project_core',
    title: 'Sistema de eventos',
    ownerRole: 'Principal Gameplay Engineer',
    objective:
      'Permitir comunicación completamente desacoplada N-a-N entre los 20+ sistemas del motor con cero asignaciones de memoria por evento en caliente (zero-GC allocation) y trazabilidad completa para QA.',
    architecture:
      'Bus tipado central (`EventManager` / `EventBus`) con dos canales: `Emit()` síncrono con prioridades de suscriptor para reacciones inmediatas de simulación y `Queue()` + `FlushQueue()` al final del frame para UI, audio, notificaciones y analítica.',
    responsibilities: [
      'Mantener catálogo cerrado y fuertemente tipado (`EngineEventMap`) de todos los eventos del proyecto.',
      'Registrar un `EventAuditRecord` circular en memoria (últimos N eventos) para depuración de QA y panel de inspección técnica.',
      'Garantizar despacho seguro ante errores: si un suscriptor UI falla, se captura y reporta sin detener la simulación física.',
    ],
    dependencies: ['TB-04', 'TB-08', 'TB-45'],
    dataFlow:
      'Emisor -> `Emit(event, structPayload)` o `Queue(event, structPayload)` -> Suscriptores ordenados por prioridad -> `AuditTrail` -> Fin de tick: `FlushQueue()`.',
    mandatoryRules: [
      'En Unity 6 LTS, los payloads de eventos frecuentes (`combat:weapon_fired`, `player:vitals_changed`) deben ser `readonly struct` para evitar basura en el Heap administrado.',
      'Prohibido emitir eventos por cada fotograma cuando el valor no ha superado el umbral mínimo de cambio (ej. emitir vitales solo al cambiar >= 0.5 unidades o cada 100 ms).',
    ],
    implementationStandards: [
      'Registro de suscriptores mediante `IDisposable` devuelto y limpieza automática garantizada en `Shutdown()`.',
    ],
    bestPractices: [
      'Usar `Queue` para actualizar UI y notificaciones de `QuestManager`/`LiveOpsManager` al término del paso físico.',
    ],
    commonMistakes: [
      'Usar cadenas de texto libres (`"OnDamage"`) propensas a errores tipográficos en lugar de contratos tipados.',
      'Disparar eventos síncronos recursivos infinitos entre dos sistemas.',
    ],
    advantages: [
      'Desacoplamiento real, auditoría en vivo de todo lo que sucede en la sesión y base limpia para replicación selectiva en red.',
    ],
    limitations: [
      'El flujo de control es menos obvio al hacer "Go to Definition" en el IDE que una llamada directa; se compensa con el catálogo `EngineEventMap` centralizado.',
    ],
    impactOnOtherAreas:
      'Audio, UI, Telemetría, Misiones y LiveOps funcionan simplemente escuchando el bus sin contaminar combate o movimiento.',
    maintenanceCriteria:
      'Documentar cada nuevo evento en `EngineEventMap` indicando productor único y consumidores esperados.',
    practicalExample:
      'Cuando `CombatManager` dispara un arma, emite `combat:weapon_fired` con coordenadas y `noiseRadius`; `AudioManager` reproduce el SFX, `AIManager` atrae Corredores y `GameWorldCanvas` dibuja el fogonazo sin conocerse entre sí.',
    technicalRisks:
      'Tormentas de eventos (event storms) durante combates masivos con torretas y múltiples jugadores causando picos en UI.',
    mitigationStrategies:
      'Tope de eventos procesados por `FlushQueue()` por frame y coalescencia (dirty flags) en componentes visuales del HUD.',
    gdbRelations: ['GDB-02', 'GDB-24', 'GDB-43'],
    crossReferences: ['TB-04', 'TB-08', 'TB-37', 'TB-45'],
  },
  {
    id: 'tb_11',
    number: 11,
    code: 'TB-11',
    partId: 'tb_part_2_project_core',
    title: 'Gestión de escenas',
    ownerRole: 'Principal Engine & Tools Engineer',
    objective:
      'Eliminar pantallas de carga disruptivas y dependencias frágiles del Editor de Unity mediante un flujo aditivo determinista gobernado por el estado del ciclo de vida (`EngineLifecycleState`).',
    architecture:
      'Escena Persistente Única (`SCN_Boot`) que nunca se descarga + Escenas Aditivas gestionadas por `SceneFlowCoordinator` (`SCN_MainMenu`, `SCN_WorldBase`, `SCN_Sector_*`, `SCN_HUD`).',
    diagramAscii:
      'SCN_Boot (Permanente: EngineBootstrap + EventSystem + AudioListener)\n  ├── Estado MAIN_MENU -> Carga aditiva SCN_MainMenu\n  ├── Estado LOADING   -> Descarga menú + Precarga sector inicial jugador + Warmup Shaders\n  └── Estado IN_GAME   -> SCN_WorldBase + Chunks Aditivos por proximidad + SCN_HUD Overlay',
    responsibilities: [
      'Asegurar transiciones asíncronas sin congelamiento del hilo principal (`AsyncOperation` con presupuesto de activación por frame).',
      'Ejecutar `Resources.UnloadUnusedAssets()` de forma controlada exclusivamente durante pantallas de transición, nunca en gameplay activo.',
    ],
    dependencies: ['TB-05', 'TB-08', 'TB-12', 'TB-13'],
    dataFlow:
      '`GameManager` cambia `EngineLifecycleState` -> `SceneFlowCoordinator` ejecuta transición aditiva -> Precalienta shaders y pools -> Emite confirmación -> `IN_GAME`.',
    mandatoryRules: [
      'Prohibido utilizar `SceneManager.LoadScene` destructivo de escena única tras `SCN_Boot`.',
      'Las escenas de sectores del mundo abierto no pueden contener cámaras activas, EventSystems ni managers duplicados al arrancarse de forma aislada.',
    ],
    implementationStandards: [
      'Escena `SCN_Boot` siempre en índice 0 de Build Settings.',
      'Validación en Editor para que los diseñadores de niveles puedan pulsar Play directamente en cualquier sector mediante auto-inyección de bootstrap de desarrollo.',
    ],
    bestPractices: [
      'Mantener geometría estática, iluminación/lightmaps y colliders separados en sub-escenas limpias.',
    ],
    commonMistakes: [
      'Dejar `AudioListener` o `MainCamera` duplicados en sub-escenas de región provocando conflictos al cargar aditivamente.',
    ],
    advantages: [
      'Transición instantánea desde menú, soporte natural para streaming continuo y trabajo paralelo de múltiples artistas en distintas regiones sin conflictos de escena.',
    ],
    limitations: [
      'Exige herramientas de validación automática para impedir dependencias directas por inspector entre objetos de distintas sub-escenas.',
    ],
    impactOnOtherAreas:
      'Level Design puede trabajar simultáneamente en Pueblo Pesquero y Búnker Norte en escenas aditivas separadas sin bloquearse en Git.',
    maintenanceCriteria:
      'Validador automático de escenas pre-commit comprobando ausencia de cámaras/listeners duplicados.',
    practicalExample:
      'Al pulsar "Continuar" en el menú principal, `SCN_Boot` descarga `SCN_MainMenu`, carga los datos de `SaveManager`, carga los 4 chunks alrededor de las coordenadas guardadas del jugador y muestra el mundo en < 4 segundos.',
    technicalRisks:
      'Hitch severo (tirones de 500 ms+) al activar un chunk pesado en dispositivos móviles.',
    mitigationStrategies:
      'Activación escalonada (`Time-Sliced Instantiation`), `ShaderVariantCollection` precalentada y uso de GPU Resident Drawer en Unity 6 LTS.',
    gdbRelations: ['GDB-07', 'GDB-08'],
    crossReferences: ['TB-05', 'TB-12', 'TB-13', 'TB-27'],
  },
  {
    id: 'tb_12',
    number: 12,
    code: 'TB-12',
    partId: 'tb_part_3_world_data',
    title: 'Mundo abierto y streaming',
    ownerRole: 'World Streaming & Engine Architect',
    objective:
      'Soportar un territorio continuo de 3200 × 3200m extensible a nuevas regiones de expansión manteniendo memoria constante, 60 FPS en PC y estabilidad térmica en móviles.',
    architecture:
      'Rejilla de streaming por celdas (Chunks de 400 × 400 metros = 8×8 cuadrantes iniciales = 64 celdas) gestionada por `WorldStreamingManager` mediante anillos de carga basados en velocidad y posición del jugador (y vehículos).',
    diagramAscii:
      '[Ring 0: 3x3 Chunks Activos Full Detail (Física + IA + Alta Malla)]\n[Ring 1: Anillo Exterior (HLOD Visual + Agua/Carreteras sin IA activa)]\n[Ring 2: Impostores Distantes & Silueta Faro/Puente]\n   ---> Floating Origin Shift si coordenadas superan +/- 4000m en futuras expansiones',
    responsibilities: [
      'Cargar y descargar chunks aditivos vía Unity Addressables anticipándose al vector de velocidad (especialmente al conducir 4x4 o navegar lanchas rápido).',
      'Mantener consistencia física de carreteras, costa marítima e hitos visuales lejanos (Faro de Cabo Negro, Puente del Estrecho) incluso cuando el chunk detallado no está en Ring 0.',
      'Implementar Floating Origin (o coordenadas relativas de doble precisión en servidor) si futuras expansiones sobrepasan 8 km desde el origen.',
    ],
    dependencies: ['TB-06', 'TB-11', 'TB-13', 'TB-27'],
    dataFlow:
      'Posición jugador + velocidad vehículo -> `WorldStreamingManager` calcula prioridad de celdas -> Cola asíncrona Addressables -> Activación escalonada -> Registro de colliders/navmesh en `WorldManager`.',
    mandatoryRules: [
      'Presupuesto máximo por celda de 400×400m: <= 95 MB en memoria móvil (incluyendo mallas, texturas locales y NavMesh).',
      'La lógica autoritativa del servidor mantiene representaciones ligeras de colisión/NAVMESH sin cargar texturas ni mallas visuales.',
    ],
    implementationStandards: [
      'HLODs automáticos generados por herramienta de build para cada chunk.',
      'Desacoplamiento total entre estado persistente del mundo (`WorldSaveState`: cajas saqueadas, edificios construidos) y la carga/descarga visual del chunk.',
    ],
    bestPractices: [
      'Reutilizar instancing (`Graphics.RenderMeshInstanced`) para rocas, árboles costeros y contenedores repetidos.',
    ],
    commonMistakes: [
      'Destruir el estado de enemigos, botín o construcciones del jugador cuando se descarga un chunk visualmente al alejarse.',
    ],
    advantages: [
      'Permite crecer de los 3.2×3.2 km iniciales hacia Gibraltar, Aeropuerto, Islas y La Sierra sin aumentar la RAM ocupada en ningún momento.',
    ],
    limitations: [
      'Las balizas de luz y monumentos visibles a 2+ km deben vivir en una capa HLOD persistente fuera del chunk detallado.',
    ],
    impactOnOtherAreas:
      'Permite a World Design esculpir zonas detalladas sin ahogar el presupuesto global de memoria.',
    maintenanceCriteria:
      'Auditoría automática nocturna recorriendo una ruta de vuelo en diagonal sobre todos los chunks midiendo tiempo de frame máximo (< 20 ms spike cap) y fugas de memoria.',
    practicalExample:
      'Cuando el jugador conduce el 4x4 a 300 u/s hacia el norte por la carretera del Puente, el sistema pondera el vector frontal para precargar los chunks del Búnker Norte 6 segundos antes de entrar y libera los del sur de Cabo Negro.',
    technicalRisks:
      'Popping visual abrupto de edificios o colisiones faltantes si un vehículo rápido entra en un chunk no terminado de cargar en móvil.',
    mitigationStrategies:
      'Velocidad de precarga predictiva proporcional a la velocidad vehicular + barrera de física básica siempre residente para terreno y carreteras principales.',
    gdbRelations: ['GDB-07', 'GDB-08', 'GDB-09', 'GDB-40'],
    crossReferences: ['TB-11', 'TB-13', 'TB-28', 'TB-30', 'TB-46'],
  },
];
