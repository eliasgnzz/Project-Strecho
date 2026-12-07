import {
  LiveOpsDeploymentRing,
  PlatformCompatibilityProfile,
  QaLiveOpsChapter,
} from './types';

export const PLATFORM_COMPATIBILITY_MATRIX: readonly PlatformCompatibilityProfile[] = [
  {
    id: 'plat_pc',
    platform: 'PC (Windows / Steam)',
    targetProfile: 'Mínimo GTX 1060 / 16 GB RAM · Recomendado RTX 3060 / 16–32 GB',
    frameTimeAndFps: '≥ 60 FPS objetivo (16.6 ms; p99 ≤ 20 ms) sin stuttering en streaming',
    memoryCeiling: '≤ 6.5 GB RAM proceso · ≤ 5.2 GB VRAM en Ultra/Alto',
    thermalAndBatteryPolicy: 'Desconexión limpia en portátiles, cap FPS configurable en menús y pausa',
    storeCertificationChecklist: 'Steamworks SDK, Cloud Saves sincronizados, Input Teclado/Ratón + Mando sin fallos de foco',
  },
  {
    id: 'plat_tablet',
    platform: 'Tablets (iPadOS / Android Tablet)',
    targetProfile: 'iPad Air M1+ / Galaxy Tab S8+ · Relación 4:3, 16:10 y multitarea',
    frameTimeAndFps: '60 FPS en gama alta / 45–30 FPS bloqueado estable sin caídas > 4 FPS',
    memoryCeiling: '≤ 2.4 GB pico residente (margen seguro frente a Jetsam/LMK)',
    thermalAndBatteryPolicy: 'Degradación progresiva suave de sombras/VFX al alcanzar estado térmico Fair/Serious',
    storeCertificationChecklist: 'Escalado dinámico UI HUD táctil + mando externo, sin solapamiento con Notch/Home Bar',
  },
  {
    id: 'plat_mobile',
    platform: 'Teléfonos Móviles (iOS / Android)',
    targetProfile: 'iPhone 12+ / Snapdragon 778G+ / 4–6 GB RAM física · Uso en movimiento',
    frameTimeAndFps: '30 FPS estables sostenidos (33.3 ms) en tormenta Beaufort y puerto lleno',
    memoryCeiling: '≤ 1.45 GB huella estricta · Audio limitado a 8 canales simultáneos protegidos',
    thermalAndBatteryPolicy: 'Modo ahorro batería, 45 min juego continuo sin thermal shutdown ni dimming abrupto',
    storeCertificationChecklist: 'Apple App Store Guidelines + Google Play Target API / Play Asset Delivery / Permisos micrófono claros',
  },
];

export const LIVEOPS_DEPLOYMENT_RINGS: readonly LiveOpsDeploymentRing[] = [
  {
    id: 'ring_0',
    ringCode: 'RING-0 · CANARY INTERNO',
    audience: 'Estudio completo + cuentas QA automatizadas en producción real',
    trafficShare: '100% tráfico interno (< 0.1% global)',
    bakeWindow: '24 horas mínimas',
    automaticAbortThresholds: 'Cualquier Sev-0, error de migración de SaveData o latencia +20%',
    verificationOwners: 'Release Manager · QE Lead · QA Live Lead',
  },
  {
    id: 'ring_1',
    ringCode: 'RING-1 · PTR / CANARY 5%',
    audience: 'Servidores PTR y cohorte aleatoria opt-in multiplataforma (PC/Tablet/Móvil)',
    trafficShare: '5% tráfico elegible (expansiones pasan 14 días previos en PTR)',
    bakeWindow: '48 horas (parches) / 14 días (expansiones y economía)',
    automaticAbortThresholds: 'Crash-Free < 99.4%, error transacciones > 0.05% o fuga memoria > 5%',
    verificationOwners: 'Live Ops Producer · Backend Lead · Telemetry Analyst',
  },
  {
    id: 'ring_2',
    ringCode: 'RING-2 · DESPLIEGUE REGIONAL 25%',
    audience: 'Regiones iniciales de baja congestión escalando progresivamente',
    trafficShare: '25% tráfico global activo',
    bakeWindow: '24 horas',
    automaticAbortThresholds: 'Caída Crash-Free > 0.2% sobre línea base o p99 API > 300 ms',
    verificationOwners: 'DevOps Director · Release Manager · Support Lead',
  },
  {
    id: 'ring_3',
    ringCode: 'RING-3 · GLOBAL 100%',
    audience: 'Toda la base de jugadores PC, Tablets y Móviles en sincronía mundial',
    trafficShare: '100% producción mundial',
    bakeWindow: 'Vigilancia intensiva 72 horas post-apertura',
    automaticAbortThresholds: 'Activación instantánea de Kill Switch / Rollback ante Sev-0',
    verificationOwners: 'Executive QA Director · Live Ops Director · Guardias 24/7',
  },
];

export const QA_CHAPTERS_PART_2: readonly QaLiveOpsChapter[] = [
  {
    id: 'qa_18',
    number: 18,
    code: 'QA-18',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de estabilidad prolongada',
    ownerRole: 'Performance & Soak QA Lead',
    objectives: [
      'Detectar fugas de memoria (RAM/VRAM), fragmentación de pools, handles de archivo o audio abiertos, deriva de precisión en punto flotante y degradación térmica tras horas de sesión continua.',
      'Garantizar sesiones largas de mundo abierto y embarcación sin degradación progresiva.',
    ],
    responsibilities: [
      'Soak QA mantiene granja de ejecución continua de 12 a 72 horas por plataforma antes de Alpha, Beta y cada expansión.',
      'DevOps & Backend monitorean fugas de memoria o conexiones huérfanas en nodos dedicados durante ciclos continuos de 7 días.',
    ],
    processes: [
      'Bots autónomos recorren en bucle Vigía Sur → Nueva Ceuta → Puerto Bahía → Pinar activando combate, crafteo, guardado cada 5 minutos y transiciones climáticas.',
      'Muestreo continuo de memoria gestionada/nativa, objetos Addressables sin liberar, fuentes de audio activas y temperatura de SoC móvil.',
    ],
    mandatoryStandards: [
      'Pruebas Soak obligatorias: ≥ 12 h en Móvil/Tablet (alimentación estable + perfil térmico) y ≥ 48 h continuas en PC y Servidores antes de RC.',
      'Pendiente de crecimiento lineal de RAM después de los primeros 30 minutos de calentamiento debe ser ≈ 0 MB/hora.',
    ],
    metrics: [
      'Delta de memoria tras 8 horas de soak ≤ 2% respecto al estado estabilizado en minuto 30.',
      '0 handles filtrados de SaveManager, AudioManager o RenderTargets.',
    ],
    risks: 'Eventos EventBus o texturas dinámicas sin desuscribir al descargar chunks de 400×400m que solo provocan OOM tras 2 horas reales de juego.',
    mitigationStrategies: 'Auditoría automatizada de ref-counts en WorldManager y bloqueo automático de RC si un soak de 24h muestra tendencia ascendente sostenida.',
    approvalCriteria: [
      'Certificado Soak limpio en PC (48h), Tablet (12h), Móvil (12h) y Servidor (7 días).',
    ],
    practicalExamples: [
      'Un bot en embarcación cruza 60 veces la frontera de sector Vigía Sur ↔ Puerto Bahía detectando una fuga de 1.8 MB por transición en partículas de estela antes de salir Beta.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Streaming 400×400m, Addressables, Object Pooling) · Audio Bible 1.0.',
    ],
    crossReferences: ['QA-15', 'QA-16', 'QA-22', 'QA-25', 'QA-29'],
  },
  {
    id: 'qa_19',
    number: 19,
    code: 'QA-19',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de red y multijugador',
    ownerRole: 'Multiplayer & Netcode QA Lead',
    objectives: [
      'Validar la autoridad del servidor, interpolación, predicción/reconciliación, tolerancia a pérdida de paquetes, jitter, cambios Wi-Fi↔4G/5G y coherencia co-op/PvP.',
      'Impedir desincronizaciones injustas de combate, conducción vehicular o estado de inventario.',
    ],
    responsibilities: [
      'Multiplayer QA ejecuta matrices con emulador de red simulando 50ms, 150ms, 300ms RTT, 5% packet loss y microcortes de 10 segundos.',
      'Online Services Lead audita reconexión limpia, migración de sesión y validación estricta de paquetes autoritativos.',
    ],
    processes: [
      'Pruebas cruzadas Cross-Play simultáneas en sesión mixta: 1 jugador PC + 1 Tablet + 2 Móviles compartiendo vehículo/embarcación y combate bajo tormenta.',
      'Pruebas de desconexión abrupta ("Cable Pull") en momentos críticos: intercambio P2P, abordaje, apertura de cofre, entrega de misión y transición de sector.',
    ],
    mandatoryStandards: [
      'Ninguna desconexión voluntaria o accidental puede duplicar o destruir ítems del inventario.',
      'Cambio Wi-Fi a datos móviles en teléfono debe reconectar la sesión sin pérdida de personaje ni congelar UI > 5 segundos.',
    ],
    metrics: [
      'Tasa de éxito de reconexión tras corte ≤ 15 s ≥ 99%.',
      'Desync severo en combate o posición de vehículo bajo 150 ms RTT + 2% pérdida = 0 casos bloqueantes.',
    ],
    risks: 'Diferencias de precisión entre clientes móviles a 30fps y PC a 60fps generando hits fantasma o teletransportación de embarcaciones.',
    mitigationStrategies: 'Tick autoritativo unificado en servidor y validación automatizada con clientes sintéticos heterogéneos.',
    approvalCriteria: [
      'Matriz completa de condiciones de red degradada aprobada en sesión Cross-Play real antes de PTR.',
    ],
    practicalExamples: [
      'Forzar corte de Wi-Fi a 4G en iPhone justo al confirmar un trueque en Mercado Global; el servidor resuelve transacción atómica idempotente y el cliente sincroniza estado exacto al volver.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Red Autoritativa, IReplicable) · Game Design Bible 1.0 (Co-op/PvP/Comercio).',
    ],
    crossReferences: ['QA-13', 'QA-16', 'QA-20', 'QA-21', 'QA-27'],
  },
  {
    id: 'qa_20',
    number: 20,
    code: 'QA-20',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Pruebas de chat de proximidad',
    ownerRole: 'Audio & Online QA Lead',
    objectives: [
      'Verificar la atenuación espacial por distancia, oclusión arquitectónica/terreno, canales de facción/emisora, calidad de códec en ancho de banda bajo y privacidad total del jugador.',
      'Garantizar cero fugas de audio tras mutear, bloquear o abandonar zona de escucha.',
    ],
    responsibilities: [
      'Audio QA verifica curvas de atenuación, transición de ducking respecto a música y compatibilidad con los 8 canales protegidos móviles.',
      'Online & Trust/Safety QA auditan silenciado instantáneo, reporte de abuso, bloqueo bidireccional y cumplimiento legal de privacidad infantil/permisos OS.',
    ],
    processes: [
      'Pruebas de campo con múltiples nodos reales midiendo distancia exacta de corte de voz, oclusión tras muros de Puerto Bahía y ruido de viento Beaufort.',
      'Pruebas de privacidad: mutear/bloquear a un jugador debe cortar el flujo RTP en el SFU en < 200 ms sin residual en búfer local.',
    ],
    mandatoryStandards: [
      'Silenciar ("Mute") o modo Streamer debe garantizar 0 bytes de voz ajena reproducidos ni grabados.',
      'El chat de proximidad jamás puede saturar ni desplazar señales tácticas críticas de combate ni los avisos de radio 144.8 MHz.',
    ],
    metrics: [
      'Latencia vidrio-a-vidrio en voz de proximidad ≤ 180 ms dentro de región.',
      '0 fallos de fuga de privacidad en auditoría de Mute/Block.',
    ],
    risks: 'Desajuste del SFU dejando canales de voz abiertos tras cambiar de región o permitir escucha a través de paredes sólidas en interiores.',
    mitigationStrategies: 'Pruebas automatizadas de ACLs en SFU + matriz manual de oclusión acústica en cada nueva región/expansión.',
    approvalCriteria: [
      '100% cumplimiento de privacidad, permisos iOS/Android/Windows y legibilidad bajo lluvia/tormenta.',
    ],
    practicalExamples: [
      'Dos jugadores dentro de los túneles de Gibraltar se comunican con eco calizo coherente, mientras un tercer jugador bloqueado al otro lado del muro queda totalmente excluido a nivel SFU.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (SFU) · Audio Bible 1.0 (AU-32, Voz espacial) · Game Design Bible 1.0.',
    ],
    crossReferences: ['QA-19', 'QA-26', 'QA-27', 'QA-28'],
  },
  {
    id: 'qa_21',
    number: 21,
    code: 'QA-21',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Validación del sistema de guardado y persistencia',
    ownerRole: 'Core Persistence QA Lead & Backend Lead',
    objectives: [
      'Garantizar integridad matemática, atomicidad y recuperabilidad absoluta de SaveManager (local `.sav` con checksum SHA-256, rotación de copias y Cross-Save en nube).',
      'Verificar migración limpia de esquemas entre todas las versiones desde 1.0.0 hasta Año 5.',
    ],
    responsibilities: [
      'QE mantiene banco histórico de partidas reales congeladas de cada versión publicada (1.0, 1.1, Exp 1, Exp 2...).',
      'Persistence QA ejecuta inyección de fallos ("Fault Injection") en discos casi llenos, pérdida eléctrica simulada durante escritura y conflictos de reloj entre PC y Móvil.',
    ],
    processes: [
      'Pruebas atómicas: interrumpir proceso exactamente a mitad de volcado en archivo temporal comprobando que la ranura principal o su backup intacto recuperan sin corrupción.',
      'Pruebas Cross-Save: jugar 20 minutos en PC, cerrar limpio o forzado, abrir en Tablet/Móvil comprobando resolución determinista de conflictos.',
    ],
    mandatoryStandards: [
      'Tolerancia de pérdida silenciosa de datos = 0.00%. Todo checksum inválido dispara recuperación automática del backup anterior y alerta comprensible.',
      'Prohibido lanzar cualquier versión sin ejecutar migración automática sobre todo el archivo histórico de saves de producción.',
    ],
    metrics: [
      '100% éxito en banco histórico de migración de esquemas.',
      'Tiempo de guardado y carga en móvil gama media ≤ 1.5 s.',
    ],
    risks: 'Un campo nuevo añadido en Temporada 3 sin valor por defecto rompe la carga de veteranos o sobrescribe su mochila al cambiar de PC a móvil.',
    mitigationStrategies: 'Contrato de versionado estricto en SaveManager + suite CI bloqueante sobre corpus de saves heredados.',
    approvalCriteria: [
      'Cero errores de integridad tras 500 ciclos de guardado interrumpido y validación completa de Cross-Save.',
    ],
    practicalExamples: [
      'Simular escritura con almacenamiento al 99.9% en Android durante autoguardado tras misión: el sistema aborta escritura temporal, preserva el archivo válido previo y notifica espacio insuficiente sin corromper partida.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Guardado atómico SHA-256) · Production Bible 1.0 (Retrocompatibilidad).',
    ],
    crossReferences: ['QA-13', 'QA-14', 'QA-19', 'QA-28', 'QA-45'],
  },
  {
    id: 'qa_22',
    number: 22,
    code: 'QA-22',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Validación del mundo abierto y streaming',
    ownerRole: 'World & Level QA Lead',
    objectives: [
      'Verificar que el mapa continuo de 3200×3200m (y las expansiones Gibraltar, Aeropuerto, Islas y Tánger) cargan y descargan sus cuadrículas de 400×400m sin costuras, huecos de caída ni tirones.',
      'Asegurar navmesh correcto para IA, navegación marítima coherente y cobertura física/colisión al 100%.',
    ],
    responsibilities: [
      'World QA barre cuadrícula por cuadrícula usando herramientas de visualización de costuras, agujeros de colisión, límites NavMesh y densidad de LODs.',
      'Tech Art & Streaming Engineers resuelven picos de carga síncrona detectados en transiciones a alta velocidad (vehículo o lancha).',
    ],
    processes: [
      'Recorridos de cruce rápido a máxima velocidad de lancha/vehículo cruzando intersecciones de 4 chunks simultáneos ("4-Corner Stress Crossing").',
      'Auditoría visual y de colisión de todos los interiores, muelles, faros, túneles de Gibraltar y zonas submarinas ligeras.',
    ],
    mandatoryStandards: [
      '0 agujeros de mundo ("Out of World Falls") y 0 bloqueos de NavMesh que atrapen a PNJs clave o colosos.',
      'Picos de frame-time durante carga asíncrona de chunk ≤ +4 ms sobre media del bioma.',
    ],
    metrics: [
      '100% de los 64 chunks base (8×8 de 400m) + sectores de expansión auditados y sellados antes de Beta/Expansión.',
    ],
    risks: 'Objetos colocados con coordenadas límite en borde de chunk que desaparecen o duplican estado al alejarse y volver.',
    mitigationStrategies: 'Validadores espaciales automatizados en editor + vuelos automatizados nocturnos midiendo hitching de Addressables.',
    approvalCriteria: [
      'Mapa de calor de streaming sin picos rojos ni fallos de colisión críticos en el mundo aprobado.',
    ],
    practicalExamples: [
      'Conducir vehículo todo terreno desde Vigía Sur hasta Puerto Bahía a máxima velocidad comprobando que todos los puentes y muelles cargan colisión física antes del impacto.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Streaming 400×400m, NavMesh) · Art Bible 1.0 (Regiones) · Game Design Bible 1.0.',
    ],
    crossReferences: ['QA-15', 'QA-18', 'QA-23', 'QA-25'],
  },
  {
    id: 'qa_23',
    number: 23,
    code: 'QA-23',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Compatibilidad PC',
    ownerRole: 'PC Compatibility & Hardware Lab Lead',
    objectives: [
      'Garantizar ejecución impecable en el espectro heterogéneo de hardware Windows/Steam (GPUs NVIDIA/AMD/Intel, ultrawide 21:9, 16:9, 16:10, teclados ISO/ANSI, ratones de alto polling rate y mandos Xbox/DualSense).',
      'Asegurar transición limpia entre ventana, sin bordes y pantalla completa exclusiva, así como Alt-Tab y multi-monitor.',
    ],
    responsibilities: [
      'PC Lab QA prueba configuraciones Mínima, Media, Alta y Ultra en drivers oficiales actuales y versiones base estables.',
      'Input & UI QA verifican remapeo completo de teclado/ratón y cambio en caliente ("Hot-Swap") entre teclado y mando sin perder foco de HUD.',
    ],
    processes: [
      'Matriz semanal de compatibilidad sobre 12 combinaciones GPU/CPU/VRAM/Resolución representativas del parque de Steam.',
      'Validación de Steam Cloud, logros, superposición (Steam Overlay) y detección segura de periféricos sin falsos positivos de anti-cheat.',
    ],
    mandatoryStandards: [
      'Rebinding completo funcional en todas las acciones y soporte nativo 16:9, 16:10 (Steam Deck/portátiles) y 21:9 sin estirar UI ni cortar bordes.',
      '0 crashes al desconectar auriculares o mando durante partida activa.',
    ],
    metrics: [
      '≥ 60 FPS en perfil recomendado; ≥ 30 FPS estables en perfil mínimo verificado.',
      '100% compatibilidad Steam Overlay y Steam Cloud Saves.',
    ],
    risks: 'Bloqueos por compilación tardía de shaders ("Shader Compilation Stutter") o UI rota en resoluciones ultrawide o DPI escalado en Windows.',
    mitigationStrategies: 'Precalentamiento explícito de PSOs en primer arranque + batería automatizada de capturas UI en 5 relaciones de aspecto.',
    approvalCriteria: [
      'Firma completa de matriz PC Mínimo/Recomendado/Ultrawide antes de RC.',
    ],
    practicalExamples: [
      'Desconectar mando DualSense mientras se navega en lancha en 21:9; el HUD conmuta en < 100 ms a iconos de teclado/ratón manteniendo el timón operativo sin congelación.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (InputManager, PC Specs) · Art Bible 1.0 (UI Escala).',
    ],
    crossReferences: ['QA-15', 'QA-24', 'QA-25', 'QA-26', 'QA-28'],
  },
  {
    id: 'qa_24',
    number: 24,
    code: 'QA-24',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Compatibilidad Tablets',
    ownerRole: 'Mobile & Tablet Compatibility Lead',
    objectives: [
      'Asegurar que las Tablets (iPadOS y Android Tablets) ofrezcan una experiencia de primera clase aprovechando la pantalla amplia sin sentirse ni como un teléfono estirado ni como un PC inaccesible táctilmente.',
      'Validar relaciones 4:3, 16:10, orientación horizontal bloqueada/rotación segura, Split-View suspendido limpiamente y soporte opcional de mando Bluetooth.',
    ],
    responsibilities: [
      'Tablet QA evalúa ergonomía con pulgares en los bordes, zonas seguras de cámara/gestos OS y legibilidad de mapas e inventarios en densidades altas.',
      'UI & Performance QA auditan que los anclajes proporcionales eviten huecos vacíos o botones miniaturizados.',
    ],
    processes: [
      'Pruebas manuales ergonómicas en laboratorio sobre iPads M1/Base y Android Tablets (aspectos 4:3, 3:2 y 16:10).',
      'Pruebas de interrupción: notificaciones emergentes, bloqueo de pantalla, pérdida y recuperación de audio Bluetooth.',
    ],
    mandatoryStandards: [
      'Todos los botones táctiles primarios y de inventario cumplen tamaño táctil cómodo sin requerir desplazamiento forzado de agarre.',
      'Cambio automático fluido entre controles táctiles en pantalla y mando Bluetooth emparejado.',
    ],
    metrics: [
      '0 solapamientos HUD en 4:3 y 16:10; consumo RAM ≤ 2.4 GB.',
    ],
    risks: 'Asumir que los builds de teléfono funcionan "igual" en iPad, provocando interfaces borrosas o controles virtuales fuera del alcance natural de las manos.',
    mitigationStrategies: 'Granja dedicada de Tablets en el Lab Horizontal y layout específico validado visualmente en cada sprint con cambios de UI.',
    approvalCriteria: [
      'Sign-off explícito en al menos 4 modelos físicos de Tablet (iPadOS y Android) por hito.',
    ],
    practicalExamples: [
      'Abrir la mesa de crafteo en iPad 4:3 verifica que los 3 paneles (recetas, ingredientes, vista previa) quepan sin scroll oculto ni superposición sobre la barra inferior de sistema.',
    ],
    bibleIntegrations: [
      'Art Bible 1.0 (UI/Iconografía) · Production Bible 1.0 (Paridad Tablet).',
    ],
    crossReferences: ['QA-15', 'QA-23', 'QA-25', 'QA-26', 'QA-28'],
  },
  {
    id: 'qa_25',
    number: 25,
    code: 'QA-25',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Compatibilidad Teléfonos móviles',
    ownerRole: 'Mobile Compatibility & Thermal Lab Lead',
    objectives: [
      'Garantizar paridad jugable real, estabilidad térmica, consumo contenido de batería y fluidez en smartphones iOS y Android de gama media, baja soportada y alta.',
      'Validar uso en condiciones reales móviles: red inestable, llamadas entrantes, cambio a segundo plano, notches/islas dinámicas y almacenamiento limitado.',
    ],
    responsibilities: [
      'Mobile QA ejecuta pruebas físicas en más de 15 dispositivos representativos cubriendo Apple A14–A18, Snapdragon y MediaTek/Exynos.',
      'Thermal & Power QA miden curvas de batería, descenso térmico de reloj y tiempo máximo antes de throttling.',
    ],
    processes: [
      'Pruebas de ciclo de vida OS: enviar app a segundo plano 30s / 5min / recepción de llamada telefónica en combate o navegación, verificando reanudación limpia sin pérdida de red o audio.',
      'Pruebas de descarga incremental por Addressables sobre Wi-Fi lento y datos móviles con reanudación tras corte.',
    ],
    mandatoryStandards: [
      '30 FPS estables durante sesiones de 45 minutos en dispositivo gama media sin cierre por Jetsam/LMK (≤ 1.45 GB RAM).',
      'Respeto absoluto de Safe Areas (Dynamic Island, cámaras perforadas, barras gestuales) en todos los menús y HUD.',
    ],
    metrics: [
      'Crash-Free Rate móvil ≥ 99.5% y tasa de OOM/Jetsam < 0.15%.',
      'Consumo de batería dentro de techo de referencia (< 18% por 45 min en perfil estándar).',
    ],
    risks: 'Picos silenciosos de memoria durante tormentas o apertura de tienda cosmética que provocan cierres inmediatos por el sistema operativo móvil sin crash log tradicional.',
    mitigationStrategies: 'Telemetría específica de Memory Warnings iOS/Android OnTrimMemory y cierre automático de cachés no críticas.',
    approvalCriteria: [
      'Paso íntegro de la batería móvil en laboratorio físico incluyendo perfil térmico 45 min.',
    ],
    practicalExamples: [
      'Recibir una llamada entrante en Android mientras se pilota una lancha en Puerto Bahía: el cliente pausa estado seguro o cede control en co-op y al colgar reanuda audio y conexión sin reiniciar app.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (TB-30 Móvil) · Audio Bible 1.0 (8 Canales móviles) · Production Bible 1.0.',
    ],
    crossReferences: ['QA-15', 'QA-18', 'QA-23', 'QA-24', 'QA-28'],
  },
  {
    id: 'qa_26',
    number: 26,
    code: 'QA-26',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Accesibilidad y usabilidad',
    ownerRole: 'Player Experience & Accessibility QA Lead',
    objectives: [
      'Validar empíricamente el cumplimiento de todas las opciones de accesibilidad definidas en GDB, AB y AU: daltonismo, subtítulos de audio/radio, escala tipográfica, remapeo, asistencia visual/auditiva y legibilidad táctil.',
      'Detectar fricciones de usabilidad ("Playtest Usability Lab") en primeros 30 minutos de incorporación y pantallas densas como inventario o tienda.',
    ],
    responsibilities: [
      'Accessibility QA audita cada pantalla UI, cinemática, emisión 144.8 MHz y señal táctica frente a estándares de contraste y filtros de visión.',
      'UX Research observa sesiones ciegas de jugadores nuevos midiendo comprensión de mecánicas sin intervención del estudio.',
    ],
    processes: [
      'Auditoría sistemática mediante simuladores de protanopía, deuteranopía y tritanopía verificando que ningún estado (salud, facción, severidad, rareza cosmética) dependa solo del color.',
      'Verificación de subtítulos descriptivos en eventos sonoros relevantes (tormenta, pasos cercanos, emisoras, alertas de embarcación) conforme a AU/NB.',
    ],
    mandatoryStandards: [
      'Contraste WCAG AA ≥ 4.5:1 en textos funcionales y ≥ 3:1 en iconos/indicadores HUD sobre cualquier fondo climático del Estrecho.',
      '100% de diálogos y transmisiones relevantes de radio 144.8 MHz con subtítulos sincronizados, tamaño configurable y atribución de hablante.',
    ],
    metrics: [
      'Cumplimiento del checklist de accesibilidad = 100% en controles núcleo.',
      'Tasa de finalización sin bloqueo del tutorial en Vigía Sur ≥ 95% en pruebas ciegas.',
    ],
    risks: 'Añadir funciones nuevas en Live Ops (nuevos eventos o pantallas de Pase del Estrecho) olvidando actualizar localización, contraste o subtítulos.',
    mitigationStrategies: 'Incluir chequeo de accesibilidad como casilla obligatoria en el Definition of Done de toda tarea UI/Audio.',
    approvalCriteria: [
      'Auditoría completa de accesibilidad aprobada antes de Certificación y en cada expansión mayor.',
    ],
    practicalExamples: [
      'Probar el nuevo indicador de peligro eléctrico de Año 2 bajo filtro de deuteranopía; al depender solo de rojo/verde se añade icono triangular claro + patrón de pulso distinto.',
    ],
    bibleIntegrations: [
      'Game Design Bible 1.0 (GDB Accesibilidad) · Art Bible 1.0 (Legibilidad) · Audio Bible 1.0 (Subtítulos/Visor visual).',
    ],
    crossReferences: ['QA-12', 'QA-20', 'QA-24', 'QA-28', 'QA-43'],
  },
  {
    id: 'qa_27',
    number: 27,
    code: 'QA-27',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Seguridad y pruebas de vulnerabilidades',
    ownerRole: 'Security Engineering & Anti-Cheat Lead',
    objectives: [
      'Proteger la economía dual (CR/FL), inventarios, cuentas de usuario, datos personales y juego limpio multijugador frente a manipulación de memoria, paquetes, inyección y exploits económicos.',
      'Verificar cifrado en tránsito y reposo, validación autoritativa en servidor y robustez frente a abuso de APIs.',
    ],
    responsibilities: [
      'Security QA ejecuta pruebas de penetración ("Pen-Testing") e intento de manipulación de clientes antes de cada lanzamiento o cambio económico.',
      'Backend Security audita tokens JWT/OAuth, límites de frecuencia ("Rate Limiting"), firmas de recibos iOS/Android/Steam y registros de auditoría.',
    ],
    processes: [
      'Red-Teaming interno de economía: intentar comprar gratis, duplicar ítems en comercio P2P, falsificar recibos de Faros (FL) o manipular reloj del dispositivo en móvil para eventos/fidelización.',
      'Análisis estático (SAST) y escaneo de dependencias en cada build de servidor y cliente.',
    ],
    mandatoryStandards: [
      'El cliente nunca es fuente de verdad para monedas (CR/FL), daño, posición PvP autoritativa, loot ni desbloqueo de Pase del Estrecho.',
      'Cero secretos, claves privadas o endpoints administrativos compilados en el binario cliente.',
    ],
    metrics: [
      '0 vulnerabilidades Críticas/Altas abiertas en auditoría previa a Release.',
      'Tiempo de invalidación automática de sesión sospechosa o bloqueo de transacción anómala < 1 segundo.',
    ],
    risks: 'Un exploit silencioso de duplicación de Créditos del Estrecho o manipulación de Mercado Global destruye la economía en horas tras lanzamiento.',
    mitigationStrategies: 'Auditoría contable automatizada en vivo ("Ledger Conservation Check": suma de monedas emitidas vs destruidas) + Kill Switch económico inmediato.',
    approvalCriteria: [
      'Informe limpio de Pen-Test interno/externo firmado antes de GATE-05 PTR y GATE-07 Gold Master.',
    ],
    practicalExamples: [
      'Intentar enviar desde cliente modificado un precio negativo (-500 CR) en Mercado Global; el validador de esquema del servidor rechaza, registra alerta de seguridad y aísla la cuenta.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Seguridad/Anti-cheat) · Live Operations v1.2.5 (Economía justa).',
    ],
    crossReferences: ['QA-16', 'QA-19', 'QA-21', 'QA-35', 'QA-40'],
  },
  {
    id: 'qa_28',
    number: 28,
    code: 'QA-28',
    partId: 'qa_part_2_core_qa_platforms',
    title: 'Certificación para plataformas',
    ownerRole: 'Release Manager & Compliance QA Lead',
    objectives: [
      'Lograr aprobación al primer envío ("First-Pass Certification") en Steam, Apple App Store (iOS/iPadOS) y Google Play Store evitando retrasos comerciales o bloqueos de parches urgentes.',
      'Verificar cumplimiento estricto de políticas técnicas, privacidad, compras in-app, clasificación por edades y textos legales.',
    ],
    responsibilities: [
      'Compliance QA mantiene actualizadas las listas de requisitos oficiales de Apple, Google y Valve revisando cambios trimestrales de políticas.',
      'Release Manager compila metadatos, notas de revisión para revisores externos, cuentas sandbox de prueba y documentación de cumplimiento.',
    ],
    processes: [
      'Pre-certificación interna obligatoria ("Mock Cert") 10 días antes de envío oficial usando exactos criterios de rechazo de cada tienda.',
      'Verificación estricta de cumplimiento monetario: transparencia total de precios de Faros (FL) y ediciones, prohibición de cajas de botín aleatorias, flujo funcional de "Restaurar Compras" en iOS.',
    ],
    mandatoryStandards: [
      'Checklist de Apple/Google/Steam aprobado al 100% sin excepciones antes de subir artefacto a revisión.',
      'Cero referencias cruzadas prohibidas entre plataformas dentro de tiendas específicas (iconos de botones o menciones de tienda competidora).',
    ],
    metrics: [
      'Tasa de aprobación First-Pass en Apple, Google y Steam ≥ 95%.',
    ],
    risks: 'Rechazo en App Store o Google Play de un parche crítico por cambios en permisos de micrófono/red, SDK desactualizado o discordancia en pantalla de compras.',
    mitigationStrategies: 'Pruebas automatizadas de manifiestos (Info.plist / AndroidManifest), cuentas sandbox dedicadas y envío anticipado con colchón de 7 días antes de eventos.',
    approvalCriteria: [
      'Acta de Pre-Certificación verde firmada por Compliance QA Lead y Release Manager.',
    ],
    practicalExamples: [
      'Verificar que el botón "Restaurar Compras" en iPadOS recupera instantáneamente la Edición Deluxe y el Pase del Estrecho tras reinstalar la app en un dispositivo nuevo.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-26, PR-27) · Live Operations v1.2.5 (Transparencia monetaria).',
    ],
    crossReferences: ['QA-23', 'QA-24', 'QA-25', 'QA-32', 'QA-50'],
  },
  {
    id: 'qa_29',
    number: 29,
    code: 'QA-29',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Automatización de pruebas',
    ownerRole: 'Quality Engineering Director',
    objectives: [
      'Construir y mantener un ecosistema fiable de pruebas automatizadas sin flakiness que valide lógica, datos, guardado, economía, UI básica y rendimiento de forma continua.',
      'Multiplicar la capacidad de detección de QA liberando al equipo humano de verificaciones repetitivas.',
    ],
    responsibilities: [
      'Quality Engineering diseña frameworks en NUnit/Unity Test Framework, bots headless de simulación y runners en granja de dispositivos reales.',
      'Programación es corresponsable de mantener sus suites unitarias en verde; pruebas inestables ("Flaky Tests") se reparan en < 24h o se cuarentenan con ticket Sev-1.',
    ],
    processes: [
      'Arquitectura en 3 velocidades: Pruebas Rápidas de Commit (<15 min), Regresión Nocturna Completa en Hardware Real (4 h) y Soak Semanal (48 h).',
      'Validadores de esquemas de DataManager garantizando que los 27+ catálogos no contienen IDs duplicados, referencias rotas ni stats ilegales P2W en tienda.',
    ],
    mandatoryStandards: [
      'Tasa de falsos fallos ("Flakiness") por suite < 1%; ninguna prueba flaky permanece bloqueando merges más de 24 horas sin corrección.',
      'Todo test automatizado debe generar logs, capturas y artefactos de diagnóstico ante fallo.',
    ],
    metrics: [
      'Cobertura de código crítico (Save, Economía, Combate, Red, LiveOps) ≥ 80%.',
      'Ahorro medido en horas hombre por ciclo de regresión.',
    ],
    risks: 'Escribir scripts UI frágiles ligados a coordenadas fijas que se rompen cada semana y acaban siendo ignorados por el equipo.',
    mitigationStrategies: 'Uso estricto de IDs de automatización estables en UI, separación clara entre lógica de negocio headless y pruebas de vista.',
    approvalCriteria: [
      'Suite Smoke y DataManager Integrity corriendo estable con < 1% flakiness durante todo el ciclo.',
    ],
    practicalExamples: [
      'Validador automático nocturno recorre todas las entradas de STORE_ITEMS_CATALOG y PREMIUM_PACKS_CATALOG verificando matemáticamente que ningún objeto pagado modifica daño, velocidad o armadura.',
    ],
    bibleIntegrations: [
      'Technical Bible 1.0 (Unit/Integration) · Production Bible 1.0 (PR-41, PR-42 Automatización/CI).',
    ],
    crossReferences: ['QA-07', 'QA-13', 'QA-14', 'QA-30'],
  },
  {
    id: 'qa_30',
    number: 30,
    code: 'QA-30',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Integración continua de calidad',
    ownerRole: 'Quality Engineering Director & DevOps Director',
    objectives: [
      'Incrustar puertas automáticas de calidad (Quality Gates) en el pipeline CI/CD de forma que código defectuoso o fuera de presupuesto nunca llegue a la rama principal ni a las builds de QA manual.',
      'Garantizar feedback veloz, reproducible y accionable para cada desarrollador.',
    ],
    responsibilities: [
      'DevOps mantiene ejecutores escalables Windows, macOS (Xcode/iOS) y Linux (servidores/headless).',
      'QE administra las reglas bloqueantes de merge y los umbrales de cobertura, análisis estático y presupuesto móvil.',
    ],
    processes: [
      'Gate de Pull Request: Compilación limpia multiplataforma (PC/Android/iOS scripts) → Linters & Análisis Estático → Unit Tests & DataManager Contracts → Smoke Bot headless.',
      'Gate Nocturno: Empaquetado completo Addressables → Despliegue a Granja Física → Benchmarks PC/Tablet/Móvil + Regresión de Guardado.',
    ],
    mandatoryStandards: [
      'Regla "Red Main Bloqueante": si main rompe compilación o Quality Gate, ningún nuevo feature entra hasta su reparación o revert inmediato.',
      'Todo cambio en archivos de configuración de tienda o eventos pasa validador automático de reglas anti-P2W antes de ser aceptado.',
    ],
    metrics: [
      'Tiempo medio de señal en PR ≤ 15 minutos; disponibilidad de runners CI ≥ 99.5%.',
      'Build Verde Diaria garantizada para QA a las 09:00 hora del estudio.',
    ],
    risks: 'Colas largas de CI (> 1 hora) que tientan a los equipos a saltarse validaciones o fusionar lotes gigantes llenos de conflictos.',
    mitigationStrategies: 'Paralelización en clúster, caché distribuida de librería Unity y ejecución selectiva inteligente por módulo afectado en PR.',
    approvalCriteria: [
      '100% de los merges a ramas protegidas auditados por CI sin bypass manual injustificado.',
    ],
    practicalExamples: [
      'Un commit de Audio excede en 12 MB el límite de paquete Addressable de arranque móvil; el Quality Gate de CI bloquea el merge automáticamente indicando el clip excedido.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-42 CI/CD, Red Main) · Technical Bible 1.0 (TB-42).',
    ],
    crossReferences: ['QA-29', 'QA-31', 'QA-32'],
    diagramAscii: `
[PR Abierto] ──▶ [Build + Lint + SAST] ──▶ [Unit + DataManager Anti-P2W] ──▶ [Merge a Main]
                                                                                     │
                                                                                     ▼
[Build QA 09:00] ◀── [Soak + Farm PC/Tablet/Móvil + Perf Gate] ◀── [Empaquetado Nocturno]
`.trim(),
  },
  {
    id: 'qa_31',
    number: 31,
    code: 'QA-31',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Gestión de builds',
    ownerRole: 'Release Manager & DevOps Director',
    objectives: [
      'Asegurar trazabilidad absoluta, determinismo e inmutabilidad desde el código fuente hasta cada binario distribuido internamente o publicado en tiendas.',
      'Eliminar errores humanos como empaquetar assets de desarrollo, llaves de debug o símbolos perdidos.',
    ],
    responsibilities: [
      'DevOps asegura entornos herméticos reproducibles con versiones fijadas de Unity 6 LTS, SDKs de plataformas y herramientas de firma.',
      'Release Manager cataloga, promueve o revoca artefactos bajo nomenclatura oficial `REL_<VER>_<PLAT>_<BUILD>`.',
    ],
    processes: [
      'Promoción de artefacto único ("Build Once, Promote Many"): el mismo paquete compilado y firmado en CI pasa por QA Interno → Staging/PTR → Producción sin recompilar tras certificación.',
      'Archivado automático de símbolos de depuración (PDB/dSYM/mapping.txt) por cada build generada para decodificar cualquier crash real en campo.',
    ],
    mandatoryStandards: [
      'Prohibido distribuir a QA o tiendas builds compiladas en máquinas locales de desarrolladores ("Zero Local Builds").',
      'Toda build Release desactiva cheats de debug, elimina etiquetas `[TEMP_VO]` y firma con certificados gestionados en HSM/Vault.',
    ],
    metrics: [
      '100% de crashes en campo simbolizados automáticamente.',
      'Tiempo completo de generación + firma de build multiplataforma ≤ 55 minutos.',
    ],
    risks: 'Recompilar manualmente una RC tras pequeña corrección introduciendo discrepancias respecto a lo probado, o perder archivos de símbolos imposibilitando investigar crashes de producción.',
    mitigationStrategies: 'Firmado estricto únicamente en servidores aislados de Release y bloqueo de subida a tiendas si faltan símbolos en repositorio de crashes.',
    approvalCriteria: [
      'Manifiesto de artefacto verificando hash SHA-256, símbolos archivados y ausencia de flags de desarrollo.',
    ],
    practicalExamples: [
      'Al recibirse un crash iOS desde Ring 1 (Canary 5%), el sistema cruza el UUID binario con los `.dSYM` archivados automáticamente por `REL_1.0.2_IOS_B4910` revelando la línea exacta en 10 segundos.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-27, PR-42, PR-50 REL_) · Technical Bible 1.0.',
    ],
    crossReferences: ['QA-30', 'QA-32', 'QA-33', 'QA-34'],
  },
  {
    id: 'qa_32',
    number: 32,
    code: 'QA-32',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Release Management',
    ownerRole: 'Release Manager',
    objectives: [
      'Orquestar cada lanzamiento mayor, expansión, temporada o hotfix mediante un proceso predecible, auditable y libre de improvisación.',
      'Sincronizar dependencias entre backend, CDNs de Addressables, tiendas PC/Móvil, notas de parche y soporte.',
    ],
    responsibilities: [
      'Release Manager preside la reunión de Go/No-Go antes de cada envío o apertura de anillo.',
      'Production, QA, Backend y Community firman explícitamente sus casillas en el Release Readiness Checklist.',
    ],
    processes: [
      'Calendario estándar de releases: Parches Menores/Balanceo planificados quincenalmente; Temporadas cada 12 semanas; Expansiones anuales tras ≥ 14 días en PTR; Hotfixes bajo demanda ante Sev-0/Sev-1.',
      'Regla de "No Friday Deploys": prohibido lanzar parches no críticos ni cambios de base de datos en viernes o víspera de festivos del estudio.',
    ],
    mandatoryStandards: [
      'Ningún release sale sin: (1) Sign-off QA, (2) Plan de Rollback probado en Staging, (3) Notas de versión localizadas listas, (4) Runbook de monitorización abierto.',
      'Ventanas incompatibles entre cliente y servidor requieren aviso previo en UI y periodo de gracia ordenado cuando aplique.',
    ],
    metrics: [
      'Tasa de éxito de releases sin hotfix de emergencia en las 72h posteriores ≥ 94%.',
    ],
    risks: 'Desincronización entre tienda móvil aún propagándose en CDN y servidores ya actualizados rechazando conexiones legítimas de jugadores.',
    mitigationStrategies: 'Soporte de doble versión ("N / N-1 Protocol Compatibility Window") durante las primeras 24h de propagación de tiendas móviles.',
    approvalCriteria: [
      'Acta oficial Go/No-Go firmada sin votos de veto pendientes.',
    ],
    practicalExamples: [
      'Durante el despliegue de la Temporada 2, servidor soporta temporalmente clientes 1.0.x en transición y clientes 1.1.0 mientras Apple y Google completan propagación global sin expulsar a jugadores en sesión.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-26 a PR-32) · MASTER INDEX 1.0 (Control de versiones MAJOR.MINOR).',
    ],
    crossReferences: ['QA-28', 'QA-31', 'QA-33', 'QA-34', 'QA-42'],
  },
  {
    id: 'qa_33',
    number: 33,
    code: 'QA-33',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Despliegues progresivos',
    ownerRole: 'Release Manager & DevOps Director',
    objectives: [
      'Limitar el radio de explosión ("Blast Radius") de cualquier defecto imprevisto mediante liberación gradual por anillos (Ring 0 → Ring 1 → Ring 2 → Ring 3).',
      'Combinar Feature Flags de servidor, Canary Releases y Phased Rollouts en Apple App Store / Google Play.',
    ],
    responsibilities: [
      'DevOps implementa conmutadores dinámicos ("Feature Flags") y enrutamiento Canary en microservicios y CDN.',
      'Release Manager supervisa las ventanas de observación ("Bake Windows") entre anillos decidiendo promoción, pausa o aborto.',
    ],
    processes: [
      'Secuencia obligatoria de anillos según `LIVEOPS_DEPLOYMENT_RINGS`: Ring 0 Interno (24h) → Ring 1 PTR / Canary 5% (48h / 14d exp.) → Ring 2 Regional 25% (24h) → Ring 3 Global 100%.',
      'Separación entre "Despliegue de Código" (Dark Launch silencioso) y "Activación de Funcionalidad" (encendido progresivo por Feature Flag).',
    ],
    mandatoryStandards: [
      'Ningún cambio de arquitectura de red, guardado o economía puede saltar directamente de interno a 100% global sin paso por Canary.',
      'Cada anillo define métricas numéricas automáticas de aborto antes de iniciarse.',
    ],
    metrics: [
      '% de incidentes críticos contenidos en Ring 0 o Ring 1 antes de afectar > 5% de jugadores ≥ 90%.',
    ],
    risks: 'Activar una funcionalidad simultáneamente para millones de jugadores y descubrir un crash en un modelo concreto de teléfono o un bucle de base de datos.',
    mitigationStrategies: 'Pausa instantánea de Phased Release en App Store/Google Play + apagado inmediato de Feature Flag en servidor.',
    approvalCriteria: [
      'Telemetría en verde sostenida durante todo el Bake Window del anillo anterior antes de ampliar al siguiente.',
    ],
    practicalExamples: [
      'Al activar la nueva rotación de eventos en Ring 1 (5%), se detecta un pico de latencia en consultas de inventario en dispositivos iOS antiguos; se pausa inmediatamente antes de tocar el 95% restante.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-30 Dark Launch) · Technical Bible 1.0 (Telemetry & Feature Flags).',
    ],
    crossReferences: ['QA-31', 'QA-32', 'QA-34', 'QA-35'],
    diagramAscii: `
[Ring 0: Estudio <0.1%] ──(24h OK)──▶ [Ring 1: PTR / Canary 5%] ──(48h OK)──▶ [Ring 2: Regional 25%] ──(24h OK)──▶ [Ring 3: Global 100%]
          │                                     │                                     │
          └────────────── Auto-Abort / Feature Flag Off / Kill Switch ────────────────┘
`.trim(),
  },
  {
    id: 'qa_34',
    number: 34,
    code: 'QA-34',
    partId: 'qa_part_3_automation_release_rollouts',
    title: 'Rollback y recuperación',
    ownerRole: 'DevOps Director & Release Manager',
    objectives: [
      'Asegurar que cada despliegue en servidor, configuración remota, catálogo económico o actualización de cliente pueda revertirse limpia y rápidamente sin corromper datos escritos durante el intervalo defectuoso.',
      'Practicar el rollback rutinariamente antes de necesitarlo en crisis reales.',
    ],
    responsibilities: [
      'DevOps garantiza despliegues Blue/Green o versiones inmutables de contenedores con conmutación en < 3 minutos.',
      'Backend Lead exige migraciones de base de datos estrictamente retrocompatibles ("Expand-and-Contract Pattern") para poder bajar versión de aplicación sin perder esquema.',
    ],
    processes: [
      'Clasificación de reversión en 3 niveles: (1) Kill Switch de Feature Flag/Economía (< 15 seg), (2) Rollback de Servidor/CDN Blue-Green (< 5 min), (3) Cliente Móvil/PC ("Forward Rollback / Emergency Patch + Bloqueo de tienda phased").',
      'Prueba obligatoria de ejecución de rollback completo en Staging como parte del cierre de cada expansión anual.',
    ],
    mandatoryStandards: [
      'Prohibido desplegar cambios destructivos de esquema de base de datos ("DROP COLUMN" directo) en el mismo despliegue que introduce código nuevo.',
      'Todo Kill Switch probado en Staging antes de subir a producción.',
    ],
    metrics: [
      'Tiempo objetivo de reversión de configuración/feature: ≤ 30 segundos.',
      'Tiempo objetivo de reversión de microservicio Blue/Green: ≤ 5 minutos.',
    ],
    risks: 'Intentar revertir un servidor tras haber escrito registros con formato incompatible nuevo, bloqueando el arranque de la versión anterior y forzando caída extendida.',
    mitigationStrategies: 'Patrón obligatorio Expand-and-Contract en dos despliegues separados + snapshots previos verificados.',
    approvalCriteria: [
      'Simulacro de rollback exitoso adjunto a cada Release Ticket mayor.',
    ],
    practicalExamples: [
      'Un bug en la tasa de recompensas de Navidad rompe límites tras Ring 1; en 20 segundos Live Ops acciona el Kill Switch del evento manteniendo el juego estable mientras se prepara corrección.',
    ],
    bibleIntegrations: [
      'Production Bible 1.0 (PR-29 Kill Switch) · Technical Bible 1.0 (Persistencia y versión de esquema).',
    ],
    crossReferences: ['QA-21', 'QA-32', 'QA-33', 'QA-40', 'QA-45', 'QA-50'],
  },
];
