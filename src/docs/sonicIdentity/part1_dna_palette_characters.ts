import {
  CharacterSonicSignature,
  InstrumentationLawEntry,
  SonicDocumentControl,
  SonicIdentityChapter,
  SonicIdentityPartMeta,
} from './types';

export const SIM_DOCUMENT_CONTROL: SonicDocumentControl = {
  documentId: 'PE-SIM-1.0',
  title: 'PROJECT ESTRECHO — SONIC IDENTITY MANUAL 1.0',
  subtitle: 'Constitución de Marca Sonora, Identidad Timbrística, Psicología Acústica y Permanencia a 10 Años',
  version: '1.0',
  status: 'APROBADO · COMPLEMENTO OFICIAL DE AUDIO BIBLE 1.0 (PE-MI-1.0)',
  precedenceRank: 'Precedencia #5-A (Constitución de Identidad de Audio, par a PE-AU-1.0 y subordinada a GDB #1, TB #2, AB #3, NB #4)',
  releaseDate: '2026-12-04',
  coreMotto:
    '“Si apagamos la pantalla y solo escuchamos el juego durante cinco minutos, debemos saber inmediatamente que estamos en PROJECT ESTRECHO.”',
  nonRedundancyRule:
    'Cada documento debe existir porque resuelve un problema concreto; si solo repite información de otra Biblia, no debe crearse.',
  complementaryBoundary:
    'PE-AU-1.0 (Audio Bible) dicta CÓMO se implementa el audio (LUFS, buses, FMOD/Wwise, oclusión, voces móvil, Addressables). PE-SIM-1.0 (Sonic Identity Manual) dicta QUÉ alma y estética definen la marca sonora de PROJECT ESTRECHO durante 10 años sin repetir especificaciones técnicas de ingeniería.',
  authoringRoles: [
    'Audio Director',
    'Music Director',
    'Principal Sound Designer',
    'Creative Director',
    'Brand Audio Director',
  ],
  masterReferences: [
    'MASTER INDEX 1.0 (PE-MI-1.0)',
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Narrative Bible 1.0 (PE-NB-1.0)',
    'Audio Bible 1.0 (PE-AU-1.0)',
  ],
  tenYearPillars: [
    'Prueba ciega de cinco minutos como criterio máximo de aprobación.',
    'Realismo costero-mediterráneo táctil frente al espectáculo sintético genérico.',
    'Trinidad acústica inviolable: Sal/Mar, Hierro/Puerto, Cuerda/Madera Humana.',
    'Prohibición estricta de clichés electrónicos dubstep, épica hollywoodiense vacía o pop anacrónico.',
    'El silencio con respiración ambiental sustituye a los silencios muertos.',
  ],
};

export const SONIC_IDENTITY_PARTS: readonly SonicIdentityPartMeta[] = [
  { id: 'sim_part_1_dna_palette', numeral: 'Parte I', title: 'ADN Sonoro, Firma y Paleta Oficial', chapterRange: 'Capítulos 1–8' },
  { id: 'sim_part_2_music_motifs', numeral: 'Parte II', title: 'Identidad Musical Mediterránea y Leitmotivs', chapterRange: 'Capítulos 9–10' },
  { id: 'sim_part_3_regions_cast', numeral: 'Parte III', title: 'Regiones, Facciones, Protagonistas y Antagonistas', chapterRange: 'Capítulos 11–17' },
  { id: 'sim_part_4_nature_spaces', numeral: 'Parte IV', title: 'Eventos, Estaciones, Clima, Naturaleza y Espacios', chapterRange: 'Capítulos 18–29' },
  { id: 'sim_part_5_machines_mobility', numeral: 'Parte V', title: 'Vehículos y Embarcaciones', chapterRange: 'Capítulos 30–31' },
  { id: 'sim_part_6_emotions_silence', numeral: 'Parte VI', title: 'Estados Emocionales, Silencio y Psicología Sonora', chapterRange: 'Capítulos 32–42' },
  { id: 'sim_part_7_longevity_brand', numeral: 'Parte VII', title: 'Consistencia a 5–10 Años y Protección de Marca', chapterRange: 'Capítulos 43–46' },
  { id: 'sim_part_8_coherence_manifesto', numeral: 'Parte VIII', title: 'Coherencia Inter-Biblias, ADRs, Glosario y Manifiesto', chapterRange: 'Capítulos 47–50' },
];

export const INSTRUMENTATION_LAWS: readonly InstrumentationLawEntry[] = [
  {
    id: 'inst_p_01',
    tier: 'Principal',
    instrumentOrSource: 'Guitarra española con cuerdas de nailon apagadas',
    sonicRole: 'Corazón melódico del Estrecho y ancla íntima de supervivencia',
    timbreRules: 'Tocada con dedos cerca del puente o con sordina de fieltro; sin reverberación de estadio ni brillo pop.',
    contextBoundary: 'Exploración al alba, refugios, Tema del Estrecho (MOT-01), calma tras la tormenta.',
  },
  {
    id: 'inst_p_02',
    tier: 'Principal',
    instrumentOrSource: 'Violonchelo solista con arco cercano (Close-Mic Dry Cello)',
    sonicRole: 'Peso humano, pérdida, gravedad dramática y esperanza contenida',
    timbreRules: 'Audible el roce de la resina y la madera; armónicos naturales y sul ponticello suave en tensión.',
    contextBoundary: 'Dilemas morales, arcos de Elena Soria, derrotas dignas y clímax íntimos.',
  },
  {
    id: 'inst_p_03',
    tier: 'Principal',
    instrumentOrSource: 'Laúd mediterráneo / Mandola de cuerdas metálicas rasposas',
    sonicRole: 'Pulso de frontera, doble orilla cultural y astucia del contrabando',
    timbreRules: 'Acentúa modos dórico y frigio; rasgueo seco o punteo rítmico sin distorsión digital.',
    contextBoundary: 'Nueva Ceuta, Cartel de la Bruma (MOT-04), mercados y travesías de riesgo.',
  },
  {
    id: 'inst_p_04',
    tier: 'Principal',
    instrumentOrSource: 'Piano fieltro íntimo (Felt Piano) con ruido mecánico de pedales',
    sonicRole: 'Vulnerabilidad clínica, memoria familiar y humanidad en refugios',
    timbreRules: 'Fieltro grueso sobre macillos, dinámica ppp–mf; proscrito el piano brillante de pop/balada.',
    contextBoundary: 'Hermandad del Faro (MOT-02), escenas médicas de Elena, momentos de calma.',
  },
  {
    id: 'inst_p_05',
    tier: 'Principal',
    instrumentOrSource: 'Percusión de marco orgánica (Bendir, panderos, madera naval y bidones)',
    sonicRole: 'Ritmo físico sin batería rock ni electrónica genérica',
    timbreRules: 'Golpes secos con resonancia de parche natural o chapa envejecida; cero platillos brillantes agresivos.',
    contextBoundary: 'Combate táctico, patrullas, rituales portuarios y Hijos de la Sierra.',
  },
  {
    id: 'inst_p_06',
    tier: 'Principal',
    instrumentOrSource: 'Viento natural y caña mediterránea grave / Violines sul tasto aireados',
    sonicRole: 'Frontera indiscernible entre paisaje natural y partitura',
    timbreRules: 'Aire audible en la embocadura, vibrato mínimo; funde armónicamente con el Levante real.',
    contextBoundary: 'Pinar de la Niebla, Islas, La Sierra y MOT-06.',
  },
  {
    id: 'inst_s_01',
    tier: 'Secundaria',
    instrumentOrSource: 'Metales graves con sordina (Trombón, Trompa baja)',
    sonicRole: 'Autoridad burocrática, peso industrial y amenaza militar contenida',
    timbreRules: 'Nunca fanfarria heroica; notas tenidas o intervalos descendentes opresivos.',
    contextBoundary: 'Guardia del Estrecho (MOT-03), Puerto Bahía, toques de queda y Gibraltar.',
  },
  {
    id: 'inst_s_02',
    tier: 'Secundaria',
    instrumentOrSource: 'Clarinete bajo y viola con sordina',
    sonicRole: 'Duda interior, investigación aduanera y tensión silenciosa',
    timbreRules: 'Registro medio-grave con aire contenido; ideal para diálogos ambiguos.',
    contextBoundary: 'Clara Ríos, inspecciones portuarias y sigilo urbano.',
  },
  {
    id: 'inst_s_03',
    tier: 'Secundaria',
    instrumentOrSource: 'Sintetizador analógico cálido / Modular VHF en banda estrecha',
    sonicRole: 'Subrayado del misterio científico 144.8 MHz y radar del Consorcio',
    timbreRules: 'Ondas puras senoidales/triangulares, deriva de cinta magnética; prohibidos leads supersaw.',
    contextBoundary: 'Aeropuerto, búnkeres, cajas negras y MOT-05.',
  },
  {
    id: 'inst_s_04',
    tier: 'Secundaria',
    instrumentOrSource: 'Bajo eléctrico fretless y armónica seca',
    sonicRole: 'Tensión callejera nocturna y supervivencia cínica',
    timbreRules: 'Glissandos discretos en registro grave y frases breves sin virtuosismo.',
    contextBoundary: 'Desguace Este, Puente y encuentros con Darío Benítez.',
  },
  {
    id: 'inst_s_05',
    tier: 'Secundaria',
    instrumentOrSource: 'Instrumentos preparados de hierro y cuerda frotada sobre metal',
    sonicRole: 'Presencia del Coloso, túneles calizos y arquitectura en ruina',
    timbreRules: 'Uso exclusivo como puntuación atmosférica breve (<4 segundos); jamás como cama continua fatigosa.',
    contextBoundary: 'Horrores biológicos extremos y búnkeres profundos de El Peñón.',
  },
  {
    id: 'inst_x_01',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Dubstep, Trap, EDM moderno, Wobble Bass y Drops sintéticos',
    sonicRole: 'PROHIBIDO ABSOLUTO',
    timbreRules: 'Rompe instantáneamente la credibilidad realista, madura y temporal del universo.',
    contextBoundary: 'Proscrito incluso en Eventos Mundiales, Tráilers o Tienda de Música de Refugio.',
  },
  {
    id: 'inst_x_02',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Coros operísticos latinos épicos y "Braams" cinematográficos genéricos',
    sonicRole: 'PROHIBIDO ABSOLUTO',
    timbreRules: 'Cliché sobreexplotado que convierte un conflicto humano íntimo en fantasía de superhéroes.',
    contextBoundary: 'Prohibido en menús, jefes y cierres de campaña.',
  },
  {
    id: 'inst_x_03',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Guitarra eléctrica Heavy Metal / Djent agresiva',
    sonicRole: 'PROHIBIDO ABSOLUTO',
    timbreRules: 'Aplasta las frecuencias medias de la voz y destruye la identidad acústica mediterránea.',
    contextBoundary: 'Prohibida en combate; la agresividad nace de percusión seca, metal real y aliento.',
  },
  {
    id: 'inst_x_04',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Música chiptune, synthwave neón 80s o lo-fi hip-hop genérico de estudio',
    sonicRole: 'PROHIBIDO ABSOLUTO',
    timbreRules: 'Choca frontalmente contra la Art Bible (`PE-AB-1.0`: cero neón/estética pastel).',
    contextBoundary: 'Proscrito incluso en emisoras de radio o cosméticos.',
  },
  {
    id: 'inst_x_05',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Efectos láser, plasma, "whooshes" mágicos de fantasía y UI futurista sci-fi',
    sonicRole: 'PROHIBIDO ABSOLUTO',
    timbreRules: 'Toda interfaz debe sonar a dial analógico, latón, papel o relé eléctrico realista.',
    contextBoundary: 'Prohibido en HUD, inventario, crafteo y combate.',
  },
  {
    id: 'inst_x_06',
    tier: 'Prohibida / Restringida',
    instrumentOrSource: 'Batería acústica pop/rock con reverb ochenta o cajas comprimidas de estadio',
    sonicRole: 'RESTRINGIDO ESTRICTO',
    timbreRules: 'Solo admisible de forma muy diegética y degradada dentro de cintas antiguas en emisoras civiles.',
    contextBoundary: 'Prohibida por completo en la banda sonora adaptativa original.',
  },
];

export const CHARACTER_SONIC_SIGNATURES: readonly CharacterSonicSignature[] = [
  {
    id: 'sig_nav',
    character: 'El Navegante (Protagonista / Jugador)',
    factionOrRole: 'Operador Independiente',
    musicalColor: 'Frase abierta de guitarra española apagada capaz de modular hacia el timbre de la facción aliada.',
    personalFoleyAndVoiceTone: 'Respiración medida que refleja cansancio real o infección; foley de lona salada, hebillas de latón y suela de caucho mojado.',
    acousticPresence: 'Centro neutro de escucha: su equipo cambia ligeramente de textura metálica/madera según evolución moral.',
  },
  {
    id: 'sig_elena',
    character: 'Dra. Elena Soria',
    factionOrRole: 'Hermandad del Faro · Protagonista Clave',
    musicalColor: 'Cuatro notas ascendentes en piano fieltro (`MOT-02`) sostenidas por chelo cálido cercano.',
    personalFoleyAndVoiceTone: 'Roce de bata o chaqueta impermeable limpia, tintineo tenue de viales de vidrio, pasos decididos pero fatigados.',
    acousticPresence: 'Voz próxima, cálida y sin reverberación artificial; calma el ambiente al entrar en escena.',
  },
  {
    id: 'sig_varga',
    character: 'Comandante Mateo Varga',
    factionOrRole: 'Guardia del Estrecho · Antagonista Complejo',
    musicalColor: 'Pulso lento en Do menor (`MOT-03`) con tictac metálico de cronómetro naval y contrabajos secos.',
    personalFoleyAndVoiceTone: 'Cuero rígido de correaje militar, bota pesada de suela dura, chasquido metálico de radio encriptada cerrada.',
    acousticPresence: 'Impone respeto frío y orden; cuando habla por megafonía o radio militar, exige atención absoluta.',
  },
  {
    id: 'sig_dario',
    character: 'Darío Benítez ("El Práctico")',
    factionOrRole: 'Cartel de la Bruma · Antagonista Complejo',
    musicalColor: 'Giros frigios en mandola rasposa y bajo fretless (`MOT-04`).',
    personalFoleyAndVoiceTone: 'Encendedor de gasolina mecánico, chaqueta de cuero envejecido por el salitre, risa breve nasal y walkie con estática.',
    acousticPresence: 'Imprevisible: aparece mezclado con niebla o motores al ralentí antes de mostrarse.',
  },
  {
    id: 'sig_nadia',
    character: 'Capitana Nadia Al-Mansoor',
    factionOrRole: 'Cofradía de Armadores · Aliada Estratégica',
    musicalColor: 'Acorde abierto de laúd mediterráneo en compás de 6/8 mezclado con armónica discreta.',
    personalFoleyAndVoiceTone: 'Lona marina encerada, llaves pesadas de almacén, voz firme habituada a gritar sobre el viento del muelle.',
    acousticPresence: 'Trae consigo la densidad viva del puerto: gaviotas, cabos tensos y ritmo mercante.',
  },
  {
    id: 'sig_lucas',
    character: 'Lucas Ferrer',
    factionOrRole: 'Hermandad del Faro · Técnico de 144.8 MHz',
    musicalColor: 'Armónicos limpios de guitarra acústica entrelazados con tonos puros de sintonización analógica.',
    personalFoleyAndVoiceTone: 'Herramientas pequeñas en bolsillo metálico, zumbido cercano de válvulas de radio y soldador.',
    acousticPresence: 'Su presencia siempre va ligada a electricidad limpia, relés mecánicos y estática domada.',
  },
  {
    id: 'sig_clara',
    character: 'Inspectora Clara Ríos',
    factionOrRole: 'Asuntos Internos / Aduana · Investigadora',
    musicalColor: 'Clarinete bajo en frases breves interrogativas sin resolución.',
    personalFoleyAndVoiceTone: 'Paso ágil medido, carpetas de papel manila, grabadora de bolsillo con clic seco.',
    acousticPresence: 'Atenúa levemente la música de fondo al hablar para priorizar pistas y matices verbales.',
  },
  {
    id: 'sig_galvan',
    character: 'Dr. Tomás Galván',
    factionOrRole: 'Consorcio del Aeropuerto · Antagonista Científico',
    musicalColor: 'Intervalos suspendidos fríos en sintetizador estrecho y cristalófono (`MOT-05`).',
    personalFoleyAndVoiceTone: 'Guantes de nitrilo, puertas herméticas presurizadas, zumbido de 60 Hz de laboratorio limpio.',
    acousticPresence: 'Aisla acústicamente el espacio a su alrededor: donde está Galván, desaparece el viento natural.',
  },
];

export const SIM_CHAPTERS_PART_1: readonly SonicIdentityChapter[] = [
  {
    id: 'sim_01',
    number: 1,
    code: 'SIM-01',
    partId: 'sim_part_1_dna_palette',
    title: 'ADN sonoro del proyecto',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Despertar vulnerabilidad atenta, melancolía luminosa y respeto ante un mundo hermoso que sigue respirando pese a la fractura humana.',
    soughtIdentity:
      'Un sonido adulto, físico y mediterráneo donde el mar, el viento real, el hierro usado y la madera humana sustituyen al artificio espectacular.',
    mandatoryPrinciples: [
      'Trinidad genética obligatoria: todo paisaje o tema de marca combina al menos dos de los tres vértices (Sal/Agua viva, Hierro/Uso cotidiano, Cuerda/Aliento humano).',
      'Fidelidad material absoluta: nada suena "nuevo de fábrica" ni "diseñado por ordenador"; todo porta patina de salitre, óxido o historia.',
      'Prueba ciega de cinco minutos: al escuchar 300 segundos sin imagen deben distinguirse bioma, clima, facción dominante y pulso emocional.',
    ],
    practicalExamples: [
      'Un menú principal no arranca con explosiones ni música épica: abre con oleaje lento contra piedra caliza, un mástil metálico lejano y cuatro notas apagadas de guitarra española.',
    ],
    consistencyRules: [
      'Prohibido introducir en expansiones o eventos elementos tímbricos que rompan la trinidad material sin puente orgánico justificado.',
    ],
    risks: 'Derivar hacia un sonido genérico de shooter militar o apocalipsis americano árido sin carácter costero ibérico-norteafricano.',
    approvalCriteria: [
      'Validación en sesión ciega por Dirección Creativa y Brand Audio: 5 de 5 evaluadores identifican PROJECT ESTRECHO frente a otros juegos de supervivencia.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-01)', 'PE-AB-1.0 (AB-01)', 'PE-NB-1.0 (NB-01)', 'PE-AU-1.0 (AU-01)'],
    crossReferences: ['SIM-02', 'SIM-03', 'SIM-05', 'SIM-50'],
    diagramAscii: `          [ SAL / MAR / VIENTO ]\n                /        \\\n               /  MARCA   \\\n              /  ESTRECHO  \\\n[ HIERRO / PUERTO / RADIO ] --- [ CUERDA / MADERA / VOZ ]`,
  },
  {
    id: 'sim_02',
    number: 2,
    code: 'SIM-02',
    partId: 'sim_part_1_dna_palette',
    title: 'Identidad acústica del Estrecho',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Sentir el Estrecho de Gibraltar/Nueva Ceuta como una garganta geográfica viva donde chocan dos mares, dos continentes y ecos centenarios.',
    soughtIdentity:
      'Acústica dual única: horizonte marino infinito al aire libre frente a resonancias cortas de calles encaladas y ecos profundos de roca caliza.',
    mandatoryPrinciples: [
      'El Estrecho nunca es un decorado plano: siempre hay una dirección de viento dominante y una orilla opuesta sugerida a lo lejos por bocinas o campanas filtradas.',
      'La humedad salina suaviza los agudos lejanos: todo sonido distante suena redondo, con peso en graves-medios y sin siseos digitales artificiales.',
    ],
    practicalExamples: [
      'Al caminar desde una plaza estrecha hacia el rompeolas, la reverberación seca de fachada (`slapback`) se abre abruptamente hacia un horizonte sin rebotes cercanos dominado por la brisa marina.',
    ],
    consistencyRules: [
      'Cada nueva zona costera debe definir explícitamente su distancia percibida al agua y el ángulo del viento predominante.',
    ],
    risks: 'Tratar la costa como un ruido blanco uniforme de océano de librería sin relieve geográfico ni transición de acantilado/ciudad.',
    approvalCriteria: [
      'Audición en transición continua calle -> muelle -> mar abierto verificando cambio espacial natural sin saltos bruscos.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-11, AB-16)', 'PE-NB-1.0 (NB-11)', 'PE-AU-1.0 (AU-04, AU-16)'],
    crossReferences: ['SIM-01', 'SIM-11', 'SIM-22', 'SIM-23'],
  },
  {
    id: 'sim_03',
    number: 3,
    code: 'SIM-03',
    partId: 'sim_part_1_dna_palette',
    title: 'Firma sonora de PROJECT ESTRECHO',
    ownerRole: 'Brand Audio Director & Music Director',
    emotionalIntent:
      'Grabar en la memoria del jugador un sello auditivo instantáneo de 3 segundos equivalente a una silueta visual icónica.',
    soughtIdentity:
      'La combinación inconfundible de tono portador de radio VHF (`144.8 MHz`) + intervalo de quinta justa en guitarra española apagada + respiro de marea.',
    mandatoryPrinciples: [
      'El logotipo sonoro (`Audio Mnemonic`) dura exactamente entre 3.2 y 4.0 segundos: jamás se recarga con percusión estridente ni crescendos de trailer estándar.',
      'Su intervalo nuclear (Re–La–Fa–Mi en modo dórico) sirve de semilla para notificaciones clave, cierres de acto y pantalla de título.',
    ],
    practicalExamples: [
      'Al arrancar el juego o emitir un boletín crítico de campaña en `144.8 MHz`, un clic mecánico de relé da paso al arpegio seco Re–La–Fa mientras muere una ola distante.',
    ],
    consistencyRules: [
      'Ningún teaser, evento anual o pantalla inicial puede sustituir la firma oficial por música comercial licenciada.',
    ],
    risks: 'Diluir la marca sonora usando cortinillas distintas en cada expansión o temporada.',
    approvalCriteria: [
      'Reconocimiento inmediato del mnemónico oficial en tráiler, menú principal y transmisión `144.8` con coherencia armónica total.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-03, AU-07)', 'PE-NB-1.0 (NB-30)', 'PE-AB-1.0 (AB-02)'],
    crossReferences: ['SIM-01', 'SIM-10', 'SIM-46', 'SIM-50'],
  },
  {
    id: 'sim_04',
    number: 4,
    code: 'SIM-04',
    partId: 'sim_part_1_dna_palette',
    title: 'Principios de diseño sonoro',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Transmitir verdad física y respeto por la atención del jugador sin bombardearlo con ruido vacío.',
    soughtIdentity:
      'Economía expresiva: pocos elementos simultáneos, cada uno esculpido con detalle táctil y propósito narrativo o jugable.',
    mandatoryPrinciples: [
      'Tactilidad por encima de volumen: un cargador encajando o una cerradura oxidada deben sentirse cerca de los dedos antes que ruidosos.',
      'Asimetría viva: ningún paso, disparo, ola o bisagra puede repetirse idéntico dos veces seguidas.',
      'Verdad de distancia: lo cercano posee detalle mecánico íntimo; lo lejano pierde aire y agudos revelando el tamaño real del mapa.',
    ],
    practicalExamples: [
      'En lugar de añadir capas artificiales de "miedo" en una ruina oscura, se deja que el goteo irregular sobre chapa y el crujido térmico de una viga cuenten la antigüedad del lugar.',
    ],
    consistencyRules: [
      'Todo diseño sonoro nuevo debe justificar qué material físico vibra y qué historia cuenta ese desgaste.',
    ],
    risks: 'Sobre-diseñar ("over-production") acciones cotidianas convirtiendo el crafteo o inventario en un desfile artificial de efectos.',
    approvalCriteria: [
      'Revisión en solitario de clips aislados verificando naturalidad orgánica tras 30 repeticiones consecutivas sin fatiga auditiva.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-33)', 'PE-AU-1.0 (AU-02, AU-03)'],
    crossReferences: ['SIM-01', 'SIM-05', 'SIM-40', 'SIM-41'],
  },
  {
    id: 'sim_05',
    number: 5,
    code: 'SIM-05',
    partId: 'sim_part_1_dna_palette',
    title: 'Paleta sonora oficial',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Ofrecer calidez salina y crudeza terrenal equilibradas para sostener cientos de horas sin saturar los sentidos.',
    soughtIdentity:
      'Un espectro cálido-seco en medios-graves, aire natural controlado y transitorios claros sin brillo metálico hiriente.',
    mandatoryPrinciples: [
      'Paleta 60-30-10 acústica paralela a la Art Bible (`PE-AB-1.0`): 60% paisaje orgánico y foley contenido, 30% arquitectura acústica/espacio/radio, 10% acentos musicales y disparos.',
      'Familias aprobadas: Madera húmeda, Cal y piedra seca, Hierro/Bronce naval, Lona/Cuero, Cristal clínico, Estática VHF analógica y Voz humana natural.',
    ],
    practicalExamples: [
      'En el puerto, el 60% es chapoteo en defensa de goma y pasos; el 30% es zumbido lejano de grúa y eco del dique; el 10% reservado se libera solo cuando entra un aviso de voz o una bocina de carguero.',
    ],
    consistencyRules: [
      'Jamás permitir que el 10% dramático invada permanentemente la mezcla convirtiendo el silencio y el paisaje en fondo inaudible.',
    ],
    risks: 'Acumulación progresiva de frecuencias brillantes (>6 kHz) al añadir clima, radio y armas al mismo tiempo.',
    approvalCriteria: [
      'Auditoría espectral de una sesión de juego mixta mostrando equilibrio tonal sin fatiga en medios-altos.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-06 · Regla 60-30-10)', 'PE-AU-1.0 (AU-30)'],
    crossReferences: ['SIM-01', 'SIM-04', 'SIM-06', 'SIM-42'],
  },
  {
    id: 'sim_06',
    number: 6,
    code: 'SIM-06',
    partId: 'sim_part_1_dna_palette',
    title: 'Instrumentación principal',
    ownerRole: 'Music Director',
    emotionalIntent:
      'Proyectar cercanía humana, raíz geográfica real y melancolía digna.',
    soughtIdentity:
      'Un ensamble de cámara mediterráneo contemporáneo compuesto por guitarra española apagada, chelo solista, laúd/mandola, piano fieltro, percusión de marco y flauta de caña.',
    mandatoryPrinciples: [
      'Microfonía íntima y seca (`Close Dry Capture`): los dedos sobre el mástil y el arco sobre la cuerda son parte estética de la composición.',
      'Cero sustitución por librerías sintéticas baratas en los seis instrumentos nucleares para piezas finales de juego.',
    ],
    practicalExamples: [
      'El chelo solista sostiene la melodía del menú y de la Base Vigía Sur sin sección de 40 violines detrás; suena una sola persona tocando en una habitación de piedra frente al mar.',
    ],
    consistencyRules: [
      'Al menos el 70% de la música de cada región o arco narrativo debe sostenerse sobre esta familia nuclear.',
    ],
    risks: 'Orquestar en exceso por inercia cinematográfica haciendo indistinguible PROJECT ESTRECHO de cualquier blockbuster genérico.',
    approvalCriteria: [
      'Revisión de partituras y stems confirmando predominio acústico íntimo y fidelidad interpretativa humana.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-05, AU-06)', 'PE-AB-1.0 (AB-01)'],
    crossReferences: ['SIM-05', 'SIM-07', 'SIM-08', 'SIM-09'],
  },
  {
    id: 'sim_07',
    number: 7,
    code: 'SIM-07',
    partId: 'sim_part_1_dna_palette',
    title: 'Instrumentación secundaria',
    ownerRole: 'Music Director',
    emotionalIntent:
      'Matizar el peso militar, la tensión urbana, el misterio científico `144.8 MHz` y la hostilidad industrial sin robar protagonismo al núcleo.',
    soughtIdentity:
      'Metales graves con sordina, clarinete bajo, bajo fretless, armónica seca, sintetizador modular estrecho y percusión de chapa real.',
    mandatoryPrinciples: [
      'La instrumentación secundaria siempre actúa como contrapunto o sombra de los instrumentos principales, jamás como reemplazo permanente.',
      'Los elementos electrónicos solo pueden entrar cuando representan tecnología real del mundo (radares del Aeropuerto, portadora `144.8`, sonares).',
    ],
    practicalExamples: [
      'Al entrar en un control de la Guardia en Puerto Bahía, la guitarra desaparece temporalmente y entra un pulso seco de contrabajo con trombón bajo con sordina en pianissimo.',
    ],
    consistencyRules: [
      'Ningún sintetizador modular puede usar arpegios pop o filtros resonantes brillantes propios de ciencia ficción espacial.',
    ],
    risks: 'Permitir que los sintetizadores del Aeropuerto dominen las expansiones tardías desplazando la calidez orgánica fundacional.',
    approvalCriteria: [
      'Validación por Music Director comprobando que todo color secundario nace de una facción, lugar o motivo narrativo concreto.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-06, AU-07)', 'PE-NB-1.0 (NB-14, NB-30)'],
    crossReferences: ['SIM-06', 'SIM-08', 'SIM-15'],
  },
  {
    id: 'sim_08',
    number: 8,
    code: 'SIM-08',
    partId: 'sim_part_1_dna_palette',
    title: 'Instrumentación prohibida o restringida',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Evitar cualquier disonancia estética que abarate el tono maduro o saque al jugador de la época y geografía real del Estrecho.',
    soughtIdentity:
      'Frontera ética y estilística innegociable que protege la marca frente a modas pasajeras durante diez años.',
    mandatoryPrinciples: [
      'Prohibición absoluta en todo el ecosistema (incluyendo tienda y eventos): Dubstep, Trap, EDM, Synthwave 80s, Heavy Metal agresivo, coros épicos en latín, "Braams" cinematográficos y efectos láser/sci-fi.',
      'Restricción estricta de batería pop/rock o ritmos electrónicos bailables: únicamente tolerables si suenan degradados desde una radio doméstica o chiringuito olvidado como resto del mundo previo a 2024.',
    ],
    practicalExamples: [
      'Si un evento estacional de Carnaval en Nueva Ceuta pide alegría, se recurre a percusión callejera acústica, metales populares y guitarra viva; nunca a un remix electrónico.',
    ],
    consistencyRules: [
      'Cualquier tema de evento o pack cosmético de refugio que incluya un elemento de la lista prohibida queda rechazado automáticamente.',
    ],
    risks: 'Ceder en eventos festivos o tráilers promocionales externos introduciendo música "de moda" que contradice el mundo del juego.',
    approvalCriteria: [
      'Checklist negativo obligatorio superado antes de masterizar cualquier tema nuevo o licencia de marketing.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-03 · Anti-slop visual)', 'Live Ops v1.2.5', 'PE-AU-1.0 (AU-15)'],
    crossReferences: ['SIM-06', 'SIM-07', 'SIM-18', 'SIM-46'],
  },
  {
    id: 'sim_09',
    number: 9,
    code: 'SIM-09',
    partId: 'sim_part_2_music_motifs',
    title: 'Identidad musical mediterránea contemporánea',
    ownerRole: 'Music Director',
    emotionalIntent:
      'Capturar la luz, el polvo salino y el mestizaje cultural de las dos orillas sin caer jamás en folclore turístico ni tópico flamenco comercial.',
    soughtIdentity:
      'Contemporaneidad contenida: armonías modales (dórico, frigio suave, eólico), líneas melódicas sobrias y fusión natural entre tradición ibérica, magrebí y lenguaje de cámara actual.',
    mandatoryPrinciples: [
      'Prohibido el tópico postal: ni castañuelas de espectáculo, ni palmas turísticas gratuitas, ni arreglos orientales estereotipados.',
      'El color mediterráneo vive en la ornamentación sutil de la cuerda pulsada, los silencios entre frases y las escalas modales limpias.',
    ],
    practicalExamples: [
      'El Tema de Nueva Ceuta entrelaza un laúd discreto sobre acordes abiertos de violonchelo y clarinete bajo, evocando siglos de convivencia marítima sin subrayados exóticos.',
    ],
    consistencyRules: [
      'Todo compositor invitado o colaborador debe estudiar la guía modal y grabaciones de referencia antes de escribir una nota.',
    ],
    risks: 'Convertir el Norte de África o el sur de España en caricatura musical turística.',
    approvalCriteria: [
      'Evaluación cultural y estética favorable por Music Director y Narrative Director garantizando sobriedad y respeto geográfico.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-01)', 'PE-NB-1.0 (NB-01, NB-11)', 'PE-AU-1.0 (AU-05, AU-06)'],
    crossReferences: ['SIM-06', 'SIM-10', 'SIM-12', 'SIM-15'],
  },
  {
    id: 'sim_10',
    number: 10,
    code: 'SIM-10',
    partId: 'sim_part_2_music_motifs',
    title: 'Motivos musicales recurrentes (leitmotivs)',
    ownerRole: 'Music Director & Narrative Director',
    emotionalIntent:
      'Hacer que el jugador sienta sin explicaciones qué fuerzas, recuerdos o amenazas operan en cada momento gracias a la memoria melódica.',
    soughtIdentity:
      'Seis células melódicas registradas (`MOT-01` a `MOT-06`) tan simples y flexibles que pueden sonar en un susurro de tres notas o en un clímax de acto.',
    mandatoryPrinciples: [
      'Cada leitmotiv pertenece a un concepto nuclear invariable: Estrecho (`MOT-01`), Hermandad/Elena (`MOT-02`), Guardia/Varga (`MOT-03`), Cartel/Darío (`MOT-04`), Frecuencia `144.8`/Galván (`MOT-05`) y Naturaleza/Levante (`MOT-06`).',
      'Los motivos nunca se repiten literales como jingle mecánico: mutan de tempo, registro y armonía reflejando victorias, traiciones o envejecimiento emocional.',
    ],
    practicalExamples: [
      'Las cuatro notas ascendentes de Elena (`MOT-02`) suenan cálidas en Vigía Sur al inicio y regresan invertidas y fragmentadas en chelo solo cuando debe racionar medicinas bajo asedio.',
    ],
    consistencyRules: [
      'Prohibido asignar el motivo de una facción o personaje a otra entidad sin justificación narrativa mayor aprobada.',
    ],
    risks: 'Abusar de los leitmotivs en cada diálogo menor agotando su carga dramática antes de los giros principales.',
    approvalCriteria: [
      'Mapeo completo de apariciones de `MOT-01..06` a lo largo de las 50 misiones sin sobreexposición ni contradicciones.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-07)', 'PE-NB-1.0 (NB-19, NB-20)'],
    crossReferences: ['SIM-03', 'SIM-09', 'SIM-15', 'SIM-16'],
  },
  {
    id: 'sim_11',
    number: 11,
    code: 'SIM-11',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de cada una de las ocho regiones',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Lograr que cruzar la frontera entre sectores genere un desplazamiento emocional e inmediato incluso antes de mirar el mapa.',
    soughtIdentity:
      'Ocho biomas acústicos nítidamente diferenciados que cubren Vigía Sur/Cabo Negro, Nueva Ceuta, Puerto Bahía, Desguace/Puente/Pinar, Gibraltar, Aeropuerto, Islas y La Sierra.',
    mandatoryPrinciples: [
      'Vigía Sur / Cabo Negro: baliza luminosa mecánica, oleaje noble, faro y hospitalidad limpia.',
      'Desguace / Puente / Pinar: chapa suelta golpeada por ráfagas, copas densas de pino filtrando bruma, motores trucados lejanos.',
      'Aeropuerto: inmensidad vacía de hormigón, viento silbando en antenas de radar y zumbido eléctrico tenue.',
      'Las Islas: horizonte marino 360° sin tráfico terrestre ni reflejos urbanos, gaviotas solitarias y grutas marinas.',
      'La Sierra: torrenteras limpias de agua dulce, pinar alto, cencerros distantes y eco amplio de valle montañoso.',
    ],
    practicalExamples: [
      'En una prueba a ciegas de 15 segundos por región, cada una presenta al menos dos sonidos endémicos ausentes en las siete restantes.',
    ],
    consistencyRules: [
      'Las regiones base (1–4) y expansiones anuales (5–8) comparten física ambiental coherente cambiando solo textura de suelo, fauna, viento y arquitectura.',
    ],
    risks: 'Reutilizar los mismos bucles de ambiente rural o portuario entre regiones base y futuras expansiones por ahorrar presupuesto.',
    approvalCriteria: [
      'Prueba ciega de identificación regional superada al 90%+ en las 8 regiones definidas.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-11)', 'PE-AB-1.0 (AB-11..16)', 'PE-AU-1.0 (AU-16..20)'],
    crossReferences: ['SIM-02', 'SIM-12', 'SIM-13', 'SIM-14'],
  },
  {
    id: 'sim_12',
    number: 12,
    code: 'SIM-12',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de Nueva Ceuta',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Despertar nostalgia cálida de ciudad viva que se resiste a morir entre fachadas encaladas, patios y olor a sal.',
    soughtIdentity:
      'La ciudad humana: murmullo cercano tras contraventanas, campana civil de plaza, herramientas de ribera, fuentes públicas y radios domésticas.',
    mandatoryPrinciples: [
      'Su firma acústica es íntima y horizontal: fachadas próximas generan rebotes breves y acogedores sobre adoquín y cal.',
      'Incluso en tensión, Nueva Ceuta nunca suena como una ruina muerta: la vida vecinal y la Cofradía de Armadores laten en segundo plano.',
    ],
    practicalExamples: [
      'Al atravesar un callejón de Nueva Ceuta se encadenan el agua de una fuente, el martillo de un calafate y la voz lejana de una vecina cerrando una persiana de madera.',
    ],
    consistencyRules: [
      'El ruido industrial pesado o las sirenas militares no pueden eclipsar el pulso civil propio de la ciudad salvo durante toque de queda o ataque directo.',
    ],
    risks: 'Hacer que Nueva Ceuta suene igual que una ciudad zombie genérica vacía y silenciosa.',
    approvalCriteria: [
      'Presencia simultánea perceptible de capas civiles, oficio marítimo y reverberación de calle estrecha en calma diurna.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-12)', 'PE-NB-1.0 (NB-12)', 'PE-AU-1.0 (AU-16)'],
    crossReferences: ['SIM-11', 'SIM-24', 'SIM-28'],
  },
  {
    id: 'sim_13',
    number: 13,
    code: 'SIM-13',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de Puerto Bahía',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Transmitir escala colosal, vigilancia constante, sudor logístico y tensión burocrática armada.',
    soughtIdentity:
      'El latido pesado de la infraestructura: generadores diésel constantes, crujido de grúas pórtico, acero sobre goma de muelle, estachas y megafonía aduanera.',
    mandatoryPrinciples: [
      'A diferencia de la calidez civil de Nueva Ceuta, Puerto Bahía vibra en frecuencias graves industriales y reflejos largos sobre hormigón y agua.',
      'La presencia de la Guardia del Estrecho se percibe por el ritmo mecánico de controles, sirenas lentas y comunicados breves.',
    ],
    practicalExamples: [
      'De pie en el muelle 4 se perciben el zumbido de un carguero amarrado, la cadena tensa de un contenedor al viento y el beep distante de un lector aduanero.',
    ],
    consistencyRules: [
      'Todo muelle o nave industrial del puerto conserva continuidad acústica de hierro hueco y superficie de agua amplia.',
    ],
    risks: 'Saturar la mezcla con maquinaria ensordecedora que fatigue al jugador mientras comercia o negocia con facciones.',
    approvalCriteria: [
      'Contraste inmediato en menos de 5 segundos frente a Nueva Ceuta en audición comparativa directa.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-13)', 'PE-NB-1.0 (NB-13)', 'PE-AU-1.0 (AU-17)'],
    crossReferences: ['SIM-11', 'SIM-26', 'SIM-29'],
  },
  {
    id: 'sim_14',
    number: 14,
    code: 'SIM-14',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de Gibraltar',
    ownerRole: 'Principal Sound Designer & Audio Director',
    emotionalIntent:
      'Provocar claustrofobia vertical, peso histórico centenario y sospecha de secretos enterrados en piedra.',
    soughtIdentity:
      'Dualidad entre viento afilado en la cresta caliza expuesta y cámara mineral profunda dentro de galerías, túneles y compuertas blindadas.',
    mandatoryPrinciples: [
      'Dentro del Peñón, la roca no absorbe el sonido: devuelve ecos densos, fríos y largos de botas, goteo lento y acero hidráulico.',
      'El paso de exterior a túnel debe producir un alivio súbito del viento seguido de presión acústica cerrada.',
    ],
    practicalExamples: [
      'Tras soportar el rugido agudo del viento de altura en los miradores, cruzar una compuerta de acero sella el exterior y deja solo el eco mineral de una respiración y agua cayendo sobre caliza.',
    ],
    consistencyRules: [
      'Los Vigilantes del Peñón nunca suenan con ruido festivo ni motores civiles; su mundo es piedra, hierro antiguo y radio rebotada.',
    ],
    risks: 'Convertir las cavernas de Gibraltar en una cueva de fantasía llena de murmullos sobrenaturales irreales.',
    approvalCriteria: [
      'Autenticidad física de la transición cumbre <-> túnel verificada con grabaciones reales de galería caliza.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-14)', 'PE-NB-1.0 (NB-14)', 'PE-AU-1.0 (AU-18)'],
    crossReferences: ['SIM-11', 'SIM-27', 'SIM-28'],
  },
  {
    id: 'sim_15',
    number: 15,
    code: 'SIM-15',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de las siete facciones',
    ownerRole: 'Audio Director & Narrative Director',
    emotionalIntent:
      'Lograr que la identidad moral, ideológica y material de cada grupo se reconozca al instante antes de ver un solo escudo.',
    soughtIdentity:
      'Siete retratos sonoros únicos (Hermandad del Faro, Guardia del Estrecho, Cartel de la Bruma, Cofradía de Armadores, Consorcio del Aeropuerto, Vigilantes del Peñón e Hijos de la Sierra).',
    mandatoryPrinciples: [
      'Hermandad = madera cálida, vidrio médico y calma; Guardia = acero binario, cuero militar y doble beep táctico; Cartel = mandola seca, metal raspado y estática callejera.',
      'Cofradía = bronce marino y cadencia de remo 6/8; Consorcio = precisión eléctrica estéril; Vigilantes = piedra y compuerta; Sierra = agua, madera y bocina de montaña.',
    ],
    practicalExamples: [
      'Un mismo tiroteo suena distinto según quién participe: la Guardia coordina con órdenes breves y pitidos PTT uniformes, mientras el Cartel silba entre humo y acelera motores trucados.',
    ],
    consistencyRules: [
      'Toda nueva tropa, vehículo cosmético o evento asociado a una facción hereda su timbre obligatorio.',
    ],
    risks: 'Homogeneizar a los humanos armados para que todos los NPCs enemigos suenen exactamente igual.',
    approvalCriteria: [
      'Testers identifican la facción interviniente solo escuchando foley, tono de radio y stinger musical en el 85%+ de los ensayos.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-16)', 'PE-AB-1.0 (AB-24)', 'PE-AU-1.0 (AU-08)'],
    crossReferences: ['SIM-07', 'SIM-10', 'SIM-16', 'SIM-17'],
  },
  {
    id: 'sim_16',
    number: 16,
    code: 'SIM-16',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de los personajes principales',
    ownerRole: 'Voice Director & Music Director',
    emotionalIntent:
      'Convertir a cada protagonista y aliado clave en una presencia humana irreemplazable por voz, foley y color armónico.',
    soughtIdentity:
      'Firmas íntimas de El Navegante, Dra. Elena Soria, Capitana Nadia Al-Mansoor, Lucas Ferrer e Inspectora Clara Ríos.',
    mandatoryPrinciples: [
      'La firma de un personaje vive tanto en sus pequeños objetos personales (viales de Elena, herramientas de Lucas, llaves de Nadia, grabadora de Clara) como en su registro vocal.',
      'Las líneas clave preservan respiración, pausa y vacilación humana auténtica sin sobrecompresión radiofónica ni afectación teatral.',
    ],
    practicalExamples: [
      'Antes de que Elena Soria aparezca tras una cortina médica en Vigía Sur, se escuchan el tintineo suave de vidrio y tres notas de piano fieltro (`MOT-02`).',
    ],
    consistencyRules: [
      'Los accesorios de vestuario (`AB-22`) y objetos sonoros personales deben mantenerse inalterados entre actos salvo desgaste narrativo explícito.',
    ],
    risks: 'Escribir música heroica excesiva que tape los matices sutiles de interpretación vocal.',
    approvalCriteria: [
      'Coherencia verificada entre `CHARACTER_DOSSIERS` (`NB`), silueta visual (`AB`) y timbre vocal/foley en todas las escenas centrales.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-18, NB-19)', 'PE-AB-1.0 (AB-22)', 'PE-AU-1.0 (AU-07, AU-38)'],
    crossReferences: ['SIM-10', 'SIM-15', 'SIM-17'],
  },
  {
    id: 'sim_17',
    number: 17,
    code: 'SIM-17',
    partId: 'sim_part_3_regions_cast',
    title: 'Firma sonora de los antagonistas',
    ownerRole: 'Audio Director & Voice Director',
    emotionalIntent:
      'Inspirar respeto inquietante o pavor físico genuino sin recurrir jamás a voces demoníacas caricaturescas ni estridencias falsas.',
    soughtIdentity:
      'Tres rostros morales complejos (Comandante Mateo Varga, Darío Benítez, Dr. Tomás Galván) más las amenazas biológicas de la Horda (Caminantes, Corredores, Coloso).',
    mandatoryPrinciples: [
      'Antagonistas humanos: su peligro se expresa por control acústico del espacio (Varga impone silencio marcial y relojería; Darío manipula la niebla; Galván encierra el sonido en frío estéril).',
      'Infectados: sonidos nacidos exclusivamente de pulmones saturados, garganta rasgada y masa ósea/muscular real, jamás rugidos de monstruo sintético de ciencia ficción.',
    ],
    practicalExamples: [
      'El Coloso no ruge como un dragón digital: avanza con un jadeo húmedo cavernoso de caja torácica enorme y el crujido del suelo cediendo bajo su peso.',
    ],
    consistencyRules: [
      'Prohibido añadir filtros robóticos o infernales obvios a antagonistas humanos; su amenaza radica en sus convicciones y su dominio del entorno.',
    ],
    risks: 'Reducir a Mateo Varga, Darío o Galván a villanos musicales unidimensionales con acordes malignos de cliché.',
    approvalCriteria: [
      'Prueba auditiva de escenas de confrontación garantizando ambigüedad moral en humanos y verosimilitud orgánica en infectados.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-18, NB-20)', 'PE-GDB-1.0 (GDB-21)', 'PE-AU-1.0 (AU-11, AU-26)'],
    crossReferences: ['SIM-10', 'SIM-15', 'SIM-16', 'SIM-34'],
  },
];
