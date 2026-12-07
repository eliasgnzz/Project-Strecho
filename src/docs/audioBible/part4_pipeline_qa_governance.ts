import {
  AudioBibleChapter,
  AudioDecisionRecord,
  AudioGlossaryTerm,
  AudioNamingConvention,
} from './types';

export const AU_CHAPTERS_PART_4: readonly AudioBibleChapter[] = [
  {
    id: 'au_45',
    number: 45,
    code: 'AU-45',
    partId: 'au_part_7_optimization_pipeline',
    title: 'Pipeline de producción de audio',
    ownerRole: 'Audio Lead & Audio Producer',
    objectives: [
      'Estandarizar el flujo completo desde el diseño conceptual y la grabación de campo en el Estrecho hasta el empaquetado final multiplataforma en Unity 6 LTS (`TB-43`).',
      'Eliminar entregas ad-hoc asegurando nomenclatura estricta, control de sonoridad (`LUFS`), metadatos de evento y revisión cruzada antes de integrar en rama principal.',
    ],
    artisticIntent:
      'Capturar la textura acústica auténtica del Mediterráneo y los materiales reales (cal, chapa naval, roca caliza, pino) antes de recurrir a librerías sintéticas.',
    emotionalIntent:
      'Que cada activo sonoro conserve organicidad humana y física, evitando la frialdad estéril de sonidos genéricos de stock.',
    mandatoryRules: [
      'Toda grabación de campo o foley se captura a 96 kHz / 24-bit WAV sin compresión para archivo maestro (`Master Vault`), exportándose a bancos de motor según perfil de plataforma (`AU-42..44`).',
      'Ningún asset entra en el proyecto sin prefijo normalizado (`MUS_`, `AMB_`, `SFX_`, `FOLEY_`, `WPN_`, `VEH_`, `VO_`, `RAD_`, `UI_`) ni revisión previa de nivel (`Peak <= -3.0 dBFS` en fuentes crudas).',
      'Las líneas de diálogo narrativo y radio requieren guion aprobado por `PE-NB-1.0`, hoja de metadatos emocionales y pase de reducción de sibilancia/ruido antes del empaquetado.',
    ],
    qualityStandards: [
      '0 clips sin metadatos de variación, distancia máxima o bus destino en el repositorio del proyecto.',
      'Revisión semanal conjunta entre Audio Lead, Narrative Director y Technical Audio Director previo al corte de build.',
    ],
    gameplayIntegration:
      'Asegura que armas, vehículos y alertas nuevas lleguen a producción con curvas de atenuación y prioridad verificadas (`GDB-33`).',
    narrativeIntegration:
      'Alinea calendario de sesiones de voz y radio con el bloqueo de guion de `NB-40` y los eventos de `Live Ops v1.2.5`.',
    artIntegration:
      'Sincroniza la entrega de bancos sonoros con el bloque de animación y acabado de biomas/materiales en `AB-47`.',
    technicalIntegration:
      'Integra validación automática de bancos en el pipeline CI/CD definido en `TB-43` antes de generar artefactos PC/Tablet/Móvil.',
    gdbDependencies: ['GDB-33', 'GDB-42'],
    tbDependencies: ['TB-31', 'TB-42', 'TB-43'],
    abDependencies: ['AB-47', 'AB-49'],
    nbDependencies: ['NB-40', 'NB-44'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Production Bible', 'QA Bible'],
    risks: 'Cuellos de botella al final del sprint por grabar voces antes de cerrar diseño de misión o importar WAV pesados sin perfiles de compresión móvil.',
    mitigationStrategies: 'Uso de placeholder TTS etiquetado `[TEMP_VO]` durante prototipado (`NB-40`) y validador automático en commit que bloquea WAV sin preset de compresión.',
    approvalCriteria: [
      'Auditoria de repositorio con 100% de assets conformes a nomenclatura y presupuestos de banco por plataforma.',
    ],
    practicalExamples: [
      'Para un nuevo motor fueraborda: (1) Ficha mecánica GDB -> (2) Grabación multipista en embarcación real -> (3) Edición de bucles RPM en DAW -> (4) Asignación en EventBus/Middleware -> (5) Test móvil de 32 voces.',
    ],
    crossReferences: ['AU-42', 'AU-43', 'AU-44', 'AU-46', 'AU-47', 'AU-50'],
    diagramAscii: `[ Diseño GDB/NB ] -> [ Campo / Foley 96k/24b ] -> [ DAW Edit & LUFS ]\n       |                                                   |\n       v                                                   v\n[ Metadatos Bus/Prioridad ] -> [ Middleware Banks ] -> [ CI/CD Presupuesto PC/Móvil ]`,
  },
  {
    id: 'au_46',
    number: 46,
    code: 'AU-46',
    partId: 'au_part_7_optimization_pipeline',
    title: 'Herramientas, middleware e integración con Unity 6 LTS',
    ownerRole: 'Technical Audio Director & Audio Systems Architect',
    objectives: [
      'Definir el contrato exacto entre el motor de juego (`AudioManager`, `EventBus`, `DataManager` en `TB-04`, `TB-05`, `TB-31`) y el middleware de audio en Unity 6 LTS.',
      'Mantener cero acoplamiento directo de audio en scripts de gameplay: los sistemas emiten eventos de dominio y el subsistema de audio resuelve pistas, buses y parámetros `RTPC`.',
    ],
    artisticIntent:
      'Dar al equipo creativo control total sobre curvas de mezcla, crossfades y espacialización sin obligar a recompilar código C# por cada ajuste artístico.',
    emotionalIntent:
      'Que las transiciones emocionales (calma -> amenaza -> combate -> clímax) sucedan con precisión de milisegundos gracias a parámetros continuos del mundo.',
    mandatoryRules: [
      'El middleware estándar recomendado sobre Unity 6 LTS (`FMOD Studio` / `Wwise` o puente nativo `AudioMixer + Addressables`) se alimenta exclusivamente vía `AudioManager` suscrito a `EventManager` (`TB-05`).',
      'El prototipo ejecutable actual garantiza paridad conceptual mediante 5 buses base (`master`, `music`, `sfx`, `voice`, `ambient`) y síntesis Web Audio en tiempo real para UI y combate (`AU-30`).',
      'Todo banco de audio regional o de evento estacional se carga de forma asíncrona mediante `Addressables` vinculado al streaming de sectores `400x400m` (`TB-08`, `TB-31`).',
    ],
    qualityStandards: [
      '0 llamadas directas a `AudioSource.Play()` dispersas fuera de `AudioManager` / `AudioSpatialEmitter`.',
      'Liberación completa de bancos de sector descargado en < 500ms tras cruzar el umbral de streaming.',
    ],
    gameplayIntegration:
      'Escucha eventos de `CombatManager`, `VehicleManager`, `BuildingManager` y `QuestManager` (`TB-20..25`, `GDB-33`).',
    narrativeIntegration:
      'Recibe triggers de línea dialogada, frecuencia `144.8 MHz` y estados de reputación desde `QuestManager` y `FactionEconomyManager` (`NB-30`, `NB-32`).',
    artIntegration:
      'Sincroniza eventos de animación (`AnimEvents`) de pisadas, recargas y partículas VFX definidas en `AB-40` y `AB-42`.',
    technicalIntegration:
      'Cumple estrictamente los contratos de ciclo de vida `ISystem` (`SystemInitPhase.PLATFORM`) descritos en `TB-03` y `TB-31`.',
    gdbDependencies: ['GDB-33', 'GDB-34'],
    tbDependencies: ['TB-03', 'TB-04', 'TB-05', 'TB-08', 'TB-31'],
    abDependencies: ['AB-40', 'AB-42'],
    nbDependencies: ['NB-30', 'NB-32', 'NB-40'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Desincronización entre eventos del motor y nombres de eventos en bancos del middleware causando sonidos mudos silenciosos.',
    mitigationStrategies: 'Generación automática de constantes tipadas (`AudioEventCatalog`) verificadas contra `DataManager` en tiempo de compilación.',
    approvalCriteria: [
      'Verificación de flujo desacoplado EventBus -> AudioManager y carga/descarga limpia de Addressables sin memory leaks en sesiones de 2 horas.',
    ],
    practicalExamples: [
      '`WeatherManager` actualiza el parámetro global `RTPC_WindIntensity (0.0..1.0)` y `RTPC_SeaState (1..8)`; el bus `Ambient` modula oleaje, lona y viento sin lógica extra en C#.',
    ],
    crossReferences: ['AU-24', 'AU-30', 'AU-42', 'AU-44', 'AU-45', 'AU-47'],
    diagramAscii: `[ Gameplay / Weather / AI / Quest ] --(EventBus & RTPC)--> [ AudioManager (ISystem) ]\n                                                                   |\n        +----------------------------------------------------------+\n        v                                                          v\n[ 10 Dynamic Mix Buses (LUFS/Ducking) ]               [ Addressables Regional Banks ]\n        |                                                          |\n        +--------------------------> [ PC / Tablet / Mobile Output ]`,
  },
  {
    id: 'au_47',
    number: 47,
    code: 'AU-47',
    partId: 'au_part_7_optimization_pipeline',
    title: 'QA de audio y métricas de calidad',
    ownerRole: 'Audio QA Lead & Technical Audio Director',
    objectives: [
      'Establecer puertas objetivas de validación sonora (telemetría acústica + pruebas ciegas de oído humano) obligatorias antes de certificar cualquier parche o expansión.',
    ],
    artisticIntent:
      'Preservar la claridad elegante de la mezcla frente a la acumulación natural de capas durante meses de desarrollo.',
    emotionalIntent:
      'Que ni un error de volumen, corte abrupto ni silencio involuntario saque al jugador de la atmósfera del Estrecho.',
    mandatoryRules: [
      'Métricas bloqueantes de certificación: True Peak global <= `-1.0 dBTP`; Sonoridad integrada `-24 LUFS (+/- 1.5)` en PC/Auriculares y `-16 LUFS (+/- 1.5)` en perfil Altavoz Móvil.',
      'Prueba obligatoria "Ojos Cerrados": 5 testers deben identificar correctamente las 8 regiones y distinguir las 7 facciones únicamente por su paisaje sonoro y radio en menos de 12 segundos.',
      'Cero pops o clicks digitales en cortes de loops, carga de sectores o cambios de estado del motor (`MAIN_MENU` <-> `LOADING` <-> `IN_GAME` <-> `PAUSED`).',
    ],
    qualityStandards: [
      'Voice Count pico <= 32 voces físicas en Móvil, <= 48 en Tablet, <= 96 en PC.',
      'CPU del hilo de audio <= 5% en Móvil y <= 3.5% en PC durante tiroteo de 12 entidades bajo Temporal de Levante.',
    ],
    gameplayIntegration:
      'Valida lectura inequívoca de disparos, pasos enemigos, alarmas y señales de accesibilidad (`GDB-33`, `GDB-34`).',
    narrativeIntegration:
      'Audita sincronía labial/subtítulos, volumen parejo entre actores y emisión intacta de boletines `144.8 MHz` (`NB-30`, `NB-40`).',
    artIntegration:
      'Verifica correspondencia exacta entre material visual PBR (`AB-10`), clima (`AB-24`) e indicador visual sonoro en UI (`AB-35`).',
    technicalIntegration:
      'Ejecuta profiler automatizado integrado en la batería de QA técnico de `TB-44`.',
    gdbDependencies: ['GDB-33', 'GDB-34', 'GDB-42'],
    tbDependencies: ['TB-29', 'TB-30', 'TB-31', 'TB-44'],
    abDependencies: ['AB-10', 'AB-24', 'AB-35'],
    nbDependencies: ['NB-30', 'NB-40'],
    affectedBiblesOnChange: ['QA Bible', 'PE-TB-1.0', 'PE-MI-1.0'],
    risks: 'Regresiones silenciosas de volumen introducidas al añadir armas cosméticas o eventos estacionales tardíos.',
    mitigationStrategies: 'Bot automatizado en build nocturna que reproduce secuencia estándar de 3 minutos en Puerto Bahía y falla el pipeline si se desvía > 1.5 LUFS.',
    approvalCriteria: [
      'Informe verde de Audio QA sin defectos Severidad A/B en las tres familias de hardware (PC, Tablet, Móvil).',
    ],
    practicalExamples: [
      'Test automatizado de Temporal de Levante + diálogo crítico de Sofía Benítez: valida que el diálogo mantenga >= +6 dB sobre el viento en móvil sin disparar limitador.',
    ],
    crossReferences: ['AU-03', 'AU-30', 'AU-41', 'AU-42', 'AU-44', 'AU-46'],
  },
  {
    id: 'au_48',
    number: 48,
    code: 'AU-48',
    partId: 'au_part_8_liveops_governance',
    title: 'Evolución sonora durante cinco años de Live Operations',
    ownerRole: 'Audio Director & Live Ops Music Lead',
    objectives: [
      'Planificar el crecimiento sonoro progresivo del universo desde el Lanzamiento Base hasta el Año 5 (`Live Ops v1.2.5`, `NB-47`, `TB-50`) sin degradar el peso base ni la identidad original.',
    ],
    artisticIntent:
      'Expandir la paleta sonora hacia nuevos biomas (acantilados de Gibraltar, pistas aéreas abandonadas, islotes oceánicos y cumbres de La Sierra) conservando el ADN mediterráneo.',
    emotionalIntent:
      'Que el jugador veterano sienta cómo el Estrecho evoluciona, cicatriza y abre horizontes cada año sin perder su alma original.',
    mandatoryRules: [
      'Año 1 (Expansión Gibraltar): introduce cámara caliza profunda de túneles (`RT60 2.4s`), viento de altura, ecos metálicos de compuertas y variaciones industriales del tema de El Peñón.',
      'Año 2 (Expansión Aeropuerto): incorpora resonancias inmensas de hangares de chapa (`RT60 3.2s`), viento silbando en torres de radar oxidadas y estática aeronáutica en VHF.',
      'Año 3 (Expansión Las Islas): domina el paisaje puramente oceánico 360°, acantilados batidos, grutas marinas y percusión de madera naval de Los Navegantes.',
      'Año 4 (Expansión La Sierra): introduce altitud continental, bosque de pinos/alcornoques, eco amplio de valle de montaña y tormentas eléctricas secas con truenos largos.',
      'Año 5 (Convergencia del Estrecho): evolución orquestal y electrónica madura de los leitmotivs fundacionales más programación histórica de `144.8 MHz`.',
    ],
    qualityStandards: [
      'Cada expansión anual entrega su propio banco modular descargable vía `Addressables`, manteniendo el tamaño obligatorio móvil <= 450 MB para jugadores nuevos.',
    ],
    gameplayIntegration:
      'Acompaña la apertura de regiones, facciones tardías y nuevas embarcaciones de `GDB-38` y `Live Ops v1.2.5`.',
    narrativeIntegration:
      'Traduce acústicamente los arcos de los Años 1 a 5 definidos en `NB-47` y la evolución de la radio comunitaria.',
    artIntegration:
      'Refleja el paso estacional y arquitectónico de cada nueva región definida en `AB-47` y `AB-48`.',
    technicalIntegration:
      'Respeta el ciclo de descarga modular y retrocompatibilidad de snapshots y eventos de `TB-50`.',
    gdbDependencies: ['GDB-38', 'GDB-39'],
    tbDependencies: ['TB-31', 'TB-45', 'TB-50'],
    abDependencies: ['AB-47', 'AB-48'],
    nbDependencies: ['NB-47', 'NB-48'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-NB-1.0', 'Production Bible'],
    risks: 'Inflación descontrolada del almacenamiento en móviles al acumular 5 años de bancos WAV/Opus o ruptura de mezclas antiguas.',
    mitigationStrategies: 'Bancos por expansión descargables bajo demanda (`On-Demand DLC Audio`) y congelación de buses base bajo pruebas de regresión `AU-47`.',
    approvalCriteria: [
      'Validación de huella de disco por expansión y audición de continuidad estilística con los capítulos `AU-04` y `AU-05`.',
    ],
    practicalExamples: [
      'En Año 4 (La Sierra), el tema principal `MOT-01` cambia el chapoteo de puerto por viola cálida y brisa en pinos altos sin perder la tonalidad original en Re menor dórico.',
    ],
    crossReferences: ['AU-05', 'AU-14', 'AU-15', 'AU-16', 'AU-44', 'AU-49'],
  },
  {
    id: 'au_49',
    number: 49,
    code: 'AU-49',
    partId: 'au_part_8_liveops_governance',
    title: 'Registro de decisiones de audio (ADR) y matriz de trazabilidad con todas las Biblias',
    ownerRole: 'Audio Director & Comité de Revisión de Biblias',
    objectives: [
      'Consolidar los 8 Registros de Decisión de Audio (`ADR-AUD-001` a `ADR-AUD-008`) con carácter vinculante y su matriz de trazabilidad cruzada bajo `MASTER INDEX 1.0 (PE-MI-1.0)`.',
    ],
    artisticIntent:
      'Blindar las decisiones fundacionales (paridad anti-P2W, radio libre de DMCA, mezcla dinámica por amenazas) contra erosiones futuras.',
    emotionalIntent:
      'Dar tranquilidad creativa y operativa al equipo: todos saben por qué existe cada regla y a qué Biblia consultar ante dudas.',
    mandatoryRules: [
      'La `AUDIO BIBLE 1.0 (PE-AU-1.0)` ocupa oficialmente el **Rango de Precedencia #5** dentro de `PE-MI-1.0`: está subordinada a `PE-GDB-1.0 (#1)`, `PE-TB-1.0 (#2)`, `PE-AB-1.0 (#3)` y `PE-NB-1.0 (#4)`.',
      'Toda modificación sobre un capítulo aprobado o ADR de audio exige completar los 5 pasos del Comité de Revisión de Biblias (Justificación, Impacto, Revisión Cruzada, Validación, Historial).',
      'Queda prohibido aprobar packs cosméticos de tienda o vehículos cuyo perfil acústico reduzca la detectabilidad táctica respecto al arma o vehículo estándar (`ADR-AUD-006`).',
    ],
    qualityStandards: [
      '100% de los 50 capítulos (`AU-01`–`AU-50`) trazados bidireccionalmente con capítulos concretos de GDB, TB, AB y NB.',
    ],
    gameplayIntegration:
      'Sincroniza reglas de combate justo, vehículos, accesibilidad y eventos mundiales con `GDB-01..44`.',
    narrativeIntegration:
      'Mantiene cohesión con el canon de las 7 facciones, 8 regiones, 50 misiones y frecuencia `144.8 MHz` (`NB-01..50`).',
    artIntegration:
      'Coordina materiales físicos, biomas, clima, HUD accesible y VFX con `AB-01..50`.',
    technicalIntegration:
      'Se alinea con la arquitectura Unity 6 LTS, buses, EventBus, móvil/PC y CI/CD de `TB-01..50`.',
    gdbDependencies: ['GDB-33', 'GDB-34', 'GDB-44'],
    tbDependencies: ['TB-31', 'TB-48', 'TB-49'],
    abDependencies: ['AB-49', 'AB-50'],
    nbDependencies: ['NB-49', 'NB-50'],
    affectedBiblesOnChange: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0'],
    risks: 'Cambios unilaterales en Audio (ej. acortar colas de disparo o reescribir boletines de radio) que rompan equilibrio PvP o lore oficial.',
    mitigationStrategies: 'Auditoría automatizada de dependencias cruzadas y bloqueo editorial hasta obtener firma de Design, Tech, Art y Narrative Leads.',
    approvalCriteria: [
      'Aprobación formal del Comité de Revisión de Biblias y reflejo inmediato en `MASTER INDEX 1.0`.',
    ],
    practicalExamples: [
      'Si un arma de Temporada 4 quiere introducir un silenciador cosmético, `ADR-AUD-006` y GDB/TB bloquean el cambio de radio audible: cambia el timbre metálico, jamás los metros de detección.',
    ],
    crossReferences: ['AU-01', 'AU-02', 'AU-30', 'AU-34', 'AU-48', 'AU-50'],
    diagramAscii: `ORDEN DE PRECEDENCIA (PE-MI-1.0):\n[1] GDB 1.0  -->  [2] TB 1.0  -->  [3] AB 1.0  -->  [4] NB 1.0\n                                                         |\n                                                         v\n  [5] AUDIO BIBLE 1.0 (PE-AU-1.0)  ==>  [6] Production / [7] QA / [8] Studio`,
  },
  {
    id: 'au_50',
    number: 50,
    code: 'AU-50',
    partId: 'au_part_8_liveops_governance',
    title: 'Apéndices, glosario técnico-musical y referencias cruzadas',
    ownerRole: 'Audio Director & Technical Audio Director',
    objectives: [
      'Entregar al equipo de desarrollo las convenciones oficiales de nomenclatura (`AUDIO_NAMING_CONVENTIONS`), el glosario técnico-musical unificado (`AUDIO_GLOSSARY`) y las referencias cruzadas maestras entre las cinco Biblias aprobadas.',
    ],
    artisticIntent:
      'Unificar el vocabulario entre compositores, diseñadores de sonido, ingenieros de DSP, guionistas y QA para eliminar ambigüedades.',
    emotionalIntent:
      'Construir una obra colectiva coherente donde cualquier miembro nuevo hable el mismo idioma sonoro desde su primer día.',
    mandatoryRules: [
      'Todas las carpetas, bancos, eventos y archivos maestros de `PROJECT ESTRECHO` deben respetar estrictamente los 9 prefijos de nomenclatura de este apéndice.',
      'El glosario técnico-musical de `PE-AU-1.0` es la referencia única para definir conceptos como `LUFS`, `RTPC`, `Sidechain Ducking`, `Vertical Layering`, `Audio Portal` y `Protected Slots`.',
    ],
    qualityStandards: [
      '100% de correspondencia entre la documentación Markdown (`/AUDIO_BIBLE.md`), el registro en `DataManager` (`audio_bible`) y el visor interactivo in-app.',
    ],
    gameplayIntegration:
      'Sirve de guía rápida de consulta para diseñadores al pedir nuevos eventos de sonido o radio (`GDB-33`, `GDB-34`).',
    narrativeIntegration:
      'Conecta códigos `VO_` y `RAD_` directamente con IDs de misión `M-01..50` y facciones de `PE-NB-1.0`.',
    artIntegration:
      'Empareja prefijos de materiales y biomas sonoros con la nomenclatura de `AB-50`.',
    technicalIntegration:
      'Sincroniza rutas de `Addressables` y tablas de `DataManager` con `TB-49` y `TB-50`.',
    gdbDependencies: ['GDB-44'],
    tbDependencies: ['TB-49', 'TB-50'],
    abDependencies: ['AB-50'],
    nbDependencies: ['NB-50'],
    affectedBiblesOnChange: ['PE-MI-1.0', 'Studio Manual'],
    risks: 'Creación de carpetas duplicadas o términos ambiguos (`"bajar volumen"` vs `"ducking sidechain -4dB"`) entre estudios externos de doblaje y el equipo interno.',
    mitigationStrategies: 'Este apéndice se entrega como anexo obligatorio en todo contrato con estudios de locución, compositores externos y nuevos ingresos.',
    approvalCriteria: [
      'Verificación completa de los 50 capítulos (`AU-01..50`), 6 leitmotivs, 7 facciones, 8 regiones, 10 buses, 5 emisoras, 8 ADR-AUD, 9 prefijos y glosario.',
    ],
    practicalExamples: [
      'Un ingeniero de doblaje entrega `VO_GUARDIA_SOFIA_M12_004.wav`; el validador reconoce al instante facción, personaje, misión `M-12` y ruta destino en `Assets/Audio/VO/Guardia/`.',
    ],
    crossReferences: ['AU-01', 'AU-37', 'AU-45', 'AU-46', 'AU-49'],
  },
];

export const AUDIO_DECISION_RECORDS: readonly AudioDecisionRecord[] = [
  {
    id: 'adr_aud_001',
    title: 'ADR-AUD-001 · Sistema Musical Híbrido (Capas Verticales + Resecuenciado Horizontal)',
    status: 'OBLIGATORIA',
    context: 'Un mundo abierto dinámico requiere música capaz de responder tanto a pequeños cambios de tensión como a giros súbitos de combate o clima.',
    decision: 'Combinar vertical layering por stems sincronizados a rejilla con resecuenciado horizontal en barras musicales para transiciones entre Exploración, Tensión y Combate.',
    sonicConsequences: 'Elimina cortes bruscos al entrar o salir de tiroteos y permite variaciones por facción sin multiplicar el peso en memoria.',
    crossBibleAlignment: 'PE-GDB-1.0 (GDB-33) · PE-TB-1.0 (TB-31) · PE-NB-1.0 (NB-43)',
    relatedChapters: [8, 11, 12, 13],
  },
  {
    id: 'adr_aud_002',
    title: 'ADR-AUD-002 · Reserva de 8 Canales Protegidos en Móvil (Protected Slots)',
    status: 'OBLIGATORIA',
    context: 'Bajo el techo estricto de 32 voces físicas en teléfonos móviles (`TB-30`), la lluvia, viento y fauna podrían expulsar sonidos letales.',
    decision: 'Reservar de forma inviolable 8 canales físicos exclusivos para Diálogo Narrativo, Amenazas Cercanas, Disparos Propios/Enemigos y Pasos Hostiles.',
    sonicConsequences: 'Garantiza legibilidad táctica del 100% en cualquier tormenta o plaza densa, pasando capas ambientales secundarias a modo Virtual.',
    crossBibleAlignment: 'PE-TB-1.0 (TB-30, TB-31) · PE-GDB-1.0 (GDB-33, GDB-34)',
    relatedChapters: [30, 43, 44, 47],
  },
  {
    id: 'adr_aud_003',
    title: 'ADR-AUD-003 · Split Listener 3D para Cámara en Tercera Persona / Isométrica',
    status: 'APROBADA',
    context: 'Ubicar tanto atenuación como paneo en la cámara hace que enemigos detrás del avatar suenen más fuertes que disparos junto al personaje.',
    decision: 'Calcular la atenuación por distancia respecto al Avatar del jugador y la orientación estéreo/binaural desde el Vector de Cámara.',
    sonicConsequences: 'Lectura espacial intuitiva y coherente con el ángulo de visión sin distorsionar distancias reales de combate.',
    crossBibleAlignment: 'PE-GDB-1.0 (GDB-07, GDB-33) · PE-TB-1.0 (TB-31)',
    relatedChapters: [25, 27, 31, 32],
  },
  {
    id: 'adr_aud_004',
    title: 'ADR-AUD-004 · Radio del Mundo 100% Original e In-House Libre de DMCA',
    status: 'OBLIGATORIA',
    context: 'Creadores de contenido, streamers y preservación a largo plazo sufren bloqueos por licencias musicales comerciales caducadas.',
    decision: 'Todas las emisoras (`144.8 MHz`, Radio Caleta, Pulso Bahía, Canal Gibraltar, Onda Refugio) emiten exclusivamente composiciones originales y locución propia del estudio.',
    sonicConsequences: 'Cero riesgo de strikes DMCA para jugadores/creadores y control narrativo total sobre boletines dinámicos.',
    crossBibleAlignment: 'PE-NB-1.0 (NB-29, NB-30) · Live Ops v1.2.5',
    relatedChapters: [15, 34, 35, 36],
  },
  {
    id: 'adr_aud_005',
    title: 'ADR-AUD-005 · Compensación Psicoacústica para Altavoces de Móvil y Tablet',
    status: 'APROBADA',
    context: 'Los microaltavoces móviles no reproducen subgraves reales (< 140 Hz), dejando vacíos motores diésel, truenos y el Temporal de Levante.',
    decision: 'Aplicar perfiles automáticos por salida (`Headphones/PC`, `Tablet Speaker`, `Mobile Speaker`, `Night Mode`) con síntesis controlada de armónicos entre 150 y 320 Hz.',
    sonicConsequences: 'Conserva contundencia percibida del océano y armamento en móvil al 50% de volumen sin saturar ni distorsionar.',
    crossBibleAlignment: 'PE-TB-1.0 (TB-29, TB-30) · PE-GDB-1.0 (GDB-34)',
    relatedChapters: [30, 42, 43, 44],
  },
  {
    id: 'adr_aud_006',
    title: 'ADR-AUD-006 · Paridad Sonora Anti Pay-to-Win en Tienda y Pase del Estrecho',
    status: 'OBLIGATORIA',
    context: 'Las apariencias de armas, barcos, vehículos y música de refugio son pilares comerciales en `Live Ops v1.2.5`, con riesgo de ofrecer ventajas acústicas encubiertas.',
    decision: 'Todo cosmético o Pack Conmemorativo debe conservar idéntico radio de audibilidad, duración de alerta y perfil de sigilo que su equivalente base gratuita.',
    sonicConsequences: 'Solo varía el timbre estético o la melodía de refugio; cero armas "más silenciosas" de pago.',
    crossBibleAlignment: 'PE-GDB-1.0 (GDB-35) · Live Ops v1.2.5 · PE-AB-1.0 (AB-29)',
    relatedChapters: [15, 27, 28, 29, 49],
  },
  {
    id: 'adr_aud_007',
    title: 'ADR-AUD-007 · Contrato EventBus -> AudioManager y Puente Web Audio / Unity 6 LTS',
    status: 'OBLIGATORIA',
    context: 'Los 20 sistemas desacoplados no pueden conocer detalles de DSP, bancos ni hardware de audio.',
    decision: 'Mantener `AudioManager` (`SystemInitPhase.PLATFORM`) como único suscriptor de audio en `EventBus`, preservando los 5 buses base (`master`, `music`, `sfx`, `voice`, `ambient`) extensible a los 10 buses del middleware Unity 6.',
    sonicConsequences: 'Portabilidad limpia desde la síntesis procedimental actual hacia FMOD/Wwise sin reescribir gameplay.',
    crossBibleAlignment: 'PE-TB-1.0 (TB-03, TB-04, TB-05, TB-31)',
    relatedChapters: [30, 40, 45, 46],
  },
  {
    id: 'adr_aud_008',
    title: 'ADR-AUD-008 · Accesibilidad Sonora Dual (Downmix Mono + Indicadores Visuales Direccionales)',
    status: 'OBLIGATORIA',
    context: 'Jugadores sordos, con hipoacusia unilateral o jugando sin volumen en transporte público deben competir e interpretar peligros en igualdad de condiciones.',
    decision: 'Integrar modo Downmix Mono sin cancelación de fase, perfiles de subtítulos diferenciados (Diálogo/Radio/Entorno) y brújula acústica visual sincronizada con `UIManager` (`AB-35`).',
    sonicConsequences: 'Accesibilidad nativa auditiva y visual sin comprometer la inmersión del jugador que la desactiva.',
    crossBibleAlignment: 'PE-GDB-1.0 (GDB-34) · PE-AB-1.0 (AB-35, AB-43)',
    relatedChapters: [37, 40, 41, 47],
  },
];

export const AUDIO_NAMING_CONVENTIONS: readonly AudioNamingConvention[] = [
  {
    prefix: 'MUS_',
    category: 'Música y Stems Adaptativos',
    pattern: 'MUS_<Estado_o_Region>_<Faccion_o_Tema>_<Capa_BPM>',
    example: 'MUS_CMB_CARTEL_PULSO_PERC_128BPM.wav',
    folderPath: 'Assets/Audio/Music/<RegionOrFaction>/',
  },
  {
    prefix: 'AMB_',
    category: 'Paisajes Sonoros y Clima',
    pattern: 'AMB_<Region>_<Capa_o_Clima>_<Variante>',
    example: 'AMB_MAR_ESTRECHO_LEVANTE_BEAUFORT7_LP.wav',
    folderPath: 'Assets/Audio/Ambient/<Region>/',
  },
  {
    prefix: 'SFX_',
    category: 'Efectos de Mundo e Interacción',
    pattern: 'SFX_<Sistema>_<Objeto>_<Accion>_<Var>',
    example: 'SFX_WORLD_PUERTA_METAL_OXIDADO_ABRIR_02.wav',
    folderPath: 'Assets/Audio/SFX/<System>/',
  },
  {
    prefix: 'FOLEY_',
    category: 'Ropa, Pasos y Superficies',
    pattern: 'FOLEY_<Categoria>_<Superficie_o_Material>_<Intensidad>_<Var>',
    example: 'FOLEY_PASO_PIEDRA_CALIZA_CORRER_04.wav',
    folderPath: 'Assets/Audio/Foley/<Category>/',
  },
  {
    prefix: 'WPN_',
    category: 'Armamento y Balística',
    pattern: 'WPN_<Familia>_<Arma>_<Evento>_<Distancia>',
    example: 'WPN_RIFLE_TACTICO_DISPARO_LEJANO_01.wav',
    folderPath: 'Assets/Audio/Weapons/<WeaponId>/',
  },
  {
    prefix: 'VEH_',
    category: 'Vehículos Terrestres y Embarcaciones',
    pattern: 'VEH_<Tipo>_<Modelo>_<Capa_o_RPM>',
    example: 'VEH_BARCO_PATRULLERA_MOTOR_2400RPM_LP.wav',
    folderPath: 'Assets/Audio/Vehicles/<VehicleId>/',
  },
  {
    prefix: 'VO_',
    category: 'Voces, Doblaje y NPCs Dinámicos',
    pattern: 'VO_<Faccion>_<Personaje>_<Mision_o_Contexto>_<Linea>',
    example: 'VO_GUARDIA_SOFIA_M12_004.wav',
    folderPath: 'Assets/Audio/VO/<Locale>/<Faction>/',
  },
  {
    prefix: 'RAD_',
    category: 'Radio del Mundo y Frecuencia 144.8 MHz',
    pattern: 'RAD_<Emisora>_<Segmento_o_Boletin>_<Id>',
    example: 'RAD_1448_BOLETIN_LEVANTE_ALERTA_02.wav',
    folderPath: 'Assets/Audio/Radio/<StationId>/',
  },
  {
    prefix: 'UI_',
    category: 'Interfaz, HUD y Señales de Accesibilidad',
    pattern: 'UI_<Contexto>_<Accion_o_Alerta>_<Variante>',
    example: 'UI_MENU_CONFIRM_BRASS_01.wav',
    folderPath: 'Assets/Audio/UI/',
  },
];

export const AUDIO_GLOSSARY: readonly AudioGlossaryTerm[] = [
  {
    id: 'au_gl_01',
    term: 'LUFS (Loudness Units Full Scale)',
    discipline: 'Mix & QA',
    definition: 'Estándar psicoacústico de medición de sonoridad percibida. PROJECT ESTRECHO fija -24 LUFS en PC/Auriculares y -16 LUFS en perfil Altavoz Móvil.',
    relatedChapters: [30, 42, 44, 47],
  },
  {
    id: 'au_gl_02',
    term: 'dBTP (True Peak Decibels)',
    discipline: 'Mix & QA',
    definition: 'Medición de pico real incluyendo picos intermuestra tras reconstrucción analógica. Límite duro del juego fijado en -1.0 dBTP para evitar clipping en cualquier DAC.',
    relatedChapters: [30, 44, 47],
  },
  {
    id: 'au_gl_03',
    term: 'RTPC (Real-Time Parameter Control)',
    discipline: 'Ingeniería de Audio',
    definition: 'Variable continua enviada desde el motor (`intensidad_viento`, `estado_mar`, `salud_jugador`, `rpm_motor`) que modula en tiempo real filtros, volumen o capas en el middleware.',
    relatedChapters: [8, 24, 28, 46],
  },
  {
    id: 'au_gl_04',
    term: 'Sidechain Ducking',
    discipline: 'Mix & QA',
    definition: 'Reducción automática y suave del volumen de un bus secundario (música o ambiente) cuando entra señal prioritaria en el bus rector (diálogo, radio o disparo cercano).',
    relatedChapters: [30, 34, 37, 41],
  },
  {
    id: 'au_gl_05',
    term: 'Vertical Layering (Capas Verticales)',
    discipline: 'Música Adaptativa',
    definition: 'Técnica donde varios stems musicales sincronizados suenan en paralelo y entran o salen mediante volumen/filtro según el nivel de tensión sin cambiar de compás.',
    relatedChapters: [8, 11, 12, 13],
  },
  {
    id: 'au_gl_06',
    term: 'Horizontal Resequencing',
    discipline: 'Música Adaptativa',
    definition: 'Salto cuantizado al siguiente pulso o compás hacia un bloque musical distinto (ej. de Exploración a Asalto o Clímax) usando puentes de transición armónica.',
    relatedChapters: [8, 10, 11, 14],
  },
  {
    id: 'au_gl_07',
    term: 'Virtual Voice (Voz Virtual)',
    discipline: 'Ingeniería de Audio',
    definition: 'Emisor sonoro cuya posición y tiempo de reproducción siguen calculándose en lógica con coste casi nulo, pero cuyo DSP permanece apagado mientras exceda el límite de voces físicas.',
    relatedChapters: [30, 43, 44],
  },
  {
    id: 'au_gl_08',
    term: 'Protected Slots (Canales Protegidos)',
    discipline: 'Ingeniería de Audio',
    definition: 'Reserva estricta de 8 voces físicas en dispositivos móviles destinada exclusivamente a Voz, Disparos y Amenazas cercanas para impedir que el entorno las silencie.',
    relatedChapters: [30, 44, 47],
  },
  {
    id: 'au_gl_09',
    term: 'Audio Portal & Oclusión Acústica',
    discipline: 'Diseño Sonoro',
    definition: 'Abertura geométrica (puerta, ventana, escotilla, boca de túnel) por donde se propaga y filtra el sonido entre dos zonas con reverberaciones distintas.',
    relatedChapters: [23, 31, 32],
  },
  {
    id: 'au_gl_10',
    term: 'RT60 (Tiempo de Reverberación)',
    discipline: 'Diseño Sonoro',
    definition: 'Tiempo que tarda una reflexión acústica en decaer 60 dB: ~0.6s en callejones de Nueva Ceuta, ~2.4s en cavernas de Gibraltar y ~3.2s en hangares portuarios.',
    relatedChapters: [16, 18, 23, 32],
  },
  {
    id: 'au_gl_11',
    term: 'HRTF Binaural',
    discipline: 'Ingeniería de Audio',
    definition: 'Función de transferencia relacionada con la cabeza que simula elevación, distancia y posición trasera 360° en auriculares estéreo estándar.',
    relatedChapters: [31, 41, 42],
  },
  {
    id: 'au_gl_12',
    term: 'Leitmotiv',
    discipline: 'Música Adaptativa',
    definition: 'Célula melódica o tímbrica identificable ligada a un lugar, facción o personaje (`MOT-01`–`MOT-06`) capaz de mutar de tono entre calma, duda y tragedia.',
    relatedChapters: [5, 7, 10, 15],
  },
  {
    id: 'au_gl_13',
    term: 'SFU Spatial Proximity Voice',
    discipline: 'Voz y Radio',
    definition: 'Enrutado de chat de voz multijugador a través de Selective Forwarding Unit que espacializa en 3D la voz del jugador cercano y conmuta a filtro VHF a larga distancia.',
    relatedChapters: [33, 44, 46],
  },
];
