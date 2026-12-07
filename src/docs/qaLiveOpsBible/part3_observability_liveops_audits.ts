import { IncidentPlaybookEntry, QaLiveOpsChapter } from './types';

export const INCIDENT_RESPONSE_PLAYBOOKS: readonly IncidentPlaybookEntry[] = [
  {
    id: 'pb_01',
    code: 'PB-SEV0-ECON',
    severity: 'SEV-0',
    scenario: 'Exploit económico, duplicación de CR/FL o ventaja P2W inadvertida en tienda',
    detectionTrigger: 'Alerta de Ledger Conservation Check (> 0.1% desvío emisión/destrucción) o reporte validado',
    mttdTarget: '≤ 5 minutos',
    mttrTarget: '≤ 15 minutos contención · ≤ 4 h resolución definitiva',
    immediateContainment: 'Activar Kill Switch en Mercado Global / P2P / artículo afectado; congelar cuentas involucradas para auditoría forense.',
    externalCommsProtocol: 'Aviso transparente en Status Page + 144.8 MHz/UI banner sin revelar detalles explotables; compensación limpia tras cierre.',
  },
  {
    id: 'pb_02',
    code: 'PB-SEV0-AUTH',
    severity: 'SEV-0',
    scenario: 'Caída global de autenticación, Cross-Save o pérdida de acceso a servidores',
    detectionTrigger: 'Error rate Login/Save > 2% durante 3 min o caída sintética de probes multi-región',
    mttdTarget: '≤ 2 minutos',
    mttrTarget: '≤ 30 minutos',
    immediateContainment: 'Activar modo de degradación segura (cola ordenada + modo local protegido si aplica) y conmutar tráfico a región/réplica sana.',
    externalCommsProtocol: 'Actualización cada 15 minutos en canal oficial y banner dentro del cliente hasta confirmar restauración estable.',
  },
  {
    id: 'pb_03',
    code: 'PB-SEV1-CRASH',
    severity: 'SEV-1',
    scenario: 'Pico de crashes tras parche o evento mundial en dispositivo móvil/PC específico',
    detectionTrigger: 'Crash-Free Rate desciende por debajo de 99.2% en cualquier plataforma o cohorte Canary',
    mttdTarget: '≤ 10 minutos',
    mttrTarget: '≤ 45 minutos pausa/rollback · ≤ 6 h hotfix',
    immediateContainment: 'Pausar despliegue progresivo en tiendas (App Store/Google Play), revertir Feature Flag causante o activar perfil seguro remoto.',
    externalCommsProtocol: 'Comunicación segmentada con workaround temporal si existe y ventana estimada de hotfix verificada con Release Manager.',
  },
  {
    id: 'pb_04',
    code: 'PB-SEV1-VOICE',
    severity: 'SEV-1',
    scenario: 'Fallo de privacidad, fuga de canal silenciado o caída masiva de nodos SFU de voz',
    detectionTrigger: 'Error de ACL reportado en SFU o pérdida > 5% de sesiones VoIP activas',
    mttdTarget: '≤ 3 minutos',
    mttrTarget: '≤ 20 minutos',
    immediateContainment: 'Aislar/drenar nodo SFU afectado o desactivar temporalmente chat de proximidad manteniendo texto rápido y 144.8 MHz.',
    externalCommsProtocol: 'Notificación clara en HUD de voz temporalmente en mantenimiento para proteger privacidad y seguridad de los jugadores.',
  },
  {
    id: 'pb_05',
    code: 'PB-SEV2-EVENT',
    severity: 'SEV-2',
    scenario: 'Desfase climático, bloqueo de paso de Pase del Estrecho o fallo de evento mundial',
    detectionTrigger: 'Desviación en telemetría de progresión de evento o acumulación súbita de tickets > 3× base',
    mttdTarget: '≤ 15 minutos',
    mttrTarget: '≤ 2 horas',
    immediateContainment: 'Ajustar Remote Config de evento, desbloquear hito afectado por script idempotente en servidor y ampliar ventana del evento.',
    externalCommsProtocol: 'Nota pública de Community Management confirmando extensión automática de tiempo para que ningún jugador pierda recompensas.',
  },
];

export const QA_CHAPTERS_PART_3: readonly QaLiveOpsChapter[] = [
  {
    id: 'qa_35',
    number: 35,
    code: 'QA-35',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Monitorización en tiempo real',
    ownerRole: 'DevOps Director & Online Services Director',
    objectives: [
      'Disponer de visibilidad instantánea en tiempo real de salud de infraestructura, latencias de red, tasas de error cliente/servidor, economía viva y audio SFU.',
      'Detectar anomalías antes de que el jugador tenga que abrir un ticket de soporte.',
    ],
    responsibilities: [
      'DevOps opera la pila unificada de métricas, logs estructurados, trazas distribuidas e ingestión de crashes simbolizados.',
      'Guardias 24/7 responden a alertas automáticas clasificadas en Avisos (Warning) y Páginas Críticas (Page Sev-0/Sev-1).',
    ],
    processes: [
      'Cuadros de mando en vivo por capa: Infraestructura Cloud → Microservicios/DB → Voz SFU → Salud de Cliente (PC/Tablet/Móvil) → Economía CR/FL y Mercado Global.',
      'Sondas sintéticas externas ("Heartbeat Probes") simulando login, guardado y consulta de tienda cada 60 segundos desde múltiples regiones.',
    ],
    mandatoryStandards: [
      'Alertas diseñadas exclusivamente sobre síntomas accionables con Runbook enlazado ("Zero Alert Fatigue").',
      'Retención de trazas calientes y logs forenses económicos conforme a políticas de seguridad y auditoría.',
    ],
    metrics: [
      'Latencia de ingestión de métricas y alertas ≤ 30 segundos.',
      'MTTD < 5 minutos en incidentes Sev-0/Sev-1.',
    ],
    risks: 'Ceguera ante fallos silenciosos en plataformas móviles concretas o saturación por alertas ruidosas que el equipo termina ignorando.',
    mitigationStrategies: 'Revisión quincenal de ruido de alertas eliminando falsos positivos y segmentación estricta por plataforma/versión.',
    approvalCriteria: [
      'Todos los 20 sistemas conectados en producción y servicios online cubiertos por paneles de salud antes de PTR.',
    ],
    practicalExamples: [
      'Un panel detecta en 90 segundos que los usuarios Android 14 de España sufren aumento de latencia de guardado tras despliegue CDN, permitiendo desviar tráfico antes de impacto masivo.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Observabilidad/EventBus) · Production Bible 1.0 (PR-28).',
    ],
    crossReferences: ['QA-33', 'QA-36', 'QA-37', 'QA-40', 'QA-41'],
  },
  {
    id: 'qa_36',
    number: 36,
    code: 'QA-36',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Telemetría y analítica',
    ownerRole: 'Head of Player Experience & Data Engineering Lead',
    objectives: [
      'Recolectar telemetría anónima y ética de estabilidad, balanceo de juego, progresión de misiones, economía y uso de plataformas para guiar decisiones objetivas.',
      'Cumplir rigurosamente GDPR/privacidad sin recoger datos innecesarios ni sobrecargar red/batería móvil.',
    ],
    responsibilities: [
      'Data Engineering define esquemas versionados de eventos de telemetría con validación en origen y deduplicación.',
      'QA & Live Ops validan que cada nueva temporada o evento emite sus eventos analíticos correctos antes de salir de Staging.',
    ],
    processes: [
      'Envío por lotes comprimidos en segundo plano con respaldo local mínimo y descarte elegante si el usuario opta por privacidad estricta en analítica no esencial.',
      'Auditoría de privacidad ("Privacy by Design") asegurando ausencia total de PII crudo en tablas analíticas.',
    ],
    mandatoryStandards: [
      'La telemetría jamás puede bloquear el hilo principal ni consumir > 1% del presupuesto de CPU o ancho de banda en móvil.',
      'Esquema obligatorio en cada evento: `eventId`, `schemaVer`, `sessionId`, `platform`, `buildId`, `region`, `timestampUTC`.',
    ],
    metrics: [
      'Pérdida de eventos válidos en transporte < 0.5%; cumplimiento privacidad = 100%.',
    ],
    risks: 'Capturar eventos rotos tras un parche que distorsionan datos de abandono en misiones o economía durante semanas.',
    mitigationStrategies: 'Contrato tipado de telemetría verificado en CI + validación manual de dashboard en Ring 0.',
    approvalCriteria: [
      'Esquema analítico validado por Privacidad/Legal y verificado en Ring 0 antes de Ring 1.',
    ],
    practicalExamples: [
      'Al observar que el 18% de jugadores en Tablet abandona en M-12 por dificultad de navegación nocturna sin linterna clara, Diseño y QA ajustan balizas y lo validan en el siguiente parche.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (Equilibrio/KPIs) · Technical Bible 1.0 (Presupuesto Red/CPU).',
    ],
    crossReferences: ['QA-15', 'QA-28', 'QA-35', 'QA-37', 'QA-39'],
  },
  {
    id: 'qa_37',
    number: 37,
    code: 'QA-37',
    partId: 'qa_part_4_observability_live_ops',
    title: 'KPIs y métricas de calidad',
    ownerRole: 'Executive QA Director & Live Operations Director',
    objectives: [
      'Establecer el cuadro de mando oficial de indicadores reales de calidad técnica y salud de servicio en vivo evitando métricas vanidosas.',
      'Alinear ingeniería, producción, soporte y Live Ops bajo las mismas definiciones matemáticas de éxito.',
    ],
    responsibilities: [
      'Executive QA Director consolida el informe semanal de Calidad Técnica y Experiencia.',
      'Live Operations Director consolida la salud económica, participación en eventos y estabilidad post-parche.',
    ],
    processes: [
      'Medición continua de: Crash-Free Sessions/Users (PC ≥ 99.7%, Tablet/Móvil ≥ 99.5%), ANR Rate Android (< 0.25%), Frame Drops p95, Save Error Rate (0%), Latencia p95, MTTD, MTTR, Tasa de Reapertura de Bugs (< 5%), Escaped Defect Rate (< 2%) y CSAT de Soporte.',
      'Revisión quincenal entre Dirección de Estudio, QA, Ingeniería y Live Ops activando acciones correctivas si cualquier KPI cae en zona ámbar 2 semanas seguidas.',
    ],
    mandatoryStandards: [
      'Cada KPI publicado muestra su fuente real de datos, ventana temporal y desglose por plataforma.',
      'Prohibido maquillar medias agregando datos de escritorio sobre móviles para ocultar degradaciones.',
    ],
    metrics: [
      'Disponibilidad ≥ 99.90% · Crash-Free PC ≥ 99.7% · Crash-Free Móvil ≥ 99.5% · ANR < 0.25% · Inflación neta de CR dentro de banda objetivo.',
    ],
    risks: 'Optimizar a ciegas un número aislado perjudicando la experiencia real (ej. cerrar tickets rápido bajando calidad o limitar sesiones para subir Crash-Free).',
    mitigationStrategies: 'KPIs pareados ("Counter-Metrics"): velocidad siempre medida junto a CSAT, reaperturas y retención saludable D7/D30.',
    approvalCriteria: [
      'Cuadro de mando vivo conectado a telemetría real antes de GATE-05 PTR.',
    ],
    practicalExamples: [
      'Si el KPI de FPS móvil baja de 30 a 26 en Puerto Bahía tras Temporada 3, QA activa bandera roja congelando nuevos cosméticos pesados hasta optimizar.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (GDB-43 KPIs) · Technical Bible 1.0 (TB-30) · Production Bible 1.0.',
    ],
    crossReferences: ['QA-03', 'QA-35', 'QA-36', 'QA-47'],
  },
  {
    id: 'qa_38',
    number: 38,
    code: 'QA-38',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Gestión de eventos en vivo',
    ownerRole: 'Live Operations Director & Events QA Lead',
    objectives: [
      'Ejecutar impecablemente los 8 Eventos Mundiales anuales (Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween, Navidad, Año Nuevo y Aniversario) con transiciones limpias de entrada, pico y cierre.',
      'Asegurar que ningún evento rompa servidores, economía CR/FL ni la atmósfera canónica del Estrecho.',
    ],
    responsibilities: [
      'Live Ops Producer configura calendarios UTC, recompensas gratuitas/cosméticas y reglas de activación en Staging.',
      'Events QA prueba el ciclo completo acelerado (Pre-evento → Activo → Fin → Liquidación de recompensas) con reloj simulado antes de cada lanzamiento.',
    ],
    processes: [
      'Ensayo "Time-Travel Test" en Staging simulando T-10 min, T+0 activación, T+mitad con cambio de clima y T+fin comprobando entrega idempotente de recompensas y limpieza de props temporales.',
      'Regla Dark Launch: todos los assets de evento viajan inactivos en la actualización previa para evitar descargas masivas el minuto de apertura.',
    ],
    mandatoryStandards: [
      'Todo evento mundial posee un Kill Switch individual y degradación segura sin afectar misiones principales ni guardado.',
      'Prohibido requerir pagos para acceder a recompensas funcionales de cualquier evento mundial.',
    ],
    metrics: [
      'Activación puntual 100% · Cero exploits de repetición de recompensa · Crash-Free durante evento ≥ 99.5%.',
    ],
    risks: 'Fallo de transición UTC dejando recompensas sin entregar o manteniendo obstáculos temporales bloqueando puertos tras finalizar el evento.',
    mitigationStrategies: 'Checklist obligatorio pre-evento 72h antes + guardia reforzada en ventana de apertura T-30m a T+4h.',
    approvalCriteria: [
      'Sign-off de ensayo Time-Travel completo en Staging para PC, Tablet y Móvil.',
    ],
    practicalExamples: [
      'Antes de Operación Gibraltar, QA simula en Staging el encendido de convoyes, cambios en 144.8 MHz y cierre limpio devolviendo las rutas normales sin misiones colgadas en el diario.',
    ],
    bibleIntegrations: [
      'Live Operations v1.2.5 (8 Eventos) · Narrative Bible 1.0 · Sonic Identity Manual 1.0 (Eventos).',
    ],
    crossReferences: ['QA-05', 'QA-33', 'QA-39', 'QA-40', 'QA-42'],
  },
  {
    id: 'qa_39',
    number: 39,
    code: 'QA-39',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Gestión de temporadas',
    ownerRole: 'Live Operations Director & Economy QA Lead',
    objectives: [
      'Operar sin fricciones la cadencia de temporadas de 12 semanas y el Pase del Estrecho de 100 niveles (rama gratuita con CR/FL + rama cosmética premium + misiones semanales).',
      'Garantizar transiciones limpias entre Temporada N y Temporada N+1 protegiendo experiencia, niveles obtenidos y recompensas pendientes de reclamar.',
    ],
    responsibilities: [
      'Economy QA verifica curvas de XP semanal, topes diarios anti-fatiga, reclamación automática al cierre de temporada y paridad estática absoluta de todo cosmético.',
      'Store & Pass Operations auditan la rotación de las 10 categorías oficiales de tienda evitando precios rotos o duplicados.',
    ],
    processes: [
      'Congelación y auditoría de tabla de 100 niveles 3 semanas antes del cierre de temporada anterior.',
      'Ventana de liquidación automática ("Grace Claim") al expirar temporada enviando por correo interno las recompensas ya ganadas pero no pulsadas.',
    ],
    mandatoryStandards: [
      'Prohibido que cualquier nivel del Pase del Estrecho otorgue armas con mejor daño, armaduras superiores o vehículos más rápidos.',
      'Las misiones semanales jamás deben depender de contenido inaccesible o roto en una plataforma concreta.',
    ],
    metrics: [
      'Tasa de errores en entrega de recompensas del Pase = 0% · Validación anti-P2W = 100%.',
    ],
    risks: 'Reinicio de temporada que borra XP pendiente por latencia de cierre o introduce misiones semanales imposibles de completar.',
    mitigationStrategies: 'Pruebas automatizadas de los 100 niveles + verificación de completabilidad de todas las misiones semanales en PTR.',
    approvalCriteria: [
      'Auditoría completa de 100 niveles, tienda de temporada y transición limpia aprobada por Economy QA y Live Ops Director.',
    ],
    practicalExamples: [
      'Si un jugador alcanza el nivel 78 el último minuto antes del cambio de temporada, el job de cierre liquida su recompensa pendiente de manera idempotente al iniciar la nueva sesión.',
    ],
    bibleIntegrations: [
      'Live Operations v1.2.5 (Pase 100 niveles, Tienda 10 categorías) · Game Design Bible 1.0.',
    ],
    crossReferences: ['QA-27', 'QA-29', 'QA-38', 'QA-42', 'QA-43'],
  },
  {
    id: 'qa_40',
    number: 40,
    code: 'QA-40',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Gestión de incidencias críticas',
    ownerRole: 'On-Call Incident Commander & DevOps Director',
    objectives: [
      'Estandarizar la respuesta disciplinada bajo presión ante crisis Sev-0/Sev-1 priorizando primero restaurar la estabilidad y proteger datos/economía antes de depurar la causa raíz.',
      'Convertir cada incidente grave en aprendizaje permanente sin caza de culpables.',
    ],
    responsibilities: [
      'Comandante de Incidentes (IC) coordina sala de crisis ("War Room"), asigna tareas y toma decisiones de rollback o Kill Switch.',
      'Comunicaciones/Comunidad Lead emite partes regulares acordados cada 15–30 min sin prometer plazos no verificados.',
      'Scribe registra cronología exacta con marcas de tiempo UTC para el post-mortem.',
    ],
    processes: [
      'Protocolo en 5 fases: Detección & Declaración → Contención Inmediata (Kill Switch/Rollback) → Diagnóstico y Mitigación → Verificación de Salud → Post-Mortem Blameless en ≤ 48 horas.',
      'Ejecución directa de los playbooks `INCIDENT_RESPONSE_PLAYBOOKS` (PB-SEV0-ECON, PB-SEV0-AUTH, PB-SEV1-CRASH, PB-SEV1-VOICE, PB-SEV2-EVENT).',
    ],
    mandatoryStandards: [
      'Todo incidente Sev-0 exige documento post-mortem formal publicado internamente en ≤ 48h con al menos 2 acciones preventivas asignadas con fecha.',
      'Prohibido realizar cambios improvisados directamente sobre producción sin registro y verificación.',
    ],
    metrics: [
      'MTTD ≤ 5 min · MTTR ≤ 45 min · 100% cumplimiento de post-mortems en ≤ 48h.',
    ],
    risks: 'Pánico descoordinado con varios ingenieros aplicando parches simultáneos sobre producción agravando la caída o perdiendo evidencias forenses.',
    mitigationStrategies: 'Canal único de War Room, rol único de Comandante de Incidentes y acceso break-glass auditado.',
    approvalCriteria: [
      'Simulacros trimestrales de respuesta a incidentes ejecutados y cronometrados con éxito.',
    ],
    practicalExamples: [
      'Se detecta un exploit de trueque en Nueva Ceuta: en 4 min el IC acciona el Kill Switch P2P, preserva logs de BD, Comunidad publica aviso honesto y tras parche se devuelve el comercio sin pérdida de cuentas legítimas.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-18, PR-29) · QA Playbooks (PB-SEV0/1/2).',
    ],
    crossReferences: ['QA-06', 'QA-34', 'QA-35', 'QA-42', 'QA-44', 'QA-45'],
    diagramAscii: `
[Alerta / Reporte] ──(≤5m)──▶ [Declarar Sev + IC] ──▶ [Kill Switch / Rollback] ──▶ [Comms Públicas]
                                                                │                          │
                                                                ▼                          ▼
                                                     [Salud Restaurada] ──(≤48h)──▶ [Post-Mortem + Test Permanente]
`.trim(),
  },
  {
    id: 'qa_41',
    number: 41,
    code: 'QA-41',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Gestión de servidores y mantenimiento',
    ownerRole: 'Online Services Director & DevOps Director',
    objectives: [
      'Operar parches de sistema operativo, base de datos, certificados, rotaciones de flota y mantenimientos programados preferentemente sin tiempo de inactividad ("Zero-Downtime Maintenance").',
      'Cuando sea inevitable detener servicio, minimizar duración, horario de impacto y riesgos de pérdida de progreso.',
    ],
    responsibilities: [
      'DevOps programa actualizaciones continuas ("Rolling Upgrades") y drenado ordenado de partidas.',
      'Online Services anuncia mantenimientos con ≥ 48h de antelación en redes y ≥ 2h dentro del HUD y radio 144.8 MHz.',
    ],
    processes: [
      'Drenado amable ("Graceful Drain"): 30 min antes se bloquea entrada a nuevas instancias/incursiones largas, se fuerza guardado atómico de seguridad cada 60 s y se avisa en T-15m, T-5m y T-1m.',
      'Verificación de integridad ("Smoke Check Post-Mantenimiento") por QA antes de abrir compuertas al público general.',
    ],
    mandatoryStandards: [
      'Ventanas de mantenimiento fuera de horas pico de Europa/América salvo emergencia Sev-0.',
      'Prohibido apagar nodos con sesiones activas sin completar antes el protocolo de vaciado y guardado atómico.',
    ],
    metrics: [
      '≥ 90% de mantenimientos mensuales completados con cero downtime visible.',
      'Desviación de tiempo en ventanas programadas ≤ 10%.',
    ],
    risks: 'Cortar abruptamente nodos dejando inventarios sin confirmar o prolongar horas un mantenimiento por migraciones lentas no ensayadas.',
    mitigationStrategies: 'Ensayo cronometrado obligatorio de scripts de mantenimiento en Staging con volumen similar a producción.',
    approvalCriteria: [
      'Runbook SOP-02 verificado antes de cada ventana planificada.',
    ],
    practicalExamples: [
      'Mantenimiento trimestral de índices de Mercado Global ejecutado en rolling replica blue/green durante hora valle con aviso preventivo sin interrumpir exploración ni combate.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Red/Persistencia) · SOP-02.',
    ],
    crossReferences: ['QA-21', 'QA-32', 'QA-34', 'QA-35', 'QA-45', 'QA-50'],
  },
  {
    id: 'qa_42',
    number: 42,
    code: 'QA-42',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Comunicación con la comunidad',
    ownerRole: 'Community Management Lead & Head of Player Experience',
    objectives: [
      'Mantener una comunicación veraz, serena, transparente y útil con la comunidad durante lanzamientos, PTR, notas de parche y crisis operativas.',
      'Capturar tempranamente el pulso comunitario ("Known Issues & Player Sentiment") como señal de alerta temprana para QA.',
    ],
    responsibilities: [
      'Community Management redacta notas de parche claras basadas en changelog verificado, gestiona el portal público de Estado del Servicio y modera canales oficiales.',
      'QA & Release validan cada nota técnica de parche evitando prometer correcciones que no entraron en el build final.',
    ],
    processes: [
      'Mantenimiento del Tablero Público de "Problemas Conocidos" actualizado tras cada Triage relevante.',
      'Bucle bidireccional: moderadores recopilan reportes comunitarios con formato estructurado y los envían directamente a Triage QA.',
    ],
    mandatoryStandards: [
      'Prohibido ocultar fallos reales de servicio o usar excusas vagas; siempre informar hecho confirmado, impacto y siguiente hora de actualización.',
      'Notas de versión publicadas simultáneamente en los idiomas oficiales principales al abrirse Ring 3.',
    ],
    metrics: [
      'Tiempo de primer comunicado oficial ante incidencia Sev-0/Sev-1 ≤ 15 minutos.',
      'Precisión verificada de notas de parche = 100%.',
    ],
    risks: 'Silencio informativo durante una caída ("Information Vacuum") que multiplica frustración, rumores y tickets duplicados.',
    mitigationStrategies: 'Plantillas pre-aprobadas multilingües de comunicación rápida y presencia directa del Community Lead en el War Room.',
    approvalCriteria: [
      'Flujo coordinado entre War Room y canales públicos probado antes de Lanzamiento.',
    ],
    practicalExamples: [
      'Publicación transparente explicando por qué se desactivó temporalmente el Mercado Global 40 minutos tras detectar anomalía, detallando la devolución íntegra de tasas pendientes.',
    ],
    bibleIntegrations: [
      'Live Operations v1.2.5 · Narrative Bible 1.0 (Tono del estudio).',
    ],
    crossReferences: ['QA-32', 'QA-38', 'QA-40', 'QA-43'],
  },
  {
    id: 'qa_43',
    number: 43,
    code: 'QA-43',
    partId: 'qa_part_4_observability_live_ops',
    title: 'Atención al jugador',
    ownerRole: 'Head of Player Experience & Customer Support Lead',
    objectives: [
      'Resolver tickets de jugadores con empatía, rigor técnico, trazabilidad y herramientas seguras de verificación de registros.',
      'Proteger la equidad: restaurar ítems o divisas perdidas por fallo técnico comprobado sin abrir puertas a ingeniería social ni abusos.',
    ],
    responsibilities: [
      'Customer Support atiende incidencias de cuenta, compras de Faros/Ediciones, reportes de acoso/trampas y recuperación de progreso.',
      'Backend Tools proporciona consola auditada ("Read-Only First + Audited Grant") donde cada compensación exige motivo y ticket enlazado.',
    ],
    processes: [
      'Clasificación automática de tickets por urgencia: Pérdida de acceso / Pago fallido → Prioridad Alta; Bug de misión / Reporte abuso → Prioridad Media; Consultas → Estándar.',
      'Escalamiento directo a QA cuando 5 o más tickets independientes describen el mismo bug nuevo no catalogado ("Spike Escalation").',
    ],
    mandatoryStandards: [
      'SLA primera respuesta < 4 horas en incidencias de compra/cuenta y < 24 horas en soporte general.',
      'Toda acción de soporte sobre inventario o monedas queda firmada en registro inmutable auditado mensualmente.',
    ],
    metrics: [
      'CSAT de Atención al Jugador ≥ 88% · First Contact Resolution ≥ 72%.',
    ],
    risks: 'Agentes sin visibilidad de logs de inventario rechazando casos legítimos o concediendo compensaciones sin control que dañan la economía.',
    mitigationStrategies: 'Consola forense con línea temporal de transacciones CR/FL e inventario + topes de concesión con doble firma para importes altos.',
    approvalCriteria: [
      'Herramientas de soporte probadas de extremo a extremo contra cuentas reales de Staging antes de GATE-08.',
    ],
    practicalExamples: [
      'Un jugador en Móvil sufre corte eléctrico al cobrar una venta válida en Mercado Global: Soporte consulta el log transaccional inmutable, confirma débito/crédito pendiente y ejecuta restauración idempotente.',
    ],
    bibleIntegrations: [
      'Live Operations v1.2.5 (Compensación justa) · SOP-06.',
    ],
    crossReferences: ['QA-21', 'QA-27', 'QA-39', 'QA-42', 'QA-50'],
  },
  {
    id: 'qa_44',
    number: 44,
    code: 'QA-44',
    partId: 'qa_part_5_resilience_evolution_audits',
    title: 'Planes de contingencia',
    ownerRole: 'DevOps Director & Live Operations Director',
    objectives: [
      'Preparar respuestas degradadas limpias cuando fallen componentes no nucleares o dependencias externas (pasarelas de pago de tienda, CDN secundario, voz SFU o telemetría).',
      'Evitar que un fallo periférico tumbe la experiencia completa de supervivencia del jugador.',
    ],
    responsibilities: [
      'Engineering & DevOps implementan interruptores de circuito ("Circuit Breakers") y modos de degradación elegante ("Graceful Degradation").',
      'QA prueba explícitamente el juego en modo degradado desactivando uno a uno los servicios secundarios.',
    ],
    processes: [
      'Matriz de Contingencia: Si cae Telemetría → buffer/descarte silencioso sin impactar juego; Si cae Voz SFU → mantiene texto rápido + radio 144.8 MHz local; Si cae Mercado Global → modo aventura/campaña local/co-op sigue 100% operativo; Si cae CDN primario → failover automático a espejo CDN.',
      'Revisión trimestral de puntos únicos de fallo ("SPOF Review").',
    ],
    mandatoryStandards: [
      'El modo un jugador y la persistencia local atómica jamás deben bloquearse por indisponibilidad de la tienda cosmética o servicio analítico.',
      'Todo proveedor tercero crítico tiene mecanismo de fallback o circuito abierto configurado.',
    ],
    metrics: [
      '100% de los modos degradados verificados en pruebas de aislamiento antes de Lanzamiento.',
    ],
    risks: 'Un timeout infinito hacia un endpoint menor de noticias o tienda bloquea la pantalla de carga inicial para todo el mundo.',
    mitigationStrategies: 'Timeouts estrictos cortos (≤ 3 s) con caché local válida y pruebas de "Blackhole Network Dependency" en QA.',
    approvalCriteria: [
      'Superación de la batería de pruebas de corte aislado de dependencias en Staging.',
    ],
    practicalExamples: [
      'Si el servicio externo de validación de tienda presenta latencia anómala el día de Navidad, el botón de tienda muestra aviso claro de mantenimiento mientras 100% de servidores de mundo abierto y evento siguen estables.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Resiliencia/Desacoplamiento) · QA Playbooks.',
    ],
    crossReferences: ['QA-16', 'QA-34', 'QA-40', 'QA-45'],
  },
  {
    id: 'qa_45',
    number: 45,
    code: 'QA-45',
    partId: 'qa_part_5_resilience_evolution_audits',
    title: 'Recuperación ante desastres',
    ownerRole: 'DevOps Director & Online Services Director',
    objectives: [
      'Definir objetivos estrictos de RTO (Recovery Time Objective) y RPO (Recovery Point Objective) frente a desastres mayores: caída de región cloud completa, corrupción catastrófica de base de datos o incidente grave de seguridad.',
      'Garantizar copias de seguridad inmutables, cifradas y georreplicadas verificadas mediante restauraciones reales.',
    ],
    responsibilities: [
      'DevOps administra backups automáticos multi-región con bloqueo inmutable anti-ransomware y scripts declarativos (IaC) para reconstruir clústeres.',
      'Backend & Persistence QA ejecutan restauraciones reales trimestrales validando integridad de cuentas e inventarios.',
    ],
    processes: [
      'Objetivos DRP oficiales: RPO ≤ 5 minutos en bases de datos transaccionales (WAL/PITR continuo) y RTO ≤ 2 horas ante pérdida total de región primaria.',
      'Simulacros semestrales de pérdida de región ("Region Evacuation Drill") ejecutando recuperación de entorno completo desde cero.',
    ],
    mandatoryStandards: [
      'Una copia de seguridad no probada mediante restauración real se considera inexistente.',
      'Almacenamiento de respaldos aislado bajo credenciales separadas de producción.',
    ],
    metrics: [
      'RPO medido en simulacro ≤ 5 minutos · RTO medido ≤ 120 minutos · Éxito de verificación de checksum post-restore = 100%.',
    ],
    risks: 'Descubrir durante una crisis real que las copias están corruptas, incompletas o que reconstruir infraestructura manualmente lleva 3 días.',
    mitigationStrategies: 'Infraestructura como Código (Terraform/Kubernetes declarativo) + pruebas automáticas semanales de restore en sandbox.',
    approvalCriteria: [
      'Certificado semestral de Simulacro DRP firmado por DevOps Director y Executive QA Director.',
    ],
    practicalExamples: [
      'Simulacro anual desconectando región europea primaria: el pipeline IaC levanta réplica limpia con logs de los últimos 3 minutos, verificando 100% de integridad en cuentas de prueba.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Persistencia y seguridad) · QA-21 · QA-44.',
    ],
    crossReferences: ['QA-21', 'QA-34', 'QA-40', 'QA-44', 'QA-47'],
  },
  {
    id: 'qa_46',
    number: 46,
    code: 'QA-46',
    partId: 'qa_part_5_resilience_evolution_audits',
    title: 'Evolución de QA durante cinco años de Live Operations',
    ownerRole: 'Executive QA Director & Live Operations Director',
    objectives: [
      'Escalar la arquitectura de pruebas, matrices de dispositivos y operación viva desde Año 0 hasta Año 5 abarcando las 4 expansiones mayores (Gibraltar, Aeropuerto, Islas, Tánger) sin explosión exponencial de costes ni tiempos de regresión.',
      'Adaptar el laboratorio móvil y PC año tras año conforme envejece el hardware base y evolucionan los sistemas operativos.',
    ],
    responsibilities: [
      'Executive QA Director ejecuta plan anual de renovación de granja de dispositivos y jubilación limpia de hardware obsoleto con aviso de 6 meses.',
      'Quality Engineering refina suites modulares por expansión evitando que la regresión total pase de 48h a 2 semanas en Año 4.',
    ],
    processes: [
      'Estrategia de Regresión Modular: núcleo invariable + módulos por expansión + pruebas de interfaz cruzada entre expansiones.',
      'Año 4: Ciclo dedicado de auditoría profunda de deuda de pruebas, limpieza de casos obsoletos y saneamiento de herramientas coincidiendo con la ventana técnica de PE-PR-1.0.',
    ],
    mandatoryStandards: [
      'Toda expansión anual pasa obligatoriamente 14 días previos en PTR con estrés y compatibilidad antes de abrirse en producción.',
      'La suite completa nocturna en CI nunca puede superar la ventana nocturna operativa de 6 horas.',
    ],
    metrics: [
      'Tiempo de certificación de parche ordinario mantenido ≤ 3 días durante los 5 años.',
      'Cobertura automatizada progresiva: 65% Año 0 → 75% Año 2 → 85% Año 4–5.',
    ],
    risks: 'En Año 3–4, el volumen acumulado de misiones, cosméticos y regiones hace inmanejable la verificación manual provocando regresiones constantes en expansiones nuevas.',
    mitigationStrategies: 'Inversión sostenida en bots exploradores, validación automática de Addressables por sector y limpieza anual de matrices.',
    approvalCriteria: [
      'Plan Anual de Capacidad y Granja QA aprobado cada Q4 junto a Producción (PR-48).',
    ],
    practicalExamples: [
      'Al llegar Año 3 (Las Islas del Estrecho), QA retira smartphones obsoletos sin soporte OS oficial siguiendo aviso público de 6 meses e incorpora suites automatizadas de física naval combinada con clima Beaufort.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-48 Evolución 5 años) · Live Operations v1.2.5.',
    ],
    crossReferences: ['QA-01', 'QA-04', 'QA-14', 'QA-29', 'QA-47'],
    diagramAscii: `
AÑO 0 (BASE 1.0) ──▶ AÑO 1 (GIBRALTAR) ──▶ AÑO 2 (AEROPUERTO) ──▶ AÑO 3 (LAS ISLAS) ──▶ AÑO 4 (SANEAMIENTO) ──▶ AÑO 5 (TÁNGER)
 Auto: 65%            PTR 14d + Subterr.    Telemetría Radar       Física Naval Bot     Limpieza Suite+Lab      Transición 6–10
`.trim(),
  },
  {
    id: 'qa_47',
    number: 47,
    code: 'QA-47',
    partId: 'qa_part_5_resilience_evolution_audits',
    title: 'Auditorías internas de calidad',
    ownerRole: 'Executive QA Director & Comité de Revisión de Biblias',
    objectives: [
      'Verificar objetivamente cada trimestre que los procesos de QA, Live Ops, Seguridad, Accesibilidad, Anti-P2W y Cumplimiento Documental se cumplen en la práctica real y no solo en el papel.',
      'Detectar derivas silenciosas frente a PE-MI-1.0 y las Biblias 1–6.',
    ],
    responsibilities: [
      'Equipo Auditor Interno (QA Director, Technical Producer, Security Lead, Accessibility Lead) inspecciona por muestreo commits, tickets cerrados, configuraciones de tienda, logs de soporte y simulacros.',
      'Comité de Revisión de Biblias recibe informe semestral con hallazgos y acciones correctivas obligatorias.',
    ],
    processes: [
      'Auditoría Trimestral en 5 frentes: (1) Muestreo aleatorio de 30 bugs cerrados verificando reproducción/evidencia, (2) Auditoría 100% de tienda/Pase anti-P2W, (3) Revisión de accesibilidad/subtítulos, (4) Inspección de permisos y secretos CI/CD, (5) Verificación de adherencia a SOPs y Rollbacks.',
      'Emisión de Índice de Conformidad con acciones correctivas vinculantes para el siguiente trimestre.',
    ],
    mandatoryStandards: [
      'Cualquier violación detectada de la promesa anti-P2W o seguridad de datos se trata como hallazgo Sev-0 inmediato.',
      'Prohibido maquillar resultados de auditoría; los hallazgos son anónimos por equipo cuando evalúan procesos.',
    ],
    metrics: [
      'Cumplimiento anti-P2W = 100% · Cierre de no conformidades mayores ≤ 15 días.',
    ],
    risks: 'Degradación gradual de rigor en verificación ("Normalization of Deviance") tras meses de operación tranquila.',
    mitigationStrategies: 'Auditoría cruzada rotativa incluyendo pares externos al squad inspeccionado.',
    approvalCriteria: [
      'Acta trimestral de auditoría archivada y trazada en Comité de Revisión.',
    ],
    practicalExamples: [
      'Una auditoría detecta que dos skins de armas introducidas en evento menor alteraban ligeramente el tiempo de apuntado por error de prefab; se revierte al instante en servidor y se añade regla automática de comprobación en CI.',
    ],
    bibleIntegrations: [
      'MASTER INDEX 1.0 (Comité de Revisión de Biblias) · Todas las Biblias 1–6.',
    ],
    crossReferences: ['QA-02', 'QA-10', 'QA-27', 'QA-45', 'QA-48'],
  },
];
