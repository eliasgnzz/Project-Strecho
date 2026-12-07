import {
  ProductionBibleChapter,
  ProductionDecisionRecord,
  ProductionGlossaryTerm,
  ProductionNamingConvention,
} from './types';

export const PRODUCTION_DECISION_RECORDS: readonly ProductionDecisionRecord[] = [
  {
    id: 'ADR-PRD-001',
    title: 'Modelo Dual-Track de Producción Post-Lanzamiento (Pista A Viva + Pista B Expansión)',
    status: 'OBLIGATORIA',
    context:
      'Project Estrecho requiere operar temporadas, 8 eventos anuales y parches de estabilidad sin retrasar las 4 expansiones anuales mayores (Gibraltar, Aeropuerto, Las Islas y Tánger/África).',
    decision:
      'Dividir el calendario operativo desde Launch en dos pistas paralelas con presupuestos de capacidad bloqueados: Pista A (Live Ops, Temporadas y Eventos) y Pista B (Expansiones Mayores y Tecnología Estructural), con rotación controlada de especialistas.',
    productionImpact:
      'Evita que las urgencias de parches semanales devoren la preproducción de las expansiones y protege las ventanas de Feature Freeze y Loc Lock.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-GDB-1.0 · PE-NB-1.0 · Live Ops v1.2.5',
    relatedChapters: [20, 30, 31, 32, 35, 48],
  },
  {
    id: 'ADR-PRD-002',
    title: 'Política de Cero Crunch Estructural y Planificación Máxima al 75% de Capacidad',
    status: 'OBLIGATORIA',
    context:
      'El mantenimiento de un mundo vivo de 5 años en PC, Tablet y Móvil destruye la retención de talento y la calidad de código/audio si se recurre a horas extras recurrentes.',
    decision:
      'Toda proyección de Capacity Planning calcula el máximo productivo al 75% de la jornada estándar (25% reservado para revisiones, deuda técnica, formación e imprevistos). Las desviaciones >15% se resuelven ajustando alcance secundario o ventanas con 6 semanas de margen.',
    productionImpact:
      'Estabiliza la velocidad real entre sprints y elimina regresiones introducidas por fatiga antes de Release Candidate.',
    crossBibleAlignment: 'PE-PR-1.0 · PE-TB-1.0 · PE-AU-1.0',
    relatedChapters: [2, 17, 21, 35, 43],
  },
  {
    id: 'ADR-PRD-003',
    title: 'Puertas Estrictas de Congelación Escalonada (Feature → Content/Loc → Code Freeze)',
    status: 'OBLIGATORIA',
    context:
      'Los cambios tardíos de diseño o texto invalidan el doblaje, la localización multilingüe, el balanceo económico y las pasadas de regresión de QA.',
    decision:
      'Instaurar tres puertas inamovibles en cada ciclo mayor: Feature Freeze (Alpha), Content Freeze + Loc Lock (Beta) y Code Freeze (Release Candidate). Ninguna excepción entra sin Change Request aprobado por Comité.',
    productionImpact:
      'Garantiza entregas limpias en tiendas Apple/Google/Steam y protege a Narrativa, Audio y QA frente a retrabajos destructivos.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-TB-1.0',
    relatedChapters: [10, 14, 16, 24, 25, 27, 46],
  },
  {
    id: 'ADR-PRD-004',
    title: 'Paridad Multiplataforma Bloqueante (PC, Tablet y Móvil) en Cada Gate',
    status: 'OBLIGATORIA',
    context:
      'Posponer la optimización táctil y móvil para el final genera arquitecturas imposibles de reducir en memoria o frame-time sin rehacer escenas enteras.',
    decision:
      'Ningún hito desde Vertical Slice hasta parches Live Ops supera su Gate si no pasa simultáneamente las pruebas automatizadas y manuales en PC, Tablet y Móvil gama media definidos en TB-30.',
    productionImpact:
      'Detecta excesos de draw calls, VRAM, Addressables o legibilidad táctil UI dentro del mismo sprint en que se originan.',
    crossBibleAlignment: 'PE-TB-1.0 · PE-AB-1.0 · PE-GDB-1.0 · PE-AU-1.0',
    relatedChapters: [23, 27, 38, 42, 43, 44],
  },
  {
    id: 'ADR-PRD-005',
    title: 'Distribución de Inversión 70/20/10 Libre de Cifras Monetarias en Documentación Maestra',
    status: 'APROBADA',
    context:
      'La Production Bible gobierna capacidades a 5 años sin depender de fluctuaciones salariales o acuerdos comerciales confidenciales.',
    decision:
      'Asignar el esfuerzo y la inversión operativa por cubos proporcionales: 70% Producción Principal y Estabilidad Core, 20% Pipeline/Herramientas/Automatización y 10% Reserva Estratégica e Innovación, auditado mensualmente sin exponer cifras monetarias en las Biblias.',
    productionImpact:
      'Permite a cualquier Lead justificar refuerzos en CI/CD o QA sin comprometer la confidencialidad financiera del estudio.',
    crossBibleAlignment: 'PE-MI-1.0 · Live Ops v1.2.5',
    relatedChapters: [35, 36, 40, 41],
  },
  {
    id: 'ADR-PRD-006',
    title: 'Ventana Obligatoria de PTR / Staging ≥ 2 Semanas Antes de Parches Mayores',
    status: 'OBLIGATORIA',
    context:
      'Las actualizaciones de economía P2P, Mercado Global, clima Beaufort o nuevas regiones acarrean riesgo sistémico en producción.',
    decision:
      'Todo parche de temporada, expansión o cambio económico debe publicarse en entorno PTR/Staging con telemetría completa al menos 14 días naturales antes del despliegue mundial, validando telemetría de exploits, latencia y paridad anti-P2W.',
    productionImpact:
      'Reduce a cero los rollbacks traumáticos de lanzamiento y da margen real de ajuste previo a la certificación móvil.',
    crossBibleAlignment: 'PE-TB-1.0 · Live Ops v1.2.5 · PE-GDB-1.0',
    relatedChapters: [26, 30, 31, 32, 42, 43],
  },
  {
    id: 'ADR-PRD-007',
    title: 'Bloqueo de Guion por Oleadas y Etiquetado Estricto [TEMP_VO] en Audio/Narrativa',
    status: 'OBLIGATORIA',
    context:
      'Esperar al último día para grabar voces o localizar 50 misiones y emisiones de radio 144.8 MHz bloquea el cierre de Beta.',
    decision:
      'Ejecutar Loc Lock y grabación por oleadas cerradas tras sign-off de misión en Whitebox. Todo audio provisional lleva prefijo obligatorio [TEMP_VO] y el pipeline de Release bloquea cualquier build RC con líneas temporales sin reemplazar.',
    productionImpact:
      'Asegura sincronía entre Narrativa, Dirección de Voz, Composición y QA lingüístico en todos los idiomas soportados.',
    crossBibleAlignment: 'PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0',
    relatedChapters: [25, 38, 39, 46],
  },
  {
    id: 'ADR-PRD-008',
    title: 'Piloto Remunerado y Validador Automático de Biblias para Proveedores Externos',
    status: 'APROBADA',
    context:
      'La producción de cosméticos anti-P2W, props mediterráneos y variantes sonoras escalará con estudios socios externos durante 5 años.',
    decision:
      'Todo estudio colaborador supera un paquete piloto pagado evaluado bajo las reglas de AB/AU/SIM y entrega mediante paquete validado por scripts CI/CD que verifican escala métrica, paleta 60-30-10, LUFS y ausencia de metadatos propietarios.',
    productionImpact:
      'Elimina cuellos de retrabajo en Tech Art y Audio Lead al integrar decenas de activos externos por temporada.',
    crossBibleAlignment: 'PE-AB-1.0 · PE-AU-1.0 · PE-SIM-1.0 · PE-TB-1.0',
    relatedChapters: [37, 39, 42, 45, 46],
  },
];

export const PRODUCTION_NAMING_CONVENTIONS: readonly ProductionNamingConvention[] = [
  {
    prefix: 'MS_',
    domain: 'Hitos Oficiales del Roadmap',
    pattern: 'MS_<FASE>_<BLOQUE>_<ORDEN>',
    example: 'MS_VS_VIGIA_01 / MS_ALPHA_CORE_03',
    owner: 'Senior Producer',
  },
  {
    prefix: 'GATE_',
    domain: 'Puertas de Aprobación Multiplataforma',
    pattern: 'GATE_<NN>_<NOMBRE>',
    example: 'GATE_02_VS / GATE_06_RC',
    owner: 'Executive Producer & QA Lead',
  },
  {
    prefix: 'TSK_',
    domain: 'Órdenes de Trabajo en Tracker',
    pattern: 'TSK_<AREA>_<SISTEMA>_<ID>',
    example: 'TSK_ENG_SAVE_412 / TSK_ART_BARCO_089',
    owner: 'Production Manager',
  },
  {
    prefix: 'CHG_',
    domain: 'Solicitudes Formales de Cambio (Change Request)',
    pattern: 'CHG_<YEAR>_<NNNN>',
    example: 'CHG_2026_0014',
    owner: 'Comité de Revisión de Biblias',
  },
  {
    prefix: 'RISK_',
    domain: 'Registro Vivo de Riesgos y Mitigación',
    pattern: 'RISK_<DOMINIO>_<NNNN>',
    example: 'RISK_NET_0007 / RISK_MOB_0019',
    owner: 'Development Director',
  },
  {
    prefix: 'OUT_',
    domain: 'Paquetes de Producción Externa',
    pattern: 'OUT_<VENDOR>_<TIPO>_<LOTE>',
    example: 'OUT_MEDART_PROPS_B04',
    owner: 'Outsourcing Producer',
  },
  {
    prefix: 'REL_',
    domain: 'Artefactos Inmutables de Distribución',
    pattern: 'REL_<VER>_<PLATAFORMA>_<BUILD>',
    example: 'REL_1.0.0_IOS_B4820',
    owner: 'Release Manager',
  },
  {
    prefix: 'PTR_',
    domain: 'Ciclos de Prueba Pública / Staging Live Ops',
    pattern: 'PTR_<TEMP_O_EXP>_<RONDA>',
    example: 'PTR_S02_R1 / PTR_GIBRALTAR_R2',
    owner: 'Live Ops Producer',
  },
  {
    prefix: 'ADR-PRD-',
    domain: 'Decisiones Ejecutivas de Producción',
    pattern: 'ADR-PRD-<NNN>',
    example: 'ADR-PRD-001 a ADR-PRD-008',
    owner: 'Executive Producer & Technical Producer',
  },
];

export const PRODUCTION_GLOSSARY: readonly ProductionGlossaryTerm[] = [
  {
    id: 'gl_vs',
    term: 'Vertical Slice (VS)',
    area: 'Hitos y Releases',
    definition:
      'Porción jugable de 25 minutos en el Sector Vigía Sur con calidad final de arte, audio, 144.8 MHz, combate, crafteo y paridad móvil/PC destinada a validar la viabilidad AAA antes de escalar el contenido completo.',
    relatedChapters: [23, 24],
  },
  {
    id: 'gl_ff',
    term: 'Feature Freeze',
    area: 'Hitos y Releases',
    definition:
      'Cierre definitivo de nuevas mecánicas de gameplay o sistemas de motor en Alpha; a partir de ese instante solo se integran contenidos, optimizaciones y correcciones.',
    relatedChapters: [14, 24],
  },
  {
    id: 'gl_cf',
    term: 'Content Freeze & Loc Lock',
    area: 'Hitos y Releases',
    definition:
      'Momento de Beta en que quedan bloqueados textos, misiones, guiones de voz, activos visuales y tablas económicas para completar doblaje, traducción y regresión.',
    relatedChapters: [25, 38, 46],
  },
  {
    id: 'gl_code_freeze',
    term: 'Code Freeze',
    area: 'Hitos y Releases',
    definition:
      'Bloqueo estricto de rama Release Candidate donde cada commit exige ticket Severidad A/B verificado y aprobación dual de Technical Producer y QA Lead.',
    relatedChapters: [26, 27, 42],
  },
  {
    id: 'gl_twotrack',
    term: 'Modelo Dual-Track (Pista A / Pista B)',
    area: 'Live Ops y Riesgos',
    definition:
      'Separación organizativa de capacidad post-lanzamiento: Pista A opera temporadas, 8 eventos anuales y tienda ética; Pista B construye las 4 expansiones anuales y evoluciones de plataforma.',
    relatedChapters: [30, 31, 32, 48],
  },
  {
    id: 'gl_wavedrops',
    term: 'Oleadas de Contenido (Wave Drops)',
    area: 'Pipeline y CI/CD',
    definition:
      'Entrega escalonada de sectores, misiones y lotes sonoros en paquetes verificados cada 2 sprints para evitar cuellos de botella en Beta y localización.',
    relatedChapters: [38, 46],
  },
  {
    id: 'gl_whitebox',
    term: 'Whitebox Sign-Off',
    area: 'Pipeline y CI/CD',
    definition:
      'Aprobación formal de un espacio jugable en geometría simple (sin arte final) comprobando lecturas, coberturas, rutas de IA, cobertura acústica y métricas móviles.',
    relatedChapters: [38, 44, 45],
  },
  {
    id: 'gl_ptr',
    term: 'Public Test Realm (PTR)',
    area: 'Live Ops y Riesgos',
    definition:
      'Entorno abierto o semiabierto activo al menos 2 semanas antes de expansiones o temporadas para detectar exploits económicos, desincronizaciones de red y regresiones de hardware.',
    relatedChapters: [26, 28, 30, 32],
  },
  {
    id: 'gl_bugzero',
    term: 'Presupuesto Bug Zero',
    area: 'Organización y Gobierno',
    definition:
      'Regla operativa que detiene nuevas funcionalidades cuando un equipo supera su umbral máximo de defectos Severidad A o B pendientes, priorizando el saneamiento.',
    relatedChapters: [18, 43],
  },
  {
    id: 'gl_redmain',
    term: 'Red Main Bloqueante',
    area: 'Pipeline y CI/CD',
    definition:
      'Estado de alarma automática cuando un commit rompe compilación, tests de DataManager/SaveSystem o validadores de Addressables; congela integraciones hasta su reparación.',
    relatedChapters: [41, 42],
  },
  {
    id: 'gl_darklaunch',
    term: 'Dark Launch',
    area: 'Live Ops y Riesgos',
    definition:
      'Inclusión segura de datos de eventos o cosméticos inactivos en una build certificada para activarlos de forma remota sincronizada por servidor sin descarga extra de cliente.',
    relatedChapters: [30, 33, 34],
  },
  {
    id: 'gl_killswitch',
    term: 'Kill Switch de Producción',
    area: 'Live Ops y Riesgos',
    definition:
      'Interruptor remoto controlado por Live Ops y Backend que desactiva en segundos un objeto de tienda, intercambio P2P, misión o evento afectado por exploit sin bajar servidores.',
    relatedChapters: [18, 29, 30],
  },
  {
    id: 'gl_raci',
    term: 'Accountable (A) en Matriz RACI',
    area: 'Organización y Gobierno',
    definition:
      'Único rol responsable último de firmar la salida de un proceso o Gate; nunca puede haber cero ni dos personas con etiqueta A simultánea en una misma fila.',
    relatedChapters: [5, 6, 10, 12],
  },
  {
    id: 'gl_dod',
    term: 'Definition of Done (DoD)',
    area: 'Pipeline y CI/CD',
    definition:
      'Lista verificable de condiciones técnicas, artísticas, sonoras, localizables y de QA móvil/PC que toda tarea debe cumplir antes de marcarse completada en el tracker.',
    relatedChapters: [10, 38, 43],
  },
];

export const PR_CHAPTERS_PART_4: readonly ProductionBibleChapter[] = [
  {
    id: 'pr_48',
    number: 48,
    code: 'PR-48',
    partId: 'pr_part_7_evolution_adrs_glossary',
    title: 'Evolución del proyecto durante cinco años de Live Operations',
    ownerRole: 'Executive Producer & Live Ops Director',
    objectives: [
      'Gobernar la transición ordenada desde el lanzamiento 1.0 hasta el quinto año de servicio ininterrumpido sin fatiga del equipo ni degradación técnica.',
      'Sincronizar las cuatro expansiones anuales (Gibraltar, Aeropuerto, Las Islas y Tánger/África) con las temporadas del Pase del Estrecho y el ciclo de 8 eventos.',
    ],
    responsibilities: [
      'Executive Producer aprueba anualmente el balance Dual-Track entre Pista A (operación viva) y Pista B (expansiones y saneamiento de plataforma).',
      'Technical Producer dirige las ventanas anuales de refactorización y limpieza de Addressables en los trimestres valle para sostener la paridad móvil/PC.',
      'Narrative Director y Creative Director custodian el arco macro de 5 años garantizando que cada expansión expanda el mundo sin romper el canon inicial.',
    ],
    processes: [
      'Revisión anual de arquitectura viva en Q4 de cada año operativo, comparando crecimiento de peso en disco, consumo de RAM en móvil y tasas de retención saludable.',
      'Planificación móvil de 18 meses vista: mientras se despliega la expansión del Año N, Pista B cierra preproducción de la expansión del Año N+1.',
      'Ejecución obligatoria en Año 4 de un ciclo de saneamiento técnico y optimización profunda de legados antes de decidir la hoja de ruta de los años 6 a 10.',
    ],
    mandatoryStandards: [
      'Ninguna expansión anual puede incrementar los requisitos mínimos base de RAM/VRAM definidos para lanzamiento 1.0 en PC o móvil sin dictamen excepcional del Comité.',
      'El peso descargable obligatorio en cliente debe mantenerse acotado mediante paquetes Addressables bajo demanda por región.',
      'Todas las mecánicas o ítems retirados de rotación estacional deben conservar soporte retrocompatible en inventarios de veteranos.',
    ],
    workflows: [
      'Cierre Año N -> Auditoría Técnica & Telemetría -> Saneamiento Q1 -> PTR Expansión N+1 -> Despliegue Global -> Retrospectiva Interdepartamental.',
    ],
    dependencies: [
      'Capítulos PR-30 a PR-33 (Live Ops, Expansiones, Temporadas y Eventos).',
      'TB-28 / TB-30 (Addressables y presupuestos móvil) y Live Operations Master Plan v1.2.5.',
    ],
    risks: 'Acumulación silenciosa de deuda técnica, bloat de almacenamiento móvil y desgaste creativo tras tres o más ciclos anuales seguidos.',
    mitigationStrategies: 'Bloqueo intocable del 20% de capacidad para herramientas/saneamiento (ADR-PRD-005), rotación voluntaria entre Pista A y B y saneamiento integral en Año 4.',
    approvalCriteria: [
      'Cumplimiento simultáneo de las metas de las 4 expansiones con tasa de crash en producción < 0.2% y 0 incidentes críticos P2W.',
      'Tiempo medio de generación de builds CI/CD tras Año 3 igual o inferior al registrado en Lanzamiento 1.0.',
    ],
    practicalExamples: [
      'Antes de activar Año 3 (Las Islas del Estrecho), el equipo dedica 4 semanas de Pista B a migrar shaders marinos y compactar atlas heredados del Año 0–2 para liberar memoria móvil.',
    ],
    bibleRelations: [
      'MASTER INDEX (PE-MI-1.0) · Live Operations v1.2.5 · Technical Bible (TB-30) · Narrative Bible (NB-47).',
    ],
    crossReferences: ['PR-30', 'PR-31', 'PR-32', 'PR-35', 'PR-49'],
    diagramAscii: `
AÑO 0 (BASE) ──▶ AÑO 1 (GIBRALTAR) ──▶ AÑO 2 (AEROPUERTO) ──▶ AÑO 3 (LAS ISLAS) ──▶ AÑO 4 (SANEAMIENTO) ──▶ AÑO 5 (TÁNGER / ÁFRICA)
   │                    │                      │                      │                      │                      │
   ▼                    ▼                      ▼                      ▼                      ▼                      ▼
S1 + 8 Eventos      Temp 2-5 + PTR         Temp 6-9 + Radars      Temp 10-13 + Naval     Refactor + Memoria     Temp 14-17 + Arco 6-10
`.trim(),
  },
  {
    id: 'pr_49',
    number: 49,
    code: 'PR-49',
    partId: 'pr_part_7_evolution_adrs_glossary',
    title: 'Registro de decisiones de producción, matriz de trazabilidad y relación con todas las Biblias',
    ownerRole: 'Executive Producer & Comité de Revisión de Biblias',
    objectives: [
      'Consolidar los Architecture/Production Decision Records (ADR-PRD-001 a ADR-PRD-008) y garantizar trazabilidad bidireccional entre producción y todas las Biblias hermanas.',
      'Aplicar estrictamente la jerarquía documental de MASTER INDEX 1.0 (Precedencia #6) evitando contradicciones o duplicidades de contenido.',
    ],
    responsibilities: [
      'Comité de Revisión de Biblias aprueba toda nueva entrada ADR-PRD antes de alterar procesos del estudio o puertas entre departamentos.',
      'Production Manager mantiene actualizada la matriz de correspondencia entre capítulos PR y sus referencias maestras en GDB, TB, AB, NB, AU y SIM.',
    ],
    processes: [
      'Cualquier conflicto operativo entre plazos de entrega y una especificación de diseño, ingeniería, arte, narrativa o audio se escala con el formato CHG_<YEAR>_<NNNN> bajo la regla de precedencia PE-MI-1.0.',
      'Revisión trimestral de trazabilidad verificando que ningún capítulo de la Production Bible duplica reglas internas que pertenecen a otra Biblia.',
    ],
    mandatoryStandards: [
      'Precedencia inviolable: 1. Game Design Bible → 2. Technical Bible → 3. Art Bible → 4. Narrative Bible → 5. Audio Bible & Sonic Identity Manual → 6. Production Bible.',
      'Toda decisión ADR-PRD debe declarar explícitamente contexto, decisión ejecutable, impacto en producción y Biblias afectadas.',
    ],
    workflows: [
      'Necesidad Operativa -> Propuesta ADR-PRD -> Revisión Cruzada de Leads -> Dictamen Comité -> Publicación y Actualización de Master Index.',
    ],
    dependencies: [
      'MASTER INDEX 1.0 (PE-MI-1.0) y capítulos PR-11 a PR-16 (gestión documental, comité y cambios).',
    ],
    risks: 'Desincronización silenciosa cuando un productor ajusta procesos locales sin propagar la decisión al registro ADR ni al Master Index.',
    mitigationStrategies: 'Auditoría documental al cierre de cada Gate (GATE-01 a GATE-09) como requisito obligatorio de firma.',
    approvalCriteria: [
      '100% de los 8 ADR-PRD activos referenciados por al menos un flujo operativo real del estudio.',
      'Cero contradicciones detectadas en la matriz inter-Biblias por el Comité.',
    ],
    practicalExamples: [
      'Si un proveedor externo solicita cambiar el formato de entrega de audio para acelerar un parche, la decisión choca con PE-AU-1.0 (Precedencia #5) y es rechazada automáticamente conforme a ADR-PRD-008 y PR-49.',
    ],
    bibleRelations: [
      'PE-MI-1.0 (Centro de Gobierno) · PE-GDB-1.0 · PE-TB-1.0 · PE-AB-1.0 · PE-NB-1.0 · PE-AU-1.0 · PE-SIM-1.0.',
    ],
    crossReferences: ['PR-11', 'PR-12', 'PR-13', 'PR-16', 'PR-50'],
    diagramAscii: `
                  MASTER INDEX 1.0 (PE-MI-1.0)
                               │
    ┌────────────┬─────────────┼─────────────┬─────────────┐
    ▼            ▼             ▼             ▼             ▼
[1] GDB      [2] TB        [3] AB        [4] NB      [5] AU + SIM
    └────────────┴─────────────┬─────────────┴─────────────┘
                               ▼
              [6] PRODUCTION BIBLE 1.0 (PE-PR-1.0)
         (Gobierna Quién · Cuándo · Gates · RACI · CI/CD)
`.trim(),
  },
  {
    id: 'pr_50',
    number: 50,
    code: 'PR-50',
    partId: 'pr_part_7_evolution_adrs_glossary',
    title: 'Apéndices, glosario oficial de producción, nomenclatura y referencias cruzadas',
    ownerRole: 'Production Manager & Documentation Lead',
    objectives: [
      'Establecer el diccionario operativo común y las convenciones oficiales de nombrado para que todos los departamentos e integradores externos hablen exactamente el mismo idioma.',
      'Proveer una guía rápida de incorporación (onboarding) y verificación final para todo nuevo miembro o socio colaborador de PROJECT ESTRECHO.',
    ],
    responsibilities: [
      'Production Manager actualiza el glosario oficial y la tabla de prefijos ante la creación de cualquier nueva fase o artefacto aprobado por el Comité.',
      'Cada Lead departamental exige el uso exacto de los prefijos MS_, GATE_, TSK_, CHG_, RISK_, OUT_, REL_, PTR_ y ADR-PRD- en herramientas de gestión y commits.',
    ],
    processes: [
      'Validación semiautomática en tracker y CI/CD de los prefijos de ticket y paquete antes de aceptar entregas internas o de outsourcing.',
      'Sesión obligatoria de onboarding documental en la primera semana de incorporación cubriendo PE-MI-1.0 y las secciones clave de PE-PR-1.0.',
    ],
    mandatoryStandards: [
      'Prohibido usar alias informales en documentación de hitos o builds ("build buena", "parche rápido"); todo artefacto lleva patrón REL_ o PTR_ verificado.',
      'Cada término del glosario oficial prevalece sobre jerga externa de proveedores o herramientas concretas.',
    ],
    workflows: [
      'Alta en Proyecto -> Lectura PE-MI-1.0 + PR-01..PR-13 + Glosario PR-50 -> Asignación de TSK_ bajo Definition of Done.',
    ],
    dependencies: [
      'Todos los capítulos previos PR-01 a PR-49.',
    ],
    risks: 'Ambigüedad entre equipos multidisciplinares (p. ej. confundir Feature Freeze con Content Freeze o Whitebox con Vertical Slice).',
    mitigationStrategies: 'Checklist obligatorio de cada Gate redactado exclusivamente con la terminología certificada en PR-50.',
    approvalCriteria: [
      '9 prefijos de nomenclatura y 14 términos maestros de producción completos, coherentes y enlazados en el visor del proyecto.',
    ],
    practicalExamples: [
      'Un Release Manager rechaza automáticamente un archivo denominado "Estrecho_Android_final_v2.aab" y exige regenerarlo desde CI/CD bajo la convención oficial REL_1.0.0_AND_B4820.',
    ],
    bibleRelations: [
      'Cierre integrador de PE-PR-1.0 en sintonía con PE-MI-1.0, TB (glosario técnico), AB (glosario visual), NB (glosario narrativo), AU (glosario sonoro) y SIM (léxico identitario).',
    ],
    crossReferences: ['PR-01', 'PR-11', 'PR-39', 'PR-42', 'PR-49'],
  },
];
