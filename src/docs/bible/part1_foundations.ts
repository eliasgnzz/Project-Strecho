import { BibleChapter, BiblePartMeta, DocumentControlMetadata } from './types';

export const GDB_DOCUMENT_CONTROL: DocumentControlMetadata = {
  documentId: 'PE-GDB-1.0',
  title: 'PROJECT ESTRECHO — Game Design Bible (Documento Maestro Oficial)',
  version: '1.0.0',
  status: 'APROBADO PARA PRODUCCIÓN · FUENTE DE VERDAD ÚNICA',
  targetEngine: 'Unity 6 LTS (Arquitectura modular desacoplada + prototipo de validación web v1.2.5)',
  targetPlatforms: ['PC (Windows / Linux / Steam Deck)', 'Tablets (iPadOS / Android)', 'Teléfonos Móviles (iOS / Android)'],
  authoringRoles: ['Creative Director', 'Lead Game Designer', 'Principal Game Designer'],
  revisionHistory: [
    {
      version: '0.1',
      date: '2026-Q1',
      authorRole: 'Systems Architecture & Lead Design',
      summary: 'Fundación estructural desacoplada (15 gestores base, EventBus, ServiceRegistry, SaveManager multi-ranura).',
    },
    {
      version: '0.2 – 1.1',
      date: '2026-Q2/Q3',
      authorRole: 'Core Gameplay & World Design',
      summary: 'Validación jugable en mundo abierto de 3200×3200m, metabolismo de supervivencia, combate, vehículos, construcción, IA y facciones.',
    },
    {
      version: '1.2.5',
      date: '2026-Q4',
      authorRole: 'Live Operations & Economy Design',
      summary: 'Plan Maestro de Operaciones en Vivo, modelo anti-Pay-to-Win, Pase del Estrecho de 100 niveles, 8 eventos mundiales y roadmap a 5 años.',
    },
    {
      version: '1.0.0 (GDB)',
      date: '2026-12-04',
      authorRole: 'Creative Director / Principal Game Designer',
      summary: 'Consolidación normativa en la Game Design Bible maestra (44 capítulos, glosario y matriz de referencia cruzada hacia las 7 Biblias del estudio).',
    },
  ],
};

export const BIBLE_PARTS: readonly BiblePartMeta[] = [
  { id: 'part_1_foundations', numeral: 'Parte I', title: 'Visión, Filosofía y Audiencia', chapterRange: 'Capítulos 1–6' },
  { id: 'part_2_world_traversal', numeral: 'Parte II', title: 'Mundo Abierto, Regiones y Traversal', chapterRange: 'Capítulos 7–10' },
  { id: 'part_3_survival_economy', numeral: 'Parte III', title: 'Supervivencia, RPG, Economía y Construcción', chapterRange: 'Capítulos 11–17' },
  { id: 'part_4_vehicles_environment', numeral: 'Parte IV', title: 'Vehículos, Embarcaciones, Clima y Ciclo Solar', chapterRange: 'Capítulos 18–21' },
  { id: 'part_5_ecosystem_factions', numeral: 'Parte V', title: 'Ecosistema Vivo, IA y Facciones', chapterRange: 'Capítulos 22–25' },
  { id: 'part_6_narrative_multiplayer', numeral: 'Parte VI', title: 'Misiones, Eventos y Multijugador', chapterRange: 'Capítulos 26–32' },
  { id: 'part_7_presentation_ux', numeral: 'Parte VII', title: 'Audio, UI/UX y Accesibilidad', chapterRange: 'Capítulos 33–35' },
  { id: 'part_8_liveops_governance', numeral: 'Parte VIII', title: 'Progresión, Live Ops, Equilibrio, KPIs y Glosario', chapterRange: 'Capítulos 36–44' },
];

export const CHAPTERS_PART_1: readonly BibleChapter[] = [
  {
    id: 'ch_01',
    number: 1,
    code: 'GDB-01',
    partId: 'part_1_foundations',
    title: 'Visión del juego',
    ownerDiscipline: 'Creative Direction',
    designIntent:
      'PROJECT ESTRECHO nace como un videojuego AAA de supervivencia táctica y rol en mundo abierto persistente ambientado en un estrecho marítimo estratégico fracturado por un colapso biológico y logístico. Su propósito creativo es fusionar la tensión física de sobrevivir en un entorno costero hostil con la agencia política, comercial y constructiva de reconstruir o disputar un territorio vivo junto a otros jugadores.',
    coreRules: [
      'Identidad de género: Shooter táctico de supervivencia RPG en mundo abierto persistente con soporte cooperativo y PvP regulado.',
      'Fantasía central del jugador: Sobrevivir como operador independiente, comerciante, constructor o escolta marítimo/terrestre en una frontera estratégica donde cada decisión deja huella.',
      'Coherencia tonal: Realismo contenido, arquitectura portuaria y mediterránea-atlántica deteriorada, tecnología analógica-militar reconocible y horror biológico contenido (esporas e infectados sin exceso fantástico).',
      'Continuidad multiplataforma real: Un único mundo y una misma cuenta compartida entre PC, Tablets y Teléfonos móviles mediante Unity 6 LTS y arquitectura desacoplada.',
    ],
    systemInteractions: [
      'Todos los gestores de dominio (WorldManager, PlayerManager, FactionEconomyManager, LiveOpsManager) materializan la fantasía de frontera viva mediante eventos desacoplados.',
      'La narrativa ambiental (Art Bible / Narrative Bible) se apoya directamente en el clima dinámico, los ciclos día/noche y las marcas físicas de facciones sobre las rutas.',
    ],
    playerExperienceTarget:
      'El jugador debe sentir desde los primeros diez minutos que habita un lugar plausible, peligroso y lleno de oportunidades emergentes, donde colaborar con un desconocido en la niebla resulta tan significativo como asegurar un convoy propio.',
    technicalConstraints:
      'La ambición visual y sistémica debe escalar limpiamente en Unity 6 LTS desde GPUs dedicadas de escritorio (120+ FPS) hasta SoCs móviles de gama media (30–60 FPS estables) sin recortar sistemas jugables ni separar servidores por plataforma.',
    practicalExample:
      'Un jugador en PC coordina la construcción de una baliza costera en Cabo Negro mientras su compañero en tablet vigila la aproximación de lobos desde el muelle y negocia el precio de antibióticos con un mercader de la Hermandad.',
    crossReferences: ['GDB-02 (Filosofía)', 'GDB-05 (Pilares)', 'GDB-07 (Mundo Abierto)'],
    dependentBibles: ['Technical Bible', 'Art Bible', 'Narrative Bible', 'Business Bible'],
  },
  {
    id: 'ch_02',
    number: 2,
    code: 'GDB-02',
    partId: 'part_1_foundations',
    title: 'Filosofía de diseño',
    ownerDiscipline: 'Principal Game Designer',
    designIntent:
      'Establecer los nueve mandamientos irrenunciables que arbitran cualquier conflicto de diseño durante los años de producción y operación en vivo. Cuando dos departamentos discrepen sobre una mecánica, prevalecerá la opción que maximice estos principios.',
    coreRules: [
      'Libertad total para el jugador: Prohibido encarrilar al jugador en una única profesión o ruta; el combate, el comercio, la construcción, la exploración marítima y la diplomacia deben ser igual de viables.',
      'Mundo vivo y creíble: Los NPCs, la fauna y las facciones operan bajo reglas causales consistentes, nunca como dispensadores estáticos de misiones.',
      'Inmersión constante: Reducir al mínimo la fricción de menús opacos, pantallas de telemetría artificial o interrupciones injustificadas del ritmo diegético.',
      'Sistemas que interactúan entre sí: Toda mecánica nueva debe tener al menos dos acoplamientos emergentes (ej. lluvia afecta ruido acústico y consumo de fogata; clima altera precios de agua y carga en el puerto).',
      'Accesibilidad sin perder profundidad: Controles comprensibles en cinco minutos con techo de maestría alto en balística, rutas económicas y gestión territorial.',
      'Monetización justa sin Pay-to-Win: Ninguna compra altera la estadística base ni bloquea contenido jugable esencial.',
    ],
    systemInteractions: [
      'EventBus obliga a que cada sistema publique efectos observables para terceros (combat:weapon_fired -> AIManager escucha ruido; weather:changed -> FactionEconomyManager y LiveOpsManager ajustan estado).',
      'LiveOpsManager implementa validaciones duras que impiden que DataManager inyecte modificadores de combate en registros de tienda.',
    ],
    playerExperienceTarget:
      'Sensación de justicia sistémica: si el jugador fracasa, entiende exactamente qué combinación de entorno, preparación o decisión táctica falló, nunca por un muro comercial ni por reglas arbitrarias.',
    technicalConstraints:
      'La arquitectura desacoplada en Unity 6 LTS mediante interfaces ISystem, ISaveable e IReplicable garantiza que añadir un sistema en el Año 3 no exija reescribir los del Año 1.',
    practicalExample:
      'Si el equipo propone añadir una mejora de mochila de pago con +10 kg de capacidad, la filosofía GDB-02 la rechaza automáticamente: toda mochila de tienda conserva exactamente los mismos 28 kg que la obtenible jugando.',
    crossReferences: ['GDB-01', 'GDB-38 (Live Ops)', 'GDB-41 (Equilibrio)'],
    dependentBibles: ['Technical Bible', 'Business Bible', 'QA Bible', 'Studio Manual'],
  },
  {
    id: 'ch_03',
    number: 3,
    code: 'GDB-03',
    partId: 'part_1_foundations',
    title: 'Objetivos del proyecto',
    ownerDiscipline: 'Creative Director & Production',
    designIntent:
      'Traducir la ambición artística en metas verificables de producto, arquitectura y negocio a corto, medio y largo plazo para alinear a Dirección, Producción, Ingeniería y Live Operations.',
    coreRules: [
      'Objetivo de producto (Año 1): Lanzamiento sólido multiplataforma PC/Mobile con cross-progression completo, 4 capítulos narrativos iniciales, economía dinámica funcional y primer ciclo anual de eventos.',
      'Objetivo de arquitectura: 100% de sistemas críticos desacoplados con serialización versionada (ISaveable) y replicación autoritativa (HOST/Server) preparada para miles de instancias persistentes.',
      'Objetivo de retención ética: Alcanzar retención orgánica por variedad sistémica y cooperación social, evitando mecánicas coercitivas de fatiga o castigo por ausencia.',
      'Objetivo de longevidad (5 años): Expandir el Estrecho mediante 4 grandes regiones (Gibraltar, Aeropuerto, Islas, Sierra) y 20 temporadas sin fragmentar la base de jugadores.',
    ],
    systemInteractions: [
      'SaveManager versiona esquemas por subsistema permitiendo migraciones limpias entre v0.1, v1.1, v1.2.5 y parches futuros.',
      'Production Bible y QA Bible validan cada hito contra los KPIs definidos en GDB-43.',
    ],
    playerExperienceTarget:
      'El usuario percibe un proyecto estable que crece de forma predecible cada mes sin perder sus logros previos ni su inversión de tiempo.',
    technicalConstraints:
      'Un solo código fuente compartido en Unity 6 LTS con perfiles de renderizado URP escalables (PC High/Ultra frente a Mobile Low/Medium) y presupuesto estricto de memoria RAM (< 2.4 GB en móviles objetivo).',
    practicalExample:
      'Un expediente guardado en el prototipo temprano o en el lanzamiento de Año 1 sigue cargando sin errores ni valores corruptos (NaN) cuando se introduce la Expansión IV: La Sierra en el Año 4.',
    crossReferences: ['GDB-38', 'GDB-40', 'GDB-43 (KPIs)'],
    dependentBibles: ['Production Bible', 'Business Bible', 'Technical Bible'],
  },
  {
    id: 'ch_04',
    number: 4,
    code: 'GDB-04',
    partId: 'part_1_foundations',
    title: 'Público objetivo',
    ownerDiscipline: 'Lead Game Designer & Market Strategy',
    designIntent:
      'Definir con precisión los perfiles de jugador que conviven en el ecosistema del Estrecho para diseñar bucles que satisfagan estilos distintos sin diluir la identidad del juego.',
    coreRules: [
      'Perfil Primario — Superviviente Táctico (Core PC / Consola portátil): Busca tensión balística, gestión de escasez, exploración metódica y riesgo real nocturno (edad 18–38).',
      'Perfil Secundario — Constructor y Logístico Cooperativo: Disfruta levantando refugios, asegurando rutas de suministro, crafteando y manteniendo una base útil para el grupo.',
      'Perfil Terciario — Comerciante y Explorador de Sesiones Cortas (Tablet / Móvil): Entra 15–25 minutos en movilidad para revisar el mercado global, completar contratos diarios, pescar o escoltar trayectos cortos.',
      'Perfil Social — Veterano de Facciones y Eventos Mundiales: Motiva el endgame cooperativo durante Operación Gibraltar, Temporales de Levante y temporadas.',
    ],
    systemInteractions: [
      'InputManager separa contextos y sensibilidades por dispositivo (ratón/teclado, mando, doble joystick táctil con asistencia opcional calibrada).',
      'LiveOpsManager ofrece actividades de 15 minutos (misiones diarias de fidelización) y campañas de varias horas para cubrir ambos ritmos de sesión.',
    ],
    playerExperienceTarget:
      'Ningún jugador siente que el juego le expulsa por tener poco tiempo entre semana ni que se queda corto durante sesiones largas de fin de semana.',
    technicalConstraints:
      'Las sesiones móviles exigen reconexión rápida (< 8 segundos), guardado seguro al pasar a segundo plano y legibilidad tipográfica mínima equivalente a 14px efectivos en pantallas de 6.1 pulgadas.',
    practicalExample:
      'Un jugador gestiona su inventario, craftea vendas junto a la fogata y vende chatarra en el mercado desde su teléfono durante el trayecto en tren; por la noche, en su PC, continúa esa misma partida para cruzar el Puente del Estrecho con su escuadrón.',
    crossReferences: ['GDB-06', 'GDB-34 (UI/UX)', 'GDB-35 (Accesibilidad)'],
    dependentBibles: ['Business Bible', 'Art Bible', 'UI/UX Specs'],
  },
  {
    id: 'ch_05',
    number: 5,
    code: 'GDB-05',
    partId: 'part_1_foundations',
    title: 'Pilares fundamentales del gameplay',
    ownerDiscipline: 'Lead Game Designer',
    designIntent:
      'Formalizar los cinco pilares jugables que sostienen toda la experiencia momento a momento. Toda nueva característica debe reforzar al menos dos de estos pilares.',
    coreRules: [
      'Pilar 1 — Supervivencia Metódica y Gestión de Recursos: Cada bala, venda, litro de combustible y ración cuenta; el hambre, la sed y la exposición biológica dictan la planificación antes de salir del refugio.',
      'Pilar 2 — Combate Táctico Legible y Sonoro: Armas con identidad balística marcada, dispersión real, recarga manual bajo presión y propagación acústica que atrae amenazas cercanas.',
      'Pilar 3 — Construcción, Logística y Dominio Territorial: Transformar ruinas y carreteras en puntos seguros mediante fogatas, barricadas, balizas luminosas y torretas.',
      'Pilar 4 — Mundo Marítimo-Terrestre Conectado: Alternancia fluida entre avance a pie, todoterrenos 4x4 por carreteras rotas y embarcaciones por la costa del Estrecho.',
      'Pilar 5 — Agencia Social, Facciones y Economía Viva: Elegir alianzas entre Hermandad, Guardia y Cartel altera precios, rutas seguras, misiones y el equilibrio multijugador.',
    ],
    systemInteractions: [
      'Disparar una escopeta (CombatManager) genera un cono de ruido acústico que despierta corredores cercanos (AIManager) y puede comprometer el sigilo de un convoy aliado (QuestManager/Co-op).',
      'Construir una fogata (BuildingManager) habilita recetas médicas y culinarias (FactionEconomyManager) además de iluminar sectores nocturnos (DayNightManager).',
    ],
    playerExperienceTarget:
      'Cada incursión fuera de un refugio seguro genera una historia memorable nacida del choque entre preparación, azar climático y decisiones bajo estrés.',
    technicalConstraints:
      'Los cinco pilares deben permanecer activos simultáneamente dentro de un presupuesto de fotograma de 16.6 ms en PC y 33.3 ms (o 16.6 ms adaptativo) en dispositivos móviles.',
    practicalExample:
      'Al quedarse sin combustible cerca del Puente del Estrecho al anochecer, el jugador abandona el 4x4, levanta una barricada rápida con chatarra de cajas cercanas, enciende una bengala y resiste hasta que amanece o llega un compañero en lancha.',
    crossReferences: ['GDB-02', 'GDB-11', 'GDB-17', 'GDB-25'],
    dependentBibles: ['Technical Bible', 'QA Bible', 'Narrative Bible'],
  },
  {
    id: 'ch_06',
    number: 6,
    code: 'GDB-06',
    partId: 'part_1_foundations',
    title: 'Experiencia del jugador',
    ownerDiscipline: 'Lead Game Designer & UX',
    designIntent:
      'Estructurar el ritmo emocional en tres bucles temporales (Micro 30s, Meso 20min, Macro semanas/temporadas) para evitar tanto el agotamiento constante como el aburrimiento por planicie.',
    coreRules: [
      'Bucle Micro (10–90 segundos): Explorar línea de visión -> Detectar recurso o amenaza -> Evaluar consumo (munición/energía/ruido) -> Actuar o evadir -> Recoger recompensa.',
      'Bucle Meso (15–45 minutos): Preparar equipo en refugio -> Elegir contrato o ruta POI -> Afrontar clima y ciclo solar -> Asegurar botín o vehículo -> Regresar para craftear, comerciar y construir.',
      'Bucle Macro (Días a Temporadas): Subir nivel RPG y reputación de facción -> Desbloquear rutas/sectores difíciles -> Participar en Eventos Mundiales -> Completar capítulos de historia y Pase del Estrecho.',
      'Curva de Tensión y Alivio: Tras cada pico de combate o tormenta nocturna, el juego garantiza espacios de descompresión (amanecer claro, fogata curativa, radio del refugio, conversación con mercaderes).',
    ],
    systemInteractions: [
      'DayNightManager y WeatherManager modulan naturalmente la curva tensión/alivio: la noche y la niebla elevan la alerta, mientras el alba despejada invita a viajar y comerciar.',
      'AudioManager acompaña el estado emocional con silencio ambiental en tensión y guitarra/radio suave en zonas seguras.',
    ],
    playerExperienceTarget:
      'Un arco emocional de vulnerabilidad inicial -> competencia táctica -> pertenencia comunitaria, manteniendo siempre un propósito claro a la vista.',
    technicalConstraints:
      'El primer contacto (FTUE - First Time User Experience) debe enseñar movimiento, interacción, curación y disparo de forma orgánica en los primeros 4 minutos sin muros de texto modales.',
    practicalExample:
      'El jugador aparece en Cabo Negro con poca salud y niebla matinal; sigue la carretera hasta el Pueblo Pesquero, habla con Elena, cocina raciones junto a la fogata y experimenta el primer ciclo completo de preparación y salida.',
    crossReferences: ['GDB-04', 'GDB-21', 'GDB-34'],
    dependentBibles: ['Narrative Bible', 'QA Bible', 'Production Bible'],
  },
  {
    id: 'ch_07',
    number: 7,
    code: 'GDB-07',
    partId: 'part_2_world_traversal',
    title: 'Diseño del mundo abierto',
    ownerDiscipline: 'World & Level Design',
    designIntent:
      'Construir una geografía continua, creíble y altamente legible donde el paisaje cuente la historia del colapso y guíe al jugador sin depender de flechas gigantes en pantalla.',
    coreRules: [
      'Métrica base de referencia: Cuadrante inicial de 3200 × 3200 metros (10.24 km²) ampliable por streaming de sectores adyacentes sin pantallas de carga.',
      'Regla de líneas de visión y puntos de referencia (Landmarks): Desde cualquier carretera principal debe ser visible al menos un hito vertical (Faro de Cabo Negro, arcos del Puente del Estrecho, torres de vigilancia o grúas del puerto).',
      'Gradiente geográfico de riesgo: Costa oeste y Pueblo Pesquero ofrecen densidad baja-media de amenaza; carreteras interiores y Ruinas del Centro aumentan botín y agresividad; el Puente del Estrecho y el Búnker Norte concentran el alto riesgo.',
      'Generación determinista híbrida: Macro-geografía y carreteras diseñadas a mano; micro-distribución de cajas, escombros y patrullas gobernadas por semilla del mundo (`worldSeed`).',
    ],
    systemInteractions: [
      'WorldManager expone consultas espaciales (`isWaterAt`, obstáculos, sectores descubiertos) consumidas por GameManager, VehicleManager, AIManager y BuildingManager.',
      'La arquitectura por chunks en Unity 6 LTS permite acoplar expansiones futuras (Gibraltar al sur, Aeropuerto y Sierra al norte) manteniendo coordenadas consistentes.',
    ],
    playerExperienceTarget:
      'Sensación de territorio auténtico del Estrecho: olor salino visualizado en niebla costera, carreteras rotas por raíles y un mapa que el jugador termina aprendiendo de memoria por sus siluetas.',
    technicalConstraints:
      'Streaming asíncrono por celdas de 400×400m con HLODs agresivos en móviles para mantener un draw-call budget inferior a 900 llamadas por fotograma en dispositivos portátiles.',
    practicalExample:
      'Incluso con la interfaz oculta, un jugador perdido al sur sabe que avanzando hacia el haz intermitente del Faro de Cabo Negro encontrará agua dulce, costa navegable y refugio amigo.',
    crossReferences: ['GDB-08', 'GDB-09', 'GDB-40'],
    dependentBibles: ['Art Bible', 'Technical Bible', 'Narrative Bible'],
  },
  {
    id: 'ch_08',
    number: 8,
    code: 'GDB-08',
    partId: 'part_2_world_traversal',
    title: 'Diseño de regiones y ciudades',
    ownerDiscipline: 'World & Level Design',
    designIntent:
      'Dotar a cada núcleo urbano, puesto avanzado y región natural de una función económica, narrativa y táctica diferenciada para impedir regiones clónicas.',
    coreRules: [
      'Cabo Negro (Costa Suroeste): Zona de inserción segura relativa, faro activo, costa navegable para embarcaciones menores y acceso rápido a chatarra costera.',
      'Pueblo Pesquero (Asentamiento Neutral / Hermandad): Eje social y artesanal con muelles, fogatas comunitarias, mercaderes de víveres y misiones iniciales.',
      'Ruinas del Centro (Área Urbana Densa): Alta densidad de interiores saqueables, farmacias con botiquines, callejones con líneas de tiro cortas propicias para escopeta y emboscadas.',
      'Puente del Estrecho (Cuello de Botella Estratégico): Infraestructura viaria parcialmente bloqueada disputada por el Cartel de la Bruma; punto crítico de paso vehicular y conflicto PvP/PvE.',
      'Búnker Norte (Bastión de la Guardia): Zona militar fortificada con munición de alto calibre, contratos de limpieza y defensas automatizadas.',
      'Desguace Este (Núcleo Industrial): Principal fuente de chatarra metálica, combustible y piezas para reparación de vehículos y construcción avanzada.',
    ],
    systemInteractions: [
      'Cada POI descubierto activa recompensas de XP en PlayerManager, progreso en LiveOpsManager y desbloquea entradas históricas en QuestManager.',
      'La economía regional conecta regiones: la medicina abunda en Ruinas del Centro, la chatarra en Desguace Este y la comida en Pueblo Pesquero.',
    ],
    playerExperienceTarget:
      'Viajar entre regiones requiere cambiar de equipo, táctica y vehículo: lo que funciona en campo abierto cerca del Faro fracasa en los callejones de las Ruinas.',
    technicalConstraints:
      'Uso de conjuntos modulares arquitectónicos compartidos con variación de decals, desgaste por salinidad y mobiliario para contener el tamaño de descarga en dispositivos móviles.',
    practicalExample:
      'Un escuadrón abastece combustible en el Desguace Este por la tarde para cruzar en 4x4 el Puente del Estrecho antes de que la niebla nocturna haga imposible detectar barricadas del Cartel.',
    crossReferences: ['GDB-07', 'GDB-15', 'GDB-25', 'GDB-40'],
    dependentBibles: ['Art Bible', 'Narrative Bible', 'Technical Bible'],
  },
  {
    id: 'ch_09',
    number: 9,
    code: 'GDB-09',
    partId: 'part_2_world_traversal',
    title: 'Exploración',
    ownerDiscipline: 'World & Systems Design',
    designIntent:
      'Recompensar la curiosidad genuina y la observación del entorno sin convertir el mapa en una lista burocrática de iconos que anulan la sorpresa.',
    coreRules: [
      'Cartografía Progresiva: El mapa táctico parte con topografía básica; los sectores y POIs pasan a estado "Explorado" únicamente al aproximarse físicamente o usar balizas/prismáticos.',
      'Señalización Diegética de Interés: Columnas de humo de campamentos, luces de baliza, bengalas costeras y transmisiones de radio guían antes de mostrar marcadores.',
      'Descubrimiento Sistémico: Hallar diarios encriptados (`story_lore`), cajas de botín arrastradas por el Temporal de Levante o atajos marítimos otorga XP, conocimiento económico y puntos de Pase.',
      'Sin teletransporte gratuito abusivo: Los viajes rápidos se limitan a embarcaderos/convoyes pagados con CR entre zonas seguras ya aseguradas para preservar el valor espacial de los vehículos.',
    ],
    systemInteractions: [
      'WorldManager emite `world:poi_discovered`, escuchado simultáneamente por UIManager (aviso), QuestManager (desbloqueo de lore y objetivos) y LiveOpsManager (XP de temporada).',
      'WeatherManager modifica el alcance efectivo de exploración visual: la niebla densa exige navegación por brújula, carretera o baliza.',
    ],
    playerExperienceTarget:
      'El orgullo de descubrir por cuenta propia un embarcadero oculto o un refugio intacto tras seguir un cable eléctrico caído.',
    technicalConstraints:
      'La detección de POIs y cajas de botín utiliza partición espacial (spatial hashing) para evitar comprobaciones O(N) costosas cuando hay docenas de jugadores o entidades activas.',
    practicalExample:
      'Durante un Temporal de Levante, un jugador bordea la playa oeste siguiendo gaviotas y encuentra tres contenedores arrastrados por la marea antes de que lleguen saqueadores del Cartel.',
    crossReferences: ['GDB-07', 'GDB-20', 'GDB-28'],
    dependentBibles: ['Art Bible', 'Narrative Bible', 'UI/UX Specs'],
  },
  {
    id: 'ch_10',
    number: 10,
    code: 'GDB-10',
    partId: 'part_2_world_traversal',
    title: 'Movimiento y traversal',
    ownerDiscipline: 'Character & Controls Design',
    designIntent:
      'Lograr un desplazamiento físico con peso realista pero respuesta inmediata, garantizando que caminar, esprintar, sortear coberturas y abordar vehículos resulte cómodo tanto con teclado/ratón como en pantalla táctil.',
    coreRules: [
      'Velocidades calibradas: Marcha táctica base (155 u/s equivalente a ~5.2 m/s), Sprint consume energía de forma continua (235 u/s), penalización progresiva al superar el 85% de carga en mochila.',
      'Colisión deslizante limpia: Al rozar muros, rocas o barricadas en ángulo diagonal, el personaje se desliza suavemente por el eje libre sin quedar atascado.',
      'Prohibición de acceso a aguas profundas a pie: Las zonas marítimas requieren embarcación; el vadeo costero somero reduce velocidad y produce ruido de chapoteo.',
      'Transición contextual unificada (`INTERACT`): Un único verbo contextual permite hablar, saquear, subir al vehículo o embarcar en lancha según prioridad de proximidad.',
    ],
    systemInteractions: [
      'InputManager abstrae WASD/Stick izquierdo en vectores normalizados para que el movimiento diagonal nunca sea más rápido que el ortogonal.',
      'PlayerManager enlaza el sprint y la distancia recorrida con el gasto metabólico de energía, hambre y sed.',
    ],
    playerExperienceTarget:
      'Control preciso y predecible en todo momento: el jugador nunca culpa a la física del personaje de recibir un impacto o chocar contra un marco.',
    technicalConstraints:
      'En pantallas táctiles (tablets y móviles), los controles virtuales utilizan zona muerta adaptativa y botón de sprint enclavable (toggle) para evitar fatiga en el pulgar izquierdo.',
    practicalExample:
      'Un jugador en móvil persigue una caja de suministros bajo fuego: al deslizar el joystick virtual hasta el borde exterior activa sprint automáticamente y, al rozar una esquina de las Ruinas, el movimiento se desliza hacia la puerta sin frenar en seco.',
    crossReferences: ['GDB-11', 'GDB-18', 'GDB-19', 'GDB-35'],
    dependentBibles: ['Technical Bible', 'Art Bible (Animation)', 'QA Bible'],
  },
];
