import { ArtBibleChapter } from './types';

export const AB_CHAPTERS_PART_2: readonly ArtBibleChapter[] = [
  {
    id: 'ab_12',
    number: 12,
    code: 'AB-12',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Arquitectura general',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Establecer el sistema modular arquitectónico de PROJECT ESTRECHO que permite construir barrios enteros, puertos, puestos avanzados y ruinas manteniendo coherencia estructural real, verticalidad jugable y bajo consumo de memoria Addressables.',
    visualObjectives: [
      'Unificar un kit arquitectónico sobre rejilla métrica de 4.0m × 4.0m × 3.2m de altura de planta compatible con navegación de cámara en interior y combate táctico.',
      'Integrar estética civil mediterránea, herencia militar costera e infraestructura industrial pesada mediante transiciones arquitectónicas lógicas.',
    ],
    visualLanguage:
      'Masas rectangulares encaladas o de hormigón armado sobre zócalos de piedra o mampostería, rematadas con cornisas simples, balcones metálicos ligeros, azoteas planas funcionales y celosías contra el sol.',
    diagramAscii:
      '[Métrica Modular Arquitectura Estrecho]\n' +
      'Ancho módulo: 4.0m | Alto planta: 3.2m | Puerta: 1.4m × 2.3m | Cobertura: 1.1m / 2.0m\n' +
      '   +-------------------+  <-- Azotea plana con peto 1.1m (Cobertura + Vista Estrecho)\n' +
      '   |  Ventana 1.4x1.4  |  <-- Planta 1 (+3.2m) · Celosía / Balcón\n' +
      '   +-------------------+  <-- Zócalo piedra/salitre 0.9m + Puerta 1.4m',
    mandatoryRules: [
      'Todo edificio enterable debe usar paredes exteriores de grosor mínimo 0.30m para impedir clipping de cámara o armas en tercera persona.',
      'Las azoteas transitables requieren petos de 1.05–1.15m que sirvan exactamente como cobertura media según `GDB-10`.',
      'Prohibido crear edificios únicos monolíticos cuando puedan ensamblarse desde kits modulares + piezas hero puntuales.',
    ],
    qualityStandards: [
      'Uso obligatorio de Trim Sheets arquitectónicos de 2048px para marcos, cornisas, persianas y bajantes.',
      'Cada edificio terminado debe incluir su proxy HLOD pregenerado para streaming lejano (`TB-12`).',
    ],
    practicalExamples: [
      'Un bloque de tres plantas de pescadores combina 6 módulos repetidos de fachada con variación de persianas abiertas/cerradas, toldos instanciados y un rótulo de ferretería marítima.',
    ],
    commonMistakes: [
      'Construir techos de 2.2m que hacen chocar la cámara de tercera persona o escaleras de 0.8m donde dos jugadores o NPCs quedan atascados.',
    ],
    technicalConstraints:
      'Instancing GPU (`SRP Batcher`) y partición estricta en chunks 400×400m (`TB-12`, `TB-27`).',
    gameplayImpact:
      'Las alturas homogéneas permiten calcular rápidamente granadas, líneas de tiro, escalada de cornisas y colocación de construcciones de jugador (`GDB-10`, `GDB-17`).',
    narrativeRelation:
      'La arquitectura narra capas históricas del Estrecho: baluartes de piedra antiguos absorbidos por puertos modernos y remendados tras la crisis.',
    approvalCriteria: [
      'Walkthrough con cápsula de jugador y cámara en PC y Móvil comprobando líneas de visión y escaleras.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-08', 'GDB-10', 'GDB-17'],
    tbDependencies: ['TB-12', 'TB-16', 'TB-25', 'TB-27'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Level Design (GDB-08)'],
    crossReferences: ['AB-06', 'AB-13', 'AB-14', 'AB-15', 'AB-34'],
  },
  {
    id: 'ab_13',
    number: 13,
    code: 'AB-13',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Arquitectura de Nueva Ceuta',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Dar a Nueva Ceuta una identidad visual de ciudad-puerto fronteriza del sur: densa, escalonada sobre la ladera hacia el mar, luminosa en sus calles encaladas y tensa por sus controles de aduana y barricadas de supervivencia.',
    visualObjectives: [
      'Lograr un contraste visual rico entre plazas soleadas abiertas, callejuelas sombreadas frescas con arcos y paseos marítimos fortificados.',
      'Evitar cualquier copia literal de edificios reales manteniendo la sensación auténtica de puerto norteafricano-mediterráneo moderno.',
    ],
    visualLanguage:
      'Fachadas escalonadas en cal cálida (`#E4DFD5`), carpintería turquesa/azul lavado y terracota desvaída, zócalos de piedra o azulejo geométrico erosionado, tendederos elevados y mercados callejeros reutilizados bajo lonas.',
    mandatoryRules: [
      'Conservar corredores visuales hacia el agua o un faro guía en las avenidas principales para impedir desorientación dentro de la trama densa.',
      'Durante eventos como el Carnaval de Nueva Ceuta (`Live Ops v1.2.5`), la arquitectura base debe exponer anclajes (`Sockets`) estandarizados para banderines, guirnaldas y farolillos sin modificar la geometría de colisión.',
    ],
    qualityStandards: [
      'Diferenciación clara de tres sub-barrios: Frente Marítimo Comercial, Casco Antiguo Escalonado y Perímetro Aduanero.',
    ],
    practicalExamples: [
      'Una plaza interior de Nueva Ceuta presenta una fuente seca llena de sacos terreros, balcones con macetas marchitas, persianas metálicas medio grafiteadas con marcas de la Hermandad y toldos tensados que proyectan patrones nítidos de sombra.',
    ],
    commonMistakes: [
      'Convertir Nueva Ceuta en una kasbah medieval fantasiosa ignorando la infraestructura contemporánea (aire acondicionado, cableado aéreo, vehículos modernos, aluminio).',
    ],
    technicalConstraints:
      'La alta densidad urbana exige occlusion culling estricto (`Umbra`/Portals) y desactivación agresiva de props interiores a > 35m en móviles (`TB-12`, `TB-30`).',
    gameplayImpact:
      'Callejones estrechos favorecen combate cercano (escopetas/subfusiles) y emboscadas tácticas mientras azoteas conectadas premian la exploración vertical (`GDB-08`, `GDB-09`).',
    narrativeRelation:
      'Nueva Ceuta representa el corazón civil, comercial y cultural superviviente del Estrecho.',
    approvalCriteria: [
      'Prueba de framerate mínimo estable (30 FPS móvil / 60 FPS tablet-PC) recorriendo la plaza central con 12 NPCs y lluvia.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-25', 'GDB-29', 'GDB-38'],
    tbDependencies: ['TB-12', 'TB-13', 'TB-29', 'TB-30', 'TB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'Narrative Bible', 'PE-TB-1.0'],
    crossReferences: ['AB-04', 'AB-09', 'AB-12', 'AB-34', 'AB-36'],
  },
  {
    id: 'ab_14',
    number: 14,
    code: 'AB-14',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Arquitectura de Puerto Bahía',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Transmitir la escala monumental, funcional y áspera del gran nodo logístico marítimo de PROJECT ESTRECHO, donde la ingeniería de carga pesada, los diques de hormigón y los muelles mercantes sirven ahora como centro neurálgico del comercio y de la Guardia del Estrecho.',
    visualObjectives: [
      'Dominar el horizonte con grúas pórtico de celosía roja/amarilla descolorida, hileras estratégicas de contenedores y naves portuarias de gran luz.',
      'Convertir Puerto Bahía en un punto focal inequívoco tanto desde tierra como navegando en embarcación (`GDB-19`).',
    ],
    visualLanguage:
      'Geometría ortogonal masiva, hormigón armado marcado por encofrado y mareas, acero estructural remachado, bolardos pesados, torres de control acristaladas con persianas blindadas y focos industriales.',
    mandatoryRules: [
      'Los contenedores marítimos respetan medidas reales estandarizadas (6.05m x 2.44m x 2.59m) y solo pueden tener interiores accesibles si usan variantes explícitas de puerta abierta sin z-fighting.',
      'Las grúas de más de 25 metros forman parte de los Landmarks globales visibles desde el chunk vecino (`AB-03`).',
    ],
    qualityStandards: [
      'Jerarquía visual de muelles numerados (`M-01` a `M-06`) legible a 80m mediante supergrafía pintada sobre hormigón (`AB-36`).',
    ],
    practicalExamples: [
      'La Aduana Central de Puerto Bahía combina un edificio terminal acristalado de la década de 2010 reforzado con planchas soldadas de la Guardia, pasarelas metálicas exteriores y zonas seguras iluminadas en azul frío y ámbar comercial.',
    ],
    commonMistakes: [
      'Colocar contenedores apilados en laberintos idénticos sin marcas numéricas, pasillos claros ni hitos altos que permitan orientarse.',
    ],
    technicalConstraints:
      'Contenedores y vigas de grúas instanciados por GPU con un único Material + Palette LUT por vértice/UV para reducir 100 contenedores a 2–3 draw calls (`TB-27`, `TB-30`).',
    gameplayImpact:
      'Centro neurálgico del comercio dinámico (`GDB-14`, `GDB-15`), atraque de embarcaciones (`GDB-19`) y Festival del Puerto (`GDB-29`).',
    narrativeRelation:
      'Simboliza la lucha por mantener abiertas las rutas de suministro entre ambas orillas del Estrecho.',
    approvalCriteria: [
      'Validación de rutas de atraque naval, navegación de vehículos de carga y legibilidad nocturna de muelles.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-15', 'GDB-19', 'GDB-25', 'GDB-29'],
    tbDependencies: ['TB-12', 'TB-24', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Live Ops v1.2.5'],
    crossReferences: ['AB-12', 'AB-16', 'AB-18', 'AB-32', 'AB-36'],
  },
  {
    id: 'ab_15',
    number: 15,
    code: 'AB-15',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Arquitectura de Gibraltar',
    ownerRole: 'Environment Art Director & Expansion Art Lead',
    artisticIntent:
      'Definir la estética distintiva de la gran región/expansión del Peñón (`Live Ops v1.2.5`, `GDB-40`, `TB-46`): un promontorio calizo vertical único que combina fortificaciones históricas de piedra, red de túneles excavados en roca viva, enclave británico-mediterráneo de calles estrechas y zona de alta seguridad fronteriza.',
    visualObjectives: [
      'Crear una silueta natural e infraestructural inconfundible dominando el sector nordeste del mapa sin reproducir literalmente edificios o bases militares reales clasificadas.',
      'Diferenciar drásticamente tres estratos visuales: Base portuaria-fronteriza, Casco urbano en pendiente con cabinas/buzones reinterpretados y Red de Túneles y Baterías en la cumbre.',
    ],
    visualLanguage:
      'Dualidad entre piedra caliza monolítica horadada por el hombre, ladrillo/piedra militar decimonónica, arquitectura civil anglo-mediterránea compacta (balcones de madera oscura, toldos verdes/burdeos) y acero militar contemporáneo en compuertas de túnel.',
    mandatoryRules: [
      'Prohibido copiar literalmente nombres reales de calles, regimientos o instalaciones militares sensibles reales.',
      'Los túneles internos del Peñón deben compartir exactamente el sistema modular de streaming subterráneo especificado en `TB-46` y `TB-49`.',
    ],
    qualityStandards: [
      'Transición lumínica controlada en bocas de túnel (Auto-Exposure calibrada para no cegar al salir al sol calizo).',
    ],
    practicalExamples: [
      'En una galería defensiva dentro de la roca, los arcos de mampostería antigua sostienen tuberías modernas de ventilación, focos de obra colgantes y blindajes improvisados con chatarra de radar.',
    ],
    commonMistakes: [
      'Hacer los túneles largos, oscuros y monocromos sin variaciones geológicas ni puntos de referencia luminosos.',
    ],
    technicalConstraints:
      'Carga separada en cuadrantes Addressables independientes para no impactar memoria del juego base cuando el jugador no está en la zona (`TB-12`, `TB-46`).',
    gameplayImpact:
      'Alberga la Operación Gibraltar (`GDB-29`), rutas de infiltración subterránea y combates verticales de largo alcance (`GDB-40`).',
    narrativeRelation:
      'Representa la llave geoestratégica disputada del Estrecho y guarda secretos del origen de la crisis.',
    approvalCriteria: [
      'Revisión conjunta Art Director + Narrative Lead + Expansion Technical Lead sobre silueta lejana y flujo interior-exterior.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-29', 'GDB-40'],
    tbDependencies: ['TB-11', 'TB-12', 'TB-46', 'TB-49'],
    affectedBiblesOnChange: ['Narrative Bible', 'Live Ops v1.2.5', 'PE-TB-1.0'],
    crossReferences: ['AB-04', 'AB-12', 'AB-21', 'AB-49'],
  },
  {
    id: 'ab_16',
    number: 16,
    code: 'AB-16',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Zonas industriales',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Diseñar los enclaves productivos, refinerías menores, astilleros de reparación y el Desguace Este como espacios tensos ricos en siluetas mecánicas, chatarra recolectable legible y rutas asimétricas de sigilo o tiroteo.',
    visualObjectives: [
      'Diferenciar visualmente las zonas industriales activas (mantenidas por facciones con generadores y luz fría) de las abandonadas (invadidas por herrumbre, charcos aceitosos y focos de esporas).',
      'Facilitar el reconocimiento inmediato de recursos crafteables (`chatarra`, `combustible`, `electrónica`) mediante composición visual.',
    ],
    visualLanguage:
      'Chapa ondulada oxidada, depósitos cilíndricos verticales con pasarelas perimetrales, tuberías codificadas por color industrial desvaído, pilas de neumáticos, carretillas varadas y manchas iridiscentes de aceite en hormigón agrietado.',
    mandatoryRules: [
      'Las escaleras de servicio y pasarelas elevadas deben tener barandillas nítidas o huecos claramente señalizados si están rotas (`GDB-10`).',
      'Todos los barriles explosivos o inflamables comparten inequívocamente el código visual de peligro naranja/carmín con bandas desgastadas (`AB-33`).',
    ],
    qualityStandards: [
      'Siluetas recortadas contra el cielo evitando masas amorfas de chatarra donde la IA quede visualmente camuflada por completo.',
    ],
    practicalExamples: [
      'En el Desguace Este, montones escalonados de carrocerías prensadas forman cañones de cobertura táctica bajo una grúa magnética inmóvil, mientras una caseta iluminada marca la zona de saqueo de alto valor.',
    ],
    commonMistakes: [
      'Llenar el suelo de cables sueltos y trozos de metal con colisión física que traban el movimiento del jugador o de los vehículos.',
    ],
    technicalConstraints:
      'Pilas de chatarra modeladas como bloques optimizados con colliders simplificados en caja (`TB-25`, `TB-45`).',
    gameplayImpact:
      'Fuente primaria de materiales de construcción y crafteo (`GDB-16`, `GDB-17`) y terreno clásico de emboscadas del Cartel de la Bruma (`GDB-25`).',
    narrativeRelation:
      'Refleja el colapso de la cadena industrial y el reciclaje desesperado de maquinaria para sobrevivir.',
    approvalCriteria: [
      'Auditoría de colisiones de vehículos/jugador y contraste silueta-fondo contra infectados y saqueadores.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-16', 'GDB-24', 'GDB-25'],
    tbDependencies: ['TB-16', 'TB-25', 'TB-27'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    crossReferences: ['AB-10', 'AB-14', 'AB-33', 'AB-35'],
  },
  {
    id: 'ab_17',
    number: 17,
    code: 'AB-17',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Costa y playas',
    ownerRole: 'Environment Art Director & Terrain Lead',
    artisticIntent:
      'Convertir la transición entre tierra firme y el Estrecho en un ecosistema vivo de gran belleza y valor táctico: calas rocosas batidas por espuma, playas de arena tostada con dunas bajas, paseos deteriorados y restos arrastrados por la marea.',
    visualObjectives: [
      'Diferenciar los tramos costeros: Playa de Tarifa/Oeste (amplia, ventosa, dunas y pasto marino), Calas de Cabo Negro (roca abrupta y escolleras) y Muelle/Varadero urbano.',
      'Hacer visualmente obvio dónde puede desembarcar una lancha y dónde existen escollos peligrosos para la navegación (`GDB-19`, `TB-24`).',
    ],
    visualLanguage:
      'Arena dorada-grisácea seca en zona alta transicionando por gradiente húmedo oscuro en la línea de rompiente, bandas de algas secas, cantos rodados, restos de madera blanqueada por la sal y hormigón de espigones cubierto de verdín en su base.',
    mandatoryRules: [
      'La línea de agua requiere banda húmeda dinámica con roughness reducido (0.12–0.22) que responda al vaivén de la marea y al clima.',
      'Las rocas sumergidas o semi-sumergidas que dañen cascos de embarcaciones deben ser visibles bajo el agua clara somera o rodeadas de espuma de rompiente.',
    ],
    qualityStandards: [
      'Transición suave terreno-roca mediante Triplanar/Height Blending sin cortes geométricos duros en la arena.',
    ],
    practicalExamples: [
      'Al acercarse al varadero de Cabo Negro, la arena húmeda refleja el cielo crepuscular naranja mientras un bote semihundido, un farolillo atado a un poste y huellas de neumáticos 4x4 guían hacia tierra firme.',
    ],
    commonMistakes: [
      'Arena de color amarillo chillón homogéneo o unión plana en línea recta entre terreno y plano de agua sin humedad ni espuma.',
    ],
    technicalConstraints:
      'Shader de costa con blending de 3–4 capas máximo en terreno móvil para mantener bajo coste de fragment shader (`TB-29`, `TB-30`).',
    gameplayImpact:
      'Define zonas seguras de desembarco marítimo, visibilidad descubierta bajo fuego enemigo y rutas costeras de patrulla y fauna (`GDB-09`, `GDB-19`, `GDB-22`).',
    narrativeRelation:
      'La playa es frontera, punto de llegada y testigo constante de naufragios y contrabando nocturno.',
    approvalCriteria: [
      'Inspección de línea costera desde tierra, playa rasante y cámara de embarcación a 3 ángulos solares distintos.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-09', 'GDB-18', 'GDB-19'],
    tbDependencies: ['TB-12', 'TB-24', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-18', 'AB-19', 'AB-21', 'AB-32'],
  },
  {
    id: 'ab_18',
    number: 18,
    code: 'AB-18',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Puertos',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Articular los puertos comerciales, pesqueros y deportivos del mapa como ecosistemas funcionales coherentes donde arquitectura, agua, embarcaciones, iluminación nocturna y vida social NPC confluyen.',
    visualObjectives: [
      'Distinguir claramente la tipología de cada puerto: Puerto pesquero artesanal (barcas pequeñas, redes, lonjas encaladas), Puerto comercial (grúas, muelles altos de hormigón) y Embarcadero clandestino (palafitos de madera y focos bajos).',
      'Garantizar señalización clara de atraque, surtidores de combustible naval y zonas de mercaderes.',
    ],
    visualLanguage:
      'Defensas de caucho negro colgadas de cantiles, norays de hierro con cabos trenzados, escalerillas metálicas oxidadas para subir desde el agua, cajas isotermas de plástico azul/blanco desgastado y luminarias altas con halo de humedad salina.',
    mandatoryRules: [
      'Todos los cantiles de muelle accesibles desde el agua deben incorporar escaleras visibles con marca amarilla/ámbar cada 30–40 metros para evitar jugadores atrapados nadando (`GDB-10`, `GDB-19`).',
      'Las superficies de madera mojada de pantalanes deben diferenciarse cromática y especularmente del hormigón seco.',
    ],
    qualityStandards: [
      'Animación sutil sincronizada de cabos, boyas y neumáticos flotantes en muelles activos (`TB-24`).',
    ],
    practicalExamples: [
      'En el Muelle Pesquero Sur, dos barcos amarrados oscilan suavemente junto a una lonja abierta donde un mercader de la Hermandad ilumina su mesa con una lámpara portátil colgante.',
    ],
    commonMistakes: [
      'Poner muelles de hormigón de 4 metros de altura sin escalerillas de salida del agua ni defensas contra embarcaciones.',
    ],
    technicalConstraints:
      'Props repetitivos portuarios (norays, neumáticos, cajas, farolas) agrupados mediante Atlas compartido e instancing (`TB-27`, `TB-30`).',
    gameplayImpact:
      'Son puntos clave de repostaje, reparación de barcos, comercio y eventos mundiales (`GDB-15`, `GDB-19`, `GDB-29`).',
    narrativeRelation:
      'Constituyen los últimos vestigios de civilización organizada conectados por el agua.',
    approvalCriteria: [
      'Prueba práctica de salto al agua y salida rápida por escalera más test de atraque con los dos tipos principales de embarcación.',
    ],
    gdbDependencies: ['GDB-10', 'GDB-15', 'GDB-19', 'GDB-29'],
    tbDependencies: ['TB-24', 'TB-25', 'TB-27'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    crossReferences: ['AB-14', 'AB-17', 'AB-19', 'AB-32', 'AB-36'],
  },
  {
    id: 'ab_19',
    number: 19,
    code: 'AB-19',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Mar y agua',
    ownerRole: 'Technical Art Director & VFX Lead',
    artisticIntent:
      'Convertir el mar del Estrecho en un protagonista visual vivo y creíble que comunique inmediatamente fuerza del viento, profundidad, corrientes y hora del día en todas las plataformas.',
    visualObjectives: [
      'Lograr lectura inmediata de profundidad mediante absorción cromática: turquesa mineral somero en orilla -> azul verdoso medio -> azul Atlántico profundo (`#16384B`).',
      'Sincronizar visualmente altura de ola, crestas de espuma y reflectividad exactamente con `WeatherManager` y la simulación de flotabilidad de `VehicleManager` (`TB-24`).',
    ],
    visualLanguage:
      'Superficie marina realista con olas Gerstner estilizadas/direccionales, espuma blanca nacarada en crestas durante Temporal de Levante, destellos especulares solares nítidos (sun glitter) y estelas persistentes tras las quillas.',
    mandatoryRules: [
      'Las alturas visuales de las olas en el Vertex Shader deben compartir exactamente la misma función matemática o tabla de fases que la física de flotación en `VehicleManager` (`TB-24`), evitando barcos flotando en el aire.',
      'Prohibido usar aguas opacas planas tipo "espejo azul sólido" en ningún Tier; incluso Móvil Low conserva variación normal dual y espuma costera.',
    ],
    qualityStandards: [
      'PC/Tablet High: refracción de fondo somero + reflejos planares/SSR + espuma dinámica y cáusticas someras. Móvil: fresnel calibrado + lookup de profundidad precalculado + espuma de contacto por vértice/profundidad.',
    ],
    practicalExamples: [
      'Cuando se activa el Evento Mundial `Temporal de Levante`, el mar oscurece hacia gris-azul pizarra, duplica la frecuencia de olas desde el Este y genera espuma arrastrada que salpica el parabrisas de la cámara en embarcación.',
    ],
    commonMistakes: [
      'Agua tropical cristalina de piscina en medio de un temporal del Estrecho o estelas rectangulares opacas sin transparencia suave.',
    ],
    technicalConstraints:
      'Presupuesto estricto de shader de agua móvil sin pases extra de cámara (`GrabPass` prohibido en móviles; usar mapa de profundidad ligera o gradiente pre-horneado `TB-30`).',
    gameplayImpact:
      'Permite al navegante leer la dirección y severidad del oleaje antes de zarpar y detectar bancos de arena poco profundos a simple vista (`GDB-19`, `GDB-20`).',
    narrativeRelation:
      'El Estrecho es la fuerza indomable que separa y une las facciones; su estado visual marca el pulso dramático de cada travesía.',
    approvalCriteria: [
      'Sincronización visual-física probada con lancha navegando a máxima velocidad en calma y en tormenta sobre PC y smartphone.',
    ],
    gdbDependencies: ['GDB-19', 'GDB-20', 'GDB-29'],
    tbDependencies: ['TB-24', 'TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-17', 'AB-22', 'AB-32', 'AB-41', 'AB-44'],
  },
  {
    id: 'ab_20',
    number: 20,
    code: 'AB-20',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Vegetación',
    ownerRole: 'Environment Art Director & Foliage Artist',
    artisticIntent:
      'Representar fielmente la flora resiliente del Estrecho (pinos piñoneros inclinados por el viento, acebuches/olivos silvestres, palmitos, adelfas, juncos costeros y matorral bajo mediterráneo) aportando cobertura táctica orgánica y vida al paisaje.',
    visualObjectives: [
      'Reproducir el crecimiento inclinado característico de los árboles expuestos al viento de Levante en cabos y playas.',
      'Mantener una paleta verde-olivo y grisácea natural (`#5E6B4D`) con hojas secas doradas que armonice con la caliza y la arena.',
    ],
    visualLanguage:
      'Copas abiertas con espacios negativos de cielo visible entre ramas (siluetas aireadas de pino mediterráneo), troncos retorcidos de corteza estriada y matorrales densos bajos de altura táctica consistente.',
    mandatoryRules: [
      'Los arbustos de ocultación táctica deben tener densidad suficiente para ocultar a un jugador agachado sin bloquear completamente su propia visión hacia fuera en primera/tercera persona (`GDB-05`, `GDB-24`).',
      'Toda vegetación dinámica reacciona al vector y fuerza de viento global de `WeatherManager` mediante Vertex Wind Animation ligero.',
    ],
    qualityStandards: [
      'Overdraw controlado: cortar alfa (Alpha Clip) con geometría ajustada a la silueta de las ramas (evitar grandes planos rectangulares con 80% de píxeles transparentes).',
      'Billboards o impostores octaedrales obligatorios en LOD3+ para bosques lejanos de La Sierra y Cabo Negro (`AB-45`).',
    ],
    practicalExamples: [
      'En las colinas sobre Cabo Negro, grupos de pinos inclinados hacia el Oeste dejan pasar haces de sol dorado sobre matorrales de romero y jaras secas donde merodean ciervos y lobos.',
    ],
    commonMistakes: [
      'Plantar robles centroeuropeos de copa verde neón o palmeras tropicales de resort en zonas rurales mediterráneas.',
    ],
    technicalConstraints:
      'Cero transparencias alpha-blended en follaje; usar únicamente Alpha Cutout en PC/Tablet y geometría simplificada sin cutout excesivo en Móvil Low (`TB-29`, `TB-30`).',
    gameplayImpact:
      'Define zonas de sigilo natural, fuentes de madera recolectable y camuflaje de fauna salvaje (`GDB-11`, `GDB-22`, `GDB-24`).',
    narrativeRelation:
      'La naturaleza tenaz reclamando bordes de carreteras y descampados simboliza la resiliencia del mundo más allá del conflicto humano.',
    approvalCriteria: [
      'Validación de GPU Overdraw View en Unity y prueba de sigilo frente a IA/jugadores en arbustos estándar.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-11', 'GDB-20', 'GDB-22'],
    tbDependencies: ['TB-12', 'TB-27', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-09', 'AB-21', 'AB-22', 'AB-45', 'AB-46'],
  },
  {
    id: 'ab_21',
    number: 21,
    code: 'AB-21',
    partId: 'ab_part_3_architecture_biomes',
    title: 'Rocas y geología',
    ownerRole: 'Environment Art Director',
    artisticIntent:
      'Establecer la estructura geológica creíble de acantilados calizos estratificados, bloques de escollera y afloramientos rocosos que moldean el relieve, sirven de cobertura dura en combate y delimitan las fronteras naturales del mundo.',
    visualObjectives: [
      'Representar estratos calizos claros fracturados, pizarras oscuras húmedas en zona intermareal y granito/caliza rugosa de sierra.',
      'Permitir rotación y escalado inteligente de un kit compacto de rocas manteniendo densidad de detalle constante mediante proyección triplanar o shader world-space.',
    ],
    visualLanguage:
      'Planos fracturados angulares con líneas de sedimentación horizontales o inclinadas (estratos del Estrecho), cavidades erosionadas por viento/sal y transiciones verdes/oscuras en zonas de sombra o marea.',
    mandatoryRules: [
      'Las rocas usadas como cobertura de combate deben coincidir con precisión razonable con su malla de colisión para evitar balas bloqueadas por aire invisible (`TB-25`).',
      'Toda pendiente rocosa no escalable (> 48°) debe mostrar visualmente inclinación escarpada inequívoca para no frustrar al jugador intentando subir (`GDB-10`).',
    ],
    qualityStandards: [
      'Kit maestro de 8–12 formaciones base (Macro Cliff, Medium Boulder, Coastal Shelf, Scatter Rocks) cubriendo el 90% de necesidades geológicas.',
    ],
    practicalExamples: [
      'Los acantilados de Cabo Negro muestran bandas de caliza gris-ocre horizontal coronadas por matorral seco arriba y una franja basal negra mojada batida por las olas.',
    ],
    commonMistakes: [
      'Escalar una roca pequeña 10 veces creando píxeles borrosos gigantes y colisiones poligonales gigantescas sin detalle.',
    ],
    technicalConstraints:
      'World-aligned detail normal opcional en PC/Tablet; baking limpio en Trim/Unique atlas en Móvil para evitar triple muestreo triplanar por píxel (`TB-30`).',
    gameplayImpact:
      'Crea puntos elevados de francotirador, cobertura indestructible en playas abiertas y barreras naturales legibles (`GDB-09`, `GDB-10`).',
    narrativeRelation:
      'Ancla el Estrecho en una historia tectónica real, especialmente crítica en el Peñón de Gibraltar y La Sierra.',
    approvalCriteria: [
      'Comprobación de pendientes transitables vs no transitables con overlay de NavMesh y test de cobertura de disparo.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-09', 'GDB-10', 'GDB-40'],
    tbDependencies: ['TB-16', 'TB-25', 'TB-27', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Level Design'],
    crossReferences: ['AB-11', 'AB-15', 'AB-17', 'AB-20'],
  },
  {
    id: 'ab_22',
    number: 22,
    code: 'AB-22',
    partId: 'ab_part_4_atmosphere_lighting',
    title: 'Climatología visual',
    ownerRole: 'Lighting Lead & VFX Lead',
    artisticIntent:
      'Traducir visualmente los estados climáticos de `WeatherManager` (`CLEAR`, `OVERCAST`, `FOG`, `RAIN`, `STORM` y `Temporal de Levante`) en transformaciones atmosféricas tangibles que alteran luz, materiales, agua, sonido percibido y estrategia del jugador.',
    visualObjectives: [
      'Asegurar transiciones suaves y creíbles entre estados climáticos sin saltos bruscos de iluminación o aparición repentina de gotas.',
      'Mantener legibilidad mínima jugable incluso en el punto álgido de niebla o tormenta nocturna.',
    ],
    visualLanguage:
      'Cada clima posee su firma visual integral: `CLEAR` (sombras nítidas, brisa suave), `FOG` (corte atmosférico suave, halos en luces), `RAIN` (superficies brillantes `_Wetness`, cortinas de lluvia y ondas en charcos), `STORM/Levante` (cielo plomizo dinámico, viento racheado en árboles, aerosol salino y relámpagos breves).',
    diagramAscii:
      '[WeatherManager (weather:changed)] --> [AtmosphereController]\n' +
      '   |-- Skybox & Cloud Density      |-- Material _Wetness & Puddles\n' +
      '   |-- Directional Wind Vector     |-- Fog Distance & Scattering\n' +
      '   |-- Rain/Spray Particle Emitter |-- Post-Process Exposure & LUT',
    mandatoryRules: [
      'Durante `FOG` o `STORM`, los faros, fogatas, linternas y ojos/indicadores de amenazas deben ajustar su emisión para conservar distancia justa de reacción según `GDB-20`.',
      'En móviles (`TB-30`), los charcos dinámicos usan mapas de rugosidad pre-empaquetados y reflejos cubemap locales en vez de SSR en tiempo real.',
    ],
    qualityStandards: [
      'Interpolación continua de parámetros durante 15–45 segundos reales sin pops de sombras ni cambios bruscos de color del cielo.',
    ],
    practicalExamples: [
      'Al comenzar la lluvia sobre Puerto Bahía, primero se oscurecen las nubes, luego las losas del muelle ganan brillo especular gradualmente en 12 segundos y finalmente aparecen salpicaduras en superficies horizontales expuestas al cielo (excluidas bajo tejados).',
    ],
    commonMistakes: [
      'Hacer llover dentro de edificios cerrados por no comprobar máscaras de oclusión o zonas de techo.',
    ],
    technicalConstraints:
      'Máscara de lluvia superior (Top-Down Rain Occlusion Map o volúmenes interiores) obligatoria y barata en CPU/GPU (`TB-27`, `TB-30`).',
    gameplayImpact:
      'El clima modifica sigilo, visibilidad, enfriamiento térmico (`GDB-11`, `GDB-20`) y señaliza visualmente Eventos Mundiales (`GDB-29`, `TB-38`).',
    narrativeRelation:
      'El viento de Levante y las tormentas refuerzan la sensación de aislamiento marítimo y lucha contra los elementos.',
    approvalCriteria: [
      'Grabación de transición completa 4 estados en ciclo acelerado verificada en PC y smartphone sin caídas > 2ms.',
    ],
    gdbDependencies: ['GDB-11', 'GDB-20', 'GDB-29'],
    tbDependencies: ['TB-10', 'TB-27', 'TB-29', 'TB-30', 'TB-38'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Audio Design'],
    crossReferences: ['AB-10', 'AB-19', 'AB-23', 'AB-25', 'AB-41'],
  },
  {
    id: 'ab_23',
    number: 23,
    code: 'AB-23',
    partId: 'ab_part_4_atmosphere_lighting',
    title: 'Ciclo día/noche',
    ownerRole: 'Lighting Lead & Technical Art Director',
    artisticIntent:
      'Coreografiar visualmente las 24 horas del ciclo de `DayNightManager` (`DAWN`, `DAY`, `DUSK`, `NIGHT`) para que cada tramo horario ofrezca belleza propia, variedad atmosférica y consecuencias tácticas reales.',
    visualObjectives: [
      'Evitar noches completamente negras injugables: la noche mediterránea costera mantiene una luminancia azulada lunar/estelar legible (Moonlight Rig) contrastada con zonas de sombra profunda y puntos cálidos artificiales.',
      'Aprovechar Amanecer y Atardecer sobre el Estrecho como los momentos de máxima firma artística del juego (oro rasante vs horizonte violáceo-azul).',
    ],
    visualLanguage:
      'Curvas de iluminación horarias basadas en ángulos solares reales de latitud ~36°N: Amanecer rosado-ámbar limpio, Mediodía claro de contraste alto, Atardecer cobrizo largo sobre el mar y Noche azul marino plateada.',
    mandatoryRules: [
      'La visibilidad mínima nocturna sin linterna en exterior abierto debe permitir distinguir la silueta de un muro o acantilado a 25 metros en pantalla móvil con brillo al 60%.',
      'Toda luminaria urbana, faro, ventana de edificio activo o faro de vehículo se enciende escalonadamente en `DUSK` con ligera aleatoriedad temporal (no todas en el mismo milisegundo).',
    ],
    qualityStandards: [
      'Calibración horaria mediante keyframes cada 2 horas de reloj de juego (12 estados interpolados suavemente sin saltos de sombras).',
    ],
    practicalExamples: [
      'A las 19:40 (`DUSK`), el sol cae detrás de los montes del oeste bañando en naranja las fachadas blancas de Nueva Ceuta mientras el faro de Cabo Negro comienza a girar y las balizas portuarias se encienden progresivamente.',
    ],
    commonMistakes: [
      'Dejar la luz direccional del sol proyectando sombras invertidas desde debajo del horizonte durante la noche o cortar el ciclo en negro absoluto en interiores.',
    ],
    technicalConstraints:
      'En `TB-27`/`TB-30`, solo existe 1 luz direccional activa con sombras a la vez (Sol de día, Luna de noche), evitando el cruce simultáneo de dos shadow maps costosos.',
    gameplayImpact:
      'La noche transforma la relación riesgo-recompensa: obliga a elegir entre sigilo oscuro o delatar posición con linternas/fogatas (`GDB-21`, `GDB-24`).',
    narrativeRelation:
      'Marca el ritmo cotidiano de patrullas de la Guardia, relevos en puertos y activación nocturna de infectados.',
    approvalCriteria: [
      'Inspección completa de las 12 franjas horarias en PC, Tablet OLED y Móvil LCD.',
    ],
    gdbDependencies: ['GDB-21', 'GDB-24', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-07', 'AB-22', 'AB-24', 'AB-25', 'AB-43'],
  },
  {
    id: 'ab_24',
    number: 24,
    code: 'AB-24',
    partId: 'ab_part_4_atmosphere_lighting',
    title: 'Iluminación global',
    ownerRole: 'Lighting Lead & Technical Art Director',
    artisticIntent:
      'Combinar luz directa solar/lunar con rebote indirecto cálido realista en fachadas e interiores para que las sombras nunca parezcan manchas negras muertas y el mundo respire profundidad espacial.',
    visualObjectives: [
      'Lograr que la luz del sol rebotada en piedra caliza y arena ilumine suavemente los techos de soportales y habitaciones cercanas a ventanas.',
      'Mantener una transición fluida entre iluminación exterior abierta e interiores semioscuros sin flicker.',
    ],
    visualLanguage:
      'Iluminación directa de contraste limpio combinada con luz ambiental de rebote rica en color: sombras exteriores tintadas de azul cielo, sombras interiores tintadas de ocre cálido o polvo iluminado.',
    mandatoryRules: [
      'Como PROJECT ESTRECHO tiene ciclo día/noche continuo, la iluminación estática horneada pura no debe congelar sombras solares falsas; usar Adaptive Probe Volumes (APV) en Unity 6 LTS para GI indirecta dinámica o Sky/Ground Ambient Probes ligeras en Móvil.',
      'Límite estricto de luces puntuales activas proyectando sombras en tiempo real simultáneamente: máx. 4 en PC High, 2 en Tablet, 0–1 (solo linterna/evento hero) en Móvil (`TB-28`–`TB-30`).',
    ],
    qualityStandards: [
      'Relación Albedo + Lightmap/Probe sin costuras oscuras entre objetos estáticos y personajes dinámicos.',
    ],
    practicalExamples: [
      'En un almacén con portón entreabierto al mediodía, un haz de luz entra por el umbral e ilumina el suelo de hormigón cuyo rebote cálido baña suavemente la parte inferior de las estanterías interiores permitiendo leer cajas sin encender linterna.',
    ],
    commonMistakes: [
      'Colocar 25 luces puntuales reales sin límite de rango dentro de un campamento derribando los FPS a 12 en tablets.',
    ],
    technicalConstraints:
      'URP Forward+ (`TB-27`, `ADR-001`) agrupa eficientemente luces no sombreadas (clusters), mientras que `Adaptive Probe Volumes` se escalan según `QualityTier` (`TB-28`–`TB-30`).',
    gameplayImpact:
      'La lectura correcta de claroscuros en portales y ventanas evita muertes injustas por enemigos invisibles en umbrales (`GDB-06`, `GDB-35`).',
    narrativeRelation:
      'La calidez de una estancia iluminada por velas o bombillas conectadas a batería crea intimidad frente a la vastedad hostil del exterior.',
    approvalCriteria: [
      'Revisión con vista Lighting Only y Overdraw/Light Count en escenas críticas (Puerto Bahía y Nueva Ceuta).',
    ],
    gdbDependencies: ['GDB-06', 'GDB-21', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-22', 'AB-23', 'AB-25', 'AB-34', 'AB-44'],
  },
  {
    id: 'ab_25',
    number: 25,
    code: 'AB-25',
    partId: 'ab_part_4_atmosphere_lighting',
    title: 'Niebla y atmósfera',
    ownerRole: 'Lighting Lead & Technical Art Director',
    artisticIntent:
      'Utilizar la dispersión atmosférica y la niebla marina estratificada como herramientas esenciales de escala, profundidad espacial, separación de planos y ocultación elegante de límites de streaming.',
    visualObjectives: [
      'Establecer 3 planos de profundidad claros: Primer plano nítido (0–40m), Plano medio con bruma salina sutil (40–250m) y Horizonte atmosférico azulado (> 250m) que suaviza los HLODs.',
      'Crear bancos locales de niebla baja en muelles, marismas y amaneceres sobre el mar.',
    ],
    visualLanguage:
      'Perspectiva aérea naturalista ("Aerial Perspective"): conforme los objetos se alejan pierden contraste de sombra y adquieren suavemente el tono del horizonte sin desaparecer de golpe tras una cortina gris.',
    mandatoryRules: [
      'Usar Height Fog (niebla exponencial combinada con altura sobre el nivel del mar) para que las cumbres y el Peñón asomen sobre la bruma baja marina.',
      'Durante clima `FOG`, nunca reducir la visibilidad táctica por debajo de 18 metros para no impedir el combate cuerpo a cuerpo o la conducción básica (`GDB-18`, `GDB-20`).',
    ],
    qualityStandards: [
      'En PC/Tablet High: soporte opcional de Volumetric Fog para haces de faros, linternas y luz entrando en almacenes. En Móvil: Height Fog analítico en shader + planos de bruma suave pre-atenuados.',
    ],
    practicalExamples: [
      'Al amanecer en la carretera costera, una lengua de niebla marina blanca cubre los primeros 2 metros sobre el mar y los muelles mientras la luz dorada del sol recorta limpiamente la silueta de las grúas de Puerto Bahía por encima.',
    ],
    commonMistakes: [
      'Configurar una niebla lineal tan densa y plana que aplana toda la escena convirtiendo el mar y el cielo en un mismo color uniforme.',
    ],
    technicalConstraints:
      'La niebla atmosférica debe enmascarar suavemente la distancia de recorte de chunks HLOD en móviles (`TB-12`, `TB-30`) sin crear una línea de corte visible.',
    gameplayImpact:
      'Modifica el rango efectivo de detección y francotiradores de forma justa e inmersiva (`GDB-20`, `GDB-24`, `GDB-31`).',
    narrativeRelation:
      'La "bruma del Estrecho" da nombre a una de las tres facciones y simboliza el misterio e incertidumbre fronteriza.',
    approvalCriteria: [
      'Prueba de visibilidad de cámara en vuelo rasante y altura de faro durante estados Clear, Fog y Storm.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-09', 'GDB-20', 'GDB-25'],
    tbDependencies: ['TB-12', 'TB-27', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-19', 'AB-22', 'AB-23', 'AB-24', 'AB-43'],
  },
];
