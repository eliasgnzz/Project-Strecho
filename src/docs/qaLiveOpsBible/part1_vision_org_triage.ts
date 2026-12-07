import {
  BugSeverityTier,
  QaBiblePartMeta,
  QaDocumentControl,
  QaLiveOpsChapter,
  QaRaciRow,
} from './types';

export const QA_DOCUMENT_CONTROL: QaDocumentControl = {
  documentId: 'PE-QA-1.0',
  title: 'PROJECT ESTRECHO — QA & LIVE OPERATIONS BIBLE 1.0',
  subtitle:
    'Aseguramiento de Calidad, Ingeniería de Pruebas, Certificación Multiplataforma, Despliegues Progresivos, Seguridad, Telemetría, Resiliencia y Operación Continua',
  version: '1.0',
  status: 'APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)',
  precedenceRank: 'Precedencia Oficial #7 (Poder de Veto sobre Certificación, Builds, PTR y Parches Live)',
  releaseDate: '2026-12-07',
  nonRedundancyBoundary:
    'PE-QA-1.0 no reescribe reglas de diseño (GDB), arquitectura interna de Unity/C# (TB), paletas PBR (AB), lore/misiones (NB), mezcla sonora (AU/SIM) ni calendarios/RACI ejecutivos del estudio (PR); legisla cómo se VERIFICA cada requisito, cómo se BLOQUEAN defectos, cómo se CERTIFICA cada plataforma y cómo se OPERA, MONITORIZA, DESPLIEGA y RECUPERA el servicio vivo 24/7.',
  authoringRoles: [
    'Executive QA Director',
    'Live Operations Director',
    'Online Services Director',
    'Release Manager',
    'Quality Engineering Director',
    'DevOps Director',
    'Head of Player Experience',
  ],
  governedDepartments: [
    'Quality Assurance',
    'Quality Engineering',
    'Release Management',
    'Live Operations',
    'Backend',
    'Online Services',
    'DevOps',
    'Customer Support',
    'Community Management',
    'Producción',
    'Programación',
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
    'Live Operations Master Plan v1.2.5',
  ],
  nineQualityPillars: [
    'La calidad es responsabilidad de todo el estudio.',
    'Todo error debe ser reproducible, documentado y trazable.',
    'Automatizar siempre que sea posible.',
    'La experiencia del jugador es la prioridad.',
    'Prevenir es mejor que corregir.',
    'Cada despliegue debe ser reversible.',
    'Los datos deben guiar las decisiones.',
    'La operación del juego continúa muchos años después del lanzamiento.',
    'La seguridad y la estabilidad son requisitos permanentes.',
  ],
  committeeGovernanceRules: [
    'PODER DE VETO DE CERTIFICACIÓN: QA & Release Management tienen autoridad vinculante para detener cualquier Gate (GATE-01 a GATE-09) o despliegue Live que presente Sev-0 activos, pérdidas de guardado, exploits anti-P2W o regresión crítica móvil/PC.',
    'CERO DESPLIEGUES IRREVERSIBLES: Todo cambio de servidor, tabla económica, evento mundial o cliente debe contar con plan de rollback verificado y Kill Switch remoto operativo antes de salir a producción.',
    'VALIDACIÓN CRUZADA SIN CONTRADICCIÓN: Ningún hotfix o ajuste de Live Ops puede alterar mecánicas, economía, lore o audio en contra de las Biblias 1–6 sin dictamen formal del Comité de Revisión de Biblias.',
  ],
  revisionHistory: [
    {
      version: '0.5',
      date: '2026-Q3',
      authorRole: 'QA Lead & Live Ops Lead',
      summary: 'Revisión técnica inicial de matrices de certificación PC/Tablet/Móvil, pruebas de secuencia en campañas y protocolo base de entorno PTR.',
      affectedBibles: ['PE-MI-1.0', 'PE-TB-1.0', 'Live Ops v1.2.5'],
    },
    {
      version: '1.0',
      date: '2026-12-07',
      authorRole: 'Executive QA Director & Live Operations Director',
      summary: 'Promulgación oficial de QA & LIVE OPERATIONS BIBLE 1.0 (PE-QA-1.0): 50 capítulos, RACI operativo, matriz Sev-0..Sev-3, perfiles PC/Tablet/Móvil, anillos Canary, playbooks de incidentes, DRP, 8 ADR-QA, SOPs y glosario.',
      affectedBibles: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0'],
    },
  ],
};

export const QA_BIBLE_PARTS: readonly QaBiblePartMeta[] = [
  { id: 'qa_part_1_vision_org_triage', numeral: 'Parte I', title: 'Visión, Organización, Estrategia y Ciclo de Bugs', chapterRange: 'Capítulos 1–11' },
  { id: 'qa_part_2_core_qa_platforms', numeral: 'Parte II', title: 'Pruebas Especializadas, Plataformas, Seguridad y Certificación', chapterRange: 'Capítulos 12–28' },
  { id: 'qa_part_3_automation_release_rollouts', numeral: 'Parte III', title: 'Automatización, CI de Calidad, Builds, Releases y Rollback', chapterRange: 'Capítulos 29–34' },
  { id: 'qa_part_4_observability_live_ops', numeral: 'Parte IV', title: 'Observabilidad, KPIs, Eventos, Temporadas, Crisis y Soporte', chapterRange: 'Capítulos 35–43' },
  { id: 'qa_part_5_resilience_evolution_audits', numeral: 'Parte V', title: 'Contingencia, Recuperación ante Desastres, 5 Años y Auditorías', chapterRange: 'Capítulos 44–47' },
  { id: 'qa_part_6_adrs_glossary_sops', numeral: 'Parte VI', title: 'ADRs, Trazabilidad, Glosario Oficial y Apéndices SOP', chapterRange: 'Capítulos 48–50' },
];

export const QA_RACI_MATRIX: readonly QaRaciRow[] = [
  {
    id: 'qraci_01',
    processOrGate: 'Aprobación de Sign-Off QA para Hitos (VS → GM)',
    qa: 'A',
    qe: 'R',
    release: 'R',
    liveOps: 'C',
    backendOnline: 'C',
    devOps: 'C',
    supportCommunity: 'I',
    prodEng: 'R',
  },
  {
    id: 'qraci_02',
    processOrGate: 'Suites Automatizadas, Soak Tests y Gates de CI/CD',
    qa: 'C',
    qe: 'A',
    release: 'C',
    liveOps: 'I',
    backendOnline: 'R',
    devOps: 'R',
    supportCommunity: 'I',
    prodEng: 'R',
  },
  {
    id: 'qraci_03',
    processOrGate: 'Certificación Apple App Store, Google Play y Steam',
    qa: 'R',
    qe: 'C',
    release: 'A',
    liveOps: 'C',
    backendOnline: 'C',
    devOps: 'R',
    supportCommunity: 'I',
    prodEng: 'C',
  },
  {
    id: 'qraci_04',
    processOrGate: 'Despliegue Progresivo (PTR / Canary Rings) y Rollback',
    qa: 'R',
    qe: 'C',
    release: 'A',
    liveOps: 'R',
    backendOnline: 'R',
    devOps: 'R',
    supportCommunity: 'I',
    prodEng: 'C',
  },
  {
    id: 'qraci_05',
    processOrGate: 'Activación de 8 Eventos Mundiales y Rotación de Temporadas',
    qa: 'R',
    qe: 'C',
    release: 'C',
    liveOps: 'A',
    backendOnline: 'R',
    devOps: 'C',
    supportCommunity: 'R',
    prodEng: 'I',
  },
  {
    id: 'qraci_06',
    processOrGate: 'Contención de Incidentes Críticos Sev-0 / Kill Switch',
    qa: 'C',
    qe: 'C',
    release: 'R',
    liveOps: 'R',
    backendOnline: 'A',
    devOps: 'R',
    supportCommunity: 'R',
    prodEng: 'R',
  },
  {
    id: 'qraci_07',
    processOrGate: 'Compensación a Jugadores, Tickets y Restauración de Guardado',
    qa: 'C',
    qe: 'I',
    release: 'I',
    liveOps: 'R',
    backendOnline: 'R',
    devOps: 'I',
    supportCommunity: 'A',
    prodEng: 'I',
  },
  {
    id: 'qraci_08',
    processOrGate: 'Auditorías Trimestrales de Calidad y Simulacros DRP',
    qa: 'A',
    qe: 'R',
    release: 'C',
    liveOps: 'R',
    backendOnline: 'R',
    devOps: 'R',
    supportCommunity: 'C',
    prodEng: 'C',
  },
];

export const BUG_SEVERITY_MATRIX: readonly BugSeverityTier[] = [
  {
    id: 'sev_0',
    severity: 'Sev-0 · Blocker',
    triageSla: '≤ 15 minutos (24/7 en Live)',
    resolutionSla: '≤ 4 horas (Hotfix / Kill Switch)',
    releasePolicy: 'BLOQUEO TOTAL DE BUILD Y CERTIFICADO',
    criteria:
      'Crash de arranque o frecuencia > 0.5%, corrupción o pérdida de SaveData/inventario, exploit duplicador de CR/FL o ventaja P2W, caída de autenticación, vulnerabilidad de seguridad o bloqueo duro de misión principal.',
    studioExamples:
      'Fallo SHA-256 en SaveManager que borra mochila en iOS; duplicación de Créditos en comercio P2P; bloqueo de puerta en Vigía Sur en M-01; fuga de audio del canal de facción tras mutear.',
  },
  {
    id: 'sev_1',
    severity: 'Sev-1 · Crítica',
    triageSla: '≤ 2 horas laborables',
    resolutionSla: '≤ 24–48 horas',
    releasePolicy: 'BLOQUEA RC / GOLD MASTER Y PARCHE MAYOR',
    criteria:
      'Fallo funcional grave sin workaround razonable, caída de FPS > 25% bajo Temporal de Levante en móvil gama media, desincronización de embarcación en co-op o fallo de subtítulos obligatorios de accesibilidad.',
    studioExamples:
      'Memoria > umbral TB-30 tras 90 min de streaming entre Puerto Bahía y Pinar; vehículo atascado permanentemente en geometría costera; radio 144.8 MHz sin ducking en diálogo crítico.',
  },
  {
    id: 'sev_2',
    severity: 'Sev-2 · Mayor',
    triageSla: '≤ 1 día laborable',
    resolutionSla: 'Dentro del Sprint / Máx. 2 semanas',
    releasePolicy: 'PERMITIDA SOLO CON WAIVER FORMAL EXCEPCIONAL EN BETA; 0 EN GM PARA CORE',
    criteria:
      'Error funcional con workaround aceptable, anomalía visual clara de LOD/Z-fighting en clima extremo, desajuste menor de traducción/texto cortado en tablet o colisión no crítica.',
    studioExamples:
      'Texto de descripción de barco ligeramente truncado en alemán en 4:3 Tablet; sombra parpadeante en faro distante al amanecer; icono de receta secundario desalineado 4px.',
  },
  {
    id: 'sev_3',
    severity: 'Sev-3 · Menor',
    triageSla: '≤ 3 días laborables',
    resolutionSla: 'Backlog priorizado de pulido / Parche ordinario',
    releasePolicy: 'NO BLOQUEANTE · PERMITIDA EN RELEASE CON SEGUIMIENTO DE PULIDO',
    criteria:
      'Imperfección cosmética mínima, micro-inconsistencia de animación periférica o errata menor que no afecta comprensión ni experiencia de juego.',
    studioExamples:
      'Decal de espuma de oleaje levemente estirado en roca aislada; retraso de 80ms en animación secundaria de mochila al cerrar menú; tilde faltante en entrada opcional de códice.',
  },
];

export const QA_CHAPTERS_PART_1: readonly QaLiveOpsChapter[] = [
  {
    id: 'qa_01',
    number: 1,
    code: 'QA-01',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Visión de QA y Live Operations',
    ownerRole: 'Executive QA Director & Live Operations Director',
    objectives: [
      'Garantizar que PROJECT ESTRECHO mantenga calidad AAA estable desde el prototipo hasta su quinto año de operación continua sin comprometer la integridad del mundo ni la confianza del jugador.',
      'Unificar el aseguramiento preventivo en desarrollo con la operación resiliente en producción bajo un único continuo de ingeniería de fiabilidad.',
    ],
    responsibilities: [
      'Executive QA Director establece la estrategia maestra de verificación transversal en PC, Tablet y Móvil.',
      'Live Operations Director gobierna la salud operativa del servicio en vivo, ciclos estacionales y continuidad de experiencia post-lanzamiento.',
    ],
    processes: [
      'Integración temprana ("Shift-Left") de QA desde la definición de requisitos hasta la telemetría en producción.',
      'Retroalimentación cerrada: cada incidente reportado por soporte o comunidad genera una prueba automatizada de regresión permanente.',
    ],
    mandatoryStandards: [
      'Cero lanzamientos o parches Live sin validación previa documentada en matriz multiplataforma.',
      'La estabilidad técnica, la paridad anti-P2W y la reversibilidad prevalecen sobre fechas comerciales tácticas.',
    ],
    metrics: [
      'Disponibilidad global del servicio ≥ 99.90% anual.',
      'Crash-Free Sessions ≥ 99.7% en PC y ≥ 99.5% en Móvil/Tablet.',
    ],
    risks: 'Tratar QA y Live Operations como silos separados donde QA solo detecta fallos al final y Live Ops apaga fuegos reactivamente.',
    mitigationStrategies: 'Embebido de Quality Engineers en squads de desarrollo y rotación controlada entre QA de certificación y Live Ops QA.',
    approvalCriteria: [
      'Aprobación formal por el Comité de Revisión de Biblias y alineación verificada con PE-PR-1.0 y PE-MI-1.0.',
    ],
    practicalExamples: [
      'Al diseñarse una nueva ruta de contrabando marítimo para Año 1 (Gibraltar), QA participa en la revisión de whitebox antes de modelar costa definitiva.',
    ],
    bibleIntegrations: [
      'MASTER INDEX 1.0 (Precedencia #7) · Production Bible 1.0 (PR-01, PR-43) · Game Design Bible 1.0.',
    ],
    crossReferences: ['QA-02', 'QA-04', 'QA-05', 'QA-46', 'QA-48'],
    diagramAscii: `
[Shift-Left Preprod] ──▶ [CI Quality Gates] ──▶ [Certificación Multiplataforma] ──▶ [Canary / PTR] ──▶ [Live Ops 24/7 + Telemetría]
         ▲                                                                                                        │
         └────────────────────────── Regresión Automatizada desde Incidentes Reales ──────────────────────────────┘
`.trim(),
  },
  {
    id: 'qa_02',
    number: 2,
    code: 'QA-02',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Filosofía de calidad',
    ownerRole: 'Executive QA Director & Head of Player Experience',
    objectives: [
      'Arraigar en todo el estudio las 9 leyes de calidad y operación en vivo como norma cultural y criterio técnico diario.',
      'Transformar el rol de QA de mero detector de errores en guardián activo de la prevención y la experiencia del jugador.',
    ],
    responsibilities: [
      'Todos los Leads departamentales aplican la regla de calidad compartida antes de abrir cualquier Pull Request hacia la rama principal.',
      'Head of Player Experience audita que ninguna métrica interna desplace la percepción real del jugador en supervivencia, combate o economía.',
    ],
    processes: [
      'Revisión obligatoria de Definition of Done verificando testabilidad, logs de diagnóstico y reproducibilidad antes de declarar una tarea completada.',
      'Post-mortems sin culpabilización ("Blameless") centrados exclusivamente en fallos de proceso, barreras automáticas o huecos de detección.',
    ],
    mandatoryStandards: [
      'Todo bug registrado exige pasos exactos de reproducción, build hash, plataforma, evidencia visual/log y semilla/estado.',
      'Prohibido ocultar deuda de calidad mediante etiquetas cosméticas o posposición indefinida de fallos Sev-0/Sev-1.',
    ],
    metrics: [
      'Tasa de Defect Escapados a Producción < 2% en severidades Sev-0/Sev-1.',
      'Porcentaje de incidencias reproducibles al primer intento ≥ 92%.',
    ],
    risks: 'Erosión cultural bajo presión de hitos donde programación o contenido presionan para aceptar builds "suficientemente buenas".',
    mitigationStrategies: 'Derecho de veto explícito recogido en Comité de Biblias y política Cero Crunch Estructural sincronizada con PR-02.',
    approvalCriteria: [
      'Evidencia auditable en tracker de cero merges de alto riesgo sin revisión de calidad ni cobertura de regresión.',
    ],
    practicalExamples: [
      'Un programador que modifica InventoryManager añade junto al cambio sus pruebas unitarias y de atomicidad antes de solicitar revisión a QE.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-02 Reglas anti-crunch) · Technical Bible 1.0 (TB-43 QA Técnico).',
    ],
    crossReferences: ['QA-01', 'QA-03', 'QA-07', 'QA-47'],
  },
  {
    id: 'qa_03',
    number: 3,
    code: 'QA-03',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Objetivos estratégicos',
    ownerRole: 'Executive QA Director & Quality Engineering Director',
    objectives: [
      'Traducir la filosofía de calidad en metas operativas medibles por trimestre para desarrollo previo a lanzamiento y operación de 5 años.',
      'Reducir sistemáticamente el coste de verificación manual mediante automatización inteligente de humo, contratos y regresión.',
    ],
    responsibilities: [
      'Quality Engineering Director fija metas anuales de cobertura automatizada, tiempo de ejecución de suites CI y detección temprana.',
      'Executive QA Director presenta trimestralmente a Dirección el cuadro de mando consolidado de estabilidad, escape de bugs y satisfacción.',
    ],
    processes: [
      'Establecimiento de OKRs trimestrales de calidad alineados con los hitos del Roadmap (VS, Alpha, Beta, PTR, RC, GM, Expansiones 1–4).',
      'Revisión mensual de tendencia de densidad de defectos por módulo del núcleo (los 20 sistemas) y por plataforma.',
    ],
    mandatoryStandards: [
      'Tiempo máximo de feedback de suite Smoke en CI ≤ 15 minutos por commit.',
      'Cero pérdida de progresión o inventario tolerada como objetivo absoluto (0.00% pérdida irreversible tolerada).',
    ],
    metrics: [
      'MTTD (Tiempo Medio de Detección) de incidentes en vivo ≤ 5 minutos.',
      'MTTR (Tiempo Medio de Recuperación) ante fallo crítico ≤ 45 minutos mediante rollback o Kill Switch.',
    ],
    risks: 'Fijar objetivos meramente numéricos (como "cerrar 200 bugs") que incentiven cierres prematuros o fragmentación artificial de tickets.',
    mitigationStrategies: 'Balancear métricas de velocidad con métricas de calidad de cierre (Tasa de Reapertura < 5% y Crash-Free Rate).',
    approvalCriteria: [
      'Cuadro de objetivos estratégicos publicado en cada inicio de trimestre y revisado en Gate correspondiente.',
    ],
    practicalExamples: [
      'Meta de transición Beta → RC: reducir tiempo de prueba manual de regresión de economía P2P de 16 horas/tester a 20 minutos automáticos.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (GDB-43 KPIs) · Production Bible 1.0 (PR-20 a PR-29).',
    ],
    crossReferences: ['QA-01', 'QA-29', 'QA-37', 'QA-46'],
  },
  {
    id: 'qa_04',
    number: 4,
    code: 'QA-04',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Organización del departamento de QA',
    ownerRole: 'Executive QA Director',
    objectives: [
      'Estructurar el departamento de QA en células especializadas capaces de dar servicio simultáneo al desarrollo core, las plataformas móviles/PC y los lanzamientos continuos.',
      'Evitar cuellos de botella mediante combinación equilibrada de QA Embebido en squads y equipos horizontales de Especialidad.',
    ],
    responsibilities: [
      'QA Embedded Leads operan diariamente dentro de Gameplay, Mundo/Streaming, Narrativa/Audio y Economía/UI.',
      'Core Compliance & Hardware Lab Lead gobierna la granja de dispositivos físicos PC, iPad/Android Tablets y Smartphones gama baja/media/alta.',
    ],
    processes: [
      'Modelo híbrido: 60% capacidad embebida en squads de desarrollo + 40% células horizontales (Certificación, Automatización QE, Seguridad/Anti-Cheat, Rendimiento/Soak, Localización/Accesibilidad).',
      'Sincronización diaria de 15 minutos entre QA Leads para escalar bloqueantes transversales.',
    ],
    mandatoryStandards: [
      'Independencia jerárquica: QA reporta a Executive QA Director para proteger la objetividad de los dictámenes Go/No-Go.',
      'Todo miembro de QA dispone de acceso a herramientas de telemetría, logs de SaveManager y consolas de debug en Staging.',
    ],
    metrics: [
      'Ratio saludable de cobertura entre equipos de desarrollo y analistas QA ajustado en hitos críticos.',
      'Utilización ≥ 85% de la granja física de dispositivos en regresiones pre-release.',
    ],
    risks: 'Centralización excesiva que desconecta a QA del contexto del código, o dispersión total que impide mantener estándares comunes de certificación.',
    mitigationStrategies: 'Rotación semestral planificada entre squads embebidos y célula de certificación sin pérdida de conocimiento institucional.',
    approvalCriteria: [
      'Organigrama vigente sin vacantes críticas en células de Certificación, Seguridad y Automatización antes de Alpha.',
    ],
    practicalExamples: [
      'Mientras la célula embebida de Mundo valida un nuevo enclave costero en Pinar, el Lab Horizontal ejecuta batería térmica nocturna en 18 teléfonos reales.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-04, PR-05, PR-08 Estructura de departamentos).',
    ],
    crossReferences: ['QA-05', 'QA-06', 'QA-23', 'QA-25', 'QA-46'],
    diagramAscii: `
                     EXECUTIVE QA DIRECTOR
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
[QA Embebido (60%)]   [Quality Engineering]   [Lab & Especialidades (40%)]
 · Gameplay & Combate  · Suites CI/CD          · Certificación Tiendas
 · Mundo & Streaming   · Bots & Stress         · Granja PC/Tablet/Móvil
 · Narrativa & Audio   · Herramientas QA       · Seguridad / Anti-Cheat
 · Economía & LiveOps                          · LQA & Accesibilidad
`.trim(),
  },
  {
    id: 'qa_05',
    number: 5,
    code: 'QA-05',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Organización de Live Operations',
    ownerRole: 'Live Operations Director & Online Services Director',
    objectives: [
      'Operar el ecosistema vivo de PROJECT ESTRECHO las 24 horas del día en todo el mundo garantizando transiciones limpias de eventos, temporadas, economía y soporte.',
      'Integrar Live Operations, DevOps, Backend, Community Management y Customer Support en un mando unificado de operaciones.',
    ],
    responsibilities: [
      'Live Operations Director aprueba el calendario operativo mensual, configuraciones remotas y acciones correctivas de economía.',
      'Online Services Director y DevOps Director aseguran la capacidad elástica de servidores autoritativos, bases de datos y nodos SFU de voz.',
    ],
    processes: [
      'Estructura de turnos rotativos Follow-the-Sun con guardia activa de Ingeniería Backend, SRE/DevOps, Live Ops Producer y Moderación.',
      'Revisión semanal "Live Readiness Review" cada martes evaluando parches de la semana, rotación de tienda anti-P2W y salud de eventos.',
    ],
    mandatoryStandards: [
      'Cualquier cambio en configuración remota (Remote Config) requiere revisión dual ("Four-Eyes Principle") y prueba previa en Staging.',
      'Ningún evento mundial o rotación estacional se activa sin verificación previa de relojes UTC y zonas horarias.',
    ],
    metrics: [
      'Precisión de activación de eventos programados: 100% dentro de ±30 segundos de ventana UTC.',
      'Tasa de éxito de transacciones de Mercado Global y P2P ≥ 99.98%.',
    ],
    risks: 'Descoordinación entre cambios en el backend, publicación de notas de parche en comunidad y preparación de respuestas en soporte al jugador.',
    mitigationStrategies: 'Tablero único de mando Live Ops con checklist unificado de publicación firmado por DevOps, Release, Support y Community.',
    approvalCriteria: [
      'Cobertura 24/7 probada en PTR antes de GATE-08 Lanzamiento Mundial.',
    ],
    practicalExamples: [
      'Al iniciarse el Temporal de Levante global, el Centro de Operaciones Live monitoriza simultáneamente carga de física meteorológica, colas de login y picos de tickets.',
    ],
    bibleIntegrations: [
      'Live Operations Master Plan v1.2.5 · Production Bible 1.0 (PR-30 a PR-33).',
    ],
    crossReferences: ['QA-04', 'QA-06', 'QA-38', 'QA-39', 'QA-40', 'QA-41'],
  },
  {
    id: 'qa_06',
    number: 6,
    code: 'QA-06',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Roles y responsabilidades',
    ownerRole: 'Executive QA Director & Live Operations Director',
    objectives: [
      'Eliminar toda zona gris de autoridad entre QA, Quality Engineering, Release Management, DevOps, Backend, Soporte y Comunidad.',
      'Aplicar la regla de Accountable único recogida en la Matriz RACI de PE-QA-1.0.',
    ],
    responsibilities: [
      'Executive QA Director: autoridad última de Sign-Off de calidad de producto.',
      'Quality Engineering Director: arquitectura de automatización, marcos de pruebas y estabilidad del pipeline de validación.',
      'Release Manager: gobierno de ramas de entrega, notas de versión, certificación en tiendas y anillos de despliegue.',
      'Live Operations Director & Online Services Director: operación continua, temporadas, eventos y salud de servicios online.',
      'DevOps Director & Backend Lead: infraestructura cloud, observabilidad, copias de seguridad, seguridad perimetral y DRP.',
      'Head of Player Experience: voz del jugador, soporte técnico, restauración ética de cuentas y comunicación transparente.',
    ],
    processes: [
      'Mantenimiento trimestral de la Matriz RACI operativa frente a nuevas herramientas o expansión de plataformas.',
      'Asignación explícita de Comandante de Incidentes (IC) rotativo en guardias de producción.',
    ],
    mandatoryStandards: [
      'En incidentes críticos Sev-0, el Comandante de Incidentes asume autoridad operativa inmediata por encima de jerarquías habituales hasta restaurar el servicio.',
    ],
    metrics: [
      '0% de incidentes con escalado ambiguo > 10 minutos por duda de propietario.',
    ],
    risks: 'Solapamiento entre Release Manager y DevOps durante despliegues de emergencia o difusión de responsabilidad entre QA manual y QE.',
    mitigationStrategies: 'Contratos claros en RACI: QE posee el código de prueba y CI; QA posee la exploración, validación de experiencia y Sign-Off; Release posee el botón de publicación.',
    approvalCriteria: [
      'Firma de RACI por todos los directores de área implicados.',
    ],
    practicalExamples: [
      'Ante un fallo en Mercado Global, Backend Lead ejecuta mitigación en servidor, QA verifica en Staging la corrección, Release valida el parche y Player Experience informa a los afectados.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-06 y STUDIO_RACI_MATRIX) · MASTER INDEX 1.0.',
    ],
    crossReferences: ['QA-04', 'QA-05', 'QA-32', 'QA-40'],
  },
  {
    id: 'qa_07',
    number: 7,
    code: 'QA-07',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Estrategia general de pruebas',
    ownerRole: 'Executive QA Director & Quality Engineering Director',
    objectives: [
      'Definir una pirámide de pruebas multi-capa adaptada a un mundo abierto de supervivencia con persistencia atómica, economía viva y paridad PC/Tablet/Móvil.',
      'Optimizar esfuerzo combinando automatización determinista con exploración humana de jugabilidad, atmósfera y explotación emergente.',
    ],
    responsibilities: [
      'Programación + QE construyen la base de pruebas unitarias e integración sobre los 20 gestores desacoplados.',
      'QA Analistas ejecutan pruebas exploratorias, de sesión, de secuencia narrativa y verificación multiplataforma real.',
    ],
    processes: [
      'Pirámide en 5 niveles: (1) Unit Tests de lógica pura & EventBus, (2) Integration Tests de Save/DataManager/Economía, (3) Automated Soak/Performance Bots en escena headless, (4) Regression & Compatibility Suites en dispositivos reales, (5) Exploratory & PTR Live Testing.',
      'Matrices basadas en riesgo: mayor densidad de pruebas donde converge pérdida de datos, dinero/CR/FL o progresión.',
    ],
    mandatoryStandards: [
      'Prohibido depender únicamente de pruebas manuales para validar integridad de guardado, tablas DataManager o balanceo anti-P2W.',
      'Toda funcionalidad nueva requiere plan de pruebas ("Test Plan") revisado antes de terminar implementación.',
    ],
    metrics: [
      'Distribución objetivo de verificación: ≥ 70% automatizable en regresiones técnicas + 30% exploratorio/UX humano de alto valor.',
    ],
    risks: 'Pirámide invertida (cono de helado) donde casi toda la detección recae en clics manuales repetitivos que se rompen en cada build.',
    mitigationStrategies: 'Bloqueo de deuda en automatización: si un bug se escapa por segunda vez, su ticket exige test automatizado adjunto para poder cerrarse.',
    approvalCriteria: [
      'Cobertura completa de los 20 gestores del núcleo verificada antes de Alpha y mantenida en todo parche.',
    ],
    practicalExamples: [
      'La lógica de impuestos del 5% y topes de reputación de FactionEconomyManager se verifica en <2s vía unit tests en cada commit, mientras QA explora rutas creativas de saqueo en puerto.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (TB-43, TB-49 Matriz 20 Sistemas) · Game Design Bible 1.0.',
    ],
    crossReferences: ['QA-12', 'QA-13', 'QA-14', 'QA-29', 'QA-30'],
    diagramAscii: `
                /\         [5] Exploratory, UX & PTR Human Playtests
               /  \        [4] Real-Device PC/Tablet/Mobile Compatibility
              /────\       [3] Automated Soak, Perf & Netcode Bots
             /──────\      [2] Integration (DataManager, Save, Economy, Quests)
            /────────\     [1] Unit Tests & EventBus Contract Checks (Fast CI)
`.trim(),
  },
  {
    id: 'qa_08',
    number: 8,
    code: 'QA-08',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Clasificación de incidencias',
    ownerRole: 'QA Operations Lead',
    objectives: [
      'Establecer una taxonomía única, inequívoca y analizable para todos los defectos detectados internamente, en PTR o reportados por jugadores.',
      'Permitir analítica precisa por sistema, plataforma, causa raíz y origen de fase.',
    ],
    responsibilities: [
      'Todo autor de ticket clasifica obligatoriamente tipo, componente del núcleo, plataforma, severidad, prioridad y fase de detección.',
      'QA Operations Lead audita semanalmente la higiene taxonómica evitando etiquetas genéricas ("Otros", "Varios").',
    ],
    processes: [
      'Taxonomía en 6 ejes: Tipo (Crash, Funcional, Red, Persistencia, Rendimiento, Arte/VFX, Audio/Radio, UI/UX, LQA, Seguridad/Exploit), Área de Sistema (20 gestores o Infra Live), Plataforma, Severidad, Prioridad y Causa Raíz post-cierre.',
      'Diferenciación clara entre Defecto (desviación respecto a Biblia aprobada), Cambio de Diseño (va al Comité) y Mejora.',
    ],
    mandatoryStandards: [
      'Formato estricto de título: [AREA][PLATAFORMA] Descripción concisa del fallo y condición observable.',
      'Prohibido mezclar múltiples fallos independientes en un solo ticket.',
    ],
    metrics: [
      'Tasa de tickets devueltos por información incompleta o mala clasificación < 4%.',
    ],
    risks: 'Taxonomía caótica que impide descubrir qué sistemas concentran fallos reales antes de Certificación.',
    mitigationStrategies: 'Campos obligatorios validados por el tracker y plantillas preconfiguradas por plataforma y departamento.',
    approvalCriteria: [
      '100% de los bugs activos mapeados a un componente oficial del núcleo o servicio online.',
    ],
    practicalExamples: [
      '[SAVE][IOS] Corrupción parcial de ranura al cerrar app durante guardado en muelle de Puerto Bahía -> Área: SaveManager · Tipo: Persistencia · Sev-0.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (20 Gestores) · Production Bible 1.0 (PR-50 Convenciones).',
    ],
    crossReferences: ['QA-09', 'QA-10', 'QA-11', 'QA-37'],
  },
  {
    id: 'qa_09',
    number: 9,
    code: 'QA-09',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Ciclo de vida de un bug',
    ownerRole: 'QA Operations Lead & Engineering Leads',
    objectives: [
      'Definir el flujo completo de estados desde el descubrimiento hasta la verificación final en build limpia y archivo.',
      'Impedir cierres silenciosos ("Closed without fix verification") sin validación cruzada en plataforma afectada.',
    ],
    responsibilities: [
      'QA detecta, aísla pasos mínimos de reproducción y asigna a Triage.',
      'Triage Board confirma severidad y asigna propietario técnico.',
      'Ingeniería/Arte/Audio implementa solución enlazando commit y notas de verificación.',
      'QA verifica la reparación exactamente en la build objetivo y todas las plataformas hermanas afectadas antes de cerrar.',
    ],
    processes: [
      'Máquina de estados estricta: Nuevo → En Triage → Abierto/Asignado → En Progreso → Resuelto (Requiere Verificación) → Verificado/Cerrado | Reabierto | Diferido (Aprobado).',
      'Regla de cierre: el desarrollador que corrige nunca puede marcar un bug como "Cerrado"; solo pasa a "Resuelto" para validación independiente de QA.',
    ],
    mandatoryStandards: [
      'Cada ticket en estado "Resuelto" debe incluir commit hash, explicación de causa raíz y rango de pruebas ejecutadas.',
      'Si falla en verificación, pasa inmediatamente a "Reabierto" aumentando su bandera de atención en el siguiente Triage.',
    ],
    metrics: [
      'Tasa de Reapertura < 5%.',
      'Tiempo medio en estado "Resuelto sin Verificar" < 48 horas.',
    ],
    risks: 'Tickets zombies acumulados en "Resuelto" que en realidad nunca arreglaron el problema en móvil o tablet.',
    mitigationStrategies: 'Alertas automáticas de envejecimiento y exigencia de verificación multiplataforma antes de pasar a RC.',
    approvalCriteria: [
      'Flujo automatizado en herramienta de seguimiento bloqueando transiciones ilegales de estado.',
    ],
    practicalExamples: [
      'Un bug de colisión en muelle corregido en PC pasa a "Resuelto"; QA verifica en PC y Android antes de cerrarlo al confirmar que el LOD móvil tampoco genera hueco.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-18 Gestión de incidencias, PR-42 CI/CD).',
    ],
    crossReferences: ['QA-08', 'QA-10', 'QA-11', 'QA-31'],
    diagramAscii: `
[Nuevo] ──▶ [Triage] ──▶ [Abierto/Asignado] ──▶ [En Progreso] ──▶ [Resuelto (Commit+Notas)]
               │                                                          │
               ▼                                                          ▼
        [Duplicado /                                              [Verificación QA
         No Bug / Diferido*]                                      Multiplataforma]
                                                                     │         │
                                                                 Pasa│         │Falla
                                                                     ▼         ▼
                                                                [Cerrado]  [Reabierto]
`.trim(),
  },
  {
    id: 'qa_10',
    number: 10,
    code: 'QA-10',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Gestión del backlog de errores',
    ownerRole: 'QA Operations Lead & Senior Producer',
    objectives: [
      'Mantener el backlog de defectos limpio, saneado y libre de acumulación crónica que distorsione el estado real del proyecto.',
      'Establecer cadencia de Triage diario/semanal y política de Presupuesto Bug Zero.',
    ],
    responsibilities: [
      'Triage Committee (QA Lead, Technical Producer, Design/Eng Lead) se reúne diariamente desde Beta y 3 veces por semana antes de Beta.',
      'Senior Producer aplica los frenos de Presupuesto Bug Zero cuando un equipo excede su umbral de defectos pendientes.',
    ],
    processes: [
      'Limpieza trimestral de tickets obsoletos ("Grooming") tras confirmar en build actual si el fallo sigue vigente.',
      'Política "Fix Before Feature": si un squad supera 3 bugs Sev-1 o 15 Sev-2 abiertos por persona técnica, se pausa trabajo en nuevas funcionalidades hasta sanear.',
    ],
    mandatoryStandards: [
      'Prohibido diferir fallos Sev-0 bajo ningún concepto.',
      'Todo diferimiento de Sev-1 en fases tempranas debe tener fecha de revisión vinculada a la entrada del siguiente Gate.',
    ],
    metrics: [
      'Deuda neta de bugs (Abiertos - Cerrados) negativa sostenida en transición Alpha → Beta → RC.',
      'Antigüedad media de bugs Sev-1 abiertos < 5 días.',
    ],
    risks: 'Acumular cientos de bugs antiguos sin verificar ("Quiebra de QA") hasta perder visibilidad del riesgo real de lanzamiento.',
    mitigationStrategies: 'Auditorías quincenales de backlog y caducidad automática de revisión cada 30 días para bugs Sev-3 sin movimiento.',
    approvalCriteria: [
      '0 bugs Sev-0 y ≤ umbral aprobado de Sev-1 para superar GATE-03/04 y 0 Sev-0/Sev-1 para GATE-06 RC.',
    ],
    practicalExamples: [
      'Al superar 12 fallos Sev-1 en física de embarcaciones antes de Alpha, se activa semana de estabilización suspendiendo prototipos de nuevas islas.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-15 Alcance, PR-18 Incidencias, PR-43 Calidad).',
    ],
    crossReferences: ['QA-08', 'QA-09', 'QA-11', 'QA-47'],
  },
  {
    id: 'qa_11',
    number: 11,
    code: 'QA-11',
    partId: 'qa_part_1_vision_org_triage',
    title: 'Criterios de severidad y prioridad',
    ownerRole: 'QA Operations Lead & Executive QA Director',
    objectives: [
      'Separar objetivamente la Severidad (impacto técnico o de experiencia en el jugador) de la Prioridad (urgencia de negocio o ventana de hito/parche).',
      'Aplicar la Matriz Sev-0 a Sev-3 de forma uniforme en todos los departamentos y estudios externos.',
    ],
    responsibilities: [
      'QA determina de forma objetiva la Severidad basándose en la matriz oficial.',
      'Triage Board junto a Producción/Live Ops asigna la Prioridad (P0 Inmediata, P1 Hito Actual, P2 Siguiente Sprint, P3 Backlog).',
    ],
    processes: [
      'Evaluación estandarizada considerando frecuencia de aparición, reversibilidad del daño al jugador, existencia de workaround y alcance multiplataforma.',
      'Escalamiento automático a Sev-0 de cualquier brecha de seguridad, pérdida de moneda/inventario o ruptura de la promesa anti-P2W.',
    ],
    mandatoryStandards: [
      'Todo bug de economía o tienda que otorgue ventaja estadística pagada se clasifica automáticamente como Sev-0 por violación fundacional de PE-GDB-1.0.',
      'La prioridad nunca puede rebajar la severidad técnica registrada.',
    ],
    metrics: [
      'Consistencia inter-analistas en clasificación de severidad ≥ 95% en auditorías de Triage.',
    ],
    risks: 'Inflación de severidades (marcar todo como crítico) o rebaja artificial de severidades para cumplir falsamente requisitos de un hito.',
    mitigationStrategies: 'Reglas binarias en la Matriz BUG_SEVERITY_MATRIX auditadas por Executive QA Director antes de cada Gate.',
    approvalCriteria: [
      'Cero discrepancias sin resolver sobre clasificación Sev-0/Sev-1 en actas de Triage pre-release.',
    ],
    practicalExamples: [
      'Un error tipográfico en el nombre de una edición en la pantalla de compra tiene Severidad baja (Sev-3) pero Prioridad P0 antes de salir a certificación legal de tienda.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (Anti-P2W) · Production Bible 1.0 (Gates).',
    ],
    crossReferences: ['QA-08', 'QA-09', 'QA-10', 'QA-28', 'QA-40'],
  },
  {
    id: 'qa_12',
    number: 12,
    code: 'QA-12',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas funcionales',
    ownerRole: 'Gameplay & Feature QA Leads',
    objectives: [
      'Verificar que cada sistema, mecánica, misión, diálogo, receta, vehículo, edificio e interfaz cumple punto por punto lo especificado en GDB 1.0 y NB 1.0.',
      'Validar casos límite, entradas inválidas y secuencias no lineales de jugador en mundo abierto.',
    ],
    responsibilities: [
      'Squad QA diseña suites de casos de prueba (TC_) derivadas de criterios de aceptación funcionales.',
      'Narrative & Economy QA validan respectivamente ramificaciones de las 50 misiones y todas las reglas de comercio, crafteo y Pase del Estrecho.',
    ],
    processes: [
      'Pruebas positivas, negativas y de frontera ("Boundary Testing") sobre inventario lleno, energía en 0, clima extremo, combate simultáneo y navegación.',
      'Pruebas de Sequence Breaking en misiones: llegar antes a un enclave, matar o ignorar un PNJ opcional, desconectar durante diálogo.',
    ],
    mandatoryStandards: [
      'Ninguna característica puede pasar a Alpha/Beta sin ejecución completa de su plan funcional en al menos PC y un dispositivo táctil.',
      'Todos los flujos de tienda y comercio P2P exigen doble validación contra exploits de duplicación o cancelación.',
    ],
    metrics: [
      'Tasa de cobertura funcional ejecutada sobre requisitos de hito = 100%.',
      'Pass Rate funcional requerido en RC ≥ 99.5% (100% en flujos críticos).',
    ],
    risks: 'Probar únicamente el "camino feliz" ignorando cómo los jugadores rompen secuencias al combinar vehículos, construcción y clima dinámico.',
    mitigationStrategies: 'Listas de verificación combinatorias obligatorias (ej. probar crafteo + combate + lluvia fuerte + transición día/noche).',
    approvalCriteria: [
      '100% de misiones principales y bucles centrales jugables de principio a fin sin softlocks.',
    ],
    practicalExamples: [
      'TC_QUEST_SB_014: destruir o desmontar la fogata del campamento justo después de recibir el objetivo de descanso nocturno; el sistema debe permitir reconstruir o reasignar marcador sin bloquear M-04.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (Supervivencia, Combate, Crafteo) · Narrative Bible 1.0 (M-01..M-50).',
    ],
    crossReferences: ['QA-07', 'QA-13', 'QA-14', 'QA-21'],
  },
  {
    id: 'qa_13',
    number: 13,
    code: 'QA-13',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de integración',
    ownerRole: 'Quality Engineering Director & Core Systems QA Lead',
    objectives: [
      'Garantizar la correcta interacción entre los 20 gestores desacoplados a través de EventBus, ServiceRegistry y colas diferidas sin condiciones de carrera ni dependencias circulares.',
      'Verificar la cadena completa cliente ↔ servidor ↔ base de datos ↔ servicios externos (tiendas, telemetría, SFU).',
    ],
    responsibilities: [
      'QE escribe arneses de prueba de integración entre pares/grupos de gestores (p. ej. WeatherManager -> DayNightManager -> AIManager -> AudioManager).',
      'Backend QA valida contratos API, idempotencia de compras y sincronización de estado entre cliente Unity y servicios cloud.',
    ],
    processes: [
      'Pruebas de contrato sobre eventos tipados y orden de inicialización en 4 fases (Foundation → Platform → Simulation → Domain).',
      'Simulación de fallos parciales en integraciones externas (timeout de pasarela de pago, latencia en servicio de reputación, pérdida temporal de cola de telemetría).',
    ],
    mandatoryStandards: [
      'Prohibido aprobar integraciones donde un fallo en LiveOpsManager o telemetría bloquee el ciclo de arranque local o el guardado offline/atómico.',
      'Todo cambio de esquema en DataManager dispara suite de integridad referencial entre catálogos.',
    ],
    metrics: [
      'Cobertura de contratos críticos entre los 20 gestores = 100%.',
      '0 dependencias circulares detectadas en grafos .asmdef y runtime.',
    ],
    risks: 'Cada gestor funciona aislado en sus unit tests, pero el encadenamiento de eventos diferidos en fin de frame provoca duplicaciones o estados inconsistentes.',
    mitigationStrategies: 'Pruebas de integración deterministas multi-frame en headless runner en cada Merge Request.',
    approvalCriteria: [
      'Suite completa de integración de las 4 fases ejecutando en verde antes de cualquier promoción de rama.',
    ],
    practicalExamples: [
      'Verificar que al activarse el evento mundial Temporal de Levante en LiveOpsManager, WeatherManager cambia oleaje Beaufort, AudioManager aplica el perfil SIM de tormenta sin saturar voces y las embarcaciones ajustan deriva sin desync.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (EventBus, ServiceRegistry, Fases 0–3, TB-49).',
    ],
    crossReferences: ['QA-07', 'QA-12', 'QA-19', 'QA-21', 'QA-29'],
  },
  {
    id: 'qa_14',
    number: 14,
    code: 'QA-14',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de regresión',
    ownerRole: 'QA Operations Lead & Release Manager',
    objectives: [
      'Asegurar que correcciones de bugs, nuevos eventos, temporadas o expansiones no rompan funcionalidades previas ya certificadas.',
      'Mantener la retrocompatibilidad completa de partidas y progresos heredados de versiones anteriores (Año 0 → Año 5).',
    ],
    responsibilities: [
      'QA mantiene baterías de regresión divididas en Smoke (30 min), Core Regression (4 h) y Full Release Regression (48 h multiplataforma).',
      'QE automatiza progresivamente los casos estables para liberar horas de exploración en contenido nuevo.',
    ],
    processes: [
      'Regresión dirigida basada en análisis de impacto de archivos modificados en cada Pull Request.',
      'Regresión completa multiplataforma obligatoria antes de PTR, RC y cada parche de temporada o expansión anual.',
    ],
    mandatoryStandards: [
      'Todo bug Sev-0 o Sev-1 resuelto incorpora obligatoriamente su caso de prueba a la suite de regresión permanente.',
      'Prohibido recortar la suite de regresión de guardado/economía bajo presión de calendario.',
    ],
    metrics: [
      'Tasa de regresiones introducidas por parche en producción < 1.5%.',
      'Porcentaje de la batería Core Regression automatizada ≥ 65% en Lanzamiento y ≥ 80% en Año 2.',
    ],
    risks: 'Parches rápidos de Live Ops o hotfixes urgentes que solucionan un bug menor pero rompen progresión antigua o rendimiento móvil.',
    mitigationStrategies: 'Ejecución automática de Smoke + Save Migration Regression obligatoria incluso para hotfixes de emergencia.',
    approvalCriteria: [
      'Informe completo de regresión firmado por QA Lead sin fallos bloqueantes antes de generar build candidato a tienda.',
    ],
    practicalExamples: [
      'Antes de publicar Año 2 (Aeropuerto), una partida real guardada en v1.0.0 se carga y completa misiones y comercio sin perder cosméticos ni reputación acumulada.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Migración de SaveData) · Production Bible 1.0 (PR-26, PR-27).',
    ],
    crossReferences: ['QA-12', 'QA-21', 'QA-29', 'QA-32'],
  },
  {
    id: 'qa_15',
    number: 15,
    code: 'QA-15',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de rendimiento',
    ownerRole: 'Performance QA Lead & Technical Audio/Art Directors',
    objectives: [
      'Validar de forma continua los presupuestos de frame-time, CPU, GPU, memoria RAM/VRAM, draw calls, canales de audio y ancho de banda fijados en TB-30 y AU.',
      'Detectar regresiones de rendimiento en el mismo sprint en que se introducen mediante telemetría automatizada en hardware de referencia.',
    ],
    responsibilities: [
      'Performance QA ejecuta recorridos ("Flythroughs" y escenarios de combate/oleaje) automatizados en perfiles de referencia PC, Tablet y Móvil.',
      'Technical Producer bloquea cualquier hito que exceda el presupuesto de memoria o caiga por debajo del suelo de FPS objetivo.',
    ],
    processes: [
      'Benchmark nocturno automatizado comparando cada build contra la línea base de la semana anterior en los 4 peores escenarios (puerto congestionado, tormenta Beaufort alta, combate nocturno de facciones, bosque con streaming).',
      'Captura automática de trazas Profiler ante cualquier desviación > 8% en frame-time o > 5% en RAM.',
    ],
    mandatoryStandards: [
      'PC Objetivo: ≥ 60 FPS sostenidos (p99 frame-time ≤ 20 ms) en perfil Alto recomendado y estables en mínimo.',
      'Móvil Gama Media Objetivo: ≥ 30 FPS sostenidos sin thermal throttling severo tras 45 minutos, respetando techo de RAM y 8 canales de audio protegidos.',
    ],
    metrics: [
      'Percentil 99 de frame-time, picos de GC Allocation (< 0 KB/frame en bucle caliente), uso máximo de VRAM/RAM y draw calls por bioma.',
    ],
    risks: 'Degradación gradual ("death by a thousand cuts") por acumulación de shaders, partículas VFX, Audio Buses o assets de temporadas.',
    mitigationStrategies: 'Presupuestos duros automatizados en CI (QA-30) que alertan al instante si una escena o paquete Addressable cruza su cuota.',
    approvalCriteria: [
      'Informes nocturnos en verde durante 7 días consecutivos en las 3 familias de hardware antes de cerrar Alpha, Beta y RC.',
    ],
    practicalExamples: [
      'Si un nuevo pack cosmético de barco añade 45 draw calls extra en vista lejana, el benchmark nocturno bloquea su integración hasta reducir LODs conforme a PE-AB-1.0.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (TB-30 Presupuestos) · Art Bible 1.0 (LODs) · Audio Bible 1.0 (8 Canales móviles).',
    ],
    crossReferences: ['QA-16', 'QA-18', 'QA-23', 'QA-24', 'QA-25', 'QA-30'],
  },
  {
    id: 'qa_16',
    number: 16,
    code: 'QA-16',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de estrés',
    ownerRole: 'Performance & Backend QA Leads',
    objectives: [
      'Someter cliente y servidores autoritativos a condiciones límite más allá de la operación normal para identificar puntos de rotura, cuellos de botella ocultos y degradación elegante.',
      'Verificar qué ocurre cuando concurrencia, físicas, audio, meteorología e inventario trabajan al extremo.',
    ],
    responsibilities: [
      'Backend & QE diseñan bots masivos que saturan combate simultáneo, creación de barricadas, peticiones de Mercado Global y tormentas simultáneas.',
      'Client Perf QA fuerza saturación deliberada de VRAM, desconexiones intermitentes de red y límites extremos de partículas/proyectiles.',
    ],
    processes: [
      'Pruebas de picos súbitos ("Spike Testing") al 250% de la concurrencia prevista en eventos mundiales y aperturas de expansión.',
      'Pruebas de degradación controlada: verificar que ante sobrecarga extrema el sistema activa backpressure/colas limpias y nunca corrompe inventario ni cae en cascada.',
    ],
    mandatoryStandards: [
      'Bajo sobrecarga extrema del 200%, el servidor debe degradar latencia no crítica o activar cola de acceso ordenada manteniendo integridad total de transacciones y guardados.',
      'Prohibido que una avalancha de colisiones o VFX en cliente provoque cierre abrupto ("OOM Crash").',
    ],
    metrics: [
      'Factor de ruptura verificado ≥ 2.5× concurrencia esperada en lanzamiento y eventos pico.',
      'Tiempo de recuperación del clúster tras cesar pico de estrés ≤ 2 minutos.',
    ],
    risks: 'Servicios dependientes (base de datos económica, broker de voz SFU, CDN) que funcionan al 80% de carga y colapsan de golpe al 105% en el minuto 1 de lanzamiento.',
    mitigationStrategies: 'Pruebas trimestrales de caos controlado ("Chaos/GameDay") en Staging clonado a escala real.',
    approvalCriteria: [
      'Informe de estrés con margen ≥ 2.5× validado antes de GATE-05 PTR y antes de cada expansión anual.',
    ],
    practicalExamples: [
      'Simulación de 15.000 peticiones simultáneas de listado/compra en Mercado Global durante el primer minuto del Festival del Puerto sin bloqueos de base de datos ni doble cobro de CR/FL.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Red autoritativa y escalado) · Live Operations v1.2.5.',
    ],
    crossReferences: ['QA-15', 'QA-17', 'QA-18', 'QA-19', 'QA-45'],
  },
  {
    id: 'qa_17',
    number: 17,
    code: 'QA-17',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de carga',
    ownerRole: 'Online Services Director & Quality Engineering Director',
    objectives: [
      'Modelar y ejecutar perfiles realistas de tráfico diario, transiciones entre biomas, emparejamiento, comercio P2P, voz de proximidad y sincronización horaria de eventos.',
      'Validar capacidad económica y latencia de servidores regionales antes de exponerlos al público.',
    ],
    responsibilities: [
      'QE y DevOps generan tráfico sintético realista que reproduce distribución de jugadores PC/Tablet/Móvil, densidad de inventario y ciclos día/noche.',
      'Online Services Director dimensiona instancias y autoescalado basándose en curvas reales medidas en Staging.',
    ],
    processes: [
      'Ejecución de perfiles sostenidos al 100%–125% de DAU/CCU proyectados durante ventanas de 4 a 12 horas.',
      'Medición de latencia p50/p95/p99 de RPCs autoritativos, consultas de subastas, login cross-platform y descarga CDN de Addressables.',
    ],
    mandatoryStandards: [
      'Latencia servidor autoritativo p95 ≤ 45 ms dentro de región objetivo; operaciones de tienda y guardado p99 ≤ 250 ms.',
      'Autoescalado verificado activándose por debajo del 65% de saturación de CPU/Memoria en nodos de juego.',
    ],
    metrics: [
      'Throughput sostenido de peticiones/seg, tasa de errores HTTP/RPC (< 0.01%) y coste por jugador concurrente dentro de presupuesto.',
    ],
    risks: 'Probar con tráfico artificial uniforme que no refleja picos reales (todos los jugadores entrando a la vez al sonar la alerta de Operación Gibraltar).',
    mitigationStrategies: 'Modelos de carga con "Thundering Herd" y sincronización de tormentas/eventos basada en datos históricos de PTR.',
    approvalCriteria: [
      'Curva de carga aprobada sin cuello de botella de I/O, conexiones BD ni límites de CDN.',
    ],
    practicalExamples: [
      'Ensayo de carga previo a Navidad simulando apertura masiva simultánea de recompensas gratuitas y envío de regalos en 3 continentes sin degradar combate co-op.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Arquitectura Online) · Production Bible 1.0 (PR-28 Lanzamiento Mundial).',
    ],
    crossReferences: ['QA-16', 'QA-18', 'QA-19', 'QA-35', 'QA-41'],
  },
];
