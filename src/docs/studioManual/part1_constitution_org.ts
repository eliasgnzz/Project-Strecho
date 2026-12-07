import {
  StudioManualChapter,
  StudioManualControl,
  StudioManualPartMeta,
  StudioOrgRaciRow,
} from './types';

export const SM_DOCUMENT_CONTROL: StudioManualControl = {
  documentId: 'PE-SM-1.0',
  title: 'PROJECT ESTRECHO — STUDIO MANUAL 1.0',
  subtitle:
    'Constitución Oficial del Estudio: Cultura, Gobernanza, Organización Humana, Ética, Propiedad Intelectual, Uso de IA, Bienestar y Evolución a 10 Años',
  version: '1.0',
  status: 'APROBADO · CONSTITUCIÓN VIGENTE DEL ESTUDIO',
  precedenceRank: 'Precedencia Oficial #8 (Cimiento Organizativo y Humano subordinado en canon creativo/técnico a 1–7)',
  releaseDate: '2026-12-07',
  nonRedundancyBoundary:
    'PE-SM-1.0 no describe el videojuego ni duplica reglas de GDB (diseño), TB (ingeniería Unity/C#), AB (arte), NB (narrativa), AU/SIM (audio/marca sonora), PR (hitos/pipelines de proyecto) ni QA (testing/Live Ops); legisla cómo FUNCIONA EL ESTUDIO como institución humana, ética y organizativa que hace posible cumplir las Biblias 1–7.',
  authoringRoles: [
    'CEO & Studio Director',
    'Executive Producer',
    'Creative Director',
    'Technical Director',
    'Head of Production',
    'Director de Recursos Humanos',
    'Director de Operaciones',
    'Director de Calidad y Gobernanza',
  ],
  masterReferences: [
    'MASTER INDEX 1.0 (PE-MI-1.0)',
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Narrative Bible 1.0 (PE-NB-1.0)',
    'Audio Bible 1.0 (PE-AU-1.0)',
    'Sonic Identity Manual 1.0 (PE-SIM-1.0)',
    'Production Bible 1.0 (PE-PR-1.0)',
    'QA & Live Operations Bible 1.0 (PE-QA-1.0)',
  ],
  fifteenStudioPillars: [
    'Calidad antes que cantidad.',
    'El jugador es el centro de todas las decisiones.',
    'La documentación es la fuente oficial del conocimiento.',
    'La excelencia se consigue mediante disciplina.',
    'La creatividad necesita organización.',
    'La tecnología sirve al diseño.',
    'El arte sirve a la experiencia.',
    'La narrativa da significado al mundo.',
    'El audio construye identidad.',
    'La producción elimina incertidumbre.',
    'La calidad nunca es negociable.',
    'Todo cambio importante debe ser trazable.',
    'Las decisiones deben poder justificarse.',
    'El respeto entre departamentos es obligatorio.',
    'La mejora continua forma parte del trabajo diario.',
  ],
  committeeGovernanceRules: [
    'RESPETO A LAS BIBLIAS APROBADAS: Toda norma interna, proceso humano, contratación externa o herramienta adoptada por el estudio debe respetar íntegramente las 8 Biblias previas y someter cualquier cambio estructural al Comité de Revisión.',
    'DIGNIDAD Y SOSTENIBILIDAD HUMANA: El estudio prohíbe el crunch como estrategia de gestión, garantiza canales confidenciales sin represalias ante conflictos o acoso y protege el descanso y la salud mental a 10 años vista.',
    'TRAZABILIDAD Y RENDICIÓN DE CUENTAS: Ninguna decisión organizativa, disciplinaria o de uso de IA se adopta en la sombra; toda política posee propietario Accountable, criterio auditable y registro histórico.',
  ],
  revisionHistory: [
    {
      version: '0.3',
      date: '2026-Q2',
      authorRole: 'Studio Director & HR Lead',
      summary: 'Borrador fundacional de onboarding, normas de trato interdepartamental y confidencialidad temprana.',
      affectedBibles: ['PE-MI-1.0'],
    },
    {
      version: '1.0',
      date: '2026-12-07',
      authorRole: 'CEO, Studio Director & Dirección Ejecutiva',
      summary: 'Promulgación de STUDIO MANUAL 1.0 (PE-SM-1.0): Constitución completa del estudio en 50 capítulos, Matriz RACI Organizativa, Sistema de Mejora Continua, Evolución a 10 años, Política ética/IA/IP, 8 ADR-SM y Glosario Oficial.',
      affectedBibles: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0'],
    },
  ],
};

export const STUDIO_MANUAL_PARTS: readonly StudioManualPartMeta[] = [
  { id: 'sm_part_1_constitution_org', numeral: 'Parte I', title: 'Constitución, Cultura, Organización y Gobierno', chapterRange: 'Capítulos 1–13' },
  { id: 'sm_part_2_knowledge_comms_governance', numeral: 'Parte II', title: 'Conocimiento, Talento, Comunicación, Versionado y Conflictos', chapterRange: 'Capítulos 14–28' },
  { id: 'sm_part_3_ethics_ip_ai_assets', numeral: 'Parte III', title: 'Ética, Seguridad, Propiedad Intelectual, IA, Peer Review e Innovación', chapterRange: 'Capítulos 29–40' },
  { id: 'sm_part_4_people_growth_audits', numeral: 'Parte IV', title: 'Bienestar, Crisis, Crecimiento, Socios, Auditorías y Horizonte 10 Años', chapterRange: 'Capítulos 41–48' },
  { id: 'sm_part_5_adrs_traceability_glossary', numeral: 'Parte V', title: 'ADRs, Matriz de Trazabilidad, Glosario y Apéndices', chapterRange: 'Capítulos 49–50' },
];

export const STUDIO_ORG_RACI_MATRIX: readonly StudioOrgRaciRow[] = [
  {
    id: 'oraci_01',
    governanceProcess: 'Gobierno Constitucional del Estudio y Estrategia 10 Años',
    ceoStudio: 'A',
    peopleHr: 'C',
    creative: 'R',
    tech: 'R',
    artNarrAudio: 'C',
    production: 'R',
    qaLiveOps: 'C',
    securityLegal: 'C',
  },
  {
    id: 'oraci_02',
    governanceProcess: 'Contratación, Onboarding 30-60-90, Mentoría y Bienestar',
    ceoStudio: 'I',
    peopleHr: 'A',
    creative: 'C',
    tech: 'C',
    artNarrAudio: 'C',
    production: 'R',
    qaLiveOps: 'C',
    securityLegal: 'R',
  },
  {
    id: 'oraci_03',
    governanceProcess: 'Comité de Revisión de Biblias y Control de Cambios (RFC/CHG)',
    ceoStudio: 'A',
    peopleHr: 'I',
    creative: 'R',
    tech: 'R',
    artNarrAudio: 'R',
    production: 'R',
    qaLiveOps: 'R',
    securityLegal: 'C',
  },
  {
    id: 'oraci_04',
    governanceProcess: 'Protección de Propiedad Intelectual, NDAs y Seguridad InfoSec',
    ceoStudio: 'I',
    peopleHr: 'R',
    creative: 'C',
    tech: 'R',
    artNarrAudio: 'C',
    production: 'C',
    qaLiveOps: 'R',
    securityLegal: 'A',
  },
  {
    id: 'oraci_05',
    governanceProcess: 'Autorización y Auditoría de Uso Responsable de IA',
    ceoStudio: 'C',
    peopleHr: 'C',
    creative: 'R',
    tech: 'R',
    artNarrAudio: 'R',
    production: 'I',
    qaLiveOps: 'C',
    securityLegal: 'A',
  },
  {
    id: 'oraci_06',
    governanceProcess: 'Resolución de Conflictos, Código Ético y Canal Confidencial',
    ceoStudio: 'C',
    peopleHr: 'A',
    creative: 'I',
    tech: 'I',
    artNarrAudio: 'I',
    production: 'C',
    qaLiveOps: 'I',
    securityLegal: 'R',
  },
  {
    id: 'oraci_07',
    governanceProcess: 'Homologación y Gobierno de Socios / Outsourcing Externo',
    ceoStudio: 'I',
    peopleHr: 'C',
    creative: 'C',
    tech: 'R',
    artNarrAudio: 'R',
    production: 'A',
    qaLiveOps: 'C',
    securityLegal: 'R',
  },
  {
    id: 'oraci_08',
    governanceProcess: 'Auditorías Organizativas, Mejora Continua y Planes de R&D',
    ceoStudio: 'A',
    peopleHr: 'R',
    creative: 'R',
    tech: 'R',
    artNarrAudio: 'R',
    production: 'R',
    qaLiveOps: 'R',
    securityLegal: 'C',
  },
];

export const SM_CHAPTERS_PART_1: readonly StudioManualChapter[] = [
  {
    id: 'sm_01',
    number: 1,
    code: 'SM-01',
    partId: 'sm_part_1_constitution_org',
    title: 'Visión del estudio',
    ownerRole: 'CEO & Studio Director',
    objectives: [
      'Definir el norte institucional de largo plazo del estudio como creador de mundos vivos rigurosos, sostenibles y respetuosos con el jugador y su equipo humano.',
      'Anclar todas las decisiones estratégicas de contratación, tecnología y alianzas bajo una identidad compartida a diez años.',
    ],
    principles: [
      'La reputación de un estudio AAA se construye juego a juego y parche a parche mediante coherencia y honestidad.',
      'Ningún objetivo financiero de corto plazo justifica destruir la salud del equipo ni la confianza de la comunidad.',
    ],
    mandatoryRules: [
      'Toda iniciativa anual del estudio debe demostrar alineación directa con la visión institucional antes de recibir presupuesto o personal.',
      'Queda prohibido adoptar prácticas de monetización depredadora o crecimiento artificial incompatible con la excelencia artesanal.',
    ],
    responsibilities: [
      'CEO y Studio Director revisan anualmente la vigencia estratégica de la visión ante la junta directiva y todos los departamentos.',
      'Todos los Leads traducen la visión en criterios claros de selección de talento y mentoría diaria.',
    ],
    processes: [
      'Asamblea Semestral del Estudio ("Studio Town Hall") donde Dirección presenta balance real, aprendizajes y horizonte próximo sin ocultismos.',
    ],
    standards: [
      'Claridad lingüística absoluta: todo miembro del estudio desde el día uno puede explicar qué representa el estudio y por qué trabaja así.',
    ],
    risks: 'Desviación gradual hacia la burocracia o la persecución oportunista de modas que diluyen la identidad original del estudio.',
    mitigationStrategies: 'Evaluación anual contra los 15 principios fundacionales en el Comité Ejecutivo y retroalimentación anónima de plantilla.',
    complianceCriteria: [
      'Plan estratégico anual aprobado por el Comité Ejecutivo coherente al 100% con los 15 principios.',
    ],
    practicalExamples: [
      'Rechazar una alianza comercial que exigía acelerar fechas comprometiendo la política anti-crunch o introducir ventajas de pago en el servicio.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Precedencia #8) · Game Design Bible 1.0 (Visión de producto).',
    ],
    crossReferences: ['SM-02', 'SM-03', 'SM-06', 'SM-48'],
  },
  {
    id: 'sm_02',
    number: 2,
    code: 'SM-02',
    partId: 'sm_part_1_constitution_org',
    title: 'Misión',
    ownerRole: 'CEO & Executive Producer',
    objectives: [
      'Establecer el propósito operativo concreto del estudio: concebir, construir y operar experiencias interactivas profundas mediante equipos multidisciplinares disciplinados, documentación única y respeto radical por el tiempo del jugador.',
    ],
    principles: [
      'La creatividad florece cuando existen límites claros, herramientas fiables y responsabilidades nítidas.',
      'El estudio existe para entregar obra excelente y sostenible, no prototipos eternos ni productos rotos.',
    ],
    mandatoryRules: [
      'Cada departamento articula su hoja de ruta interna al servicio de la experiencia final del jugador y la estabilidad del proyecto.',
    ],
    responsibilities: [
      'Executive Producer y Creative Director garantizan el equilibrio entre ambición artística/narrativa y viabilidad humana/técnica.',
    ],
    processes: [
      'Evaluación trimestral de cumplimiento de misión en las revisiones de dirección y retroalimentación de jugadores.',
    ],
    standards: [
      'Cada documento departamental referencia explícitamente cómo su disciplina sirve a la experiencia central.',
    ],
    risks: 'Que las áreas técnicas o artísticas optimicen para el ego de su propia disciplina ("Engineering for engineers") olvidando el propósito conjunto.',
    mitigationStrategies: 'Playtests interdepartamentales obligatorios donde ingenieros, artistas y recursos humanos experimentan juntos el producto como jugadores.',
    complianceCriteria: [
      'Revisión anual de objetivos departamentales vinculando cada meta a impacto en experiencia o sostenibilidad.',
    ],
    practicalExamples: [
      'Cuando Ingeniería prioriza estabilidad de guardado y Audio protege claridad frente a estridencias, ambos ejecutan la misión de servicio al jugador descrita en PE-GDB-1.0 y PE-AU-1.0.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 · Todas las Biblias 1–7.',
    ],
    crossReferences: ['SM-01', 'SM-03', 'SM-04', 'SM-22'],
  },
  {
    id: 'sm_03',
    number: 3,
    code: 'SM-03',
    partId: 'sm_part_1_constitution_org',
    title: 'Valores',
    ownerRole: 'CEO & Director de Recursos Humanos',
    objectives: [
      'Definir los valores conductuales observables por los que se evalúa, promueve y protege a todas las personas del estudio: Rigor, Honestidad Intelectual, Respeto Interdisciplinar, Responsabilidad, Humildad y Cuidado Mutuo.',
    ],
    principles: [
      'Un valor que no cuesta nada defender en un conflicto no es un valor real, sino un eslogan.',
      'El talento brillante que destruye el respeto del equipo es incompatible con la permanencia en el estudio.',
    ],
    mandatoryRules: [
      'Las evaluaciones de desempeño y promociones a puestos de liderazgo ponderan tanto la excelencia técnica como la ejemplaridad en valores.',
      'Prohibida la tolerancia ante el elitismo entre departamentos ("programación sobre QA", "dirección sobre soporte").',
    ],
    responsibilities: [
      'HR Director y todos los Directores de Área modelan activamente estos valores y corrigen desviaciones en tiempo real.',
    ],
    processes: [
      'Entrevistas de selección con evaluación específica de valores y colaboración cruzada además de la prueba técnica.',
    ],
    standards: [
      'Retroalimentación honesta y respetuosa enfocada siempre en el trabajo y los hechos, nunca en ataques personales.',
    ],
    risks: 'Tolerar conductas tóxicas en "superestrellas" técnicas provocando fuga de talento valioso y silencio por miedo.',
    mitigationStrategies: 'Evaluaciones 360° anuales obligatorias para todos los Leads y revisión vinculante por Recursos Humanos.',
    complianceCriteria: [
      '100% de promociones a liderazgo validadas contra rúbrica ética y colaborativa.',
    ],
    practicalExamples: [
      'Un candidato con gran portfolio técnico pero actitud despectiva hacia el trabajo de QA o localización es descartado en fase final de selección.',
    ],
    bibleRelations: [
      'Studio Manual SM-29 Código Ético · SM-30 Conducta Profesional.',
    ],
    crossReferences: ['SM-04', 'SM-05', 'SM-29', 'SM-30'],
  },
  {
    id: 'sm_04',
    number: 4,
    code: 'SM-04',
    partId: 'sm_part_1_constitution_org',
    title: 'Filosofía de trabajo',
    ownerRole: 'Studio Director & Head of Production',
    objectives: [
      'Institucionalizar los 15 principios operativos del estudio convirtiendo la disciplina documental, la prevención y la interdependencia respetuosa en rutina cotidiana.',
    ],
    principles: [
      'Cada disciplina cumple su rol jerárquico sin invadir ni despreciar el vecino: tecnología sirve al diseño, arte sirve a la experiencia, narrativa da significado, audio construye identidad, producción elimina incertidumbre y calidad nunca es negociable.',
    ],
    mandatoryRules: [
      'Antes de implementar una solución significativa se consulta la Biblia oficial correspondiente en lugar de asumir de memoria.',
      'Todo trabajo se planifica para ser revisado, documentado y mantenido por otra persona mañana.',
    ],
    responsibilities: [
      'Head of Production audita que la carga diaria refleje preparación anticipada frente a urgencias evitables.',
    ],
    processes: [
      'Ciclo de trabajo estándar: Contexto en Biblia → Propuesta/Diseño → Peer Review → Integración Limpia → Validación → Documentación.',
    ],
    standards: [
      'Respeto escrupuloso a la cadena de fuentes oficiales definida en PE-MI-1.0.',
    ],
    risks: 'Trabajo heroico individual desordenado ("Cowboy Coding / Art") que genera dependencias ocultas imposibles de mantener en Live Ops.',
    mitigationStrategies: 'Revisión obligatoria entre pares (`SM-35`) y prohibición de conocimiento exclusivo concentrado en una sola persona.',
    complianceCriteria: [
      'Adherencia verificada a flujos oficiales en auditorías trimestrales (`SM-46`).',
    ],
    practicalExamples: [
      'Al diseñar una mejora del flujo de crafteo, Diseño define qué siente el jugador (GDB), Arte diseña la claridad del panel (AB), Ingeniería optimiza memoria/eventos (TB) y Producción sincroniza cuándo se integra (PR).',
    ],
    bibleRelations: [
      'PE-GDB-1.0 · PE-TB-1.0 · PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0 · PE-PR-1.0 · PE-QA-1.0.',
    ],
    crossReferences: ['SM-02', 'SM-14', 'SM-22', 'SM-35'],
  },
  {
    id: 'sm_05',
    number: 5,
    code: 'SM-05',
    partId: 'sm_part_1_constitution_org',
    title: 'Cultura del estudio',
    ownerRole: 'CEO, Studio Director & Director de RRHH',
    objectives: [
      'Cultivar un entorno de seguridad psicológica, rigor sereno, transparencia ejecutiva y orgullo por el oficio bien hecho.',
      'Erradicar la cultura del miedo, la política interna opaca y la glorificación del agotamiento.',
    ],
    principles: [
      'Traer malas noticias temprano es recompensado como acto de valentía profesional; ocultarlas hasta el último día se considera fallo grave.',
      'La autonomía real exige claridad en expectativas y rendición de cuentas justa.',
    ],
    mandatoryRules: [
      'Las retrospectivas y post-mortems analizan sistemas y procesos sin señalamiento punitivo de personas que actuaron de buena fe.',
      'Derecho inviolable a la desconexión fuera del horario laboral salvo guardias rotativas compensadas de Live Ops.',
    ],
    responsibilities: [
      'Director de RRHH mide semestralmente el clima laboral ("Studio Pulse Survey") de forma anónima y publica planes de acción concretos.',
    ],
    processes: [
      'Encuestas anónimas semestrales, canales abiertos Q&A directos con CEO sin censura y celebraciones conscientes al cerrar hitos sin resacas de crunch.',
    ],
    standards: [
      'Participación mínima en encuestas de cultura ≥ 85% con respuesta ejecutiva pública en < 15 días.',
    ],
    risks: 'Cultura dual donde los documentos predican bienestar mientras los gestores intermedios recompensan presencialismo o disponibilidad nocturna.',
    mitigationStrategies: 'Medición explícita de horas extras y rotación por equipo en los indicadores organizativos (`SM-47`) vinculados a evaluación directiva.',
    complianceCriteria: [
      'Índice de Seguridad Psicológica y Confianza en Liderazgo ≥ 80% en medición semestral.',
    ],
    practicalExamples: [
      'Un artista junior detecta una inconsistencia grave en un lote externo a dos semanas de Beta y la reporta en el canal abierto; recibe reconocimiento del Lead por evitar deuda mayor.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-02 Cero Crunch) · QA Bible 1.0 (Post-Mortems Blameless).',
    ],
    crossReferences: ['SM-03', 'SM-41', 'SM-42', 'SM-47'],
  },
  {
    id: 'sm_06',
    number: 6,
    code: 'SM-06',
    partId: 'sm_part_1_constitution_org',
    title: 'Objetivos estratégicos',
    ownerRole: 'CEO & Director de Operaciones',
    objectives: [
      'Alinear los objetivos organizativos a 1, 3 y 10 años cubriendo estabilidad financiera, retención de talento clave, excelencia operativa y madurez multi-proyecto controlada.',
    ],
    principles: [
      'Crecer por debajo de la velocidad a la que el estudio puede absorber cultura y calidad ("Sustainable Scaling").',
    ],
    mandatoryRules: [
      'Cada año fiscal fija un máximo de 5 Objetivos Estratégicos del Estudio medibles y conocidos por toda la plantilla.',
    ],
    responsibilities: [
      'Director de Operaciones consolida el seguimiento trimestral OKR del estudio junto a los Directores de Área.',
    ],
    processes: [
      'Planificación anual Q4 → Despliegue de OKRs por departamento → Revisión trimestral de progreso y ajuste de recursos sin romper sostenibilidad.',
    ],
    standards: [
      'Todos los OKRs organizativos equilibran entrega de valor, salud de plantilla, madurez técnica y solidez económica.',
    ],
    risks: 'Dispersión del estudio abriendo múltiples prototipos paralelos antes de consolidar la operación viva de PROJECT ESTRECHO.',
    mitigationStrategies: 'Regla constitucional de foco: ninguna segunda línea productiva recibe equipo completo hasta estabilizar el Año 1–2 de operación viva.',
    complianceCriteria: [
      'Cumplimiento documentado de revisiones trimestrales y retención anual de talento clave ≥ 92%.',
    ],
    practicalExamples: [
      'Objetivo Año 1 Post-Lanzamiento: consolidar tasa de retención del equipo core > 92% tras lanzamiento mientras opera Dual-Track estable.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (Roadmap 5 Años) · QA Bible 1.0 (Evolución 5 años).',
    ],
    crossReferences: ['SM-01', 'SM-44', 'SM-47', 'SM-48'],
  },
  {
    id: 'sm_07',
    number: 7,
    code: 'SM-07',
    partId: 'sm_part_1_constitution_org',
    title: 'Organización general',
    ownerRole: 'CEO, Studio Director & Director de Operaciones',
    objectives: [
      'Diseñar la arquitectura institucional del estudio equilibrando profundidad de especialidad vertical (Craft Excellence) con agilidad horizontal de ejecución (Cross-Functional Squads).',
    ],
    principles: [
      'Las disciplinas garantizan maestría, carrera profesional y estándares; los equipos multidisciplinares entregan valor coherente al jugador.',
    ],
    mandatoryRules: [
      'Toda persona pertenece simultáneamente a una Disciplina (con su Director/Lead funcional para carrera y estándares) y a un Equipo/Célula operativa.',
      'Prohibidas las cadenas de mando ambiguas con dos jefes dando prioridades contradictorias sobre el mismo sprint.',
    ],
    responsibilities: [
      'Studio Director y Director de Operaciones mantienen la claridad matricial entre Disciplinas y Squads.',
    ],
    processes: [
      'Revisiones organizativas semestrales ajustando tamaño de células (regla de equipos de 6–10 personas máximo por célula autónoma).',
    ],
    standards: [
      'Ningún Lead directo gestiona más de 7–8 reportes directos ("Span of Control") para preservar mentoría real.',
    ],
    risks: 'Silos rígidos por departamento que luchan entre sí, o squads aislados sin dirección artística ni arquitectónica unificada.',
    mitigationStrategies: 'Reuniones semanales de Dirección por Disciplina para preservar coherencia transversal en arte, código, audio y diseño.',
    complianceCriteria: [
      'Estructura vigente publicada en portal interno con 100% de miembros asignados sin ambigüedad.',
    ],
    practicalExamples: [
      'La célula de Mundo & Navegación reúne Diseño de Niveles, Arte de Entorno, Programación de Streaming y QA Embebido bajo un objetivo común, manteniendo revisión estética por Art Director y técnica por Technical Director.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-04, PR-08 Estructura de departamentos) · QA Bible 1.0 (QA-04, QA-05).',
    ],
    crossReferences: ['SM-08', 'SM-09', 'SM-22', 'SM-44'],
    diagramAscii: `
                          DIRECCIÓN EJECUTIVA (CEO / STUDIO DIRECTOR)
                                              │
        ┌─────────────────┬───────────────────┼───────────────────┬─────────────────┐
        ▼                 ▼                   ▼                   ▼                 ▼
 [Disciplinas]      [Producción]      [QA & Live Ops]     [RRHH & Cultura]   [Ops & Legal/Sec]
  · Creative/Des     · Pista A Live    · Certificación     · Talento/Onb.     · IP / InfoSec
  · Tech / Eng       · Pista B Exp.    · QE / Soporte      · Bienestar/Ética  · Compliance/AI
  · Art / Narr / Audio
`.trim(),
  },
  {
    id: 'sm_08',
    number: 8,
    code: 'SM-08',
    partId: 'sm_part_1_constitution_org',
    title: 'Organigrama',
    ownerRole: 'Director de Operaciones & Director de RRHH',
    objectives: [
      'Proveer una estructura jerárquica y funcional transparente que indique claramente quién decide, quién acompaña y cómo se escala cada necesidad dentro del estudio.',
    ],
    principles: [
      'La jerarquía en el estudio es de responsabilidad y servicio ("Servant Leadership"), nunca de estatus ni inaccesibilidad.',
    ],
    mandatoryRules: [
      'El organigrama oficial debe mantenerse actualizado en el repositorio interno en un máximo de 48h tras cualquier alta, cambio de rol o creación de célula.',
    ],
    responsibilities: [
      'HR & Operations custodian el organigrama vivo incluyendo roles internos y puntos de contacto con socios externos.',
    ],
    processes: [
      'Mapa de 4 niveles ejecutivos: Dirección Ejecutiva (CEO/Studio Director) → Directores de Disciplina & Gobernanza → Leads de Especialidad & Producers → Especialistas Senior, Mid y Junior.',
    ],
    standards: [
      'Rutas equivalentes de crecimiento profesional ("Dual Career Track"): Vía de Gestión/Liderazgo (Lead/Director) y Vía de Maestría Técnica/Creativa (Principal/Fellow) con igual prestigio y rango.',
    ],
    risks: 'Obligar a los mejores ingenieros o artistas a convertirse en gestores de personas para poder progresar profesionalmente.',
    mitigationStrategies: 'Doble escalera de carrera certificada por RRHH desde la contratación.',
    complianceCriteria: [
      '100% de perfiles del estudio encuadrados en banda clara dentro de la vía Técnica/Creativa o de Gestión.',
    ],
    practicalExamples: [
      'Un Principal Gameplay Engineer mantiene nivel de compensación y autoridad técnica de Director sin asumir carga administrativa de gestión de vacaciones.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-05 Organigrama de desarrollo) · QA Bible 1.0 (QA-04, QA-05).',
    ],
    crossReferences: ['SM-07', 'SM-09', 'SM-10', 'SM-44'],
    diagramAscii: `
Nivel 1 · Ejecutivo      CEO ── Studio Director ── Dirección de Operaciones / RRHH / Gobernanza
Nivel 2 · Directores     Creative · Technical · Art · Narrative · Audio · Production · Executive QA · Live Ops
Nivel 3 · Maestría/Leads Principal Specialists (Track IC)  ◄══════►  Department & Squad Leads (Track Gestión)
Nivel 4 · Especialistas  Seniors · Mids · Juniors · Analistas QA · Soporte & Comunidad
`.trim(),
  },
  {
    id: 'sm_09',
    number: 9,
    code: 'SM-09',
    partId: 'sm_part_1_constitution_org',
    title: 'Responsabilidades',
    ownerRole: 'CEO & Head of Production',
    objectives: [
      'Definir con precisión qué debe rendir cuentas cada nivel del estudio y aplicar la Matriz RACI organizativa sin duplicidades ni vacíos de autoridad.',
    ],
    principles: [
      'Responsabilidad compartida sin dueño final equivale a irresponsabilidad organizada.',
    ],
    mandatoryRules: [
      'Toda iniciativa, política, Biblia o proceso crítico cuenta con exactamente un Accountable (A) nominado.',
    ],
    responsibilities: [
      'CEO/Studio Director: viabilidad global, cultura, ética y resolución última ante empates ejecutivos.',
      'Directores de Área: calidad suprema, estándares, mentoría y cumplimiento de su Biblia oficial.',
      'Producers: coordinación temporal, riesgos, dependencias y eliminación de bloqueos.',
      'Todos los miembros: calidad de su entrega, documentación puntual, respeto mutuo y reporte temprano de riesgos.',
    ],
    processes: [
      'Revisión anual de descripciones de puesto ("Role Charters") sincronizadas con las Matrices RACI de PE-PR-1.0, PE-QA-1.0 y PE-SM-1.0.',
    ],
    standards: [
      'Coincidencia total entre responsabilidad declarada y autoridad otorgada para cumplirla.',
    ],
    risks: 'Asignar a alguien responsabilidad por resultados sobre los que carece de autoridad para decidir o bloquear cambios.',
    mitigationStrategies: 'Auditoría anual de Role Charters y poder explícito de veto cuando existe responsabilidad de calidad o seguridad.',
    complianceCriteria: [
      '0 procesos críticos del estudio sin propietario `A` identificado en RACI.',
    ],
    practicalExamples: [
      'Security & Legal es `A` en autorización de nuevas herramientas de IA; aunque un departamento quiera probar una plataforma externa, no puede adoptarla sin su aprobación formal.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Matriz de Responsabilidades) · Production Bible 1.0 · QA Bible 1.0.',
    ],
    crossReferences: ['SM-08', 'SM-10', 'SM-11', 'SM-12'],
  },
  {
    id: 'sm_10',
    number: 10,
    code: 'SM-10',
    partId: 'sm_part_1_constitution_org',
    title: 'Liderazgo',
    ownerRole: 'CEO & Director de RRHH',
    objectives: [
      'Establecer el estándar exigible a todo líder del estudio: liderazgo servicial, claridad estratégica, valentía para decidir y protección activa de sus equipos.',
    ],
    principles: [
      'Los líderes absorben la ambigüedad y protegen el foco del equipo; jamás trasladan presión desordenada hacia abajo.',
      'Reconocimiento público ante aciertos del equipo; asunción responsable de fallos hacia arriba.',
    ],
    mandatoryRules: [
      'Todo nuevo Lead o Director recibe formación obligatoria en liderazgo ético, retroalimentación constructiva y prevención de burnout en sus primeros 60 días.',
      'Evaluación 360° obligatoria anual para todos los cargos de mando.',
    ],
    responsibilities: [
      'CEO y HR Director actúan inmediatamente si un Lead muestra microgestión abusiva, favoritismo o negligencia hacia alertas de bienestar.',
    ],
    processes: [
      'Sesiones 1-on-1 quincenales obligatorias entre cada Lead y cada reporte directo enfocadas en desarrollo, bloqueos y bienestar (nunca mera lista de tareas).',
    ],
    standards: [
      'Cero decisiones impulsivas ante crisis; serenidad y datos por encima del volumen de voz.',
    ],
    risks: 'Ascender a especialistas brillantes sin capacitarlos ni acompañarlos en gestión humana, destruyendo equipos enteros.',
    mitigationStrategies: 'Programa de transición a liderazgo de 90 días con mentor ejecutivo y posibilidad reversible de volver al Track de Especialista sin estigma.',
    complianceCriteria: [
      'Cadencia verificada ≥ 90% de reuniones 1-on-1 quincenales y evaluación 360° aprobada.',
    ],
    practicalExamples: [
      'Ante un retraso en certificación, el Lead asume ante dirección el análisis de causas del pipeline sin señalar individualmente a un analista ni exigir fin de semana improvisado.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-07 Liderazgo) · Studio Manual SM-41/42.',
    ],
    crossReferences: ['SM-03', 'SM-05', 'SM-11', 'SM-42'],
  },
  {
    id: 'sm_11',
    number: 11,
    code: 'SM-11',
    partId: 'sm_part_1_constitution_org',
    title: 'Toma de decisiones',
    ownerRole: 'CEO & Comité Ejecutivo',
    objectives: [
      'Combinar rapidez operativa en decisiones reversibles con rigor deliberativo y trazabilidad en decisiones arquitectónicas o estratégicas de alto impacto.',
    ],
    principles: [
      'Modelo Tipo 1 vs Tipo 2: las decisiones reversibles (Tipo 2) se delegan cerca del equipo experto y se ejecutan rápido; las irreversibles o que afectan a varias Biblias (Tipo 1) exigen RFC escrita, revisión cruzada y Comité.',
      '"Disagree and Commit": se debate con libertad total antes de decidir; una vez aprobada la decisión, todo el estudio la respalda lealmente.',
    ],
    mandatoryRules: [
      'Toda decisión Tipo 1 exige justificación escrita, alternativas evaluadas y registro en ADR correspondiente.',
      'Ante empate entre disciplinas, dirime estrictamente el Orden de Precedencia 1→8 de MASTER INDEX 1.0.',
    ],
    responsibilities: [
      'Cada Director decide soberanamente dentro de su Biblia sin esperar al CEO cuando no invade dominios hermanos.',
    ],
    processes: [
      'Propuesta corta (`RFC_`) → Debate asíncrono documentado (48h) → Reunión de resolución si persiste discrepancia → Registro y comunicación clara.',
    ],
    standards: [
      'Regla de 48 horas máximo para escalados de desbloqueo entre Directores.',
    ],
    risks: 'Parálisis por consenso infinito en temas triviales, o imposiciones arbitrarias de pasillo sin trazabilidad en cambios estructurales.',
    mitigationStrategies: 'Clasificación explícita Tipo 1 / Tipo 2 y plantilla ligera de RFC de una página.',
    complianceCriteria: [
      '100% de decisiones estructurales registradas como ADR trazable en su Biblia respectiva.',
    ],
    practicalExamples: [
      'Elegir librería de serialización o cambiar el presupuesto de memoria móvil es Tipo 1 (Technical Director + Comité / ADR); elegir la disposición interna de carpetas privadas de trabajo de un artista es Tipo 2.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Orden de Precedencia 1–8) · Todos los registros ADR.',
    ],
    crossReferences: ['SM-12', 'SM-13', 'SM-26', 'SM-28', 'SM-49'],
  },
  {
    id: 'sm_12',
    number: 12,
    code: 'SM-12',
    partId: 'sm_part_1_constitution_org',
    title: 'Gobierno del proyecto',
    ownerRole: 'Studio Director & Director de Gobernanza',
    objectives: [
      'Garantizar el gobierno unitario del ciclo de vida de PROJECT ESTRECHO articulando Dirección Ejecutiva, Comité de Biblias, Producción y QA.',
    ],
    principles: [
      'Un proyecto multi-anual fracasa cuando la gobernanza depende de la memoria informal de dos fundadores y triunfa cuando reside en reglas transparentes.',
    ],
    mandatoryRules: [
      'Ningún acuerdo verbal de pasillo modifica alcance, presupuesto, canon ni fechas oficiales.',
      'La jerarquía normativa del estudio sitúa la Constitución y el Master Index como marco común por encima de preferencias locales de squad.',
    ],
    responsibilities: [
      'Director de Gobernanza audita la coherencia entre actas ejecutivas, hitos de Producción (`PE-PR-1.0`) y gates de Calidad (`PE-QA-1.0`).',
    ],
    processes: [
      'Consejo de Gobierno Mensual revisando salud integral del proyecto (Diseño, Tech, Arte, Narrativa, Audio, Producción, QA/Live Ops, Bienestar).',
    ],
    standards: [
      'Actas públicas internas de cada Consejo de Gobierno accesibles a todo el estudio en < 24 horas.',
    ],
    risks: 'Gobierno opaco percibido como arbitrario por los equipos o proliferación de "Shadow Roadmaps" no alineados.',
    mitigationStrategies: 'Transparencia sistemática de actas ejecutivas salvo materias legales/personales estrictamente confidenciales.',
    complianceCriteria: [
      '12 actas mensuales completas al año trazables a decisiones reales ejecutadas.',
    ],
    practicalExamples: [
      'Cuando Producción y QA discrepan sobre la apertura de un evento por riesgo móvil, el Consejo de Gobierno aplica la regla de veto de PE-QA-1.0 y replanifica ventana según PE-PR-1.0.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 · Production Bible 1.0 · QA & Live Operations Bible 1.0.',
    ],
    crossReferences: ['SM-11', 'SM-13', 'SM-26', 'SM-46'],
  },
  {
    id: 'sm_13',
    number: 13,
    code: 'SM-13',
    partId: 'sm_part_1_constitution_org',
    title: 'Comité de Revisión de Biblias',
    ownerRole: 'CEO, Studio Director & Comité de Revisión de Biblias',
    objectives: [
      'Operar institucionalmente el órgano máximo garante del canon y la coherencia transversal descrito en PE-MI-1.0.',
    ],
    principles: [
      'Las Biblias cambian solo cuando es estrictamente necesario, mediante análisis de impacto cruzado y respeto de precedencia.',
    ],
    mandatoryRules: [
      'Integrantes permanentes con voto: Game Director, Technical Director, Art Director, Narrative Director, Audio Director, Production Director, Executive QA Director y Dirección del Estudio/Gobernanza.',
      'Toda modificación sobre un documento `APROBADO` sigue obligatoriamente los 5 pasos de comité establecidos en `PE-MI-1.0`.',
    ],
    responsibilities: [
      'Cada miembro vota analizando impacto en su propia Biblia (rendimiento, tono, lore, sonido, calendario, certificabilidad).',
    ],
    processes: [
      'Convocatoria ordinaria quincenal y extraordinaria en < 48h si un incidente crítico o restricción de plataforma exige enmienda urgente.',
      'Procedimiento estricto: (1) Justificación, (2) Análisis de impacto cruzado, (3) Revisión de pares, (4) Validación empírica, (5) Registro en Changelog y Changelog del Master Index.',
    ],
    standards: [
      'Quórum mínimo obligatorio de los directores afectados + Dirección de Proyecto; unanimidad exigida para alterar reglas fundacionales (ej. anti-P2W o cero crunch).',
    ],
    risks: 'Burocratizar en exceso correcciones menores o, en el extremo opuesto, aprobar cambios urgentes saltándose la revisión cruzada.',
    mitigationStrategies: 'Diferenciar aclaraciones editoriales MINOR (aprobación asíncrona de Leads en 48h) de enmiendas de canon/regla (sesión formal de Comité).',
    complianceCriteria: [
      '100% de entradas en `MASTER_CHANGE_LOG` respaldadas por dictamen formal del Comité.',
    ],
    practicalExamples: [
      'Para aprobar la promoción de `PE-SM-1.0` a `APROBADA`, el Comité completo verifica que sus normas de herramientas, IA, socios externos y bienestar no contradicen las Biblias 1–7.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Sección 7 Comité) · Todas las Biblias 1–8.',
    ],
    crossReferences: ['SM-11', 'SM-14', 'SM-25', 'SM-26', 'SM-49'],
    diagramAscii: `
[Solicitud RFC/CHG] ──▶ [1. Justificación] ──▶ [2. Impacto 1..8] ──▶ [3. Revisión Pares]
                                                                            │
[Master Index + DataManager] ◀── [5. Changelog & ADR] ◀── [4. Validación] ◀─┘
`.trim(),
  },
  {
    id: 'sm_14',
    number: 14,
    code: 'SM-14',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión documental',
    ownerRole: 'Head of Production & Documentation Lead',
    objectives: [
      'Mantener una única fuente de verdad viva, versionada, indexada en `MASTER INDEX 1.0` y sincronizada entre repositorio Markdown, tablas de código y visores internos.',
    ],
    principles: [
      'Si un acuerdo no está en la documentación oficial o enlazado desde el Master Index, no existe como norma del estudio.',
      'Regla de No Redundancia: nunca copiar tablas o reglas enteras de otra Biblia; referenciarlas por código oficial.',
    ],
    mandatoryRules: [
      'Prohibido crear documentos paralelos privados ("Google Docs huérfanos") que sustituyan capítulos de las Biblias aprobadas.',
      'Todo borrador exploratorio lleva marca clara de estado `BORRADOR` hasta su aprobación.',
    ],
    responsibilities: [
      'Cada Director es custodio de la vigencia de su Biblia; Documentation Lead audita enlaces rotos y duplicidades mensualmente.',
    ],
    processes: [
      'Ciclo de vida de 7 etapas (`PE-MI-1.0` Sección 9): Borrador → Revisión Técnica → Revisión Cruzada → Aprobación → Publicación → Mantenimiento → Archivado.',
    ],
    standards: [
      'Repositorio centralizado con control de versiones Git, revisiones de Pull Request y generación automática de copias sincronizadas.',
    ],
    risks: 'Obsolescencia silenciosa donde el código y los activos evolucionan por un lado mientras las Biblias quedan congeladas en el lanzamiento.',
    mitigationStrategies: 'Incluir actualización documental como parte indivisible de la Definition of Done en cambios mayores.',
    complianceCriteria: [
      '0 contradicciones detectadas entre repositorio de Biblias, DataManager y documentación Markdown.',
    ],
    practicalExamples: [
      'Cuando Producción y QA aprueban `PE-PR-1.0` y `PE-QA-1.0`, simultáneamente se actualiza `MASTER INDEX 1.0`, `ARCHITECTURE.md` y el lector in-app.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Sección 2 y 9) · Production Bible 1.0 (PR-11).',
    ],
    crossReferences: ['SM-13', 'SM-15', 'SM-23', 'SM-25'],
  },
  {
    id: 'sm_15',
    number: 15,
    code: 'SM-15',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión del conocimiento',
    ownerRole: 'Technical Director & Director de RRHH',
    objectives: [
      'Capturar la sabiduría tácita, lecciones aprendidas, arquitecturas históricas y guías prácticas ("Why, not just What") evitando la pérdida de memoria institucional cuando rotan personas o pasan años.',
    ],
    principles: [
      'El conocimiento pertenece al estudio colectivo, nunca a la memoria privada de un veterano indispensable ("Bus Factor ≥ 3").',
    ],
    mandatoryRules: [
      'Ningún sistema o pipeline crítico puede quedar comprendido por menos de 2 personas documentadas en el estudio.',
      'Cada cierre de hito mayor o post-mortem alimenta la Base de Conocimiento Interna (`KBA_`).',
    ],
    responsibilities: [
      'Leads de Disciplina organizan sesiones mensuales grabadas ("Brown-Bag / Tech & Craft Talks") explicando decisiones clave del proyecto.',
    ],
    processes: [
      'Biblioteca interna indexada con guías rápidas (`KBA_`), diagramas de arquitectura, grabaciones de charlas y FAQs por rol.',
    ],
    standards: [
      'Todo especialista que cambia de proyecto o deja el estudio completa transición ordenada de 2 semanas de transferencia documental.',
    ],
    risks: 'Dependencia crítica de una o dos personas que originaron herramientas clave y cuyas ausencias paralizan al estudio.',
    mitigationStrategies: 'Rotación planificada en soporte interno, Peer Review obligatorio y medición trimestral del Bus Factor por sistema.',
    complianceCriteria: [
      'Bus Factor ≥ 2 verificado en el 100% de sistemas críticos del núcleo e infraestructura Live.',
    ],
    practicalExamples: [
      'Antes de que el ingeniero líder de shaders marinos rote a investigación de Año 4, documenta los 12 parámetros críticos en `KBA_SHADERS_004` y dirige dos talleres con otros dos artistas técnicos.',
    ],
    bibleRelations: [
      'Production Bible 1.0 · Technical Bible 1.0 · QA Bible 1.0 (Post-mortems).',
    ],
    crossReferences: ['SM-14', 'SM-16', 'SM-17', 'SM-35'],
  },
  {
    id: 'sm_16',
    number: 16,
    code: 'SM-16',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Onboarding de nuevos miembros',
    ownerRole: 'Director de RRHH & Head of Production',
    objectives: [
      'Lograr que cualquier persona recién incorporada se sienta acogida, comprenda el universo y normas de PROJECT ESTRECHO y alcance autonomía productiva segura sin presión desmedida durante sus primeros 90 días.',
    ],
    principles: [
      'Un mal onboarding quema en tres semanas lo que costó tres meses reclutar.',
    ],
    mandatoryRules: [
      'Estación de trabajo, accesos mínimos de privilegio, guía de bienvenida y mentor asignado listos 48h ANTES del primer día.',
      'Plan estructurado `ONB_` 30-60-90 días obligatorio para toda incorporación interna o de larga duración.',
    ],
    responsibilities: [
      'IT/DevOps prepara hardware y cuentas; HR guía cultura, código ético y bienestar; Lead & Mentor acompañan contexto de Biblias y primer entregable real.',
    ],
    processes: [
      'Semana 1: Bienvenida humana, seguridad/IP, juego obligatorio de PROJECT ESTRECHO, lectura guiada de `PE-MI-1.0` y capítulos clave de `PE-SM-1.0` y su Biblia de área.',
      'Días 15–30: Primera tarea real acotada y sin riesgo ("Starter Ticket") revisada por mentor. Días 31–90: Integración plena en célula con revisiones en día 30, 60 y 90.',
    ],
    standards: [
      'Cero exigencia de horas extras ni entrega heroica durante los primeros 90 días.',
    ],
    risks: 'Abandonar al recién llegado frente a un repositorio gigante sin contexto ni acompañamiento humano.',
    mitigationStrategies: 'Checklist automatizado de onboarding auditado por RRHH en día 7, 30 y 90 con encuesta anónima de experiencia de bienvenida.',
    complianceCriteria: [
      '100% de nuevas incorporaciones con plan 30-60-90 firmado y encuesta de día 30 ≥ 85%.',
    ],
    practicalExamples: [
      'Una nueva diseñadora narrativa juega 4 horas el Vertical Slice acompañada de Contexto en su primera semana, lee `PE-MI-1.0` y `PE-NB-1.0`, y corrige un diálogo secundario real en semana 2 junto a su mentora.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Onboarding documental) · Todas las Biblias por especialidad.',
    ],
    crossReferences: ['SM-15', 'SM-17', 'SM-18', 'SM-33'],
  },
  {
    id: 'sm_17',
    number: 17,
    code: 'SM-17',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Mentoría',
    ownerRole: 'Director de RRHH & Directores de Disciplina',
    objectives: [
      'Transferir criterio artesanal, visión de producto y madurez profesional entre perfiles Senior/Principal y talentos Junior/Mid mediante acompañamiento humano continuo.',
    ],
    principles: [
      'La mentoría no es evaluación jerárquica ni auditoría de jefe; requiere espacio seguro para preguntar dudas y equivocarse aprendiendo.',
    ],
    mandatoryRules: [
      'El mentor asignado a un nuevo miembro o junior preferentemente NO es su evaluador salarial directo para garantizar franqueza absoluta.',
      'El tiempo dedicado por un Senior a mentorizar se descuenta explícitamente de su carga productiva en la planificación.',
    ],
    responsibilities: [
      'HR forma y reconoce a la red de mentores internos; Production respeta las horas bloqueadas para mentoría en Capacity Planning.',
    ],
    processes: [
      'Emparejamiento voluntario y emparejamiento de onboarding (`MEM_`), con sesiones semanales de 45 min durante los primeros 6 meses.',
    ],
    standards: [
      'Guía ética del mentor: escuchar, explicar el porqué detrás de las Biblias y fomentar autonomía progresiva.',
    ],
    risks: 'Sobrecargar a los mejores Senior con mentoría "invisible" en su tiempo libre hasta provocar agotamiento.',
    mitigationStrategies: 'Asignación formal de 4–6 horas semanales protegidas en el tracker para mentores activos.',
    complianceCriteria: [
      '100% de perfiles Junior/Mid con mentor activo asignado y cobertura protegida en sprint.',
    ],
    practicalExamples: [
      'Un Senior Audio Designer dedica 2 tardes al mes a sesiones prácticas de escucha crítica junto a diseñadores junior explicando cómo aplicar la prueba ciega de 5 minutos sin saturar mezcla.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (Capacidad 75%) · Studio Manual SM-16/SM-18.',
    ],
    crossReferences: ['SM-15', 'SM-16', 'SM-18', 'SM-41'],
  },
];
