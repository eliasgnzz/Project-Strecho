import { StudioManualChapter } from './types';

export const SM_CHAPTERS_PART_2: readonly StudioManualChapter[] = [
  {
    id: 'sm_18',
    number: 18,
    code: 'SM-18',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Formación continua',
    ownerRole: 'Director de RRHH & Directores de Disciplina',
    objectives: [
      'Asegurar la actualización constante de competencias técnicas, artísticas, de diseño, audio, liderazgo y QA para sostener excelencia competitiva durante diez años.',
    ],
    principles: [
      'Un estudio que no dedica tiempo formal a aprender queda obsoleto a los tres años de lanzar su primer juego.',
    ],
    mandatoryRules: [
      'Cada persona dispone de un presupuesto anual de formación y un bloque mínimo protegido equivalente a 4 horas mensuales dentro de su jornada.',
    ],
    responsibilities: [
      'RRHH y Directores de Disciplina acuerdan itinerarios formativos ligados al Plan Individual de Desarrollo ("IDP") revisado semestralmente.',
    ],
    processes: [
      'Planificación anual de formación: GDC/conferencias, licencias de cursos especializados, talleres internos interdepartamentales y revisión posterior ("Learn & Share").',
    ],
    standards: [
      'Quien asiste a congreso o curso financiado por el estudio comparte un resumen práctico de 30 minutos con su disciplina en las 3 semanas siguientes.',
    ],
    risks: 'Dejar la formación subordinada a "cuando sobre tiempo libre", lo que en producción significa nunca.',
    mitigationStrategies: 'Contabilizar la franja formativa dentro del 25% reservado fuera del 75% de carga directa productiva (`PE-PR-1.0`).',
    complianceCriteria: [
      '100% de miembros con Plan Individual de Desarrollo vigente y ≥ 80% de aprovechamiento anual de horas formativas.',
    ],
    practicalExamples: [
      'Taller trimestral conjunto entre QA, Backend y Arte sobre diagnóstico de memoria en teléfonos Android reales usando perfiles actuales de `PE-TB-1.0`.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (Capacidad 75%) · Studio Manual SM-17/SM-40.',
    ],
    crossReferences: ['SM-15', 'SM-17', 'SM-38', 'SM-40'],
  },
  {
    id: 'sm_19',
    number: 19,
    code: 'SM-19',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Comunicación interna',
    ownerRole: 'Studio Director & Director de Operaciones',
    objectives: [
      'Establecer canales claros diferenciando comunicación síncrona urgente, asíncrona profunda y avisos oficiales permanentes sin ruido ni fragmentación.',
    ],
    principles: [
      'La escritura clara y asíncrona respeta la concentración creativa/técnica ("Maker Schedule") y deja rastro accesible a distintos husos horarios.',
    ],
    mandatoryRules: [
      'Prohibido tomar decisiones vinculantes de proyecto en mensajes privados efímeros; todo acuerdo aplicable se traslada al ticket o documento correspondiente.',
      'Prohibido esperar respuestas en chat laboral fuera de la jornada acordada salvo guardia Live Ops activada.',
    ],
    responsibilities: [
      'Operations mantiene jerarquía limpia de canales (Anuncios Oficiales · Canales por Disciplina · Canales por Squad · Salas de Crisis).',
    ],
    processes: [
      'Regla de Canal Correcto: Urgente Sev-0 → Canal Incidentes + Alerta; Decisión o Debate complejo → Documento/RFC asíncrono; Coordinación diaria → Tablero + Hilo de Squad.',
    ],
    standards: [
      'Boletín semanal ejecutivo de 5 minutos ("Studio Digest") resumiendo hitos superados, cambios aprobados por Comité y avisos clave.',
    ],
    risks: 'Fatiga de notificaciones constante que fragmenta el trabajo profundo de programación, diseño, composición y arte.',
    mitigationStrategies: 'Bloques diarios "No-Interrupt Focus Blocks" de 3 horas sin reuniones internas ni menciones masivas no críticas.',
    complianceCriteria: [
      'Encuesta semestral de comunicación interna ≥ 82% en claridad de prioridades y bajo ruido.',
    ],
    practicalExamples: [
      'En lugar de interrumpir con @channel en chat general, Producción publica los cambios de fecha de hito en el canal de Anuncios Oficiales enlazando el ticket `CHG_` auditado.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-09 Comunicación interna).',
    ],
    crossReferences: ['SM-20', 'SM-21', 'SM-22', 'SM-42'],
  },
  {
    id: 'sm_20',
    number: 20,
    code: 'SM-20',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión de reuniones',
    ownerRole: 'Head of Production & Director de Operaciones',
    objectives: [
      'Proteger radicalmente el tiempo productivo del estudio asegurando que cada reunión tenga propósito necesario, orden del día previo, asistentes mínimos y cierre con responsables.',
    ],
    principles: [
      'Ninguna reunión es mejor que una buena nota asíncrona; si una reunión no produce decisión, desbloqueo o alineación real, sobra.',
    ],
    mandatoryRules: [
      'Regla "No Agenda, No Meeting": cualquier reunión sin orden del día publicado 24h antes puede declinarse legítimamente.',
      'Toda reunión dura por defecto 25 o 50 minutos (nunca 30/60 completos) dejando margen entre bloques.',
    ],
    responsibilities: [
      'El convocante actúa como facilitador, prepara lectura previa si es necesaria y publica los Action Items en < 2 horas tras finalizar.',
    ],
    processes: [
      'Auditoría trimestral "Calendar Bankruptcy / Hygiene": cancelación de series recurrentes sin valor y preservación de Miércoles o mañanas libres de reuniones ("Maker Morning").',
    ],
    standards: [
      'Máximo 6 participantes activos con voz en sesiones de decisión; oyentes informados reciben el acta asíncrona.',
    ],
    risks: 'Calenderización crónica que deja a Leads y Seniors sin bloques continuos de trabajo creativo o técnico.',
    mitigationStrategies: 'Bloqueo protegido en calendarios oficiales del estudio para horas de enfoque ("Deep Work") y límite de 30% máximo de calendario en reuniones para roles IC.',
    complianceCriteria: [
      'Carga media semanal de reuniones en perfiles técnicos/artísticos IC ≤ 20% de jornada.',
    ],
    practicalExamples: [
      'Una revisión de cruce entre Narrativa y Audio se sustituye por comentario asíncrono en RFC y solo convoca una sesión de 25 min con 3 personas si persiste una duda específica.',
    ],
    bibleRelations: [
      'Production Bible 1.0 · Studio Manual SM-19/SM-41.',
    ],
    crossReferences: ['SM-11', 'SM-19', 'SM-22', 'SM-42'],
  },
  {
    id: 'sm_21',
    number: 21,
    code: 'SM-21',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Herramientas oficiales',
    ownerRole: 'Technical Director & Director de Operaciones',
    objectives: [
      'Estandarizar el catálogo oficial aprobado de software, control de versiones, trackers, comunicación y utilidades evitando fragmentación de licencias y brechas de seguridad.',
    ],
    principles: [
      'Una herramienta no aprobada formalmente en el catálogo del estudio carece de soporte, copias de seguridad y autorización legal.',
    ],
    mandatoryRules: [
      'Prohibido almacenar código, arte, audio, guiones o planes en cuentas personales o herramientas SaaS no homologadas ("Shadow IT").',
      'Toda nueva herramienta requiere evaluación conjunta de Utilidad (Disciplina), Integración (Tech/Ops) y Seguridad/Legal (InfoSec).',
    ],
    responsibilities: [
      'IT/DevOps gestiona aprovisionamiento SSO, licencias, parches de seguridad y retiro limpio de software obsoleto.',
    ],
    processes: [
      'Proceso de homologación en 3 pasos: Solicitud justificada → Prueba piloto controlada en sandbox → Alta oficial en Registro de Herramientas y formación breve.',
    ],
    standards: [
      'Autenticación única (SSO) y MFA obligatorios en el 100% de herramientas corporativas en la nube.',
    ],
    risks: 'Proliferación de cinco apps distintas de notas/diseño incompatibles o fuga de activos mediante servicios gratuitos no auditados.',
    mitigationStrategies: 'Auditoría semestral de licencias y bloqueo DLP de salidas no autorizadas.',
    complianceCriteria: [
      '100% del trabajo oficial alojado exclusivamente en herramientas homologadas con SSO + MFA.',
    ],
    practicalExamples: [
      'Referenciar el ecosistema técnico específico de Unity 6 LTS en `PE-TB-1.0` y los trackers/CI de `PE-PR-1.0` mientras `PE-SM-1.0` gobierna la homologación contractual, acceso SSO y bajas limpias.',
    ],
    bibleRelations: [
      'Technical Bible 1.0 · Production Bible 1.0 (PR-40 Herramientas) · Studio Manual SM-33/SM-34.',
    ],
    crossReferences: ['SM-22', 'SM-32', 'SM-33', 'SM-34'],
  },
  {
    id: 'sm_22',
    number: 22,
    code: 'SM-22',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Flujo entre departamentos',
    ownerRole: 'Head of Production & Studio Director',
    objectives: [
      'Asegurar entregas fluidas, cordiales y predecibles entre las áreas creativas, técnicas, productivas y operativas del estudio respetando la cadena de valor.',
    ],
    principles: [
      'Cada departamento entrega al siguiente un producto limpio y verificable ("Respect the Downstream Team"), nunca trabajo a medias asumiendo que "QA o Tech ya lo arreglarán".',
    ],
    mandatoryRules: [
      'Los contratos de entrega entre departamentos siguen el pipeline definido en `PE-PR-1.0` (PR-38) y los criterios de calidad de `PE-QA-1.0`.',
      'Las peticiones cruzadas entre áreas entran siempre por el sistema oficial de tickets (`TSK_`), nunca por favores informales ocultos que descuadran la capacidad del otro equipo.',
    ],
    responsibilities: [
      'Producers y Squad Leads facilitan las ceremonias de transferencia ("Handoff Reviews") entre Diseño → Arte/Audio → Ingeniería → QA.',
    ],
    processes: [
      'Validación bilateral en cada cambio de etapa: el departamento emisor verifica su checklist y el receptor confirma en ≤ 24h que el paquete cumple especificaciones.',
    ],
    standards: [
      'El respeto interdepartamental prohíbe culpar al área anterior en público; si algo llega defectuoso se devuelve constructivamente vía ticket con ejemplo exacto.',
    ],
    risks: 'Cuellos de botella invisibles creados por favores informales entre amigos de distintos departamentos que dejan sin capacidad tareas críticas aprobadas.',
    mitigationStrategies: 'Política "No Ticket, No Work" para trabajo planificado > 1 hora, protegiendo transparencia y carga real.',
    complianceCriteria: [
      'Tasa de aceptación al primer handoff entre disciplinas ≥ 90%.',
    ],
    practicalExamples: [
      'Narrativa no pide por privado a Audio grabar una línea extra; registra el lote en el flujo oficial de guion garantizando traducción, subtítulos, ID único y presupuesto de QA.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-38 Pipeline interdepartamental, PR-44..47 Coordinación) · QA Bible 1.0.',
    ],
    crossReferences: ['SM-04', 'SM-07', 'SM-28', 'SM-35'],
  },
  {
    id: 'sm_23',
    number: 23,
    code: 'SM-23',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Estándares de documentación',
    ownerRole: 'Documentation Lead & Comité de Revisión de Biblias',
    objectives: [
      'Uniformar calidad editorial, estructura, claridad y mantenibilidad de toda documentación oficial y guías internas del estudio.',
    ],
    principles: [
      'Escribir para quien leerá el documento dentro de tres años bajo presión, no para lucir jerga rebuscada hoy.',
    ],
    mandatoryRules: [
      'Todo documento maestro declara en portada: Código, Versión `MAJOR.MINOR`, Estado, Propietario, Precedencia, Límite de No Redundancia e Historial.',
      'Prohibidos ejemplos genéricos huecos, listas sin criterio ejecutable o afirmaciones ambiguas como "a conveniencia".',
    ],
    responsibilities: [
      'Cada autor garantiza redacción clara e imparcial; sus pares revisan legibilidad antes de elevar documento a Comité.',
    ],
    processes: [
      'Plantillas obligatorias para Biblias, RFCs, ADRs, SOPs y artículos de Base de Conocimiento (`KBA_`).',
    ],
    standards: [
      'Consistencia terminológica absoluta con los glosarios oficiales de todas las Biblias 1–8.',
    ],
    risks: 'Documentos gigantes ilegibles llenos de paja que nadie consulta durante el trabajo diario.',
    mitigationStrategies: 'Uso obligatorio de resúmenes ejecutivos, diagramas ASCII, matrices de decisión y referencias cruzadas directas.',
    complianceCriteria: [
      '100% de documentos oficiales conformes a plantilla antes de publicación en Master Index.',
    ],
    practicalExamples: [
      'Cualquier nuevo procedimiento operativo redactado para Soporte o Live Ops sigue la estructura de SOP (Disparador, Responsables, Pasos Numerados, Verificación) definida en `PE-QA-1.0`.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 · Todas las Biblias oficiales.',
    ],
    crossReferences: ['SM-14', 'SM-24', 'SM-25', 'SM-50'],
  },
  {
    id: 'sm_24',
    number: 24,
    code: 'SM-24',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Convenciones de nomenclatura',
    ownerRole: 'Director de Operaciones & Documentation Lead',
    objectives: [
      'Establecer prefijos institucionales homogéneos en políticas, RFCs, onboarding, memorias y auditorías evitando colisiones con los prefijos técnicos, artísticos, productivos y de QA.',
    ],
    principles: [
      'El nombre de un archivo o registro debe revelar sin abrirlo qué es, a qué ámbito pertenece y en qué estado está.',
    ],
    mandatoryRules: [
      'Los prefijos técnicos/artísticos/sonoros/productivos/QA permanecen en sus Biblias soberanas (`TB`, `AB`, `AU`, `PR`, `QA`); `PE-SM-1.0` regula los prefijos organizativos y constitucionales (`POL_`, `RFC_`, `ONB_`, `MEM_`, `KBA_`, `CONF_`, `AUD_`, `RND_`, `ADR-SM-`).',
    ],
    responsibilities: [
      'Operations y RRHH validan nomenclatura en repositorios corporativos y expedientes internos.',
    ],
    processes: [
      'Validación semiautomática en repositorios Markdown y plantillas del tracker corporativo.',
    ],
    standards: [
      'Sin espacios ambiguos ni tildes en identificadores de sistema; formato ASCII limpio en códigos y slugs.',
    ],
    risks: 'Desorden documental con ficheros tipo "Politica_IA_final_definitiva_v3_revisada.pdf".',
    mitigationStrategies: 'Versionado en Git y código único inmutable asignado en el instante de creación.',
    complianceCriteria: [
      '100% de políticas, auditorías y RFCs indexados bajo los 9 prefijos oficiales de `SM_NAMING_CONVENTIONS`.',
    ],
    practicalExamples: [
      'Un acuerdo sobre uso autorizado de un nuevo analizador estático se registra como `RFC_2026_0012` y deriva en la actualización de `POL_AI_SEC_002`.',
    ],
    bibleRelations: [
      'Art Bible (Unity assets) · Production Bible (PR-50) · QA Bible (QA-50).',
    ],
    crossReferences: ['SM-14', 'SM-23', 'SM-25', 'SM-50'],
  },
  {
    id: 'sm_25',
    number: 25,
    code: 'SM-25',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión de versiones',
    ownerRole: 'Director de Gobernanza & Release Manager',
    objectives: [
      'Aplicar de manera coherente en todo el estudio el esquema `MAJOR.MINOR` para documentos y el control de versiones de producto e infraestructura gobernado en `PE-MI-1.0` y `PE-QA-1.0`.',
    ],
    principles: [
      'Ningún cambio entra en vigor sin etiqueta de versión inequívoca ni registro de diferencias.',
    ],
    mandatoryRules: [
      'Se adopta el estándar `MAJOR.MINOR` definido en `PE-MI-1.0` Sección 10 para todas las normas del estudio.',
      'Prohibido modificar retroactivamente el contenido de una versión ya publicada y etiquetada.',
    ],
    responsibilities: [
      'Propietarios de documentos incrementan versión `MINOR` en ampliaciones compatibles y solicitan aprobación plena de Comité para cambios `MAJOR`.',
    ],
    processes: [
      'Etiquetado sincronizado en repositorio Git + registro en `MASTER_CHANGE_LOG` + archivo de histórico en versiones obsoletas.',
    ],
    standards: [
      'Trazabilidad total entre número de versión de Biblia, tabla DataManager y compilación del juego.',
    ],
    risks: 'Equipos trabajando sobre versiones cacheadas o locales distintas de un mismo manual.',
    mitigationStrategies: 'Portal central único conectado directamente a la rama aprobada y lectura automática en app.',
    complianceCriteria: [
      '100% de documentos aprobados con etiqueta de versión concordante entre Markdown, código y UI.',
    ],
    practicalExamples: [
      'Si el estudio añade un nuevo apéndice de herramientas en Año 2 sin alterar principios constitucionales, `PE-SM-1.0` pasa a `1.1`; una reestructuración societaria mayor exigiría `2.0`.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Sección 10 Control de Versiones) · QA Bible 1.0 (QA-31, QA-32).',
    ],
    crossReferences: ['SM-14', 'SM-23', 'SM-26', 'SM-49'],
  },
  {
    id: 'sm_26',
    number: 26,
    code: 'SM-26',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Control de cambios',
    ownerRole: 'Director de Gobernanza & Comité de Revisión de Biblias',
    objectives: [
      'Regular cómo propone, evalúa, aprueba y comunica el estudio cualquier modificación relevante organizativa, normativa o inter-Biblias evitando efectos dominó ocultos.',
    ],
    principles: [
      'Cambiar es sano cuando está justificado; cambiar sin analizar impacto es negligencia.',
    ],
    mandatoryRules: [
      'Todo cambio que cruce departamentos o modifique políticas aprobadas requiere solicitud `RFC_` evaluada antes de ejecutarse.',
      'Aprobación obligatoria del Comité de Revisión de Biblias cuando afecte cualquier Biblia 1–8.',
    ],
    responsibilities: [
      'Comité revisa evaluación de coste humano, calendario, impacto técnico y coherencia cultural.',
    ],
    processes: [
      'Propuesta `RFC_` → Análisis Cruzado → Dictamen (Aprobado / Con Condiciones / Rechazado) → Ventana de Comunicación → Ejecución e Incorporación a Historial.',
    ],
    standards: [
      'Todo cambio aprobado incluye fecha de entrada en vigor y guía breve de transición para los equipos afectados.',
    ],
    risks: 'Fatiga del cambio provocada por reorganizaciones continuas o cambios constantes de reglas sin dar tiempo a consolidar hábitos.',
    mitigationStrategies: 'Ventanas ordenadas de ajuste organizativo (salvo emergencias) al inicio de trimestre.',
    complianceCriteria: [
      '0 cambios estructurales implantados sin registro previo de aprobación.',
    ],
    practicalExamples: [
      'Modificar el horario de núcleo colaborativo del estudio exige RFC previa, análisis de impacto en husos horarios con socios y aviso mínimo de 30 días tras aprobación.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Sección 11) · Production Bible 1.0 (PR-16 Control de cambios).',
    ],
    crossReferences: ['SM-11', 'SM-13', 'SM-25', 'SM-27'],
  },
  {
    id: 'sm_27',
    number: 27,
    code: 'SM-27',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión de riesgos',
    ownerRole: 'Director de Operaciones & Executive Producer',
    objectives: [
      'Identificar anticipadamente riesgos humanos, financieros, reputacionales, legales, técnicos y de continuidad institucional más allá del calendario de sprints.',
    ],
    principles: [
      'Un riesgo conocido a tiempo es un proyecto gestionable; un riesgo silenciado se convierte en crisis.',
    ],
    mandatoryRules: [
      'El estudio mantiene un Registro Vivo de Riesgos Institucionales revisado mensualmente por Dirección Ejecutiva.',
      'Se diferencia claramente entre riesgo de proyecto (`PE-PR-1.0`), riesgo técnico/operativo (`PE-QA-1.0`) y riesgo corporativo/humano (`PE-SM-1.0`).',
    ],
    responsibilities: [
      'Todos los directores reportan mensualmente los 3 riesgos principales de su departamento con plan de mitigación y disparador.',
    ],
    processes: [
      'Evaluación por Probabilidad × Impacto (1–5) + Asignación de Dueño + Revisión mensual de semáforos y reservas estratégicas.',
    ],
    standards: [
      'Todo riesgo crítico (P×I ≥ 15) cuenta con plan de contingencia activo y responsable nominal.',
    ],
    risks: 'Visión optimista institucional ("Optimism Bias") que ignora señales tempranas de rotación, obsolescencia o dependencia excesiva de un solo socio.',
    mitigationStrategies: 'Designación rotativa de un "Abogado del Diablo" en revisiones trimestrales estratégicas.',
    complianceCriteria: [
      '12 revisiones mensuales completas al año del Registro Institucional de Riesgos.',
    ],
    practicalExamples: [
      'Detectar concentración geográfica o lingüística insuficiente para expansión de mercado y abrir plan gradual de contratación multilingüe 9 meses antes.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-17 Riesgos) · QA Bible 1.0 (QA-44 Contingencia).',
    ],
    crossReferences: ['SM-06', 'SM-26', 'SM-43', 'SM-46'],
  },
  {
    id: 'sm_28',
    number: 28,
    code: 'SM-28',
    partId: 'sm_part_2_knowledge_comms_governance',
    title: 'Gestión de conflictos',
    ownerRole: 'Director de RRHH & Studio Director',
    objectives: [
      'Resolver desacuerdos creativos, técnicos o interpersonales de forma rápida, madura, estructurada y libre de resentimientos duraderos.',
    ],
    principles: [
      'Los conflictos de ideas son saludables y elevan la calidad del juego; los conflictos personales no resueltos envenenan al estudio.',
    ],
    mandatoryRules: [
      'Regla de Escalado Directo: primero conversación directa respetuosa entre las partes (24–48h); si no hay acuerdo, mediación con sus Leads; si toca canon entre Biblias, resolución por Orden de Precedencia de `PE-MI-1.0`.',
      'En conflictos de conducta o relación humana interviene obligatoriamente Recursos Humanos mediante protocolo imparcial `CONF_`.',
    ],
    responsibilities: [
      'Leads detectan tensiones latentes pronto y median antes de que escalen a bloqueo silencioso entre equipos.',
    ],
    processes: [
      'Diferenciar Conflictos Creativos/Técnicos (resueltos por prototipo rápido, datos o Precedencia 1–8) de Conflictos Humanos/Laborales (mediación confidencial RRHH).',
    ],
    standards: [
      'Cero represalias garantizadas contra quien solicita mediación o eleva una queja de buena fe.',
    ],
    risks: 'Guerra fría entre departamentos que dejan de colaborar eficazmente por un desacuerdo antiguo sin cerrar.',
    mitigationStrategies: 'Mediación estructurada en < 5 días laborables y seguimiento a los 30 días de cierre del acuerdo.',
    complianceCriteria: [
      '100% de conflictos formales atendidos en ≤ 72h y cerrados con acuerdo trazable o resolución ejecutiva.',
    ],
    practicalExamples: [
      'Si Arte y Diseño discrepan sobre saturación visual de un marcador HUD, ejecutan prueba A/B de legibilidad bajo tormenta aplicando Precedencia #1/#3 en lugar de bloquearse mutuamente en chat.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Precedencia 1–8) · Studio Manual SM-29/SM-30.',
    ],
    crossReferences: ['SM-11', 'SM-22', 'SM-29', 'SM-30'],
    diagramAscii: `
[Conflicto Creativo/Técnico] ──▶ Diálogo Directo (48h) ──▶ Prueba/Datos + Leads ──▶ Precedencia 1→8 / Comité
[Conflicto Humano / Ético]   ──▶ Mediación Leads (si leve) o Canal Confidencial RRHH (CONF_) ──▶ Resolución + Seguimiento 30d
`.trim(),
  },
  {
    id: 'sm_29',
    number: 29,
    code: 'SM-29',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Código ético',
    ownerRole: 'CEO & Director de RRHH',
    objectives: [
      'Establecer los principios morales inviolables del estudio frente a sus empleados, sus jugadores, sus socios y la ley.',
    ],
    principles: [
      'La integridad no se negocia ni frente al dinero ni frente al éxito comercial.',
    ],
    mandatoryRules: [
      'Tolerancia cero ante sobornos, corrupción, conflictos de interés ocultos, acoso laboral/sexual, discriminación, robo de propiedad intelectual o diseño manipulativo contra jugadores.',
      'Canal Ético Confidencial externo o protegido accesible 24/7 con garantía estricta de no represalia.',
    ],
    responsibilities: [
      'Comité de Ética y Cumplimiento (RRHH, Legal/Gobernanza y Representación independiente) investiga toda denuncia documentada con confidencialidad y objetividad.',
    ],
    processes: [
      'Lectura y firma anual obligatoria del Código Ético por el 100% de plantilla y alta dirección.',
      'Declaración obligatoria de posibles conflictos de interés (participación en estudios competidores o proveedores).',
    ],
    standards: [
      'Investigación independiente iniciada en ≤ 48h desde recepción de denuncia en Canal Ético.',
    ],
    risks: 'Ocultar infracciones éticas cuando involucran a cargos directivos o socios relevantes ("Double Standard").',
    mitigationStrategies: 'Independencia formal del Canal Ético permitiendo reporte directo por encima de cualquier Director afectado.',
    complianceCriteria: [
      '100% plantilla firmante anual y auditoría anual de resolución de casos sin represalias.',
    ],
    practicalExamples: [
      'Un productor con vínculo familiar directo en un proveedor candidato declara el conflicto de interés al instante y queda apartado de toda evaluación y votación sobre ese contrato.',
    ],
    bibleRelations: [
      'Live Operations v1.2.5 (Ética ante jugador) · Studio Manual SM-30/SM-31/SM-34.',
    ],
    crossReferences: ['SM-03', 'SM-30', 'SM-31', 'SM-32'],
  },
  {
    id: 'sm_30',
    number: 30,
    code: 'SM-30',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Conducta profesional',
    ownerRole: 'Director de RRHH & Studio Director',
    objectives: [
      'Definir normas concretas de trato cotidiano presencial, remoto e híbrido que preserven respeto, puntualidad, escucha activa y representación digna del estudio.',
    ],
    principles: [
      'Criticar con firmeza una idea o pieza de trabajo es sano; descalificar a la persona que la creó es inaceptable.',
    ],
    mandatoryRules: [
      'Respeto absoluto en revisiones, canales escritos, comentarios de código/arte y representaciones externas (ferias, redes, conferencias).',
      'Prohibido difundir información interna o debatir conflictos internos del estudio en redes sociales públicas.',
    ],
    responsibilities: [
      'Toda persona responde por su tono escrito y verbal en espacios laborales; moderadores de canales internos intervienen con tacto y firmeza ante faltas de respeto.',
    ],
    processes: [
      'Escala clara y justa ante faltas de conducta: diálogo formativo privado → advertencia formal documentada → medida disciplinaria o salida ante reincidencia o falta muy grave.',
    ],
    standards: [
      'Normas explícitas de etiqueta en remoto: cámara/audio respetuoso según necesidad, escucha sin interrupciones y puntualidad.',
    ],
    risks: 'Desgaste cotidiano generado por sarcasmo agresivo en comentarios de PR o desdén hacia perfiles nuevos.',
    mitigationStrategies: 'Guía explícita de "Kind & Clear Feedback" integrada en formación de Leads y Peer Review (`SM-35`).',
    complianceCriteria: [
      'Cero incidentes graves sin resolver y mantenimiento de alta valoración de respeto interno.',
    ],
    practicalExamples: [
      'En una revisión de código, sustituir "¿quién escribió esta chapuza?" por "esta asignación por frame supera el presupuesto de TB-30 en móvil; propongo moverla al pool".',
    ],
    bibleRelations: [
      'Studio Manual SM-28/SM-29/SM-35.',
    ],
    crossReferences: ['SM-03', 'SM-28', 'SM-29', 'SM-31', 'SM-35'],
  },
  {
    id: 'sm_31',
    number: 31,
    code: 'SM-31',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Diversidad e inclusión profesional',
    ownerRole: 'Director de RRHH & CEO',
    objectives: [
      'Garantizar igualdad real de oportunidades, accesibilidad laboral y entornos inclusivos donde diversas trayectorias y perspectivas enriquezcan el criterio creativo y técnico del estudio.',
    ],
    principles: [
      'La meritocracia auténtica solo existe cuando se eliminan sesgos arbitrarios de entrada, visibilidad y promoción.',
    ],
    mandatoryRules: [
      'Procesos de selección con paneles diversos y rúbricas objetivas calibradas previamente.',
      'Equidad salarial verificada anual para mismo nivel y responsabilidad sin discriminación por género, origen, edad, orientación ni discapacidad.',
    ],
    responsibilities: [
      'RRHH realiza auditoría anual de brecha salarial y accesibilidad de puestos de trabajo físicos y remotos.',
    ],
    processes: [
      'Adaptación razonable inmediata de puestos de trabajo, herramientas de asistencia y horarios flexibles cuando sean necesarios por diversidad funcional o cuidados familiares.',
    ],
    standards: [
      'Lenguaje profesional respetuoso e inclusivo en toda documentación corporativa y comunicación interna.',
    ],
    risks: 'Endogamia cultural ("Culture Fit mal entendido como contratar clones") que limita la sensibilidad del estudio hacia su audiencia global.',
    mitigationStrategies: 'Evaluación por "Culture Add + Valores Compartidos" y programas de mentoría temprana con universidades diversas.',
    complianceCriteria: [
      'Auditoría anual de equidad retributiva con brecha injustificada = 0%.',
    ],
    practicalExamples: [
      'Ajustar pruebas técnicas de selección ofreciendo tiempo adaptado o lector compatible cuando una persona candidata solicita adaptación por accesibilidad visual.',
    ],
    bibleRelations: [
      'Game Design Bible 1.0 & QA Bible 1.0 (Accesibilidad) · Studio Manual SM-29.',
    ],
    crossReferences: ['SM-03', 'SM-16', 'SM-29', 'SM-30'],
  },
  {
    id: 'sm_32',
    number: 32,
    code: 'SM-32',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Protección de la propiedad intelectual',
    ownerRole: 'Dirección Legal / Gobernanza & Technical Director',
    objectives: [
      'Blindar la autoría, titularidad y limpieza legal de todo el código, arte, música, narrativa, herramientas y marcas de PROJECT ESTRECHO frente a plagios, licencias incompatibles o disputas contractuales.',
    ],
    principles: [
      'Un activo legalmente contaminado puede bloquear la distribución entera de un juego AAA en Steam, Apple o Google.',
    ],
    mandatoryRules: [
      'Prohibido incorporar código open-source (especialmente copyleft tipo GPL), tipografías, muestras sonoras ni texturas externas sin aprobación previa en el Registro de Licencias.',
      'Todo miembro interno y proveedor externo firma cesión clara de derechos de obra por encargo y declaración de originalidad.',
    ],
    responsibilities: [
      'Legal & Tech auditan periódicamente dependencias de terceros (`SBOM` / Notice Files) y originalidad de entregas de audio/arte.',
    ],
    processes: [
      'Escaneo automatizado de licencias en cada nueva librería de software y verificación contractual de cadenas de derechos en música y doblaje ("Chain of Title").',
    ],
    standards: [
      'Archivo centralizado e inmutable de contratos de cesión, recibos de bancos licenciados y manifiesto de terceros para certificación.',
    ],
    risks: 'Uso descuidado de una librería GPL, una fuente sin licencia comercial o un sample musical no autorizado en un lanzamiento mundial.',
    mitigationStrategies: 'Lista blanca de licencias aprobadas (MIT, Apache-2.0, BSD, comerciales firmadas) + bloqueo automático de dependencias no verificadas en CI.',
    complianceCriteria: [
      'SBOM limpio y Chain of Title 100% verificado antes de GATE-06 RC.',
    ],
    practicalExamples: [
      'Antes de integrar una librería C# de compresión o una fuente tipográfica para HUD, Legal y Technical Producer aprueban su licencia comercial multiplataforma registrándola en el repositorio oficial.',
    ],
    bibleRelations: [
      'Audio Bible 1.0 (Libre de DMCA) · Art Bible 1.0 (Tipografía) · QA Bible 1.0 (Certificación).',
    ],
    crossReferences: ['SM-21', 'SM-33', 'SM-34', 'SM-45'],
  },
  {
    id: 'sm_33',
    number: 33,
    code: 'SM-33',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Confidencialidad y seguridad de la información',
    ownerRole: 'Director de Seguridad InfoSec & Technical Director',
    objectives: [
      'Prevenir filtraciones de historia, lore, economías, código fuente, builds previas al lanzamiento y datos personales de empleados o jugadores.',
    ],
    principles: [
      'Principio de Mínimo Privilegio y Compartimentación ("Need-to-Know") en activos no anunciados.',
    ],
    mandatoryRules: [
      'Cifrado completo obligatorio en todos los portátiles y dispositivos móviles corporativos, MFA por llave física/app y prohibición estricta de copias locales no autorizadas fuera de VPN/entornos seguros.',
      'Todas las builds internas no públicas incluyen marca de agua dinámica por sesión cuando se prueban fuera de red segura del estudio.',
    ],
    responsibilities: [
      'InfoSec dirige pruebas de phishing interno, gestión de vulnerabilidades corporativas y revocación instantánea (< 15 min) de accesos en bajas laborales o fin de contrato externo.',
    ],
    processes: [
      'Clasificación de información en 4 niveles: Pública · Interna · Confidencial (Lore/Roadmap/Economía) · Estrictamente Secreta (Secretos/Llaves/Datos Personales).',
      'Auditoría semestral de permisos de acceso en Git, trackers y servidores cloud.',
    ],
    standards: [
      'Cero secretos en texto plano y cumplimiento integral GDPR/privacidad en entornos de prueba (datos reales nunca copiados a QA sin anonimización).',
    ],
    risks: 'Filtración prematura de giros narrativos de "Las Voces del Estrecho" o robo de código/llaves de firma por credenciales comprometidas.',
    mitigationStrategies: 'Zero-Trust Network Access, compartimentación de repositorios sensibles y formación anual obligatoria en ciberseguridad.',
    complianceCriteria: [
      '100% equipos cifrados y con MFA; tiempo de desaprovisionamiento en bajas ≤ 15 minutos.',
    ],
    practicalExamples: [
      'Un estudio externo contratado exclusivamente para modelar mobiliario de Puerto Bahía solo accede a las referencias visuales de ese paquete, nunca a la trama de los guiones ni a repositorios de código de red.',
    ],
    bibleRelations: [
      'QA Bible 1.0 (QA-27 Seguridad/Privacidad) · Production Bible 1.0 (Proveedores externos).',
    ],
    crossReferences: ['SM-21', 'SM-32', 'SM-34', 'SM-45'],
  },
  {
    id: 'sm_34',
    number: 34,
    code: 'SM-34',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Uso responsable de Inteligencia Artificial',
    ownerRole: 'Director de Gobernanza, Legal & Creative/Technical Directors',
    objectives: [
      'Normar con absoluta transparencia qué usos productivos o auxiliares de herramientas de IA están permitidos en el estudio y qué usos quedan estrictamente prohibidos por ética laboral, calidad artística, identidad sonora y seguridad legal.',
    ],
    principles: [
      'La IA jamás sustituye el criterio creativo humano, los actores de voz, los músicos ni la autoría de nuestros artistas y escritores.',
      'La privacidad del código/guion propio y el respeto a derechos de autor de terceros son irrenunciables.',
    ],
    mandatoryRules: [
      'PROHIBICIÓN ABSOLUTA: (1) Prohibido introducir código fuente propietario, guiones de `PE-NB-1.0`, activos confidenciales o datos de jugadores en modelos públicos no corporativos que entrenen con nuestros datos. (2) Prohibido publicar activos finales visuales, musicales, voces sintéticas o narrativa generada por IA sin autoría humana plena ni suplantar jamás voces de actores (`PE-AU-1.0`/`PE-SIM-1.0`). (3) Prohibido usar modelos sin licencia comercial limpia ni procedencia legal verificable.',
      'USOS PERMITIDOS BAJO HOMOLOGACIÓN: Asistencia técnica local/empresarial con cláusula de no retención (ej. análisis estático, generación de datos de prueba sintéticos anónimos, automatización de clasificación interna de bugs o apoyo de refactor bajo revisión humana 100%).',
      'Obligación de transparencia ("Disclosure Flag"): toda herramienta auxiliar homologada debe registrarse y cualquier bloque asistido pasa exactamente el mismo Peer Review y responsabilidad de autoría humana.',
    ],
    responsibilities: [
      'Security/Legal + Directores Creativo y Técnico mantienen la Lista Blanca de herramientas permitidas y auditan cumplimiento trimestral.',
    ],
    processes: [
      'Evaluación formal previa en 4 filtros antes de aprobar cualquier herramienta IA: Legal/IP → InfoSec/Cero Entrenamiento → Coherencia Ética y Cultural → Calidad en Biblia correspondiente.',
    ],
    standards: [
      'Registro `RND_` o `POL_AI_` obligatorio para toda prueba piloto; responsabilidad intelectual total siempre en el autor humano que firma el commit.',
    ],
    risks: 'Contaminación legal de activos en certificación de tiendas (Steam/Apple), pérdida de identidad artesanal mediterránea y fuga de propiedad intelectual hacia nubes públicas.',
    mitigationStrategies: 'Entornos empresariales aislados con retención cero para asistencia permitida, bloqueo DLP en red corporativa y auditoría periódica de repositorios.',
    complianceCriteria: [
      '0 activos generativos no autorizados en producto final · 0 fugas de código/canon a modelos públicos.',
    ],
    practicalExamples: [
      'Se rechaza usar generadores de voz IA para prototipar radio 144.8 MHz con voces de actores; los placeholders usan voces internas grabadas del propio equipo con prefijo `[TEMP_VO]` cumpliendo `PE-AU-1.0` y `PE-PR-1.0`. En cambio, QE utiliza una herramienta homologada local aislada para generar 10.000 JSON sintéticos malformados de fuzz-testing para validar `SaveManager`.',
    ],
    bibleRelations: [
      'Audio Bible 1.0 & Sonic Identity Manual 1.0 (Identidad humana/orgánica) · Art Bible 1.0 · Narrative Bible 1.0 · QA Bible 1.0.',
    ],
    crossReferences: ['SM-21', 'SM-29', 'SM-32', 'SM-33', 'SM-35'],
  },
];
