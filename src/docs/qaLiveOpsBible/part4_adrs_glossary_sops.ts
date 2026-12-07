import {
  QaDecisionRecord,
  QaGlossaryTerm,
  QaLiveOpsChapter,
  QaNamingConvention,
  QaStandardOperatingProcedure,
} from './types';

export const QA_DECISION_RECORDS: readonly QaDecisionRecord[] = [
  {
    id: 'ADR-QA-001',
    title: 'Derecho de Veto Vinculante de QA y Release ante Defectos Sev-0, Pérdida de Save o P2W',
    status: 'OBLIGATORIA',
    context:
      'Presiones comerciales o calendarios de eventos pueden incentivar la salida de versiones con fallos críticos conocidos.',
    decision:
      'Otorgar en PE-MI-1.0 (Precedencia #7) autoridad vinculante a Executive QA Director y Release Manager para bloquear cualquier Gate o parche ante un Sev-0 activo, fallo de SaveManager o brecha anti-P2W. Solo el Comité de Revisión completo por escrito puede emitir una dispensa temporal extraordinaria.',
    qaAndLiveImpact:
      'Protege la confianza a 5 años del jugador y evita catástrofes de lanzamiento o eliminación de inventario.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-GDB-1.0 · PE-PR-1.0',
    relatedChapters: [1, 2, 6, 11, 28, 32],
  },
  {
    id: 'ADR-QA-002',
    title: 'Política "Build Once, Promote Many" con Símbolos Inmutables Archivados',
    status: 'OBLIGATORIA',
    context:
      'Recompilar tras terminar pruebas de QA introduce diferencias binarias no verificadas y pérdida frecuente de símbolos para crashes reales.',
    decision:
      'Todo artefacto candidato (`REL_`) se compila una única vez en infraestructura aislada CI/CD con símbolos (PDB/dSYM/mapping) archivados automáticamente; el mismo binario verificado es el que asciende de QA → PTR/Canary → Tiendas.',
    qaAndLiveImpact:
      'Elimina regresiones de empaquetado de última hora y garantiza decodificación instantánea de crashes en campo.',
    crossBibleAlignment: 'PE-TB-1.0 · PE-PR-1.0 (PR-42 CI/CD)',
    relatedChapters: [30, 31, 32],
  },
  {
    id: 'ADR-QA-003',
    title: 'Despliegues por Anillos Progresivos (Ring 0 → 1 → 2 → 3) + Kill Switches Remotos',
    status: 'OBLIGATORIA',
    context:
      'Desplegar simultáneamente al 100% de usuarios PC, Tablet y Móvil multiplica el daño de fallos específicos de hardware o picos económicos.',
    decision:
      'Cada actualización significativa atraviesa 4 anillos con ventanas Bake y umbrales automáticos de aborto, combinando Feature Flags y Kill Switches de contención < 30s para tienda, P2P, eventos y voz.',
    qaAndLiveImpact:
      'Contiene >90% de incidentes críticos dentro del 5% inicial y evita caídas prolongadas de servicio.',
    crossBibleAlignment: 'PE-PR-1.0 (ADR-PRD-006) · Live Ops v1.2.5',
    relatedChapters: [33, 34, 38, 40],
  },
  {
    id: 'ADR-QA-004',
    title: 'Validación Automática Anti-P2W y Conservación Contable en CI y Producción',
    status: 'OBLIGATORIA',
    context:
      'La promesa ética de PROJECT ESTRECHO (0 pay-to-win, economía dual limpia CR/FL) exige verificación matemática continua más allá de revisiones humanas.',
    decision:
      'Implementar validadores automáticos en CI sobre todos los catálogos de DataManager bloqueando cualquier ítem de pago que modifique estadísticas jugables, sumado a Ledger Conservation Check en producción que alerta y bloquea duplicaciones CR/FL en ≤ 5 min.',
    qaAndLiveImpact:
      'Blinda la integridad económica ante errores de configuración humanos o exploits de red.',
    crossBibleAlignment: 'PE-GDB-1.0 · Live Ops v1.2.5 · PE-TB-1.0',
    relatedChapters: [11, 27, 29, 30, 39, 47],
  },
  {
    id: 'ADR-QA-005',
    title: 'Banco Histórico Inmutable de Partidas (1.0 → Año 5) y Fault Injection de SaveManager',
    status: 'OBLIGATORIA',
    context:
      'Un servicio vivo multiplataforma con Cross-Save entre PC, Tablet y Móvil acumula decenas de versiones de SaveData durante cinco años.',
    decision:
      'Mantener un corpus congelado de partidas reales de todas las versiones históricas y exigir que todo merge que toque persistencia supere migración automática al 100% más pruebas de interrupción atómica SHA-256.',
    qaAndLiveImpact:
      'Reduce a cero la pérdida irreversible de progreso al actualizar expansiones anuales.',
    crossBibleAlignment: 'PE-TB-1.0 · PE-PR-1.0 (PR-48)',
    relatedChapters: [14, 21, 46],
  },
  {
    id: 'ADR-QA-006',
    title: 'Auditoría Cruzada Multiplataforma y Límites Térmicos/Memoria en Dispositivos Reales',
    status: 'OBLIGATORIA',
    context:
      'Los emuladores de escritorio no reproducen thermal throttling, Jetsam/LMK de iOS/Android ni recorte de audio de 8 canales móviles.',
    decision:
      'Ningún hito ni parche mayor recibe aprobación sin superar Soak tests de ≥ 12h y benchmarks de perfil térmico de 45 min ejecutados sobre hardware físico real en la granja del laboratorio QA.',
    qaAndLiveImpact:
      'Evita lanzamientos estables en PC que colapsan en teléfonos gama media tras media hora de tormenta.',
    crossBibleAlignment: 'PE-TB-1.0 (TB-30) · PE-AU-1.0 · PE-PR-1.0 (ADR-PRD-004)',
    relatedChapters: [15, 18, 23, 24, 25],
  },
  {
    id: 'ADR-QA-007',
    title: 'Política "Expand-and-Contract" y "Zero-Downtime Maintenance" en Servidor',
    status: 'APROBADA',
    context:
      'Las migraciones destructivas de esquema bloquean la capacidad de ejecutar rollback Blue/Green y prolongan ventanas de caída.',
    decision:
      'Todas las alteraciones de esquema de base de datos se dividen en despliegue compatible hacia atrás ("Expand") seguido de limpieza en ciclo posterior ("Contract"), apoyadas por ventanas de compatibilidad N / N-1 para clientes móviles.',
    qaAndLiveImpact:
      'Garantiza rollbacks limpios en < 5 min y reduce en >90% las paradas totales de servidores.',
    crossBibleAlignment: 'PE-TB-1.0 · PE-PR-1.0',
    relatedChapters: [32, 34, 41, 45],
  },
  {
    id: 'ADR-QA-008',
    title: 'Post-Mortems Blameless en ≤ 48h con Conversión Obligatoria a Test Automatizado',
    status: 'OBLIGATORIA',
    context:
      'Apagar crisis sin cerrar la brecha sistémica que las causó condena al equipo de Live Ops a repetir los mismos fallos.',
    decision:
      'Cada incidente Sev-0 y Sev-1 relevante genera un Post-Mortem sin búsqueda de culpables en ≤ 48h con al menos un test automatizado de regresión y una barrera CI o alerta añadida al backlog prioritario.',
    qaAndLiveImpact:
      'Mejora exponencial de la resiliencia operativa a lo largo de los 5 años de servicio.',
    crossBibleAlignment: 'PE-MI-1.0 · PE-PR-1.0 (PR-18)',
    relatedChapters: [2, 9, 14, 40, 46, 47],
  },
];

export const QA_NAMING_CONVENTIONS: readonly QaNamingConvention[] = [
  {
    prefix: 'BUG_',
    domain: 'Incidencias Trazables en Tracker',
    pattern: 'BUG_<AREA>_<PLAT>_<NNNN>',
    example: 'BUG_SAVE_IOS_0142 / BUG_NET_ALL_0319',
    owner: 'QA Operations Lead',
  },
  {
    prefix: 'TC_',
    domain: 'Casos de Prueba Manuales y Certificación',
    pattern: 'TC_<MODULO>_<TIPO>_<NNN>',
    example: 'TC_QUEST_SB_014 / TC_ECON_P2P_008',
    owner: 'QA Feature & Compliance Leads',
  },
  {
    prefix: 'AUTO_',
    domain: 'Suites y Tests Automatizados en CI',
    pattern: 'AUTO_<NIVEL>_<SISTEMA>_<NNN>',
    example: 'AUTO_INT_SAVEMANAGER_003 / AUTO_CI_ANTIP2W_001',
    owner: 'Quality Engineering Director',
  },
  {
    prefix: 'INC_',
    domain: 'Incidentes en Producción y Post-Mortems',
    pattern: 'INC_<YYYYMMDD>_<SEV>_<NNN>',
    example: 'INC_20261215_SEV0_002',
    owner: 'Incident Commander & DevOps',
  },
  {
    prefix: 'SOP_',
    domain: 'Procedimientos Operativos Estándar',
    pattern: 'SOP_<NN>_<ACCION>',
    example: 'SOP_01_ROLLBACK / SOP_03_KILLSWITCH',
    owner: 'Live Operations & Release Manager',
  },
  {
    prefix: 'MNT_',
    domain: 'Ventanas de Mantenimiento de Servidores',
    pattern: 'MNT_<YYYYMMDD>_<REGION>',
    example: 'MNT_20270112_EU_GLOBAL',
    owner: 'Online Services Director',
  },
  {
    prefix: 'ROLL_',
    domain: 'Planes de Despliegue Progresivo por Anillo',
    pattern: 'ROLL_<VER>_<RING>',
    example: 'ROLL_1.2.0_RING1_CANARY5',
    owner: 'Release Manager',
  },
  {
    prefix: 'CERT_',
    domain: 'Expedientes de Envío a Tiendas',
    pattern: 'CERT_<TIENDA>_<VER>',
    example: 'CERT_APPLE_1.0.0 / CERT_STEAM_1.1.0',
    owner: 'Compliance QA Lead',
  },
  {
    prefix: 'ADR-QA-',
    domain: 'Decisiones Vinculantes de Calidad y Live Ops',
    pattern: 'ADR-QA-<NNN>',
    example: 'ADR-QA-001 a ADR-QA-008',
    owner: 'Executive QA Director & Live Ops Director',
  },
];

export const QA_STANDARD_OPERATING_PROCEDURES: readonly QaStandardOperatingProcedure[] = [
  {
    id: 'sop_01',
    code: 'SOP-01',
    title: 'Rollback de Emergencia y Aborto de Anillo Canary',
    trigger: 'Superación de umbral automático en Ring 0–2 o declaración de incidente Sev-0 post-despliegue.',
    owners: 'Release Manager · DevOps Director · Incident Commander',
    executionSteps: [
      'Pausar inmediatamente la promoción de Phased Rollout en Apple App Store y Google Play y detener enrutamiento Canary.',
      'Apagar los Feature Flags recién activados desde consola segura y validar recuperación en 60 segundos.',
      'Si el fallo reside en binario de servidor, ejecutar conmutación Blue/Green al artefacto N-1 verificado (< 5 min).',
      'Ejecutar batería Smoke de verificación en producción y comunicar estado verificado a Comunidad.',
    ],
    verificationChecklist: [
      'Crash-Free vuelve ≥ umbral de referencia en todas las plataformas.',
      'Ledger económico y tasa de error de SaveManager confirman 0 anomalías durante 30 minutos.',
    ],
  },
  {
    id: 'sop_02',
    code: 'SOP-02',
    title: 'Mantenimiento de Servidores Sin Interrupción o Con Drenado Seguro',
    trigger: 'Ventana programada `MNT_` aprobada en Live Readiness Review.',
    owners: 'Online Services Director · DevOps · Community Lead',
    executionSteps: [
      'Publicar aviso con ≥ 48h de antelación en canales y banner en juego; activar avisos HUD y radio 144.8 MHz desde T-120 min.',
      'En T-30m, bloquear entrada a nuevas sesiones largas/incursiones y forzar guardado atómico periódico cada 60 segundos.',
      'Aplicar despliegue rolling / migración Expand-and-Contract en réplicas y validar Smoke Tests en Staging/Canary privado.',
      'Reabrir acceso progresivo por colas escalonadas evitando pico simultáneo de reconexión.',
    ],
    verificationChecklist: [
      '0 sesiones cerradas sin checkpoint atómico previo.',
      'Probes externos confirman login, guardado y chat SFU operativos 100% antes de aviso público de apertura.',
    ],
  },
  {
    id: 'sop_03',
    code: 'SOP-03',
    title: 'Activación de Kill Switch Ante Exploit Económico o Ruptura Anti-P2W',
    trigger: 'Alerta `PB-SEV0-ECON` o confirmación por QA/Seguridad de duplicación de CR/FL o ventaja estadística pagada.',
    owners: 'Live Operations Director · Backend Security Lead · Head of Player Experience',
    executionSteps: [
      'Accionar Kill Switch específico del módulo afectado (Mercado Global, P2P, ítem concreto o evento) en ≤ 15 minutos.',
      'Congelar de forma preventiva las cuentas con patrón anómalo confirmado preservando pruebas forenses en almacenamiento inmutable.',
      'Ejecutar auditoría de Ledger sobre las últimas horas afectadas y preparar script idempotente de saneamiento.',
      'Validar parche definitivo en Staging + PTR rápido y reabrir servicio bajo monitorización reforzada.',
    ],
    verificationChecklist: [
      '0 transacciones explotables adicionales tras el segundo de activación.',
      'Integridad de saldos de jugadores legítimos verificada al 100%.',
    ],
  },
  {
    id: 'sop_04',
    code: 'SOP-04',
    title: 'Envío y Certificación Multiplataforma (Steam, Apple, Google Play)',
    trigger: 'Cierre de Release Candidate (`GATE-06`) y firma de Go/No-Go por Release Manager.',
    owners: 'Release Manager · Compliance QA Lead',
    executionSteps: [
      'Verificar que el artefacto `REL_` procede de CI hermético con símbolos archivados y 0 etiquetas `[TEMP_VO]` o cheats.',
      'Completar pre-certificación interna de los 3 ecosistemas (compras sandbox, Restore Purchases, permisos OS, textos legales y clasificación).',
      'Subir paquetes firmados con notas claras para revisores externos y cuentas sandbox verificadas activas.',
      'Configurar liberación escalonada ("Phased Release") manteniendo ventana de protocolo N/N-1 en servidor.',
    ],
    verificationChecklist: [
      'Aprobación recibida en Steam, App Store y Google Play con sincronía de ventana global confirmada.',
    ],
  },
  {
    id: 'sop_05',
    code: 'SOP-05',
    title: 'Validación Soak, Térmica y de Streaming Pre-Hito',
    trigger: 'Cierre de Alpha, Beta, RC y cada expansión anual.',
    owners: 'Performance & Soak QA Lead · Mobile Lab Lead',
    executionSteps: [
      'Desplegar build nocturna en los dispositivos físicos de referencia PC, Tablet y Móvil gama media.',
      'Ejecutar bots de recorrido continuo entre los 64 chunks de 400×400m + tormenta Beaufort durante 48h (PC/Server) y 12h (Móvil/Tablet).',
      'Ejecutar prueba térmica dedicada de 45 minutos en smartphone verificando estabilidad de 30 FPS y techo de RAM ≤ 1.45 GB.',
      'Emitir informe gráfico de memoria, frame-time p99, handles y temperatura para firma del Gate.',
    ],
    verificationChecklist: [
      'Pendiente de crecimiento de memoria ≈ 0 MB/h tras estabilización inicial.',
      '0 cierres OOM/Jetsam/LMK y 0 agujeros de colisión o caída de mundo.',
    ],
  },
  {
    id: 'sop_06',
    code: 'SOP-06',
    title: 'Restauración Auditada de Cuenta y Compensación Ética al Jugador',
    trigger: 'Confirmación técnica de pérdida de progresión, recompensa de Pase/Evento o compra fallida por error del servicio.',
    owners: 'Customer Support Lead · Head of Player Experience · Backend Lead',
    executionSteps: [
      'Verificar cronología exacta del jugador en el registro transaccional inmutable (nunca conceder por simple captura editable).',
      'Determinar elegibilidad individual o masiva si afectó a una cohorte durante un incidente `INC_`.',
      'Ejecutar restauración idempotente vinculada obligatoriamente al ID de ticket o incidente en herramientas con auditoría dual.',
      'Enviar notificación clara dentro del juego explicando la restitución sin recompensar ventaja competitiva indebida.',
    ],
    verificationChecklist: [
      '100% de restituciones trazadas a ID de ticket/incidente con doble firma cuando superen umbral establecido.',
    ],
  },
];

export const QA_GLOSSARY: readonly QaGlossaryTerm[] = [
  {
    id: 'qagl_shiftleft',
    term: 'Shift-Left Testing',
    area: 'QA y Testing',
    definition:
      'Práctica de involucrar a QA y QE desde el diseño y especificación temprana para prevenir defectos antes de escribir código masivo o modelar arte final.',
    relatedChapters: [1, 2, 7],
  },
  {
    id: 'qagl_soak',
    term: 'Soak Test (Estabilidad Prolongada)',
    area: 'QA y Testing',
    definition:
      'Ejecución automatizada continua de 12 a 72 horas para descubrir fugas lentas de RAM/VRAM, handles de archivo/audio abiertos y degradación térmica.',
    relatedChapters: [18, 25, 50],
  },
  {
    id: 'qagl_seqbreak',
    term: 'Sequence Breaking',
    area: 'QA y Testing',
    definition:
      'Prueba intencional de completar objetivos de misión fuera de orden o combinando sistemas emergentes para detectar bloqueos duros (softlocks) en las 50 misiones.',
    relatedChapters: [12, 22],
  },
  {
    id: 'qagl_flaky',
    term: 'Flaky Test',
    area: 'QA y Testing',
    definition:
      'Prueba automatizada que alterna éxitos y fallos sin cambios en el código; se prohíbe ignorarlas y deben repararse o aislarse en < 24 horas.',
    relatedChapters: [29, 30],
  },
  {
    id: 'qagl_buildonce',
    term: 'Build Once, Promote Many',
    area: 'Builds y Releases',
    definition:
      'Principio que prohíbe recompilar tras el Sign-Off de QA; el mismo binario firmado con símbolos archivados avanza hasta tiendas públicas.',
    relatedChapters: [31, 32],
  },
  {
    id: 'qagl_canary',
    term: 'Despliegue por Anillos (Canary Rings)',
    area: 'Builds y Releases',
    definition:
      'Liberación escalonada Ring 0 (Estudio) → Ring 1 (PTR / 5%) → Ring 2 (25%) → Ring 3 (100%) con pausas automáticas si se degradan los KPIs.',
    relatedChapters: [33, 34],
  },
  {
    id: 'qagl_expandcontract',
    term: 'Patrón Expand-and-Contract',
    area: 'Builds y Releases',
    definition:
      'Técnica de migración de bases de datos en dos fases compatibles hacia atrás que permite ejecutar rollback de servidores sin romper datos nuevos.',
    relatedChapters: [34, 41],
  },
  {
    id: 'qagl_firstpass',
    term: 'First-Pass Certification',
    area: 'Builds y Releases',
    definition:
      'Aprobación al primer intento en Apple App Store, Google Play y Steam sin rechazos técnicos, monetarios o de privacidad.',
    relatedChapters: [28, 32, 50],
  },
  {
    id: 'qagl_mttd_mttr',
    term: 'MTTD & MTTR',
    area: 'Live Ops y Telemetría',
    definition:
      'Tiempo Medio hasta Detectar un fallo en producción (objetivo ≤ 5 min) y Tiempo Medio hasta Recuperar servicio operativo (objetivo ≤ 45 min).',
    relatedChapters: [3, 35, 37, 40],
  },
  {
    id: 'qagl_ledger',
    term: 'Ledger Conservation Check',
    area: 'Live Ops y Telemetría',
    definition:
      'Auditoría automática en tiempo real que verifica el balance contable entre CR/FL generados, gastados y tasas del 5% para detectar duplicaciones.',
    relatedChapters: [27, 35, 50],
  },
  {
    id: 'qagl_bake',
    term: 'Bake Window',
    area: 'Live Ops y Telemetría',
    definition:
      'Periodo mínimo de observación estable (24h–14 días) que un anillo Canary debe superar sin anomalías antes de ampliar tráfico al siguiente anillo.',
    relatedChapters: [33, 38],
  },
  {
    id: 'qagl_crashfree',
    term: 'Crash-Free Sessions Rate',
    area: 'Live Ops y Telemetría',
    definition:
      'Porcentaje de sesiones reales iniciadas que terminan limpiamente sin cierre abrupto ni OOM/Jetsam (≥ 99.7% PC, ≥ 99.5% Móvil/Tablet).',
    relatedChapters: [1, 25, 37],
  },
  {
    id: 'qagl_killswitch',
    term: 'Kill Switch Operativo',
    area: 'Incidentes y Resiliencia',
    definition:
      'Interruptor remoto controlado por Live Ops y Backend que desactiva en segundos tienda, comercio P2P, un evento o canal sin bajar el mundo abierto.',
    relatedChapters: [33, 34, 40, 50],
  },
  {
    id: 'qagl_rpo_rto',
    term: 'RPO & RTO (DRP)',
    area: 'Incidentes y Resiliencia',
    definition:
      'Máxima ventana de datos asumible ante desastre catastrófico (RPO ≤ 5 min) y tiempo máximo para levantar infraestructura operativa completa (RTO ≤ 120 min).',
    relatedChapters: [44, 45],
  },
];

export const QA_CHAPTERS_PART_4: readonly QaLiveOpsChapter[] = [
  {
    id: 'qa_48',
    number: 48,
    code: 'QA-48',
    partId: 'qa_part_6_adrs_glossary_sops',
    title: 'Registro de decisiones (ADR), matriz de trazabilidad y relación con todas las Biblias',
    ownerRole: 'Executive QA Director & Comité de Revisión de Biblias',
    objectives: [
      'Formalizar las 8 decisiones vinculantes de QA y Live Operations (`ADR-QA-001` a `ADR-QA-008`) y asegurar trazabilidad total frente a MASTER INDEX 1.0 (Precedencia #7).',
      'Garantizar que ninguna regla de verificación o operación en vivo contradiga las Biblias 1–6 ni duplique sus competencias.',
    ],
    responsibilities: [
      'Executive QA Director y Live Operations Director mantienen actualizado el registro ADR-QA ante cada cambio mayor de plataforma o infraestructura.',
      'Comité de Revisión de Biblias ratifica cualquier excepción de Gate o cambio de umbral de calidad.',
    ],
    processes: [
      'Mapeo bidireccional continuo: cada capítulo de GDB/TB/AB/NB/AU/SIM/PR que introduce un requisito verificable queda enlazado a suites `TC_` / `AUTO_` y criterios de `PE-QA-1.0`.',
      'Evaluación obligatoria de impacto en QA antes de aprobar cualquier nueva entrada en las Biblias superiores.',
    ],
    mandatoryStandards: [
      'Respeto estricto al Orden de Precedencia 1→8: QA ejerce veto técnico de certificación si no se cumplen umbrales de calidad aprobados en las Biblias 1–6, sin reescribir su contenido creativo ni técnico.',
      'Ningún ADR-QA puede relajarse unilateralmente durante la recta final de un hito.',
    ],
    metrics: [
      '100% de requisitos críticos de las 7 Biblias hermanas trazados a pruebas verificables.',
      '0 contradicciones normativas abiertas en auditoría del Comité.',
    ],
    risks: 'Desajuste entre nuevos sistemas de diseño/técnica y falta de cobertura de certificación o observabilidad en Live Ops.',
    mitigationStrategies: 'Presencia obligatoria de Executive QA Director y Live Ops Director en todo dictamen del Comité de Revisión de Biblias.',
    approvalCriteria: [
      'Registro ADR-QA completo y matriz cruzada con todas las Biblias firmada en Comité.',
    ],
    practicalExamples: [
      'Cuando Sonic Identity Manual 1.0 define la prueba de escucha ciega de 5 minutos y Audio Bible fija 8 canales máximos en móvil, PE-QA-1.0 traduce ambos en criterios objetivos de QA-20 y QA-25 sin redefinir timbres ni mezcla.',
    ],
    bibleIntegrations: [
      'MASTER INDEX 1.0 (PE-MI-1.0, Precedencia #7) · GDB · TB · AB · NB · AU · SIM · PR · Live Ops v1.2.5.',
    ],
    crossReferences: ['QA-01', 'QA-47', 'QA-49', 'QA-50'],
    diagramAscii: `
                   MASTER INDEX 1.0 (PE-MI-1.0)
                                │
    ┌──────────┬──────────┬─────┴────┬──────────┬──────────┐
    ▼          ▼          ▼          ▼          ▼          ▼
  [1]GDB    [2]TB      [3]AB      [4]NB     [5]AU/SIM   [6]PR
    └──────────┴──────────┴─────┬────┴──────────┴──────────┘
                                ▼
           [7] QA & LIVE OPERATIONS BIBLE 1.0 (PE-QA-1.0)
     (Verifica · Bloquea Sev-0 · Certifica · Opera 24/7 · Recupera)
`.trim(),
  },
  {
    id: 'qa_49',
    number: 49,
    code: 'QA-49',
    partId: 'qa_part_6_adrs_glossary_sops',
    title: 'Glosario oficial de QA y Live Operations',
    ownerRole: 'QA Operations Lead & Documentation Lead',
    objectives: [
      'Unificar el vocabulario técnico de aseguramiento de calidad, automatización, releases, telemetría y gestión de crisis entre los 11 departamentos gobernados.',
      'Evitar ambigüedades operativas entre estudios internos, soporte al jugador, DevOps y certificadores externos.',
    ],
    responsibilities: [
      'QA Operations Lead actualiza el glosario ante la adopción de nuevas prácticas de ingeniería de fiabilidad o cambios de políticas de plataformas.',
      'Todos los Leads exigen el uso exacto de estos términos en incidentes `INC_`, casos `TC_`, planes `ROLL_` y actas Go/No-Go.',
    ],
    processes: [
      'Integración obligatoria del glosario en el programa de onboarding de nuevos analistas QA, QE, DevOps y agentes de Player Experience.',
    ],
    mandatoryStandards: [
      'Prohibido usar términos ambiguos en crisis ("parece arreglado", "parche rápido"); usar estados y métricas exactas del glosario (MTTD, MTTR, Ring 1, Kill Switch, Rollback Blue/Green).',
    ],
    metrics: [
      '14 términos maestros cubriendo las 4 áreas críticas con trazabilidad directa a capítulos QA.',
    ],
    risks: 'Malentendidos fatales durante incidentes críticos entre DevOps, Producción y Soporte al confundir términos como RPO vs RTO o Rollback vs Feature Flag Off.',
    mitigationStrategies: 'Simulacros trimestrales evaluando el uso preciso del glosario y SOPs oficiales.',
    approvalCriteria: [
      'Glosario completo integrado en visor oficial y repositorio Markdown del proyecto.',
    ],
    practicalExamples: [
      'Durante un simulacro de caída regional, el Comandante distingue al instante entre RPO (pérdida máx. ≤ 5 min de transacciones) y RTO (tiempo máx. ≤ 120 min para levantar clúster).',
    ],
    bibleIntegrations: [
      'MASTER INDEX 1.0 · Technical Bible 1.0 · Production Bible 1.0 (PR-50).',
    ],
    crossReferences: ['QA-08', 'QA-40', 'QA-48', 'QA-50'],
  },
  {
    id: 'qa_50',
    number: 50,
    code: 'QA-50',
    partId: 'qa_part_6_adrs_glossary_sops',
    title: 'Apéndices, procedimientos operativos estándar (SOP), listas de verificación y referencias cruzadas',
    ownerRole: 'Release Manager, Live Operations Director & Executive QA Director',
    objectives: [
      'Proveer playbooks paso a paso (`SOP-01` a `SOP-06`), convenciones de nomenclatura (`BUG_`, `TC_`, `AUTO_`, `INC_`, `SOP_`, `MNT_`, `ROLL_`, `CERT_`, `ADR-QA-`) y listas ejecutables para operar con precisión quirúrgica desde el primer día.',
      'Cerrar el círculo de trazabilidad entre desarrollo, certificación y operación viva multi-anual de PROJECT ESTRECHO.',
    ],
    responsibilities: [
      'Release Manager y DevOps verifican los checklists de Go/No-Go, mantenimiento y rollback.',
      'Live Ops y Customer Support ejecutan SOP-03 (Kill Switch económico) y SOP-06 (Restauración de cuenta auditada) bajo supervisión periódica.',
    ],
    processes: [
      'Actualización inmediata de todo SOP tras cualquier incidente `INC_` donde un paso resulte lento o poco claro durante su ejecución real.',
      'Validación semestral en frío de todos los SOPs en entorno Staging.',
    ],
    mandatoryStandards: [
      'Todo procedimiento operativo de producción se ejecuta siguiendo el SOP numerado correspondiente con lista de verificación marcada punto por punto.',
      'Toda excepción sobre un SOP en emergencia exige registro posterior en el acta del incidente.',
    ],
    metrics: [
      '6 SOPs troncales verificados en Staging + 9 prefijos normalizados vigentes en tracker y CI.',
    ],
    risks: 'Documentación extensa que nadie consulta durante una emergencia real por carecer de pasos concretos y accionables.',
    mitigationStrategies: 'SOPs concisos, ordenados cronológicamente y enlazados directamente desde cada alerta automática de monitorización.',
    approvalCriteria: [
      'Cobertura validada de todos los escenarios críticos de lanzamiento, tiendas, crisis económica, mantenimiento y soporte.',
    ],
    practicalExamples: [
      'Al saltar la alarma `PB-SEV0-ECON` a las 03:00 UTC, el ingeniero de guardia abre directamente el enlace a `SOP-03` adjunto en la propia alerta y ejecuta los 4 pasos en menos de 12 minutos.',
    ],
    bibleIntegrations: [
      'Cierre oficial de PE-QA-1.0 compatible al 100% con PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-PR-1.0 y Live Ops v1.2.5.',
    ],
    crossReferences: ['QA-28', 'QA-34', 'QA-40', 'QA-41', 'QA-43', 'QA-48', 'QA-49'],
  },
];
