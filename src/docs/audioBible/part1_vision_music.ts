import {
  AudioBibleChapter,
  AudioBiblePartMeta,
  AudioDocumentControl,
  FactionSonicIdentity,
  MusicalLeitmotifSpec,
} from './types';

export const AU_DOCUMENT_CONTROL: AudioDocumentControl = {
  documentId: 'PE-AU-1.0',
  title: 'PROJECT ESTRECHO — AUDIO BIBLE 1.0 (Biblia Maestra de Identidad Sonora)',
  subtitle: 'Dirección Sonora, Música Adaptativa, Paisajes Acústicos, Radio, Voz, Mezcla 3D e Ingeniería Unity 6 LTS',
  version: '1.0',
  status: 'APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)',
  precedenceRank: 'Precedencia Oficial #5 (Subordinada a GDB #1, TB #2, AB #3 y NB #4)',
  releaseDate: '2026-12-04',
  authoringRoles: [
    'Audio Director',
    'Audio Lead',
    'Principal Sound Designer',
    'Music Director',
    'Dialogue Director',
    'Voice Director',
    'Technical Audio Director',
    'Audio Systems Architect',
  ],
  masterReferences: [
    'MASTER INDEX 1.0 (PE-MI-1.0)',
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Narrative Bible 1.0 (PE-NB-1.0)',
    'Live Operations Master Plan v1.2.5',
  ],
  coreSonicPhilosophy: [
    'El sonido cuenta historias.',
    'El silencio también comunica.',
    'Cada región debe poder reconocerse con los ojos cerrados.',
    'Cada facción debe poseer una identidad sonora propia.',
    'Cada personaje principal debe tener una firma acústica.',
    'El mundo nunca debe sentirse artificialmente silencioso.',
    'La música debe acompañar la emoción, nunca sustituirla.',
    'El audio debe mejorar la jugabilidad además de la inmersión.',
    'El sonido debe ser accesible para todos los jugadores.',
  ],
  committeeGovernanceRules: [
    'PRECEDENCIA MASTER INDEX (PE-MI-1.0): Ningún banco de audio, pista musical ni línea de voz puede contradecir las mecánicas de PE-GDB-1.0 (#1), presupuestos CPU/RAM de PE-TB-1.0 (#2), tono realista de PE-AB-1.0 (#3) ni hechos/facciones de PE-NB-1.0 (#4).',
    'TRAZABILIDAD TOTAL: Cada capítulo (`AU-01`–`AU-50`) declara dependencias exactas con `GDB`, `TB`, `AB` y `NB`, además de su tabla de Biblias afectadas ante cambios.',
    'COHERENCIA MULTIPLATAFORMA: Toda mezcla, cadena DSP y sistema adaptativo debe validar simultáneamente en monitores de PC/Consola, altavoces estéreo de Tablet y microaltavoces/auriculares de Teléfono Móvil.',
  ],
  revisionHistory: [
    {
      version: '0.1 – 0.4',
      date: '2026-Q1 – Q2',
      authorRole: 'Technical Audio Director',
      summary: 'Implementación inicial de AudioManager Web Audio en motor base: buses master/music/sfx/voice/ambient y síntesis procedimental de UI/Armas.',
      affectedBibles: ['PE-TB-1.0', 'PE-MI-1.0'],
    },
    {
      version: '0.8',
      date: '2026-Q3',
      authorRole: 'Audio Director & Music Director',
      summary: 'Integración de frecuencia 144.8 MHz, audio de vehículos terrestres/marítimos, clima Levante y categoría Música para Refugios en Live Ops v1.2.5.',
      affectedBibles: ['Live Ops v1.2.5', 'PE-NB-1.0'],
    },
    {
      version: '1.0',
      date: '2026-12-04',
      authorRole: 'Audio Director / Audio Systems Architect',
      summary: 'Publicación oficial completa de AUDIO BIBLE 1.0 (`PE-AU-1.0`): 50 capítulos exhaustivos, leitmotivs, 7 facciones, 8 regiones, buses dinámicos, chat espacial, pipeline Unity 6 LTS, 8 ADR-AUD y trazabilidad completa.',
      affectedBibles: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'QA Bible'],
    },
  ],
};

export const AUDIO_BIBLE_PARTS: readonly AudioBiblePartMeta[] = [
  { id: 'au_part_1_vision_identity', numeral: 'Parte I', title: 'Visión, Filosofía e Identidad Acústica', chapterRange: 'Capítulos 1–4' },
  { id: 'au_part_2_music_adaptive', numeral: 'Parte II', title: 'Dirección Musical, Leitmotivs y Música Adaptativa', chapterRange: 'Capítulos 5–15' },
  { id: 'au_part_3_world_soundscapes', numeral: 'Parte III', title: 'Paisajes Sonoros de Regiones, Mar, Fauna e Interiores', chapterRange: 'Capítulos 16–24' },
  { id: 'au_part_4_foley_combat_vehicles', numeral: 'Parte IV', title: 'Interacción, Foley, Armas, Vehículos y Embarcaciones', chapterRange: 'Capítulos 25–29' },
  { id: 'au_part_5_mix_spatial_comms', numeral: 'Parte V', title: 'Mezcla Dinámica, Audio 3D, Acústica y Chat Espacial', chapterRange: 'Capítulos 30–33' },
  { id: 'au_part_6_radio_voice_ui', numeral: 'Parte VI', title: 'Radio del Mundo, Doblaje, NPCs, UI y Accesibilidad', chapterRange: 'Capítulos 34–41' },
  { id: 'au_part_7_optimization_pipeline', numeral: 'Parte VII', title: 'Optimización Multiplataforma, Pipeline, Unity 6 y QA', chapterRange: 'Capítulos 42–47' },
  { id: 'au_part_8_liveops_governance', numeral: 'Parte VIII', title: 'Evolución 5 Años, ADRs, Trazabilidad y Glosario', chapterRange: 'Capítulos 48–50' },
];

export const MUSICAL_LEITMOTIFS: readonly MusicalLeitmotifSpec[] = [
  {
    id: 'mot_estrecho',
    code: 'MOT-01',
    subject: 'Tema Principal del Estrecho ("Horizonte Salino")',
    tonalCenter: 'Re menor dórico (Dorian)',
    instrumentation: 'Guitarra acústica española con cuerdas de nailon apagadas, violonchelo solista con arco cercano, laúd mediterráneo y dron analógico cálido.',
    emotionalArc: 'De la soledad de las dos orillas separadas por la niebla hacia una melancolía resiliente y luminosa.',
    adaptiveVariations: 'Solo guitarra íntima al amanecer; orquestación completa en el clímax de M-49 y Epílogo M-50.',
  },
  {
    id: 'mot_hermandad',
    code: 'MOT-02',
    subject: 'Hermandad del Faro & Dra. Elena Soria',
    tonalCenter: 'Sol mayor con novena añadida (sus2/add9)',
    instrumentation: 'Piano fieltro íntimo, clarinete bajo cálido y armónicos de viola.',
    emotionalArc: 'Calidez humana fatigada, esperanza clínica en medio del racionamiento.',
    adaptiveVariations: 'Motivo de 4 notas ascendentes usado en dispensarios, refugios seguros y escenas médicas de Elena.',
  },
  {
    id: 'mot_guardia',
    code: 'MOT-03',
    subject: 'Guardia del Estrecho & Comandante Mateo Varga',
    tonalCenter: 'Do menor severo (C minor)',
    instrumentation: 'Contrabajos en staccato medido, timbal apagado, metales graves con sordina y tic metálico de reloj naval.',
    emotionalArc: 'Orden férreo, peso burocrático y aislamiento del deber bajo presión.',
    adaptiveVariations: 'Pulso lento marcial en controles portuarios; tensión percusiva opresiva en purgas o bloqueos.',
  },
  {
    id: 'mot_cartel',
    code: 'MOT-04',
    subject: 'Cartel de la Bruma & Darío Benítez',
    tonalCenter: 'Mi menor frigio (Phrygian)',
    instrumentation: 'Mandola metálica raspada, bajo eléctrico fretless, percusión de bidones/madera y armónica seca.',
    emotionalArc: 'Astucia callejera, peligro imprevisible y melancolía del contrabandista atrapado.',
    adaptiveVariations: 'Groove sincopado en mercados negros y puentes; tensión fría en emboscadas sobre niebla.',
  },
  {
    id: 'mot_1448',
    code: 'MOT-05',
    subject: 'Misterio 144.8 MHz & Dr. Tomás Galván',
    tonalCenter: 'Atonalidad modal suspendida + pulso sinusoidal de radio VHF',
    instrumentation: 'Sintetizador modular filtrado en banda estrecha, cristalófono, arpa preparada y eco de sonar marino.',
    emotionalArc: 'Intriga fría, desconfianza científica y revelación de verdades ocultas bajo el mar.',
    adaptiveVariations: 'Se entreteje sutilmente cada vez que el jugador descifra cajas negras o entra en búnkeres del Consorcio.',
  },
  {
    id: 'mot_levante',
    code: 'MOT-06',
    subject: 'La Naturaleza del Estrecho (Levante y Sierra)',
    tonalCenter: 'La menor eólico',
    instrumentation: 'Flauta de caña grave, percusión de marco (pandero/bendir), cuerdas en sul tasto aireado.',
    emotionalArc: 'Grandeza indómita del viento, mareas y bosque frente a la fragilidad humana.',
    adaptiveVariations: 'Acompaña travesías largas por Pinar de la Niebla, Islas y temporales sin saturar al viento real.',
  },
];

export const FACTION_SONIC_IDENTITIES: readonly FactionSonicIdentity[] = [
  {
    id: 'fs_hermandad',
    faction: 'Hermandad del Faro',
    sonicPalette: 'Acústica cálida: madera, cristal clínico, piano fieltro y balizas mecánicas estables.',
    percussionAndRhythm: 'Pulsos lentos y regulares (60–72 BPM), nunca agresivos.',
    foleyAndRadioSignature: 'Chasquido limpio de radio VHF civil, campanillas de puerta de enfermería y hervidores en refugios.',
    combatStinger: 'Acorde grave contenido de chelo + advertencia firme de voz sin histeria.',
  },
  {
    id: 'fs_guardia',
    faction: 'Guardia del Estrecho',
    sonicPalette: 'Acero frío, transmisores militares encriptados, sirenas portuarias lejanas y botas sincronizadas.',
    percussionAndRhythm: 'Compases binarios estrictos (4/4, 96 BPM) con caja seca.',
    foleyAndRadioSignature: 'Beep PTT agudo doble (`roger beep`), crujido de chaleco táctico balístico y megafonía filtrada.',
    combatStinger: 'Golpe metálico seco + metales graves descendentes.',
  },
  {
    id: 'fs_cartel',
    faction: 'Cartel de la Bruma',
    sonicPalette: 'Motores fueraborda trucados, cuerdas pulsadas rasposas, vidrio, cadenas y dialecto portuario rápido.',
    percussionAndRhythm: 'Ritmos irregulares sincopados (5/8 o 7/8 en persecuciones).',
    foleyAndRadioSignature: 'Walkies analógicos baratos con ruido de estática y silbidos tácticos entre vigías.',
    combatStinger: 'Riff rápido de mandola + impacto de tambor metálico.',
  },
  {
    id: 'fs_cofradia',
    faction: 'Cofradía de Armadores (Nueva Ceuta)',
    sonicPalette: 'Campanas de bronce, sirenas de vapor pesquero, madera crujiente de cascos y voces de lonja.',
    percussionAndRhythm: 'Cadencia de remo y oleaje (6/8 balanceado).',
    foleyAndRadioSignature: 'Frecuencia abierta de pescadores con avisos de mareas y pregones de mercado.',
    combatStinger: 'Bocina grave de remolcador + trémolo de cuerdas bajas.',
  },
  {
    id: 'fs_consorcio',
    faction: 'Consorcio Técnico del Aeropuerto',
    sonicPalette: 'Zumbido eléctrico de radares, turbinas auxiliares, tonos digitales estériles y síntesis limpia.',
    percussionAndRhythm: 'Polirritmia electrónica mínima tipo metrónomo de laboratorio.',
    foleyAndRadioSignature: 'Portadoras digitales encriptadas (`Frecuencia 144.8`) y pitidos de tarjetas de acceso.',
    combatStinger: 'Alarma armónica bitonal estéril + subgrave pulsado.',
  },
  {
    id: 'fs_vigilantes',
    faction: 'Vigilantes del Peñón (Gibraltar)',
    sonicPalette: 'Ecos cavernosos de piedra caliza, compuertas hidráulicas pesadas y metales resonantes.',
    percussionAndRhythm: 'Compás contenido de guardia subterránea con silencios largos.',
    foleyAndRadioSignature: 'Repeticiones de radio rebotadas en túneles con reverberación metálica corta.',
    combatStinger: 'Golpe de compuerta hidráulica + acorde grave cerrado.',
  },
  {
    id: 'fs_sierra',
    faction: 'Hijos de la Sierra',
    sonicPalette: 'Agua corriente, viento en pinos, hierro forjado, campanas de ganado lejanas y madera seca.',
    percussionAndRhythm: 'Percusión orgánica de troncos y pandero lento (64–84 BPM).',
    foleyAndRadioSignature: 'Señales por bocina acústica de montaña y radios de onda corta alimentadas por dinamo.',
    combatStinger: 'Cuerda tensa de arco + golpe seco de madera y piedra.',
  },
];

export const AU_CHAPTERS_PART_1: readonly AudioBibleChapter[] = [
  {
    id: 'au_01',
    number: 1,
    code: 'AU-01',
    partId: 'au_part_1_vision_identity',
    title: 'Visión sonora',
    ownerRole: 'Audio Director',
    objectives: [
      'Construir la arquitectura sensorial que convierte al Estrecho en un ecosistema vivo reconocible sin ver la pantalla.',
      'Consolidar un sonido adulto, táctil y costero-mediterráneo donde cada sonido cumpla simultáneamente función narrativa y utilidad táctica.',
    ],
    artisticIntent:
      'El audio de PROJECT ESTRECHO rehúye la grandilocuencia artificial de película de catástrofes; abraza el realismo físico de la sal, el hierro oxidado, la radio VHF y la respiración humana en el viento.',
    emotionalIntent:
      'Transmitir soledad vigilante al cruzar la niebla, calidez compartida alrededor de una hoguera portuaria y tensión seca cuando la radio cruje a medianoche.',
    mandatoryRules: [
      'Regla de doble propósito: ningún efecto sonoro costoso se mezcla sin aportar inmersión emocional o información espacial/táctica útil.',
      'Prohibido saturar las frecuencias medias (1–3 kHz) donde habitan las voces humanas y el chat de proximidad.',
    ],
    qualityStandards: [
      'Cumplimiento estricto del estándar dinámico ITU-R BS.1770 / LUFS `-24 LUFS` (Home Cinema) y `-16 LUFS` (Móvil/Portátil).',
    ],
    gameplayIntegration:
      'Permite detectar dirección de disparos, paso sobre charcos o cristales, estado de infección por respiración y proximidad de embarcaciones (`GDB-33`).',
    narrativeIntegration:
      'Refleja en tiempo real el ánimo del Estrecho mediante radio `144.8 MHz`, grabaciones y leitmotivs psicológicos (`NB-29`, `NB-30`).',
    artIntegration:
      'Equivalente sonoro exacto del lema visual "Sal, Cal, Hierro y Faro" establecido en `AB-04`.',
    technicalIntegration:
      'Ejecutado sobre arquitectura modular de buses en `AudioManager` y middleware Unity 6 LTS (`TB-31`).',
    gdbDependencies: ['GDB-01', 'GDB-02', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-31'],
    abDependencies: ['AB-01', 'AB-04'],
    nbDependencies: ['NB-01', 'NB-05'],
    affectedBiblesOnChange: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Muro sonoro constante que cause fatiga auditiva en sesiones de más de 90 minutos.',
    mitigationStrategies: 'Gestión estricta de silencio relativo, ventanas dinámicas y prioridad inteligente de voces.',
    approvalCriteria: [
      'Prueba ciega de 15 minutos con testers logrando identificar bioma, clima y amenazas solo por oído.',
    ],
    practicalExamples: [
      'Al acercarte de noche al Muelle Pesquero, primero oyes la campana de boya lejana, luego el motor diésel de un generador al ralentí y finalmente la guitarra apagada saliendo de una ventana cerrada.',
    ],
    crossReferences: ['AU-02', 'AU-04', 'AU-30', 'AU-49'],
  },
  {
    id: 'au_02',
    number: 2,
    code: 'AU-02',
    partId: 'au_part_1_vision_identity',
    title: 'Filosofía de audio',
    ownerRole: 'Audio Director & Audio Lead',
    objectives: [
      'Operacionalizar los nueve principios de la filosofía sonora del proyecto en reglas de mezcla, composición y scripting.',
    ],
    artisticIntent:
      'Tratar el silencio como un instrumento activo con tanto peso dramático como una explosión o un acorde de chelo.',
    emotionalIntent:
      'Generar respeto por el espacio físico: cuando la música calla antes de una emboscada, la subida sutil del viento y el crujido de botas disparan la atención del jugador.',
    mandatoryRules: [
      'El silencio nunca es "nada": siempre persiste un suelo ambiental coherente (`room tone` de `-54 dBFS` mínimo) para que el mundo jamás parezca roto o artificialmente mudo.',
      'La música acompaña la emoción vivida, jamás dicta artificialmente lo que el jugador debe sentir si no corresponde a la acción.',
    ],
    qualityStandards: [
      'Auditoría de espectro y rango dinámico mínimo de 18 LU en perfil PC.',
    ],
    gameplayIntegration:
      'Sube legibilidad de señales críticas (`empty`, `reload`, alertas de Coloso, radar de embarcación) bajando música automáticamente durante eventos críticos (`GDB-33`).',
    narrativeIntegration:
      'Respeto absoluto por las pausas dramáticas y subtexto actoral (`NB-40`, `NB-42`, `NB-43`).',
    artIntegration:
      'Complementa la contención visual anti-slop y ausencia de ruido visual gratuito (`AB-01`, `AB-48`).',
    technicalIntegration:
      'Implementado mediante snapshots paramétricos y límites de concurrencia en `TB-31`.',
    gdbDependencies: ['GDB-02', 'GDB-06', 'GDB-33'],
    tbDependencies: ['TB-31'],
    abDependencies: ['AB-01', 'AB-48'],
    nbDependencies: ['NB-02', 'NB-40', 'NB-42'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'PE-GDB-1.0'],
    risks: 'Sobre-música constante durante exploración libre convirtiendo la experiencia en ruido de fondo.',
    mitigationStrategies: 'Regla 60/40: al menos el 40% del tiempo de exploración libre prioriza paisaje sonoro natural sin música activa.',
    approvalCriteria: [
      'Validación de curvas de densidad musical y silencio orgánico en sesiones de 1 hora.',
    ],
    practicalExamples: [
      'Durante una negociación tensa con Darío Benítez en el Puente, la música se desvanece por completo dejando únicamente el viento entre los tirantes metálicos y las olas abajo.',
    ],
    crossReferences: ['AU-01', 'AU-03', 'AU-08', 'AU-30'],
  },
  {
    id: 'au_03',
    number: 3,
    code: 'AU-03',
    partId: 'au_part_1_vision_identity',
    title: 'Objetivos del diseño sonoro',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Garantizar retroalimentación inmediata en menos de 20ms ante acciones del jugador (disparo, bloqueo, crafteo, construcción, navegación).',
      'Construir una biblioteca sonora orgánica grabada con materiales reales del entorno marítimo e industrial.',
    ],
    artisticIntent:
      'Evitar librerías genéricas de "Hollywood blockbuster" gastadas; grabar golpes de bidones oxidados, estachas de amarre tensándose, portones de hojalata y madera húmeda.',
    emotionalIntent:
      'Hacer que cada objeto fabricado o arma empuñada transmita peso, desgaste mecánico e historia real.',
    mandatoryRules: [
      'Mínimo 4 variaciones de ronda (`Random Container`) con micro-modulación de pitch (±4%) y volumen (±1.5 dB) para todo sonido repetitivo (pasos, disparos, impactos, recolección).',
    ],
    qualityStandards: [
      'Cero efecto "ametralladora" (repetición idéntica audible) en animaciones cíclicas o fuego automático.',
    ],
    gameplayIntegration:
      'Cada arma y herramienta de `WEAPONS_CATALOG` / `ITEMS_CATALOG` posee un timbre mecánico único reconocible al instante (`GDB-16`, `GDB-17`).',
    narrativeIntegration:
      'Los sonidos de mecanismos viejos reflejan la cronología de dos años desde el Día Cero (`NB-06`).',
    artIntegration:
      'Sincronizado al fotograma con los estados de desgaste PBR (`AB-10`, `AB-11`, `AB-40`).',
    technicalIntegration:
      'Eventos ligeros en `AudioManager` sin asignaciones de heap ni latencia en bucle principal (`TB-30`, `TB-31`).',
    gdbDependencies: ['GDB-13', 'GDB-16', 'GDB-17', 'GDB-33'],
    tbDependencies: ['TB-17', 'TB-30', 'TB-31'],
    abDependencies: ['AB-10', 'AB-11', 'AB-40'],
    nbDependencies: ['NB-06', 'NB-26'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Desincronización entre animación/Foley al variar framerate entre PC 120fps y Móvil 30fps.',
    mitigationStrategies: 'Disparadores por evento normalizado de animación (`AnimationEvent`) en Unity 6 LTS.',
    approvalCriteria: [
      'Auditoría fotograma a fotograma en disparos, recargas y pasos de personaje sobre 6 superficies.',
    ],
    practicalExamples: [
      'Al quedar 3 balas en el cargador del rifle de asalto, la mezcla añade gradualmente un clic metálico de muelle más seco anticipando el estado `empty`.',
    ],
    crossReferences: ['AU-25', 'AU-26', 'AU-27', 'AU-46'],
  },
  {
    id: 'au_04',
    number: 4,
    code: 'AU-04',
    partId: 'au_part_1_vision_identity',
    title: 'Identidad acústica de PROJECT ESTRECHO',
    ownerRole: 'Audio Director & Music Director',
    objectives: [
      'Sintetizar el ADN sonoro irrepetible del Estrecho: la fusión entre el mundo acústico mediterráneo-atlántico y el tejido electromagnético de la radio analógica.',
    ],
    artisticIntent:
      'Toda la paleta —desde el stinger de misión hasta el sonido del mar— comparte una firma armónica coherente: calidez de madera y cuerda frente a frialdad de metal salino y ondas VHF.',
    emotionalIntent:
      'Que en los primeros 5 segundos de audio un jugador identifique inmediatamente que está dentro de PROJECT ESTRECHO.',
    mandatoryRules: [
      'Cero sintetizadores EDM agresivos, bajos dubstep ni estridencias futuristas de ciencia ficción.',
    ],
    qualityStandards: [
      'Firma acústica verificable entre menú principal, radio `144.8 MHz`, temas musicales y UI.',
    ],
    gameplayIntegration:
      'Unifica transiciones entre menú principal, juego abierto y eventos globales sin saltos estilísticos (`GDB-33`, `GDB-34`).',
    narrativeIntegration:
      'Ancla auditivamente los temas de frontera, paso marítimo y supervivencia humana (`NB-04`, `NB-05`).',
    artIntegration:
      'Complementa la arquitectura de cal blanca, acero portuario y luz ámbar de `AB-04` y `AB-08`.',
    technicalIntegration:
      'Plantillas maestras de masterización y perfiles de reverberación compartidos en el middleware (`TB-31`).',
    gdbDependencies: ['GDB-01', 'GDB-33', 'GDB-34'],
    tbDependencies: ['TB-31'],
    abDependencies: ['AB-04', 'AB-08'],
    nbDependencies: ['NB-04', 'NB-05', 'NB-12'],
    affectedBiblesOnChange: ['PE-MI-1.0', 'Marketing/Trailers'],
    risks: 'Pérdida de identidad al contratar múltiples compositores o estudios externos en futuras expansiones.',
    mitigationStrategies: 'Entrega obligatoria de guía de estilo y librería de stems de referencia de `PE-AU-1.0`.',
    approvalCriteria: [
      'Consistencia verificada de timbre entre tema principal, UI y paisajes de los 4 sectores base.',
    ],
    practicalExamples: [
      'El tema del menú principal arranca con el murmullo real del oleaje filtrado pasando sin corte al acorde Re menor dórico en guitarra española apagada y un eco lejano de baliza VHF.',
    ],
    diagramAscii:
      '[EJE ORGÁNICO MEDITERRÁNEO]                [EJE ELECTRO-PORTUARIO EN CRISIS]\n' +
      ' Guitarra nailon · Chelo · Madera   <===>   Radio VHF 144.8 · Hierro · Sonar\n' +
      ' Viento Levante · Gaviotas · Agua           Generadores · Boyas · Sirenas',
    crossReferences: ['AU-05', 'AU-06', 'AU-07', 'AU-34'],
  },
  {
    id: 'au_05',
    number: 5,
    code: 'AU-05',
    partId: 'au_part_2_music_adaptive',
    title: 'Dirección musical',
    ownerRole: 'Music Director',
    objectives: [
      'Establecer el rol dramático de la música: contener la emoción, ampliar la escala del mar y evitar la sobrecarga orquestal genérica.',
    ],
    artisticIntent:
      'Orquesta de cámara íntima reforzada por instrumentos del entorno (guitarra española, laúd, piano preparado, percusión de marco) y electrónica analógica sutil.',
    emotionalIntent:
      'Sensibilidad melancólica pero firme: el Estrecho sufre, pero su gente resiste con dignidad.',
    mandatoryRules: [
      'Prohibidas fanfarrias heroicas triunfales tipo fantasía o superhéroes incluso al completar misiones mayores.',
      'Toda pieza escrita debe entregar stems aislados compatibles con remezcla interactiva.',
    ],
    qualityStandards: [
      'Grabación real de instrumentos solistas principales (cuerdas y guitarras) para aportar micro-imperfecciones humanas imposibles en librerías MIDI puras.',
    ],
    gameplayIntegration:
      'Responde al nivel de amenaza, clima, región y progreso narrativo sin distraer de pasos o disparos (`GDB-21`, `GDB-33`).',
    narrativeIntegration:
      'Apoya directamente los puntos de inflexión de `Las Voces del Estrecho` (`NB-21`, `NB-22`).',
    artIntegration:
      'Refleja la calidez ámbar de refugios vs el azul salino de las noches abiertas (`AB-08`, `AB-23`).',
    technicalIntegration:
      'Streaming optimizado por capas musicales en Ogg Vorbis / Opus dentro del presupuesto RAM de `TB-31`.',
    gdbDependencies: ['GDB-06', 'GDB-21', 'GDB-33'],
    tbDependencies: ['TB-30', 'TB-31'],
    abDependencies: ['AB-08', 'AB-23'],
    nbDependencies: ['NB-03', 'NB-21'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Marketing'],
    risks: 'Música demasiado invasiva que tape pistas tácticas o diálogos de radio.',
    mitigationStrategies: 'Curva de ducking automático `-6 dB` en medias frecuencias cuando hablan NPCs o suena `144.8 MHz`.',
    approvalCriteria: [
      'Aprobación de pistas piloto en mezcla simultánea con diálogos, lluvia y combate.',
    ],
    practicalExamples: [
      'Tras completar `M-50`, en lugar de trompetas triunfales, el chelo y la guitarra interpretan el tema principal en tono mayor contenido mientras amanece sobre el muelle.',
    ],
    crossReferences: ['AU-06', 'AU-07', 'AU-08', 'AU-10'],
  },
  {
    id: 'au_06',
    number: 6,
    code: 'AU-06',
    partId: 'au_part_2_music_adaptive',
    title: 'Lenguaje musical',
    ownerRole: 'Music Director',
    objectives: [
      'Codificar las escalas, armonías, tempos, tímbricas y reglas de producción que todos los compositores del proyecto deben obedecer.',
    ],
    artisticIntent:
      'Coherencia interválica basada en modos Dórico, Eólico y Frigio (sin caer en estereotipos turísticos flamencos ni orientalismos clichés), con preferencia por quintas abiertas, intervalos de cuarta y disonancias suaves de segunda.',
    emotionalIntent:
      'Crear una sonoridad inconfundiblemente meridional, sobria y contemporánea.',
    mandatoryRules: [
      'Prohibido usar palmas estereotipadas, castañuelas ni melodías exóticas forzadas; la raíz cultural se expresa mediante timbre (madera, nailon, pandero grave) y cadencia modal contenida.',
    ],
    qualityStandards: [
      'Guía armónica de referencia entregada con afinación estándar `A = 440 Hz`, rango dinámico controlado y plantillas de reverberación comunes.',
    ],
    gameplayIntegration:
      'Los tiempos (`60`, `72`, `96`, `120 BPM`) facilitan transiciones musicales en compás exacto (`Beat Sync` / `Bar Sync` `TB-31`).',
    narrativeIntegration:
      'Asigna centros tonales y timbres propios a cada orilla, facción y misterio (`NB-13`, `NB-15`).',
    artIntegration:
      'Comparte la honestidad de materiales naturales vs acero industrial de `AB-09` y `AB-10`.',
    technicalIntegration:
      'Cuantización rítmica limpia en rejilla de middleware para crossfades sin saltos armónicos.',
    gdbDependencies: ['GDB-33'],
    tbDependencies: ['TB-31'],
    abDependencies: ['AB-09', 'AB-10'],
    nbDependencies: ['NB-05', 'NB-13'],
    affectedBiblesOnChange: ['Audio Design', 'Localization/Marketing'],
    risks: 'Caer en clichés folclóricos que rompan el tono dramático de supervivencia seria.',
    mitigationStrategies: 'Revisión temprana de maquetas MIDI/acústicas por Music Director y Narrative Director.',
    approvalCriteria: [
      'Cero temas aprobados fuera de la paleta instrumental y modal autorizada.',
    ],
    practicalExamples: [
      'Un motivo de guitarra española tocado con púa de fieltro en modo Dórico transmite inmediatamente la costa del Estrecho sin necesidad de escalas exóticas obvias.',
    ],
    crossReferences: ['AU-05', 'AU-07', 'AU-08', 'AU-09'],
  },
  {
    id: 'au_07',
    number: 7,
    code: 'AU-07',
    partId: 'au_part_2_music_adaptive',
    title: 'Leitmotivs y temas musicales',
    ownerRole: 'Music Director & Narrative Director',
    objectives: [
      'Establecer los seis leitmotivs maestros (`MOT-01` a `MOT-06`) vinculados al Estrecho, las facciones, el misterio `144.8 MHz` y los personajes centrales.',
    ],
    artisticIntent:
      'Utilizar células melódicas cortas de 3 a 6 notas capaces de transformarse armónicamente (tiernas en piano, amenazantes en contrabajo, desnudas en armónica) según la evolución del personaje.',
    emotionalIntent:
      'Construir memoria emocional a largo plazo: cuando el motivo de Elena suena fracturado en `M-36`, el jugador siente el peligro antes de leer una sola línea.',
    mandatoryRules: [
      'Cada tema de personaje o facción debe mantener su perfil melódico reconocible incluso cuando cambia de modo mayor a menor o reduce su instrumentación.',
    ],
    qualityStandards: [
      'Partituras guía y grabaciones limpias de cada leitmotiv archivadas en el repositorio central del estudio.',
    ],
    gameplayIntegration:
      'Se disparan al entrar en bastiones de facción, dialogar con líderes o alcanzar puntos críticos de misión (`GDB-25`, `GDB-26`).',
    narrativeIntegration:
      'Espejo musical exacto de `CHARACTER_DOSSIERS` y `NB-19` (Evolución psicológica de personajes).',
    artIntegration:
      'Dialoga con la codificación de siluetas y colores identitarios de `AB-28`.',
    technicalIntegration:
      'Indexados por estado en `MusicDirectorState` con prioridad frente a loops genéricos (`TB-18`, `TB-31`).',
    gdbDependencies: ['GDB-25', 'GDB-26', 'GDB-33'],
    tbDependencies: ['TB-18', 'TB-31'],
    abDependencies: ['AB-26', 'AB-28'],
    nbDependencies: ['NB-13', 'NB-15', 'NB-17', 'NB-19'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Marketing'],
    risks: 'Sobreutilizar leitmotivs hasta volverlos repetitivos cada vez que hablas con un mercader.',
    mitigationStrategies: 'Cooldown de repetición y reserva de tema completo para hitos narrativos reales (`Stinger` sutil en visitas normales).',
    approvalCriteria: [
      'Test de reconocimiento: el equipo distingue los 6 leitmotivs sin etiqueta visual.',
    ],
    practicalExamples: [
      'El motivo de Mateo Varga (`MOT-03`) inicia frío y mecánico en el Acto I; en el Acto IV, si lograste humanizar su relación con Nueva Ceuta, el timbal desaparece quedando solo el chelo.',
    ],
    crossReferences: ['AU-05', 'AU-06', 'AU-10', 'AU-48'],
  },
  {
    id: 'au_08',
    number: 8,
    code: 'AU-08',
    partId: 'au_part_2_music_adaptive',
    title: 'Banda sonora adaptativa',
    ownerRole: 'Music Director & Technical Audio Director',
    objectives: [
      'Construir un sistema musical híbrido de capas verticales (`Vertical Layering`) y transiciones horizontales por compás (`Horizontal Resequencing`) sensible a 7 variables del juego.',
    ],
    artisticIntent:
      'Evitar cortes abruptos de canción al abrir combate o subir a un barco; la música respira, muta de densidad instrumental y resuelve cadencias de manera invisible.',
    emotionalIntent:
      'Fluidez hipnótica que acompaña sin costuras el paso de explorar un bosque tranquilo a huir de una jauría en la tormenta.',
    mandatoryRules: [
      'Mínimo 4 capas verticales sincronizadas por pista interactiva: Base Ambiental/Tonal, Textura Armónica, Pulso Rítmico y Melodía Principal.',
      'Ninguna transición de combate a calma puede cortar el audio en seco; debe ejecutar una cola de resolución (`Tail / Outro Stinger`) de 2 a 4 compases.',
    ],
    qualityStandards: [
      'Latencia máxima de respuesta de intensidad <= 1 compás en combate o <= 1 beat para stingers de impacto.',
    ],
    gameplayIntegration:
      'Lee parámetros en tiempo real desde `CombatManager`, `AIManager`, `WeatherManager`, `PlayerManager` y `DayNightManager` (`GDB-33`).',
    narrativeIntegration:
      'Respeta bloqueos de estado (`NarrativeLock`) para cinemáticas y momentos dramáticos (`NB-41`, `NB-44`).',
    artIntegration:
      'Sincronizado con el ritmo visual de luz y niebla de `AB-22` y `AB-23`.',
    technicalIntegration:
      'Matriz de estados alimentada por eventos tipados de `EventBus` sin polling costoso por frame (`TB-10`, `TB-31`).',
    gdbDependencies: ['GDB-20', 'GDB-21', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-16', 'TB-31'],
    abDependencies: ['AB-22', 'AB-23'],
    nbDependencies: ['NB-25', 'NB-41', 'NB-44'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    risks: 'Efecto ping-pong musical si un lobo entra y sale del radio de detección cada 3 segundos.',
    mitigationStrategies: 'Histéresis temporal mínima de 8 segundos antes de bajar del estado Combate a Tensión/Exploración.',
    approvalCriteria: [
      'Prueba automatizada de estrés alternando calma/sigilo/combate sin clicks, desfases de compás ni cortes abruptos.',
    ],
    practicalExamples: [
      'En sigilo dentro de una nave ocupada solo suena la capa 1 (subgrave + pulso apagado); al ser detectado entra en el siguiente tiempo fuerte la percusión y las cuerdas en ostinato.',
    ],
    diagramAscii:
      '[EXPLORACIÓN CALMA (L1)] --(Sospecha IA)--> [TENSIÓN/SIGILO (L1+L2)]\n' +
      '         ^                                           |\n' +
      '  (Cooldown 8s + Outro)                     (Combate Confirmado)\n' +
      '         |                                           v\n' +
      '[RESOLUCIÓN (Tail 4 bars)] <---(Fin Amenaza)--- [COMBATE ACTIVO (L1+L2+L3+L4)]',
    crossReferences: ['AU-09', 'AU-11', 'AU-12', 'AU-13'],
  },
  {
    id: 'au_09',
    number: 9,
    code: 'AU-09',
    partId: 'au_part_2_music_adaptive',
    title: 'Música dinámica por regiones',
    ownerRole: 'Music Director',
    objectives: [
      'Asignar a cada una de las ocho regiones (`NB-11`, `AB-13`–`AB-21`) una paleta instrumental propia que refuerce su geografía y tejido social sin caer en loops cansinos.',
    ],
    artisticIntent:
      'Al cruzar en coche o barco de Nueva Ceuta hacia el Pinar de la Niebla o Puerto Bahía, los instrumentos cambian suavemente antes incluso de entrar en los barrios.',
    emotionalIntent:
      'Convertir los traslados largos del mundo abierto en un viaje sensorial con sensación real de territorio y frontera.',
    mandatoryRules: [
      'Cada región cuenta con al menos 2 variaciones horarias (Día luminoso vs Noche/Niebla) integradas con `DayNightManager`.',
    ],
    qualityStandards: [
      'Crossfade territorial progresivo de 12–18 segundos sin huecos ni disonancias al cruzar fronteras entre sectores 400×400m.',
    ],
    gameplayIntegration:
      'Refuerza orientación espacial intuitiva durante navegación libre y rutas comerciales (`GDB-08`, `GDB-09`).',
    narrativeIntegration:
      'Acompaña la historia específica de las 8 regiones definidas en `EIGHT_REGIONS_LORE` (`NB-11`).',
    artIntegration:
      'Armonizado con la transición cromática regional de `AB-08` y `AB-13`–`AB-21`.',
    technicalIntegration:
      'Carga bajo demanda vía Addressables por bloque de sector en `WorldManager` (`TB-12`, `TB-30`, `TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-09', 'GDB-21'],
    tbDependencies: ['TB-12', 'TB-30', 'TB-31'],
    abDependencies: ['AB-08', 'AB-13', 'AB-14', 'AB-15', 'AB-20'],
    nbDependencies: ['NB-08', 'NB-09', 'NB-10', 'NB-11'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Retener en RAM pistas musicales de las 8 regiones a la vez saturando dispositivos móviles.',
    mitigationStrategies: 'Streaming desde disco y descarga de bancos regionales lejanos al salir de su perímetro (`AU-44`).',
    approvalCriteria: [
      'Recorrido continuo del mapa validando memoria audio constante y transiciones musicales limpias entre fronteras.',
    ],
    practicalExamples: [
      'Puerto Bahía utiliza armónicos metálicos de cuerdas frotadas y pulsos contenidos; al cruzar hacia Nueva Ceuta entra suavemente la guitarra de nailon cálida.',
    ],
    crossReferences: ['AU-08', 'AU-12', 'AU-16', 'AU-19'],
  },
  {
    id: 'au_10',
    number: 10,
    code: 'AU-10',
    partId: 'au_part_2_music_adaptive',
    title: 'Música narrativa',
    ownerRole: 'Music Director & Narrative Director',
    objectives: [
      'Acompañar las 50 misiones principales ("Las Voces del Estrecho") y arcos clave con partituras específicas sincronizadas con los giros dramáticos del guion.',
    ],
    artisticIntent:
      'Priorizar el subtexto: muchas escenas ganan el doble si la música entra cuatro segundos después de la confesión de un personaje, no mientras habla.',
    emotionalIntent:
      'Sellar en la memoria del jugador decisiones irreversibles (`M-10`, `M-20`, `M-30`, `M-40`, `M-50`).',
    mandatoryRules: [
      'Toda secuencia narrativa con música propia bloquea temporalmente la música reactiva genérica de exploración para impedir choques armónicos.',
      'Sincronización con la regla de silencio dramático antes de dilemas morales importantes.',
    ],
    qualityStandards: [
      'Puntos de edición musicales flexibles (`Loops de espera durante diálogo`) capaces de durar 15 segundos o 3 minutos según cuánto tarde el jugador en elegir respuesta.',
    ],
    gameplayIntegration:
      'Se adapta en tiempo real a decisiones tomadas en `QuestManager` y votaciones cooperativas (`GDB-26`, `NB-35`).',
    narrativeIntegration:
      'Ejecución sonora directa de la curva emocional de `NB-03`, `NB-21` y `NB-41`.',
    artIntegration:
      'Coreografiada con planos de Cinemachine y animación facial de `AB-40` (`NB-41`, `NB-42`).',
    technicalIntegration:
      'Triggers declarativos en grafos de `QuestManager` con prioridad sobre la capa sandbox (`TB-18`, `TB-31`).',
    gdbDependencies: ['GDB-23', 'GDB-26', 'GDB-33'],
    tbDependencies: ['TB-18', 'TB-31'],
    abDependencies: ['AB-40', 'AB-43'],
    nbDependencies: ['NB-03', 'NB-21', 'NB-22', 'NB-41', 'NB-44'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Localization/Cutscenes'],
    risks: 'Que la música termine prematuramente si el jugador lee lento o se entretiene en una elección difícil.',
    mitigationStrategies: 'Uso de segmentos en bucle invisible (`Hold Loops`) hasta recibir confirmación de la elección del jugador.',
    approvalCriteria: [
      'Validación conjunta de Music Director y Cinematic Director sobre los cierres de los 5 Actos.',
    ],
    practicalExamples: [
      'Durante el dilema final de `M-30`, mientras decides qué transmisión liberar en el repetidor, la música mantiene un trémolo contenido en bucle abierto; en el instante de pulsar la opción elegida resuelve al motivo correspondiente.',
    ],
    crossReferences: ['AU-07', 'AU-08', 'AU-37', 'AU-38'],
  },
  {
    id: 'au_11',
    number: 11,
    code: 'AU-11',
    partId: 'au_part_2_music_adaptive',
    title: 'Música de combate',
    ownerRole: 'Music Director & Combat Audio Lead',
    objectives: [
      'Elevar la adrenalina táctica en enfrentamientos contra humanos e infectados sin ocultar jamás información acústica vital como pasos por la espalda o recargas.',
    ],
    artisticIntent:
      'Percusión seca de madera/metal, bajos pulsantes y ostinatos de cuerda con gran claridad transitoria, dejando hueco espectral limpio en 2–5 kHz para armas y gritos tácticos.',
    emotionalIntent:
      'Urgencia enfocada y peligro real de supervivencia, nunca música heroica invencible.',
    mandatoryRules: [
      'Diferenciar musicalmente enfrentamientos contra hordas de Afectados/Colosos (tensión física errática) frente a tiroteos tácticos con Guardia o Cartel (pulso rítmico tenso).',
      'Sidechain sutil que atenúa `Music Bus` -3 dB en transitorios agudos de disparos cercanos.',
    ],
    qualityStandards: [
      '3 niveles de intensidad de combate: Escaramuza, Combate Sostenido y Jefe/Coloso o Asedio Cooperativo.',
    ],
    gameplayIntegration:
      'Informa de forma subliminal si aún quedan enemigos hostiles activos en la zona antes de bajar la guardia (`GDB-18`, `GDB-22`).',
    narrativeIntegration:
      'Incorpora sutilmente fragmentos del motivo de facción cuando luchas contra el Cartel o la Guardia (`AU-07`, `NB-13`).',
    artIntegration:
      'Sintonizado con la velocidad visual de partículas y cámara en `AB-40` y `AB-41`.',
    technicalIntegration:
      'Alimentado por contador de amenazas y distancia de `AIManager` / `CombatManager` (`TB-16`, `TB-17`, `TB-31`).',
    gdbDependencies: ['GDB-18', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-16', 'TB-17', 'TB-31'],
    abDependencies: ['AB-40', 'AB-41'],
    nbDependencies: ['NB-13', 'NB-22'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Enmascarar el sonido de aproximación de un Corredor o una granada bajo platillos orquestales ruidosos.',
    mitigationStrategies: 'Prohibición de platos/crash continuos densos y recorte EQ quirúrgico en banda de peligro táctico.',
    approvalCriteria: [
      'En pruebas de combate 4v6, los testers detectan correctamente flanqueos enemigos con música al 100%.',
    ],
    practicalExamples: [
      'Al aparecer un Coloso en `M-39`, entra un contrabajo grave frotado con colofonia áspera manteniendo el foco audible de sus pisadas.',
    ],
    crossReferences: ['AU-08', 'AU-13', 'AU-27', 'AU-30'],
  },
  {
    id: 'au_12',
    number: 12,
    code: 'AU-12',
    partId: 'au_part_2_music_adaptive',
    title: 'Música de exploración',
    ownerRole: 'Music Director',
    objectives: [
      'Acompañar largas sesiones de exploración libre, navegación y recolección respetando largos periodos de paisaje natural puro.',
    ],
    artisticIntent:
      'Viñetas breves (45–90 segundos) que brotan suavemente del silencio ambiental cuando alcanzas miradores, sales a mar abierto o caminas al amanecer, y vuelven a disolverse en el viento.',
    emotionalIntent:
      'Asombro contenido, curiosidad exploratoria y melancolía contemplativa.',
    mandatoryRules: [
      'Intervalo mínimo de descanso silencioso (`Silence Gap`) de 90 a 180 segundos entre viñetas musicales en exploración libre.',
      'Si el jugador enciende la radio de su vehículo o barco, la música extradiegética de exploración se silencia automáticamente para dejar protagonismo al dial del mundo (`AU-35`).',
    ],
    qualityStandards: [
      'Entradas y salidas en fade exponencial imperceptible (>= 4 segundos) sin romper el tono del entorno.',
    ],
    gameplayIntegration:
      'Recompensa descubrir nuevos sectores y paisajes emblemáticos sin sobrecargar las tareas de crafteo/saqueo (`GDB-08`, `GDB-09`).',
    narrativeIntegration:
      'Deja espacio mental para absorber historias ambientales y pensar en las decisiones tomadas (`NB-26`, `NB-44`).',
    artIntegration:
      'Disparado a menudo al coincidir vistas panorámicas (`Landmarks` `AB-03`) con horas doradas de `AB-23`.',
    technicalIntegration:
      'Planificador de silencios (`ExplorationCueScheduler`) integrado en `AudioManager` (`TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-09', 'GDB-21', 'GDB-33'],
    tbDependencies: ['TB-12', 'TB-31'],
    abDependencies: ['AB-03', 'AB-23'],
    nbDependencies: ['NB-26', 'NB-44'],
    affectedBiblesOnChange: ['PE-GDB-1.0'],
    risks: 'Conflicto simultáneo entre música de exploración y música diegética de radio o refugio.',
    mitigationStrategies: 'Prioridad exclusiva de fuente diegética (`Radio / Gramófono`) sobre música de exploración.',
    approvalCriteria: [
      'Sesión de 45 minutos navegando y explorando sin sensación de música intrusiva ni choque con radio vehicular.',
    ],
    practicalExamples: [
      'Al subir en calma matinal hacia el Faro de Cabo Negro por primera vez, tras 2 minutos de puro viento y gaviotas, entra una frase solitaria de violonchelo y guitarra durante 50 segundos.',
    ],
    crossReferences: ['AU-02', 'AU-09', 'AU-35', 'AU-44'],
  },
  {
    id: 'au_13',
    number: 13,
    code: 'AU-13',
    partId: 'au_part_2_music_adaptive',
    title: 'Música de tensión',
    ownerRole: 'Music Director & Sound Designer',
    objectives: [
      'Sustentar la infiltración nocturna, los interiores infectados por esporas y los momentos previos a una emboscada sin delatar falsos positivos.',
    ],
    artisticIntent:
      'Frontera borrosa entre música y diseño sonoro (`Hybrid Sound Design`): cuerdas en sul ponticello, agua resonante en bidones, zumbidos subgraves de transformador eléctrico y pausas largas.',
    emotionalIntent:
      'Alerta física contenida; sentir que alguien o algo observa desde el otro lado de la mampara o entre la niebla.',
    mandatoryRules: [
      'Prohibidos "jump scares" baratos con acordes estridentes gratuitos; la tensión debe crecer desde el espacio real.',
      'Mantener el umbral bajo `-18 dB` respecto a pasos enemigos para que el sigilo siga siendo 100% justo por oído.',
    ],
    qualityStandards: [
      'Transición suave tanto hacia Calma (si evades peligro) como hacia Combate (si eres descubierto).',
    ],
    gameplayIntegration:
      'Refleja niveles de sospecha de `AIManager` y densidad de esporas ambientales (`GDB-11`, `GDB-22`, `GDB-33`).',
    narrativeIntegration:
      'Acompaña búnkeres sellados y descubrimientos de lore oscuro (`NB-27`, `NB-28`).',
    artIntegration:
      'Emparejado con linternas, haces volumétricos y zonas oscuras de `AB-24` y `AB-33`.',
    technicalIntegration:
      'Impulsado por `StealthSuspicionLevel` en el rango `0.15–0.85` dentro de `TB-16` / `TB-31`.',
    gdbDependencies: ['GDB-11', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-16', 'TB-31'],
    abDependencies: ['AB-24', 'AB-33'],
    nbDependencies: ['NB-24', 'NB-27'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Spoilear la presencia de enemigos ocultos antes de que el jugador pueda detectarlos visual/auditivamente.',
    mitigationStrategies: 'La música de tensión solo escala tras la primera pista sensorial real (sonido enemigo o alerta cercana).',
    approvalCriteria: [
      'Pruebas de sigilo confirman que el audio ayuda a anticipar riesgo sin arruinar el elemento sorpresa legítimo.',
    ],
    practicalExamples: [
      'Al bajar con linterna al sótano húmedo del Búnker Norte, un dron armónico mínimo acompaña el eco de gotas hasta que una tabla cruje arriba.',
    ],
    crossReferences: ['AU-08', 'AU-11', 'AU-23', 'AU-32'],
  },
  {
    id: 'au_14',
    number: 14,
    code: 'AU-14',
    partId: 'au_part_2_music_adaptive',
    title: 'Música para eventos mundiales',
    ownerRole: 'Music Director & Live Ops Audio Lead',
    objectives: [
      'Dotar a cada uno de los 8 Eventos Mundiales de `Live Ops v1.2.5` (`Temporal de Levante`, `Festival del Puerto`, `Operación Gibraltar`, `Carnaval de Nueva Ceuta`, `Halloween`, `Navidad`, `Año Nuevo`, `Aniversario`) de identidad musical diegética y adaptativa coherente.',
    ],
    artisticIntent:
      'Separar eventos dramáticos de crisis (donde la banda sonora se vuelve urgente/tormentosa) de eventos comunitarios (donde la música nace principalmente de altavoces portuarios, bandas callejeras acústicas y radios locales).',
    emotionalIntent:
      'Hacer sentir que todo el Estrecho celebra o resiste junto cuando llega la fecha del calendario anual.',
    mandatoryRules: [
      'Prohibido romper el tono adulto (`NB-05`, `NB-37`) con villancicos comerciales genéricos o pistas electrónicas de club; toda música festiva suena interpretada por habitantes reales del Estrecho.',
    ],
    qualityStandards: [
      'Cada evento dispone de mínimo 1 pieza temática diegética en plazas/refugios y 1 variación adaptativa de mundo.',
    ],
    gameplayIntegration:
      'Sincronizado en tiempo real con el estado activo de `LiveOpsManager` y `WORLD_EVENTS_CATALOG` (`GDB-29`, `GDB-38`).',
    narrativeIntegration:
      'Refuerza el trasfondo cultural y realista documentado en `NB-37`.',
    artIntegration:
      'Acompaña visualmente las iluminaciones y escenarios modulares temporales de `AB-13`, `AB-14` y `AB-22`.',
    technicalIntegration:
      'Descarga estacional limpia vía bundles remotos (`Addressables`) sin inflar el binario base (`TB-38`, `TB-46`).',
    gdbDependencies: ['GDB-29', 'GDB-38'],
    tbDependencies: ['TB-31', 'TB-38', 'TB-46'],
    abDependencies: ['AB-13', 'AB-14', 'AB-22', 'AB-48'],
    nbDependencies: ['NB-31', 'NB-37'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-NB-1.0', 'PE-AB-1.0'],
    risks: 'Cansancio si la misma música de festival suena en bucle durante 14 días seguidos en toda Nueva Ceuta.',
    mitigationStrategies: 'Rotación diurna/nocturna + origen espacial diegético (plazas y tabernas) que se atenúa al alejarte a calles tranquilas.',
    approvalCriteria: [
      'Los 8 eventos de v1.2.5 cuentan con ficha musical aprobada antes de su ventana mensual.',
    ],
    practicalExamples: [
      'En `Carnaval de Nueva Ceuta`, altavoces comunitarios en la plaza reproducen guitarras, panderos y coplas satíricas acústicas grabadas con reverbero callejero real; en `Temporal de Levante`, las cuerdas graves dialogan con el viento aullando.',
    ],
    crossReferences: ['AU-15', 'AU-35', 'AU-48'],
  },
  {
    id: 'au_15',
    number: 15,
    code: 'AU-15',
    partId: 'au_part_2_music_adaptive',
    title: 'Música para Live Operations y temporadas',
    ownerRole: 'Music Director & Live Ops Audio Lead',
    objectives: [
      'Sostener la frescura musical durante cinco años mediante temas de temporada, colecciones de `Música para Refugios` de tienda ética (`Live Ops v1.2.5`) y partituras de las 4 expansiones.',
    ],
    artisticIntent:
      'Cada temporada trimestral del `Pase del Estrecho` añade un tema original coherente con su arco narrativo (`NB-38`) más vinilos/cintas coleccionables para el tocadiscos o radio del refugio del jugador.',
    emotionalIntent:
      'Convertir el refugio personal en un hogar sonoro personalizable y marcar el paso real del tiempo en el juego.',
    mandatoryRules: [
      'Cero ventajas competitivas: la categoría de tienda `Música para Refugios` es estrictamente estética/ambiental en zonas seguras (`GDB-39`, `Live Ops v1.2.5`).',
      'Toda música nueva respeta el lenguaje modal y tímbrico de `AU-06`.',
    ],
    qualityStandards: [
      'Compresión coherente y entrega modular trimestral compatible con los límites de almacenamiento móvil (`AU-44`).',
    ],
    gameplayIntegration:
      'Integrado en recompensas gratuitas/premium del `Pase del Estrecho` y decoración sonora de refugios (`GDB-18`, `GDB-39`).',
    narrativeIntegration:
      'Acompaña los arcos estacionales de `NB-38` y expansiones de `NB-39`.',
    artIntegration:
      'Los reproductores físicos en refugios siguen la estética analógica de `AB-34` y `AB-35`.',
    technicalIntegration:
      'Registrado en tablas remotas de `LiveOpsManager` (`store_items`, `season_pass_tiers`) y cargado en streaming bajo demanda (`TB-31`, `TB-38`, `TB-46`).',
    gdbDependencies: ['GDB-18', 'GDB-38', 'GDB-39', 'GDB-40'],
    tbDependencies: ['TB-31', 'TB-38', 'TB-46'],
    abDependencies: ['AB-29', 'AB-34', 'AB-49'],
    nbDependencies: ['NB-38', 'NB-39', 'NB-47'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'Business Bible', 'PE-TB-1.0'],
    risks: 'Aumento descontrolado del peso de descarga acumulado tras 3–4 años de música de temporadas.',
    mitigationStrategies: 'Streaming opcional bajo demanda o caché LRU de pistas pasadas de refugio en dispositivos móviles.',
    approvalCriteria: [
      'Verificación de peso total <= presupuesto trimestral y aprobación anti-P2W del Comité de Biblias.',
    ],
    practicalExamples: [
      'Un jugador desbloquea en el nivel 45 gratuito del Pase del Estrecho la cinta "Nocturnos de la Bahía", que puede reproducirse en la radio de su refugio junto al mar.',
    ],
    crossReferences: ['AU-14', 'AU-35', 'AU-44', 'AU-48'],
  },
];
