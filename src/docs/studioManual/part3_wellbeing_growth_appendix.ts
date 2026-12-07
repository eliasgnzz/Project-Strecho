import {
  ContinuousImprovementStage,
  StudioDecisionRecord,
  StudioGlossaryTerm,
  StudioManualChapter,
  StudioNamingConvention,
  TenYearStudioEvolutionPhase,
} from './types';

export const CONTINUOUS_IMPROVEMENT_SYSTEM: readonly ContinuousImprovementStage[] = [
  {
    id: 'cis_01',
    stepOrder: 1,
    stage: '1. Captura Permanente',
    cadence: 'Diaria / Por Sprint',
    mechanism: 'Recogida de fricciones de herramientas, post-mortems, retrospectivas, tickets de soporte y pulso anónimo.',
    accountableOwner: 'Production Manager & HR Director',
    outputArtifact: 'Registro abierto de oportunidades (`RFC_` / `KBA_`)',
  },
  {
    id: 'cis_02',
    stepOrder: 2,
    stage: '2. Análisis Causal Blameless',
    cadence: 'Quincenal / Fin de Hito',
    mechanism: 'Cinco Porqués y diagrama sistémico analizando fallos de proceso/herramienta sin culpar personas.',
    accountableOwner: 'Leads de Disciplina & QA Operations',
    outputArtifact: 'Diagnóstico de causa raíz documentado',
  },
  {
    id: 'cis_03',
    stepOrder: 3,
    stage: '3. Experimento Acotado (10% Mejora / R&D)',
    cadence: 'Ciclo de 2–4 semanas',
    mechanism: 'Prueba piloto en un squad o herramienta con criterio medible de éxito/fracaso antes de escalar.',
    accountableOwner: 'Technical / Production / Discipline Leads',
    outputArtifact: 'Ficha de resultado de piloto (`RND_`)',
  },
  {
    id: 'cis_04',
    stepOrder: 4,
    stage: '4. Estandarización Institucional',
    cadence: 'Mensual / Comité',
    mechanism: 'Adopción en flujo oficial, actualización de onboarding, creación de validador automático y formación.',
    accountableOwner: 'Director de Operaciones & Comité de Biblias',
    outputArtifact: 'Norma actualizada (`POL_`, `SOP_`, Biblia `MINOR`)',
  },
  {
    id: 'cis_05',
    stepOrder: 5,
    stage: '5. Auditoría de Eficacia y Pulso',
    cadence: 'Trimestral',
    mechanism: 'Medición real a 90 días verificando si la mejora redujo tiempos, bugs o estrés sin efectos secundarios.',
    accountableOwner: 'Executive QA & Director de Gobernanza',
    outputArtifact: 'Informe trimestral de eficacia (`AUD_`)',
  },
];

export const TEN_YEAR_STUDIO_EVOLUTION: readonly TenYearStudioEvolutionPhase[] = [
  {
    id: 'evo_y1_2',
    horizon: 'Años 1–2 · Consolidación de Lanzamiento',
    studioStage: 'Estudio Mono-IP en Servicio Vivo Inicial',
    organizationalFocus: 'Estabilizar modelo Dual-Track (Pista A Live Ops + Pista B Expansiones 1–2), automatizar regresiones y blindar soporte 24/7 sin burnout.',
    talentAndCultureGoal: 'Retención ≥ 92% post-lanzamiento, rotación saludable de guardias y consolidación del Track Dual (IC vs Gestión).',
    documentationAndGovernanceGate: 'Cumplimiento estricto de `PE-MI-1.0` y las 8 Biblias 1.0 con revisiones MINOR disciplinadas.',
  },
  {
    id: 'evo_y3_4',
    horizon: 'Años 3–4 · Escala Multi-Pista y Saneamiento',
    studioStage: 'Estudio Maduro de Plataforma Viva',
    organizationalFocus: 'Ejecutar expansiones 3–4, ciclo profundo de saneamiento de herramientas/código en Año 4 y expansión multilingüe/regional controlada.',
    talentAndCultureGoal: 'Primera generación de perfiles Mid promovidos internamente a Leads/Seniors mediante mentoría oficial `MEM_`.',
    documentationAndGovernanceGate: 'Bus Factor ≥ 3 en todos los sistemas; auditorías semestrales de no redundancia documental.',
  },
  {
    id: 'evo_y5_6',
    horizon: 'Años 5–6 · Madurez Multi-Célula y R&D Formal',
    studioStage: 'Transición a Estudio Multi-Iniciativa',
    organizationalFocus: 'Sostener operación estable de PROJECT ESTRECHO mientras un equipo semilla de R&D incuba evolución de motor o segunda iniciativa sin saquear talento clave de Live Ops.',
    talentAndCultureGoal: 'Rotación planificada de veteranos hacia mentoría estratégica o investigación conservando conocimiento base.',
    documentationAndGovernanceGate: 'Evaluación formal de nuevas tecnologías y arquitectura bajo estándares `PE-TB-1.0` / `PE-SM-1.0`.',
  },
  {
    id: 'evo_y7_8',
    horizon: 'Años 7–8 · Expansión de Ecosistema e IP',
    studioStage: 'Estudio Establecido Multi-Proyecto',
    organizationalFocus: 'Operar división clara de plataforma compartida (Core Tech, Audio Tools, QA Lab, Operaciones) sirviendo a múltiples verticales con identidad común.',
    talentAndCultureGoal: 'Liderazgo interno autónomo en cada célula manteniendo el límite de 6–10 personas por unidad operativa.',
    documentationAndGovernanceGate: 'Master Index v2.x adaptado manteniendo inviolables los 15 principios constitucionales y la promesa anti-P2W.',
  },
  {
    id: 'evo_y9_10',
    horizon: 'Años 9–10 · Relevos Generacionales y Legado',
    studioStage: 'Institución Creativa de Referencia AAA',
    organizationalFocus: 'Relevo ordenado de primera a segunda generación directiva, archivo histórico de lecciones de una década y sostenibilidad financiera independiente.',
    talentAndCultureGoal: 'Sucesión documentada de 100% de puestos directivos sin crisis de transición ni pérdida de cultura.',
    documentationAndGovernanceGate: 'Auditoría decenal constitucional renovando compromiso ético, humano y artesanal con equipo y jugadores.',
  },
];

export const SM_DECISION_RECORDS: readonly StudioDecisionRecord[] = [
  {
    id: 'ADR-SM-001',
    title: 'Prohibición de Crunch Estructural y Derecho Inviolable a la Desconexión',
    status: 'OBLIGATORIA',
    context:
      'La industria del videojuego sufre históricamente rotación destructiva y colapso creativo por normalizar horas extras en cada recta final.',
    decision:
      'Instaurar constitucionalmente la prohibición del crunch como herramienta de planificación, limitar proyecciones al 75% (`PE-PR-1.0`), proteger desconexión fuera de jornada y escalar cualquier desvío > 5% en horas extras a intervención ejecutiva directa.',
    studioImpact:
      'Preserva salud mental, retención a 10 años y calidad real de decisiones técnicas y artísticas.',
    crossBibleAlignment: 'PE-PR-1.0 (ADR-PRD-002) · PE-QA-1.0 (Sostenibilidad 5 años)',
    relatedChapters: [4, 5, 41, 42, 47],
  },
  {
    id: 'ADR-SM-002',
    title: 'Doble Escalera de Carrera Equivalente (Individual Contributor vs Leadership)',
    status: 'OBLIGATORIA',
    context:
      'Ascender únicamente a gestión fuerza a excelentes ingenieros, artistas y diseñadores a abandonar su oficio o dirigir equipos sin vocación.',
    decision:
      'Garantizar bandas salariales, prestigio y voto técnico equivalentes entre el Track de Maestría (Senior → Principal → Fellow) y el Track de Gestión (Lead → Director).',
    studioImpact:
      'Retiene talento técnico/creativo supremo haciendo producto real mientras asegura líderes vocacionales al frente de los equipos.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-PR-1.0 (Roles)',
    relatedChapters: [7, 8, 9, 10, 17],
  },
  {
    id: 'ADR-SM-003',
    title: 'Soberanía Vinculante del Comité de Revisión de Biblias y Precedencia 1→8',
    status: 'OBLIGATORIA',
    context:
      'Sin jerarquía normativa clara, los conflictos entre estética, rendimiento, narrativa, calendario y QA se resuelven por jerarquía personal o política interna.',
    decision:
      'Todas las personas y directores quedan sujetos constitucionalmente al Comité de Revisión de Biblias y al Orden de Precedencia 1→8 de `MASTER INDEX 1.0`.',
    studioImpact:
      'Despersonaliza disputas y garantiza coherencia íntegra entre las 9 Biblias oficiales.',
    crossBibleAlignment: 'PE-MI-1.0 (Sección 6 y 7) · Todas las Biblias 1–8',
    relatedChapters: [11, 12, 13, 26, 28, 49],
  },
  {
    id: 'ADR-SM-004',
    title: 'Política de Tolerancia Cero sobre IA Generativa en Canon Final y Protección estricta de IP',
    status: 'OBLIGATORIA',
    context:
      'Las herramientas de IA generativa plantean graves riesgos legales en certificación de tiendas, filtración de propiedad intelectual y erosión de identidad humana.',
    decision:
      'Prohibir entrenar o introducir código/canon propietario en modelos públicos y prohibir IA generativa en activos finales visuales, musicales, narrativos o voces; autorizar únicamente asistencia aislada homologada en entornos sin retención sujeta a verificación humana integral.',
    studioImpact:
      'Garantiza Chain of Title limpio en Steam/Apple/Google, protege actores/artistas y blinda el patrimonio intelectual del estudio.',
    crossBibleAlignment: 'PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0 · PE-QA-1.0 (Certificación)',
    relatedChapters: [21, 32, 33, 34, 45],
  },
  {
    id: 'ADR-SM-005',
    title: 'Peer Review Universal e Inversión Obligatoria en Bus Factor ≥ 2',
    status: 'OBLIGATORIA',
    context:
      'Los sistemas mantenidos en solitario crean fragilidad institucional y bloqueos graves ante bajas, vacaciones o crecimiento del estudio.',
    decision:
      'Todo código productivo, shader complejo, guion crítico, mezcla maestra o pipeline de DevOps exige revisión entre pares (`SM-35`) y documentación `KBA_` compartida garantizando al menos 2–3 personas capacitadas por área.',
    studioImpact:
      'Multiplica calidad diaria, acelera onboarding de nuevos miembros y blinda continuidad operativa.',
    crossBibleAlignment: 'PE-TB-1.0 · PE-PR-1.0 · PE-QA-1.0',
    relatedChapters: [15, 16, 17, 35, 36],
  },
  {
    id: 'ADR-SM-006',
    title: 'Onboarding Protegido 30-60-90 y Separación Mentor vs Evaluador Directo',
    status: 'APROBADA',
    context:
      'Los nuevos integrantes dudan en hacer preguntas básicas si su único guía es también quien decide su periodo de prueba o salario.',
    decision:
      'Exigir plan 30-60-90 con estación lista 48h antes, cero horas extras en trimestre 1 y asignación de mentor independiente del evaluador jerárquico con horas descontadas en sprint.',
    studioImpact:
      'Acelera curva real de aprendizaje reduciendo rotación temprana en primer año.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-PR-1.0 (Capacidad)',
    relatedChapters: [16, 17, 18, 41],
  },
  {
    id: 'ADR-SM-007',
    title: 'Gobierno de Socios Externos bajo Mismos Estándares Éticos, InfoSec y Calidad',
    status: 'OBLIGATORIA',
    context:
      'La externalización sin control introduce riesgos de fuga de secretos, contaminación de licencias o precarización contraria a nuestros valores.',
    decision:
      'Todo proveedor externo supera homologación previa de InfoSec/IP, código de conducta ético y piloto remunerado conforme a `PE-PR-1.0`, bajo principio de acceso mínimo compartimentado.',
    studioImpact:
      'Escala capacidad manteniendo integridad ética, seguridad de secretos y coherencia AAA.',
    crossBibleAlignment: 'PE-PR-1.0 (PR-37, ADR-PRD-008) · PE-AB-1.0 · PE-AU-1.0',
    relatedChapters: [29, 32, 33, 45],
  },
  {
    id: 'ADR-SM-008',
    title: 'Sistema Institucional de Mejora Continua y Reserva Estratégica para R&D (10%)',
    status: 'APROBADA',
    context:
      'La presión operativa diaria absorbe toda innovación de herramientas y procesos si no existe espacio formal reservado.',
    decision:
      'Mantener el ciclo PDCA trimestral `CONTINUOUS_IMPROVEMENT_SYSTEM` conectado al cubo estratégico de innovación del 10% (`PE-PR-1.0` ADR-PRD-005) para experimentos acotados de proceso, R&D técnico y herramientas internas.',
    studioImpact:
      'Sostiene competitividad tecnológica y satisfacción profesional a 10 años sin perturbar estabilidad de producción.',
    crossBibleAlignment: 'PE-PR-1.0 (ADR-PRD-005) · PE-TB-1.0 · PE-QA-1.0 (QA-46)',
    relatedChapters: [18, 38, 39, 40, 46, 48],
  },
];

export const SM_NAMING_CONVENTIONS: readonly StudioNamingConvention[] = [
  {
    prefix: 'POL_',
    domain: 'Políticas Institucionales Vigentes',
    pattern: 'POL_<AREA>_<NNN>',
    example: 'POL_AI_SEC_001 / POL_WORK_WELL_004',
    owner: 'Director de Gobernanza & RRHH',
  },
  {
    prefix: 'RFC_',
    domain: 'Propuestas de Cambio y Decisiones Tipo 1',
    pattern: 'RFC_<YYYY>_<NNNN>',
    example: 'RFC_2026_0012',
    owner: 'Comité de Revisión / Proponente',
  },
  {
    prefix: 'ONB_',
    domain: 'Planes Individuales de Onboarding 30-60-90',
    pattern: 'ONB_<DEPT>_<YYYY>_<NNN>',
    example: 'ONB_NARR_2026_014',
    owner: 'Director de RRHH',
  },
  {
    prefix: 'MEM_',
    domain: 'Programas y Registros de Mentoría',
    pattern: 'MEM_<DEPT>_<YYYY>_<NNN>',
    example: 'MEM_AUD_2026_003',
    owner: 'RRHH & Discipline Leads',
  },
  {
    prefix: 'KBA_',
    domain: 'Artículos de Base de Conocimiento Interna',
    pattern: 'KBA_<SISTEMA_O_AREA>_<NNN>',
    example: 'KBA_SHADERS_004 / KBA_LOC_011',
    owner: 'Technical Director & Documentation Lead',
  },
  {
    prefix: 'CONF_',
    domain: 'Expedientes Confidenciales de Mediación / Ética',
    pattern: 'CONF_<YYYY>_<NNNN>',
    example: 'CONF_2026_0002 (Acceso Restringido HR/Ética)',
    owner: 'Comité Ético & RRHH',
  },
  {
    prefix: 'AUD_',
    domain: 'Auditorías Internas Organizativas y InfoSec',
    pattern: 'AUD_<AMBITO>_<YYYYQ#>',
    example: 'AUD_GOV_2026Q4 / AUD_INFOSEC_2026Q4',
    owner: 'Director de Calidad y Gobernanza',
  },
  {
    prefix: 'RND_',
    domain: 'Iniciativas de Innovación e I+D Acotadas',
    pattern: 'RND_<AREA>_<NNN>',
    example: 'RND_STREAM_005 / RND_QA_FUZZ_002',
    owner: 'Technical & Creative Directors',
  },
  {
    prefix: 'ADR-SM-',
    domain: 'Decisiones Constitucionales del Estudio',
    pattern: 'ADR-SM-<NNN>',
    example: 'ADR-SM-001 a ADR-SM-008',
    owner: 'CEO & Comité Ejecutivo',
  },
];

export const SM_GLOSSARY: readonly StudioGlossaryTerm[] = [
  {
    id: 'smgl_const',
    term: 'Constitución del Estudio (PE-SM-1.0)',
    area: 'Constitución y Gobierno',
    definition:
      'Norma fundacional que regula organización humana, valores, toma de decisiones, ética, IP, IA, bienestar y evolución a 10 años sin describir mecánicas del juego.',
    relatedChapters: [1, 12, 49],
  },
  {
    id: 'smgl_type12',
    term: 'Decisiones Tipo 1 vs Tipo 2',
    area: 'Constitución y Gobierno',
    definition:
      'Tipo 1 son decisiones irreversibles o multi-Biblia que exigen RFC y Comité; Tipo 2 son decisiones locales reversibles delegadas directamente al especialista.',
    relatedChapters: [11, 26],
  },
  {
    id: 'smgl_disagree',
    term: 'Disagree and Commit',
    area: 'Constitución y Gobierno',
    definition:
      'Principio que exige debate franco y basado en datos antes de cerrar una decisión, seguido de apoyo leal colectivo una vez adoptada.',
    relatedChapters: [11, 28],
  },
  {
    id: 'smgl_dualtrack',
    term: 'Doble Escalera Profesional (IC vs Gestión)',
    area: 'Cultura y Talento',
    definition:
      'Sistema de carrera con igualdad de rango y remuneración entre especialistas técnicos/creativos (Principal/Fellow) y gestores de personas (Lead/Director).',
    relatedChapters: [8, 10],
  },
  {
    id: 'smgl_busfactor',
    term: 'Bus Factor ≥ 2–3',
    area: 'Cultura y Talento',
    definition:
      'Indicador de resiliencia humana que prohíbe concentrar conocimiento crítico exclusivo en una sola persona mediante Peer Review y base `KBA_`.',
    relatedChapters: [15, 35],
  },
  {
    id: 'smgl_psychsafety',
    term: 'Seguridad Psicológica',
    area: 'Cultura y Talento',
    definition:
      'Clima donde reportar errores, desacuerdos respetuosos o alertas tempranas de riesgo se recompensa y jamás genera represalias.',
    relatedChapters: [5, 28, 41],
  },
  {
    id: 'smgl_makersched',
    term: 'Maker Schedule & Deep Work',
    area: 'Cultura y Talento',
    definition:
      'Protección sistemática de bloques continuos sin reuniones para permitir concentración profunda en programación, arte, diseño, escritura y composición.',
    relatedChapters: [19, 20, 42],
  },
  {
    id: 'smgl_shadowit',
    term: 'Shadow IT',
    area: 'Seguridad, IP e IA',
    definition:
      'Uso no autorizado de servicios externos, cuentas personales o modelos de IA fuera del catálogo homologado; estrictamente prohibido para activos del estudio.',
    relatedChapters: [21, 33, 34],
  },
  {
    id: 'smgl_chainoftitle',
    term: 'Chain of Title & SBOM',
    area: 'Seguridad, IP e IA',
    definition:
      'Trazabilidad contractual completa que demuestra titularidad legal limpia sobre cada línea de código, fuente, textura, audio y librería incluida en el juego.',
    relatedChapters: [32, 45],
  },
  {
    id: 'smgl_disclosure',
    term: 'Disclosure Flag de IA',
    area: 'Seguridad, IP e IA',
    definition:
      'Declaración obligatoria y auditoría de cualquier asistencia auxiliar mediante herramientas homologadas aisladas, manteniendo prohibición total en activos finales del jugador.',
    relatedChapters: [34, 46],
  },
  {
    id: 'smgl_respectdown',
    term: 'Respect the Downstream Team',
    area: 'Mejora y Escalado 10 Años',
    definition:
      'Regla ética de entrega interdepartamental que exige verificar el propio trabajo bajo checklist antes de transferirlo al departamento siguiente.',
    relatedChapters: [22, 35],
  },
  {
    id: 'smgl_pdca',
    term: 'Ciclo PDCA de Mejora Continua',
    area: 'Mejora y Escalado 10 Años',
    definition:
      'Bucle institucional Captura → Análisis Blameless → Experimento Acotado → Estandarización → Auditoría Trimestral.',
    relatedChapters: [38, 46],
  },
  {
    id: 'smgl_sustainscale',
    term: 'Sustainable Scaling',
    area: 'Mejora y Escalado 10 Años',
    definition:
      'Política de crecimiento controlado de plantilla manteniendo células autónomas de 6–10 personas y sin diluir cultura, mentoría ni estándares.',
    relatedChapters: [6, 7, 44, 48],
  },
  {
    id: 'smgl_relevo',
    term: 'Planificación de Sucesión Decenal',
    area: 'Mejora y Escalado 10 Años',
    definition:
      'Preparación sistemática de futuros directores y especialistas principales garantizando continuidad cultural y operativa durante 10 años.',
    relatedChapters: [17, 47, 48],
  },
];

export const SM_CHAPTERS_PART_3: readonly StudioManualChapter[] = [
  {
    id: 'sm_35',
    number: 35,
    code: 'SM-35',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Revisión entre compañeros (Peer Review)',
    ownerRole: 'Technical Director & Directores de Disciplina',
    objectives: [
      'Institucionalizar la revisión constructiva entre pares en código, diseño, niveles, arte, guion, audio y documentación como mecanismo diario de aprendizaje colectivo y barrera temprana de defectos.',
    ],
    principles: [
      'Nadie revisa para demostrar superioridad; revisamos juntos para proteger al compañero y elevar la obra común.',
    ],
    mandatoryRules: [
      'Ningún cambio relevante de código, configuración económica, prefab crítico o documento oficial entra a rama principal sin aprobación de al menos un par competente.',
      'Revisión en < 24 horas laborables para evitar bloqueos de flujo ("Review SLA").',
    ],
    responsibilities: [
      'El autor facilita PRs pequeños con contexto claro; el revisor distingue claramente entre bloqueante de norma (`MUST`) y sugerencia opcional (`NIT`).',
    ],
    processes: [
      'Revisión en código (Git PR), Críticas semanales de Arte/Audio ("Dailies & Critique Rooms"), Lecturas de Mesa de Guion ("Table Reads") y revisión cruzada de diseño.',
    ],
    standards: [
      'Feedback siempre específico, respetuoso, argumentado con la Biblia pertinente y orientado a soluciones.',
    ],
    risks: 'Revisiones superficiales ("LGTM sin leer") por falta de tiempo, o revisiones hostiles que intimidan a juniors.',
    mitigationStrategies: 'Capar tamaño de PRs/entregas revisables y auditar tono y tiempos de respuesta en métricas de salud de equipo.',
    complianceCriteria: [
      '100% de entregas productivas críticas revisadas por pares antes de integración.',
    ],
    practicalExamples: [
      'En la Critique Room semanal de Arte, un senior felicita primero el silueteado de un faro costero y sugiere con precisión reducir contraste de musgo siguiendo la regla 60-30-10 de `PE-AB-1.0`.',
    ],
    bibleRelations: [
      'Technical Bible 1.0 · Art Bible 1.0 · Narrative Bible 1.0 · Audio Bible 1.0.',
    ],
    crossReferences: ['SM-15', 'SM-22', 'SM-30', 'SM-38'],
  },
  {
    id: 'sm_36',
    number: 36,
    code: 'SM-36',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Gestión de activos digitales',
    ownerRole: 'Director de Operaciones & Art/Audio Leads',
    objectives: [
      'Establecer custodia ordenada, respaldo, trazabilidad de fuentes maestras ("Source Assets") y gobierno de almacenamiento del patrimonio digital del estudio durante diez años.',
    ],
    principles: [
      'Perder los archivos fuente editables de un asset compilado equivale a perder la capacidad de mantenerlo en futuros años.',
    ],
    mandatoryRules: [
      'Todo archivo fuente maestro (`.blend`/`.psd`/`.wav` sin comprimir/proyectos DAW/ficheros fuente de diseño) se deposita en almacenamiento versionado centralizado del estudio, jamás solo en discos locales.',
      'La estructura física de carpetas en motor y convenciones técnicas obedecen íntegramente a `PE-TB-1.0`, `PE-AB-1.0` y `PE-AU-1.0`; `PE-SM-1.0` garantiza custodia, copias 3-2-1 y retención histórica.',
    ],
    responsibilities: [
      'IT/DevOps ejecuta estrategia de backup 3-2-1 (3 copias, 2 medios, 1 externa inmutable) incluyendo fuentes maestras de gran tamaño.',
    ],
    processes: [
      'Archivado inmutable de fuentes maestras al cerrar cada hito mayor (VS, Gold Master, cada Expansión anual).',
    ],
    standards: [
      'Integridad verificada periódicamente mediante checksums en almacenamiento de archivo frío.',
    ],
    risks: 'Pérdida de sesiones originales de mezcla, mallas high-poly o archivos fuente tras fallar el portátil de un ex-empleado.',
    mitigationStrategies: 'Sincronización obligatoria al repositorio maestro de fuentes antes de dar por cerrada toda tarea `DoD`.',
    complianceCriteria: [
      '100% de activos publicados con fuente editable archivada y respaldada en 3-2-1.',
    ],
    practicalExamples: [
      'Al cerrar la banda sonora de Año 1 (Gibraltar), Audio archiva los stems limpios, partituras y proyectos DAW en la bóveda maestra permitiendo remasterizar o adaptar música en Año 6.',
    ],
    bibleRelations: [
      'Technical Bible 1.0 · Art Bible 1.0 · Audio Bible 1.0 · Production Bible 1.0 (PR-39 Activos).',
    ],
    crossReferences: ['SM-21', 'SM-32', 'SM-33', 'SM-48'],
  },
  {
    id: 'sm_37',
    number: 37,
    code: 'SM-37',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Gestión de incidencias internas',
    ownerRole: 'Director de Operaciones & IT/Production Leads',
    objectives: [
      'Resolver fallos internos que detienen la productividad del estudio (caídas de Git/CI, licencias caídas, granja QA offline, fallos de red u oficina) con la misma disciplina que las crisis de jugadores.',
    ],
    principles: [
      'Una herramienta interna rota que bloquea a 40 personas durante 2 horas cuesta al estudio 80 horas de proyecto; se atiende como prioridad P0 interna.',
    ],
    mandatoryRules: [
      'Canal único de soporte técnico interno (`IT/DevOps Helpdesk`) con clasificación clara de urgencia según número de personas bloqueadas.',
      'Nota: las incidencias del producto/servicio hacia jugadores se rigen exclusivamente por `PE-QA-1.0` (`QA-08`..`QA-11`, `QA-40`); este capítulo gobierna soporte interno al equipo humano.',
    ],
    responsibilities: [
      'IT/DevOps atiende bloqueos de estación/herramienta en ≤ 30 min para incidencias bloqueantes y mantiene equipos de reemplazo listos ("Hot Swap Laptops").',
    ],
    processes: [
      'Triaje instantáneo → Workaround temporal para desbloquear personas → Reparación definitiva → Registro en `KBA_` si es recurrente.',
    ],
    standards: [
      'SLA de respuesta interna: Bloqueo de Equipo Completo ≤ 15 min · Bloqueo Individual ≤ 1 h · Solicitud estándar ≤ 1 día.',
    ],
    risks: 'Estudios sin soporte ágil donde ingenieros o artistas pierden días enteros intentando reparar por su cuenta permisos o discos dañados.',
    mitigationStrategies: 'Equipos preconfigurados de repuesto y monitorización interna de salud de CI/repositorios.',
    complianceCriteria: [
      'Cumplimiento ≥ 95% de SLAs internos y satisfacción de equipo con soporte interno ≥ 85%.',
    ],
    practicalExamples: [
      'Si falla el servidor de caché de assets a las 10:00, DevOps activa espejo secundario en 10 min y publica instrucciones de fallback en el canal operativo evitando detener al equipo de Arte.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (Herramientas/CI) · QA Bible 1.0 (Incidentes Live separados).',
    ],
    crossReferences: ['SM-19', 'SM-21', 'SM-38', 'SM-43'],
  },
  {
    id: 'sm_38',
    number: 38,
    code: 'SM-38',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Mejora continua',
    ownerRole: 'Director de Operaciones & Head of Production',
    objectives: [
      'Operar institucionalmente el Sistema de Mejora Continua PDCA de 5 pasos (`CONTINUOUS_IMPROVEMENT_SYSTEM`) reduciendo fricción, retrabajo y desperdicio año tras año.',
    ],
    principles: [
      'La excelencia no es un estado estático tras lanzar 1.0, sino un hábito diario de pulir cómo trabajamos.',
    ],
    mandatoryRules: [
      'Toda retrospectiva de sprint/hito genera máximo 2 acciones concretas con dueño y fecha en lugar de 15 deseos vagos.',
      'Revisión obligatoria a los 30 días de cada mejora implantada para confirmar resultado real o revertir si empeoró el flujo.',
    ],
    responsibilities: [
      'Producers y Leads facilitan retrospectivas seguras; Dirección financia automatizaciones y mejoras de herramientas detectadas.',
    ],
    processes: [
      'Ejecución del ciclo de 5 etapas: Captura → Análisis Causal Blameless → Experimento Acotado → Estandarización → Auditoría Trimestral de Eficacia.',
    ],
    standards: [
      'Registro abierto de mejoras logradas ("Improvement Ledger") visible para todo el estudio.',
    ],
    risks: 'Retrospectivas ritualistas donde se repiten las mismas quejas cada trimestre sin que nadie tenga capacidad para arreglarlas.',
    mitigationStrategies: 'Presupuesto protegido de mejora de herramientas (20% en `PE-PR-1.0` ADR-PRD-005) garantizando ejecución real.',
    complianceCriteria: [
      '≥ 75% de acciones de mejora seleccionadas cerradas y verificadas dentro del trimestre siguiente.',
    ],
    practicalExamples: [
      'Tras detectar 3 sprints seguidos fricción al validar paquetes de localización, un ingeniero de herramientas automatiza el pre-chequeo de claves eliminando 6 horas semanales de revisión manual.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (ADR-PRD-005) · QA Bible 1.0 (QA-40 Post-mortems).',
    ],
    crossReferences: ['SM-15', 'SM-35', 'SM-39', 'SM-40', 'SM-47'],
    diagramAscii: `
[1. Captura Diaria/Sprint] ──▶ [2. Análisis Blameless] ──▶ [3. Experimento Acotado (10%)]
          ▲                                                             │
          └────── [5. Auditoría 90d] ◀────── [4. Estandarización] ◀─────┘
`.trim(),
  },
  {
    id: 'sm_39',
    number: 39,
    code: 'SM-39',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Innovación',
    ownerRole: 'Creative Director & Technical Director',
    objectives: [
      'Canalizar la creatividad experimental de todo el estudio dentro de marcos seguros que protejan las fechas de producción y respeten el canon de las Biblias.',
    ],
    principles: [
      'Innovar con propósito es crear mejores experiencias o flujos más limpios; cambiar cosas estables sin mejora probada es capricho.',
    ],
    mandatoryRules: [
      'Las iniciativas experimentales nacen en "Game Jams / Hack Weeks" internas trimestrales o prototipos en rama aislada sin tocar la estabilidad de producción.',
      'Toda innovación que aspire a entrar en PROJECT ESTRECHO debe probar compatibilidad anti-P2W, paridad PC/Móvil y coherencia de tono antes de presentarse al Comité.',
    ],
    responsibilities: [
      'Creative & Technical Directors seleccionan y patrocinan anualmente las mejores ideas nacidas en cualquier nivel jerárquico del estudio (incluidos Juniors y QA).',
    ],
    processes: [
      'Dos días semestrales de "Estrecho Craft & Innovation Days" donde equipos mixtos prototipan libremente mejoras jugables, acústicas, de accesibilidad o herramientas.',
    ],
    standards: [
      'Evaluación objetiva por mérito de la idea sin importar el cargo ni la antigüedad de quien la propone.',
    ],
    risks: 'Confundir innovación con inyección descontrolada de "Feature Creep" en mitad de Beta.',
    mitigationStrategies: 'Separación física de ramas de prototipo respecto a entregas de hito y filtro estricto de entrada por Roadmap (`PE-PR-1.0`).',
    complianceCriteria: [
      'Al menos 2 sesiones anuales de innovación celebradas con ideas documentadas en archivo interno.',
    ],
    practicalExamples: [
      'Un analista QA y un artista técnico prototipan en Innovation Days un visor rápido de oclusión térmica/sonora para móvil que termina reduciendo semanas de optimización en Año 1.',
    ],
    bibleRelations: [
      'Game Design Bible 1.0 · Technical Bible 1.0 · Production Bible 1.0 (ADR-PRD-005).',
    ],
    crossReferences: ['SM-04', 'SM-38', 'SM-40', 'SM-48'],
  },
  {
    id: 'sm_40',
    number: 40,
    code: 'SM-40',
    partId: 'sm_part_3_ethics_ip_ai_assets',
    title: 'Investigación y desarrollo',
    ownerRole: 'Technical Director & Director de Operaciones',
    objectives: [
      'Gobernar formalmente proyectos de I+D (R&D) de medio/largo plazo en rendimiento multiplataforma, física marítima avanzada, herramientas de pipeline y arquitecturas futuras.',
    ],
    principles: [
      'El I+D serio tiene hipótesis clara, criterio de parada temprana ("Kill Criteria") y transferencia planificada al producto.',
    ],
    mandatoryRules: [
      'Todo proyecto `RND_` opera con asignación explícita del cubo estratégico del 10% sin robar horas invisibles a entregas comprometidas.',
      'Revisión por etapas cada 6 semanas evaluando continuidad, pivote o cierre digno con aprendizaje documentado (`KBA_`).',
    ],
    responsibilities: [
      'Technical Director lidera la cartera anual de I+D técnico; Creative Director valida prototipos de experiencia interactiva futura.',
    ],
    processes: [
      'Propuesta `RND_` → Presupuesto de semanas → Sandbox aislado → Demo de viabilidad técnica y móvil → Decisión de transferencia o archivo aprendido.',
    ],
    standards: [
      'Los fracasos técnicos en I+D bien documentados se consideran éxito de investigación porque evitan errores costosos en producción.',
    ],
    risks: 'Proyectos de I+D zombis que consumen recursos años enteros por orgullo académico sin retorno real al estudio ni al jugador.',
    mitigationStrategies: 'Criterios objetivos de cierre ("Kill Criteria") firmados al abrir cada proyecto `RND_`.',
    complianceCriteria: [
      '100% de proyectos R&D con ficha `RND_`, revisión cada 6 semanas y lecciones publicadas.',
    ],
    practicalExamples: [
      'Proyecto `RND_NAVAL_003` investiga simulación ligera de corrientes del Estrecho para Año 3 verificando primero viabilidad de CPU en smartphones de gama media antes de comprometer diseño de expansión.',
    ],
    bibleRelations: [
      'Technical Bible 1.0 · Production Bible 1.0 (PR-48 Año 4) · QA Bible 1.0.',
    ],
    crossReferences: ['SM-18', 'SM-38', 'SM-39', 'SM-48'],
  },
  {
    id: 'sm_41',
    number: 41,
    code: 'SM-41',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Gestión del bienestar del equipo',
    ownerRole: 'Director de RRHH & CEO',
    objectives: [
      'Proteger integralmente salud física, equilibrio personal, ergonomía de trabajo remoto/presencial, conciliación familiar y pausas restauradoras reales tras lanzamientos.',
    ],
    principles: [
      'Las personas sanas y descansadas toman mejores decisiones creativas y cometen diez veces menos bugs críticos que equipos exhaustos.',
    ],
    mandatoryRules: [
      'Horario núcleo colaborativo razonable con flexibilidad en extremos para conciliación personal y cuidado familiar.',
      'Bloqueo obligatorio de descanso compensatorio y días de recuperación del estudio ("Studio Recharge Days") tras lanzamientos mayores o cierre de expansión anual.',
      'Cualquier guardia nocturna o fin de semana de Live Ops conlleva compensación económica explícita + tiempo libre compensatorio equivalente innegociable.',
    ],
    responsibilities: [
      'RRHH supervisa disfrute real de vacaciones (mínimo obligatorio anual disfrutado sin acumulación patológica) y ergonomía del puesto.',
    ],
    processes: [
      'Plan de bienestar anual: cobertura de salud/apoyo psicológico confidencial, ayudas de ergonomía para trabajo remoto y seguimiento real de vacaciones tomadas cada trimestre.',
    ],
    standards: [
      'Prohibido contactar o presionar a miembros que estén disfrutando sus vacaciones o bajas médicas.',
    ],
    risks: 'Cultura silenciosa donde nadie pide vacaciones por culpa hacia el equipo o temor a retrasar entregas.',
    mitigationStrategies: 'Líderes obligados a dar ejemplo tomando sus propias vacaciones completas y garantizando cobertura previa en sprint.',
    complianceCriteria: [
      '100% plantilla disfruta sus días anuales de descanso; uso activo de días de recuperación post-hito.',
    ],
    practicalExamples: [
      'Tras estabilizar las 72h posteriores al Lanzamiento Mundial, el estudio alterna dos turnos consecutivos de descanso extendido para que todo el equipo recupere energía sin desatender la guardia.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-02, PR-35) · Studio Manual SM-05/SM-42.',
    ],
    crossReferences: ['SM-05', 'SM-10', 'SM-42', 'SM-47'],
  },
  {
    id: 'sm_42',
    number: 42,
    code: 'SM-42',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Prevención del burnout',
    ownerRole: 'Director de RRHH, Head of Production & Leads',
    objectives: [
      'Detectar e intervenir tempranamente sobre señales de sobrecarga cognitiva, fatiga emocional o estrés sostenido mucho antes de llegar al agotamiento clínico o renuncia.',
    ],
    principles: [
      'El burnout raramente es culpa de la resistencia individual de la persona; casi siempre es síntoma de mala planificación, ambigüedad crónica o conflicto no resuelto.',
    ],
    mandatoryRules: [
      'Regla de Alerta Temprana de Capacidad: si un equipo o persona supera el umbral planificado dos sprints consecutivos o acumula horas extras reiteradas, Producción está obligada a recortar o reescalonar alcance inmediatamente.',
      'Apoyo psicológico confidencial financiado por el estudio disponible sin necesidad de pasar por aprobación de jefe.',
    ],
    responsibilities: [
      'Leads aprenden a detectar síntomas tempranos en 1-on-1 (cinismo súbito, fatiga persistente, pérdida de foco) y actúan junto a RRHH reequilibrando carga sin penalización.',
    ],
    processes: [
      'Monitorización mensual agregada de horas de conexión nocturna, saldos de vacaciones, carga de guardias Live Ops y rotación de tareas difíciles (como moderación o respuesta de crisis repetida).',
    ],
    standards: [
      'Rotación obligatoria de personas en tareas de alto desgaste emocional (soporte de crisis, Triage intensivo de lanzamiento) tras bloques máximos definidos.',
    ],
    risks: 'Esperar a que un especialista brillante presente su dimisión repentina por agotamiento acumulado durante seis meses.',
    mitigationStrategies: 'Revisiones proactivas de carga cada sprint + conversaciones seguras de ajuste de ritmo antes de llegar al límite.',
    complianceCriteria: [
      'Rotación no deseada por agotamiento < 3% anual; promedio anual de horas extras estructurales ≈ 0.',
    ],
    practicalExamples: [
      'Al notar que el mismo ingeniero Backend cubrió tres alertas nocturnas en dos semanas de lanzamiento de evento, Operations reasigna su semana siguiente a tareas ligeras sin guardias y le concede días libres inmediatos.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (ADR-PRD-002) · QA Bible 1.0 (Turnos Follow-the-Sun).',
    ],
    crossReferences: ['SM-10', 'SM-20', 'SM-41', 'SM-47'],
  },
  {
    id: 'sm_43',
    number: 43,
    code: 'SM-43',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Gestión de crisis',
    ownerRole: 'CEO, Studio Director & Director de Operaciones',
    objectives: [
      'Gobernar la respuesta ejecutiva del estudio ante crisis institucionales graves: emergencias humanas o de seguridad física, brechas corporativas de datos, crisis públicas graves de reputación, insolvencia de socio crítico o pérdida de liderazgo clave.',
      '(Diferenciado de crisis técnicas de servidores/economía del juego, cubiertas en `PE-QA-1.0` QA-40 y DRP QA-45).',
    ],
    principles: [
      'Prioridad absoluta: primero las personas y su seguridad, segundo la verdad verificada y la responsabilidad legal, tercero la reputación institucional.',
    ],
    mandatoryRules: [
      'Activación inmediata del Comité de Crisis Ejecutiva (CEO, Studio Director, Operations, Legal/PR, RRHH y área afectada).',
      'Portavocía única coordinada: ningún empleado ni directivo declara por cuenta propia ante prensa o redes durante una crisis corporativa activa.',
    ],
    responsibilities: [
      'CEO asume liderazgo último y representación externa en crisis mayores; RRHH atiende inmediatamente impacto en plantilla y familias.',
    ],
    processes: [
      'Activación < 1h → Verificación exclusiva de hechos confirmados → Protección de personas/sistemas → Comunicación interna honesta primero al equipo antes que a prensa → Seguimiento y Post-mortem institucional.',
    ],
    standards: [
      'Lista de contactos de emergencia actualizada fuera de línea y plan de continuidad operativa corporativa revisado cada año.',
    ],
    risks: 'Comunicados contradictorios en redes, silencio que abandona al equipo ante rumores o parálisis legal.',
    mitigationStrategies: 'Simulacro anual ejecutivo de crisis corporativa (además de los simulacros técnicos DRP de `PE-QA-1.0`).',
    complianceCriteria: [
      'Plan de Continuidad Institucional actualizado y probado anualmente.',
    ],
    practicalExamples: [
      'Ante una filtración externa grave de material confidencial, el Comité protege primero al equipo afectado frente a acoso en redes, informa con transparencia interna, audita origen técnico sin cazas de brujas y publica respuesta medida.',
    ],
    bibleRelations: [
      'QA & Live Operations Bible 1.0 (QA-40, QA-45 Crisis Técnicas/DRP) · Studio Manual SM-33.',
    ],
    crossReferences: ['SM-27', 'SM-29', 'SM-33', 'SM-46'],
  },
  {
    id: 'sm_44',
    number: 44,
    code: 'SM-44',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Preparación para crecimiento del estudio',
    ownerRole: 'CEO, Director de RRHH & Director de Operaciones',
    objectives: [
      'Escalar la plantilla, sedes/remoto e infraestructura sin romper la cohesión cultural, velocidad de comunicación ni excelencia artesanal de un estudio ágil.',
    ],
    principles: [
      'Crecer en número de personas no multiplica linealmente el rendimiento si no se preparan antes líderes, onboarding y herramientas.',
    ],
    mandatoryRules: [
      'Prohibido duplicar la plantilla de un departamento en menos de 12 meses sin reforzar antes su capa de Leads, Mentores y automatización CI.',
      'Replicación celular: cuando una unidad supera 10–12 personas se divide ordenadamente en dos células con fronteras claras (`SM-07`).',
    ],
    responsibilities: [
      'HR y Production planifican contratación con 6 meses de anticipación respecto a expansión o nuevo proyecto.',
    ],
    processes: [
      'Checklist de Preparación de Escala antes de abrir ola de contrataciones: Capacidad de Mentores disponible + Documentación actualizada + Presupuesto de herramientas + Plan de Espacios/Equipos.',
    ],
    standards: [
      'Mantener siempre una ratio sana entre perfiles Senior/Principal y Mid/Junior (mínimo 1 Senior por cada 2–3 perfiles en desarrollo).',
    ],
    risks: 'Ley de Brooks: incorporar decenas de personas tarde creyendo que acelerará un hito, colapsando a los seniors en entrevistas y onboarding.',
    mitigationStrategies: 'Freno automático de contrataciones si la capacidad de mentoría y evaluación baja de umbral mínimo.',
    complianceCriteria: [
      'Superación de auditoría de capacidad de onboarding antes de cada ola de crecimiento > 15%.',
    ],
    practicalExamples: [
      'Para preparar el crecimiento hacia Año 5–6, el estudio forma primero a 4 nuevos Leads internos mediante el programa de mentoría un año antes de abrir las nuevas plazas.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-35 Planificación de recursos) · Studio Manual SM-07/SM-16/SM-48.',
    ],
    crossReferences: ['SM-06', 'SM-07', 'SM-16', 'SM-48'],
  },
  {
    id: 'sm_45',
    number: 45,
    code: 'SM-45',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Relación con socios externos',
    ownerRole: 'Executive Producer, Legal & Director de Operaciones',
    objectives: [
      'Gobernar con justicia, rigor legal y respeto humano la colaboración con co-desarrolladores, estudios de arte/audio externos, actores de voz, agencias de localización y auditores.',
    ],
    principles: [
      'Tratamos a los socios externos como colaboradores profesionales dignos, pagando puntualmente y dando especificaciones claras; jamás externalizamos el crunch ni la precariedad.',
    ],
    mandatoryRules: [
      'Todo proveedor supera homologación ética, seguridad/NDA, cesión limpia de IP (`SM-32`) y prohibición expresa de subcontratación oculta sin permiso.',
      'Las métricas técnicas de entrega de activos de proveedores se rigen por `PE-PR-1.0` (PR-37, ADR-PRD-008); este capítulo regula la gobernanza ética, contractual y de trato.',
    ],
    responsibilities: [
      'Legal & Operations verifican contratos justos y cumplimiento ético; Outsourcing Producers garantizan feedback rápido (< 48h) evitando bloqueos de pago.',
    ],
    processes: [
      'Selección ética → Homologación InfoSec/IP → Piloto remunerado → Operación continua con revisiones bidireccionales semestrales de satisfacción.',
    ],
    standards: [
      'Pagos puntuales conforme a hito entregado sin retenciones arbitrarias; reconocimiento en créditos del juego a colaboradores acreditables.',
    ],
    risks: 'Asociarse con estudios opacos con prácticas laborales abusivas o baja seguridad documental dañando la reputación moral e IP de PROJECT ESTRECHO.',
    mitigationStrategies: 'Cláusula de Auditoría Ética e InfoSec en todos los contratos marco y verificación antes de renovar acuerdos anuales.',
    complianceCriteria: [
      '100% de contratos vigentes con NDA, Chain of Title, cláusula anti-subcontratación no autorizada y evaluación anual aprobada.',
    ],
    practicalExamples: [
      'Incluir crédito oficial nominal a todo el elenco actoral de voz y equipos estables de localización y co-desarrollo en la pantalla de Créditos del Menú Principal.',
    ],
    bibleRelations: [
      'Production Bible 1.0 (PR-37 Proveedores externos, ADR-PRD-008) · Narrative/Audio Bibles · Studio Manual SM-29/32/33.',
    ],
    crossReferences: ['SM-29', 'SM-32', 'SM-33', 'SM-34'],
  },
  {
    id: 'sm_46',
    number: 46,
    code: 'SM-46',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Auditorías internas',
    ownerRole: 'Director de Calidad y Gobernanza & Comité Ejecutivo',
    objectives: [
      'Comprobar de manera objetiva y periódica que la Constitución del Estudio se cumple en la realidad cotidiana de liderazgo, seguridad, ética, documentación e IA.',
      '(Diferenciado de auditorías técnicas de producto/tienda, gobernadas en `PE-QA-1.0` QA-47).',
    ],
    principles: [
      'Lo que no se revisa con ojos independientes termina erosionándose bajo la rutina diaria.',
    ],
    mandatoryRules: [
      'Calendario anual fijo de auditorías organizativas (`AUD_`): Gobernanza Documental, InfoSec/IP/IA, Equidad/Bienestar y Cumplimiento de Socios Externos.',
    ],
    responsibilities: [
      'Director de Calidad y Gobernanza presenta resultados consolidados ante el Comité Ejecutivo y publica resumen de hallazgos y plan de acción al estudio.',
    ],
    processes: [
      'Inspección muestral + Entrevistas confidenciales + Revisión de accesos/licencias + Informe con clasificación de hallazgos y plazos de corrección.',
    ],
    standards: [
      'Ningún departamento se audita únicamente a sí mismo; participa siempre al menos un auditor par independiente.',
    ],
    risks: 'Convertir las auditorías en trámites burocráticos superficiales ("Check-the-box") sin consecuencia real ante incumplimientos.',
    mitigationStrategies: 'Vincular cierre de hallazgos mayores (`≤ 30 días`) a objetivos trimestrales de los Directores implicados.',
    complianceCriteria: [
      '4 auditorías internas anuales completadas a tiempo y 100% de hallazgos críticos cerrados en plazo.',
    ],
    practicalExamples: [
      'La auditoría semestral `AUD_INFOSEC_2026Q4` verifica que las cuentas de dos colaboradores externos que finalizaron contrato hace 2 meses quedaron revocadas el mismo día de cierre.',
    ],
    bibleRelations: [
      'QA & Live Operations Bible 1.0 (QA-47 Auditorías de Producto) · MASTER INDEX 1.0.',
    ],
    crossReferences: ['SM-12', 'SM-29', 'SM-33', 'SM-34', 'SM-47'],
  },
  {
    id: 'sm_47',
    number: 47,
    code: 'SM-47',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Indicadores de rendimiento organizativo',
    ownerRole: 'CEO, Director de RRHH & Director de Operaciones',
    objectives: [
      'Medir objetivamente la salud humana, eficiencia operativa y sostenibilidad institucional del estudio evitando medir horas sentadas o métricas fáciles engañosas.',
    ],
    principles: [
      'Medimos salud del sistema organizativo (retención, seguridad psicológica, predictibilidad, Bus Factor, aprendizaje), jamás vigilancia invasiva de empleados.',
    ],
    mandatoryRules: [
      'PROHIBICIÓN ABSOLUTA de software de vigilancia intrusiva individual ("Bossware", capturas aleatorias de pantalla, conteo de pulsaciones de teclado).',
      'Evaluación siempre enfocada en entregas de valor, impacto colaborativo y salud colectiva.',
    ],
    responsibilities: [
      'RRHH y Operaciones publican trimestralmente el Tablero de Salud Organizativa para Dirección y Leads.',
    ],
    processes: [
      'Seguimiento de 6 indicadores troncales: (1) Retención Anual Voluntaria de Talento (≥ 92%), (2) eNPS / Índice de Seguridad Psicológica (≥ 80%), (3) Horas Extras Estructurales (≈ 0), (4) Éxito Onboarding día 90 (≥ 90%), (5) Cumplimiento Bus Factor ≥ 2 (100%), (6) Tiempo medio de decisión en RFC/Bloqueos (≤ 48h).',
    ],
    standards: [
      'Todos los datos de encuestas y pulso se reportan estrictamente agregados y anonimizados preservando confidencialidad.',
    ],
    risks: 'Convertir métricas organizativas en objetivos punitivos ("Ley de Goodhart") forzando a los equipos a ocultar problemas.',
    mitigationStrategies: 'Interpretación cualitativa acompañada de contexto y conversación directa en 1-on-1 y Town Halls.',
    complianceCriteria: [
      'Tablero de Salud Organizativa actualizado y revisado en las 4 reuniones trimestrales del año.',
    ],
    practicalExamples: [
      'Si el tiempo de decisión en RFC sube de 48h a 9 días en un trimestre, Operaciones simplifica el paso de revisión cruzada antes de que frene a los equipos.',
    ],
    bibleRelations: [
      'Production Bible 1.0 · QA Bible 1.0 (QA-37 KPIs técnicos separados).',
    ],
    crossReferences: ['SM-05', 'SM-06', 'SM-38', 'SM-41', 'SM-42'],
  },
  {
    id: 'sm_48',
    number: 48,
    code: 'SM-48',
    partId: 'sm_part_4_people_growth_audits',
    title: 'Evolución del estudio durante diez años',
    ownerRole: 'CEO, Studio Director & Comité Ejecutivo',
    objectives: [
      'Trazar el mapa institucional a diez años (`TEN_YEAR_STUDIO_EVOLUTION`) asegurando la transición limpia desde estudio mono-proyecto centrado en lanzar PROJECT ESTRECHO hasta institución creativa sostenible multiproyecto con relevo generacional intacto.',
    ],
    principles: [
      'Los grandes estudios duran décadas porque saben renovarse tecnológicamente y formar sucesores antes de que sus fundadores se agoten.',
    ],
    mandatoryRules: [
      'Planificación quinquenal revisada cada año asegurando que el sostenimiento de PROJECT ESTRECHO (Años 0–5 y más allá) y las nuevas iniciativas de I+D nunca compitan destructivamente por las mismas personas.',
      'Plan de sucesión documentado para el 100% de direcciones estratégicas a partir del Año 3.',
    ],
    responsibilities: [
      'CEO y Studio Director dirigen la planificación estratégica decenal preparando la siguiente generación de Directores y Principal Specialists.',
    ],
    processes: [
      'Cinco fases bienales de madurez organizativa (`Años 1–2` → `Años 3–4` → `Años 5–6` → `Años 7–8` → `Años 9–10`) con puertas constitucionales de revisión.',
    ],
    standards: [
      'Inviolabilidad constitucional de los 15 principios fundacionales y la promesa ética al jugador durante toda la década.',
    ],
    risks: 'Estancamiento tras el éxito de lanzamiento ("One-Hit Studio") o colapso cultural al intentar operar dos juegos simultáneos sin madurez previa.',
    mitigationStrategies: 'Creación gradual de plataforma compartida en Años 5–6 solo tras demostrar estabilidad sostenida en Años 1–4.',
    complianceCriteria: [
      'Revisión anual del mapa decenal y existencia de al menos un sucesor interno identificado y mentorizado por puesto directivo.',
    ],
    practicalExamples: [
      'En Año 5, la directora de diseño formada internamente desde Mid en Año 0 asume la dirección creativa de una nueva vertical mientras el Director fundador pasa a supervisar coherencia global del estudio.',
    ],
    bibleRelations: [
      'Sonic Identity Manual 1.0 (Horizonte 10 años) · Production Bible 1.0 (PR-48) · QA Bible 1.0 (QA-46).',
    ],
    crossReferences: ['SM-01', 'SM-06', 'SM-40', 'SM-44', 'SM-49'],
    diagramAscii: `
[Años 1–2: Consolidación Dual-Track] ──▶ [Años 3–4: Madurez & Saneamiento] ──▶ [Años 5–6: Multi-Célula + R&D]
                                                                                              │
[Años 9–10: Legado & Relevo Directivo] ◀── [Años 7–8: Plataforma Compartida Multi-IP] ◀──────┘
`.trim(),
  },
  {
    id: 'sm_49',
    number: 49,
    code: 'SM-49',
    partId: 'sm_part_5_adrs_traceability_glossary',
    title: 'Registro de decisiones (ADR), matriz de trazabilidad y relación con todas las Biblias',
    ownerRole: 'CEO, Director de Gobernanza & Comité de Revisión de Biblias',
    objectives: [
      'Consolidar los 8 registros constitucionales (`ADR-SM-001` a `ADR-SM-008`) y cerrar la arquitectura completa de los 8 niveles de precedencia establecidos en `MASTER INDEX 1.0`.',
      'Garantizar trazabilidad total y no redundancia entre `PE-SM-1.0` y todas las Biblias fundacionales aprobadas.',
    ],
    principles: [
      'La Constitución sirve al edificio entero de conocimiento: sostiene a las personas que crean el juego respetando íntegramente las soberanías creativas, técnicas, artísticas, narrativas, sonoras, productivas y de QA (1→7).',
    ],
    mandatoryRules: [
      'Con la promulgación de `STUDIO MANUAL 1.0 (PE-SM-1.0)`, los 8 rangos de `PE-MI-1.0` alcanzan cobertura completa al 100%.',
      'Toda contradicción aparente entre norma humana y diseño/técnica/calidad se resuelve en el Comité de Revisión de Biblias preservando siempre dignidad, legalidad y ética (inviolables por encima de cualquier hito).',
    ],
    responsibilities: [
      'Director de Gobernanza y Comité mantienen trazabilidad bidireccional actualizada entre todas las Biblias y DataManager.',
    ],
    processes: [
      'Auditoría semestral de trazabilidad global verificando consistencia cruzada entre las 9 especificaciones maestras del proyecto.',
    ],
    standards: [
      'Cero duplicidades, cero contradicciones abiertas y changelog unificado en `MASTER_CHANGE_LOG`.',
    ],
    risks: 'Desconexión con el tiempo entre la cultura escrita en `PE-SM-1.0` y las presiones reales de operación en vivo.',
    mitigationStrategies: 'Lectura y firma ejecutiva anual de renovación de vigencia durante el Town Hall de aniversario.',
    complianceCriteria: [
      '100% de las 8 Biblias en `PRECEDENCE_ORDER` aprobadas, trazadas e integradas en DataManager y visor oficial.',
    ],
    practicalExamples: [
      'Ante un conflicto donde se intente acelerar un parche recortando descansos o saltando QA, `ADR-SM-001` (Cero Crunch), `ADR-QA-001` (Veto QA) y `ADR-PRD-002` (Capacidad 75%) convergen bloqueando la mala práctica.',
    ],
    bibleRelations: [
      'MASTER INDEX 1.0 (Cierre del Orden 1→8) · GDB · TB · AB · NB · AU · SIM · PR · QA.',
    ],
    crossReferences: ['SM-11', 'SM-13', 'SM-25', 'SM-50'],
    diagramAscii: `
                     MASTER INDEX 1.0 (PE-MI-1.0 — Centro Único)
                                        │
 ┌────────┬────────┬────────┬────────┬──┴─────┬────────┬────────┐
 ▼        ▼        ▼        ▼        ▼        ▼        ▼        ▼
[1]GDB   [2]TB    [3]AB    [4]NB   [5]AU/SIM [6]PR   [7]QA    [8]SM ◄── CONSTITUCIÓN DEL ESTUDIO
(Juego)  (Motor)  (Arte)   (Lore)  (Sonido)  (Cómo)  (Calidad) (Personas, Ética, Gobierno, 10 Años)
`.trim(),
  },
  {
    id: 'sm_50',
    number: 50,
    code: 'SM-50',
    partId: 'sm_part_5_adrs_traceability_glossary',
    title: 'Apéndices, glosario oficial del estudio y referencias cruzadas',
    ownerRole: 'Director de RRHH, Director de Gobernanza & Documentation Lead',
    objectives: [
      'Proveer el léxico constitucional común del estudio (`SM_GLOSSARY`), tabla de prefijos institucionales (`SM_NAMING_CONVENTIONS`) y guía práctica de consulta rápida para cualquier miembro desde su primer día.',
    ],
    principles: [
      'Una institución habla con precisión cuando todos sus miembros entienden exactamente lo mismo tras cada palabra clave.',
    ],
    mandatoryRules: [
      'El Glosario Oficial del Estudio prevalece en comunicaciones internas, contratos internos, onboarding y auditorías.',
      'Todo nuevo miembro firma confirmación de lectura de los capítulos esenciales de `PE-SM-1.0` y `PE-MI-1.0` en su semana 1.',
    ],
    responsibilities: [
      'Documentation Lead y RRHH mantienen actualizados los apéndices y referencias cruzadas con el resto de Biblias oficiales.',
    ],
    processes: [
      'Revisión anual de glosario e incorporación de lecciones aprendidas relevantes.',
    ],
    standards: [
      'Índice directo hacia todas las Biblias hermanas sin replicar su contenido técnico o creativo interno.',
    ],
    risks: 'Uso vago de términos clave ("Decisión Tipo 1", "Bus Factor", "Shadow IT", "Disagree and Commit") vaciándolos de significado.',
    mitigationStrategies: 'Inclusión en guías de onboarding `ONB_`, formación de Leads y pruebas prácticas de auditoría.',
    complianceCriteria: [
      '9 prefijos oficiales y 14 términos constitucionales completos y enlazados en repositorio y visor.',
    ],
    practicalExamples: [
      'Una nueva incorporación usa el índice cruzado de `SM-50` en su semana 1 para localizar en minutos dónde reside la regla específica que busca (ej. nomenclatura de assets → `AB`/`TB`; incidentes Live → `QA`; acuerdos éticos/IA → `SM`).',
    ],
    bibleRelations: [
      'Cierre integrador completo del ecosistema documental oficial de PROJECT ESTRECHO.',
    ],
    crossReferences: ['SM-01', 'SM-14', 'SM-16', 'SM-24', 'SM-49'],
  },
];
