export type DocumentLifecycleStatus = 'APROBADA' | 'EN_DESARROLLO' | 'FUTURA';

export type DocumentStageCategory =
  | 'Documentos Fundacionales'
  | 'Documentos en Desarrollo'
  | 'Documentos Futuros';

export interface MasterIndexControl {
  readonly code: string;
  readonly title: string;
  readonly classification: string;
  readonly status: string;
  readonly version: string;
  readonly owner: string;
  readonly scope: string;
  readonly releaseDate: string;
  readonly projectMotto: string;
  readonly purposeStatement: string;
  readonly purposes: readonly string[];
  readonly governancePrinciples: readonly string[];
  readonly fundamentalRules: ReadonlyArray<{
    readonly ruleNumber: number;
    readonly title: string;
    readonly statement: string;
    readonly operationalEnforcement: string;
  }>;
  readonly committeeGateSteps: ReadonlyArray<{
    readonly step: number;
    readonly title: string;
    readonly requirement: string;
  }>;
  readonly finalObjective: string;
}

export interface OfficialDocumentEntry {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly version: string;
  readonly status: DocumentLifecycleStatus;
  readonly statusLabel: string;
  readonly category: DocumentStageCategory;
  readonly responsibility: string;
  readonly filePath: string | null;
  readonly viewerTabId: 'gates' | 's4' | 's3' | 's2' | 's1' | 'wmpr' | 's0' | 'ai' | 'mi' | 'mdp' | 'sm' | 'qa' | 'pr' | 'sim' | 'au' | 'gdb' | 'tb' | 'ab' | 'nb' | 'liveops' | null;
  readonly chapterOrSectionCount: string;
  readonly dependencies: readonly string[];
}

export interface ResponsibilityMatrixRow {
  readonly id: string;
  readonly document: string;
  readonly primaryOwner: string;
  readonly involvedDepartments: string;
  readonly reviewCadence: string;
}

export interface PrecedenceTier {
  readonly rank: number;
  readonly document: string;
  readonly code: string;
  readonly scopeOfAuthority: string;
  readonly tieBreakRule: string;
}

export interface DocumentLifecycleStage {
  readonly order: number;
  readonly stage: string;
  readonly gateOwner: string;
  readonly exitCriteria: string;
}

export interface MasterTraceabilityEntry {
  readonly id: string;
  readonly document: string;
  readonly code: string;
  readonly dependencies: readonly string[];
  readonly relatedChapters: string;
  readonly potentialImpact: string;
  readonly reviewStatus: 'Aprobado' | 'En Desarrollo' | 'Planificado';
  readonly viewerTabId: 'gates' | 's4' | 's3' | 's2' | 's1' | 'wmpr' | 's0' | 'ai' | 'mdp' | 'sm' | 'qa' | 'pr' | 'sim' | 'au' | 'gdb' | 'tb' | 'ab' | 'nb' | 'liveops' | null;
}

export interface MasterChangeLogEntry {
  readonly id: string;
  readonly date: string;
  readonly version: string;
  readonly responsible: string;
  readonly reason: string;
  readonly affectedBibles: readonly string[];
  readonly impactAssessment: string;
  readonly reviewOutcome: string;
}

export interface MasterIndexSectionRecord {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly summary: string;
}

export const MASTER_INDEX_CONTROL: MasterIndexControl = {
  code: 'PE-MI-1.0',
  title: 'PROJECT ESTRECHO — MASTER INDEX 1.0',
  classification: 'Documento Maestro de Índice y Gobernanza Documental',
  status: 'APROBADO',
  version: '1.0',
  owner: 'Dirección del Proyecto',
  scope: 'Global',
  releaseDate: '2026-12-04',
  projectMotto:
    '“La excelencia no surge de añadir más sistemas, sino de mantener cada decisión alineada con una visión común.”',
  purposeStatement:
    'El Master Index constituye el índice maestro de toda la documentación oficial de PROJECT ESTRECHO y la puerta de entrada única para todos los departamentos del estudio.',
  purposes: [
    'Centralizar la estructura documental.',
    'Definir el estado de cada documento.',
    'Mantener la trazabilidad entre Biblias.',
    'Evitar duplicidades.',
    'Garantizar la coherencia del proyecto.',
    'Facilitar la incorporación de nuevos miembros al equipo.',
    'Servir como referencia única durante todo el ciclo de vida del proyecto.',
  ],
  governancePrinciples: [
    'Una única fuente oficial para cada tema.',
    'No duplicar información entre Biblias.',
    'Cada documento debe existir porque resuelve un problema concreto; si solo repite información de otra Biblia, no debe crearse.',
    'Referenciar siempre el documento correspondiente.',
    'Mantener consistencia entre departamentos.',
    'Registrar todas las decisiones importantes.',
    'Preservar el historial de cambios.',
  ],
  fundamentalRules: [
    {
      ruleNumber: 1,
      title: 'Estabilidad del Canon',
      statement: 'Las Biblias deben cambiar solo cuando sea realmente necesario.',
      operationalEnforcement:
        'Prohibidas las alteraciones cosméticas o improvisadas sobre capítulos `APROBADOS`; toda propuesta requiere justificación técnica, económica o creativa verificable.',
    },
    {
      ruleNumber: 2,
      title: 'Respeto de Precedencia',
      statement: 'Toda nueva funcionalidad deberá respetar las Biblias previamente aprobadas.',
      operationalEnforcement:
        'Cualquier feature de Live Ops, expansión anual o parche debe probar alineación explícita con `PE-GDB-1.0`, `PE-TB-1.0`, `PE-AB-1.0` y `PE-NB-1.0` antes de su sprint.',
    },
    {
      ruleNumber: 3,
      title: 'No Contradicción',
      statement: 'Ningún documento podrá contradecir otro documento aprobado.',
      operationalEnforcement:
        'Ante choque normativo entre textos, prevalece estrictamente el Orden de Precedencia (1 → 8) hasta resolverse en comité.',
    },
    {
      ruleNumber: 4,
      title: 'Control de Comité',
      statement: 'Toda modificación deberá pasar por el Comité de Revisión de Biblias.',
      operationalEnforcement:
        'Cero commits de esquema, lore o diseño maestro publicados sin las cinco firmas de revisión cruzada y actualización del changelog.',
    },
    {
      ruleNumber: 5,
      title: 'Calidad Sobre Volumen',
      statement: 'La calidad tendrá prioridad sobre la cantidad de contenido.',
      operationalEnforcement:
        'Se rechaza contenido de relleno en misiones, sistemas redundantes o assets sin intención artística/narrativa clara.',
    },
    {
      ruleNumber: 6,
      title: 'Cierre de Sprint por Puertas de Calidad (Gates A–D · S3+ Gates A–E)',
      statement:
        'Ningún sprint puede declararse cerrado únicamente por porcentaje completado sin superar simultáneamente Gate A (Funcional), Gate B (Arquitectura / Rendimiento), Gate C (Rendimiento / QA), Gate D (QA / Integración) y desde Sprint 3 Gate E (Integración Total).',
      operationalEnforcement:
        'Verificación obligatoria en SprintQualityGates antes de firmar acta de cierre o habilitar la apertura del sprint siguiente.',
    },
    {
      ruleNumber: 7,
      title: 'Regla Permanente de Reutilización (Sprint 3+)',
      statement:
        'Ningún sistema podrá implementarse de forma aislada. Todo componente deberá diseñarse pensando en su reutilización por el jugador, NPCs, IA, herramientas internas y futuras expansiones.',
      operationalEnforcement:
        'Auditada obligatoriamente en Gate B (Arquitectura) sobre grafos .asmdef y componentes compartidos antes de admitir entregas en main.',
    },
  ],
  committeeGateSteps: [
    {
      step: 1,
      title: 'Justificación',
      requirement:
        'Exponer el problema real o necesidad de evolución que exige revisar un documento aprobado.',
    },
    {
      step: 2,
      title: 'Análisis de impacto',
      requirement:
        'Listar sistemas, capítulos cruzados, costes de memoria/rendimiento, UI y localización afectados.',
    },
    {
      step: 3,
      title: 'Revisión cruzada',
      requirement:
        'Inspección simultánea por los responsables de cada Biblia dependiente conforme a la Matriz de Responsabilidades.',
    },
    {
      step: 4,
      title: 'Validación',
      requirement:
        'Verificación en prototipo, tabla de `DataManager` o revisión editorial sin regresiones ni contradicciones.',
    },
    {
      step: 5,
      title: 'Actualización del historial de cambios',
      requirement:
        'Registro inmutable de fecha, versión `MAJOR.MINOR`, responsable, motivo y resultado en la Gestión de Cambios.',
    },
  ],
  finalObjective:
    'El Master Index es la puerta de entrada a toda la documentación oficial de PROJECT ESTRECHO. Su misión es garantizar que todas las áreas del proyecto trabajen sobre una única base documental, manteniendo coherencia, trazabilidad y estabilidad durante el desarrollo, lanzamiento y evolución del juego.',
};

export const MASTER_INDEX_SECTIONS: readonly MasterIndexSectionRecord[] = [
  { id: 'mi_sec_01', number: 1, title: 'Propósito', summary: '7 objetivos centrales de centralización, estado, trazabilidad, no duplicidad, coherencia, onboarding y referencia única.' },
  { id: 'mi_sec_02', number: 2, title: 'Principios de Gobierno Documental', summary: '6 principios obligatorios: fuente única, cero duplicidad, referencia explícita, consistencia, registro ADR e historial.' },
  { id: 'mi_sec_03', number: 3, title: 'Reglas Fundamentales', summary: '5 reglas inviolables de estabilidad, respeto previo, no contradicción, Comité de Revisión y calidad sobre volumen.' },
  { id: 'mi_sec_04', number: 4, title: 'Estructura Documental Oficial', summary: 'Clasificación integral en Documentos Fundacionales aprobados, Documentos en Desarrollo y Documentos Futuros.' },
  { id: 'mi_sec_05', number: 5, title: 'Matriz de Responsabilidades', summary: 'Asignación formal de Responsable Principal y Departamentos Implicados para las 8 Biblias/Manuales del estudio.' },
  { id: 'mi_sec_06', number: 6, title: 'Orden de Precedencia', summary: 'Jerarquía vinculante 1 a 8 (GDB > TB > AB > NB > Audio > Production > QA & LiveOps > Studio Manual).' },
  { id: 'mi_sec_07', number: 7, title: 'Comité de Revisión de Biblias', summary: 'Flujo obligatorio de 5 requisitos para aprobar cualquier modificación relevante del canon.' },
  { id: 'mi_sec_08', number: 8, title: 'Matriz de Trazabilidad', summary: 'Mapa vivo de dependencias, capítulos relacionados, impacto potencial y estado de revisión entre Biblias.' },
  { id: 'mi_sec_09', number: 9, title: 'Ciclo de Vida de un Documento', summary: 'Flujo oficial en 7 fases: Borrador → Revisión Técnica → Revisión Cruzada → Aprobación → Publicación → Mantenimiento → Archivado.' },
  { id: 'mi_sec_10', number: 10, title: 'Control de Versiones', summary: 'Estándar semántico oficial MAJOR.MINOR (1.0, 1.1, 2.0) y criterios para incrementos estructurales.' },
  { id: 'mi_sec_11', number: 11, title: 'Gestión de Cambios', summary: 'Bitácora auditable con fecha, responsable, motivo, Biblias afectadas, impacto y dictamen del Comité.' },
  { id: 'mi_sec_12', number: 12, title: 'Objetivo Final y Lema', summary: 'Consolidación de base única documental y lema oficial rector del proyecto.' },
];

export const OFFICIAL_DOCUMENT_CATALOG: readonly OfficialDocumentEntry[] = [
  {
    id: 'doc_mi',
    code: 'PE-MI-1.0',
    title: 'Master Index 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Gobernanza Central',
    category: 'Documentos Fundacionales',
    responsibility: 'Índice maestro, precedencia jerárquica, matriz de responsabilidades y control de cambios global.',
    filePath: '/MASTER_INDEX.md',
    viewerTabId: 'mi',
    chapterOrSectionCount: '12 secciones rectoras',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0'],
  },
  {
    id: 'doc_gdb',
    code: 'PE-GDB-1.0',
    title: 'Game Design Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada',
    category: 'Documentos Fundacionales',
    responsibility: 'Define qué es PROJECT ESTRECHO desde el punto de vista del diseño.',
    filePath: '/GAME_DESIGN_BIBLE.md',
    viewerTabId: 'gdb',
    chapterOrSectionCount: '44 capítulos',
    dependencies: ['Precedencia #1 (Documento Raíz)'],
  },
  {
    id: 'doc_tb',
    code: 'PE-TB-1.0',
    title: 'Technical Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada',
    category: 'Documentos Fundacionales',
    responsibility: 'Define cómo se construye el juego.',
    filePath: '/TECHNICAL_BIBLE.md',
    viewerTabId: 'tb',
    chapterOrSectionCount: '50 capítulos · 8 ADRs',
    dependencies: ['PE-GDB-1.0'],
  },
  {
    id: 'doc_ab',
    code: 'PE-AB-1.0',
    title: 'Art Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada',
    category: 'Documentos Fundacionales',
    responsibility: 'Define la identidad visual oficial.',
    filePath: '/ART_BIBLE.md',
    viewerTabId: 'ab',
    chapterOrSectionCount: '50 capítulos · 8 ADR-ART',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0'],
  },
  {
    id: 'doc_nb',
    code: 'PE-NB-1.0',
    title: 'Narrative Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada',
    category: 'Documentos Fundacionales',
    responsibility: 'Define el universo, la historia, el lore y los personajes.',
    filePath: '/NARRATIVE_BIBLE.md',
    viewerTabId: 'nb',
    chapterOrSectionCount: '50 capítulos · 50 misiones · 8 ADR-NAR',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_liveops',
    code: 'PE-LO-1.2.5',
    title: 'Live Operations & Monetization Master Plan v1.2.5',
    version: '1.2',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Especificación v1.2.5',
    category: 'Documentos Fundacionales',
    responsibility: 'Regula economía justa anti-P2W, tienda de 10 categorías, Pase del Estrecho, 8 eventos mundiales y roadmap a 5 años.',
    filePath: '/ARCHITECTURE.md',
    viewerTabId: 'liveops',
    chapterOrSectionCount: '12 pilares operativos',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0'],
  },
  {
    id: 'doc_audio',
    code: 'PE-AU-1.0',
    title: 'Audio Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada',
    category: 'Documentos Fundacionales',
    responsibility: 'Define la identidad sonora del Estrecho: paisajes acústicos, música adaptativa, radio, VO, mezcla 3D e integración Unity 6 LTS.',
    filePath: '/AUDIO_BIBLE.md',
    viewerTabId: 'au',
    chapterOrSectionCount: '50 capítulos · 8 ADR-AUD',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_sonic_identity',
    code: 'PE-SIM-1.0',
    title: 'Sonic Identity Manual 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Marca Sonora',
    category: 'Documentos Fundacionales',
    responsibility: 'Define cómo debe sonar el universo de PROJECT ESTRECHO durante 10 años (ADN timbrístico, instrumentación, silencio, psicología sonora y marca) sin duplicar la ingeniería de Audio Bible.',
    filePath: '/SONIC_IDENTITY_MANUAL.md',
    viewerTabId: 'sim',
    chapterOrSectionCount: '50 capítulos · 8 ADR-SIM',
    dependencies: ['PE-GDB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-MI-1.0'],
  },
  {
    id: 'doc_production',
    code: 'PE-PR-1.0',
    title: 'Production Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Ejecución',
    category: 'Documentos Fundacionales',
    responsibility: 'Gobierno ejecutivo, RACI del estudio, hitos VS → Gold Master → 5 años Live Ops, pipelines interdepartamentales, CI/CD, proveedores, 8 ADR-PRD y coordinación sin redundancia con el resto de Biblias.',
    filePath: '/PRODUCTION_BIBLE.md',
    viewerTabId: 'pr',
    chapterOrSectionCount: '50 capítulos · 8 ADR-PRD · RACI',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
  },
  {
    id: 'doc_qa_liveops',
    code: 'PE-QA-1.0',
    title: 'QA & Live Operations Bible 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Certificación y Live',
    category: 'Documentos Fundacionales',
    responsibility: 'Gobierno integral de QA, QE, certificación Steam/Apple/Google, matrices PC/Tablet/Móvil, CI de calidad, despliegues Canary/Ring, Rollback, telemetría, eventos/temporadas, crisis Sev-0, DRP, 6 SOPs y 8 ADR-QA.',
    filePath: '/QA_LIVEOPS_BIBLE.md',
    viewerTabId: 'qa',
    chapterOrSectionCount: '50 capítulos · 8 ADR-QA · 6 SOP',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_studio',
    code: 'PE-SM-1.0',
    title: 'Studio Manual 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Constitución',
    category: 'Documentos Fundacionales',
    responsibility: 'Constitución operativa del estudio: 15 pilares, organigrama RACI, cultura de respeto, ética laboral, seguridad de IP, uso responsable de IA, onboarding, mejora continua PDCA, bienestar anti-crunch, crisis corporativa y evolución a 10 años.',
    filePath: '/STUDIO_MANUAL.md',
    viewerTabId: 'sm',
    chapterOrSectionCount: '50 capítulos · 8 ADR-SM · RACI',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0'],
  },
  {
    id: 'doc_mdp',
    code: 'PE-MDP-1.0',
    title: 'Master Development Plan 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Puente de Ejecución',
    category: 'Documentos Fundacionales',
    responsibility: 'Plan ejecutivo maestro (No Biblia) que traduce las Biblias 1–8 y Live Ops v1.2.5 en 7 fases de ejecución, backlog/épicas, arquitectura monorepo/Unity/Git/CI, Vertical Slice → Alpha → Beta → RC → Gold Master → Live 5Y+, KPIs, RACI, Gantt, 8 ADR-MDP y trazabilidad completa.',
    filePath: '/MASTER_DEVELOPMENT_PLAN.md',
    viewerTabId: 'mdp',
    chapterOrSectionCount: '50 capítulos · 7 Fases · 8 ADR-MDP · RACI',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-SM-1.0', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_audit',
    code: 'PE-AI-1.0',
    title: 'Auditoría Integral 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Dictamen Certificado c/ Obs.',
    category: 'Documentos Fundacionales',
    responsibility: 'Informe ejecutivo independiente del Comité de Auditoría (No Biblia): verifica coherencia, madurez (Definido · 96.4 %), riesgos, trazabilidad 100 % y emite la certificación oficial para iniciar producción a gran escala.',
    filePath: '/AUDITORIA_INTEGRAL.md',
    viewerTabId: 'ai',
    chapterOrSectionCount: '50 secciones · Cuadro 12 Docs · 8 ADR-AI · RACI',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-SM-1.0', 'PE-MDP-1.0', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_sprint_0',
    code: 'PE-S0-1.0',
    title: 'Sprint 0 — Foundation / Kernel',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Ejecución Kernel M1',
    category: 'Documentos Fundacionales',
    responsibility: 'Primer sprint oficial de ingeniería (No Biblia): cimientos Unity 6 LTS, 8 .asmdef acíclicos, Git Flow + LFS, CI/CD, Bootstrap, DI AOT-safe, EventBus 0-GC, AtomicSaveSystem, SceneLoader + Addressables + Streaming 400×400m, Perfiles PC/Tablet/Mobile 6 GB, DoR/DoD, Backlog y ADR-S0-001..008.',
    filePath: '/SPRINT_0_FOUNDATION_KERNEL.md',
    viewerTabId: 's0',
    chapterOrSectionCount: '50 apartados · 8 .asmdef · 12 Backlog · 8 ADR-S0',
    dependencies: ['PE-MI-1.0', 'PE-TB-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-MDP-1.0', 'PE-AI-1.0'],
  },
  {
    id: 'doc_wmpr',
    code: 'PE-WMPR-1.0',
    title: 'World Master Plan Review 1.0',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Aprobada · Aprobado con Ajustes Menores',
    category: 'Documentos Fundacionales',
    responsibility: 'Auditoría técnica, artística y de gameplay en 50 apartados y 19 análisis especializados sobre el plano oficial del Estrecho. Valida escalabilidad, streaming 400×400 m y 6 ajustes menores AJ-WMP-01..06 sin rediseñar la geografía.',
    filePath: '/WORLD_MASTER_PLAN_REVIEW.md',
    viewerTabId: 'wmpr',
    chapterOrSectionCount: '50 apartados · 19 análisis · 16 nodos · 6 Ajustes',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-S0-1.0'],
  },
  {
    id: 'doc_wmp',
    code: 'PE-WMP-1.0',
    title: 'World Master Plan 1.0 (Mapa Oficial)',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Oficial · Referencia Única World Design',
    category: 'Documentos Fundacionales',
    responsibility: 'Estatuto oficial que declara el plano revisado como mapa definitivo de producción de PROJECT ESTRECHO, congela modificaciones geográficas bajo Comité, certifica streaming 400×400 m y fija la base para VS → Alpha → Beta → RC → Gold Master → Live Ops.',
    filePath: '/WORLD_MASTER_PLAN_1_0.md',
    viewerTabId: 'wmpr',
    chapterOrSectionCount: '5 cláusulas · Plano Oficial · 16 Nodos · Rejilla 400×400m',
    dependencies: ['PE-WMPR-1.0', 'PE-MI-1.0', 'PE-S0-1.0'],
  },
  {
    id: 'doc_sprint_1',
    code: 'PE-S1-1.0',
    title: 'Sprint 1 — Core Gameplay Framework',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Completado · Primer Loop Jugable M1+',
    category: 'Documentos Fundacionales',
    responsibility: 'Primer framework jugable oficial (No Biblia): locomoción completa (Walk/Sprint/Crouch/Jump/Vault), FSM 9 estados, cámara/retícula dinámica, interacción IInteractable, recolección/loot, inventario 24 slots/45kg, equipamiento/hotbar 0–5, HUD, Pausa, Opciones, Save/Load v2, streaming S_1_5 y paridad táctil PC/Tablet/Móvil.',
    filePath: '/SPRINT_1_CORE_GAMEPLAY.md',
    viewerTabId: 's1',
    chapterOrSectionCount: '50 apartados · 5 .asmdef · 6 Backlogs · 8 ADR-S1 · Loop Vivo',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-WMP-1.0', 'PE-MDP-1.0'],
  },
  {
    id: 'doc_sprint_2',
    code: 'PE-S2-1.0',
    title: 'Sprint 2 — World Streaming Foundation',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Completado · Streaming Mundo Abierto M2',
    category: 'Documentos Fundacionales',
    responsibility: 'Infraestructura tecnológica oficial del mundo abierto continuo (No Biblia): malla 400×400 m (escalable >100 km²), predicción vectorial, descarga por histéresis 40 m, Addressables, Spawners/Pooling, LOD/Occlusion/Frustum, presupuestos cerrados PC/Tablet/Mobile, WorldStreamingManager y Monitor 8×8.',
    filePath: '/SPRINT_2_WORLD_STREAMING.md',
    viewerTabId: 's2',
    chapterOrSectionCount: '50 capítulos · 5 .asmdef · 5 Backlogs · 8 ADR-S2 · Motor Vivo',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-WMP-1.0', 'PE-S1-1.0', 'PE-TB-1.0'],
  },
  {
    id: 'doc_sprint_3',
    code: 'PE-S3-1.0',
    title: 'Sprint 3 — Character Framework',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Completado · Character Framework M3 (Gates A–E)',
    category: 'Documentos Fundacionales',
    responsibility: 'Framework Universal de Personajes basado en composición (15 componentes compartidos por Jugador, Civiles, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna, Personajes Especiales y Entidades Futuras), 50 capítulos con 16 campos, 5 .asmdef, UML/Mermaid, C#, 7 Backlogs, DoR/DoD, 8 ADR-S3, Gates A–E y Regla Permanente de Reutilización.',
    filePath: '/SPRINT_3_CHARACTER_FRAMEWORK.md',
    viewerTabId: 's3',
    chapterOrSectionCount: '50 capítulos (16 campos) · 5 .asmdef · 7 Backlogs · Gates A–E',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-WMP-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0'],
  },
  {
    id: 'doc_sprint_4',
    code: 'PE-S4-1.0',
    title: 'Sprint 4 — Survival Framework',
    version: '1.0',
    status: 'APROBADA',
    statusLabel: 'Completado · Survival Framework M4 (Gates A–E)',
    category: 'Documentos Fundacionales',
    responsibility: 'Framework Universal de Supervivencia (Intermedio con Profundidad: Survival with Purpose) reutilizable sobre Character Framework (#23 ISystem + ISaveable + IReplicable), 50 capítulos con 16 campos, 5 .asmdef, Mermaid/C#, 6 Backlogs, DoR/DoD, 8 ADR-S4, Live Balance Studio y Gates A–E.',
    filePath: '/SPRINT_4_SURVIVAL_FRAMEWORK.md',
    viewerTabId: 's4',
    chapterOrSectionCount: '50 capítulos (16 campos) · 5 .asmdef · 6 Backlogs · Gates A–E',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-S3-1.0', 'PE-WMP-1.0', 'PE-GDB-1.0', 'PE-TB-1.0'],
  },
  {
    id: 'doc_corporate',
    code: 'PE-CORP-PLAN',
    title: 'Corporate Documentation',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Marco societario, cumplimiento normativo internacional, privacidad GDPR/COPPA y acuerdos de publicación.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado',
    dependencies: ['PE-MI-1.0'],
  },
  {
    id: 'doc_vision',
    code: 'PE-VS-PLAN',
    title: 'Vision Statement',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Manifiesto ejecutivo externo para socios, inversores y editorial sobre la identidad a largo plazo de PROJECT ESTRECHO.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado',
    dependencies: ['PE-GDB-1.0', 'PE-NB-1.0'],
  },
  {
    id: 'doc_ddl',
    code: 'PE-DDL-PLAN',
    title: 'Design Decision Log',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Consolidado histórico unificado de decisiones de balanceo de sistemas de diseño tras lanzamientos PTR y temporada.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado (Complemento de ADRs)',
    dependencies: ['PE-GDB-1.0', 'PE-MI-1.0'],
  },
  {
    id: 'doc_risk',
    code: 'PE-RR-PLAN',
    title: 'Risk Register',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Matriz viva consolidada de riesgos técnicos, de diseño, narrativos, financieros y operativos con propietarios y umbrales.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado (Consolida GDB-42, TB-48, AB-48, NB-46)',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0'],
  },
  {
    id: 'doc_franchise',
    code: 'PE-FR-PLAN',
    title: 'Franchise Roadmap',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Horizonte estratégico más allá del Año 5: secuelas, spin-offs transmedia y evolución tecnológica de propiedad intelectual.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado',
    dependencies: ['PE-NB-1.0 (NB-47)', 'Live Ops v1.2.5'],
  },
  {
    id: 'doc_release',
    code: 'PE-MRD-PLAN',
    title: 'Master Release Documentation',
    version: '0.0',
    status: 'FUTURA',
    statusLabel: 'Documento Futuro',
    category: 'Documentos Futuros',
    responsibility: 'Paquete oficial Gold Master con requisitos de tiendas PC/iOS/Android, notas de parche 1.0 y guías de soporte al jugador.',
    filePath: null,
    viewerTabId: null,
    chapterOrSectionCount: 'Planificado (Pre-Lanzamiento)',
    dependencies: ['PE-TB-1.0', 'PE-QA-0.x', 'PE-PR-0.x'],
  },
];

export const RESPONSIBILITY_MATRIX: readonly ResponsibilityMatrixRow[] = [
  {
    id: 'resp_gdb',
    document: 'Game Design Bible',
    primaryOwner: 'Game Director',
    involvedDepartments: 'Diseño, Programación, Arte',
    reviewCadence: 'Por Hito Mayor / Pre-Temporada',
  },
  {
    id: 'resp_tb',
    document: 'Technical Bible',
    primaryOwner: 'Technical Director',
    involvedDepartments: 'Ingeniería, QA',
    reviewCadence: 'Por Arquitectura / Upgrade Engine',
  },
  {
    id: 'resp_ab',
    document: 'Art Bible',
    primaryOwner: 'Art Director',
    involvedDepartments: 'Arte, UI, VFX',
    reviewCadence: 'Por Bioma / Renovación Shader',
  },
  {
    id: 'resp_nb',
    document: 'Narrative Bible',
    primaryOwner: 'Narrative Director',
    involvedDepartments: 'Guion, Diseño',
    reviewCadence: 'Por Acto / Expansión / Evento',
  },
  {
    id: 'resp_audio',
    document: 'Audio Bible',
    primaryOwner: 'Audio Director',
    involvedDepartments: 'Audio, Narrativa',
    reviewCadence: 'Por Sesiones VO / Banco Sonoro',
  },
  {
    id: 'resp_prod',
    document: 'Production Bible',
    primaryOwner: 'Production Director',
    involvedDepartments: 'Producción',
    reviewCadence: 'Quincenal / Cierre de Sprint',
  },
  {
    id: 'resp_qa',
    document: 'QA & LiveOps Bible',
    primaryOwner: 'QA Lead',
    involvedDepartments: 'QA, Backend',
    reviewCadence: 'Continuo / Pre-Despliegue PTR',
  },
  {
    id: 'resp_studio',
    document: 'Studio Manual',
    primaryOwner: 'Studio Director',
    involvedDepartments: 'Todo el estudio',
    reviewCadence: 'Trimestral / Nuevas Incorporaciones',
  },
];

export const PRECEDENCE_ORDER: readonly PrecedenceTier[] = [
  {
    rank: 1,
    document: 'Game Design Bible',
    code: 'PE-GDB-1.0',
    scopeOfAuthority: 'Soberanía sobre qué es el juego, mecánicas centrales, experiencia de jugador, economía anti-P2W y loops.',
    tieBreakRule: 'Ninguna decisión técnica, visual o argumental puede invalidar la jugabilidad ni la filosofía justa definidas aquí.',
  },
  {
    rank: 2,
    document: 'Technical Bible',
    code: 'PE-TB-1.0',
    scopeOfAuthority: 'Soberanía sobre arquitectura Unity 6 LTS, red autoritativa, memoria móvil/tablet, EventBus y persistencia.',
    tieBreakRule: 'Si una ambición artística o narrativa rompe el frame-time (30/60fps) o memoria móvil, prevalecen las restricciones de TB.',
  },
  {
    rank: 3,
    document: 'Art Bible',
    code: 'PE-AB-1.0',
    scopeOfAuthority: 'Soberanía sobre lenguaje visual, 60-30-10, PBR mediterráneo, legibilidad UI y contención estética anti-slop.',
    tieBreakRule: 'Toda localización, personaje o prop narrativo debe ajustarse al tono realista y paletas aprobadas en AB.',
  },
  {
    rank: 4,
    document: 'Narrative Bible',
    code: 'PE-NB-1.0',
    scopeOfAuthority: 'Soberanía sobre cronología, lore, facciones, 50 misiones, psicología de personajes y dirección actoral.',
    tieBreakRule: 'Las voces, eventos y diseño sonoro deben respetar los hechos y registros del canon fijados en NB.',
  },
  {
    rank: 5,
    document: 'Audio Bible 1.0',
    code: 'PE-AU-1.0',
    scopeOfAuthority: 'Soberanía sobre mezcla espacial, música adaptativa, diseño acústico, prioridad de canales y estándares de locución.',
    tieBreakRule: 'Subordinada a legibilidad de combate (GDB), presupuesto CPU audio (TB) y tono dramático/subtítulos (NB/AB).',
  },
  {
    rank: 6,
    document: 'Production Bible 1.0',
    code: 'PE-PR-1.0',
    scopeOfAuthority: 'Soberanía sobre organización, RACI, hitos, gates multiplataforma, pipelines, CI/CD, proveedores y cadencia de 5 años.',
    tieBreakRule: 'Organiza el quién, cuándo y con qué capacidad ejecutar el canon sin alterar la calidad aprobada en 1–5.',
  },
  {
    rank: 7,
    document: 'QA & Live Operations Bible 1.0',
    code: 'PE-QA-1.0',
    scopeOfAuthority: 'Soberanía sobre criterios de validación, puertas de certificación, despliegues Canary, Rollback, Kill Switches, DRP y playbooks de crisis.',
    tieBreakRule: 'Ejerce poder de veto técnico para bloquear una salida o parche que incumpla umbrales de calidad o seguridad definidos en 1–6.',
  },
  {
    rank: 8,
    document: 'Studio Manual 1.0',
    code: 'PE-SM-1.0',
    scopeOfAuthority: 'Soberanía sobre cultura organizativa, procesos humanos, onboarding, ética de IA, seguridad de IP, anti-burnout, mejora continua PDCA y evolución corporativa a 10 años.',
    tieBreakRule: 'Cimenta cómo funciona el estudio respetando íntegramente las jerarquías creativas, técnicas, productivas y de calidad de 1–7.',
  },
];

export const DOCUMENT_LIFECYCLE_STAGES: readonly DocumentLifecycleStage[] = [
  {
    order: 1,
    stage: 'Borrador',
    gateOwner: 'Autor / Lead del Documento',
    exitCriteria: 'Redacción completa siguiendo plantilla oficial de capítulos, sin placeholders ni contradicciones obvias.',
  },
  {
    order: 2,
    stage: 'Revisión Técnica',
    gateOwner: 'Technical Director & Leads Especialistas',
    exitCriteria: 'Verificación de viabilidad en Unity 6 LTS, memoria multiplataforma, EventBus y contratos de DataManager.',
  },
  {
    order: 3,
    stage: 'Revisión Cruzada',
    gateOwner: 'Departamentos Implicados (Matriz Sección 5)',
    exitCriteria: 'Comprobación bidireccional frente a las Biblias de orden superior y actualización de Matrices de Trazabilidad.',
  },
  {
    order: 4,
    stage: 'Aprobación',
    gateOwner: 'Comité de Revisión de Biblias',
    exitCriteria: 'Dictamen formal sin objeciones tras cumplir los 5 pasos (Justificación, Impacto, Revisión, Validación, Historial).',
  },
  {
    order: 5,
    stage: 'Publicación',
    gateOwner: 'Dirección del Proyecto / Build Pipeline',
    exitCriteria: 'Publicación sincronizada en repositorio Markdown, tabla DataManager y visor in-app bajo etiqueta `MAJOR.MINOR`.',
  },
  {
    order: 6,
    stage: 'Mantenimiento',
    gateOwner: 'Propietario Principal del Documento',
    exitCriteria: 'Auditorías periódicas ante parches, temporadas y expansiones asegurando cero deriva silenciosa del canon.',
  },
  {
    order: 7,
    stage: 'Archivado (si procede)',
    gateOwner: 'Dirección del Proyecto',
    exitCriteria: 'Preservación histórica de versiones sustituidas con marca explícita de obsolescencia sin borrar trazabilidad.',
  },
];

export const VERSIONING_POLICY = {
  format: 'MAJOR.MINOR',
  examples: ['1.0', '1.1', '2.0'],
  minorRule:
    'Incrementos MINOR (ej. 1.0 → 1.1) se reservan para ampliaciones compatibles hacia atrás: añadir misiones de temporada, nuevas tablas cosméticas anti-P2W o clarificaciones que no rompen contratos previos.',
  majorRule:
    'Las versiones MAJOR (ej. 1.0 → 2.0) solo se utilizarán cuando existan cambios estructurales significativos en arquitectura base, reglas centrales del juego o reorganización completa de sistemas.',
} as const;

export const MASTER_TRACEABILITY_SUMMARY: readonly MasterTraceabilityEntry[] = [
  {
    id: 'tr_gdb',
    document: 'Game Design Bible 1.0',
    code: 'PE-GDB-1.0',
    dependencies: ['Ninguna (Precedencia #1)'],
    relatedChapters: 'GDB-01 a GDB-44 (44 capítulos)',
    potentialImpact: 'Cualquier ajuste aquí impacta potencialmente a TB, AB, NB, Audio, Production y QA.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'gdb',
  },
  {
    id: 'tr_tb',
    document: 'Technical Bible 1.0',
    code: 'PE-TB-1.0',
    dependencies: ['PE-GDB-1.0'],
    relatedChapters: 'TB-01 a TB-50 · ADR-001..008 · Matriz 20 Sistemas',
    potentialImpact: 'Cambios en streaming, red o DataManager exigen revisar límites de AB (LODs), NB (flags) y QA.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'tb',
  },
  {
    id: 'tr_ab',
    document: 'Art Bible 1.0',
    code: 'PE-AB-1.0',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0'],
    relatedChapters: 'AB-01 a AB-50 · Paletas 60-30-10 · ADR-ART-001..008',
    potentialImpact: 'Cambios de bioma, facción o HUD obligan a verificar coherencia estética de NB y límites de rendimiento de TB.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'ab',
  },
  {
    id: 'tr_nb',
    document: 'Narrative Bible 1.0',
    code: 'PE-NB-1.0',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'Live Ops v1.2.5'],
    relatedChapters: 'NB-01 a NB-50 · Misiones M-01..50 · ADR-NAR-001..008',
    potentialImpact: 'Alteraciones de facciones, muertes de personajes o cronología afectan Audio (VO), Live Ops y QA.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'nb',
  },
  {
    id: 'tr_liveops',
    document: 'Plan Maestro Live Ops v1.2.5',
    code: 'PE-LO-1.2.5',
    dependencies: ['PE-GDB-1.0', 'PE-TB-1.0'],
    relatedChapters: '12 Pilares · Calendario 12M · Roadmap 5 Años',
    potentialImpact: 'Ajustes de eventos o expansiones requieren validación anti-P2W (GDB), tono (AB) y arcos (NB).',
    reviewStatus: 'Aprobado',
    viewerTabId: 'liveops',
  },
  {
    id: 'tr_audio',
    document: 'Audio Bible 1.0',
    code: 'PE-AU-1.0',
    dependencies: ['PE-GDB-1.0 (GDB-33)', 'PE-TB-1.0 (TB-31)', 'PE-AB-1.0', 'PE-NB-1.0 (NB-29, NB-30, NB-43)', 'Live Ops v1.2.5'],
    relatedChapters: 'AU-01 a AU-50 · 6 Leitmotivs · 7 Facciones · 8 Regiones · 10 Buses · 5 Emisoras · ADR-AUD-001..008',
    potentialImpact: 'Presupuestos de canales afectan móviles (TB), paridad anti-P2W (GDB/Live Ops) y subtítulos/accesibilidad (AB/NB).',
    reviewStatus: 'Aprobado',
    viewerTabId: 'au',
  },
  {
    id: 'tr_sonic_identity',
    document: 'Sonic Identity Manual 1.0',
    code: 'PE-SIM-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0'],
    relatedChapters: 'SIM-01 a SIM-50 · 17 Leyes de Instrumentación · 8 Personajes · 9 Estados Emocionales · ADR-SIM-001..008',
    potentialImpact: 'Gobierna la identidad estética y emocional de música, biomas, facciones, silencio y eventos a 10 años sin repetir tablas técnicas.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'sim',
  },
  {
    id: 'tr_prod',
    document: 'Production Bible 1.0',
    code: 'PE-PR-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0'],
    relatedChapters: 'PR-01 a PR-50 · Matriz RACI · 9 Gates · Cadencia 5 Años · 8 ADR-PRD · Glosario',
    potentialImpact: 'Gobierna hitos VS→GM, congelaciones Feature/Content/Code, CI/CD y cadencia Pista A/B de 5 años sin contradecir 1–5.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'pr',
  },
  {
    id: 'tr_qa',
    document: 'QA & Live Operations Bible 1.0',
    code: 'PE-QA-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'Live Ops v1.2.5'],
    relatedChapters: 'QA-01 a QA-50 · RACI · Sev-0..3 · PC/Tablet/Móvil · Canary Rings · Playbooks · 6 SOPs · 8 ADR-QA',
    potentialImpact: 'Criterios bloqueantes y poder de veto regulan cada Gate, Build, certificación Steam/iOS/Android, despliegues Ring 0–3 y operación 24/7.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'qa',
  },
  {
    id: 'tr_studio',
    document: 'Studio Manual 1.0',
    code: 'PE-SM-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0'],
    relatedChapters: 'SM-01 a SM-50 · 15 Pilares · RACI · PDCA · Evolución 10 Años · 8 ADR-SM · Glosario',
    potentialImpact: 'Gobierna el funcionamiento humano, ético, legal, de seguridad y de mejora continua de todo el estudio sin contradecir 1–7.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'sm',
  },
  {
    id: 'tr_mdp',
    document: 'Master Development Plan 1.0 (Puente Ejecutivo)',
    code: 'PE-MDP-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-SM-1.0', 'Live Ops v1.2.5'],
    relatedChapters: 'MDP-01 a MDP-50 · 7 Fases · Gantt M1..M7 · RACI · 8 ADR-MDP · Glosario',
    potentialImpact: 'Transforma los documentos fundacionales aprobados en ejecución diaria sin duplicar ni contradecir las Biblias 1–8.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'mdp',
  },
  {
    id: 'tr_audit',
    document: 'Auditoría Integral 1.0 (Certificación Ejecutiva)',
    code: 'PE-AI-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-SIM-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-SM-1.0', 'PE-MDP-1.0', 'Live Ops v1.2.5'],
    relatedChapters: 'AI-01 a AI-50 · Cuadro 12 Docs · Hallazgos/Obs./Rec. · 8 ADR-AI · Dictamen Final',
    potentialImpact: 'Certifica madurez y preparación para producción (96.4 % · 0 Sev-0) sin modificar ninguna Biblia aprobada.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'ai',
  },
  {
    id: 'tr_sprint_0',
    document: 'Sprint 0 — Foundation / Kernel (PE-S0-1.0)',
    code: 'PE-S0-1.0',
    dependencies: ['PE-MI-1.0', 'PE-TB-1.0', 'PE-PR-1.0', 'PE-QA-1.0', 'PE-MDP-1.0', 'PE-AI-1.0'],
    relatedChapters: 'S0-01 a S0-50 · 8 .asmdef · Git/CI · Kernel Core · Perfiles PC/Tablet/Móvil 6 GB · DoR/DoD · 8 ADR-S0',
    potentialImpact: 'Construye el núcleo técnico oficial y atiende OBS-03/REC-01..02 para habilitar Vertical Slice (M2).',
    reviewStatus: 'Aprobado',
    viewerTabId: 's0',
  },
  {
    id: 'tr_wmpr',
    document: 'World Master Plan Review 1.0 (PE-WMPR-1.0)',
    code: 'PE-WMPR-1.0',
    dependencies: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-S0-1.0'],
    relatedChapters: 'WMPR-01 a WMPR-50 · 19 Análisis · Dictamen APROBADO CON AJUSTES MENORES (AJ-WMP-01..06)',
    potentialImpact: 'Certifica el plano oficial del Estrecho sin alterar Biblias ni geografía, desbloqueando el Vertical Slice 3D.',
    reviewStatus: 'Aprobado',
    viewerTabId: 'wmpr',
  },
  {
    id: 'tr_wmp',
    document: 'World Master Plan 1.0 — Referencia Oficial World Design (PE-WMP-1.0)',
    code: 'PE-WMP-1.0',
    dependencies: ['PE-WMPR-1.0', 'PE-MI-1.0', 'PE-S0-1.0'],
    relatedChapters: '5 Cláusulas Rectoras · 16 Nodos Maestros · Compatibilidad Streaming 400×400 m',
    potentialImpact: 'Congela la macro-geografía oficial de producción (VS → Alpha → Beta → RC → Gold Master → Live Ops).',
    reviewStatus: 'Aprobado',
    viewerTabId: 'wmpr',
  },
  {
    id: 'tr_sprint_1',
    document: 'Sprint 1 — Core Gameplay Framework (PE-S1-1.0)',
    code: 'PE-S1-1.0',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-WMP-1.0', 'PE-GDB-1.0', 'PE-TB-1.0'],
    relatedChapters: 'S1-01 a S1-50 · 5 .asmdef · UML + 4 Mermaid · 6 Backlogs · DoR/DoD · 8 ADR-S1',
    potentialImpact: 'Entrega el primer bucle jugable real multiplataforma sobre Kernel Sprint 0 y coordenadas Base Vigía Sur (S_1_5) sin alterar Biblias ni WMP.',
    reviewStatus: 'Aprobado',
    viewerTabId: 's1',
  },
  {
    id: 'tr_sprint_2',
    document: 'Sprint 2 — World Streaming Foundation (PE-S2-1.0)',
    code: 'PE-S2-1.0',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-WMP-1.0', 'PE-S1-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-AU-1.0', 'PE-QA-1.0'],
    relatedChapters: 'S2-01 a S2-50 · 5 .asmdef · UML + 3 Mermaid · Presupuestos PC/Tablet/Mobile · 5 Backlogs · 8 ADR-S2',
    potentialImpact: 'Habilita el mundo abierto continuo sin pantallas de carga sobre los 64 cuadrantes oficiales (400×400 m) y escalado >100 km² manteniendo intacto el canon.',
    reviewStatus: 'Aprobado',
    viewerTabId: 's2',
  },
  {
    id: 'tr_sprint_3',
    document: 'Sprint 3 — Character Framework (PE-S3-1.0)',
    code: 'PE-S3-1.0',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-WMP-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-AU-1.0', 'PE-QA-1.0'],
    relatedChapters: 'S3-01 a S3-50 · 15 Componentes · 10 Categorías · 5 .asmdef · 7 Backlogs · Gates A–E · 8 ADR-S3',
    potentialImpact: 'Establece el Character Framework Universal y la Regla Permanente de Reutilización de componentes en Sprint 3+ habilitando Combate/IA/Facciones de Sprint 4 sin tocar Biblias ni WMP.',
    reviewStatus: 'Aprobado',
    viewerTabId: 's3',
  },
  {
    id: 'tr_sprint_4',
    document: 'Sprint 4 — Survival Framework (PE-S4-1.0)',
    code: 'PE-S4-1.0',
    dependencies: ['PE-MI-1.0', 'PE-S0-1.0', 'PE-S1-1.0', 'PE-S2-1.0', 'PE-S3-1.0', 'PE-WMP-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-QA-1.0'],
    relatedChapters: 'S4-01 a S4-50 · 8 Estados Alterados · 5 .asmdef · 6 Backlogs · Gates A–E · 8 ADR-S4',
    potentialImpact: 'Implementa la supervivencia universal reutilizable (Jugador/NPC/Fauna), curvas progresivas no punitivas y balance por datos habilitando Sprint 5 sin modificar Biblias ni WMP.',
    reviewStatus: 'Aprobado',
    viewerTabId: 's4',
  },
];

export const MASTER_CHANGE_LOG: readonly MasterChangeLogEntry[] = [
  {
    id: 'chg_01',
    date: '2026-Q1',
    version: '0.1',
    responsible: 'Technical Director',
    reason: 'Establecimiento de la arquitectura base desacoplada (EventBus, ServiceRegistry y 15 gestores iniciales).',
    affectedBibles: ['Technical Bible', 'Studio Architecture'],
    impactAssessment: 'Base modular sin dependencias circulares lista para escalar a 20 sistemas.',
    reviewOutcome: 'APROBADO',
  },
  {
    id: 'chg_02',
    date: '2026-Q2',
    version: '0.7',
    responsible: 'Game Director & Narrative Director',
    reason: 'Implementación del bucle completo de supervivencia, IA, facciones base, Frecuencia 144.8 MHz y economía dinámica.',
    affectedBibles: ['Game Design Bible', 'Narrative Bible'],
    impactAssessment: 'Validación funcional de combate, inventario, vehículos, construcción y primeros 4 capítulos.',
    reviewOutcome: 'APROBADO',
  },
  {
    id: 'chg_03',
    date: '2026-Q3',
    version: '1.2 (v1.2.5)',
    responsible: 'Game Director & Live Ops Lead',
    reason: 'Formalización del Plan Maestro de Operaciones en Vivo y Monetización Justa anti-P2W a 5 años.',
    affectedBibles: ['Game Design Bible', 'Technical Bible', 'QA & LiveOps Bible'],
    impactAssessment: 'Incorporación de LiveOpsManager, 8 eventos mundiales, Pase de 100 niveles y prohibiciones P2W.',
    reviewOutcome: 'APROBADO',
  },
  {
    id: 'chg_04',
    date: '2026-Q4',
    version: '1.0 (GDB / TB / AB)',
    responsible: 'Game, Technical & Art Directors',
    reason: 'Consolidación fundacional de las Biblias de Diseño (44 caps.), Ingeniería Unity 6 LTS (50 caps.) y Arte (50 caps.).',
    affectedBibles: ['Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0'],
    impactAssessment: 'Bloqueo de identidad mediterránea, arquitectura modular multiplataforma y reglas del Comité de Revisión.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_05',
    date: '2026-12-04',
    version: '1.0 (NB)',
    responsible: 'Narrative Director',
    reason: 'Publicación de Narrative Bible 1.0 (50 capítulos, cronología 2014–Año 5, 8 regiones, 7 facciones, 50 misiones).',
    affectedBibles: ['Narrative Bible 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0'],
    impactAssessment: 'Compatibilidad validada con FACTIONS_CATALOG y trazabilidad cruzada total GDB/TB/AB.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_06',
    date: '2026-12-04',
    version: '1.0 (MI)',
    responsible: 'Dirección del Proyecto',
    reason: 'Promulgación de MASTER INDEX 1.0 (PE-MI-1.0) como índice único, orden de precedencia 1–8 y norma de gobernanza.',
    affectedBibles: ['Todas las Biblias Fundacionales, en Desarrollo y Futuras'],
    impactAssessment: 'Centralización total sin duplicidades, registro en DataManager y puerta de entrada en UI del proyecto.',
    reviewOutcome: 'APROBADO · VIGENTE',
  },
  {
    id: 'chg_07',
    date: '2026-12-04',
    version: '1.0 (AU)',
    responsible: 'Audio Director & Technical Audio Director',
    reason: 'Publicación oficial de Audio Bible 1.0 (PE-AU-1.0): 50 capítulos, 6 leitmotivs, 7 facciones, 8 regiones, mezcla 3D, radio 144.8 MHz, optimización PC/Tablet/Móvil y 8 ADR-AUD.',
    affectedBibles: ['Audio Bible 1.0', 'Master Index 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0', 'Narrative Bible 1.0'],
    impactAssessment: 'Paridad sonora anti-P2W verificada, contrato EventBus -> AudioManager y 8 canales protegidos en móvil validados.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_08',
    date: '2026-12-04',
    version: '1.0 (SIM)',
    responsible: 'Audio Director, Music Director & Brand Audio Director',
    reason: 'Publicación de Sonic Identity Manual 1.0 (PE-SIM-1.0) y formalización de la regla de existencia no redundante en documentos complementarios.',
    affectedBibles: ['Sonic Identity Manual 1.0', 'Audio Bible 1.0', 'Master Index 1.0', 'Art Bible 1.0', 'Narrative Bible 1.0'],
    impactAssessment: 'Frontera nítida respecto a Audio Bible 1.0 (cómo implementar vs cómo debe sonar) y protección de marca sonora a 10 años.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_09',
    date: '2026-12-07',
    version: '1.0 (PR)',
    responsible: 'Executive Producer, Studio Director & Development Director',
    reason: 'Promulgación de PRODUCTION BIBLE 1.0 (PE-PR-1.0): 50 capítulos, RACI del estudio, 9 puertas de entrega (Preprod → Launch → Live 5Y), CI/CD, proveedores externos, 8 ADR-PRD y glosario.',
    affectedBibles: ['Production Bible 1.0', 'Master Index 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0', 'Narrative Bible 1.0', 'Audio Bible 1.0', 'Sonic Identity Manual 1.0'],
    impactAssessment: 'Marco ejecutable completo de planificación sin crunch estructural, paridad bloqueante PC/Tablet/Móvil y trazabilidad total con Precedencia #6.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_10',
    date: '2026-12-07',
    version: '1.0 (QA)',
    responsible: 'Executive QA Director, Live Operations Director & Release Manager',
    reason: 'Promulgación de QA & LIVE OPERATIONS BIBLE 1.0 (PE-QA-1.0): 50 capítulos, RACI operativo, matriz Sev-0..Sev-3, compatibilidad PC/Tablet/Móvil, Canary Rings, playbooks de crisis, DRP, 6 SOPs, 8 ADR-QA y glosario.',
    affectedBibles: ['QA & Live Operations Bible 1.0', 'Master Index 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0', 'Narrative Bible 1.0', 'Audio Bible 1.0', 'Sonic Identity Manual 1.0', 'Production Bible 1.0'],
    impactAssessment: 'Marco definitivo de certificación multiplataforma, CI de calidad, reversibilidad < 5 min, validación anti-P2W continua y resiliencia 5 años bajo Precedencia #7.',
    reviewOutcome: 'APROBADO POR COMITÉ',
  },
  {
    id: 'chg_11',
    date: '2026-12-07',
    version: '1.0 (SM)',
    responsible: 'CEO, Studio Director, Executive Producer & Dirección de Gobernanza',
    reason: 'Promulgación de STUDIO MANUAL 1.0 (PE-SM-1.0): Constitución del Estudio en 50 capítulos, 15 Pilares, RACI organizativa, ética de IA y seguridad de IP, bienestar anti-burnout, mejora continua PDCA, evolución a 10 años, 8 ADR-SM y glosario.',
    affectedBibles: ['Studio Manual 1.0', 'Master Index 1.0', 'Game Design Bible 1.0', 'Technical Bible 1.0', 'Art Bible 1.0', 'Narrative Bible 1.0', 'Audio Bible 1.0', 'Sonic Identity Manual 1.0', 'Production Bible 1.0', 'QA & Live Operations Bible 1.0'],
    impactAssessment: 'Completa el 100 % de los Rangos 1–8 del Master Index 1.0 estableciendo cómo opera internamente el estudio con compatibilidad total y cero redundancia.',
    reviewOutcome: 'APROBADO POR COMITÉ · RANGOS 1–8 COMPLETOS',
  },
  {
    id: 'chg_12',
    date: '2026-12-07',
    version: '1.0 (MDP)',
    responsible: 'Executive Producer, Studio Director, CTO, Creative Director & Head of Production',
    reason: 'Promulgación de MASTER DEVELOPMENT PLAN 1.0 (PE-MDP-1.0): documento ejecutivo puente (No Biblia) con 50 capítulos, 7 fases (Cimientos → VS → Alpha → Beta → RC → GM → Live 5Y+), RACI, Gantt, arquitectura Git/CI, 8 ADR-MDP, trazabilidad y glosario.',
    affectedBibles: ['Master Development Plan 1.0', 'Master Index 1.0', 'Todas las Biblias Aprobadas 1–8', 'Live Ops v1.2.5'],
    impactAssessment: 'Cierra la fase de definición e inaugura oficialmente la ejecución controlada del desarrollo AAA multiplataforma sin alterar las Biblias aprobadas.',
    reviewOutcome: 'APROBADO POR COMITÉ · EJECUCIÓN ACTIVA',
  },
  {
    id: 'chg_13',
    date: '2026-12-07',
    version: '1.0 (AI)',
    responsible: 'Comité Ejecutivo de Auditoría (12 Direcciones)',
    reason: 'Emisión de AUDITORÍA INTEGRAL 1.0 (PE-AI-1.0): informe independiente (No Biblia) de 50 secciones sobre los 12 documentos aprobados, 494 capítulos, 72 ADRs y arquitectura de workspace.',
    affectedBibles: ['Auditoría Integral 1.0', 'Corpus Completo PROJECT ESTRECHO (Sin alteración normativa de Biblias 1–8)'],
    impactAssessment: 'Cumplimiento global 96.4 %, madurez Definido, riesgo Bajo, 0 contradicciones Sev-0 y 5 observaciones acotadas (OBS-01..05).',
    reviewOutcome: 'CERTIFICADO PARA PRODUCCIÓN CON OBSERVACIONES',
  },
  {
    id: 'chg_14',
    date: '2026-12-07',
    version: '1.0 (S0)',
    responsible: 'CTO, Lead Software Architect, Technical Director, DevOps Lead & Principal Unity Engineer',
    reason: 'Lanzamiento de SPRINT 0 — FOUNDATION / KERNEL (PE-S0-1.0): 50 apartados de ejecución Unity 6 LTS + Kernel TypeScript, 8 .asmdef DAG, Git Flow/LFS, CI/CD, DI/EventBus/AtomicSave/Streaming, perfiles PC/Tablet/Mobile 6 GB, DoR/DoD, Backlog inicial y 8 ADR-S0.',
    affectedBibles: ['Sprint 0 Kernel (PE-S0-1.0)', 'Master Index 1.0', 'Master Development Plan 1.0 (Sin alterar Biblias 1–8)'],
    impactAssessment: 'Inaugura oficialmente la producción técnica sobre Kernel verificado sin deuda técnica crítica.',
    reviewOutcome: 'APROBADO · KERNEL M1 EN EJECUCIÓN',
  },
  {
    id: 'chg_15',
    date: '2026-12-07',
    version: '1.0 (WMPR / WMP)',
    responsible: 'Comité Oficial de Revisión del Mundo (World, Level, Environment, Technical, Open World, Gameplay & Production Directors)',
    reason: 'Emisión de WORLD MASTER PLAN REVIEW 1.0 (PE-WMPR-1.0) en 50 apartados + 19 análisis y promulgación oficial del WORLD MASTER PLAN 1.0 (PE-WMP-1.0) como mapa definitivo de World Design compatible con cuadrantes 400×400 m.',
    affectedBibles: ['World Master Plan 1.0 (PE-WMP-1.0)', 'World Master Plan Review 1.0 (PE-WMPR-1.0)', 'Master Index 1.0 (Sin alterar Biblias 1–8)'],
    impactAssessment: 'Plano oficial congelado para Vertical Slice → Alpha → Beta → RC → Gold Master → Live Ops con 6 ajustes menores en capa táctica UI (AJ-WMP-01..06).',
    reviewOutcome: 'APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES',
  },
  {
    id: 'chg_16',
    date: '2026-12-07',
    version: '1.0 (S1)',
    responsible: 'Lead Gameplay Programmer, Gameplay Director, Technical Director, CTO, Principal Unity Engineer, UX Director, Network Gameplay Architect & Executive Producer',
    reason: 'Cierre e implementación de SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0): 50 apartados técnicos, 5 .asmdef leaf, FSM 9 estados, locomoción/crouch/jump/vault, cámara/retícula dinámica, IInteractable/loot, inventario 24 slots/45kg, hotbar 0–5, HUD, Pausa, Opciones, Save/Load v2 y controles táctiles unificados PC/Tablet/Móvil.',
    affectedBibles: ['Sprint 1 — Core Gameplay Framework (PE-S1-1.0)', 'Master Index 1.0 (Sin alterar Biblias 1–8 ni WMP 1.0)'],
    impactAssessment: 'Primer loop vertical 100 % jugable verificado y conectado con cuadrantes 400×400 m; proyecto listo para iniciar Sprint 2.',
    reviewOutcome: 'COMPLETADO AL 100 % · LISTO SPRINT 2',
  },
  {
    id: 'chg_17',
    date: '2026-12-08',
    version: '1.0 (S2)',
    responsible: 'Principal Engine Programmer, CTO, Technical Director, Lead World Streaming Engineer, Performance Director & Executive Producer',
    reason: 'Cierre e implementación de SPRINT 2 — WORLD STREAMING FOUNDATION (PE-S2-1.0): 50 capítulos con 15 apartados técnicos, WorldStreamingManager (#21 ISystem + ISaveable + IReplicable), 5 .asmdef, predicción vectorial, histéresis 40 m, Addressables, Spawners/Pooling, LOD/Occlusion/Frustum, presupuestos 10 KPIs PC/Tablet/Mobile, 5 Backlogs y 8 ADR-S2.',
    affectedBibles: ['Sprint 2 — World Streaming Foundation (PE-S2-1.0)', 'Master Index 1.0 (Sin alterar Biblias 1–8 ni WMP 1.0)'],
    impactAssessment: 'Mundo abierto continuo 400×400 m operativo y escalable >100 km² bajo presupuestos cerrados multiplataforma; proyecto preparado para Sprint 3.',
    reviewOutcome: 'COMPLETADO AL 100 % · LISTO SPRINT 3',
  },
  {
    id: 'chg_18',
    date: '2026-12-08',
    version: '1.0 (PE-QGF-1.0)',
    responsible: 'CTO, Executive QA Director, Performance Director & Executive Producer',
    reason: 'Promulgación de la Política de Certificación por 4 Puertas de Calidad (Gates A–D) vinculante para todos los sprints (PE-S0-1.0, PE-S1-1.0, PE-S2-1.0 y futuros) y tabla inmutable sprint_quality_gates en DataManager.',
    affectedBibles: ['Master Index 1.0', 'Sprint 0 (PE-S0-1.0)', 'Sprint 1 (PE-S1-1.0)', 'Sprint 2 (PE-S2-1.0)'],
    impactAssessment: 'Todo cierre de sprint exige simultáneamente Gate A (Funcional), Gate B (Rendimiento CPU/GPU/Mem/Red), Gate C (QA 0 Sev-0/Sev-1) y Gate D (Integración y compatibilidad con Biblias/WMP/MDP).',
    reviewOutcome: 'VIGENTE · SPRINT 0/1/2 CERTIFICADOS 4/4 GATES',
  },
  {
    id: 'chg_19',
    date: '2026-12-08',
    version: '1.0 (S3)',
    responsible: 'Character Director, Lead Gameplay Programmer, Principal Architect, Animation/AI/Technical Directors, CTO, Network Architect & Executive Producer',
    reason: 'Cierre e implementación de SPRINT 3 — CHARACTER FRAMEWORK (PE-S3-1.0): 50 capítulos (16 campos), CharacterFrameworkManager (#22 ISystem + ISaveable + IReplicable), 15 componentes modulares para 10 categorías, 5 .asmdef, Animator/IK/Root Motion, 7 Backlogs, 8 ADR-S3, Gates A–E y Regla Permanente de Reutilización.',
    affectedBibles: ['Sprint 3 — Character Framework (PE-S3-1.0)', 'Master Index 1.0 (Regla #7 Reutilización)', 'Política de Calidad Gates A–E (Sin alterar Biblias 1–8 ni WMP 1.0)'],
    impactAssessment: 'Todos los personajes del universo comparten composición modular reutilizable sin silos ni ciclos; proyecto certificado 5/5 Gates A–E y listo para Sprint 4.',
    reviewOutcome: 'COMPLETADO AL 100 % · 5/5 GATES A–E PASS · LISTO SPRINT 4',
  },
  {
    id: 'chg_20',
    date: '2026-12-08',
    version: '1.0 (S4)',
    responsible: 'Survival Director, Lead Gameplay Designer, Technical Director, CTO, Principal Architect, Medical Systems Designer, UX Director, Network Architect & Executive Producer',
    reason: 'Cierre e implementación de SPRINT 4 — SURVIVAL FRAMEWORK (PE-S4-1.0): 50 capítulos (16 campos), SurvivalManager (#23 ISystem + ISaveable + IReplicable), SurvivalComponent reutilizable sobre Character Framework, curvas progresivas no punitivas, digestión, trauma/sangrado/dolor, patologías, termorregulación, refugios, peso/carga, balance por datos, 6 Backlogs, 8 ADR-S4 y Gates A–E.',
    affectedBibles: ['Sprint 4 — Survival Framework (PE-S4-1.0)', 'Master Index 1.0', 'Política de Calidad Gates A–E (Sin alterar Biblias 1–8 ni WMP 1.0)'],
    impactAssessment: 'Framework universal de supervivencia operando en Jugador/NPC/Fauna sin dependencias circulares y balanceable sin recompilar; proyecto certificado 5/5 Gates A–E y listo para Sprint 5.',
    reviewOutcome: 'COMPLETADO AL 100 % · 5/5 GATES A–E PASS · LISTO SPRINT 5',
  },
];
