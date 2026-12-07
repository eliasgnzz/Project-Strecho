import {
  FiveYearProductionCadence,
  ProductionBibleChapter,
  ProductionMilestoneGate,
} from './types';

export const PRODUCTION_MILESTONE_GATES: readonly ProductionMilestoneGate[] = [
  {
    id: 'gate_preprod',
    code: 'GATE-01 · PREPROD',
    stage: 'Preproducción y Prototipo Arquitectónico',
    primaryGoal: 'Validar pilares de diseño, arquitectura desacoplada EventBus/DataManager, tono visual/sonoro y métricas móvil/PC.',
    exitCriteria: 'Biblias 1.0 fundacionales aprobadas, núcleo de 20 sistemas desacoplado compilando y métricas de frame-time preliminares medidas.',
    platformScope: 'PC + Prototipo táctil Android/iOS',
    gateSignOffOwners: 'Studio Director · Technical Director · Game Director',
  },
  {
    id: 'gate_vs',
    code: 'GATE-02 · VS',
    stage: 'Vertical Slice (Sector Vigía Sur / Muestra Jugable)',
    primaryGoal: 'Demostrar la calidad AAA final en una porción representativa de 25 minutos con todos los sistemas integrados.',
    exitCriteria: 'Iluminación 60-30-10 final, audio adaptativo y radio 144.8 activos, combate, crafteo, embarcación, guardado atómico y prueba ciega de 5 minutos superada.',
    platformScope: 'PC (60fps) + Tablet + Móvil gama media (30fps)',
    gateSignOffOwners: 'Comité de Revisión de Biblias completo',
  },
  {
    id: 'gate_alpha',
    code: 'GATE-03 · ALPHA',
    stage: 'Alpha (Feature Complete)',
    primaryGoal: 'Todas las mecánicas centrales, regiones base (1–4) y flujo completo de campaña jugables de principio a fin.',
    exitCriteria: 'Feature Freeze cerrado; 0 sistemas críticos pendientes; red autoritativa y bucle Live Ops simulado operativos sin placeholders mecánicos.',
    platformScope: 'PC + Tablet + Móvil (Cross-Save activo)',
    gateSignOffOwners: 'Executive Producer · Technical Producer · Design & Engineering Leads',
  },
  {
    id: 'gate_beta',
    code: 'GATE-04 · BETA',
    stage: 'Beta (Content & Asset Complete)',
    primaryGoal: 'Todo el arte final, las 50 misiones, doblaje, localización, audio y tienda anti-P2W integrados.',
    exitCriteria: 'Content Freeze y Loc Lock completados; memoria móvil <= umbral TB-30; 0 defectos bloqueantes de progresión o pérdida de inventario.',
    platformScope: 'PC + Android + iOS en servidores Staging / PTR interno',
    gateSignOffOwners: 'Senior Producer · QA Lead · Art & Narrative & Audio Directors',
  },
  {
    id: 'gate_ea_ptr',
    code: 'GATE-05 · PTR / EA',
    stage: 'Early Access / Public Test Realm (Opcional Controlado)',
    primaryGoal: 'Validar estabilidad de red bajo concurrencia real, economía P2P/Mercado Global y balanceo antes de lanzamiento pleno.',
    exitCriteria: 'Telemetría de estrés verificada; 0 exploits económicos críticos; plan de mitigación ejecutado tras pruebas abiertas PTR.',
    platformScope: 'Servidores PTR dedicados + Cross-play validado',
    gateSignOffOwners: 'Live Ops Lead · Technical Producer · Executive Producer',
  },
  {
    id: 'gate_rc',
    code: 'GATE-06 · RC',
    stage: 'Release Candidate (RC1 → RC Final)',
    primaryGoal: 'Build candidata idéntica a distribución pública sometida a regresión completa y pre-certificación de tiendas.',
    exitCriteria: '0 bugs Severidad A (Crash/Data Loss/Security); cumplimiento estricto de checklist Apple App Store, Google Play y Steam.',
    platformScope: 'Artefactos firmados PC, iOS, Android y Tablets',
    gateSignOffOwners: 'Technical Producer · QA Lead · Release Manager',
  },
  {
    id: 'gate_gm',
    code: 'GATE-07 · GM',
    stage: 'Gold Master (Congelación Final de Distribución)',
    primaryGoal: 'Sellar la build 1.0 inmutable y preparar el parche Día Uno acotado exclusivamente a ajustes seguros verificados.',
    exitCriteria: 'Firma criptográfica verificada, notas de parche aprobadas y servidores de producción listos con runbooks activos.',
    platformScope: 'Todas las tiendas oficiales y CDNs',
    gateSignOffOwners: 'Executive Producer · Studio Director · QA Lead',
  },
  {
    id: 'gate_launch',
    code: 'GATE-08 · LAUNCH',
    stage: 'Lanzamiento Mundial y Guardias 24/7',
    primaryGoal: 'Despliegue global coordinado sin colapsos de autenticación, cola ni economía, activando la primera rotación estacional.',
    exitCriteria: 'Disponibilidad de servidores >=99.9%, soporte multilingüe activo y ventana de respuesta de hotfix <4 horas operativa.',
    platformScope: 'Global Multiplataforma',
    gateSignOffOwners: 'Executive Producer · Live Ops Lead · Backend Lead',
  },
  {
    id: 'gate_live5y',
    code: 'GATE-09 · LIVE 5Y',
    stage: 'Operación Live Ops (Temporadas, 8 Eventos y 4 Expansiones)',
    primaryGoal: 'Sostener ritmo anual constante sin degradar rendimiento móvil ni contradecir el canon aprobado.',
    exitCriteria: 'Cada parche pasa PTR (>=2 semanas antes), mantiene paridad anti-P2W y respeta presupuestos de disco/RAM de lanzamiento.',
    platformScope: 'Paridad continua PC / Tablet / Móvil',
    gateSignOffOwners: 'Live Ops Producer · QA Lead · Comité de Biblias',
  },
];

export const FIVE_YEAR_PRODUCTION_CADENCE: readonly FiveYearProductionCadence[] = [
  {
    id: 'cad_y0',
    yearLabel: 'Año 0 · Lanzamiento Base',
    majorExpansion: 'Regiones Base 1–4 (Vigía Sur, Nueva Ceuta, Puerto Bahía, Puente/Pinar) + Campaña 50 Misiones',
    studioFocus: 'Consolidación 1.0, estabilidad de guardado/red, optimización móvil/PC y apertura del Pase del Estrecho Temporada 1.',
    seasonalAndEventRhythm: 'Rotación completa de los 8 Eventos Mundiales (Temporal de Levante -> Año Nuevo).',
    technicalAndQualityGate: '0 pérdidas de inventario, latencia estable y auditoría anti-P2W al 100%.',
  },
  {
    id: 'cad_y1',
    yearLabel: 'Año 1 · Expansión Gibraltar',
    majorExpansion: 'El Peñón (Gibraltar): túneles calizos, Vigilantes del Peñón y tramas diplomáticas/secretas',
    studioFocus: 'Despliegue de la primera expansión mayor manteniendo el tamaño base móvil descargable mediante Addressables modulares.',
    seasonalAndEventRhythm: 'Temporadas 2–5 + evento dedicado Operación Gibraltar renovado.',
    technicalAndQualityGate: 'Validación de oclusión acústica subterránea (`AU-32`) y streaming vertical en Tablet/Móvil.',
  },
  {
    id: 'cad_y2',
    yearLabel: 'Año 2 · Expansión Aeropuerto',
    majorExpansion: 'Complejo del Aeropuerto Costero y Consorcio Técnico (Dr. Tomás Galván)',
    studioFocus: 'Incorporación de sistemas de radares, queroseno, hangares industriales e investigación científica de la Espora Salina.',
    seasonalAndEventRhythm: 'Temporadas 6–9 + integración narrativa continua en 144.8 MHz.',
    technicalAndQualityGate: 'Revisión de memoria de textura y actualización de herramientas CI/CD sin romper partidas Año 0–1.',
  },
  {
    id: 'cad_y3',
    yearLabel: 'Año 3 · Expansión Las Islas',
    majorExpansion: 'Las Islas del Estrecho: navegación avanzada, arrecifes y Cofradía Marítima',
    studioFocus: 'Expansión del ciclo naval, pesca/salvamento submarino ligero y combates entre embarcaciones bajo clima Beaufort.',
    seasonalAndEventRhythm: 'Temporadas 10–13 + grandes regatas/eventos de Festival del Puerto.',
    technicalAndQualityGate: 'Prueba de estrés de física naval sincronizada en servidor autoritativo para escuadras.',
  },
  {
    id: 'cad_y4',
    yearLabel: 'Año 4 · Expansión La Sierra',
    majorExpansion: 'La Sierra del Estrecho: aldeas de montaña, presas hidroeléctricas e Hijos de la Sierra',
    studioFocus: 'Apertura de bioma vertical continental, rutas de agua limpia y gran renovación cooperativa de clanes/refugios.',
    seasonalAndEventRhythm: 'Temporadas 14–17 + Carnaval de Nueva Ceuta y ciclos climáticos montañosos.',
    technicalAndQualityGate: 'Saneamiento técnico anual (Refactor controlado de Unity LTS y limpieza de Addressables).',
  },
  {
    id: 'cad_y5',
    yearLabel: 'Año 5 · Convergencia y Legado',
    majorExpansion: 'Convergencia del Estrecho: cierre de gran arco a 5 años y apertura hacia la década siguiente',
    studioFocus: 'Eventos históricos persistentes que unen las 8 regiones, balanceo maestro de fin de ciclo y puente hacia Año 6–10.',
    seasonalAndEventRhythm: 'Temporadas 18–21 + Edición Aniversario retrospectiva de toda la comunidad.',
    technicalAndQualityGate: 'Auditoría completa de preservación de cuentas veteranas y preparación de hoja de ruta futura (`PE-FR-PLAN`).',
  },
];

export const PR_CHAPTERS_PART_2: readonly ProductionBibleChapter[] = [
  {
    id: 'pr_17',
    number: 17,
    code: 'PR-17',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión de riesgos',
    ownerRole: 'Executive Producer & Senior Producer',
    objectives: [
      'Identificar, puntuar y mitigar de forma proactiva amenazas técnicas, creativas, económicas y operativas antes de que impacten en fechas o calidad.',
    ],
    responsibilities: [
      'Cada Lead mantiene sus riesgos de área actualizados; Senior Producer consolida el Registro Vivo de Riesgos revisado quincenalmente.',
    ],
    processes: [
      'Matriz Probabilidad x Impacto (`1..5 x 1..5`), asignación de propietario único de riesgo ("Risk Owner"), plan preventivo y disparador de contingencia ("Trigger").',
    ],
    mandatoryStandards: [
      'Todo riesgo con puntuación >= 15 exige plan de mitigación activo en ejecución en el sprint actual, nunca mera observación pasiva.',
    ],
    workflows: [
      'Detección -> Puntuación P x I -> Plan Preventivo + Plan B -> Seguimiento Quincenal -> Cierre o Activación de Contingencia.',
    ],
    dependencies: ['PE-GDB-1.0 (GDB-42)', 'PE-TB-1.0 (TB-48)', 'PE-AB-1.0 (AB-48)', 'PE-NB-1.0 (NB-46)'],
    risks: 'Tratar la matriz de riesgos como documento estático creado una vez en preproducción y olvidado después.',
    mitigationStrategies: 'Integrar los Top 10 Riesgos del Proyecto como primer punto obligatorio en cada Comité Ejecutivo bisemanal.',
    approvalCriteria: [
      'Registro de riesgos actualizado antes de cada Gate con planes de contingencia verificados.',
    ],
    practicalExamples: [
      'Riesgo: "Thermal throttling en móviles durante Temporal de Levante". Trigger: >42°C a los 15 min. Contingencia aprobada: degradación adaptativa escalonada de partículas y voces virtuales (`TB-30`, `AU-44`).',
    ],
    bibleRelations: ['PE-GDB-1.0 (GDB-42)', 'PE-TB-1.0 (TB-48)', 'PE-AB-1.0 (AB-48)', 'PE-NB-1.0 (NB-46)'],
    crossReferences: ['PR-15', 'PR-18', 'PR-22'],
  },
  {
    id: 'pr_18',
    number: 18,
    code: 'PR-18',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión de incidencias',
    ownerRole: 'QA Lead & Production Manager',
    objectives: [
      'Establecer clasificación, triaje y resolución ágil de defectos durante desarrollo y operación en vivo.',
    ],
    responsibilities: [
      'QA Lead clasifica severidad/prioridad; Production Manager coordina el triaje diario; Leads asignan corrección.',
    ],
    processes: [
      'Triaje diario de bugs entrantes (`Triage Board`) bajo 4 severidades: Sev-A (Bloqueante/Crash/Pérdida de datos), Sev-B (Mayor jugable/Visual grave), Sev-C (Menor), Sev-D (Cosmético).',
    ],
    mandatoryStandards: [
      'Regla "Zero Sev-A Accumulation": un bug Sev-A detiene trabajo de features nuevas en el propietario responsable hasta quedar resuelto.',
      'En vivo (`Live Ops`), cualquier vulnerabilidad económica o corrupción de inventario activa protocolo de respuesta inmediata en <2 horas.',
    ],
    workflows: [
      'Reporte con vídeo/logs/build-ID -> Reproducción QA -> Triaje Diario -> Fix en rama -> Verificación cruzada PC/Móvil -> Cierre.',
    ],
    dependencies: ['PE-TB-1.0 (TB-44)', 'PR-43', 'PR-44'],
    risks: 'Acumular cientos de defectos Sev-B hasta llegar a Beta con una deuda inmanejable.',
    mitigationStrategies: 'Presupuesto fijo del 20% de cada sprint dedicado a saneamiento de bugs ("Bug Zero Budget").',
    approvalCriteria: [
      'Cero defectos Sev-A abiertos en cualquier candidato a hito; curva de bugs descendente antes de Beta y RC.',
    ],
    practicalExamples: [
      'Si un jugador pierde objetos al transferir entre vehículo y refugio en corte de red, se marca automáticamente Sev-A bloqueante de Beta.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-44)', 'QA & LiveOps Bible'],
    crossReferences: ['PR-17', 'PR-26', 'PR-30', 'PR-44'],
  },
  {
    id: 'pr_19',
    number: 19,
    code: 'PR-19',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión de dependencias',
    ownerRole: 'Development Director & Technical Producer',
    objectives: [
      'Visualizar y desbloquear a tiempo los cruces críticos entre departamentos para eliminar tiempos muertos.',
    ],
    responsibilities: [
      'Development Director mantiene el mapa de dependencias entre células; Producers revisan bloqueos en horizonte de 4 semanas.',
    ],
    processes: [
      'Tablero visual de dependencias cruzadas ("Dependency Board") con enlace explícito bloqueador -> bloqueado y fecha límite de entrega ("Need-By Date").',
    ],
    mandatoryStandards: [
      'Toda dependencia entre sistemas desacoplados utiliza contratos de interfaz o tablas de `DataManager` simulables con datos dummy mientras concluye el sistema vecino.',
    ],
    workflows: [
      'Identificación en planificación de hito -> Contrato de interfaz temporal -> Seguimiento semanal -> Handoff validado.',
    ],
    dependencies: ['PE-TB-1.0 (TB-03, TB-04, TB-05)', 'PR-14', 'PR-38'],
    risks: 'Narrativa parada esperando animaciones finales o Audio detenido por cambios continuos en eventos de combate.',
    mitigationStrategies: 'Uso de placeholders estandarizados (cajas grises métricas `AB`, audio TTS `[TEMP_VO]`, eventos tipados congelados) para trabajar en paralelo.',
    approvalCriteria: [
      'Cero bloqueos no avisados con más de 48h de paro en cualquier célula productiva.',
    ],
    practicalExamples: [
      'La Célula de Misiones prueba la campaña de Puerto Bahía sobre geometría "whitebox" aprobada por Diseño mientras Arte finaliza las fachadas definitivas en paralelo.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-05 · EventBus)', 'PE-NB-1.0 (NB-40)'],
    crossReferences: ['PR-08', 'PR-14', 'PR-38'],
  },
  {
    id: 'pr_20',
    number: 20,
    code: 'PR-20',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Planificación estratégica',
    ownerRole: 'Executive Producer & Studio Director',
    objectives: [
      'Alinear fases de creación, buffers de estabilización, ventanas de localización, marketing y Live Ops en una secuencia realista.',
    ],
    responsibilities: [
      'Executive Producer fija ventanas estratégicas anuales evitando colisiones con festivos críticos de certificación de tiendas.',
    ],
    processes: [
      'Planificación hacia atrás desde fechas de salida ("Milestone Back-Scheduling") integrando siempre al menos un 15% de colchón de estabilización y QA.',
    ],
    mandatoryStandards: [
      'Jamás consumir el colchón de estabilización durante preproducción o Alpha para añadir contenido nuevo.',
      'Coordinación temprana de ventanas de cierre de Apple/Google en diciembre y ferias internacionales.',
    ],
    workflows: [
      'Meta Estratégica -> Back-Scheduling con buffers -> Validación de capacidad real -> Aprobación de Hoja de Ruta.',
    ],
    dependencies: ['Live Ops v1.2.5', 'PR-03', 'PR-21', 'PR-35'],
    risks: 'Calendarios optimistas sin colchón donde cualquier imprevisto fuerza recortes caóticos o crunch.',
    mitigationStrategies: 'Reservas explícitas de tiempo ("Hardening Sprints") cada 3 sprints de desarrollo activo.',
    approvalCriteria: [
      'Plan estratégico validado frente a capacidad real histórica ("Velocity") sin asumir horas extras.',
    ],
    practicalExamples: [
      'Cada cuatro sprints (8 semanas), el cuarto sprint o medio sprint se dedica íntegro a refactor, perfilado móvil, bug fixing y herramientas.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-TB-1.0'],
    crossReferences: ['PR-01', 'PR-21', 'PR-22', 'PR-35'],
  },
  {
    id: 'pr_21',
    number: 21,
    code: 'PR-21',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Roadmap completo',
    ownerRole: 'Executive Producer & Senior Producer',
    objectives: [
      'Proveer una hoja de ruta continua desde Fase 0 hasta el Año 5 post-lanzamiento compatible con todas las Biblias.',
    ],
    responsibilities: [
      'Senior Producer publica dos vistas del roadmap: Interna Detallada (por sprint/puerta) y Externa Comunitaria (por ventanas seguras verificadas).',
    ],
    processes: [
      'Actualización mensual del roadmap interno y revisión pública solo cuando una expansión ya superó su fase de pre-validación técnica.',
    ],
    mandatoryStandards: [
      'Fases maestras: Concepto/Biblias -> Preproducción -> Vertical Slice -> Alpha -> Beta -> (PTR / Early Access opcional) -> RC -> Gold Master -> Lanzamiento -> Años 1–5 Live Ops.',
    ],
    workflows: [
      'Validación interna -> Congelación de ventana -> Comunicación transparente a jugadores.',
    ],
    dependencies: ['Live Ops v1.2.5 (Roadmap 5 Años)', 'PR-20', 'PR-22'],
    risks: 'Prometer fechas públicas exactas de expansiones antes de cerrar pruebas de rendimiento móvil.',
    mitigationStrategies: 'Anunciar públicamente solo trimestre o temporada cuando la funcionalidad ya es jugable internamente.',
    approvalCriteria: [
      'Coherencia exacta entre el Roadmap de Producción, `FIVE_YEAR_PRODUCTION_CADENCE` y `Live Ops v1.2.5`.',
    ],
    practicalExamples: [
      'El roadmap sincroniza la entrega de `Gibraltar` en Año 1 y `Aeropuerto` en Año 2 manteniendo un evento mundial mensual continuo en paralelo.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-NB-1.0 (NB-47)', 'PE-TB-1.0 (TB-50)'],
    crossReferences: ['PR-20', 'PR-22', 'PR-31', 'PR-48'],
    diagramAscii: `[ PREPROD ] -> [ VERTICAL SLICE ] -> [ ALPHA ] -> [ BETA ] -> [ PTR/EA ] -> [ RC ] -> [ GOLD MASTER ] -> [ LAUNCH ]\n                                                                                                              |\n  [ AÑO 5 CONVERGENCIA ] <--- [ AÑO 4 LA SIERRA ] <--- [ AÑO 3 LAS ISLAS ] <--- [ AÑO 2 AEROPUERTO ] <--- [ AÑO 1 GIBRALTAR ]`,
  },
  {
    id: 'pr_22',
    number: 22,
    code: 'PR-22',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Hitos (Milestones)',
    ownerRole: 'Senior Producer & Development Director',
    objectives: [
      'Convertir cada gran etapa del proyecto en una puerta objetiva con criterios de salida binarios (Pasa / No Pasa).',
    ],
    responsibilities: [
      'Production Manager prepara el paquete de evidencias del hito; Comité de Gate firma aprobación o solicita subsanación acotada.',
    ],
    processes: [
      'Celebración de `Gate Review` 5 días antes de cerrar oficialmente cada hito para comprobar compilación, framerate, bugs y fidelidad a Biblias.',
    ],
    mandatoryStandards: [
      'Prohibido declarar superado un hito con "ya lo arreglaremos en el siguiente" para requisitos bloqueantes.',
    ],
    workflows: [
      'Freeze de rama de hito -> Build de evaluación -> Sesión de juego real multiplataforma -> Dictamen de `PRODUCTION_MILESTONE_GATES`.',
    ],
    dependencies: ['PR-10', 'PR-23..29', 'PR-43'],
    risks: 'Hitos aprobados "en papel" mientras la build sigue inestable debajo.',
    mitigationStrategies: 'Exigir vídeo sin cortes de 20 minutos o prueba directa en dispositivos reales de gama media durante el Gate.',
    approvalCriteria: [
      'Firma unánime de los `gateSignOffOwners` recogida en `PRODUCTION_MILESTONE_GATES`.',
    ],
    practicalExamples: [
      'En Gate-02 (Vertical Slice), todo el comité juega 25 minutos en PC, iPad y teléfono Android real antes de autorizar la producción en masa.',
    ],
    bibleRelations: ['PE-MI-1.0', 'PE-TB-1.0 (TB-42..44)'],
    crossReferences: ['PR-15', 'PR-23', 'PR-24', 'PR-25', 'PR-26', 'PR-27'],
  },
  {
    id: 'pr_23',
    number: 23,
    code: 'PR-23',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Vertical Slice',
    ownerRole: 'Project Director & Development Director',
    objectives: [
      'Demostrar en escala contenida (Costa de Vigía Sur y muelle cercano) el estándar definitivo visual, sonoro, narrativo y técnico de PROJECT ESTRECHO.',
    ],
    responsibilities: [
      'Todas las disciplinas concentran esfuerzos en un único sector real para calibrar costes de producción reales por metro cuadrado.',
    ],
    processes: [
      'Medición cronometrada de cuánto tiempo y esfuerzo cuesta llevar una zona desde whitebox hasta calidad Gold, extrapolando esos datos al resto del mapa.',
    ],
    mandatoryStandards: [
      'Debe incluir: ciclo completo día/noche, clima dinámico, combate vs infectados y facción, crafteo básico, una embarcación o vehículo, diálogo con Elena/Lucas, radio `144.8 MHz` y ejecución limpia en móvil.',
    ],
    workflows: [
      'Whitebox -> Sistemas conectados -> Arte/Audio 1.0 en sector único -> Profiling PC/Móvil -> Validación VS.',
    ],
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    risks: 'Trucar el Vertical Slice con código desechable que no sirve para el juego completo ("Smoke & Mirrors").',
    mitigationStrategies: 'Todo sistema del VS corre obligatoriamente sobre `EventBus`, `ServiceRegistry` y `DataManager` definitivos (`TB-03..05`).',
    approvalCriteria: [
      'Aprobación unánime del Comité y obtención de métricas reales de coste por sector/misión.',
    ],
    practicalExamples: [
      'Si el Vertical Slice demuestra que un sector `400x400m` tarda 3 semanas de célula, se ajusta el calendario de las demás regiones con base empírica.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-08)', 'PE-AB-1.0', 'PE-SIM-1.0 (Prueba 5 min)'],
    crossReferences: ['PR-22', 'PR-24', 'PR-35'],
  },
  {
    id: 'pr_24',
    number: 24,
    code: 'PR-24',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Alpha',
    ownerRole: 'Development Director & Technical Producer',
    objectives: [
      'Alcanzar completitud total de mecánicas y flujo jugable completo de principio a fin ("Feature Complete").',
    ],
    responsibilities: [
      'Programación y Diseño completan los 20 gestores, bucle de supervivencia, misiones M-01..50 jugables, comercio, vehículos/barcos y estructura Live Ops.',
    ],
    processes: [
      'Cierre formal de nuevas funcionalidades (`Feature Freeze`) y apertura del periodo de integración masiva de contenido.',
    ],
    mandatoryStandards: [
      'Es aceptable encontrar todavía arte proxy puntual en sectores secundarios o audio temporal `[TEMP_VO]`, pero cero mecánicas principales faltantes o rotas.',
      'El jugador puede comenzar partida nueva, completar la historia base y guardar/cargar sin perder datos.',
    ],
    workflows: [
      'Cierre de Épicas de Sistema -> Playthrough completo M-01..M-50 -> Feature Freeze -> Gate-03.',
    ],
    dependencies: ['PR-15', 'PR-23', 'PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Entrar en Alpha con mecánicas clave sin red ni compatibilidad móvil "para añadirlas después".',
    mitigationStrategies: 'Ninguna feature se acepta en Alpha sin replicación básica y esquema táctil móvil funcionando.',
    approvalCriteria: [
      'Recorrido integral verificable de todas las mecánicas núcleo sobre PC y dispositivo móvil de referencia.',
    ],
    practicalExamples: [
      'El Pase del Estrecho y las misiones de Nueva Ceuta funcionan en Alpha aunque varios iconos cosméticos finales entren en Beta.',
    ],
    bibleRelations: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-NB-1.0 (M-01..50)'],
    crossReferences: ['PR-15', 'PR-22', 'PR-25'],
  },
  {
    id: 'pr_25',
    number: 25,
    code: 'PR-25',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Beta',
    ownerRole: 'Senior Producer & QA Lead',
    objectives: [
      'Completar el 100% del contenido visual, sonoro, narrativo y de localización ("Content Complete") iniciando la fase pura de pulido, rendimiento y balanceo.',
    ],
    responsibilities: [
      'Arte, Narrativa y Audio cierran todos los activos; Programación pasa al 100% a optimización, red y corrección de defectos; QA inicia pases exhaustivos de regresión.',
    ],
    processes: [
      'Bloqueo absoluto de contenido (`Content Freeze`) y cierre final de textos (`Loc Lock`) para doblaje y traducción.',
    ],
    mandatoryStandards: [
      'Cero geometría gris/whitebox visible, cero voces placeholder `[TEMP_VO]` sin grabar y presupuestos de memoria móvil/tablet cumplidos en todos los sectores.',
    ],
    workflows: [
      'Content Freeze -> Loc Lock -> Auditorías PC/Tablet/Móvil -> Balanceo Telemetría -> Gate-04.',
    ],
    dependencies: ['PR-24', 'PR-43', 'PE-AB-1.0 (AB-45..47)', 'PE-AU-1.0 (AU-42..47)'],
    risks: 'Seguir metiendo contenido o reescribiendo escenas en Beta rompiendo traducciones y memoria.',
    mitigationStrategies: 'Bloqueo estricto de commits de contenido nuevo en rama Beta salvo sustitución aprobada de defecto.',
    approvalCriteria: [
      '100% del juego base jugable en español, inglés e idiomas objetivos con 0 errores bloqueantes de campaña.',
    ],
    practicalExamples: [
      'En Beta se ajusta el equilibrio de precios entre Puerto Bahía y Nueva Ceuta mediante datos de juego sin cambiar textos ni misiones.',
    ],
    bibleRelations: ['PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    crossReferences: ['PR-16', 'PR-22', 'PR-26', 'PR-43'],
  },
  {
    id: 'pr_26',
    number: 26,
    code: 'PR-26',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Release Candidate',
    ownerRole: 'Technical Producer & QA Lead',
    objectives: [
      'Producir candidatos de compilación listos para certificación comercial sin defectos críticos.',
    ],
    responsibilities: [
      'Technical Producer dirige el "War Room" de cierre; QA ejecuta pruebas integrales de certificación ("Compliance Checklists") en todas las plataformas.',
    ],
    processes: [
      'Congelación estricta de código ("Code Freeze"): únicamente entran fixes revisados por dos ingenieros senior y validados para una sola línea de regresión.',
    ],
    mandatoryStandards: [
      '0 bugs Sev-A conocidos; 0 regresiones en guardado, pagos no P2W, tienda o inicio en frío.',
      'Cada candidato (`RC1`, `RC2`...) reinicia el reloj de pruebas críticas completas antes de promoverse a Gold.',
    ],
    workflows: [
      'RC Branch -> Smoke + Regression + Platform Compliance -> War Room Daily -> Sign-off o RC+1.',
    ],
    dependencies: ['PR-18', 'PR-25', 'PR-42', 'PR-44'],
    risks: 'Arreglar un bug menor en RC rompiendo un flujo crítico distinto ("Fix Regression") y no detectarlo por prisa.',
    mitigationStrategies: 'Todo parche en rama RC exige aprobación dual y pase automático completo antes de empaquetar.',
    approvalCriteria: [
      'Superación limpia de ciclo completo de certificación interna sin defectos Sev-A ni Sev-B críticos abiertos.',
    ],
    practicalExamples: [
      'Si RC1 falla un requisito de suspensión en iPadOS al minimizar la app durante navegación marina, se genera RC2 verificando la reconexión en los 3 sistemas operativos.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-42..44)', 'QA & LiveOps Bible'],
    crossReferences: ['PR-18', 'PR-22', 'PR-27', 'PR-42'],
  },
  {
    id: 'pr_27',
    number: 27,
    code: 'PR-27',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Gold Master',
    ownerRole: 'Executive Producer & Studio Director',
    objectives: [
      'Declarar la compilación 1.0 oficial inmutable enviada a tiendas digitales y sellar la línea de respaldo.',
    ],
    responsibilities: [
      'Release Manager archiva símbolos de depuración, hashes y artefactos; Producción prepara inmediatamente el plan acotado del Parche Día 1 si procede.',
    ],
    processes: [
      'Etiquetado inmutable en Git (`REL_1.0_GOLD_MASTER`), verificación de firmas criptográficas y ensayo de descarga real desde servidores CDN.',
    ],
    mandatoryStandards: [
      'El producto grabado en Gold Master debe ser completamente jugable y digno incluso antes de cualquier actualización adicional.',
    ],
    workflows: [
      'Aprobación RC Final -> Etiquetado Gold -> Envío a Plataformas -> Archivo Inmutable + Preparación Day-1.',
    ],
    dependencies: ['PR-26', 'PR-29', 'PR-42'],
    risks: 'Descuidar la calidad de Gold Master confiando en arreglar medio juego en un parche Día 1 masivo.',
    mitigationStrategies: 'El Parche Día 1 solo recoge mejoras detectadas durante el periodo de espera de certificación, jamás sistemas incompletos.',
    approvalCriteria: [
      'Aprobación formal en todas las tiendas objetivo y respaldo completo de artefactos y símbolos.',
    ],
    practicalExamples: [
      'Tras sellar Gold Master, la rama `release/1.0.x` queda protegida mientras la rama principal prepara las mejoras del lanzamiento mundial y Temporada 1.',
    ],
    bibleRelations: ['PE-MI-1.0', 'PE-TB-1.0 (TB-43)'],
    crossReferences: ['PR-26', 'PR-28', 'PR-29'],
  },
  {
    id: 'pr_28',
    number: 28,
    code: 'PR-28',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Early Access',
    ownerRole: 'Executive Producer & Live Ops Lead',
    objectives: [
      'Regular la ejecución de un eventual periodo de Acceso Anticipado o Reino Público de Pruebas (PTR) abierto sin dañar la reputación de la marca.',
    ],
    responsibilities: [
      'Live Ops Lead y Community/QA recogen telemetría real de equilibrio económico, servidores y bugs de concurrencia.',
    ],
    processes: [
      'Si se habilita Early Access o PTR previo al 1.0, la compilación mantiene calidad jugable estable (nivel Beta alta) con expectativas transparentes y cero borrado injusto de progresos cosméticos legítimos.',
    ],
    mandatoryStandards: [
      'Prohibido utilizar Early Access como excusa para vender un producto roto o cobrar microtransacciones sobre sistemas inacabados.',
      'Toda economía de prueba en PTR permanece aislada de cuentas Live reales.',
    ],
    workflows: [
      'Checklist de Preparación EA/PTR -> Apertura controlada por oleadas -> Telemetría + Parches semanales -> Graduación a 1.0.',
    ],
    dependencies: ['Live Ops v1.2.5 (Fidelización PTR)', 'PR-25', 'PR-30'],
    risks: 'Quemar la primera impresión mundial lanzando demasiado pronto sin contenido suficiente o servidores inestables.',
    mitigationStrategies: 'La apertura externa únicamente ocurre tras superar Gate-04 (Beta) con servidores dimensionados al 200% de la previsión.',
    approvalCriteria: [
      'Estabilidad de sesión >99.5% y notas públicas claras sobre el alcance incluido en el periodo de pruebas.',
    ],
    practicalExamples: [
      'Los participantes en PTR prueban el Mercado Global y el Temporal de Levante recibiendo recompensas conmemorativas cosméticas en lanzamiento (`Live Ops v1.2.5`).',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-GDB-1.0'],
    crossReferences: ['PR-25', 'PR-29', 'PR-30'],
  },
  {
    id: 'pr_29',
    number: 29,
    code: 'PR-29',
    partId: 'pr_part_3_roadmap_milestones',
    title: 'Lanzamiento mundial',
    ownerRole: 'Executive Producer & Live Ops Director',
    objectives: [
      'Ejecutar un despliegue global sincronizado PC + Tablets + Móviles con capacidad de respuesta inmediata ante picos de carga.',
    ],
    responsibilities: [
      'Centro de Mando de Lanzamiento operativo 72 horas continuas con turnos rotativos (sin fatiga) cubriendo Backend, Cliente, QA y Soporte.',
    ],
    processes: [
      'Despliegue escalonado de infraestructura ("Pre-warm" de base de datos/matchmaking), apertura progresiva de tráfico, monitorización de latencia y protocolo preaprobado de hotfix.',
    ],
    mandatoryStandards: [
      'Disponibilidad de inventario, guardado en nube y entrega de ediciones Estándar/Deluxe/Coleccionista verificada al 100% antes de abrir colas.',
      'Prohibido improvisar cambios en servidor vivo sin pruebas previas en Staging.',
    ],
    workflows: [
      'T-48h Pre-Warm -> T-0 Apertura Global -> Monitorización 72h en Turnos -> Post-Launch Stabilization Week.',
    ],
    dependencies: ['PR-27', 'PR-30', 'PE-TB-1.0 (TB-45)'],
    risks: 'Colapso de inicio de sesión o corrupción de entregas de ediciones el Día 1.',
    mitigationStrategies: 'Ensayos generales de carga ("Load Tests") simulando 3x el pico estimado dos semanas antes del lanzamiento.',
    approvalCriteria: [
      'Disponibilidad global >=99.9%, cero pérdida de compras/ediciones y tiempo medio de emparejamiento <10s.',
    ],
    practicalExamples: [
      'Durante la semana de lanzamiento, tres turnos de 8h cubren Europa, América y Asia garantizando descanso real y respuesta técnica en <30 minutos.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-TB-1.0 (TB-33..37, TB-45)'],
    crossReferences: ['PR-27', 'PR-30', 'PR-42'],
  },
  {
    id: 'pr_30',
    number: 30,
    code: 'PR-30',
    partId: 'pr_part_4_liveops_resources',
    title: 'Live Operations',
    ownerRole: 'Live Ops Producer & Studio Director',
    objectives: [
      'Transformar el estudio de desarrollo único en una organización dual capaz de operar el servicio vivo diario mientras fabrica el futuro a largo plazo.',
    ],
    responsibilities: [
      'Live Ops mantiene calendario continuo de 12 meses, balanceo sano de economía CR/FL, seguridad antitrampas y rotación de eventos.',
    ],
    processes: [
      'Separación física de equipos en dos pistas ("Two-Track Model"): Pista A (Servicio Vivo, hotfixes, temporadas y eventos mensuales) y Pista B (Expansiones Mayores Anuales).',
    ],
    mandatoryStandards: [
      'Cero ventaja competitiva en tienda ni cajas aleatorias opacas (`Live Ops v1.2.5`).',
      'Toda actualización mayor entra al PTR con mínimo 14 días de anticipación.',
    ],
    workflows: [
      'Calendario Anual -> Preparación en Staging/PTR -> Despliegue Sin Tiempo de Inactividad ("Zero-Downtime Rolling") -> Monitoreo 48h.',
    ],
    dependencies: ['Live Ops v1.2.5', 'PE-TB-1.0 (TB-45, TB-46)', 'PR-31..34'],
    risks: 'Que los incendios de Live Ops absorban a todos los ingenieros y artistas cancelando en la práctica las expansiones futuras.',
    mitigationStrategies: 'Presupuesto protegido de capacidad: al menos el 55% del estudio permanece asignado a Expansiones y Evolución en Pista B.',
    approvalCriteria: [
      'Cadencia estable de parches quincenales/mensuales sin caída de ritmo en el desarrollo anual.',
    ],
    practicalExamples: [
      'Mientras la Pista A opera Carnaval de Nueva Ceuta y ajusta el Mercado Global, la Pista B construye los túneles de Gibraltar para Año 1.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-GDB-1.0 (GDB-38, GDB-39)', 'PE-TB-1.0 (TB-45)'],
    crossReferences: ['PR-29', 'PR-31', 'PR-32', 'PR-33', 'PR-48'],
  },
  {
    id: 'pr_31',
    number: 31,
    code: 'PR-31',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de expansiones',
    ownerRole: 'Senior Producer & Executive Producer',
    objectives: [
      'Planificar y entregar las cuatro grandes expansiones territoriales (`Gibraltar`, `Aeropuerto`, `Las Islas`, `La Sierra`) como mini-campañas AAA anuales.',
    ],
    responsibilities: [
      'Célula de Expansión ejecuta diseño, bioma, facciones nuevas y misiones; Producción coordina su descarga modular sin inflar el cliente base.',
    ],
    processes: [
      'Cada expansión sigue su propio ciclo completo comprimido: Preproducción en paralelo -> Vertical Biome Check -> Alpha Regional -> Beta + PTR -> Lanzamiento Anual.',
    ],
    mandatoryStandards: [
      'Todo contenido jugable central e historia de expansión es accesible gratuitamente post-lanzamiento (`Live Ops v1.2.5`), garantizando que la base de jugadores nunca se fragmente.',
      'Descarga modular vía `Addressables` respetando límites de almacenamiento móvil.',
    ],
    workflows: [
      'Aprobación de Canon en Comité -> Producción Pista B (9–11 meses) -> PTR Público -> Lanzamiento Integrado.',
    ],
    dependencies: ['Live Ops v1.2.5', 'PE-NB-1.0 (NB-11, NB-47)', 'PE-TB-1.0 (TB-08, TB-50)'],
    risks: 'Romper misiones antiguas, inventarios veteranos o balanceo de economía base al conectar un nuevo mapa.',
    mitigationStrategies: 'Pruebas automatizadas de regresión sobre partidas guardadas heredadas del Año 0 antes de cada expansión.',
    approvalCriteria: [
      'Entrega anual puntual con 100% de compatibilidad con cuentas veteranas y paridad PC/Tablet/Móvil.',
    ],
    practicalExamples: [
      'Cuando sale `Las Islas` en Año 3, los jugadores nuevos empiezan normalmente en Vigía Sur mientras los veteranos zarpan hacia el archipiélago sin migraciones destructivas.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-NB-1.0 (NB-47)', 'PE-AB-1.0 (AB-47)', 'PE-AU-1.0 (AU-48)'],
    crossReferences: ['PR-21', 'PR-30', 'PR-32', 'PR-48'],
  },
  {
    id: 'pr_32',
    number: 32,
    code: 'PR-32',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de temporadas',
    ownerRole: 'Live Ops Producer',
    objectives: [
      'Operar el ciclo trimestral del `Pase del Estrecho` (100 niveles, rama gratuita y rama cosmética premium + misiones semanales) con producción adelantada y sin fatiga.',
    ],
    responsibilities: [
      'Live Ops Producer mantiene siempre una temporada en vivo, otra en certificación/PTR y una tercera en producción artística ("3-Season Pipeline").',
    ],
    processes: [
      'Cadena de 12 semanas por temporada con cierre de diseño en Semana 1, cierre de activos cosméticos en Semana 6, balanceo/QA en Semana 9 y envío a tiendas en Semana 10.',
    ],
    mandatoryStandards: [
      'Cero elementos pay-to-win en los 100 niveles del pase; las recompensas de rama gratuita incluyen CR y FL reales (`Live Ops v1.2.5`).',
      'Toda apariencia de arma, vehículo o música de refugio supera filtro `AB`/`AU`/`SIM`.',
    ],
    workflows: [
      'Tema de Temporada -> 100 Tiers + Misiones -> Look/Sound Audit -> PTR Balance -> Rotación Automática.',
    ],
    dependencies: ['Live Ops v1.2.5', 'PE-AB-1.0 (AB-29, AB-30)', 'PE-SIM-1.0 (SIM-46)'],
    risks: 'Improvisar rellenos de baja calidad en los 100 niveles o retrasar el cambio de temporada.',
    mitigationStrategies: 'Banco de reservas estacionales curado con 1 temporada de margen y prohibición de variantes de relleno repetitivas.',
    approvalCriteria: [
      'Curva de progresión justa verificada (completable jugando normalmente sin exigir jornadas abusivas).',
    ],
    practicalExamples: [
      'La Temporada de Otoño coordina apariencias marineras de la Cofradía con música de refugio acústica y misiones semanales ambientadas en Puerto Bahía.',
    ],
    bibleRelations: ['Live Ops v1.2.5 (Sección 5)', 'PE-AB-1.0 (AB-29)'],
    crossReferences: ['PR-30', 'PR-33', 'PR-34'],
  },
  {
    id: 'pr_33',
    number: 33,
    code: 'PR-33',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de eventos',
    ownerRole: 'Live Ops Producer',
    objectives: [
      'Orquestar la ejecución fiable de los 8 Eventos Mundiales y el calendario anual de 12 meses sin requerir deploys riesgosos de última hora.',
    ],
    responsibilities: [
      'Live Ops Producer programa activación/desactivación por configuración remota verificada (`LiveOpsManager`) con pruebas previas completas.',
    ],
    processes: [
      'Todos los activos visuales, climáticos (`WeatherManager`), radiofónicos y de recompensas de un evento se integran en el parche previo en estado latente ("Dark-Launched") y se activan por reloj de servidor.',
    ],
    mandatoryStandards: [
      'Ensayo completo del arranque y cierre automático de cada evento en Staging simulando reloj acelerado 48h antes.',
    ],
    workflows: [
      'Dark Launch en build verificada -> Ensayo de reloj en Staging -> Activación remota -> Monitoreo -> Cierre limpio sin artefactos colgados.',
    ],
    dependencies: ['Live Ops v1.2.5 (8 Eventos y Calendario 12M)', 'PE-TB-1.0 (TB-45)', 'PE-SIM-1.0 (SIM-18)'],
    risks: 'Eventos que crashean al activarse en directo o dejan efectos climáticos atascados al finalizar.',
    mitigationStrategies: 'Botón maestro de reversión instantánea ("Kill Switch") en backend capaz de restaurar el mundo normal en <60 segundos.',
    approvalCriteria: [
      '100% de eventos ensayados en transición Encendido -> Pico -> Apagado antes de fecha pública.',
    ],
    practicalExamples: [
      'El `Temporal de Levante` se valida en Staging comprobando que lluvia, viento `AU-24`, spawns de rescate y el retorno al sol funcionan sin fugas de memoria.',
    ],
    bibleRelations: ['Live Ops v1.2.5 (Secciones 6 y 10)', 'PE-AU-1.0 (AU-14)', 'PE-SIM-1.0 (SIM-18)'],
    crossReferences: ['PR-30', 'PR-32', 'PR-34'],
  },
  {
    id: 'pr_34',
    number: 34,
    code: 'PR-34',
    partId: 'pr_part_4_liveops_resources',
    title: 'Gestión de contenido descargable',
    ownerRole: 'Senior Producer & Technical Producer',
    objectives: [
      'Regular la empaquetación, descarga incremental, tienda oficial y packs justos sin fragmentar jugadores ni violar límites móviles.',
    ],
    responsibilities: [
      'Technical Producer controla tamaño en disco y compatibilidad de manifiestos `Addressables`; Senior Producer audita que todo pack respete `Live Ops v1.2.5`.',
    ],
    processes: [
      'Entrega de contenido opcional cosmético (10 categorías de tienda y Packs Conmemorativos sin ventaja estadística) desacoplada del paquete obligatorio móvil.',
    ],
    mandatoryStandards: [
      'Límite estricto de instalación inicial móvil respetado (`TB-30`, `AU-44`); descarga bajo demanda para idiomas extra, expansiones tardías y texturas PC 4K.',
      'Rechazo inmediato de cualquier DLC que otorgue armas más fuertes o vehículos más rápidos.',
    ],
    workflows: [
      'Definición en Catálogo -> Validación Anti-P2W -> Empaquetado CDN -> Verificación de integridad multiplataforma -> Publicación.',
    ],
    dependencies: ['Live Ops v1.2.5 (Secciones 2, 4, 7, 12)', 'PE-TB-1.0 (TB-30, TB-31)'],
    risks: 'Forzar descargas gigantescas en móviles por cada parche cosmético haciendo que los jugadores desinstalen el juego.',
    mitigationStrategies: 'Parches diferenciales ligeros ("Delta Patching") y separación estricta entre cliente esencial y contenido de alta definición/expansiones.',
    approvalCriteria: [
      'Peso de actualización dentro del presupuesto definido y validación anti-P2W firmada por Diseño y QA.',
    ],
    practicalExamples: [
      'Los packs cosméticos de embarcaciones comparten exactamente la misma física, velocidad y casco que el modelo base; solo descargan texturas y timbre autorizado.',
    ],
    bibleRelations: ['Live Ops v1.2.5', 'PE-TB-1.0 (TB-30)', 'PE-AB-1.0 (AB-28, AB-29)'],
    crossReferences: ['PR-31', 'PR-32', 'PR-39', 'PR-42'],
  },
];
