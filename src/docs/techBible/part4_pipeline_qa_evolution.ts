import {
  ArchitectureDecisionRecord,
  SystemDependencyRow,
  TechBibleChapter,
  TechGlossaryTerm,
} from './types';

export const TB_CHAPTERS_PART_4: readonly TechBibleChapter[] = [
  {
    id: 'tb_39',
    number: 39,
    code: 'TB-39',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Pipeline de herramientas internas',
    ownerRole: 'Tools Engineering Lead',
    objective:
      'Empoderar a diseñadores, artistas técnicos y guionistas con herramientas personalizadas dentro del Unity Editor y validadores web que reduzcan errores humanos, aceleren la producción de contenido de mundo abierto y garanticen integridad referencial antes de hacer commit.',
    architecture:
      'Conjunto de paquetes Editor-Only (`Estrecho.Tools.*`) aislados en `.asmdef` exclusivo para Editor: Validadores de ScriptableObjects/JSON, Editor de Sectores/POIs, Visualizador de Grafo de Misiones, Inspector de Bus de Eventos en vivo y Exportador de Catálogos Inmutables.',
    diagramAscii:
      '[Autores: Diseño / Arte / Narrativa]\n          |\n          v\n[Unity Editor Tools (Estrecho.Tools.asmdef)]\n   |-- Validador de Esquemas & Anti-P2W\n   |-- World Chunk Inspector & NavMesh Baker\n   |-- Dialogue & Quest Node Graph\n          |\n          v\n[Assets / JSON Tablas Inmutables] --> [Pre-Commit Hook & CI]',
    responsibilities: [
      'Proveer editores visuales para tablas de ítems, armas, recetas, misiones, facciones y catálogos Live Ops con validación instantánea en vivo.',
      'Ejecutar escaneos automáticos de prefabs para detectar colliders faltantes, materiales sin instancing, texturas sin compresión ASTC o referencias rotas.',
      'Incluir el "Audit Trail Explorer" en tiempo de ejecución para inspeccionar en vivo los eventos del `EventBus` y el estado de `ServiceRegistry`.',
    ],
    dependencies: ['TB-05', 'TB-06', 'TB-15', 'TB-41'],
    dataFlow:
      'Autor edita recurso en Editor -> Validador local comprueba reglas en < 200ms -> Exporta JSON/Asset determinista -> Git Hook verifica integridad antes de push.',
    mandatoryRules: [
      'Ningún código perteneciente a `Estrecho.Tools` puede incluirse en compilaciones Runtime; todo ensamblado de herramientas debe marcar `includePlatforms: ["Editor"]`.',
      'Toda herramienta de creación de contenido debe ser idempotente y producir salidas ordenadas determinísticamente para evitar conflictos absurdos en Git.',
    ],
    implementationStandards: [
      'UI de herramientas construida con UI Toolkit de Unity 6 (UXML/USS) y tablas de diagnóstico ordenables.',
      'Validadores registrados mediante atributo `[AssetValidator]` ejecutados tanto manualmente en menú como en batchmode durante CI.',
    ],
    bestPractices: [
      'Invertir tiempo en UX de herramientas: un mensaje de error debe señalar el objeto exacto (`SelectObject`) y ofrecer botón "Auto-Fix" cuando sea seguro.',
      'Compartir las reglas de validación de esquemas entre Editor y servidor backend.',
    ],
    commonMistakes: [
      'Dejar que artistas ajusten cientos de valores a mano en el Inspector estándar sin límites ni rangos seguros.',
      'Usar formatos binarios propietarios imposibles de revisar en diffs de Pull Request para configuraciones de juego.',
    ],
    advantages: [
      'Multiplica la velocidad de iteración del equipo y atrapa el 80% de errores de datos antes de abrir el juego.',
    ],
    limitations: [
      'Requiere mantenimiento continuo de las herramientas cuando evolucionan los esquemas en `DataManager`.',
    ],
    impactOnOtherAreas:
      'Diseño, Arte, Narrativa, QA y Producción reducen drásticamente cuellos de botella en integración.',
    maintenanceCriteria:
      'Encuesta interna bimestral al equipo de contenido para detectar fricciones y priorizar mejoras de pipeline.',
    practicalExample:
      'Un diseñador añade un cosmético nuevo a la Tienda Oficial y por error asigna `+5% velocidad`; el validador de `Estrecho.Tools` bloquea el guardado inmediatamente mostrando la infracción Anti-P2W del Plan Maestro v1.2.5.',
    technicalRisks:
      'Herramientas lentas que congelan el Editor de Unity al abrir escenas del mundo abierto.',
    mitigationStrategies:
      'Ejecutar escaneos pesados en hilos en segundo plano (`Progress.Start`) o por chunk seleccionado bajo demanda.',
    gdbRelations: ['GDB-02', 'GDB-03', 'GDB-38'],
    crossReferences: ['TB-05', 'TB-15', 'TB-38', 'TB-41'],
  },
  {
    id: 'tb_40',
    number: 40,
    code: 'TB-40',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Sistema de compilación y Build Pipeline',
    ownerRole: 'Build & Release Engineer',
    objective:
      'Automatizar la generación reproducible, firmada y optimizada de binarios y bundles Addressables para PC (Windows/Linux), Tablets y Teléfonos Móviles (iOS/iPadOS/Android) sin intervención manual en máquinas locales.',
    architecture:
      'Orquestación declarativa `BuildPipelineController` ejecutada por runners dedicados en Unity 6 Batchmode (`-quit -batchmode -executeMethod`) + Separación de compilación de Player (binario) vs compilación incremental de Addressables (CDN).',
    diagramAscii:
      '[Tag / Commit Merge] --> [Clean Workspace + Library Cache]\n      |\n      +--> [Pre-Build Asset & Anti-P2W Audit]\n      +--> [Compile Player IL2CPP (Win64 | Android AAB | iOS Xcode)]\n      +--> [Build Addressables Content + Hash Diffing]\n      +--> [Code Sign + Symbols Upload + CDN Push]',
    responsibilities: [
      'Mantener perfiles de build diferenciados: `Debug_Local`, `QA_Profiled` (con Profiler y consola oculta), `PTR_Public` y `Release_Production` (stripping máximo, IL2CPP Master).',
      'Generar automáticamente archivos de símbolos (`dSYM`, `PDB`, `symbols.zip`) archivados por versión para simbolizar crash dumps de jugadores.',
      'Aplicar `Managed Stripping Level: High` con `link.xml` curado para reducir tamaño de descarga inicial móvil.',
    ],
    dependencies: ['TB-05', 'TB-12', 'TB-28', 'TB-29', 'TB-30', 'TB-41'],
    dataFlow:
      'Código + Assets verificados -> Inyección de metadata (`BuildNumber`, `GitSHA`, `TargetEnv`) -> Compilación IL2CPP + Shader Variant Collection -> Empaquetado firmado -> Repositorio de Artefactos.',
    mandatoryRules: [
      'Prohibido publicar builds generados desde el portátil de un desarrollador; solo artefactos firmados por el servidor de compilación son válidos para QA y tiendas.',
      'El binario base móvil (`APK/AAB` o `IPA`) debe mantenerse bajo límites de tienda sin descarga adicional obligatoria fuera del sistema Addressables inicial.',
    ],
    implementationStandards: [
      'IL2CPP obligatorio en todas las plataformas de distribución; Mono permitido únicamente en iteración rápida local de PC.',
      'Shader Variant Stripping programático (`IPreprocessShaders`) descartando variantes de pipelines no usados en URP.',
    ],
    bestPractices: [
      'Usar Unity Accelerator / Cache Server en red local de alta velocidad para compartir importación de assets y compilación de shaders entre runners y desarrolladores.',
      'Verificar tamaño de APK/IPA y tiempo de build como métricas monitorizadas con alertas de regresión.',
    ],
    commonMistakes: [
      'Incluir escenas de prueba o prefabs de desarrollo dentro de `Build Settings` o carpetas `Resources/` inflando el binario final.',
      'Perder los símbolos de depuración de una versión publicada imposibilitando leer stack traces de crashes en producción.',
    ],
    advantages: [
      'Builds deterministas, trazables hasta el commit exacto y listos para distribución en minutos.',
    ],
    limitations: [
      'La compilación completa de IL2CPP + XCode/NDK + horneado de shaders multiplataforma requiere granjas de build con hardware potente (Mac Studio M-series para iOS/iPadOS).',
    ],
    impactOnOtherAreas:
      'QA recibe compilaciones nocturnas fiables cada mañana; Live Ops puede publicar parches de contenido Addressables de forma ágil.',
    maintenanceCriteria:
      'Revisión mensual de tiempos de build (> 25 min dispara optimización) y limpieza de variantes de shader obsoletas.',
    practicalExample:
      'Al fusionarse una PR de evento estacional, el pipeline genera automáticamente los bundles delta para PC (`DX11`), Android (`ASTC`) e iOS (`ASTC`), calcula los hashes SHA-256 y los publica en el entorno Staging.',
    technicalRisks:
      'Rotura silenciosa por stripping agresivo de código IL2CPP en tipos serializados dinámicamente.',
    mitigationStrategies:
      'Tests de humo ejecutados directamente sobre el binario compilado con IL2CPP antes de liberar a QA.',
    gdbRelations: ['GDB-03', 'GDB-07', 'GDB-38'],
    crossReferences: ['TB-05', 'TB-12', 'TB-28', 'TB-30', 'TB-41'],
  },
  {
    id: 'tb_41',
    number: 41,
    code: 'TB-41',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Integración continua y despliegue continuo (CI/CD)',
    ownerRole: 'DevOps & Infrastructure Lead',
    objective:
      'Garantizar que la rama principal (`main`) sea siempre compilable, segura y desplegable mediante puertas automáticas de calidad en cada Pull Request y despliegues progresivos sin tiempo de inactividad.',
    architecture:
      'Estrategia Trunk-Based Development con ramas de vida corta -> Gates de PR (< 10 min) -> Pipeline Nocturno Completo (todas las plataformas + tests de estrés) -> Despliegue Canary en Backend/CDN con rollback automático.',
    responsibilities: [
      'Ejecutar en cada PR: Linter, análisis estático de `.asmdef` (cero ciclos), tests unitarios headless de los 20 sistemas, validación de esquemas `DataManager` y auditoría Anti-P2W.',
      'Gestionar infraestructura como código (Terraform/Helm) para servidores dedicados de mundo, API gateway y base de datos.',
      'Orquestar despliegues Blue/Green o Canary (5% -> 25% -> 100%) en servicios online y migraciones de esquema sin caída.',
    ],
    dependencies: ['TB-34', 'TB-39', 'TB-40', 'TB-42'],
    dataFlow:
      'Push a rama -> Webhook CI -> Jobs paralelos (Lint + Unit Tests + Schema Check) -> Merge -> Nightly Build -> Deploy Staging/PTR -> Promoción a Producción.',
    mandatoryRules: [
      'Ninguna PR puede fusionarse si falla cualquier test automatizado, si introduce warnings nuevos o si rompe compatibilidad hacia atrás con guardados recientes.',
      'Toda migración de base de datos en producción debe ser compatible con la versión N-1 de los servidores durante la ventana de despliegue progresivo.',
    ],
    implementationStandards: [
      'Versionado de contenedores inmutables por SHA; prohibido parchear servidores en producción por SSH manual.',
      'Secretos gestionados vía KMS / Secret Manager con rotación automática; cero credenciales en el repositorio.',
    ],
    bestPractices: [
      'Mantener el feedback de PR por debajo de 10 minutos paralelizando suites de pruebas y cacheando dependencias.',
      'Automatizar notas de parche y etiquetado semántico al promocionar a PTR o Producción.',
    ],
    commonMistakes: [
      'Acumular ramas de características gigantes durante semanas generando conflictos masivos de escenas y código al integrar.',
      'Saltarse el entorno PTR para cambios rápidos de economía o eventos.',
    ],
    advantages: [
      'Cadencia de entregas predecible, detección temprana de regresiones y despliegues seguros durante los 5 años de Live Ops.',
    ],
    limitations: [
      'Requiere disciplina con Feature Flags cuando una mecánica grande tarda varios sprints en completarse sobre `main`.',
    ],
    impactOnOtherAreas:
      'Todo el equipo de Ingeniería, Live Ops, Backend y Producción depende de la salud del CI.',
    maintenanceCriteria:
      'Monitorizar tasa de éxito de `main` (> 98% verde) y tiempo medio de restauración de pipeline (< 30 min).',
    practicalExample:
      'Al intentar subir una modificación donde `FactionEconomyManager` importa directamente a `UIManager`, el gate de arquitectura del CI rechaza la PR en 90 segundos citando violación de `TB-08`.',
    technicalRisks:
      'Tests inestables ("flaky tests") que provocan que el equipo ignore alertas reales del CI.',
    mitigationStrategies:
      'Cuarentena inmediata y prioridad P0 para reparar o eliminar cualquier test no determinista en < 24 horas.',
    gdbRelations: ['GDB-03', 'GDB-38', 'GDB-42'],
    crossReferences: ['TB-08', 'TB-34', 'TB-38', 'TB-40', 'TB-42'],
  },
  {
    id: 'tb_42',
    number: 42,
    code: 'TB-42',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Testing automatizado',
    ownerRole: 'Principal Software Engineer & QA Automation Lead',
    objective:
      'Validar de forma continua y determinista la lógica del juego, la estabilidad de memoria, el equilibrio de economía, los contratos de guardado y la replicación multijugador mediante una pirámide de pruebas automatizadas.',
    architecture:
      'Pirámide en 4 niveles: 1) Unit Tests puros (sin motor, < 5s) -> 2) Integration Tests de `ServiceRegistry` + `EventBus` -> 3) PlayMode & Soak Tests automatizados con bots -> 4) Tests de contrato Red/Backend.',
    responsibilities: [
      'Cubrir al >= 85% los módulos críticos: `SaveManager` (migración y round-trip), `InventoryManager`, `FactionEconomyManager`, `CombatManager`, `QuestManager` y `LiveOpsManager`.',
      'Ejecutar pruebas Soak nocturnas de 4 horas simulando bots recorriendo el Estrecho en vehículo y barco para detectar memory leaks y fugas de pools.',
      'Validar invariantes de datos (ningún ítem de tienda viola Anti-P2W, todas las recetas tienen ingredientes válidos, todas las referencias de capítulos/misiones existen).',
    ],
    dependencies: ['TB-08', 'TB-10', 'TB-14', 'TB-15', 'TB-41'],
    dataFlow:
      'Runner CI -> Instancia núcleo desacoplado con reloj simulado (`dt` determinista) -> Ejecuta escenarios -> Verifica aserciones + memoria final -> Reporte JUnit/Allure.',
    mandatoryRules: [
      'Cada bug crítico resuelto en producción o QA debe ir acompañado de un test de regresión automatizado que reproduzca el fallo original.',
      'Los tests unitarios deben ser 100% deterministas (semillas RNG fijas, reloj inyectado, cero dependencia de red externa real).',
    ],
    implementationStandards: [
      'Unity Test Framework (EditMode & PlayMode) + NUnit para C#; Vitest/TSX para el entorno de validación arquitectónica web.',
      'Fuzzing periódico sobre deserialización de partidas guardadas y paquetes de red malformados.',
    ],
    bestPractices: [
      'Usar reloj simulado que avanza minutos de juego en milisegundos reales para probar ciclos completos de día/noche y eventos en < 1 segundo.',
    ],
    commonMistakes: [
      'Escribir pruebas frágiles acopladas a posiciones exactas de píxeles en UI en lugar de probar contratos de estado y eventos.',
    ],
    advantages: [
      'Permite refactorizar sistemas internos con confianza absoluta sin romper la economía ni los guardados de millones de jugadores.',
    ],
    limitations: [
      'No sustituye el playtesting humano para sensaciones subjetivas de game feel, cámara o legibilidad artística.',
    ],
    impactOnOtherAreas:
      'QA humano deja de perder tiempo en regresiones repetitivas y se enfoca en casos límite complejos y diversión.',
    maintenanceCriteria:
      'Revisión semanal de cobertura y tiempo de ejecución total de la suite EditMode (< 3 minutos).',
    practicalExample:
      'Un test automatizado de `SaveManager` carga un payload corrupto con valores `NaN` en coordenadas y salud, verificando que la sanitización de carga recupera al jugador en el punto seguro más cercano sin lanzar excepciones React/Unity.',
    technicalRisks:
      'Aumento de deuda en mantenimiento de tests si se diseñan con exceso de mocks artificiales.',
    mitigationStrategies:
      'Probar contra implementaciones reales en memoria de `EventBus` y `DataManager` evitando mocks salvo en frontera de red/disco.',
    gdbRelations: ['GDB-03', 'GDB-41', 'GDB-42'],
    crossReferences: ['TB-08', 'TB-14', 'TB-41', 'TB-43'],
  },
  {
    id: 'tb_43',
    number: 43,
    code: 'TB-43',
    partId: 'tb_part_9_pipelines_qa',
    title: 'QA técnico',
    ownerRole: 'Technical QA Lead',
    objective:
      'Auditar sistemáticamente rendimiento, estabilidad térmica, uso de memoria, compatibilidad multiplataforma, latencia de red y cumplimiento de certificaciones de tiendas (Apple App Store, Google Play, Steam) antes de cada hito.',
    architecture:
      'Laboratorio de Dispositivos Reales (PC Min/Rec/Ultra, iPad Air/Pro, Tablets Android, iPhone SE/15, Android Snapdragon 6xx/8xx) + Telemetría de Profiling Automático + Entorno PTR Comunitario.',
    responsibilities: [
      'Ejecutar recorridos automatizados por los 6 POIs + costa en cada dispositivo objetivo midiendo P95 frametime, temperatura tras 30 minutos de sesión y picos de memoria nativa.',
      'Verificar matriz completa de compatibilidad de controles: Ratón+Teclado, Mando Xbox/DualSense y Táctil con transición en caliente.',
      'Validar checklists de cumplimiento (TCR/TRC/App Review): suspensión de app móvil, pérdida de foco, reconexión tras cambio Wi-Fi <-> 5G y compras interrumpidas.',
    ],
    dependencies: ['TB-28', 'TB-29', 'TB-30', 'TB-37', 'TB-40'],
    dataFlow:
      'Build Nightly -> Despliegue a Granja de Dispositivos -> Autotest de Estrés 30 min -> Captura de Frame Times / Thermal / Memory Snapshots -> Triage automático con tickets Jira/Linear.',
    mandatoryRules: [
      'Ninguna build candidata a lanzamiento (`RC`) se aprueba si supera el presupuesto de memoria del dispositivo mínimo objetivo o presenta 1+ crash conocido en flujo principal/tienda.',
      'Todo test de red debe incluir simulación de condiciones hostiles: 180ms RTT, 4% packet loss y micro-cortes de 3 segundos.',
    ],
    implementationStandards: [
      'Unity Memory Profiler Snapshots comparados automáticamente entre versión base y candidata (`Diff Threshold <= +3%`).',
      'Registro reproducible obligatorio en cada bug técnico: Build SHA, dispositivo, semilla mundo, coordenadas XYZ y últimos 20 eventos de `EventBus`.',
    ],
    bestPractices: [
      'Incluir el "Modo Test de Estrés en Caliente" en PTR invitando a jugadores de fidelización (`TB-38`) a saturar servidores de puerto y mercado.',
    ],
    commonMistakes: [
      'Probar únicamente en PCs de desarrollo de 64 GB RAM con fibra óptica simétrica, ocultando stutters severos en tablets o redes 4G.',
    ],
    advantages: [
      'Lanzamientos y parches limpios con tasa de crashes < 0.2% por sesión y altas valoraciones técnicas en tiendas.',
    ],
    limitations: [
      'La fragmentación extrema de drivers GPU Android exige actualizar periódicamente el catálogo de dispositivos físicos del laboratorio.',
    ],
    impactOnOtherAreas:
      'Optimización de plataformas, Networking, Live Ops y Satisfacción del jugador.',
    maintenanceCriteria:
      'Actualización anual del parque de dispositivos mínimo/recomendado acorde a métricas de telemetría real.',
    practicalExample:
      'QA Técnico detecta mediante Memory Profiler que entrar y salir 20 veces de embarcaciones deja retenidos `RenderTexture` de reflejos en iPad; se añade liberación explícita en `VehicleManager.shutdown/unmount` antes del RC.',
    technicalRisks:
      'Rechazo en certificación de Apple/Google por fallos en flujo de compra restaurada o gestión de permisos de micrófono para chat espacial.',
    mitigationStrategies:
      'Suite dedicada de verificación de permisos OS y sandbox IAP ejecutada obligatoriamente en cada candidata a tienda.',
    gdbRelations: ['GDB-07', 'GDB-33', 'GDB-42'],
    crossReferences: ['TB-28', 'TB-29', 'TB-30', 'TB-37', 'TB-42'],
  },
  {
    id: 'tb_44',
    number: 44,
    code: 'TB-44',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Gestión de errores y recuperación',
    ownerRole: 'Principal Reliability Engineer',
    objective:
      'Asegurar que ante fallos inevitables de hardware, red, disco o datos corruptos, PROJECT ESTRECHO nunca pierda progreso del jugador ni colapse en cadena, degradándose con elegancia y recuperándose automáticamente.',
    architecture:
      'Aislamiento por fronteras de fallo (Fault Isolation Boundaries): Error Boundary en UI + Watchdog de Tick en Simulación + Transacciones Atómicas en Guardado/Economía + Circuit Breakers en Red.',
    responsibilities: [
      'Prevenir propagación de valores no numéricos (`NaN`, `Infinity`) en coordenadas, física, atributos vitales o UI SVG/Canvas mediante validadores `MathUtils.sanitizeFinite`.',
      'Implementar Circuit Breakers y reintentos con Exponential Backoff + Jitter frente a caídas temporales de servicios online.',
      'Mantener copias de respaldo automáticas (`slot_bak`) ante corrupción parcial de disco en `SaveManager`.',
    ],
    dependencies: ['TB-09', 'TB-10', 'TB-14', 'TB-34', 'TB-45'],
    dataFlow:
      'Excepción o anomalía detectada -> Captura en frontera de sistema -> Log estructurado + Degradación segura / Fallback -> Recuperación automática o diálogo claro de reconexión.',
    mandatoryRules: [
      'Prohibido silenciar excepciones con `catch {}` vacíos; toda captura debe registrar contexto, degradar a estado seguro y notificar al gestor de recuperación.',
      'Ningún componente de presentación (HUD/React/UI Toolkit) debe recibir `NaN` sin sanitización previa en geometría, barras o indicadores SVG.',
      'Si falla un sistema no esencial durante un evento (ej. telemetría o chat de voz), el núcleo de gameplay y guardado debe continuar intacto.',
    ],
    implementationStandards: [
      'Guardias numéricas obligatorias (`Number.isFinite` / `float.IsFinite`) en entradas de física, cámara y serialización.',
      'Idempotencia obligatoria en toda transacción de inventario, comercio y tienda mediante `transactionId` único.',
    ],
    bestPractices: [
      'Practicar "Chaos Engineering" en staging matando pods de chat o mercado a mitad de partida para verificar la reconexión limpia.',
    ],
    commonMistakes: [
      'Dejar que una excepción en un suscriptor del `EventBus` aborte la entrega del evento al resto de gestores críticos.',
    ],
    advantages: [
      'Resiliencia AAA frente a micro-cortes móviles, cierres forzados de app y corrupción de datos.',
    ],
    limitations: [
      'Requiere disciplina estricta en validación defensiva de fronteras sin ocultar bugs reales durante desarrollo (en dev fallan ruidosamente con asserts).',
    ],
    impactOnOtherAreas:
      'Retención de jugadores, integridad económica, QA y soporte técnico.',
    maintenanceCriteria:
      'Revisión semanal de los Top 10 errores no fatales capturados en producción.',
    practicalExample:
      'Si una entidad entra en colisión extrema produciendo velocidad `NaN` en un vehículo, el watchdog de `VehicleManager` anula el tick físico anómalo, restaura la última posición finita válida y emite aviso en log técnico sin romper el renderizado ni el HUD.',
    technicalRisks:
      'Enmascarar errores graves en desarrollo por exceso de recuperación silenciosa.',
    mitigationStrategies:
      'Distinción estricta: en compilaciones `Debug/QA` los invariantes rotos disparan aserciones visibles inmediatas; en `Release` ejecutan recuperación segura + reporte al backend.',
    gdbRelations: ['GDB-03', 'GDB-42'],
    crossReferences: ['TB-10', 'TB-14', 'TB-34', 'TB-45'],
  },
  {
    id: 'tb_45',
    number: 45,
    code: 'TB-45',
    partId: 'tb_part_9_pipelines_qa',
    title: 'Logging y diagnóstico',
    ownerRole: 'Observability & Tools Engineer',
    objective:
      'Dotar al equipo de ingeniería y soporte de visibilidad completa y estructurada sobre lo ocurrido antes, durante y después de un incidente técnico sin penalizar el rendimiento ni exponer información sensible o ruido visual al jugador.',
    architecture:
      'Sistema `DiagnosticLogger` por canales (`Core`, `World`, `Net`, `Save`, `AI`, `LiveOps`, `Perf`) con niveles dinámicos (`TRACE`..`FATAL`), Ring Buffer en memoria para volcados post-mortem y correlación por `SessionId` + `TraceId`.',
    responsibilities: [
      'Registrar logs estructurados JSON en servidor y buffer circular comprimido en cliente (últimos 2.000 eventos en RAM sin tocar disco en cada frame).',
      'Volcar automáticamente el Ring Buffer + últimos 50 eventos de `EventBus` únicamente cuando ocurre un crash, error crítico o reporte voluntario del jugador.',
      'Mantener la consola visual y herramientas de diagnóstico estrictamente ocultas del flujo comercial del jugador.',
    ],
    dependencies: ['TB-10', 'TB-35', 'TB-37', 'TB-44'],
    dataFlow:
      'Canal de Sistema -> Filtro de nivel compilado/remoto -> Ring Buffer zero-allocation -> (Si Error/Crash) Volcado firmado a almacenamiento local / Upload diagnóstico.',
    mandatoryRules: [
      'Cero llamadas a `Debug.Log` con concatenación de strings en `Update` o bucles calientes en builds de producción (`[Conditional("ENABLE_DIAGNOSTICS")]`).',
      'Prohibido registrar tokens OAuth, contraseñas, IPs privadas completas o PII en cualquier archivo de log.',
    ],
    implementationStandards: [
      'Formato estructurado compatible con OpenTelemetry / Grafana Loki en servicios backend.',
      'Identificador de correlación distribuido `traceId` propagado desde petición de cliente hasta microservicio de economía/mercado.',
    ],
    bestPractices: [
      'Activar niveles de log elevados de forma remota únicamente para una cuenta de soporte o servidor específico durante investigación de incidentes.',
    ],
    commonMistakes: [
      'Inundar el archivo de log con miles de mensajes repetidos por segundo hasta agotar almacenamiento flash en teléfonos móviles.',
    ],
    advantages: [
      'Diagnóstico preciso en minutos incluso de bugs complejos ocurridos en dispositivos de usuarios remotos.',
    ],
    limitations: [
      'Los logs de detalle extremo (`TRACE`) solo se habilitan en sesiones de depuración o bajo flag remoto temporal.',
    ],
    impactOnOtherAreas:
      'Backend, QA Técnico, Soporte al Jugador y Seguridad.',
    maintenanceCriteria:
      'Rotación automática de archivos locales (máx. 3 archivos / 5 MB en cliente) y retención regulada en servidor.',
    practicalExample:
      'Un jugador reporta que no recibió la recompensa de un Contrato en Tarifa; soporte consulta el `traceId` de su sesión y ve en Grafana exactamente en qué milisegundo expiró el timeout de inventario y cómo el sistema idempotente reencoló la entrega.',
    technicalRisks:
      'Degradación grave de FPS en móviles por E/S síncrona a disco al escribir logs.',
    mitigationStrategies:
      'Escritura únicamente en memoria mediante Ring Buffer preasignado y volcado asíncrono en hilo auxiliar.',
    gdbRelations: ['GDB-03', 'GDB-42'],
    crossReferences: ['TB-35', 'TB-37', 'TB-43', 'TB-44'],
  },
  {
    id: 'tb_46',
    number: 46,
    code: 'TB-46',
    partId: 'tb_part_10_evolution_glossary',
    title: 'Compatibilidad con futuras expansiones',
    ownerRole: 'CTO & Lead Software Architect',
    objective:
      'Garantizar que las cuatro grandes expansiones planificadas (`Gibraltar`, `Aeropuerto`, `Islas del Estrecho` y `La Sierra`) y nuevas mecánicas futuras (como ecosistemas aéreos, misiones dinámicas o clanes) se conecten mediante extensión pura sin refactorizar el núcleo del juego.',
    architecture:
      'Extensión por composición y registro dinámico (Open-Closed Principle): Tablas registradas en `DataManager` por ID de expansión + Nuevos chunks adjuntos en la rejilla global `WorldManager` + Nuevos `ISystem` enchufables en fase `DOMAIN` + Flags de entitlement independientes.',
    diagramAscii:
      '[Núcleo Inmutable: EventBus + ServiceRegistry + 20 ISystem]\n          ^                    ^                    ^\n          | (Extensión)        | (Addressables)     | (Migración)\n[Exp. 1: Gibraltar]  [Exp. 2: Aeropuerto]  [Exp. 3-4: Islas / Sierra]',
    responsibilities: [
      'Asegurar que el sistema de coordenadas y streaming (`WorldManager`) permita anexar nuevos cuadrantes o sub-zonas instanciadas (`Peñón subterráneo`, `Islas`) sin recalcular IDs existentes.',
      'Permitir que las expansiones añadan nuevas tablas o fusionen registros en `DataManager` usando prefijos de namespace (`exp_gibraltar:*`).',
      'Desacoplar la visibilidad de mapa, misiones y facciones por contenido poseído manteniendo acceso conjunto multijugador donde corresponda según `GDB-38` y `Live Ops v1.2.5`.',
    ],
    dependencies: ['TB-08', 'TB-12', 'TB-14', 'TB-15', 'TB-38'],
    dataFlow:
      'DLC / Expansión instalada -> Addressables monta catálogo adicional -> `DataManager` fusiona tablas validadas -> `WorldManager` registra nuevos chunks y POIs -> `QuestManager` activa arcos narrativos.',
    mandatoryRules: [
      'Ningún código del juego base (`Core`) puede contener condicionales tipo `if (expansion == Gibraltar)` quemados; debe consultar capacidades registradas por datos.',
      'La ausencia de una expansión en un jugador cooperativo nunca debe impedirle jugar en el mapa base junto a amigos que sí tengan cosméticos o contenido de expansión (compatibilidad de red unificada).',
    ],
    implementationStandards: [
      'Identificadores de catálogo con espacio de nombres (`exp1_gibraltar_*`, `exp2_airport_*`).',
      'Migradores declarativos en `SaveManager` para añadir campos opcionales de expansión con valores por defecto seguros.',
    ],
    bestPractices: [
      'Diseñar las interfaces de vehículos terrestres y embarcaciones (`IVehiclePhysics`) de modo que futuros vehículos aéreos/anfibios implementen el mismo contrato de montaje e inventario.',
    ],
    commonMistakes: [
      'Asumir arrays de tamaño fijo (ej. `Sector[6]`, `Faction[3]`) en lugar de colecciones indexadas por `string` ID.',
    ],
    advantages: [
      'Ciclo de vida comercial de 5+ años con riesgo mínimo de regresión sobre el contenido base.',
    ],
    limitations: [
      'Exige disciplina constante para no acoplar scripts nuevos a casos específicos de una zona existente.',
    ],
    impactOnOtherAreas:
      'Diseño de Niveles, Narrativa, Economía, Live Ops y Modelo de Negocio.',
    maintenanceCriteria:
      'Antes de iniciar la preproducción de cada expansión, se realiza una revisión de arquitectura para confirmar cero refactorizaciones invasivas.',
    practicalExample:
      'Para lanzar la expansión `Islas del Estrecho`, Arte crea 9 chunks insulares Addressables, Narrativa registra nuevas entradas en `story_lore` y `quests`, y `VehicleManager` aprovecha la física marina ya estandarizada en `TB-24` sin tocar el motor base.',
    technicalRisks:
      'Incompatibilidad entre jugadores con distintas versiones de datos o expansiones compartiendo servidor.',
    mitigationStrategies:
      'Todos los clientes descargan las definiciones compartidas mínimas (metadatos y apariencias visuales) vía Addressables; el servidor autoritativo controla el acceso a las zonas/misiones de expansión.',
    gdbRelations: ['GDB-01', 'GDB-18', 'GDB-38'],
    crossReferences: ['TB-08', 'TB-12', 'TB-14', 'TB-15', 'TB-38'],
  },
  {
    id: 'tb_47',
    number: 47,
    code: 'TB-47',
    partId: 'tb_part_10_evolution_glossary',
    title: 'Gestión de versiones',
    ownerRole: 'Release Manager & Backend Lead',
    objective:
      'Estandarizar el versionado de código, protocolos de red, esquemas de guardado, catálogos Addressables y documentación viva para permitir actualizaciones fluidas y diagnósticos inequívocos.',
    architecture:
      'Versionado Semántico Dual: `GameVersion (MAJOR.MINOR.PATCH+Build)` para cliente/comunicación pública + `ProtocolVersion` / `SaveSchemaVersion` / `DataTableSchemaVersion` independientes para compatibilidad técnica.',
    responsibilities: [
      'Controlar compatibilidad cliente-servidor durante parches: impedir que clientes desactualizados entren en partidas incompatibles mostrando mensaje limpio de actualización.',
      'Mantener trazabilidad exacta entre versión de juego, versión de GDB/TB, versión de tablas `DataManager` y hash de bundles Addressables.',
      'Gestionar políticas de deprecación escalonada de versiones antiguas en tiendas móviles (Forced Update vs Soft Prompt).',
    ],
    dependencies: ['TB-14', 'TB-15', 'TB-32', 'TB-40', 'TB-41'],
    dataFlow:
      'Handshake cliente (`gameVer`, `protocolVer`, `dataHash`) -> Gateway Online valida matriz de compatibilidad -> Acepta sesión / Actualiza catálogo delta / Solicita actualización de binario.',
    mandatoryRules: [
      'Todo cambio que rompa el formato binario/JSON de red debe incrementar `ProtocolVersion` en la misma PR.',
      'Hotfixes de emergencia (`PATCH`) no pueden alterar esquemas de guardado (`SaveSchemaVersion`) salvo emergencia crítica con migrador probado.',
    ],
    implementationStandards: [
      'Política estricta `SemVer` interno + código numérico incremental (`versionCode` / `CFBundleVersion`) exigido por Google Play y App Store.',
    ],
    bestPractices: [
      'Mantener ventana de soporte de 24 horas para clientes `MINOR` compatibles tras un parche sin downtime cuando solo cambian assets o reglas de servidor.',
    ],
    commonMistakes: [
      'Usar una sola cadena de versión de texto para todo, forzando descargas de binario completo por un simple ajuste de configuración Live Ops.',
    ],
    advantages: [
      'Control total sobre compatibilidad cross-play y migraciones seguras a lo largo de decenas de parches anuales.',
    ],
    limitations: [
      'Requiere mantener actualizada la tabla de compatibilidad en el servidor de configuración inicial (`Bootstrap Config`).',
    ],
    impactOnOtherAreas:
      'DevOps, Backend, QA, Soporte y Live Operations.',
    maintenanceCriteria:
      'Auditoría previa a cada lanzamiento de versión `MINOR` (mensual) y `MAJOR` (expansión anual).',
    practicalExample:
      'Durante un parche de balanceo en v1.3.2, el protocolo de red (`ProtocolVersion=14`) no cambia; los jugadores en móvil solo descargan 4 MB de catálogo delta sin pasar por revisión de tienda.',
    technicalRisks:
      'Desincronización entre tienda Apple y Google Play durante el despliegue simultáneo de una actualización obligatoria.',
    mitigationStrategies:
      'Liberar binarios con 48h de antelación en modo manual en ambas tiendas antes de activar el switch de versión mínima requerida en el Gateway.',
    gdbRelations: ['GDB-03', 'GDB-38'],
    crossReferences: ['TB-14', 'TB-15', 'TB-32', 'TB-40', 'TB-41'],
  },
  {
    id: 'tb_48',
    number: 48,
    code: 'TB-48',
    partId: 'tb_part_10_evolution_glossary',
    title: 'Riesgos técnicos',
    ownerRole: 'CTO & Technical Director',
    objective:
      'Identificar proactivamente los riesgos de ingeniería de mayor impacto sobre el cronograma, el presupuesto de rendimiento multiplataforma, la seguridad y la operabilidad a largo plazo, asignando responsables y disparadores de mitigación.',
    architecture:
      'Registro Vivo de Riesgos Técnicos (`Risk Register`) revisado quincenalmente con matriz Probabilidad x Impacto y pruebas de concepto (Spikes) tempranas para validar incógnitas antes de producción masiva.',
    responsibilities: [
      'Monitorizar los 6 riesgos críticos de PROJECT ESTRECHO: 1) Presión térmica/RAM en móviles de gama media; 2) Desincronización física marítima/vehicular en cross-play; 3) Escalado de costes cloud en lanzamientos y eventos; 4) Trampas/bots sobre economía P2P y Mercado Global; 5) Deuda técnica en migraciones de Unity LTS; 6) Corrupción de guardados o duplicación de ítems.',
      'Definir métricas umbral de alerta temprana (KRI) para activar planes de contingencia antes de que afecten al jugador.',
    ],
    dependencies: ['TB-01', 'TB-12', 'TB-30', 'TB-32', 'TB-35', 'TB-36'],
    dataFlow:
      'Telemetría / Benchmarks CI / Auditoría Seguridad -> Evaluación en Comité Técnico quincenal -> Actualización de matriz -> Asignación de tareas preventivas o Kill Switches.',
    mandatoryRules: [
      'Ningún sistema nuevo de alto riesgo pasa a producción sin un Spike técnico validado en los tres factores de forma (PC, Tablet, Móvil).',
      'Todo riesgo clasificado como Crítico debe contar con un Plan B técnico documentado y ejecutable en menos de 1 sprint.',
    ],
    implementationStandards: [
      'Matriz estándar `Probabilidad (1-5) x Impacto (1-5)` con propietario nominal y fecha de revisión.',
    ],
    bestPractices: [
      'Atacar el riesgo más difícil primero (Vertical Slice multiplataforma con red + streaming + temporal marino) en lugar de posponerlo a fase Beta.',
    ],
    commonMistakes: [
      'Asumir que "luego lo optimizamos en el último mes" para un mundo abierto multiplataforma con física marina y vehículos.',
    ],
    advantages: [
      'Previene retrasos catastróficos de lanzamiento y sorpresas presupuestarias en infraestructura.',
    ],
    limitations: [
      'Exige honestidad técnica radical y tiempo reservado (~15% de capacidad de sprint) para mitigación preventiva.',
    ],
    impactOnOtherAreas:
      'Producción, Dirección Financiera, Diseño, Seguridad y Operaciones en Vivo.',
    maintenanceCriteria:
      'Revisión obligatoria al cierre de cada hito de producción y antes de cada actualización de Unity.',
    practicalExample:
      'Ante el riesgo de saturación de memoria en Android 4 GB RAM durante el Carnaval de Nueva Ceuta (alta densidad de NPCs y luces), se implementa con 6 meses de margen el presupuesto dinámico de cosméticos LOD y pooling estricto de avatares.',
    technicalRisks:
      'Ceguera organizativa frente a degradaciones acumulativas pequeñas en cada sprint.',
    mitigationStrategies:
      'Budgets automáticos bloqueantes en CI (`Memory Budget Gate` y `FrameTime Gate`).',
    gdbRelations: ['GDB-42', 'GDB-43'],
    crossReferences: ['TB-13', 'TB-30', 'TB-32', 'TB-36', 'TB-43'],
  },
  {
    id: 'tb_49',
    number: 49,
    code: 'TB-49',
    partId: 'tb_part_10_evolution_glossary',
    title: 'Plan de evolución tecnológica',
    ownerRole: 'CTO & Chief Architect',
    objective:
      'Trazar la hoja de ruta tecnológica a 5 años para alinear las mejoras internas del motor, red, renderizado y automatización con las expansiones y el crecimiento de la comunidad de PROJECT ESTRECHO.',
    architecture:
      'Evolución por olas anuales sincronizadas con el Roadmap Live Ops v1.2.5 (Año 1 Estabilización -> Año 2 Escalado -> Año 3 Profundización Física/IA -> Año 4 Herramientas UGC/Clanes -> Año 5 Next-Gen & Preservación).',
    responsibilities: [
      'Año 1 (Estrecho Base + Gibraltar): Estabilización multiplataforma, HDR/DLSS/FSR3 en PC, optimización de batería móvil y arquitectura PTR.',
      'Año 2 (Aeropuerto): Mejora de streaming vertical/subterráneo, audio oclusivo avanzado y escalado de regiones del Mercado Global.',
      'Año 3 (Islas del Estrecho): Simulación oceánica y de corrientes mejorada (Compute Shaders / FFT opcional en PC-Tablet), convoyes marítimos sincronizados y Director de IA distribuido.',
      'Año 4 (La Sierra): Clima orográfico (nieve/ventisca y tracción dinámica), infraestructuras de clan persistentes y herramientas avanzadas de eventos comunitarios.',
      'Año 5+ (Consolidación & Nueva Generación): Evaluación controlada de siguiente Unity LTS, trazado de rayos opcional en gama alta y modo de preservación offline/privado a largo plazo.',
    ],
    dependencies: ['PE-GDB-1.0', 'Plan Maestro v1.2.5 (Roadmap 5 Años)', 'TB-46', 'TB-48'],
    dataFlow:
      'Métricas Año N + Feedback de jugadores + Avances de hardware -> RFC de Arquitectura -> Validación en rama experimental -> Integración en ciclo anual de expansión.',
    mandatoryRules: [
      'Ninguna mejora visual o física de Año 2–5 puede aumentar los requisitos mínimos que dejen fuera a dispositivos soportados en el año vigente sin aviso con 12 meses de antelación.',
      'Las actualizaciones de versión mayor de Unity se realizan únicamente entre grandes expansiones tras pasar batería completa de QA Técnico.',
    ],
    implementationStandards: [
      'Cada mejora mayor del plan requiere un documento RFC/ADR aprobado antes de iniciar implementación.',
    ],
    bestPractices: [
      'Mantener aislamiento por interfaces (`IRenderFeature`, `IAIPlanner`, `IWaterSimulation`) para poder reemplazar subsistemas internos en Año 3 sin tocar scripts de gameplay.',
    ],
    commonMistakes: [
      'Actualizar la versión del motor Unity a mitad de una temporada en vivo introduciendo regresiones imprevistas en shaders móviles.',
    ],
    advantages: [
      'El juego envejece con excelencia técnica, manteniéndose competitivo y moderno 5+ años después del estreno.',
    ],
    limitations: [
      'Depende de la evolución del soporte de drivers móviles y ciclos LTS oficiales de Unity Technologies.',
    ],
    impactOnOtherAreas:
      'Arte (nuevas capacidades visuales), Diseño (nuevas mecánicas), Marketing y Retención a largo plazo.',
    maintenanceCriteria:
      'Actualización anual del plan tras el aniversario del juego alineada con los presupuestos de estudio.',
    practicalExample:
      'Gracias al contrato desacoplado de `WorldManager` y `VehicleManager`, en el Año 3 se sustituye la onda sinusoidal simple del Estrecho por simulación Gerstner/FFT sincronizada determinísticamente en servidor sin modificar las misiones navales de Año 1.',
    technicalRisks:
      'Fragmentación excesiva si se acumulan demasiadas rutas paralelas entre hardware antiguo y nuevo.',
    mitigationStrategies:
      'Deprecación ordenada mediante escalado estándar de 3 Quality Tiers y limpieza anual de código legado tras retirar soporte de SO obsoletos.',
    gdbRelations: ['GDB-01', 'GDB-03', 'GDB-38'],
    crossReferences: ['TB-01', 'TB-24', 'TB-27', 'TB-46', 'TB-48'],
  },
  {
    id: 'tb_50',
    number: 50,
    code: 'TB-50',
    partId: 'tb_part_10_evolution_glossary',
    title: 'Apéndices, glosario técnico y referencias cruzadas',
    ownerRole: 'Lead Software Architect & Documentation Lead',
    objective:
      'Consolidar las tablas maestras de referencia rápida (Matriz de Dependencias entre los 20 `ISystem`, Registro de Decisiones de Arquitectura ADR, Glosario Técnico Unificado y Trazabilidad Bidireccional con la Game Design Bible 1.0) para consulta diaria de todo el departamento de ingeniería.',
    architecture:
      'Índice maestro sincronizado directamente con el código fuente: cada capítulo TB enlaza bidireccionalmente con sus equivalentes `GDB-XX`, los 20 gestores reales en ejecución y las entradas inmutables de `DataManager`.',
    responsibilities: [
      'Mantener actualizada la Matriz de Dependencias de los 20 gestores del núcleo (Fase 0 a Fase 3, eventos publicados/suscritos y presupuesto de hilo/memoria).',
      'Preservar el historial completo de ADRs (`ADR-001` en adelante) explicando por qué se eligió cada solución técnica y qué alternativas se descartaron.',
      'Asegurar terminología unificada entre programación, QA, backend, arte técnico y diseño.',
    ],
    dependencies: ['Todos los capítulos TB-01 a TB-49', 'PE-GDB-1.0 (Capítulo 44)'],
    dataFlow:
      'Cambios aprobados en arquitectura / PRs de contrato -> Actualización automática de tabla `technical_bible` en `DataManager` y documento `/TECHNICAL_BIBLE.md` -> Visor interactivo del estudio.',
    mandatoryRules: [
      'La documentación técnica vive junto al código y forma parte de la definición de "Done" de cualquier sistema nuevo.',
      'Ante discrepancia entre una interpretación oral y `PE-TB-1.0`, prevalece la normativa de este documento hasta ser enmendada formalmente.',
    ],
    implementationStandards: [
      'Exportación única desde fuentes TypeScript/JSON tipadas hacia Markdown y UI del estudio garantizando cero desincronización.',
    ],
    bestPractices: [
      'Usar este capítulo como guía de incorporación (onboarding) durante la primera semana de cada ingeniero que se une al proyecto.',
    ],
    commonMistakes: [
      'Mantener wikis externas desconectadas del repositorio que quedan obsoletas a los tres meses.',
    ],
    advantages: [
      'Fuente única de verdad de ingeniería consultable tanto en repositorio Git como dentro de la propia aplicación.',
    ],
    limitations: [
      'Exige rigor en revisiones de código para exigir actualización documental cuando cambian contratos públicos.',
    ],
    impactOnOtherAreas:
      'Onboarding, auditorías técnicas externas, coordinación entre equipos multidisciplinares y gobernanza del estudio.',
    maintenanceCriteria:
      'Verificación de integridad en cada release tag y auditoría trimestral de ADRs.',
    practicalExample:
      'Un ingeniero de red recién incorporado consulta en la pestaña "Matriz de Dependencias" qué eventos publica `CombatManager` y cuáles consume `AIManager` antes de escribir el componente de replicación de oleadas.',
    technicalRisks:
      'Desactualización gradual de la documentación frente a la evolución rápida en Live Ops.',
    mitigationStrategies:
      'Misma fuente de datos registrada en `DataManager` (`technical_bible`) y validada en compilación junto al código del motor.',
    gdbRelations: ['GDB-01', 'GDB-44'],
    crossReferences: ['TB-01', 'TB-08', 'TB-10', 'TB-46', 'TB-47'],
  },
];

export const ARCHITECTURE_DECISION_RECORDS: readonly ArchitectureDecisionRecord[] = [
  {
    id: 'ADR-001',
    title: 'Motor Unity 6 LTS con Universal Render Pipeline (URP) Forward+',
    status: 'OBLIGATORIA',
    context:
      'PROJECT ESTRECHO debe correr con paridad visual y de sistemas en PC (Windows/Linux), Tablets y Teléfonos Móviles desde el mismo código base.',
    decision:
      'Adoptar Unity 6 LTS sobre URP en modo Forward+ como único pipeline gráfico soportado, descartando HDRP (inviable en móviles/tablets) y Built-in RP (legado).',
    consequences:
      'Permite escalar limpiamente de móviles 30fps a PC 144Hz ajustando Quality Tiers y densidad sin mantener dos juegos ni duplicar shaders.',
    relatedChapters: [1, 5, 27, 28, 29, 30],
  },
  {
    id: 'ADR-002',
    title: 'Núcleo desacoplado en 4 Fases (ISystem) + ServiceRegistry + EventBus tipado',
    status: 'OBLIGATORIA',
    context:
      'Los juegos de mundo abierto suelen colapsar tras 12–24 meses por dependencias circulares y MonoBehaviours monolíticos imposibles de testear.',
    decision:
      'Separar la lógica en gestores puros `ISystem` inicializados por fases deterministas (`FOUNDATION -> PLATFORM -> SIMULATION -> DOMAIN`), comunicados por `EventBus` (`emit`/`queue`) y localizados mediante `ServiceRegistry`.',
    consequences:
      'Cero ciclos entre módulos, tests unitarios headless instantáneos y fácil adición de nuevos sistemas (como `LiveOpsManager` en v1.2.5) sin romper los previos.',
    relatedChapters: [4, 8, 9, 10, 42, 46],
  },
  {
    id: 'ADR-003',
    title: 'Inmutabilidad de datos maestros e invariante Anti-Pay-to-Win en DataManager',
    status: 'OBLIGATORIA',
    context:
      'La Game Design Bible y el Plan Maestro v1.2.5 prohíben estrictamente cualquier ventaja estadística comprable en tienda, packs o Pase del Estrecho.',
    decision:
      'Centralizar definiciones estáticas en tablas inmutables (`Object.freeze` / ReadOnly ScriptableObjects) validadas en carga y CI para impedir modificadores de daño, salud o velocidad en ítems premium.',
    consequences:
      'Garantía técnica verificable de juego justo; ninguna actualización Live Ops puede introducir Pay-to-Win accidental o silenciosamente.',
    relatedChapters: [15, 20, 38, 39, 42],
  },
  {
    id: 'ADR-004',
    title: 'Arquitectura multijugador Server-Authoritative con AOI y Lag Compensation',
    status: 'ACEPTADA',
    context:
      'Al soportar PvP, comercio P2P, Mercado Global y cross-play PC/Móvil, la autoridad en cliente abriría brechas irreparables de trampas y duplicación.',
    decision:
      'Toda simulación crítica (balística hit-verify, economía, botín, vehículos) es autoritativa en servidor dedicado/instancia con replicación filtrada por Área de Interés (AOI) y rebobinado de hitboxes para compensar latencia.',
    consequences:
      'Mayor complejidad inicial en predicción de cliente para vehículos/barcos, pero inmunidad estructural frente a speedhacks, godmode y dupes económicos.',
    relatedChapters: [23, 24, 32, 35, 36],
  },
  {
    id: 'ADR-005',
    title: 'Streaming de Mundo Abierto en cuadrícula Addressables de 400×400m + HLOD',
    status: 'ACEPTADA',
    context:
      'El mapa base de 3200×3200m (y futuras expansiones Gibraltar/Aeropuerto/Islas/Sierra) no cabe en la RAM de dispositivos móviles de 4 GB.',
    decision:
      'Dividir el mundo en cuadrantes de 400×400m cargados de forma asíncrona mediante Addressables en un anillo dinámico 3x3 alrededor del jugador, sustituyendo chunks lejanos por mallas HLOD ligeras.',
    consequences:
      'Mantiene el consumo de RAM por debajo de presupuestos móviles y permite añadir expansiones anexando nuevos cuadrantes sin recompilar escenas maestras.',
    relatedChapters: [11, 12, 13, 30, 46],
  },
  {
    id: 'ADR-006',
    title: 'Hot-paths libres de GC (Object Pooling + NativeArray + Burst/Jobs)',
    status: 'OBLIGATORIA',
    context:
      'Las asignaciones de memoria en bucle principal causan tirones de Garbage Collector inaceptables en combate y navegación móvil.',
    decision:
      'Prohibir asignaciones gestionadas en `Update`/`FixedUpdate` de IA, proyectiles, partículas, audio espacial y física; reutilizar pools precalentados y delegar cálculos densos a Jobs/Burst.',
    consequences:
      'Estabilidad de frametime P99 y reducción significativa del consumo energético y calentamiento en tablets y móviles.',
    relatedChapters: [13, 16, 25, 29, 30],
  },
  {
    id: 'ADR-007',
    title: 'Persistencia atómica versionada (ISaveable) con respaldo automático y sanitización',
    status: 'OBLIGATORIA',
    context:
      'Los cierres forzados móviles, actualizaciones durante 5 años y posibles valores anómalos de física pueden corromper partidas si se sobrescribe en crudo.',
    decision:
      'Todo estado persistente implementa `ISaveable` con `schemaVersion`, escritura atómica a archivo temporal + backup rotativo, checksum y sanitización numérica estricta al cargar.',
    consequences:
      'Cero pérdida silenciosa de partidas y evolución segura de esquemas entre parches sin romper guardados heredados.',
    relatedChapters: [14, 44, 47],
  },
  {
    id: 'ADR-008',
    title: 'Chat de proximidad espacial por Relay SFU independiente del servidor de simulación',
    status: 'ACEPTADA',
    context:
      'Enviar paquetes de audio Opus a través del mismo hilo/canal de simulación comprometería los ticks de combate y física bajo carga.',
    decision:
      'Desacoplar la voz en un cluster SFU dedicado que recibe coordenadas y estados de radio desde el servidor de juego para enrutar voz 3D con atenuación física y controles de privacidad.',
    consequences:
      'Aísla caídas de voz del gameplay, soporta decenas de jugadores en puertos sin saturar el tickrate del mundo y facilita moderación.',
    relatedChapters: [31, 33, 34, 35],
  },
];

export const SYSTEM_DEPENDENCY_MATRIX: readonly SystemDependencyRow[] = [
  {
    systemId: 'EventManager',
    phase: '0 · FOUNDATION',
    directDependencies: ['Ninguna (Raíz)'],
    publishedEvents: ['Canal global tipado (`emit` / `queue`)', 'Auditoría (`subscribeAudit`)'],
    subscribedEvents: ['Todos (Enrutador)'],
    memoryAndThreadBudget: 'Main Thread · < 2 MB (Ring Buffer 120 registros)',
  },
  {
    systemId: 'DataManager',
    phase: '0 · FOUNDATION',
    directDependencies: ['EventManager'],
    publishedEvents: ['Catálogo inicializado en boot'],
    subscribedEvents: ['Ninguno'],
    memoryAndThreadBudget: 'Main Thread · Read-Only Inmutable (21 Tablas)',
  },
  {
    systemId: 'SettingsManager',
    phase: '0 · FOUNDATION',
    directDependencies: ['EventManager'],
    publishedEvents: ['settings:changed'],
    subscribedEvents: ['Ninguno'],
    memoryAndThreadBudget: 'Main Thread · < 256 KB',
  },
  {
    systemId: 'GameManager',
    phase: '0 · FOUNDATION',
    directDependencies: ['EventManager', 'SettingsManager'],
    publishedEvents: ['game:state_changed', 'game:boot_completed', 'game:notification'],
    subscribedEvents: ['input:action'],
    memoryAndThreadBudget: 'Main Thread · Orquestador de ciclo de vida',
  },
  {
    systemId: 'InputManager',
    phase: '1 · PLATFORM',
    directDependencies: ['EventManager', 'SettingsManager'],
    publishedEvents: ['input:action', 'input:device_changed'],
    subscribedEvents: ['settings:changed'],
    memoryAndThreadBudget: 'Main Thread · Zero-GC Buffer de acciones',
  },
  {
    systemId: 'AudioManager',
    phase: '1 · PLATFORM',
    directDependencies: ['EventManager', 'SettingsManager'],
    publishedEvents: ['Ninguno'],
    subscribedEvents: ['settings:changed', 'combat:weapon_fired', 'weather:changed', 'game:state_changed'],
    memoryAndThreadBudget: 'Audio DSP Thread + Pool de 32 voces (Móvil) / 64 (PC)',
  },
  {
    systemId: 'SaveManager',
    phase: '1 · PLATFORM',
    directDependencies: ['EventManager'],
    publishedEvents: ['save:completed', 'save:loaded', 'save:deleted'],
    subscribedEvents: ['game:state_changed'],
    memoryAndThreadBudget: 'Worker Async I/O · Escritura atómica + backup',
  },
  {
    systemId: 'UIManager',
    phase: '1 · PLATFORM',
    directDependencies: ['EventManager', 'SettingsManager'],
    publishedEvents: ['ui:screen_changed'],
    subscribedEvents: ['game:state_changed', 'game:notification', 'settings:changed'],
    memoryAndThreadBudget: 'Main Thread · Presentación reactiva desacoplada',
  },
  {
    systemId: 'DayNightManager',
    phase: '2 · SIMULATION',
    directDependencies: ['EventManager'],
    publishedEvents: ['time:tick', 'time:phase_changed'],
    subscribedEvents: ['game:state_changed'],
    memoryAndThreadBudget: 'Main/Sim Tick · < 64 KB',
  },
  {
    systemId: 'WeatherManager',
    phase: '2 · SIMULATION',
    directDependencies: ['EventManager', 'DayNightManager'],
    publishedEvents: ['weather:changed'],
    subscribedEvents: ['time:phase_changed', 'liveops:world_event_changed'],
    memoryAndThreadBudget: 'Main/Sim Tick · Transición interpolada',
  },
  {
    systemId: 'WorldManager',
    phase: '2 · SIMULATION',
    directDependencies: ['EventManager', 'DataManager', 'WeatherManager'],
    publishedEvents: ['world:sector_discovered', 'world:poi_entered'],
    subscribedEvents: ['player:moved'],
    memoryAndThreadBudget: 'Background Streaming + Jobs · 400x400m chunks',
  },
  {
    systemId: 'InventoryManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager'],
    publishedEvents: ['inventory:changed', 'inventory:item_added', 'inventory:item_removed'],
    subscribedEvents: ['quest:reward_granted', 'trade:completed'],
    memoryAndThreadBudget: 'Main/Server Authority · Slots + Peso acotado',
  },
  {
    systemId: 'PlayerManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'WeatherManager', 'DayNightManager'],
    publishedEvents: ['player:moved', 'player:vitals_changed', 'player:died', 'player:xp_gained'],
    subscribedEvents: ['combat:player_hit', 'weather:changed', 'time:tick'],
    memoryAndThreadBudget: 'FixedTick Sim · Sanitización finita obligatoria',
  },
  {
    systemId: 'FactionEconomyManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'PlayerManager'],
    publishedEvents: ['faction:reputation_changed', 'trade:completed', 'craft:completed'],
    subscribedEvents: ['quest:completed', 'ai:entity_killed'],
    memoryAndThreadBudget: 'Server Authority · Transacciones idempotentes',
  },
  {
    systemId: 'CombatManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'PlayerManager', 'WorldManager'],
    publishedEvents: ['combat:weapon_fired', 'combat:noise_emitted', 'combat:player_hit'],
    subscribedEvents: ['input:action', 'ai:attack_triggered'],
    memoryAndThreadBudget: 'FixedTick + Pool Proyectiles · Lag Compensation',
  },
  {
    systemId: 'VehicleManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'WorldManager', 'PlayerManager', 'InventoryManager'],
    publishedEvents: ['vehicle:mounted', 'vehicle:unmounted', 'vehicle:fuel_changed'],
    subscribedEvents: ['input:action', 'weather:changed'],
    memoryAndThreadBudget: 'Physics FixedUpdate · Terrestre + Naval',
  },
  {
    systemId: 'BuildingManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'WorldManager', 'PlayerManager'],
    publishedEvents: ['building:placed', 'building:damaged', 'building:destroyed'],
    subscribedEvents: ['input:action', 'combat:weapon_fired'],
    memoryAndThreadBudget: 'Spatial Grid Hash + Tick Torretas',
  },
  {
    systemId: 'QuestManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'PlayerManager', 'FactionEconomyManager'],
    publishedEvents: ['quest:started', 'quest:updated', 'quest:completed', 'lore:unlocked'],
    subscribedEvents: ['world:poi_entered', 'ai:entity_killed', 'craft:completed', 'building:placed', 'trade:completed'],
    memoryAndThreadBudget: 'Event-driven · Sin polling en Update',
  },
  {
    systemId: 'AIManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'WorldManager', 'PlayerManager', 'DayNightManager', 'WeatherManager'],
    publishedEvents: ['ai:entity_killed', 'ai:alert_changed', 'ai:attack_triggered'],
    subscribedEvents: ['combat:noise_emitted', 'combat:weapon_fired', 'time:phase_changed', 'weather:changed'],
    memoryAndThreadBudget: 'LOD Tiers (Burst/Jobs) · Pool de agentes',
  },
  {
    systemId: 'LiveOpsManager',
    phase: '3 · DOMAIN',
    directDependencies: ['EventManager', 'DataManager', 'InventoryManager', 'PlayerManager', 'WeatherManager'],
    publishedEvents: ['liveops:world_event_changed', 'liveops:pass_tier_unlocked', 'liveops:state_updated'],
    subscribedEvents: ['player:xp_gained', 'quest:completed', 'weather:changed'],
    memoryAndThreadBudget: 'Async CDN Sync + Validación Anti-P2W',
  },
];

export const TECH_GLOSSARY: readonly TechGlossaryTerm[] = [
  {
    id: 'tg_01',
    term: 'Assembly Definition (.asmdef)',
    domain: 'Arquitectura Unity',
    definition:
      'Archivo de metadatos de Unity que compila una carpeta de scripts como ensamblado .NET aislado, permitiendo imponer fronteras estrictas de dependencia y tiempos de compilación incrementales.',
    relatedChapters: [5, 6, 8],
  },
  {
    id: 'tg_02',
    term: 'ServiceRegistry',
    domain: 'Núcleo / DI',
    definition:
      'Contenedor explícito de servicios que registra los 20 gestores `ISystem` por contrato e impide acoplamientos ocultos con singletons globales.',
    relatedChapters: [8, 9],
  },
  {
    id: 'tg_03',
    term: 'EventBus (emit / queue)',
    domain: 'Comunicación',
    definition:
      'Bus tipado de publicación/suscripción. `emit` despacha síncronamente para respuestas inmediatas; `queue` difiere la entrega al cierre del fotograma para evitar reentrancias recursivas.',
    relatedChapters: [10, 18, 44],
  },
  {
    id: 'tg_04',
    term: 'Addressables + HLOD',
    domain: 'Streaming de Mundo',
    definition:
      'Sistema de gestión asíncrona de activos por dirección lógica y mallas jerárquicas de nivel de detalle (HLOD) para renderizar horizontes del Estrecho manteniendo baja memoria en móviles.',
    relatedChapters: [12, 13, 27, 30],
  },
  {
    id: 'tg_05',
    term: 'Floating Origin (Origen Flotante)',
    domain: 'Física / Mundo Abierto',
    definition:
      'Desplazamiento periódico del marco de referencia de coordenadas locales respecto al mundo para evitar errores de precisión de coma flotante (jitter) lejos del origen.',
    relatedChapters: [12, 25],
  },
  {
    id: 'tg_06',
    term: 'ISaveable & Atomic Save',
    domain: 'Persistencia',
    definition:
      'Contrato modular mediante el cual cada sistema serializa su estado con versión de esquema (`schemaVersion`) y se escribe en archivo temporal validado antes de reemplazar el guardado activo.',
    relatedChapters: [14, 44, 47],
  },
  {
    id: 'tg_07',
    term: 'Zero-GC Hot Path',
    domain: 'Rendimiento / Memoria',
    definition:
      'Rutas críticas ejecutadas cada fotograma o tick fijo libres de asignaciones en heap gestionado mediante Object Pooling, estructuras valor y `NativeArray`.',
    relatedChapters: [13, 25, 29, 30],
  },
  {
    id: 'tg_08',
    term: 'URP Forward+ & SRP Batcher',
    domain: 'Renderizado',
    definition:
      'Pipeline gráfico de Unity 6 LTS seleccionado para PROJECT ESTRECHO que permite decenas de luces dinámicas locales (faros, fogatas, bengalas) reduciendo drásticamente llamadas de CPU por material.',
    relatedChapters: [27, 28, 29, 30],
  },
  {
    id: 'tg_09',
    term: 'Authoritative Server & AOI',
    domain: 'Red / Multijugador',
    definition:
      'Modelo donde el servidor posee la verdad única sobre impactos, posición válida y economía, enviando a cada cliente únicamente entidades dentro de su Área de Interés (AOI).',
    relatedChapters: [32, 35, 36],
  },
  {
    id: 'tg_10',
    term: 'Lag Compensation (Rewind)',
    domain: 'Red / Combate',
    definition:
      'Técnica del servidor para reconstruir temporalmente la posición de hitboxes según el RTT del tirador al validar disparos balísticos, garantizando registro justo sin dar autoridad al cliente.',
    relatedChapters: [25, 32],
  },
  {
    id: 'tg_11',
    term: 'SFU (Selective Forwarding Unit)',
    domain: 'Chat de Proximidad',
    definition:
      'Servidor multimedia especializado que reenvía flujos de audio Opus únicamente a los jugadores dentro del radio audible o canal de radio correspondiente.',
    relatedChapters: [33, 34],
  },
  {
    id: 'tg_12',
    term: 'Circuit Breaker & Idempotency Key',
    domain: 'Backend / Fiabilidad',
    definition:
      'Patrones de tolerancia a fallos que evitan reintentos en cascada cuando cae un servicio y garantizan que una compra o intercambio comercial nunca se ejecute dos veces ante reenvíos de red.',
    relatedChapters: [20, 21, 34, 44],
  },
  {
    id: 'tg_13',
    term: 'Anti-P2W Schema Gate',
    domain: 'Live Ops / Seguridad',
    definition:
      'Validación automática en herramientas Editor, CI y `LiveOpsManager` que bloquea cualquier ítem premium o de pase que modifique daño, armadura, velocidad o supervivencia competitiva.',
    relatedChapters: [15, 38, 39, 41],
  },
  {
    id: 'tg_14',
    term: 'Thermal Throttling Mitigation',
    domain: 'Móviles / Tablets',
    definition:
      'Ajuste dinámico de escala de resolución (Dynamic Resolution), tasas de actualización de sombras y framerate objetivo para sostener sesiones largas sin sobrecalentar el SoC móvil.',
    relatedChapters: [29, 30, 43],
  },
];
