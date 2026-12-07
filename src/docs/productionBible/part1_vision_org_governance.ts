import {
  ProductionBibleChapter,
  ProductionBiblePartMeta,
  ProductionDocumentControl,
  StudioRaciRow,
} from './types';

export const PR_DOCUMENT_CONTROL: ProductionDocumentControl = {
  documentId: 'PE-PR-1.0',
  title: 'PROJECT ESTRECHO — PRODUCTION BIBLE 1.0',
  subtitle: 'Gobierno Ejecutivo, Organización del Estudio, Hitos, Pipelines, CI/CD, Calidad Multiplataforma y Operación a 5 Años',
  version: '1.0',
  status: 'APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)',
  precedenceRank: 'Precedencia Oficial #6 (Subordinada a GDB #1, TB #2, AB #3, NB #4 y Audio/Sonic #5)',
  releaseDate: '2026-12-07',
  nonRedundancyBoundary:
    'PE-PR-1.0 no duplica reglas de diseño jugable (GDB), arquitectura de código (TB), paletas PBR (AB), lore/misiones (NB) ni buses/timbres sonoros (AU/SIM); organiza QUIÉN ejecuta cada entrega, CUÁNDO ocurre cada hito, CÓMO fluye el trabajo entre departamentos y QUÉ puertas bloqueantes validan la salida.',
  authoringRoles: [
    'Executive Producer',
    'Senior Producer',
    'Development Director',
    'Studio Director',
    'Project Director',
    'Technical Producer',
    'Production Manager',
  ],
  masterReferences: [
    'MASTER INDEX 1.0 (PE-MI-1.0)',
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Narrative Bible 1.0 (PE-NB-1.0)',
    'Audio Bible 1.0 (PE-AU-1.0)',
    'Sonic Identity Manual 1.0 (PE-SIM-1.0)',
    'Live Operations Master Plan v1.2.5',
  ],
  tenProductionPillars: [
    'Calidad antes que velocidad.',
    'La planificación reduce riesgos.',
    'La comunicación evita errores.',
    'La documentación es la fuente oficial.',
    'Las decisiones deben ser trazables.',
    'La automatización debe eliminar tareas repetitivas.',
    'Cada departamento debe conocer claramente sus responsabilidades.',
    'El desarrollo debe ser escalable.',
    'Todo cambio importante debe quedar registrado.',
    'La producción debe favorecer la estabilidad a largo plazo.',
  ],
  committeeGovernanceRules: [
    'SUBORDINACIÓN AL CANON: Ningún hito, recorte de alcance o contrato externo puede alterar las reglas aprobadas en GDB, TB, AB, NB, AU o SIM sin dictamen previo del Comité de Revisión de Biblias.',
    'CERO CRUNCH ESTRUCTURAL: La desviación de capacidad se resuelve reordenando alcance secundario o moviendo ventanas con 6 semanas de antelación, jamás quemando al equipo ni rompiendo puertas de calidad.',
    'PUERTAS BLOQUEANTES MULTIPLATAFORMA: Ningún hito (VS, Alpha, Beta, RC, Gold Master, Parche Live) supera su Gate si falla simultáneamente la paridad funcional en PC, Tablet y Teléfono Móvil.',
  ],
  revisionHistory: [
    {
      version: '0.3',
      date: '2026-Q2',
      authorRole: 'Production Manager',
      summary: 'Borrador inicial de capacidad por sprints, dependencias entre los 20 gestores del núcleo y calendario base de localización.',
      affectedBibles: ['PE-MI-1.0', 'PE-TB-1.0'],
    },
    {
      version: '1.0',
      date: '2026-12-07',
      authorRole: 'Executive Producer & Studio Director',
      summary: 'Promulgación oficial de PRODUCTION BIBLE 1.0 (PE-PR-1.0): 50 capítulos, RACI del estudio, puertas Vertical Slice -> Gold Master -> Live Ops 5 años, CI/CD, proveedores, 8 ADR-PRD y glosario.',
      affectedBibles: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    },
  ],
};

export const PRODUCTION_BIBLE_PARTS: readonly ProductionBiblePartMeta[] = [
  { id: 'pr_part_1_vision_org', numeral: 'Parte I', title: 'Visión, Filosofía, Organización y Roles', chapterRange: 'Capítulos 1–9' },
  { id: 'pr_part_2_governance_control', numeral: 'Parte II', title: 'Aprobación, Gobierno, Alcance, Riesgos y Dependencias', chapterRange: 'Capítulos 10–19' },
  { id: 'pr_part_3_roadmap_milestones', numeral: 'Parte III', title: 'Estrategia, Roadmap y Puertas de Entrega (VS → Lanzamiento)', chapterRange: 'Capítulos 20–29' },
  { id: 'pr_part_4_liveops_resources', numeral: 'Parte IV', title: 'Live Operations, Expansiones, Temporadas, Recursos y Outsourcing', chapterRange: 'Capítulos 30–37' },
  { id: 'pr_part_5_pipeline_tools_cicd', numeral: 'Parte V', title: 'Pipeline Interdepartamental, Activos, Herramientas y CI/CD', chapterRange: 'Capítulos 38–42' },
  { id: 'pr_part_6_quality_coordination', numeral: 'Parte VI', title: 'Gestión de Calidad y Coordinación por Disciplina', chapterRange: 'Capítulos 43–47' },
  { id: 'pr_part_7_evolution_adrs_glossary', numeral: 'Parte VII', title: 'Evolución 5 Años, ADRs, Trazabilidad y Apéndices', chapterRange: 'Capítulos 48–50' },
];

export const STUDIO_RACI_MATRIX: readonly StudioRaciRow[] = [
  {
    id: 'raci_01',
    processOrGate: 'Aprobación de Cambios en Biblias (Comité)',
    production: 'A',
    design: 'R',
    engineering: 'C',
    art: 'C',
    narrative: 'C',
    audio: 'C',
    qa: 'C',
    liveOps: 'I',
  },
  {
    id: 'raci_02',
    processOrGate: 'Definición y Sign-Off de Hitos (VS / Alpha / Beta / GM)',
    production: 'A',
    design: 'R',
    engineering: 'R',
    art: 'R',
    narrative: 'C',
    audio: 'C',
    qa: 'R',
    liveOps: 'C',
  },
  {
    id: 'raci_03',
    processOrGate: 'Gestión de Alcance, Backlog y Dependencias de Sprint',
    production: 'A',
    design: 'C',
    engineering: 'R',
    art: 'R',
    narrative: 'C',
    audio: 'C',
    qa: 'I',
    liveOps: 'I',
  },
  {
    id: 'raci_04',
    processOrGate: 'Integración CI/CD y Validación de Presupuestos Móvil/PC',
    production: 'I',
    design: 'I',
    engineering: 'A',
    art: 'R',
    narrative: 'I',
    audio: 'R',
    qa: 'R',
    liveOps: 'C',
  },
  {
    id: 'raci_05',
    processOrGate: 'Contratación y Validación de Proveedores Externos',
    production: 'A',
    design: 'C',
    engineering: 'C',
    art: 'R',
    narrative: 'I',
    audio: 'R',
    qa: 'C',
    liveOps: 'I',
  },
  {
    id: 'raci_06',
    processOrGate: 'Certificación de Tienda, Pase del Estrecho y Regla Anti-P2W',
    production: 'A',
    design: 'R',
    engineering: 'C',
    art: 'C',
    narrative: 'I',
    audio: 'C',
    qa: 'R',
    liveOps: 'R',
  },
  {
    id: 'raci_07',
    processOrGate: 'Calendario de Expansiones Anuales y Eventos Mundiales',
    production: 'A',
    design: 'C',
    engineering: 'C',
    art: 'C',
    narrative: 'R',
    audio: 'C',
    qa: 'C',
    liveOps: 'R',
  },
  {
    id: 'raci_08',
    processOrGate: 'Respuesta a Incidentes Severidad A/B en Vivo y Rollback',
    production: 'A',
    design: 'I',
    engineering: 'R',
    art: 'I',
    narrative: 'I',
    audio: 'I',
    qa: 'R',
    liveOps: 'R',
  },
];

export const PR_CHAPTERS_PART_1: readonly ProductionBibleChapter[] = [
  {
    id: 'pr_01',
    number: 1,
    code: 'PR-01',
    partId: 'pr_part_1_vision_org',
    title: 'Visión general de producción',
    ownerRole: 'Executive Producer & Studio Director',
    objectives: [
      'Establecer el sistema operativo organizativo que convierte la visión creativa y técnica de PROJECT ESTRECHO en un producto multiplataforma sostenible en Unity 6 LTS.',
      'Alinear la ejecución diaria de PC, Tablets y Teléfonos Móviles bajo un único marco predecible desde preproducción hasta el Año 5 de Live Operations.',
    ],
    responsibilities: [
      'Executive Producer: custodia viabilidad global, calendario estratégico y equilibrio entre ambición AAA y capacidad real.',
      'Development Director & Production Manager: traducen hitos maestros en cadencia operativa de sprints, dependencias y puertas de calidad.',
    ],
    processes: [
      'Planificación en tres horizontes sincronizados: Hoja de Ruta Plurianual (5 años), Ventana de Hito/Expansión (12–16 semanas) y Sprint Táctico (2 semanas).',
    ],
    mandatoryStandards: [
      'Ningún trabajo entra en producción activa sin documento de referencia aprobado (`GDB`, `TB`, `AB`, `NB`, `AU` o `SIM`) y propietario asignado.',
      'Toda entrega se diseña simultáneamente pensando en las tres plataformas objetivo sin relegar móvil a un "port tardío".',
    ],
    workflows: [
      'Iniciativa de Biblia -> Desglose de Épica -> Validación Técnica/Arte -> Ejecución en Sprint -> Gate de QA -> Integración en Build Nocturna.',
    ],
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Operar por urgencias improvisadas provocando retrabajo en artefactos de arte, doblaje o código de red.',
    mitigationStrategies: 'Congelación temprana de contratos de datos (`DataManager`) y revisión obligatoria de dependencias antes de abrir cada hito.',
    approvalCriteria: [
      '100% de las disciplinas trabajando sobre un tablero único trazable ligado a capítulos de las Biblias aprobadas.',
    ],
    practicalExamples: [
      'Antes de modelar la Aduana de Puerto Bahía, Producción verifica que GDB cerró las coberturas, AB cerró las medidas modulares, NB cerró los diálogos y TB aprobó el presupuesto LOD.',
    ],
    bibleRelations: ['PE-MI-1.0 (Precedencia #6)', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    crossReferences: ['PR-02', 'PR-12', 'PR-20', 'PR-49'],
    diagramAscii: `[ BIBLIAS FUNDACIONALES (#1-#5) ] ---> [ PLANIFICACIÓN DE HITO ] ---> [ SPRINTS 2 SEMANAS ]\n                                                                               |\n[ LIVE OPS 5 AÑOS ] <--- [ GOLD MASTER / LAUNCH ] <--- [ CI/CD & QUALITY GATES ]`,
  },
  {
    id: 'pr_02',
    number: 2,
    code: 'PR-02',
    partId: 'pr_part_1_vision_org',
    title: 'Filosofía de producción',
    ownerRole: 'Studio Director & Executive Producer',
    objectives: [
      'Codificar las diez leyes innegociables de comportamiento productivo del estudio para proteger la calidad del juego y la salud del equipo.',
    ],
    responsibilities: [
      'Toda la cúpula directiva modela estas diez reglas con sus decisiones diarias, especialmente al decir "no" a prisas dañinas.',
    ],
    processes: [
      'Evaluación explícita de cada solicitud urgente frente a los diez pilares antes de autorizar cambios de prioridad.',
    ],
    mandatoryStandards: [
      'Calidad antes que velocidad: jamás se sacrifica estabilidad ni identidad mediterránea por cumplir una fecha cosmética.',
      'Automatización obligatoria de validaciones repetitivas; las personas toman decisiones creativas y de ingeniería, no copian ficheros a mano.',
      'Estabilidad a largo plazo sobre parches apresurados que generan deuda técnica impagable en Live Ops.',
    ],
    workflows: [
      'Dilema de calendario -> Evaluación de Calidad/Deuda Técnica -> Ajuste de alcance secundario o desplazamiento de ventana -> Registro ADR.',
    ],
    dependencies: ['PE-MI-1.0 (Regla 5: Calidad sobre volumen)'],
    risks: 'Normalizar "arreglos temporales" antes de ferias o temporadas que terminan congelados en producción durante años.',
    mitigationStrategies: 'Todo atajo temporal aprobado lleva fecha límite de saneamiento en el sprint inmediato siguiente bajo ticket bloqueante.',
    approvalCriteria: [
      'Adhesión demostrada en retrospectivas de hito sin horas extras estructurales ni deuda crítica sin plan de pago.',
    ],
    practicalExamples: [
      'Si un evento estacional de Navidad no supera el test de memoria móvil a 10 días del lanzamiento, se desactiva un adorno secundario o se pospone antes que publicar con caídas de framerate.',
    ],
    bibleRelations: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0'],
    crossReferences: ['PR-01', 'PR-15', 'PR-41', 'PR-43'],
  },
  {
    id: 'pr_03',
    number: 3,
    code: 'PR-03',
    partId: 'pr_part_1_vision_org',
    title: 'Objetivos del proyecto',
    ownerRole: 'Project Director & Executive Producer',
    objectives: [
      'Traducir la ambición creativa en objetivos medibles de producto, plataforma, servicio y retención ética sin monetización abusiva.',
    ],
    responsibilities: [
      'Project Director alinea métricas de experiencia (`GDB-43`) con hitos de entrega y objetivos operativos de Live Ops.',
    ],
    processes: [
      'Revisión trimestral de OKRs de producción vinculados al estado de cada pilar jugable y técnico.',
    ],
    mandatoryStandards: [
      'Objetivo 1 (Producto): mundo abierto persistente de 8 regiones progresivas, 50 misiones principales y juego cruzado PC/Tablet/Móvil.',
      'Objetivo 2 (Servicio): operación estable a 5 años con 4 grandes expansiones gratuitas en contenido jugable y economía justa anti-P2W.',
      'Objetivo 3 (Ingeniería y Arte): 60fps estables en PC de referencia, 30/60fps limpios en Tablet y Móvil gama media, 0 pérdida de guardado.',
    ],
    workflows: [
      'Definición anual de objetivos -> Desglose trimestral por celda -> Revisión en Build Review mensual.',
    ],
    dependencies: ['PE-GDB-1.0 (GDB-01, GDB-43)', 'Live Ops v1.2.5'],
    risks: 'Desviarse hacia métricas de monetización agresiva que destruyen la confianza de la comunidad.',
    mitigationStrategies: 'Integración de métricas de salud comunitaria y cumplimiento anti-P2W como bloqueadores de igual peso que la retención.',
    approvalCriteria: [
      'Tabla maestra de objetivos verificada en cada transición de etapa (VS, Alpha, Beta, Lanzamiento y cada Año Live).',
    ],
    practicalExamples: [
      'Durante Beta, el objetivo no es "meter 20 cosméticos más", sino confirmar tasas de guardado atómico >99.99% y tiempos de carga móvil <12 segundos.',
    ],
    bibleRelations: ['PE-GDB-1.0 (GDB-43)', 'Live Ops v1.2.5', 'PE-TB-1.0 (TB-42)'],
    crossReferences: ['PR-01', 'PR-20', 'PR-30'],
  },
  {
    id: 'pr_04',
    number: 4,
    code: 'PR-04',
    partId: 'pr_part_1_vision_org',
    title: 'Organización del estudio',
    ownerRole: 'Studio Director & Development Director',
    objectives: [
      'Estructurar el estudio en células multidisciplinares autónomas apoyadas por núcleos transversales de plataforma, herramientas y QA.',
    ],
    responsibilities: [
      'Studio Director diseña el equilibrio entre equipos verticales de contenido ("Feature/Region Pods") y equipos horizontales de arquitectura.',
    ],
    processes: [
      'Agrupación operativa en: Núcleo de Motor/Red, Células de Mundo y Regiones, Célula de Combate/IA/Vehículos, Célula Narrativa/Misiones, Núcleo de Arte/UI, Núcleo de Audio, Live Ops/Backend y QA/Certificación.',
    ],
    mandatoryStandards: [
      'Cada célula vertical reúne Diseño + Ingeniería + Arte + QA embebido para entregar funcionalidades completas end-to-end sin pasarse patatas calientes.',
    ],
    workflows: [
      'Célula diseña e implementa extremo a extremo -> Núcleo Técnico/Arte valida arquitectura y estilo -> Integración en rama principal.',
    ],
    dependencies: ['PE-TB-1.0 (TB-02 · .asmdef)', 'PE-MI-1.0 (Matriz de Responsabilidades)'],
    risks: 'Silos rígidos por departamento donde Arte termina escenarios que Diseño o Red no pueden optimizar.',
    mitigationStrategies: 'Embebido obligatorio de un QA y un Technical Artist/Engineer en cada célula regional.',
    approvalCriteria: [
      'Cada épica importante tiene exactamente una célula responsable de su entrega íntegra y un Director de Disciplina que valida su estándar.',
    ],
    practicalExamples: [
      'La expansión de Gibraltar se asigna a una Célula Regional dedicada con Level Designer, Environment Artist, AI/NavMesh Engineer, Sound Designer y QA integrados.',
    ],
    bibleRelations: ['PE-MI-1.0', 'PE-TB-1.0 (TB-02)'],
    crossReferences: ['PR-05', 'PR-06', 'PR-08', 'PR-38'],
  },
  {
    id: 'pr_05',
    number: 5,
    code: 'PR-05',
    partId: 'pr_part_1_vision_org',
    title: 'Organigrama',
    ownerRole: 'Studio Director',
    objectives: [
      'Clarificar la jerarquía de decisión, escalado y tutela creativa/técnica evitando vacíos o duplicidades de mando.',
    ],
    responsibilities: [
      'Mantener publicado y vigente el organigrama oficial en el portal interno del estudio ante cada incorporación o expansión.',
    ],
    processes: [
      'Doble línea clara: reporte operativo diario dentro de la Célula (Producer/Dev Director) y reporte de excelencia disciplinaria con el Lead/Director de especialidad.',
    ],
    mandatoryStandards: [
      'Toda persona sabe con certeza quién prioriza su semana (Producer) y quién aprueba la calidad de su oficio (Director de Disciplina).',
    ],
    workflows: [
      'Dirección Ejecutiva -> Dirección Creativa y Producción -> Directores de Disciplina -> Leads de Célula -> Especialistas e Integración.',
    ],
    dependencies: ['PR-04', 'PR-06', 'PE-MI-1.0'],
    risks: 'Órdenes contradictorias recibidas simultáneamente desde Creativo, Técnico y Producción.',
    mitigationStrategies: 'Ningún ajuste de prioridad semanal es válido si no entra por el Producer asignado a la célula.',
    approvalCriteria: [
      'Organigrama sin ambigüedades verificado durante el onboarding de cada miembro del equipo.',
    ],
    practicalExamples: [
      'El Environment Artist de Puerto Bahía coordina sus entregas diarias con su Producer y recibe feedback visual del Environment Art Director.',
    ],
    bibleRelations: ['PE-MI-1.0 (Sección 5 · Matriz de Responsabilidades)'],
    crossReferences: ['PR-04', 'PR-06', 'PR-07', 'PR-08'],
    diagramAscii: `                     [ STUDIO DIRECTOR & EXECUTIVE PRODUCER ]\n                                         |\n         +-------------------------------+-------------------------------+\n         v                               v                               v\n [ CREATIVE / GAME / NAR / ART / AUDIO ]   [ DEVELOPMENT DIRECTOR / PRODUCERS ]   [ TECHNICAL DIRECTOR / CTO ]\n         |                                           |                                     |\n         +-------------------------------+-----------+-------------------------------------+\n                                         v\n      [ CÉLULAS MULTIDISCIPLINARES (Regiones, Combate/IA, Sistemas, Live Ops) + QA EMBEBIDO ]`,
  },
  {
    id: 'pr_06',
    number: 6,
    code: 'PR-06',
    partId: 'pr_part_1_vision_org',
    title: 'Roles y responsabilidades',
    ownerRole: 'Development Director & Production Manager',
    objectives: [
      'Delimitar con precisión qué decide, qué ejecuta y qué aprueba cada cargo directivo, lead y miembro operativo.',
    ],
    responsibilities: [
      'Executive Producer (negocio, hitos macro, riesgo global); Senior Producer (hoja de ruta, presupuestos, entregas externas); Technical Producer (CI/CD, herramientas, plataforma, rendimiento); Production Manager (sprints, métricas, flujo diario).',
    ],
    processes: [
      'Aplicación de `STUDIO_RACI_MATRIX` en cada ceremonia de aprobación, cambio de Biblia o liberación de parche.',
    ],
    mandatoryStandards: [
      'Un solo `A` (Accountable / Responsable último) por cada proceso o puerta de entrega.',
      'Separación estricta: Diseño decide "qué hace divertido el sistema"; Ingeniería decide "cómo se construye sin romper rendimiento"; Producción decide "cuándo y con qué secuencia se ejecuta".',
    ],
    workflows: [
      'Consulta a matriz RACI -> Asignación clara en herramienta de seguimiento -> Firma de Gate por el `A` designado.',
    ],
    dependencies: ['PE-MI-1.0', 'PR-05'],
    risks: 'Microgestión entre directores o parálisis por espera cuando nadie asume la firma final.',
    mitigationStrategies: 'Resolución inmediata por escala en comité diario de Leads con RACI vinculante.',
    approvalCriteria: [
      '100% de los procesos clave cubiertos con único responsable `A` en `STUDIO_RACI_MATRIX`.',
    ],
    practicalExamples: [
      'Para aprobar la salida de una expansión, Producción es `A`, QA e Ingeniería/Arte/Narrativa son `R` en sus criterios y Diseño/Audio confirman paridad como `C`.',
    ],
    bibleRelations: ['PE-MI-1.0 (Sección 5)', 'PE-TB-1.0'],
    crossReferences: ['PR-05', 'PR-07', 'PR-10', 'PR-13'],
  },
  {
    id: 'pr_07',
    number: 7,
    code: 'PR-07',
    partId: 'pr_part_1_vision_org',
    title: 'Modelo de liderazgo',
    ownerRole: 'Studio Director & Executive Producer',
    objectives: [
      'Cultivar un liderazgo servidor basado en claridad, transparencia psicológica, rendición de cuentas y protección frente al caos.',
    ],
    responsibilities: [
      'Todo Director y Lead protege la concentración de su equipo eliminando bloqueos y traduciendo decisiones estratégicas con honestidad.',
    ],
    processes: [
      'Reuniones breves orientadas a desbloqueo, mentoría técnica/artística continua y revisiones sin culpabilización ("Blameless Post-Mortems").',
    ],
    mandatoryStandards: [
      'Prohibido ocultar riesgos o retrasos por temor político: ocultar un problema dos semanas se considera falta grave; elevarlo pronto es excelencia profesional.',
      'Decisiones tomadas con datos y prototipos jugables reales, nunca por jerarquía egoica.',
    ],
    workflows: [
      'Detección temprana de bloqueo -> Escalado directo al Lead/Producer en <24h -> Desbloqueo o reajuste de alcance.',
    ],
    dependencies: ['PR-02', 'PR-06', 'Studio Manual'],
    risks: 'Cultura de silencio donde los equipos maquillan el estado verde de hitos hasta colapsar en Beta.',
    mitigationStrategies: 'Auditorías quincenales sobre la build jugable real ("Playable Truth Reviews") en lugar de presentaciones de diapositivas.',
    approvalCriteria: [
      'Encuestas internas de claridad/confianza y post-mortems constructivos tras cada hito.',
    ],
    practicalExamples: [
      'Si la IA naval presenta inestabilidad en oleaje Beaufort 7, el Lead expone el vídeo de fallo en el Sync semanal y Producción asigna soporte de física antes del Gate.',
    ],
    bibleRelations: ['PE-MI-1.0', 'Studio Manual'],
    crossReferences: ['PR-02', 'PR-06', 'PR-09', 'PR-17'],
  },
  {
    id: 'pr_08',
    number: 8,
    code: 'PR-08',
    partId: 'pr_part_1_vision_org',
    title: 'Estructura de departamentos',
    ownerRole: 'Development Director',
    objectives: [
      'Describir los ocho departamentos operativos, sus entregas estándar y sus fronteras de interacción.',
    ],
    responsibilities: [
      'Los ocho departamentos: (1) Producción y Dirección; (2) Game Design y Balanceo; (3) Ingeniería, Red y Herramientas; (4) Arte, Iluminación, VFX y UI; (5) Narrativa y Localización; (6) Audio y Música; (7) QA y Certificación; (8) Live Operations y Backend.',
    ],
    processes: [
      'Cada departamento mantiene su propia guía operativa subordinada a la Biblia correspondiente y entrega artefactos validados por contrato al siguiente eslabón.',
    ],
    mandatoryStandards: [
      'Ningún departamento modifica activos o código propiedad de otro sin ticket y revisión cruzada.',
    ],
    workflows: [
      'Contratos de entrega entre departamentos gobernados por el pipeline oficial (`PR-38`).',
    ],
    dependencies: ['PR-04', 'PR-38', 'PR-44..47'],
    risks: 'Solapamientos destructivos entre UI Art e Ingeniería o entre Narrativa y Audio en escenas finales.',
    mitigationStrategies: 'Tablas claras de propiedad de carpetas en repositorio y reuniones semanales de enlace interdepartamental.',
    approvalCriteria: [
      'Cada archivo en el repositorio pertenece inequívocamente a un único departamento propietario.',
    ],
    practicalExamples: [
      'Arte UI entrega prefabs y tokens visuales según `AB-31..35`; Programación conecta eventos de `UIManager` sin alterar proporciones tipográficas ni paletas.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-02 · Carpetas)', 'PE-AB-1.0 (AB-49)', 'PE-AU-1.0 (AU-50)'],
    crossReferences: ['PR-04', 'PR-38', 'PR-44', 'PR-45', 'PR-46', 'PR-47'],
  },
  {
    id: 'pr_09',
    number: 9,
    code: 'PR-09',
    partId: 'pr_part_1_vision_org',
    title: 'Comunicación interna',
    ownerRole: 'Production Manager',
    objectives: [
      'Mantener a todo el estudio sincronizado con el mínimo número posible de reuniones eficaces y trazabilidad escrita.',
    ],
    responsibilities: [
      'Production Manager gestiona el calendario de rituales, actas concisas de decisión y canales asíncronos oficiales.',
    ],
    processes: [
      'Ritmo oficial: Daily de Célula (15 min), Sync de Leads Interdepartamental (2x semana, 30 min), Playtest General en Build Real (viernes), Town Hall Mensual de Estudio.',
    ],
    mandatoryStandards: [
      'Toda decisión tomada en voz o chat que cambie alcance, diseño o fecha carece de validez hasta quedar escrita en el ticket o registro correspondiente.',
      'Reuniones prohibidas sin agenda previa, responsable y acta de acuerdos en <2 horas.',
    ],
    workflows: [
      'Propuesta asíncrona -> Discusión acotada -> Decisión escrita con enlace a Biblia -> Difusión automática al canal del hito.',
    ],
    dependencies: ['PR-06', 'PR-11', 'PR-40'],
    risks: 'Fatiga de reuniones continuas o decisiones clave perdidas en hilos privados de mensajería.',
    mitigationStrategies: 'Bloques protegidos de foco profundo ("No-Meeting Mornings") y regla estricta de registro escrito único.',
    approvalCriteria: [
      'Reducción de interrupciones no planificadas y 100% de acuerdos clave localizables por búsqueda.',
    ],
    practicalExamples: [
      'Durante los Playtests de los viernes todo el estudio juega 45 minutos en servidores compartidos PC/Móvil y registra feedback directamente en el tablero de QA/Diseño.',
    ],
    bibleRelations: ['PE-MI-1.0'],
    crossReferences: ['PR-07', 'PR-10', 'PR-11'],
  },
  {
    id: 'pr_10',
    number: 10,
    code: 'PR-10',
    partId: 'pr_part_2_governance_control',
    title: 'Flujo de aprobación',
    ownerRole: 'Senior Producer & Development Director',
    objectives: [
      'Asegurar que cada pieza de código, arte, misión, audio y build pase por revisiones objetivas antes de tocar la rama principal.',
    ],
    responsibilities: [
      'Leads de Disciplina aprueban calidad técnica/estética; Technical Producer y QA validan estabilidad; Producer cierra el estado "Done".',
    ],
    processes: [
      'Flujo en 4 filtros: Autoverificación del Autor -> Revisión Par de Disciplina -> Validación Automatizada CI/CD -> Aprobación en Entorno de Integración.',
    ],
    mandatoryStandards: [
      'Prohibido hacer merge directo a `main` sin Pull Request revisado y verde en compilación PC + Android + iOS.',
      'Todo activo visual o sonoro aprobado pasa por inspección dentro del juego iluminado y mezclado, nunca solo en visor aislado.',
    ],
    workflows: [
      'Draft -> Peer Review -> In-Engine Look/Sound Check -> Automated CI Gate -> Merged & Done.',
    ],
    dependencies: ['PE-TB-1.0 (TB-43)', 'PE-AB-1.0 (AB-47)', 'PE-AU-1.0 (AU-47)'],
    risks: 'Cuellos de botella por centralizar todas las aprobaciones en un único Director saturado.',
    mitigationStrategies: 'Delegación escalonada de aprobaciones cotidianas en Leads de Célula dejando al Director solo cambios estructurales y hitos.',
    approvalCriteria: [
      'Tiempo medio de revisión PR/Asset < 24 horas hábiles sin saltarse ningún filtro.',
    ],
    practicalExamples: [
      'Una misión nueva de Acto III no se marca "Lista" cuando compila el diálogo, sino cuando un QA la completa de inicio a fin con subtítulos, audio y guardado intactos.',
    ],
    bibleRelations: ['PE-TB-1.0 (TB-43)', 'PE-AB-1.0 (AB-47)', 'PE-AU-1.0 (AU-47)'],
    crossReferences: ['PR-13', 'PR-38', 'PR-42', 'PR-43'],
  },
  {
    id: 'pr_11',
    number: 11,
    code: 'PR-11',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión documental',
    ownerRole: 'Project Director & Production Manager',
    objectives: [
      'Mantener las Biblias y especificaciones operativas vivas, accesibles, sin duplicidades y sincronizadas con el código real.',
    ],
    responsibilities: [
      'Production Manager audita mensualmente que no proliferen documentos paralelos ni hojas de cálculo huérfanas que contradigan `PE-MI-1.0`.',
    ],
    processes: [
      'Todo documento nace clasificado en `MASTER INDEX 1.0`, cumple la regla de existencia no redundante y posee un único propietario.',
    ],
    mandatoryStandards: [
      'Una sola fuente oficial para cada tema: las tablas de datos viven en `DataManager`, no copiadas en documentos de texto muertos.',
      'Versionado estricto `MAJOR.MINOR` sincronizado con repositorio Git y visor in-app.',
    ],
    workflows: [
      'Necesidad detectada -> Comprobación de no redundancia en MI -> Borrador -> Revisión Comité -> Publicación y Markdown sincronizado.',
    ],
    dependencies: ['PE-MI-1.0 (Secciones 2, 4, 9, 10)'],
    risks: 'Pérdida de confianza del equipo si las Biblias quedan obsoletas respecto a lo implementado.',
    mitigationStrategies: 'Ninguna feature mayor cierra hito sin verificar que su referencia documental está actualizada.',
    approvalCriteria: [
      'Cero documentos oficiales desincronizados en las auditorías previas a cada hito.',
    ],
    practicalExamples: [
      'Al añadir una nueva categoría cosmética en Live Ops, primero se actualiza el catálogo único de datos y la referencia en el plan maestro sin crear copias en wikis aisladas.',
    ],
    bibleRelations: ['PE-MI-1.0 (Reglas 1–5 y Control de Versiones)'],
    crossReferences: ['PR-09', 'PR-13', 'PR-16'],
  },
  {
    id: 'pr_12',
    number: 12,
    code: 'PR-12',
    partId: 'pr_part_2_governance_control',
    title: 'Gobierno del proyecto',
    ownerRole: 'Executive Producer & Studio Director',
    objectives: [
      'Establecer foros de decisión claros para resolver conflictos entre alcance, presupuesto de tiempo, calidad y servicio en vivo.',
    ],
    responsibilities: [
      'Comité Ejecutivo Semanal (Producto/Calendario/Riesgo) y Comité Técnico-Creativo (Coherencia de Pilares).',
    ],
    processes: [
      'Toda discrepancia no resuelta en célula en 48 horas sube automáticamente al foro correspondiente con dos opciones viables documentadas.',
    ],
    mandatoryStandards: [
      'El Orden de Precedencia `1 → 8` de `PE-MI-1.0` es la ley máxima de desempate normativo.',
    ],
    workflows: [
      'Conflicto en Célula -> Propuesta de 2 alternativas por Leads -> Resolución en Comité -> Registro en bitácora.',
    ],
    dependencies: ['PE-MI-1.0 (Orden de Precedencia)', 'PR-13'],
    risks: 'Empates eternos entre Diseño y Tecnología que congelan sprints enteros.',
    mitigationStrategies: 'Regla de decisión en <72 horas con firma vinculante del `A` competente.',
    approvalCriteria: [
      'Historial auditable de resoluciones ejecutivas sin bloqueos prolongados.',
    ],
    practicalExamples: [
      'Si un efecto climático volumétrico supera el presupuesto móvil de `TB-30`, Producción convoca a Art Director y Technical Director aplicando precedencia #2 (TB) para pactar sustituto shader ligero.',
    ],
    bibleRelations: ['PE-MI-1.0 (Sección 6 · Precedencia 1–8)', 'PE-TB-1.0'],
    crossReferences: ['PR-06', 'PR-13', 'PR-15', 'PR-16'],
  },
  {
    id: 'pr_13',
    number: 13,
    code: 'PR-13',
    partId: 'pr_part_2_governance_control',
    title: 'Comité de Revisión de Biblias',
    ownerRole: 'Project Director & Comité Interdisciplinar',
    objectives: [
      'Operacionalizar dentro del calendario de producción el órgano colegiado definido en `MASTER INDEX 1.0`.',
    ],
    responsibilities: [
      'Integrado por Game Director, Technical Director, Art Director, Narrative Director, Audio Director y Executive/Senior Producer.',
    ],
    processes: [
      'Ejecución obligatoria de los 5 pasos de comité: (1) Justificación, (2) Análisis de Impacto, (3) Revisión Cruzada, (4) Validación en Prototipo/Tabla, (5) Actualización de Changelog.',
    ],
    mandatoryStandards: [
      'Sesión ordinaria quincenal (y extraordinaria en <48h ante bloqueos de producción); quórum completo obligatorio para modificar capítulos `APROBADOS`.',
    ],
    workflows: [
      'Solicitud RFC de Biblia -> Dossier de Impacto -> Votación / Consenso en Comité -> Actualización de Biblia + ADR + `MASTER_CHANGE_LOG`.',
    ],
    dependencies: ['PE-MI-1.0 (Sección 7 · Comité)', 'PR-11', 'PR-16'],
    risks: 'Burocratizar tanto el Comité que el equipo evite documentar cambios reales.',
    mitigationStrategies: 'Separar "clarificaciones menores compatibles" (vía rápida en 48h) de "cambios estructurales MAJOR" (revisión plena).',
    approvalCriteria: [
      '100% de alteraciones sustanciales del canon respaldadas por acta y entrada en el changelog global.',
    ],
    practicalExamples: [
      'Para incorporar una nueva herramienta de crafteo en Temporada 2, Diseño presenta impacto sobre economía (`GDB`), esquema (`TB`), icono (`AB`), mención radio (`NB`) y foley (`AU`).',
    ],
    bibleRelations: ['PE-MI-1.0 (Sección 7)', 'PE-AB-1.0 (AB-49)', 'PE-NB-1.0 (NB-49)', 'PE-AU-1.0 (AU-49)'],
    crossReferences: ['PR-11', 'PR-12', 'PR-16', 'PR-49'],
  },
  {
    id: 'pr_14',
    number: 14,
    code: 'PR-14',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión de requisitos',
    ownerRole: 'Senior Producer & Product Owner de Sistema',
    objectives: [
      'Convertir capítulos de las Biblias en requisitos verificables, estimables y libres de ambigüedad antes de asignar desarrollo.',
    ],
    responsibilities: [
      'Producers y Leads de Diseño/Tecnología redactan criterios de aceptación claros ("Definition of Ready") para cada ticket.',
    ],
    processes: [
      'Refinamiento continuo ("Backlog Grooming") dos semanas por delante del sprint activo asegurando 2 sprints siempre listos.',
    ],
    mandatoryStandards: [
      'Cero tickets entran en sprint sin: código de Biblia origen, criterios de aceptación para PC/Tablet/Móvil, dependencias identificadas y pruebas requeridas.',
    ],
    workflows: [
      'Capítulo de Biblia -> Especificación Funcional Ligera -> Refinamiento Técnico/Arte/QA -> Ready for Sprint.',
    ],
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PR-15'],
    risks: 'Programadores y artistas interpretando requisitos vagos y construyendo sistemas incompatibles.',
    mitigationStrategies: 'Revisión obligatoria de "Tres Amigos" (Diseño + Ingeniería + QA) antes de iniciar cualquier sistema nuevo.',
    approvalCriteria: [
      'Tasa de retrabajo por requisito mal entendido < 5% por sprint.',
    ],
    practicalExamples: [
      'Un requisito de "Embarcación Patrullera" incluye velocidad máxima, consumo de combustible, física de oleaje (`TB-22`), capacidad de inventario, paridad anti-P2W (`GDB-35`) y timbre naval (`AU-29`).',
    ],
    bibleRelations: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AU-1.0'],
    crossReferences: ['PR-10', 'PR-15', 'PR-19'],
  },
  {
    id: 'pr_15',
    number: 15,
    code: 'PR-15',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión del alcance',
    ownerRole: 'Executive Producer & Project Director',
    objectives: [
      'Proteger el núcleo excelente de PROJECT ESTRECHO frente al síndrome de inflación constante ("Scope Creep").',
    ],
    responsibilities: [
      'Executive Producer custodia la línea base del alcance de cada hito y exige compensación explícita ante cualquier añadido.',
    ],
    processes: [
      'Regla de Intercambio ("One In, One Out"): ninguna nueva funcionalidad entra en un hito cerrado sin retirar o desplazar a una expansión futura un coste equivalente.',
    ],
    mandatoryStandards: [
      'Las cuatro regiones de expansión (`Gibraltar`, `Aeropuerto`, `Islas`, `La Sierra`) permanecen estrictamente fuera del alcance de Lanzamiento Base salvo trabajo preparatorio autorizado.',
      'Clasificación MoSCoW en todo hito: Must (Bloqueante), Should (Deseable), Could (Corte limpio si falta margen), Won’t (Reserva Live Ops).',
    ],
    workflows: [
      'Nueva idea brillante -> Evaluación de valor vs coste -> Aprobación únicamente con intercambio o asignación a Temporada futura.',
    ],
    dependencies: ['PR-03', 'PR-14', 'PR-22', 'Live Ops v1.2.5'],
    risks: 'Intentar meter sistemas de Año 3 en la versión 1.0 dejando sin pulir combate, red o Nueva Ceuta.',
    mitigationStrategies: 'Congelación firme de funcionalidades ("Feature Freeze") antes de Alpha y congelación total de contenido antes de Beta.',
    approvalCriteria: [
      'Cero nuevas características no planificadas incorporadas tras Feature Freeze de Alpha.',
    ],
    practicalExamples: [
      'Si surge la idea de añadir pesca manual avanzada cerca de Alpha, se documenta en el backlog de Año 3 (`Las Islas`) en vez de desestabilizar el lanzamiento base.',
    ],
    bibleRelations: ['PE-GDB-1.0 (GDB-38)', 'Live Ops v1.2.5'],
    crossReferences: ['PR-02', 'PR-14', 'PR-16', 'PR-24'],
  },
  {
    id: 'pr_16',
    number: 16,
    code: 'PR-16',
    partId: 'pr_part_2_governance_control',
    title: 'Gestión de cambios',
    ownerRole: 'Development Director & Comité de Biblias',
    objectives: [
      'Evaluar, costear y trazar toda petición de cambio tras aprobarse el alcance o una Biblia.',
    ],
    responsibilities: [
      'Cualquier Lead puede iniciar una Solicitud de Cambio (`CHG`); Producción evalúa coste en días/riesgo y el Comité aprueba o rechaza.',
    ],
    processes: [
      'Evaluación cuádruple de cada cambio: impacto en ingeniería/red, impacto en arte/localización/audio, impacto en QA y riesgo sobre fecha del hito.',
    ],
    mandatoryStandards: [
      'Cambios tardíos tras Beta solo se admiten para corregir bugs críticos, seguridad, cumplimiento legal o métricas bloqueantes de certificación.',
    ],
    workflows: [
      'Ticket `CHG_` -> Análisis de Impacto en 48h -> Decisión de Comité de Cambios -> Actualización de Roadmap y Biblias afectadas.',
    ],
    dependencies: ['PE-MI-1.0 (Sección 11 · Gestión de Cambios)', 'PR-13', 'PR-15'],
    risks: 'Cambios "inocentes" en última semana que rompen partidas guardadas o traducción de textos ya locutados.',
    mitigationStrategies: 'Lock de localización ("Loc Lock") y bloqueo de esquema de guardado ("Save Schema Freeze") semanas antes de RC.',
    approvalCriteria: [
      'Trazabilidad del 100% de cambios posteriores al cierre de hito mediante registros `CHG_` firmados.',
    ],
    practicalExamples: [
      'Cambiar el nombre de una facción tras grabar VO queda bloqueado salvo crisis legal grave, debido a su coste multiplicado en localización y audio.',
    ],
    bibleRelations: ['PE-MI-1.0 (Gestión de Cambios)', 'PE-TB-1.0 (TB-11 · SaveManager)'],
    crossReferences: ['PR-11', 'PR-13', 'PR-15', 'PR-19'],
  },
];
