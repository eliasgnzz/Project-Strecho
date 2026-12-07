import {
  FactionLoreProfile,
  NarrativeBibleChapter,
  NarrativeBiblePartMeta,
  NarrativeDocumentControl,
  RegionLoreProfile,
  TimelineEraRow,
} from './types';

export const NB_DOCUMENT_CONTROL: NarrativeDocumentControl = {
  documentId: 'PE-NB-1.0',
  title: 'PROJECT ESTRECHO — Narrative Bible Oficial (Biblia Maestra del Universo)',
  subtitle: 'Las Voces del Estrecho · Historia, Facciones, Personajes y Narrativa Sistémica',
  permanentRuleQuote:
    '“La historia nunca existe solo para justificar el gameplay; el gameplay y el mundo existen para reforzar la historia, y la historia existe para dar significado a cada acción del jugador.”',
  version: '1.0.0',
  status: 'APROBADO POR COMITÉ DE REVISIÓN DE BIBLIAS · CANON OFICIAL DEL ESTUDIO',
  releaseDate: '2026-12-04',
  authoringRoles: [
    'Narrative Director',
    'Creative Director',
    'Lead Writer',
    'Worldbuilding Director',
    'Cinematic Director',
    'Principal Quest Designer',
  ],
  masterReferences: [
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Art Bible 1.0 (PE-AB-1.0)',
    'Live Operations & Monetization Master Plan v1.2.5',
  ],
  compulsoryPrinciples: [
    'Cada lugar cuenta una historia.',
    'Cada personaje tiene un propósito.',
    'Cada misión cambia algo.',
    'Cada facción posee intereses propios.',
    'Ningún antagonista es completamente malvado.',
    'Ningún aliado es completamente perfecto.',
    'Toda decisión tiene consecuencias.',
    'El mundo continúa evolucionando aunque el jugador no intervenga.',
    'El entorno también narra.',
    'La exploración recompensa al jugador con información, no solo con objetos.',
  ],
  committeeGovernanceRules: [
    'VERIFICACIÓN DE NO CONTRADICCIÓN: Ninguna línea de guion, biografía de expansión o evento de temporada entra en producción si contradice los sistemas de `PE-GDB-1.0`, la arquitectura de `PE-TB-1.0` o el tono/paletas de `PE-AB-1.0`.',
    'TRAZABILIDAD OBLIGATORIA: Cada capítulo de esta Narrative Bible (`NB-01`–`NB-50`) documenta sus dependencias exactas con `GDB-XX`, `TB-XX` y `AB-XX`.',
    'REGISTRO DE AFECTACIÓN: Toda modificación futura de canon, muertes de personajes o cambios geopolíticos en el Estrecho debe registrar qué otras Biblias (GDB, TB, AB, Business, QA) resultan afectadas antes de aprobarse.',
  ],
  coherenceMaintenanceNorms: [
    'Biblia Viva de Canon: prohibido inventar fechas, ciudades o personajes fuera del registro oficial sin ticket de revisión aprobado por Narrative Director y Worldbuilding Director.',
    'Coherencia Multijugador: las misiones principales admiten progresión cooperativa sin romper la agencia individual ni crear paradojas obvias de personajes vivos/muertos en instancias compartidas.',
    'Contención Tonal: cero elementos sobrenaturales mágicos o de ciencia ficción espacial; todo fenómeno responde a biología, climatología, política fronteriza y psicología humana.',
  ],
  revisionHistory: [
    {
      version: '0.5 – 0.7',
      date: '2026-Q2',
      authorRole: 'Lead Writer & Quest Design',
      summary: 'Establecimiento de la Hermandad del Faro, Guardia del Estrecho, Cartel de la Bruma, Frecuencia 144.8 MHz y primeros 4 capítulos jugables.',
      affectedBibles: ['PE-GDB-1.0', 'PE-TB-1.0'],
    },
    {
      version: '1.2.5',
      date: '2026-Q4',
      authorRole: 'Narrative & Live Ops Leads',
      summary: 'Alineación narrativa de los 8 Eventos Mundiales, Armas Conmemorativas con historia, 4 Expansiones anuales y arcos de 5 años.',
      affectedBibles: ['Live Ops v1.2.5', 'PE-AB-1.0'],
    },
    {
      version: '1.0.0 (NB)',
      date: '2026-12-04',
      authorRole: 'Narrative Director / Creative Director / Lead Writer',
      summary: 'Consolidación integral del canon de PROJECT ESTRECHO (50 capítulos, cronología completa, 8 regiones, 7 facciones, elenco profundo, 50 misiones principales, ADRs y matriz de trazabilidad).',
      affectedBibles: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'Business Bible', 'QA Bible'],
    },
  ],
};

export const NARRATIVE_BIBLE_PARTS: readonly NarrativeBiblePartMeta[] = [
  { id: 'nb_part_1_vision', numeral: 'Parte I', title: 'Visión, Filosofía, Emoción, Temas y Tono', chapterRange: 'Capítulos 1–5' },
  { id: 'nb_part_2_world_history', numeral: 'Parte II', title: 'Cronología, Pre-Colapso, Ciudades y 8 Regiones', chapterRange: 'Capítulos 6–12' },
  { id: 'nb_part_3_factions', numeral: 'Parte III', title: 'Las 7 Facciones y Conflictos del Estrecho', chapterRange: 'Capítulos 13–14' },
  { id: 'nb_part_4_characters', numeral: 'Parte IV', title: 'Personajes, Antagonistas, Relaciones y Arcos', chapterRange: 'Capítulos 15–20' },
  { id: 'nb_part_5_campaign', numeral: 'Parte V', title: 'Las Voces del Estrecho, 50 Misiones y Eventos', chapterRange: 'Capítulos 21–24' },
  { id: 'nb_part_6_emergent_lore', numeral: 'Parte VI', title: 'Narrativa Emergente, Ambiental, Lore, Radio y NPCs', chapterRange: 'Capítulos 25–32' },
  { id: 'nb_part_7_consequences_mp', numeral: 'Parte VII', title: 'Reputación, Consecuencias, Multijugador y Live Ops', chapterRange: 'Capítulos 33–39' },
  { id: 'nb_part_8_craft_direction', numeral: 'Parte VIII', title: 'Diálogos, Cinematografía, Actuación, Voz y Ritmo', chapterRange: 'Capítulos 40–45' },
  { id: 'nb_part_9_governance', numeral: 'Parte IX', title: 'Riesgos, Evolución 5 Años, ADRs, Matriz y Glosario', chapterRange: 'Capítulos 46–50' },
];

export const NARRATIVE_TIMELINE: readonly TimelineEraRow[] = [
  {
    id: 'tl_01',
    period: '2014 – 2022',
    title: 'Auge Logístico y Fracturas del Estrecho',
    keyEvents:
      'Construcción de la terminal modernizada de Puerto Bahía y ampliación residencial-comercial de Nueva Ceuta para gestionar el tránsito marítimo entre continentes. Tensiones aduaneras crecientes y aparición de redes de contrabando rápidas en lanchas.',
    worldImpact:
      'Infraestructura moderna mezclada con arquitectura tradicional y rutas clandestinas conocidas solo por prácticos locales.',
  },
  {
    id: 'tl_02',
    period: 'Otoño 2023 – Primavera 2024',
    title: 'El Incidente del Dragado Profundo y Primeros Brotes',
    keyEvents:
      'Durante obras de cimentación submarina cerca de una fosa anóxica del Estrecho y el accidente posterior de un buque frigorífico biológico, se liberan esporas fúngico-neurológicas latentes transportadas por la bruma salina de Levante.',
    worldImpact:
      'Colapso silencioso de aldeas pesqueras costeras; primeros síntomas de hipersensibilidad acústica e irreversibilidad neurológica ("Los Afectados").',
  },
  {
    id: 'tl_03',
    period: 'Junio 2024 (Día Cero)',
    title: 'Colapso del Transbordador Norte y Cuarentena Total',
    keyEvents:
      'El transbordador de evacuación "Estrella del Sur" pierde gobierno en plena niebla frente al Puente del Estrecho. La Guardia decreta cierre de fronteras, sella búnkeres costeros y corta las comunicaciones civiles generales.',
    worldImpact:
      'Aislamiento físico de ambas orillas; miles de civiles varados fundan refugios improvisados alrededor de puertos y faros.',
  },
  {
    id: 'tl_04',
    period: '2024 – 2025',
    title: 'Invierno del Hambre y Nacimiento de las Facciones',
    keyEvents:
      'La Dra. Elena Soria y el ingeniero Lucas Ferrer organizan la Hermandad del Faro en Vigía Sur y Cabo Negro. El Comandante Mateo Varga consolida la Guardia del Estrecho en Búnker Norte y Puerto Bahía. Darío Benítez ("El Práctico") agrupa a antiguos contrabandistas y desalojados en el Cartel de la Bruma tomando el Puente.',
    worldImpact:
      'Equilibrio tenso triangular: medicina y rutas navales (Faro), munición y orden autoritario (Guardia), combustible y peajes de paso (Cartel).',
  },
  {
    id: 'tl_05',
    period: '2026 (Año 0 · Inicio del Juego)',
    title: 'Despertar de Frecuencia 144.8 MHz ("Las Voces del Estrecho")',
    keyEvents:
      'Una portadora encriptada proveniente de los túneles del Peñón y del antiguo Aeropuerto sugiere la existencia de un protocolo médico-estatal intacto o un arma de contención final. El jugador llega por mar a Vigía Sur justo cuando estalla la disputa por las torres repetidoras.',
    worldImpact:
      'Arranca la campaña principal de 50 misiones y la apertura dinámica de rutas entre Nueva Ceuta, Puerto Bahía y Cabo Negro.',
  },
  {
    id: 'tl_06',
    period: 'Años 1 – 5 (Live Operations)',
    title: 'Reapertura de Gibraltar, Aeropuerto, Islas y La Sierra',
    keyEvents:
      'Cada año expande la geografía y las consecuencias colectivas de la comunidad: caída o reforma de los túneles de Gibraltar (Año 1), carrera por la pista aérea (Año 2), navegación hacia las Islas del Estrecho (Año 3) y ascenso hacia el agua limpia y refugios de La Sierra (Año 4+).',
    worldImpact:
      'El mundo evoluciona con nuevas facciones regionales, tratados de comercio y memoria histórica viva.',
  },
];

export const EIGHT_REGIONS_LORE: readonly RegionLoreProfile[] = [
  {
    id: 'reg_01',
    name: 'Costa de Cabo Negro y Vigía Sur',
    releasePhase: 'Lanzamiento Base',
    dominantFaction: 'Hermandad del Faro',
    atmosphereAndThemes: 'Supervivencia elemental, esperanza frágil, hospitalidad cautelosa bajo luz de faro.',
    historicalBackground:
      'Antiguo parque natural litoral y puesto de salvamento marítimo convertido en primer santuario médico-naval tras la cuarentena.',
  },
  {
    id: 'reg_02',
    name: 'Nueva Ceuta',
    releasePhase: 'Lanzamiento Base',
    dominantFaction: 'Cofradía de Armadores (influencia mixta Hermandad/Guardia)',
    atmosphereAndThemes: 'Vida civil obstinada, mercado negro, nostalgia mediterránea, intriga vecinal.',
    historicalBackground:
      'Ciudad portuaria amurallada parcialmente con contenedores y barricadas en sus cuestas encaladas tras el cierre fronterizo de 2024.',
  },
  {
    id: 'reg_03',
    name: 'Puerto Bahía',
    releasePhase: 'Lanzamiento Base',
    dominantFaction: 'Guardia del Estrecho (con gremios civiles portuarios)',
    atmosphereAndThemes: 'Disciplina férrea, logística pesada, corrupción burocrática, comercio estratégico.',
    historicalBackground:
      'El mayor nodo de mercancías del Estrecho; hoy funciona como aduana armada y puerta de trueque entre navíos.',
  },
  {
    id: 'reg_04',
    name: 'Desguace Este, Puente y Pinar de la Niebla',
    releasePhase: 'Lanzamiento Base',
    dominantFaction: 'Cartel de la Bruma / Zona Disputada',
    atmosphereAndThemes: 'Ley de frontera, peajes abusivos, supervivencia cruda, emboscadas en bruma.',
    historicalBackground:
      'Polígono de chatarrerías, bosques densos de pinos y el gran viaducto cortado donde el Cartel cobra tributo en combustible y munición.',
  },
  {
    id: 'reg_05',
    name: 'El Peñón (Gibraltar)',
    releasePhase: 'Expansión Anual',
    dominantFaction: 'Vigilantes del Peñón & Operaciones Guardia',
    atmosphereAndThemes: 'Secreto de estado, claustrofobia vertical, diplomacia fronteriza extrema.',
    historicalBackground:
      'Promontorio calizo horadado por túneles centenarios y búnkeres modernos sellados desde el Día Cero con archivos confidenciales de la epidemia.',
  },
  {
    id: 'reg_06',
    name: 'Complejo del Aeropuerto Costero',
    releasePhase: 'Expansión Anual',
    dominantFaction: 'Consorcio Técnico del Aeropuerto',
    atmosphereAndThemes: 'Promesa de evacuación, ciencia desesperada, lucha por queroseno y radares.',
    historicalBackground:
      'Aeródromo mixto civil-militar tomado por técnicos de vuelo y científicos que mantienen una pista despejada a la espera de enlace aéreo.',
  },
  {
    id: 'reg_07',
    name: 'Las Islas del Estrecho',
    releasePhase: 'Expansión Anual',
    dominantFaction: 'Cofradía Marítima / Corsarios del Levante',
    atmosphereAndThemes: 'Aislamiento insular, mística marinera, tesoros sumergidos, refugio puro.',
    historicalBackground:
      'Archipiélago menor de islotes calizos y antiguos faros donde los vientos dificultan la llegada de esporas, convirtiéndolo en santuario codiciado.',
  },
  {
    id: 'reg_08',
    name: 'La Sierra del Estrecho',
    releasePhase: 'Expansión Anual',
    dominantFaction: 'Hijos de la Sierra (Montaraces)',
    atmosphereAndThemes: 'Autosuficiencia rural, agua limpia de manantial, choque tradición vs ciudad.',
    historicalBackground:
      'Cadenas montañosas interiores con presas hidroeléctricas menores y aldeas agrícolas que cortaron puentes en 2024 para proteger sus acuíferos.',
  },
];

export const SEVEN_FACTIONS_LORE: readonly FactionLoreProfile[] = [
  {
    id: 'fac_01',
    name: 'Hermandad del Faro',
    category: 'Facción Principal',
    leader: 'Dra. Elena Soria & Lucas Ferrer',
    ideologyAndGoal:
      'Salvar vidas, preservar conocimiento médico y mantener encendidas las rutas marítimas seguras para cualquier superviviente.',
    internalFlawOrShadow:
      'Su idealismo provoca escasez crónica; a veces priorizan salvar desconocidos sobre proteger a sus propios voluntarios agotados.',
    diplomaticStanding: 'Aliada pragmática de la Cofradía · Tensión ética con Guardia · Hostil con el Cartel.',
  },
  {
    id: 'fac_02',
    name: 'Guardia del Estrecho',
    category: 'Facción Principal',
    leader: 'Comandante Mateo Varga',
    ideologyAndGoal:
      'Restaurar el orden institucional, custodiar arsenales y erradicar focos de infección mediante disciplina marcial y cuarentena estricta.',
    internalFlawOrShadow:
      'Rigidez autoritaria, racionamiento punitivo y encubrimiento de órdenes cuestionables emitidas durante el colapso de 2024.',
    diplomaticStanding: 'Domina Puerto Bahía y Búnker Norte · Coexistencia tensa con Hermandad · Guerra abierta con Cartel.',
  },
  {
    id: 'fac_03',
    name: 'Cartel de la Bruma',
    category: 'Facción Principal',
    leader: 'Darío Benítez ("El Práctico")',
    ideologyAndGoal:
      'Controlar el tráfico ilícito, pasos terrestres y combustible bajo la premisa de que los viejos estados traicionaron a los barrios costeros.',
    internalFlawOrShadow:
      'Saqueo depredador, extorsión armada a civiles y facciones internas violentas que Darío apenas logra contener.',
    diplomaticStanding: 'Controla Puente y Desguace Este · Hostil con Guardia y Hermandad (negocia bajo intereses puntuales).',
  },
  {
    id: 'fac_04',
    name: 'Cofradía de Armadores de Nueva Ceuta',
    category: 'Facción Regional / Expansión',
    leader: 'Capitana Nadia Al-Mansoor',
    ideologyAndGoal:
      'Defender la autonomía comercial de Nueva Ceuta, las flotillas pesqueras y el derecho de paso libre para el comercio civil.',
    internalFlawOrShadow:
      'Dispuesta a comerciar bajo cuerda incluso con contrabandistas del Cartel con tal de que no falte harina ni gasóleo en su ciudad.',
    diplomaticStanding: 'Neutral armada · Puente diplomático entre Nueva Ceuta, Hermandad y las Islas.',
  },
  {
    id: 'fac_05',
    name: 'Consorcio Técnico del Aeropuerto',
    category: 'Facción Regional / Expansión',
    leader: 'Dr. Tomás Galván',
    ideologyAndGoal:
      'Preservar laboratorios de virología, radares de largo alcance y logística aérea para reabrir contacto con centros continentales.',
    internalFlawOrShadow:
      'Elitismo tecnocrático: trata la crisis como un experimento de contención y exige entregas masivas de electrónicos y combustible a costa de barrios vecinos.',
    diplomaticStanding: 'Alianza reservada con Guardia · Recelo de Nueva Ceuta y la Hermandad.',
  },
  {
    id: 'fac_06',
    name: 'Vigilantes del Peñón (Gibraltar)',
    category: 'Facción Regional / Expansión',
    leader: 'Mayor Arthur Vance-Kerr',
    ideologyAndGoal:
      'Custodiar los túneles profundos del Peñón y sus archivos clasificados hasta verificar si la evacuación exterior es segura y legítima.',
    internalFlawOrShadow:
      'Paranoia aislacionista; mantuvieron cerradas las compuertas cuando cientos pedían refugio en la base del Peñón en 2024.',
    diplomaticStanding: 'Hermetismo armado · Solo dialoga mediante códigos militares o con la Guardia del Estrecho.',
  },
  {
    id: 'fac_07',
    name: 'Hijos de la Sierra (Montaraces)',
    category: 'Facción Regional / Expansión',
    leader: 'Matea "La Vieja del Agua" Salgado',
    ideologyAndGoal:
      'Proteger los embalses, cultivos de altura y bosques frente al saqueo urbano y la contaminación por esporas.',
    internalFlawOrShadow:
      'Desconfianza radical hacia todo forastero de la costa; utilizan cortes deliberados de suministro eléctrico y agua como medida de presión.',
    diplomaticStanding: 'Independientes · Comercian solo por trueque directo de medicinas con la Hermandad.',
  },
];

export const NB_CHAPTERS_PART_1: readonly NarrativeBibleChapter[] = [
  {
    id: 'nb_01',
    number: 1,
    code: 'NB-01',
    partId: 'nb_part_1_vision',
    title: 'Visión narrativa',
    ownerRole: 'Narrative Director & Creative Director',
    narrativeIntent:
      'Establecer el alma literaria y dramática de PROJECT ESTRECHO: contar la historia coral de un estrecho marítimo fracturado donde sobrevivir físicamente es solo el principio, y el verdadero conflicto radica en qué tipo de sociedad merece reconstruirse sobre las ruinas del colapso.',
    objectives: [
      'Asegurar que el universo narrativo se sienta habitado, plausible y en movimiento perpetuo incluso sin intervención directa del jugador.',
      'Integrar la trama central ("Las Voces del Estrecho") con el flujo emergente del mundo abierto persistente y el multijugador.',
      'Cumplir la norma narrativa permanente: gameplay, mundo e historia forman un único tejido indivisible.',
    ],
    mandatoryRules: [
      'Prohibido tratar la historia como cinemáticas pasivas desconectadas de la economía, el clima o la exploración del Estrecho.',
      'Toda revelación mayor debe nacer de investigar el mundo, ayudar/traicionar facciones o sobrevivir a sus consecuencias reales.',
      'Mantener absoluta coherencia con la identidad mediterránea de `PE-AB-1.0` y los sistemas de `PE-GDB-1.0`.',
    ],
    qualityStandards: [
      'Verosimilitud documental: diálogos, notas y emisiones suenan a personas reales del sur costero contemporáneo, nunca a discursos épicos medievales ni clichés hollywoodienses.',
    ],
    practicalExamples: [
      'La escasez de antibióticos en Nueva Ceuta no es solo una línea de texto: altera precios en `FactionEconomyManager`, genera patrullas desesperadas y desbloquea dilemas morales en las misiones de la Dra. Elena Soria.',
    ],
    gameplayImpact:
      'Da contexto emocional inmediato a saquear, construir una fogata en la lluvia, cruzar el mar de noche o elegir a quién vender suministros (`GDB-01`, `GDB-06`).',
    technicalImpact:
      'Exige que `QuestManager`, `FactionEconomyManager`, `WeatherManager` y `LiveOpsManager` intercambien eventos tipados para reflejar el estado narrativo del mundo (`TB-10`, `TB-18`).',
    artisticImpact:
      'Guía la composición ambiental, la pátina de los edificios y la identidad visual de las facciones descritas en `AB-04` y `AB-28`.',
    gdbRelation: 'Materializa la fantasía central y pilares creativos definidos en `GDB-01`, `GDB-02` y `GDB-26`.',
    tbRelation: 'Se apoya en la persistencia `ISaveable`, `EventBus` y catálogo `story_lore` de `TB-14`, `TB-15` y `TB-18`.',
    abRelation: 'Comparte el tono realista contenido ("Sal, Cal, Hierro y Faro") definido en `AB-01` y `AB-04`.',
    gdbDependencies: ['GDB-01', 'GDB-02', 'GDB-26'],
    tbDependencies: ['TB-10', 'TB-14', 'TB-18'],
    abDependencies: ['AB-01', 'AB-04'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0', 'PE-TB-1.0'],
    risks:
      'Derivar hacia una historia genérica de zombis sin identidad regional ni peso político.',
    approvalCriteria: [
      'Aprobación unánime del Comité de Revisión de Biblias verificando encaje con GDB 1.0 y AB 1.0.',
    ],
    crossReferences: ['NB-02', 'NB-04', 'NB-21', 'NB-45'],
  },
  {
    id: 'nb_02',
    number: 2,
    code: 'NB-02',
    partId: 'nb_part_1_vision',
    title: 'Filosofía narrativa',
    ownerRole: 'Narrative Director & Lead Writer',
    narrativeIntent:
      'Codificar los diez mandamientos narrativos que rigen cada diálogo, misión, archivo de lore y evento emergente durante todo el ciclo de vida del proyecto.',
    objectives: [
      'Garantizar ambigüedad moral adulta: no hay villanos de opereta ni santos infalibles.',
      'Recompensar la curiosidad orgánica del jugador: quien explora un barco varado o lee un diario comprende por qué el puente fue volado, sin explicárselo en un tutorial forzado.',
    ],
    mandatoryRules: [
      'Cada lugar cuenta una historia; cada personaje tiene un propósito; cada misión cambia algo.',
      'Ningún antagonista es completamente malvado; ningún aliado es completamente perfecto.',
      'El mundo continúa evolucionando aunque el jugador no intervenga (rotaciones de patrulla, mensajes de radio, cambios de clima y eventos mundiales).',
    ],
    qualityStandards: [
      'Regla de las "Tres Capas": toda escena o misión importante tiene un objetivo práctico (supervivencia), un conflicto interpersonal (personajes) y una pregunta moral sin respuesta fácil.',
    ],
    practicalExamples: [
      'Darío Benítez ("El Práctico") extorsiona en el Puente del Estrecho, pero si lees sus registros y hablas con antiguos estibadores descubres que salvó a cuarenta familias de morir de hambre cuando la Guardia selló los almacenes de Puerto Bahía.',
    ],
    gameplayImpact:
      'Fomenta rejugabilidad real (`GDB-37`) porque alianzas y decisiones alteran el acceso a puertos, precios comerciales y líneas de diálogo.',
    technicalImpact:
      'Requiere variables globales de estado narrativo (`NarrativeFlags`) serializadas por ranura y sincronizadas en sesiones cooperativas (`TB-14`, `TB-18`, `TB-32`).',
    artisticImpact:
      'Impone narrativa ambiental coherente en props, pintadas e interiores (`AB-11`, `AB-34`, `AB-35`).',
    gdbRelation: 'Refleja directamente la filosofía sistémica no lineal de `GDB-02` y `GDB-23`.',
    tbRelation: 'Demanda diseño de grafo de estados desacoplado en `QuestManager` (`TB-18`).',
    abRelation: 'Se apoya en historias visuales ambientales definidas en `AB-11` y `AB-35`.',
    gdbDependencies: ['GDB-02', 'GDB-23', 'GDB-25', 'GDB-37'],
    tbDependencies: ['TB-14', 'TB-17', 'TB-18'],
    abDependencies: ['AB-11', 'AB-34', 'AB-35'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'QA Bible'],
    risks: 'Riesgo: convertir la ambigüedad moral en cinismo nihilista donde nada importa. Mitigación: anclar cada dilema en vínculos humanos y progreso tangible de comunidades.',
    approvalCriteria: [
      'Todas las misiones y arcos superan la prueba de las Tres Capas del Lead Writer.',
    ],
    crossReferences: ['NB-01', 'NB-14', 'NB-17', 'NB-34'],
  },
  {
    id: 'nb_03',
    number: 3,
    code: 'NB-03',
    partId: 'nb_part_1_vision',
    title: 'Objetivos emocionales',
    ownerRole: 'Narrative Director & Creative Director',
    narrativeIntent:
      'Diseñar la curva emocional del jugador desde su primera noche desamparado en la playa hasta convertirse en una figura decisiva del futuro del Estrecho.',
    objectives: [
      'Evocar vulnerabilidad tangible al inicio -> camaradería ganada en refugios y fogatas -> peso moral ante decisiones sin salida limpia -> orgullo histórico tras años de evolución en el mundo.',
      'Equilibrar la tensión del peligro con instantes contemplativos genuinos (ver amanecer sobre Nueva Ceuta desde una barca en calma).',
    ],
    mandatoryRules: [
      'Nunca saturar al jugador con tragedia continua durante horas sin respiro; alternar picos de peligro con momentos de humanidad cotidiana y humor seco realista.',
    ],
    qualityStandards: [
      'Cada acto de la campaña principal y cada arco de personaje secundario debe declarar explícitamente la emoción dominante perseguida antes de escribir sus diálogos.',
    ],
    practicalExamples: [
      'Tras sobrevivir a la emboscada nocturna en el Puente del Estrecho (tensión/adrenalina), la misión siguiente lleva al jugador a encender la caldera comunitaria del Muelle Pesquero mientras dos ancianos discuten sobre cómo preparar el mejor café con achicoria (calidez/esperanza).',
    ],
    gameplayImpact:
      'Regula la fatiga emocional del jugador junto al ciclo día/noche (`DayNightManager`) y el metabolismo de supervivencia (`GDB-06`, `GDB-11`).',
    technicalImpact:
      'Sincroniza música dinámica (`AudioManager`), iluminación y ritmo de spawns de `AIManager` (`TB-16`, `TB-31`).',
    artisticImpact:
      'Usa la psicología del color de `AB-08` (ámbar refugio vs azul frío nocturno vs verde espora).',
    gdbRelation: 'Alineado con los objetivos de experiencia del jugador (`GDB-06`, `GDB-33`).',
    tbRelation: 'Vinculado al controlador de ritmo de audio y clima (`TB-10`, `TB-31`).',
    abRelation: 'Depende del uso emocional de luz y color (`AB-08`, `AB-23`).',
    gdbDependencies: ['GDB-06', 'GDB-11', 'GDB-21', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-16', 'TB-31'],
    abDependencies: ['AB-08', 'AB-23', 'AB-43'],
    affectedBiblesOnChange: ['Audio Design', 'PE-GDB-1.0'],
    risks: 'Riesgo: fatiga dramática o exceso de solemnidad melodramática. Mitigación: valles contemplativos tras picos de combate y humor costero seco.',
    approvalCriteria: [
      'Curva emocional aprobada por Creative Director y sincronizada con pistas dinámicas en AudioManager.',
    ],
    crossReferences: ['NB-04', 'NB-05', 'NB-44'],
  },
  {
    id: 'nb_04',
    number: 4,
    code: 'NB-04',
    partId: 'nb_part_1_vision',
    title: 'Temáticas principales',
    ownerRole: 'Narrative Director & Lead Writer',
    narrativeIntent:
      'Articular los ejes temáticos que unifican todas las historias del Estrecho: Frontera y Paso, Memoria vs Supervivencia, El Coste del Orden y Comunidad frente a Aislamiento.',
    objectives: [
      'Hacer que el Estrecho sea tanto un espacio geográfico como una metáfora constante: ¿se construyen puentes para cruzar o muros para protegerse?',
      'Explorar el dilema ético entre la libertad individual del superviviente y la seguridad colectiva exigida por las instituciones.',
    ],
    mandatoryRules: [
      'Toda misión secundaria o arco de facción debe reflejar al menos uno de los cuatro ejes temáticos centrales.',
      'Evitar sermones ideológicos explícitos: presentar hechos, testimonios contradictorios y consecuencias humanas para que el jugador juzgue.',
    ],
    qualityStandards: [
      'Cada facción encarna una respuesta distinta pero comprensible al mismo tema central.',
    ],
    practicalExamples: [
      'Un médico de la Hermandad oculta a un infectado en fase temprana porque es su hermano; el Comandante Varga ordena aislamiento inmediato; el jugador decide si delatar, ayudar a huir hacia las Islas o buscar suero experimental a riesgo propio.',
    ],
    gameplayImpact:
      'Los dilemas temáticos definen recompensas divergentes: reputación, acceso comercial o recursos médicos (`GDB-14`, `GDB-25`).',
    technicalImpact:
      'Bifurcaciones registradas como hechos inmutables en `SaveManager` y `QuestManager` (`TB-14`, `TB-18`).',
    artisticImpact:
      'Reflejado en fronteras físicas: alambradas portuarias frente a faros encendidos y balcones abiertos (`AB-04`, `AB-13`).',
    gdbRelation: 'Da sentido a facciones (`GDB-25`) y misiones (`GDB-26`, `GDB-27`).',
    tbRelation: 'Soportado por máquina de estados de diálogo y reputación (`TB-17`, `TB-18`, `TB-20`).',
    abRelation: 'Reforzado por contrastes arquitectónicos y vestimenta (`AB-12`, `AB-28`).',
    gdbDependencies: ['GDB-25', 'GDB-26', 'GDB-27'],
    tbDependencies: ['TB-17', 'TB-18', 'TB-20'],
    abDependencies: ['AB-04', 'AB-12', 'AB-28'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0'],
    risks: 'Riesgo: discursos moralizantes artificiales o maniqueísmo político. Mitigación: mostrar argumentos legítimos y contradicciones en cada facción.',
    approvalCriteria: [
      'Revisión editorial confirma equilibrio de perspectivas y cero sermones didácticos.',
    ],
    crossReferences: ['NB-05', 'NB-13', 'NB-14', 'NB-34'],
  },
  {
    id: 'nb_05',
    number: 5,
    code: 'NB-05',
    partId: 'nb_part_1_vision',
    title: 'Tono del universo',
    ownerRole: 'Creative Director & Narrative Director',
    narrativeIntent:
      'Definir con precisión quirúrgica el registro lingüístico, dramático y atmosférico de PROJECT ESTRECHO para impedir desvíos hacia la parodia, el melodrama vacío o la fantasía oscura.',
    objectives: [
      'Situar el tono en el realismo humano contemporáneo: seco, directo, táctil, con tensión contenida y destellos genuinos de afecto, ironía costera y dignidad.',
      'Mantener consistencia tonal entre cinemáticas principales, radio en vivo, descripciones de ítems de tienda (`Live Ops v1.2.5`) y conversaciones callejeras.',
    ],
    mandatoryRules: [
      'Prohibido el humor autorreferencial tipo meme, la épica fantástica grandilocuente ("Elegido del Estrecho") y el nihilismo gore gratuito.',
      'La violencia tiene peso y consecuencias emocionales; los personajes cansados hablan con economía de palabras.',
    ],
    qualityStandards: [
      'Cualquier texto publicado (desde un diálogo hasta una descripción de Pack Médico) pasa por filtro de tono del equipo narrativo antes de entrar en `DataManager`.',
    ],
    practicalExamples: [
      'En lugar de decir "¡Héroe, el destino de la humanidad pende de tus manos!", el Comandante Varga dice secamente: "Dos patrullas no volvieron del puente. Si traes esas baterías antes de que suba la marea, nadie en el muelle tres pasará frío esta noche".',
    ],
    gameplayImpact:
      'Aumenta la credibilidad de misiones y economiza tiempo de lectura en pantallas móviles sin perder fuerza (`GDB-34`).',
    technicalImpact:
      'Limita longitud de líneas de diálogo y locución en memoria/subtítulos (`TB-30`, `TB-31`).',
    artisticImpact:
      'Sostiene la sobriedad visual descrita en `AB-01`, `AB-37` y `AB-48`.',
    gdbRelation: 'Coherente con público objetivo adulto-joven y accesibilidad (`GDB-04`, `GDB-34`).',
    tbRelation: 'Afecta presupuestos de localización, texto y audio VO (`TB-15`, `TB-31`).',
    abRelation: 'Idéntico tono que la paleta realista y UI sobria de `AB-01`, `AB-37` y `AB-39`.',
    gdbDependencies: ['GDB-01', 'GDB-04', 'GDB-34'],
    tbDependencies: ['TB-15', 'TB-31'],
    abDependencies: ['AB-01', 'AB-37', 'AB-39'],
    affectedBiblesOnChange: ['Localization', 'Live Ops v1.2.5', 'PE-AB-1.0'],
    risks: 'Riesgo: fractura tonal entre la campaña seria y descripciones cosméticas/eventos Live Ops. Mitigación: filtro editorial único para guion, tienda y radio.',
    approvalCriteria: [
      '100% de textos de tienda, eventos y campaña superan auditoría de tono realista contemporáneo.',
    ],
    crossReferences: ['NB-01', 'NB-40', 'NB-43'],
  },
  {
    id: 'nb_06',
    number: 6,
    code: 'NB-06',
    partId: 'nb_part_2_world_history',
    title: 'Cronología completa del mundo',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Fijar la línea temporal oficial e inamovible desde la década previa al colapso hasta los cinco años proyectados de operaciones en vivo, evitando fechas contradictorias en documentos, grabaciones y diálogos.',
    objectives: [
      'Anclar todos los eventos históricos pasados (`2014–2025`), el presente jugable (`Año 0 · 2026`) y los hitos futuros (`Años 1–5`).',
      'Permitir a los escritores datar con exactitud periódicos viejos, cartas, registros médicos y emisiones grabadas.',
    ],
    mandatoryRules: [
      'Todo documento coleccionable (`LORE_*`) debe incluir fecha o referencia temporal compatible con `NARRATIVE_TIMELINE`.',
      'Prohibido reescribir los hechos fundacionales de Junio 2024 (Colapso del Transbordador) o sus fechas en futuras expansiones.',
    ],
    qualityStandards: [
      'Trazabilidad cronológica verificada: si un personaje dice haber servido cinco años en Puerto Bahía antes del cierre, su edad y expediente deben coincidir.',
    ],
    practicalExamples: [
      'Un periódico húmedo hallado en Nueva Ceuta lleva fecha "14 de junio de 2024 — Cierre temporal del paso marítimo por fenómeno de bruma densa", conectando directamente con el Registro 01 de la Dra. Elena Soria.',
    ],
    gameplayImpact:
      'Permite al jugador reconstruir por sí mismo el rompecabezas de qué ocurrió realmente antes de su llegada (`GDB-09`, `GDB-26`).',
    technicalImpact:
      'Indexa los registros `story_lore` en `DataManager` con metadatos temporales ordenables en el Códice del jugador (`TB-15`).',
    artisticImpact:
      'Determina el nivel de desgaste físico (2 años desde el colapso: óxido medio, vegetación incipiente en grietas, no ruinas selváticas de 50 años `AB-11`, `AB-20`).',
    gdbRelation: 'Define el marco temporal de misiones y expansiones (`GDB-26`, `GDB-40`).',
    tbRelation: 'Sincronizado con `story_lore` en `DataManager` y reloj persistente (`TB-15`, `TB-46`).',
    abRelation: 'Calibra exactamente la pátina de deterioro de ~2 años definida en `AB-10` y `AB-11`.',
    gdbDependencies: ['GDB-01', 'GDB-26', 'GDB-40'],
    tbDependencies: ['TB-15', 'TB-46', 'TB-47'],
    abDependencies: ['AB-10', 'AB-11', 'AB-49'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-GDB-1.0', 'Live Ops v1.2.5'],
    diagramAscii:
      '[2014-2022 Auge Logístico] -> [2023 Dragado/Esporas] -> [Jun 2024 Día Cero: Transbordador]\n' +
      '       -> [2024-2025 Invierno del Hambre & Facciones] -> [2026 Año 0: Campaña Base]\n' +
      '       -> [Año 1: Gibraltar | Año 2: Aeropuerto | Año 3: Islas | Año 4+: La Sierra]',
    risks: 'Riesgo: fechas contradictorias introducidas por escritores de secundarias o expansiones futuras. Mitigación: validación automática contra `NARRATIVE_TIMELINE` antes de publicar.',
    approvalCriteria: [
      'Cero discrepancias cronológicas en auditoría cruzada de `story_lore`, diálogos y misiones.',
    ],
    crossReferences: ['NB-07', 'NB-11', 'NB-28', 'NB-47'],
  },
  {
    id: 'nb_07',
    number: 7,
    code: 'NB-07',
    partId: 'nb_part_2_world_history',
    title: 'Historia previa a los acontecimientos del juego',
    ownerRole: 'Worldbuilding Director & Lead Writer',
    narrativeIntent:
      'Explicar de forma verosímil, científica y políticamente creíble qué desencadenó la crisis del Estrecho, por qué las autoridades externas sellaron el perímetro y cómo nació la nueva realidad antes del primer minuto jugable.',
    objectives: [
      'Evitar el tópico de "apocalipsis global instantáneo sin explicación": la crisis es un bloqueo regional severo agravado por un patógeno marino-neurológico de esporas y colapso institucional.',
      'Mantener misterio genuino sobre si las respuestas en `144.8 MHz` provienen de rescate legítimo, intereses privados o remanentes atrapados.',
    ],
    mandatoryRules: [
      'El origen biológico del patógeno ("Espora Salina del Estrecho") nunca se explica como magia ni extraterrestres; responde a sedimentos antiguos liberados y mutación accidental en carga biológica.',
      'El mundo exterior no está necesariamente destruido en polvo, pero mantiene un cordón sanitario férreo marítimo y aéreo que hace casi imposible salir sin autorización de los repetidores del Peñón/Aeropuerto.',
    ],
    qualityStandards: [
      'Coherencia con los registros `lore_01`, `lore_02` y `lore_03` ya implementados en el motor.',
    ],
    practicalExamples: [
      'Documentos de aduana revelan que el buque siniestrado en 2024 transportaba muestras ambientales de fosa marina hacia un laboratorio del Aeropuerto Costero antes de hundirse en el temporal de Levante.',
    ],
    gameplayImpact:
      'Explica la presencia de suministros modernos, zonas contaminadas localizadas y la importancia estratégica de faros, radios y barcos (`GDB-11`, `GDB-19`).',
    technicalImpact:
      'Fija las reglas de dispersión de esporas y eventos climáticos de `WeatherManager` y `PlayerManager` (`TB-10`).',
    artisticImpact:
      'Justifica las marcas de cuarentena amarillas/negras, búnkeres sellados y contenedores médicos en puertos (`AB-14`, `AB-16`).',
    gdbRelation: 'Sustenta las mecánicas de infección, clima y exploración (`GDB-09`, `GDB-11`, `GDB-20`).',
    tbRelation: 'Alineado con `DataManager` (`story_lore`) y sistemas biológicos (`TB-15`).',
    abRelation: 'Explica el verde espora contenido (`AB-08`) y arquitectura reciente cerrada (`AB-12`).',
    gdbDependencies: ['GDB-01', 'GDB-09', 'GDB-11', 'GDB-20'],
    tbDependencies: ['TB-15', 'TB-18'],
    abDependencies: ['AB-08', 'AB-11', 'AB-14'],
    affectedBiblesOnChange: ['Narrative Expansions', 'PE-GDB-1.0', 'PE-AB-1.0'],
    risks: 'Riesgo: explicaciones pseudocientíficas inverosímiles o desvelar demasiado pronto el misterio completo en el Acto I. Mitigación: dosificación forense por capas hasta Año 2.',
    approvalCriteria: [
      'Aprobado por Worldbuilding Director verificando compatibilidad íntegra con `lore_01..03`.',
    ],
    crossReferences: ['NB-06', 'NB-12', 'NB-21', 'NB-27'],
  },
  {
    id: 'nb_08',
    number: 8,
    code: 'NB-08',
    partId: 'nb_part_2_world_history',
    title: 'Fundación de Nueva Ceuta',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Dotar a Nueva Ceuta de historia fundacional, identidad urbana propia y memoria cívica que explique su arquitectura, sus gremios comerciales y su importancia cultural en el Estrecho.',
    objectives: [
      'Narrar cómo un antiguo enclave comercial costero se transformó tras la cuarentena en una ciudad-refugio autogestionada sostenida por armadores locales, médicos y vecinos.',
      'Evitar cualquier copia literal geopolítica real construyendo una historia urbana ficticia verosímil.',
    ],
    mandatoryRules: [
      'Nueva Ceuta representa la continuidad civil: aquí importan las asambleas de barrio, las celebraciones como el Carnaval de Nueva Ceuta y el comercio diario.',
      'Mantener coherencia total con `AB-13` (Arquitectura de Nueva Ceuta).',
    ],
    qualityStandards: [
      'Cada barrio de Nueva Ceuta tiene al menos un nombre histórico local y una anécdota fundacional reflejada en rótulos o NPCs.',
    ],
    practicalExamples: [
      'La "Cuesta de los Faroleros" recibe su nombre porque, durante el apagón de 2024, los vecinos colgaron lámparas de aceite de oliva cada noche para que las barcas de pesca no chocaran contra los arrecifes.',
    ],
    gameplayImpact:
      'Sirve como gran hub comercial neutral-civil, centro de crafteo artesanal y sede de eventos culturales (`GDB-08`, `GDB-15`, `GDB-29`).',
    technicalImpact:
      'Referenciada por `WorldManager`, tablas `world_events` y misiones urbanas (`TB-12`, `TB-38`).',
    artisticImpact:
      'Sustenta el uso de cal blanca, toldos, tendederos y decoraciones de Carnaval definidas en `AB-13`.',
    gdbRelation: 'Conecta diseño urbano (`GDB-08`) con comercio y eventos mundiales (`GDB-15`, `GDB-29`).',
    tbRelation: 'Alineado con streaming urbano y sockets de eventos en `TB-12` y `TB-38`.',
    abRelation: 'Base narrativa directa para el diseño visual de `AB-13` y `AB-36`.',
    gdbDependencies: ['GDB-08', 'GDB-15', 'GDB-29'],
    tbDependencies: ['TB-12', 'TB-38'],
    abDependencies: ['AB-09', 'AB-13', 'AB-36'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'Live Ops v1.2.5'],
    risks: 'Riesgo: presentar Nueva Ceuta como mero decorado estático o copia literal de una ciudad real. Mitigación: toponimia ficticia propia y micro-historias vecinales vivas.',
    approvalCriteria: [
      'Validación conjunta con Environment Art Director confirmando correspondencia 1:1 con `AB-13`.',
    ],
    crossReferences: ['NB-09', 'NB-10', 'NB-11', 'NB-37'],
  },
  {
    id: 'nb_09',
    number: 9,
    code: 'NB-09',
    partId: 'nb_part_2_world_history',
    title: 'Fundación de Puerto Bahía',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Establecer el origen histórico e industrial de Puerto Bahía como el gran nodo logístico del Estrecho y explicar cómo pasó de terminal de contenedores civil a bastión aduanero compartido entre gremios y la Guardia del Estrecho.',
    objectives: [
      'Explicar la coexistencia tensa entre estibadores civiles atrapados en el puerto y el mando militar del Comandante Varga.',
      'Convertir los seis muelles numerados en escenarios de conflicto laboral, contrabando y reconstrucción marítima.',
    ],
    mandatoryRules: [
      'Puerto Bahía nunca es una base militar estéril: siempre conserva el pulso sucio y trabajador de su origen portuario.',
    ],
    qualityStandards: [
      'Cada muelle tiene historia propia legible en contenedores sellados, registros de carga y conversaciones de estibadores.',
    ],
    practicalExamples: [
      'El Muelle 4 permanece precintado desde la noche en que dos cargueros chocaron tratando de huir del cordón sanitario; hoy alberga chatarra sumergida valiosa y patrullas nerviosas de la Guardia.',
    ],
    gameplayImpact:
      'Principal centro de comercio de alto volumen, atraque naval, combustible y sede del Festival del Puerto (`GDB-15`, `GDB-19`, `GDB-29`).',
    technicalImpact:
      'Conecta economía regional (`FactionEconomyManager`) y spawn marítimo (`VehicleManager`, `TB-24`).',
    artisticImpact:
      'Da sentido a la monumentalidad de grúas, aduanas acristaladas reforzadas y supergrafía de muelles en `AB-14` y `AB-18`.',
    gdbRelation: 'Ancla narrativa de `GDB-08`, `GDB-14`, `GDB-15` y `GDB-19`.',
    tbRelation: 'Alineado con `TB-12`, `TB-20`, `TB-21` y `TB-24`.',
    abRelation: 'Base histórica y de atmósfera para `AB-14` y `AB-18`.',
    gdbDependencies: ['GDB-08', 'GDB-14', 'GDB-15', 'GDB-19', 'GDB-29'],
    tbDependencies: ['TB-12', 'TB-20', 'TB-24'],
    abDependencies: ['AB-14', 'AB-18', 'AB-36'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-GDB-1.0'],
    risks: 'Riesgo: reducir Puerto Bahía a una fortaleza militar uniforme sin pulso trabajador. Mitigación: convivencia explícita entre estibadores, armadores y controles de la Guardia.',
    approvalCriteria: [
      'Revisión conjunta con Level Design y Art confirma historia única identificable por muelle.',
    ],
    crossReferences: ['NB-08', 'NB-10', 'NB-13', 'NB-14'],
  },
  {
    id: 'nb_10',
    number: 10,
    code: 'NB-10',
    partId: 'nb_part_2_world_history',
    title: 'Fundación de Gibraltar dentro del universo',
    ownerRole: 'Worldbuilding Director & Expansion Narrative Lead',
    narrativeIntent:
      'Crear la historia ficticia e integrada del Peñón dentro del universo de PROJECT ESTRECHO: un enclave fronterizo estratégico con siglos de fortificaciones excavadas en piedra caliza que tras 2024 cerró sus compuertas convirtiéndose en el mayor enigma político y científico del mapa.',
    objectives: [
      'Respetar la sensibilidad histórica real reinterpretando el promontorio como una jurisdicción especial ficticia ("Territorio Franco del Peñón") custodiada por los Vigilantes del Peñón.',
      'Preparar narrativamente desde el juego base (emisiones en `144.8 MHz`, rumores de puerto) la llegada de la Expansión 1 (`Gibraltar`) y el evento `Operación Gibraltar`.',
    ],
    mandatoryRules: [
      'Prohibido reproducir banderas oficiales actuales o conflictos diplomáticos partidistas reales; el enfoque se centra en la supervivencia, el secreto de las galerías subterráneas y los acuerdos rotos durante la cuarentena.',
    ],
    qualityStandards: [
      'Las referencias al Peñón en Año 0 deben despertar intriga sin prometer respuestas simples.',
    ],
    practicalExamples: [
      'Los Vigilantes sellaron los túneles superiores en julio de 2024 obedeciendo un protocolo automatizado; dos años después, las puertas siguen cerradas mientras alguien dentro emite coordenadas encriptadas cada medianoche.',
    ],
    gameplayImpact:
      'Motiva exploración hacia el nordeste, misiones de largo aliento y la primera gran expansión (`GDB-40`, `Live Ops v1.2.5`).',
    technicalImpact:
      'Se integra sin fricciones mediante streaming de expansión (`TB-46`) y tablas `expansions` en `DataManager`.',
    artisticImpact:
      'Justifica las compuertas blindadas en roca viva, baterías antiguas y contrastes anglo-mediterráneos de `AB-15`.',
    gdbRelation: 'Sustenta el diseño de expansión `GDB-40` y evento `GDB-29`.',
    tbRelation: 'Alineado con arquitectura extensible de `TB-46` y `TB-49`.',
    abRelation: 'Base de canon directa para `AB-15`.',
    gdbDependencies: ['GDB-08', 'GDB-29', 'GDB-40'],
    tbDependencies: ['TB-15', 'TB-38', 'TB-46'],
    abDependencies: ['AB-15', 'AB-49'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-AB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: roces políticos reales o expectativas de acceso prematuro antes de la Expansión 1. Mitigación: enfoque de ficción autónoma ("Territorio Franco") y puerta narrativa clara en Año 1.',
    approvalCriteria: [
      'Aprobación de Comité de Revisión verificando neutralidad geopolítica real y coherencia con `AB-15`.',
    ],
    crossReferences: ['NB-11', 'NB-13', 'NB-21', 'NB-39'],
  },
  {
    id: 'nb_11',
    number: 11,
    code: 'NB-11',
    partId: 'nb_part_2_world_history',
    title: 'Historia de las ocho regiones',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Definir la historia pasada, identidad social, recursos estratégicos y cicatrices específicas de cada una de las ocho regiones del universo (4 sectores base + 4 zonas de expansión).',
    objectives: [
      'Hacer que cada región tenga voz propia, jerga local, conflictos particulares y evolución visible con el paso de las estaciones.',
      'Mantener una transición orgánica desde el mapa continuo base hacia las cuatro expansiones del plan a 5 años.',
    ],
    mandatoryRules: [
      'Ninguna región puede ser "un bioma vacío sin historia"; incluso el Pinar de la Niebla guarda antiguos observatorios forestales y refugios clandestinos.',
    ],
    qualityStandards: [
      'Cada región cuenta con al menos 3 hitos históricos canonizados en `EIGHT_REGIONS_LORE` y 5+ piezas de lore ambiental planificadas.',
    ],
    practicalExamples: [
      'En el Pinar de la Niebla (sector `poi_bosque`), antiguos guardas forestales intentaron talar cortafuegos para frenar caravanas del Cartel; hoy sus casetas carbonizadas sirven como puestos de caza para ciervos y acecho de lobos.',
    ],
    gameplayImpact:
      'Incentiva viajar entre regiones no solo por botín distinto, sino por desbloquear historias conectadas (`GDB-08`, `GDB-09`).',
    technicalImpact:
      'Mapeado sobre `WORLD_POIS` y expansión de rejilla 400×400m en `WorldManager` (`TB-12`, `TB-46`).',
    artisticImpact:
      'Define la identidad visual diferenciada de `AB-03`, `AB-13`–`AB-21`.',
    gdbRelation: 'Directamente acoplado a `GDB-07`, `GDB-08` y `GDB-40`.',
    tbRelation: 'Alineado con partición territorial de `TB-12` y `TB-46`.',
    abRelation: 'Proporciona trasfondo narrativo a todos los biomas y ciudades en `AB-13`–`AB-21`.',
    gdbDependencies: ['GDB-07', 'GDB-08', 'GDB-09', 'GDB-40'],
    tbDependencies: ['TB-12', 'TB-15', 'TB-46'],
    abDependencies: ['AB-03', 'AB-13', 'AB-14', 'AB-15', 'AB-16', 'AB-17', 'AB-20', 'AB-21'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: biomas genéricos desconectados de la historia regional. Mitigación: cada sector exige 3 hitos históricos y pistas ambientales propias.',
    approvalCriteria: [
      'Las 8 regiones disponen de dossier completo en `EIGHT_REGIONS_LORE` sincronizado con `WORLD_POIS`.',
    ],
    crossReferences: ['NB-08', 'NB-09', 'NB-10', 'NB-12', 'NB-39'],
  },
  {
    id: 'nb_12',
    number: 12,
    code: 'NB-12',
    partId: 'nb_part_2_world_history',
    title: 'Historia del Estrecho',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Concebir el Estrecho marítimo no como un fondo decorativo de agua, sino como el eje mitológico, histórico y geopolítico que da nombre e identidad al juego.',
    objectives: [
      'Integrar tradiciones marineras reales transformadas por la crisis: los vientos de Levante y Poniente como fuerzas que dictan qué semanas se puede cruzar, pescar o contrabandear.',
      'Convertir los pecios, boyas sonoras, faros históricos y corrientes en archivos vivos de memoria marítima.',
    ],
    mandatoryRules: [
      'Los personajes siempre hablan del mar con respeto práctico: las mareas, el viento de Levante y los bajos rocosos condicionan planes militares y comerciales.',
    ],
    qualityStandards: [
      'Coherencia absoluta con `GDB-19` (Embarcaciones), `GDB-20` (Clima) y `AB-19` (Mar y agua).',
    ],
    practicalExamples: [
      'Durante el evento `Temporal de Levante`, los marineros narran historias de cargueros antiguos varados en la Barra del Cabo Negro cuyo casco aparece parcialmente descubierto en bajamar.',
    ],
    gameplayImpact:
      'Hace significativa la navegación marítima (`GDB-19`) y justifica eventos climáticos mundiales (`GDB-29`).',
    technicalImpact:
      'Sincronizado con `WeatherManager` y física naval `VehicleManager` (`TB-24`, `TB-38`).',
    artisticImpact:
      'Alimenta las referencias de faros, oleaje y restos marinos de `AB-17`, `AB-18` y `AB-19`.',
    gdbRelation: 'Eje temático de `GDB-01`, `GDB-19`, `GDB-20` y `GDB-29`.',
    tbRelation: 'Alineado con `TB-24` y `TB-38`.',
    abRelation: 'Sustenta el motivo rector "Sal, Cal, Hierro y Faro" de `AB-04` y `AB-19`.',
    gdbDependencies: ['GDB-01', 'GDB-19', 'GDB-20', 'GDB-29'],
    tbDependencies: ['TB-24', 'TB-38'],
    abDependencies: ['AB-04', 'AB-17', 'AB-18', 'AB-19'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-GDB-1.0'],
    risks: 'Riesgo: tratar las rutas navales como simple atajo rápido sin peligro ni memoria. Mitigación: integrar vientos, pecios históricos y voces en `144.8 MHz` sobre el agua.',
    approvalCriteria: [
      'Validación con `VehicleManager` y `WeatherManager` asegurando coherencia entre viento de Levante y relatos.',
    ],
    crossReferences: ['NB-06', 'NB-11', 'NB-37'],
  },
  {
    id: 'nb_13',
    number: 13,
    code: 'NB-13',
    partId: 'nb_part_3_factions',
    title: 'Historia de las siete facciones',
    ownerRole: 'Worldbuilding Director & Lead Writer',
    narrativeIntent:
      'Desarrollar el trasfondo, estructura interna, contradicciones y evolución de las siete facciones del universo: las 3 fuerzas motrices del lanzamiento (`Hermandad del Faro`, `Guardia del Estrecho`, `Cartel de la Bruma`) más las 4 facciones civiles y de expansión (`Cofradía de Armadores`, `Consorcio Técnico`, `Vigilantes del Peñón`, `Hijos de la Sierra`).',
    objectives: [
      'Asegurar compatibilidad perfecta con las 3 facciones jugables registradas en `DataManager` (`hermandad`, `guardia`, `cartel`) mientras las otras 4 amplían el tapiz político en misiones, comercio local y expansiones sin romper IDs existentes.',
      'Dotar a cada facción de razones legítimas para sus métodos y sombras éticas claras.',
    ],
    mandatoryRules: [
      'Ninguna facción actúa de forma estúpida o malvada sin motivo: cada una persigue seguridad, autonomía o supervivencia desde su trauma concreto del Día Cero.',
      'Las tablas base `factions` de `DataManager` conservan intactas las facciones principales; las facciones regionales/expansión se añaden mediante extensión progresiva (`TB-46`).',
    ],
    qualityStandards: [
      'Cada facción dispone de jerga propia, saludos o señas de radio, símbolos en `AB-28` y un líder con arco propio.',
    ],
    practicalExamples: [
      'La Cofradía de Nueva Ceuta respeta a la Hermandad por sus médicos, pero desconfía tanto de los toques de queda de la Guardia como de los peajes del Cartel, manteniendo pactos secretos para salvar cargamentos de grano.',
    ],
    gameplayImpact:
      'Sostiene el sistema de reputación, variación de precios, acceso a misiones exclusivas y patrullas dinámicas (`GDB-14`, `GDB-25`).',
    technicalImpact:
      'Mapeado sobre `FactionEconomyManager` y ampliable por tabla en `TB-20`, `TB-46`.',
    artisticImpact:
      'Reflejado directamente en vestimenta, acentos cromáticos y estarcidos de `AB-28` y `AB-36`.',
    gdbRelation: 'Expande el canon político de `GDB-25` y `GDB-40`.',
    tbRelation: 'Respeta `FACTIONS_CATALOG` en `DataManager` y extensibilidad `TB-46`.',
    abRelation: 'Vinculado a la codificación de silueta + color + emblema de `AB-28`.',
    gdbDependencies: ['GDB-14', 'GDB-25', 'GDB-40'],
    tbDependencies: ['TB-15', 'TB-20', 'TB-46'],
    abDependencies: ['AB-08', 'AB-28', 'AB-36'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0', 'PE-TB-1.0'],
    diagramAscii:
      '[Hermandad del Faro] <--- (Alianza médica / Tensión ética) ---> [Guardia del Estrecho]\n' +
      '         |                                                             |\n' +
      '   (Trueque agua)                                              (Guerra de peajes)\n' +
      '         v                                                             v\n' +
      '[Hijos de la Sierra]     [Cofradía Nueva Ceuta] <====> [Cartel de la Bruma]\n' +
      '                                                                       ^\n' +
      '[Consorcio Aeropuerto] <---- (Protocolo 144.8) ----> [Vigilantes del Peñón]',
    risks: 'Riesgo: desincronización entre las 3 facciones base de `DataManager` y las 4 facciones civiles/expansión. Mitigación: contrato estricto `ADR-NAR-002` con extensión progresiva.',
    approvalCriteria: [
      'Las 7 facciones pasan validación de identidad visual (`AB-28`), económica (`GDB-14`) y dramática.',
    ],
    crossReferences: ['NB-14', 'NB-16', 'NB-17', 'NB-33'],
  },
  {
    id: 'nb_14',
    number: 14,
    code: 'NB-14',
    partId: 'nb_part_3_factions',
    title: 'Conflictos políticos, económicos y sociales',
    ownerRole: 'Worldbuilding Director & Narrative Director',
    narrativeIntent:
      'Convertir la escasez de recursos reales (agua potable, antibióticos, combustible, munición, electricidad y acceso marítimo) en el motor constante de la fricción dramática y económica del Estrecho.',
    objectives: [
      'Conectar cada conflicto político con un cuello de botella material palpable en la partida.',
      'Evitar conflictos abstractos: cuando la Guardia sube aranceles en Puerto Bahía o Hijos de la Sierra cierran una válvula de agua, el jugador siente las consecuencias en precios, misiones y diálogo callejero.',
    ],
    mandatoryRules: [
      'Todo conflicto mayor entre facciones debe ofrecer al menos dos vías de resolución o posicionamiento al jugador con pros y contras claros.',
    ],
    qualityStandards: [
      'Alineación matemática-narrativa con los multiplicadores dinámicos de `FactionEconomyManager` (`TB-20`).',
    ],
    practicalExamples: [
      'La disputa por las baterías industriales del Desguace Este enfrenta a Lucas Ferrer (las necesita para mantener la lente del Faro de Cabo Negro activa en la niebla) contra los ingenieros de la Guardia (las exigen para las cámaras frigoríficas de vacunas en Búnker Norte).',
    ],
    gameplayImpact:
      'Convierte el comercio, el saqueo y la diplomacia en elecciones significativas con repercusión en precios y botín (`GDB-14`, `GDB-15`, `GDB-25`).',
    technicalImpact:
      'Dispara ajustes de reputación y disponibilidad en `FactionEconomyManager` y `LiveOpsManager` (`TB-20`, `TB-38`).',
    artisticImpact:
      'Se expresa visualmente en colas de racionamiento, apagones sectoriales nocturnos y carteles de protesta/propaganda (`AB-34`, `AB-36`).',
    gdbRelation: 'Unifica economía (`GDB-14`), facciones (`GDB-25`) y equilibrio (`GDB-41`).',
    tbRelation: 'Enlazado con `TB-18`, `TB-20` y `TB-21`.',
    abRelation: 'Se manifiesta en señalética territorial y estados lumínicos de `AB-24` y `AB-36`.',
    gdbDependencies: ['GDB-14', 'GDB-15', 'GDB-25', 'GDB-41'],
    tbDependencies: ['TB-18', 'TB-20', 'TB-21'],
    abDependencies: ['AB-24', 'AB-36'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'Business/Economy Design'],
    risks: 'Riesgo: conflictos políticos meramente declarativos sin impacto en economía ni misiones. Mitigación: todo conflicto modifica precios, accesos o patrullas.',
    approvalCriteria: [
      'Pruebas integradas verifican coherencia entre diálogos de escasez y precios reales en `FactionEconomyManager`.',
    ],
    crossReferences: ['NB-13', 'NB-21', 'NB-33', 'NB-34'],
  },
];
