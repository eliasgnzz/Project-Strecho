import { ProductionBibleChapter } from './types';

export const PR_CHAPTERS_PART_3: readonly ProductionBibleChapter[] = [
  {
    id: 'pr_35',
    number: 35,
    code: 'PR-35',
    partId: 'pr_part_4_liveops_resources',
    title: 'Planificación de recursos',
    ownerRole: 'Development Director & Senior Producer',
    objectives: [
      'Equilibrar carga real de trabajo frente a capacidad humana disponible en cada disciplina sin sobrecargas crónicas.',
    ],
    responsibilities: [
      'Development Director proyecta capacidad a 6 meses ("Capacity Planning") detectando con antelación picos en Arte, Localización, Audio o QA.',
    ],
    processes: [
      'Cálculo realista de capacidad considerando un máximo productivo del 75% de la semana (reservando 25% para revisiones, reuniones, formación y festivos/bajas).',
    ],
    mandatoryStandards: [
      'Prohibido planificar al 100% de la jornada o asumir horas extras como método de cumplimiento de hito.',
      'Reasignación temprana de personal entre Pista A y Pista B o apoyo externo planificado al detectar cuellos >110%.',
    ],
    workflows: [
      'Demanda de Roadmap -> Mapa de Capacidad por Disciplina -> Detección de Picos -> Nivelación de Alcance / Apoyo Externo.',
    ],
    dependencies: ['PR-20', 'PR-23', 'PR-37'],
    risks: 'Colapsar a QA, Localización o Audio en las últimas cuatro semanas previas a Beta porque todo llega a la vez.',
    mitigationStrategies: 'Entregas en oleadas escalonadas ("Wave Drops") desde Alpha: misiones y activos llegan cada 2 semanas en lotes equilibrados.',
    approvalCriteria: [
      'Mapa de capacidad equilibrado sin ningún departamento por encima del 90% de carga nominal sostenida.',
    ],
    practicalExamples: [
      'Las 50 misiones principales se graban y localizan en cuatro oleadas de 12–13 misiones entre Alpha y Beta, evitando saturar estudios de voz y QA al cierre.',
    ],
    bibleRelations: ['PE-NB-1.0 (NB-40)', 'PE-AU-1.0 (AU-45)'],
    crossReferences: ['PR-20', 'PR-36', 'PR-37'],
  },
  {
    id: 'pr_36',
    number: 36,
    code: 'PR-36',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de presupuesto (sin cifras económicas concretas)',
    ownerRole: 'Executive Producer & Studio Director',
    objectives: [
      'Gobernar la eficiencia financiera y operativa mediante presupuestos relativos de esfuerzo, prioridad estratégica y retorno de calidad sin exponer cifras confidenciales.',
    ],
    responsibilities: [
      'Executive Producer asigna sobres relativos de capacidad ("Investment Buckets") por pilar: Núcleo Jugable, Mundo y Regiones, Infraestructura Online/Móvil, Arte/Audio y Reserva de Contingencia.',
    ],
    processes: [
      'Revisión mensual de "Burn Rate de Esfuerzo vs Valor Entregado": medir si el esfuerzo invertido mejora realmente lo que el jugador siente en pantalla.',
    ],
    mandatoryStandards: [
      'Regla 70/20/10 de inversión creativa: 70% en pilares centrales probados, 20% en diferenciación única del Estrecho (embarcaciones, radio `144.8`, clima vivo) y 10% en innovación/herramientas.',
      'Reserva obligatoria de contingencia jamás asignada al alcance base hasta superar Beta.',
    ],
    workflows: [
      'Asignación por Sobres Relativos -> Seguimiento Mensual por Hito -> Rebalanceo Ejecutivo ante Desviaciones.',
    ],
    dependencies: ['PR-15', 'PR-20', 'PR-35', 'PR-37'],
    risks: 'Gastar recursos desproporcionados en sistemas secundarios decorativos dejando infrafinanciada la optimización móvil o QA.',
    mitigationStrategies: 'Vinculación directa de toda partida de outsourcing o herramienta nueva a un retorno medible de calidad o ahorro de tiempo.',
    approvalCriteria: [
      'Equilibrio verificado entre esfuerzo consumido y avance real de hitos dentro de la reserva de contingencia.',
    ],
    practicalExamples: [
      'En lugar de producir cinemáticas pre-renderizadas costosas para misiones secundarias, se invierte ese esfuerzo relativo en enriquecer la IA naval, la iluminación de Nueva Ceuta y los diálogos dinámicos.',
    ],
    bibleRelations: ['PE-MI-1.0 (Regla 5)', 'Live Ops v1.2.5'],
    crossReferences: ['PR-03', 'PR-15', 'PR-35', 'PR-37'],
  },
  {
    id: 'pr_37',
    number: 37,
    code: 'PR-37',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de proveedores externos',
    ownerRole: 'Senior Producer & Discipline Directors',
    objectives: [
      'Integrar estudios de co-desarrollo, arte 3D, localización, estudios de doblaje y QA externo sin degradar la coherencia ni perder control del canon.',
    ],
    responsibilities: [
      'Senior Producer gestiona contratos, hitos y propiedad intelectual; Directores de Disciplina validan calidad estética/técnica al 100%.',
    ],
    processes: [
      'Todo proveedor supera una "Prueba Piloto Pagada" (1 activo completo de muestra) antes de recibir lotes de producción.',
    ],
    mandatoryStandards: [
      'Prohibido externalizar arquitectura núcleo del motor, diseño principal o decisiones de marca sonora.',
      'Todo briefing externo incluye obligatoriamente las secciones relevantes de `AB`, `AU`, `SIM` y convenciones de nomenclatura.',
    ],
    workflows: [
      'Paquete Briefing (`OUT_`) -> Piloto de Calibración -> Producción por Lotes -> Inspección In-Engine -> Aceptación y Pago por Hito.',
    ],
    dependencies: ['PE-AB-1.0 (AB-49, AB-50)', 'PE-AU-1.0 (AU-45, AU-50)', 'PE-SIM-1.0 (SIM-46)'],
    risks: 'Recibir decenas de modelos o locuciones que violan las paletas PBR, límites de polígonos o tono emocional del estudio.',
    mitigationStrategies: 'Validadores automáticos entregados al propio proveedor para filtrar errores técnicos antes incluso de enviar los ficheros.',
    approvalCriteria: [
      'Tasa de aceptación en primera/segunda revisión >= 90% tras superar el piloto inicial.',
    ],
    practicalExamples: [
      'Un estudio externo de vehículos recibe las reglas de desgaste PBR de `AB-28`, límites de malla de `TB-30`, guía de paridad acústica de `SIM-30` y el script validador oficial.',
    ],
    bibleRelations: ['PE-AB-1.0 (AB-49)', 'PE-AU-1.0 (AU-45)', 'PE-SIM-1.0 (SIM-46)'],
    crossReferences: ['PR-10', 'PR-35', 'PR-39', 'PR-46'],
  },
  {
    id: 'pr_38',
    number: 38,
    code: 'PR-38',
    partId: 'pr_part_5_pipeline_tools_cicd',
    title: 'Pipeline entre departamentos',
    ownerRole: 'Development Director & Technical Producer',
    objectives: [
      'Estandarizar los traspasos de trabajo ("Handoffs") entre Diseño, Arte, Narrativa, Audio, Programación y QA eliminando fricciones.',
    ],
    responsibilities: [
      'Technical Producer diseña y mantiene el flujo continuo de producción; cada Lead garantiza entregas conformes en cada frontera.',
    ],
    processes: [
      'Cadena secuencial desacoplada por contratos: (1) Diseño Whitebox + Contrato Datos -> (2) Validación Métrica/NavMesh -> (3) Pase Paralelo Arte + Narrativa + Audio -> (4) Integración Código/Eventos -> (5) QA en Build Real.',
    ],
    mandatoryStandards: [
      'Prohibido pasar un activo o nivel al siguiente departamento si aún incumple sus validaciones automáticas previas.',
    ],
    workflows: [
      'Diseño -> Tech Metric Check -> Arte / Narrativa / Audio en Paralelo -> Integración -> QA Certification.',
    ],
    dependencies: ['PR-08', 'PR-19', 'PR-39', 'PR-41'],
    risks: 'Arte detallando geometría final sobre diseños de nivel cuyas coberturas aún cambian cada semana.',
    mitigationStrategies: 'Compuerta "Whitebox Sign-Off": Diseño y QA juegan y aprueban la jugabilidad pura de bloques grises antes de iniciar el arte final.',
    approvalCriteria: [
      'Cero retrabajo de arte final por cambios geométricos mayores tras Whitebox Sign-Off.',
    ],
    practicalExamples: [
      'En Puerto Bahía, las alturas de contenedores y líneas de tiro quedan selladas tras probar el whitebox contra la IA; solo entonces entra Arte a vestir texturas y luces.',
    ],
    bibleRelations: ['PE-TB-1.0', 'PE-AB-1.0 (AB-47)', 'PE-AU-1.0 (AU-45)'],
    crossReferences: ['PR-08', 'PR-10', 'PR-39', 'PR-45', 'PR-46', 'PR-47'],
    diagramAscii: `[ DISEÑO: Whitebox + Data ] ---> (GATE MÉTRICO/IA) ---> [ ARTE: PBR/LOD/Luz ] ---+\n                                                   +-> [ NARRATIVA: Guion/VO ] +--> [ INTEGRACIÓN & CI/CD ] -> [ QA ]\n                                                   +-> [ AUDIO: Foley/Mix    ] -+`,
  },
  {
    id: 'pr_39',
    number: 39,
    code: 'PR-39',
    partId: 'pr_part_5_pipeline_tools_cicd',
    title: 'Gestión de activos',
    ownerRole: 'Technical Producer & Art/Audio Leads',
    objectives: [
      'Mantener el repositorio del proyecto limpio, liviano para clonado, libre de basura huérfana y con trazabilidad total de origen.',
    ],
    responsibilities: [
      'Technical Artist y Technical Audio gestionan librerías maestras separadas ("Source Vault") de los activos optimizados exportados a Unity 6 LTS.',
    ],
    processes: [
      'Separación estricta entre archivos fuente pesados (`.psd`, `.blend`, `.zpr`, WAV 96k/24b) en almacén maestro y activos de motor (`.fbx`, `.png`/ASTC, `.wav` comprimidos, Addressables).',
    ],
    mandatoryStandards: [
      'Nomenclatura 100% conforme a `AB-50` y `AU-50`; archivos sin uso durante dos hitos se purgan automáticamente tras archivo.',
      'Uso obligatorio de Git LFS / control binario con bloqueo de escenas y prefabs para evitar conflictos binarios.',
    ],
    workflows: [
      'Source Vault -> Exportador Automatizado -> Validación de Presupuesto -> Commit en Unity Addressables.',
    ],
    dependencies: ['PE-TB-1.0 (TB-02, TB-31)', 'PE-AB-1.0 (AB-49, AB-50)', 'PE-AU-1.0 (AU-45, AU-50)'],
    risks: 'Repositorios inflados a cientos de gigabytes por archivos duplicados, texturas 8K sin comprimir y copias "Final_v2_REAL".',
    mitigationStrategies: 'Bot nocturno auditor de pesos, duplicados y activos huérfanos no referenciados en ninguna escena o `DataManager`.',
    approvalCriteria: [
      '0 activos huérfanos o fuera de nomenclatura en rama principal antes de Beta y RC.',
    ],
    practicalExamples: [
      'Un modelo de embarcación en alta resolución vive en la bóveda maestra mientras al proyecto de Unity solo entra la malla con sus 4 LODs y texturas comprimidas por plataforma.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-02)', 'PE-AB-1.0 (AB-49, AB-50)', 'PE-AU-1.0 (AU-50)'],
    crossReferences: ['PR-34', 'PR-38', 'PR-41', 'PR-42'],
  },
  {
    id: 'pr_40',
    number: 40,
    code: 'PR-40',
    partId: 'pr_part_5_pipeline_tools_cicd',
    title: 'Herramientas de producción',
    ownerRole: 'Technical Producer & Tools Lead',
    objectives: [
      'Dotar al equipo de herramientas internas limpias en el Editor de Unity 6 LTS y gestión de proyecto que multipliquen la productividad.',
    ],
    responsibilities: [
      'Tools Engineering construye y da soporte a validadores de `DataManager`, inspecciones de presupuesto por sector, editores de misiones y gestores de diálogo/localización.',
    ],
    processes: [
      'Todo dolor repetitivo detectado por más de tres artistas o diseñadores entra como tarea prioritaria del equipo de Herramientas.',
    ],
    mandatoryStandards: [
      'Un solo sistema maestro de seguimiento de tareas enlazado con Git commits, builds CI/CD y reportes de QA.',
      'Las herramientas internas de edición validan contratos de `DataManager` antes de permitir guardar cambios.',
    ],
    workflows: [
      'Fricción detectada en célula -> Solicitud a Tools -> Prototipo en 1 sprint -> Adopción y documentación breve.',
    ],
    dependencies: ['PE-TB-1.0 (TB-42, TB-43)', 'PR-41'],
    risks: 'Desarrollar herramientas internas complejas que nadie usa mientras la gente sigue editando JSON a mano.',
    mitigationStrategies: 'Diseño centrado en el usuario interno ("Internal UX") validando cada herramienta directamente sentado junto al diseñador o artista.',
    approvalCriteria: [
      'Reducción demostrada del tiempo de integración de sectores, misiones o tablas de tienda.',
    ],
    practicalExamples: [
      'El "Sector Budget Inspector" dentro de Unity muestra en verde/ámbar/rojo si un sector `400x400m` excede memoria móvil o draw calls antes incluso de hacer commit.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-42)', 'PE-AB-1.0 (AB-46)'],
    crossReferences: ['PR-39', 'PR-41', 'PR-42', 'PR-45'],
  },
  {
    id: 'pr_41',
    number: 41,
    code: 'PR-41',
    partId: 'pr_part_5_pipeline_tools_cicd',
    title: 'Automatización de procesos',
    ownerRole: 'Technical Producer & DevOps/Tools Lead',
    objectives: [
      'Eliminar errores humanos y tareas mecánicas repetitivas mediante automatización fiable y auditable.',
    ],
    responsibilities: [
      'Automatizar importación de texturas/audio, compilación multiplataforma, generación de notas de cambio, exportación de localización y smoke tests.',
    ],
    processes: [
      'Regla "Si una tarea se hace igual más de tres veces, se automatiza": scripts pre-commit y pipelines nocturnos.',
    ],
    mandatoryStandards: [
      'Cero creación manual de paquetes para tiendas, cero copia manual de traducciones y cero validación manual de nombres de archivo.',
    ],
    workflows: [
      'Evento Git / Horario Nocturno -> Validadores Automáticos -> Empaquetado -> Reporte Directo al Canal del Equipo.',
    ],
    dependencies: ['PR-40', 'PR-42', 'PE-TB-1.0 (TB-43)'],
    risks: 'Automatizaciones opacas que fallan silenciosamente o nadie entiende mantener cuando cambian requisitos.',
    mitigationStrategies: 'Scripts declarativos versionados en el propio repositorio con alertas claras indicando qué archivo rompió qué regla y cómo corregirlo.',
    approvalCriteria: [
      'Tiempo ahorrado verificable y 100% de builds repetibles de forma determinista desde un servidor limpio.',
    ],
    practicalExamples: [
      'Al subir nuevas tablas en `DataManager`, un script valida automáticamente que no existan IDs duplicados, campos vacíos ni ítems cosméticos con bonos de combate.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-43)', 'PE-AU-1.0 (AU-45)'],
    crossReferences: ['PR-02', 'PR-39', 'PR-40', 'PR-42'],
  },
  {
    id: 'pr_42',
    number: 42,
    code: 'PR-42',
    partId: 'pr_part_5_pipeline_tools_cicd',
    title: 'Integración con CI/CD',
    ownerRole: 'Technical Producer & Build Engineering',
    objectives: [
      'Garantizar que la rama principal compile y arranque todos los días en PC, Tablet y Móvil sin sorpresas tardías.',
    ],
    responsibilities: [
      'Build Engineering opera la granja de compilación Unity 6 LTS con tres niveles de pipeline: Pre-Merge rápido, Nocturno Completo y Release Firmado.',
    ],
    processes: [
      'Pre-Merge (`<12 min`): `tsc`/C# compile, tests unitarios de `EventBus`/economía/guardado y validadores de esquema.',
      'Nocturno (`Nightly`): build completa PC + Android + iOS, prueba automatizada de arranque, vuelo de cámara por las regiones y métricas de memoria/LUFS.',
    ],
    mandatoryStandards: [
      'Rama principal rota ("Red Main") tiene prioridad absoluta sobre cualquier tarea de feature: se repara o revierte en <60 minutos.',
    ],
    workflows: [
      'PR -> Fast CI -> Merge -> Nightly Multiplatform Build -> Bot Test Automatizado -> Distribución Matinal a QA.',
    ],
    dependencies: ['PE-TB-1.0 (TB-43, TB-44)', 'PR-10', 'PR-41'],
    risks: 'Descubrir un viernes que iOS o Android llevan dos semanas sin compilar por un plugin o shader añadido en PC.',
    mitigationStrategies: 'Compilación cruzada obligatoria diaria de las tres familias de plataforma sin excepción.',
    approvalCriteria: [
      'Tasa de disponibilidad verde de build matinal para QA >= 95% durante todo el ciclo.',
    ],
    practicalExamples: [
      'Si un cambio en shaders rompe el compilador móvil a medianoche, el bot etiqueta al autor automáticamente y QA recibe la última build verde verificada sin perder su mañana.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-43, TB-44)', 'PE-AU-1.0 (AU-47)'],
    crossReferences: ['PR-10', 'PR-26', 'PR-41', 'PR-44'],
    diagramAscii: `[ PR COMMIT ] -> [ FAST CI: Compilación + Unit + Esquema ] -> [ MAIN ]\n                                                                |\n[ DISTRIBUCIÓN QA ] <--- [ BOTS MEMORIA / LUFS / SMOKE ] <--- [ NIGHTLY: PC + TABLET + MÓVIL ]`,
  },
  {
    id: 'pr_43',
    number: 43,
    code: 'PR-43',
    partId: 'pr_part_6_quality_coordination',
    title: 'Gestión de calidad',
    ownerRole: 'QA Lead & Executive Producer',
    objectives: [
      'Instaurar la calidad como responsabilidad compartida de todo el estudio, no como filtro final tardío de QA.',
    ],
    responsibilities: [
      'Cada autor verifica su trabajo en el juego antes de entregar; QA diseña pruebas exploratorias, de estrés, red y cumplimiento.',
    ],
    processes: [
      'Definición única de "Terminado" (`Definition of Done`): implementado + revisado + probado en PC y Móvil + sin warnings críticos + documentación sincronizada.',
    ],
    mandatoryStandards: [
      'Ninguna característica puede marcarse completa basándose solo en el editor de PC si afecta HUD, controles, red o rendimiento móvil.',
    ],
    workflows: [
      'Auto-test del Autor -> Peer Check -> QA Feature Verification -> Regresión Multiplataforma.',
    ],
    dependencies: ['PR-10', 'PR-18', 'PR-22', 'PR-44'],
    risks: 'Tratar a QA como red de seguridad para código o niveles entregados sin probar ni una vez.',
    mitigationStrategies: 'Rechazo inmediato de tickets devueltos al autor ("Bounce Back") si fallan la prueba mínima de humo en el arranque.',
    approvalCriteria: [
      'Tendencia decreciente sostenida de regresiones reabiertas y satisfacción alta en playtests internos.',
    ],
    practicalExamples: [
      'Un botón nuevo en el inventario debe probarse con ratón, teclado y pantalla táctil en relación de aspecto de móvil antes de enviarse a revisión.',
    ],
    bibleRelations: ['PE-GDB-1.0 (GDB-42)', 'PE-TB-1.0 (TB-44)', 'PE-AU-1.0 (AU-47)'],
    crossReferences: ['PR-02', 'PR-18', 'PR-42', 'PR-44'],
  },
  {
    id: 'pr_44',
    number: 44,
    code: 'PR-44',
    partId: 'pr_part_6_quality_coordination',
    title: 'Coordinación con QA',
    ownerRole: 'QA Lead & Production Manager',
    objectives: [
      'Integrar a QA desde el día uno de cada funcionalidad y asegurar cobertura completa sobre juego en solitario, cooperativo, móvil y Live Ops.',
    ],
    responsibilities: [
      'QA embebido asiste al refinamiento de requisitos, redacta planes de prueba paralelos al desarrollo y lidera la certificación final.',
    ],
    processes: [
      'Tres capas de QA: QA Embebido en Células (funcional diario), QA Central Multiplataforma (regresión, guardado, red, carga, rendimiento) y Audio/Loc QA especializado.',
    ],
    mandatoryStandards: [
      'Acceso directo de QA a comandos de teletransportación, clima, tiempo y estado de misión en builds de desarrollo para reproducir escenarios extremos en segundos.',
    ],
    workflows: [
      'Ticket Ready -> Plan de Pruebas QA -> Ejecución en Build Matinal -> Triaje Conjunto -> Sign-off.',
    ],
    dependencies: ['PE-TB-1.0 (TB-44)', 'PE-AU-1.0 (AU-47)', 'PR-18', 'PR-43'],
    risks: 'Aislar a QA en una fase tardía o negarles herramientas de prueba rápidas perdiendo horas caminando por el mapa.',
    mitigationStrategies: 'Mantenimiento prioritario de consola/menú de QA seguro (compilado fuera de Release) con estados reproducibles.',
    approvalCriteria: [
      'Cobertura del 100% de misiones principales, sistemas críticos y matrices de dispositivos antes de cada Gate.',
    ],
    practicalExamples: [
      'Para validar `M-24`, QA carga directamente el preset de estado previo con reputación negativa en Puerto Bahía y confirma que el bloqueo aduanero responde sin errores.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-44)', 'QA & LiveOps Bible'],
    crossReferences: ['PR-18', 'PR-26', 'PR-43', 'PR-45'],
  },
  {
    id: 'pr_45',
    number: 45,
    code: 'PR-45',
    partId: 'pr_part_6_quality_coordination',
    title: 'Coordinación con programación',
    ownerRole: 'Technical Producer & Technical Director',
    objectives: [
      'Proteger la arquitectura limpia de los 20 gestores desacoplados, la estabilidad de red autoritativa y los presupuestos estrictos de frame-time.',
    ],
    responsibilities: [
      'Technical Producer sincroniza prioridades entre Ingeniería de Núcleo, Gameplay, Red, Backend y las necesidades de Diseño/Arte.',
    ],
    processes: [
      'Revisión semanal de arquitectura y presupuestos ("Perf & Architecture Sync") analizando picos de CPU, asignaciones GC, tamaño de paquetes de red y tiempos de carga.',
    ],
    mandatoryStandards: [
      'Prohibido introducir dependencias circulares entre módulos ni saltarse `EventBus` y `DataManager`.',
      'Toda nueva mecánica multijugador define desde el día uno qué corre autoritativamente en servidor/host (`IReplicable`) y cómo degrada ante latencia.',
    ],
    workflows: [
      'Diseño Técnico Ligero (`RFC` corto) -> Revisión de Technical Lead -> Implementación con Tests -> Profiling PC/Móvil -> Merge.',
    ],
    dependencies: ['PE-TB-1.0 (Todo el canon)', 'PR-19', 'PR-40', 'PR-42'],
    risks: 'Acumular deuda técnica o romper compatibilidad de partidas guardadas en actualizaciones en vivo.',
    mitigationStrategies: 'Migradores automáticos versionados en `SaveManager` probados contra archivos de guardado reales de versiones anteriores.',
    approvalCriteria: [
      'Cero regresiones de frame-time, 0 fugas de memoria en sesiones de 2h y pruebas de migración de guardado en verde.',
    ],
    practicalExamples: [
      'Antes de activar un nuevo evento climático de `LiveOpsManager`, Ingeniería confirma 0 allocations por frame durante el bucle principal del temporal.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-01..50)'],
    crossReferences: ['PR-08', 'PR-38', 'PR-42', 'PR-46'],
  },
  {
    id: 'pr_46',
    number: 46,
    code: 'PR-46',
    partId: 'pr_part_6_quality_coordination',
    title: 'Coordinación con arte',
    ownerRole: 'Senior Producer & Art Director',
    objectives: [
      'Sincronizar la producción de biomas, arquitectura modular, personajes, vehículos, armas cosméticas e interfaz bajo identidad 60-30-10 y límites móviles.',
    ],
    responsibilities: [
      'Producer de Arte y Technical Art Director traducen cada capítulo de `PE-AB-1.0` en lotes medibles con presupuestos estrictos de polígonos, materiales y UI.',
    ],
    processes: [
      'Producción modular en cuatro escalones: Kit Arquitectónico Reutilizable -> Vestido de Sector -> Pase de Iluminación y Atmósfera -> Pase Final de Optimización/LOD.',
    ],
    mandatoryStandards: [
      'Toda pieza cosmética de tienda o pase respeta la silueta jugable, realismo mediterráneo anti-slop y cero desventajas/ventajas visuales.',
      'Revisión de contraste y legibilidad UI simultánea en monitor 1440p y pantalla táctil móvil.',
    ],
    workflows: [
      'Concept/Mood (`AB`) -> Bloqueo Modular -> Textura PBR -> Revisión In-Engine con Iluminación de Clima -> LOD/Móvil Gate.',
    ],
    dependencies: ['PE-AB-1.0 (AB-01..50)', 'PE-TB-1.0 (TB-29, TB-30)', 'PR-37', 'PR-38'],
    risks: 'Artistas creando piezas únicas carísimas no reutilizables o rompiendo draw calls en Tablet y Móvil.',
    mitigationStrategies: 'Librerías modulares estrictas por región y validación de Technical Art antes de cerrar cada lote.',
    approvalCriteria: [
      'Cumplimiento simultáneo de fidelidad artística (`Art Director`) y presupuesto de render (`Technical Art`).',
    ],
    practicalExamples: [
      'Las fachadas blancas de Nueva Ceuta se construyen con 18 módulos intercambiables y calcomanías de desgaste evitando modelar cada edificio desde cero.',
    ],
    bibleRelations: ['PE-AB-1.0 (AB-01..50)', 'PE-GDB-1.0 (GDB-35)'],
    crossReferences: ['PR-08', 'PR-37', 'PR-38', 'PR-39'],
  },
  {
    id: 'pr_47',
    number: 47,
    code: 'PR-47',
    partId: 'pr_part_6_quality_coordination',
    title: 'Coordinación con narrativa y audio',
    ownerRole: 'Senior Producer, Narrative Director & Audio Director',
    objectives: [
      'Orquestar el delicado encaje temporal entre escritura de misiones, localización multilenguaje, sesiones de doblaje, radio `144.8 MHz`, música adaptativa e identidad sonora.',
    ],
    responsibilities: [
      'Producer de Contenido coordina el calendario conjunto Narrativa → Edición → Localización → Dirección Actoral → Edición/Mezcla → Integración.',
    ],
    processes: [
      'Bloqueo escalonado de guiones ("Script Lock" por oleadas) impidiendo llevar al estudio de voz diálogos cuya misión aún cambia de estructura.',
    ],
    mandatoryStandards: [
      'Todo nuevo evento narrativo, música de refugio o personaje pasa doble validación: funcional/LUFS (`PE-AU-1.0`) y marca estética/prueba de 5 minutos (`PE-SIM-1.0`).',
      'Registro centralizado de líneas `VO_` y `RAD_` trazable a IDs de misión `M-01..50`.',
    ],
    workflows: [
      'Diseño de Misión OK -> Guion y `[TEMP_VO]` -> Script Lock -> Traducción -> Grabación Actor -> Mastering LUFS -> Integración + Subtítulos.',
    ],
    dependencies: ['PE-NB-1.0 (NB-40)', 'PE-AU-1.0 (AU-45..47)', 'PE-SIM-1.0 (SIM-03, SIM-16, SIM-46)'],
    risks: 'Regrabaciones costosísimas de actores por reescribir misiones después de cerrar estudio, o música de evento que viola el ADN mediterráneo.',
    mitigationStrategies: 'Uso disciplinado de `[TEMP_VO]` durante toda la iteración jugable hasta aprobar el flujo completo en playtest antes de convocar estudio.',
    approvalCriteria: [
      'Tasa de regrabación por cambios de guion < 3% y cumplimiento al 100% de prueba ciega sonora y legibilidad de subtítulos.',
    ],
    practicalExamples: [
      'Los boletines de la radio `144.8 MHz` del Acto III se graban junto a las sesiones del elenco principal en un bloque unificado una vez validado el Acto en Alpha.',
    ],
    bibleRelations: ['PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    crossReferences: ['PR-16', 'PR-35', 'PR-38', 'PR-46'],
  },
];
