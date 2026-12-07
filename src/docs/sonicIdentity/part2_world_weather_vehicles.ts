import { SonicIdentityChapter } from './types';

export const SIM_CHAPTERS_PART_2: readonly SonicIdentityChapter[] = [
  {
    id: 'sim_18',
    number: 18,
    code: 'SIM-18',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de los eventos mundiales',
    ownerRole: 'Audio Director & Live Ops Music Lead',
    emotionalIntent:
      'Transformar el ánimo colectivo de todo el Estrecho durante los 8 eventos mundiales sin perder jamás el tono adulto ni caer en parques temáticos.',
    soughtIdentity:
      'Celebración contenida, memoria comunitaria y urgencia climática adaptadas al mundo vivo (`Temporal de Levante`, `Festival del Puerto`, `Operación Gibraltar`, `Carnaval de Nueva Ceuta`, `Halloween`, `Navidad`, `Año Nuevo`, `Aniversario`).',
    mandatoryPrinciples: [
      'Los eventos estacionales nacen desde dentro del mundo (bandas callejeras acústicas en el Carnaval, hogueras y villancicos humildes de guitarra en Navidad, viento apocalíptico en Levante), jamás como superposición de pop externo.',
      'Halloween evita clichés de casa del terror victoriana: enfatiza nieblas anómalas, relatos inquietantes en `144.8 MHz` y sombras biológicas reales en el Pinar.',
    ],
    practicalExamples: [
      'En Año Nuevo se escucha el tañido sincronizado de la campana civil de Nueva Ceuta respondido segundos después por las sirenas de los barcos amarrados en Puerto Bahía.',
    ],
    consistencyRules: [
      'Ningún evento puede introducir instrumentación prohibida (`SIM-08`) ni ocultar señales de peligro en combate.',
    ],
    risks: 'Convertir eventos festivos (Carnaval, Halloween, Navidad) en parodias estridentes incompatibles con la gravedad de supervivencia.',
    approvalCriteria: [
      'Audición conjunta entre Audio Director y Live Ops Lead garantizando continuidad tonal entre evento activo y campaña normal.',
    ],
    crossBibleAlignment: ['Live Ops v1.2.5 (8 Eventos Mundiales)', 'PE-AU-1.0 (AU-14, AU-15)', 'PE-AB-1.0 (AB-27)'],
    crossReferences: ['SIM-08', 'SIM-19', 'SIM-20', 'SIM-43'],
  },
  {
    id: 'sim_19',
    number: 19,
    code: 'SIM-19',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de las estaciones del año',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Hacer tangible el paso del tiempo durante años de juego persistente mediante cambios sutiles en vegetación, humedad, aves y resonancia del aire.',
    soughtIdentity:
      'Cuatro estaciones mediterráneas creíbles: Primavera húmeda de aves migratorias, Verano seco de cigarras y calima, Otoño de poniente lluvioso e Invierno de bruma espesa y mar pesado.',
    mandatoryPrinciples: [
      'El Verano no es silencioso: chicharras secas al mediodía, madera reseca crujiendo al sol y viento tibio entre rastrojos.',
      'El Invierno reduce la actividad animal, vuelve más graves las olas y acentúa la cercanía íntima de hogueras, estufas y lluvia en techumbres.',
    ],
    practicalExamples: [
      'El mismo Pinar de la Niebla suena en agosto con cigarras y pinocha seca bajo las botas, y en enero con barro blando, goteras constantes de copa y viento frío.',
    ],
    consistencyRules: [
      'Los cambios estacionales respetan siempre los calendarios mensuales de `Live Ops v1.2.5` y la iluminación de `PE-AB-1.0`.',
    ],
    risks: 'Dejar el mundo sonando exactamente igual en enero que en agosto.',
    approvalCriteria: [
      'Comparativa de 4 grabaciones estacionales en el mismo punto del mapa distinguibles en menos de 10 segundos.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-25)', 'Live Ops v1.2.5', 'PE-AU-1.0 (AU-19)'],
    crossReferences: ['SIM-18', 'SIM-20', 'SIM-21', 'SIM-25'],
  },
  {
    id: 'sim_20',
    number: 20,
    code: 'SIM-20',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora del clima',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Lograr que la meteorología afecte psicológicamente la percepción de seguridad, visibilidad y aislamiento del jugador.',
    soughtIdentity:
      'Cinco estados climáticos con dramaturgia propia: Calma soleada, Bruma marina opresiva, Lluvia persistente, Tormenta eléctrica y Temporal de Levante.',
    mandatoryPrinciples: [
      'La lluvia no es un bucle genérico: suena distinta golpeando agua salada, lona tensa, hormigón portuario, chapa ondulada o hojas de pino.',
      'La Bruma marina apaga sonidos distantes devolviendo ecos apagados de boyas y sirenas que aumentan la incertidumbre.',
    ],
    practicalExamples: [
      'Bajo lluvia en un refugio improvisado, las gotas sobre el toldo crean un refugio psicológico cálido mientras los truenos lejanos recuerdan que el exterior sigue hostil.',
    ],
    consistencyRules: [
      'Cada estado climático debe alterar la distancia percibida y la claridad del mundo de manera coherente con la visibilidad visual (`AB-24`).',
    ],
    risks: 'Convertir el clima extremo en un bloque constante de ruido blanco agotador tras cinco minutos.',
    approvalCriteria: [
      'Sesión de 20 minutos continuos bajo tormenta sin fatiga auditiva y con legibilidad clara de voces cercanas.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-18)', 'PE-AB-1.0 (AB-24)', 'PE-AU-1.0 (AU-19, AU-24)'],
    crossReferences: ['SIM-19', 'SIM-22', 'SIM-23', 'SIM-40'],
  },
  {
    id: 'sim_21',
    number: 21,
    code: 'SIM-21',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora del ciclo día/noche',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Guiar el reloj biológico del jugador para que sienta la transición entre la actividad humana diurna y la vulnerabilidad nocturna.',
    soughtIdentity:
      'Cuatro paisajes temporales diferenciados: Alba húmeda de transición, Día activo mercante, Crepúsculo dorado nostálgico y Noche vigilante de largo alcance.',
    mandatoryPrinciples: [
      'Al amanecer despiertan los pescadores, las gaviotas y el tema solitario en registro agudo cálido; al anochecer caen los ruidos civiles y emergen crujidos térmicos, búhos, lobos y ecos más lejanos.',
      'De noche la quietud aumenta el contraste: cualquier pisada o rama rota adquiere peso dramático doble.',
    ],
    practicalExamples: [
      'Al caer el sol sobre Nueva Ceuta se escucha el descenso gradual de persianas metálicas, conversaciones que pasan al interior de las casas y el encendido de un generador nocturno en la muralla.',
    ],
    consistencyRules: [
      'Sincronía estricta entre horario de `DayNightManager` (`TB-18`) y paleta acústica horaria.',
    ],
    risks: 'Reproducir pájaros diurnos a medianoche o voces de mercado abierto durante el toque de queda nocturno.',
    approvalCriteria: [
      'Verificación horaria completa a las 06:00, 13:00, 19:30 y 02:00 sin incoherencias ecológicas ni sociales.',
    ],
    crossBibleAlignment: ['PE-TB-1.0 (TB-18)', 'PE-AB-1.0 (AB-23)', 'PE-AU-1.0 (AU-24)'],
    crossReferences: ['SIM-19', 'SIM-20', 'SIM-24', 'SIM-40'],
  },
  {
    id: 'sim_22',
    number: 22,
    code: 'SIM-22',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora del mar',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Hacer sentir que el mar es la columna vertebral eterna de PROJECT ESTRECHO: consuelo en calma y fuerza implacable en furia.',
    soughtIdentity:
      'Un océano tridimensional que varía entre caricia rítmica de cala, golpe seco contra espigón, resaca de guijarros y embestida grave de temporal.',
    mandatoryPrinciples: [
      'El mar nunca suena como ruido plano: distingue romper de cresta en arena, succión entre rocas calizas y choque sordo bajo muelles huecos.',
      'Su cadencia periódica actúa como metrónomo emocional inconsciente de todo el juego.',
    ],
    practicalExamples: [
      'Desde la playa de Vigía Sur, cada ola tiene tres actos auditivos: aproximación sorda, rompiente espumosa y arrastre cristalino de grava al retirarse.',
    ],
    consistencyRules: [
      'El carácter del mar en cualquier punto del mapa debe corresponder exactamente con la geometría de su costa (arena, roca, hormigón, mar abierto).',
    ],
    risks: 'Repetir un único bucle corto de olas en todo el litoral anulando la escala geográfica.',
    approvalCriteria: [
      'Identificación sin imagen de al menos tres tipos de costa (playa, acantilado, muelle) únicamente por la voz del agua.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-16, AB-17)', 'PE-AU-1.0 (AU-19)'],
    crossReferences: ['SIM-02', 'SIM-23', 'SIM-26', 'SIM-31'],
  },
  {
    id: 'sim_23',
    number: 23,
    code: 'SIM-23',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora del viento',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Convertir el viento —especialmente el Levante— en un personaje invisible que habla a través de cada objeto del paisaje.',
    soughtIdentity:
      'Un viento escultural que solo se vuelve audible cuando choca contra arquitectura, jarcias, lonas, cables eléctricos, grietas calizas o copas de pino.',
    mandatoryPrinciples: [
      'El viento nunca sopla en abstracto: se escucha en el tintineo de driza metálica contra mástil, el aleteo tenso de un toldo, el silbido en una antena o el susurro espeso de pinos.',
      'Las ráfagas tienen curva orgánica imprevisible y sirven para enmascarar brevemente pasos propios durante el sigilo.',
    ],
    practicalExamples: [
      'En el Puente cortado, cada ráfaga de Levante hace vibrar cables de acero suspendidos como cuerdas graves de un instrumento gigante.',
    ],
    consistencyRules: [
      'Toda estructura nueva expuesta al cielo debe declarar su "voz bajo viento" (lona, chapa, cable, árbol o piedra).',
    ],
    risks: 'Usar silbidos de sintetizador tipo "viento de película de terror" sobre el micrófono sin objetos físicos resonando.',
    approvalCriteria: [
      'Validación durante Temporal de Levante asegurando riqueza de materiales resonantes en ciudad, bosque y puerto.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-24)', 'PE-NB-1.0 (NB-21)', 'PE-AU-1.0 (AU-19, AU-24)'],
    crossReferences: ['SIM-18', 'SIM-20', 'SIM-22', 'SIM-25'],
  },
  {
    id: 'sim_24',
    number: 24,
    code: 'SIM-24',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de la ciudad',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Transmitir densidad humana, memoria doméstica y alerta constante en callejones encajonados.',
    soughtIdentity:
      'Tejido urbano mediterráneo de piedra, cal, persianas de madera, patios interiores y reflejos estrechos donde cada esquina guarda una historia o un peligro.',
    mandatoryPrinciples: [
      'La ciudad distingue claramente barrios habitados (voces detrás de puertas, agua, radios) de sectores en cuarentena (eco muerto, alarmas extintas, cristales rotos).',
      'Las fachadas devuelven ecos cortos que permiten intuir anchos de calle y callejones sin salida con el oído.',
    ],
    practicalExamples: [
      'Al girar desde una avenida abierta hacia una callejuela estrecha de Nueva Ceuta, el entorno se comprime espacialmente y destaca el eco propio de cada pisada.',
    ],
    consistencyRules: [
      'Los sonidos urbanos mantienen siempre escala humana y realismo de pos-colapso sin ruido de autopista moderna inexistente.',
    ],
    risks: 'Poblar barrios abandonados con ruidos de tráfico fantasma o demasiadas voces que no existen en el mundo.',
    approvalCriteria: [
      'Coherencia exacta entre densidad visual de población y densidad de murmullos/actividad doméstica en escena.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-11, AB-12)', 'PE-AU-1.0 (AU-22)'],
    crossReferences: ['SIM-12', 'SIM-25', 'SIM-27', 'SIM-28'],
  },
  {
    id: 'sim_25',
    number: 25,
    code: 'SIM-25',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora del campo',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Ofrecer respiro ancestral, alerta ecológica y respeto por un territorio silvestre que recupera su espacio tras el repliegue humano.',
    soughtIdentity:
      'Pinares atlántico-mediterráneos, barrancos de piedra, arroyos de Sierra, hojas secas y fauna real (ciervos, lobos, rapaces, insectos).',
    mandatoryPrinciples: [
      'La fauna actúa como sensor vivo: si el canto de los pájaros e insectos se corta de golpe, señala depredador, humano hostil o infectado cerca.',
      'El campo conserva horizonte limpio sin reflejos artificiales ni motores constantes.',
    ],
    practicalExamples: [
      'En el Pinar de la Niebla, el silencio súbito de los mirlos precede en cuatro segundos a un aullido bajo o al chasquido de ramas bajo las botas de una patrulla del Cartel.',
    ],
    consistencyRules: [
      'Ningún sonido mecánico urbano se filtra en campo abierto salvo carreteras principales o sobrevuelos puntuales.',
    ],
    risks: 'Usar aves de selva tropical o fauna norteamericana ajena al ecosistema del sur ibérico y norte de África.',
    approvalCriteria: [
      'Auditoría biológica de especies sonoras validando fauna auténtica del área del Estrecho.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-18, AB-19)', 'PE-AU-1.0 (AU-20, AU-21)'],
    crossReferences: ['SIM-11', 'SIM-19', 'SIM-23', 'SIM-34'],
  },
  {
    id: 'sim_26',
    number: 26,
    code: 'SIM-26',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de los puertos',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Evocar frontera comercial, fatiga obrera y el encuentro tenso entre tierra firme e inmensidad oceánica.',
    soughtIdentity:
      'Coro funcional de defensa neumática chirriando, agua golpeteando pilotes, cabrestantes, bocinas de maniobra, cadenas y grito distante de estibador.',
    mandatoryPrinciples: [
      'Cada puerto refleja su escala: los embarcaderos de Vigía Sur suenan a madera y cuerda; la lonja de Nueva Ceuta a hielo, cubos y bronce; Puerto Bahía a acero y diésel pesado.',
      'La superficie plana del agua amplifica voces lejanas de muelle a muelle creando sensación de vigilancia abierta.',
    ],
    practicalExamples: [
      'Al acercarse al agua en un embarcadero nocturno, el sonido del chapoteo bajo los tablones advierte la presencia del muelle antes de divisar las luces.',
    ],
    consistencyRules: [
      'Ningún puerto puede carecer de identidad acústica propia que lo separe de la costa virgen.',
    ],
    risks: 'Repetir el mismo ambiente de gaviotas y bocina genérica en todos los muelles del mapa.',
    approvalCriteria: [
      'Diferenciación clara entre puerto artesanal, lonja civil y terminal comercial pesada en audición a ciegas.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-13, AB-17)', 'PE-AU-1.0 (AU-17, AU-22)'],
    crossReferences: ['SIM-12', 'SIM-13', 'SIM-22', 'SIM-31'],
  },
  {
    id: 'sim_27',
    number: 27,
    code: 'SIM-27',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de interiores',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Crear refugio psicológico o claustrofobia según el material, tamaño y hermeticidad del espacio cerrado.',
    soughtIdentity:
      'Cada interior posee "tamaño audible": madera íntima de cabaña, yeso doméstico de apartamento, lona tensa de tienda médica o acero sellado de camarote.',
    mandatoryPrinciples: [
      'Entrar bajo techo jamás apaga el exterior: lo transforma en versión cálida, amortiguada y distante a través de ventanas y muros.',
      'Cada estancia aporta micro-vida verosímil: cañerías vibrando, reloj detenido o vivo, crepitación de estufa, nevera apagada.',
    ],
    practicalExamples: [
      'Refugiarse dentro de un contenedor adaptado durante un aguacero convierte la lluvia en un tamborileo íntimo de chapa cercano muy distinto al eco doméstico de una casa de piedra.',
    ],
    consistencyRules: [
      'Los refugios del jugador (`BuildingManager`) suenan progresivamente más cálidos y acogedores a medida que suman fuego, radio y muebles.',
    ],
    risks: 'Cortar el ambiente exterior de forma seca al cruzar una puerta dejando una caja acústica muerta artificial.',
    approvalCriteria: [
      'Sensación instantánea de envolvente física diferente en lona, madera, cal/yeso, chapa y hormigón.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-10)', 'PE-AU-1.0 (AU-23, AU-32)'],
    crossReferences: ['SIM-20', 'SIM-28', 'SIM-29', 'SIM-35'],
  },
  {
    id: 'sim_28',
    number: 28,
    code: 'SIM-28',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de edificios históricos',
    ownerRole: 'Principal Sound Designer & Audio Director',
    emotionalIntent:
      'Infundir reverencia histórica, permanencia secular y humildad ante muros que sobrevivieron a guerras y siglos antes de 2024.',
    soughtIdentity:
      'Arquitectura noble de piedra gruesa, bóvedas de faro, baterías costeras, aduanas antiguas y aljibes con acústica solemne y limpia.',
    mandatoryPrinciples: [
      'El Faro de Cabo Negro posee una voz inconfundible: rotación cadenciosa del engranaje óptico, zumbido noble de lámpara y resonancia vertical de escalera de caracol.',
      'Los edificios históricos evitan zumbidos eléctricos modernos salvo equipos añadidos por los supervivientes, resaltando el contraste entre piedra eterna e improvisación actual.',
    ],
    practicalExamples: [
      'Subir al fanal del Faro hace que el rugido exterior quede abajo mientras la bóveda de cristal devuelve cada respiración y el giro lento de latón del mecanismo.',
    ],
    consistencyRules: [
      'Ningún edificio histórico pierde su respuesta acústica solemne al ser ocupado por facciones.',
    ],
    risks: 'Tratar monumentos históricos igual que almacenes portuarios genéricos.',
    approvalCriteria: [
      'Presencia auditiva singular en el Faro, murallas de Nueva Ceuta y galerías históricas del Peñón.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-12, AB-14)', 'PE-NB-1.0 (NB-11, NB-14)', 'PE-AU-1.0 (AU-18, AU-23)'],
    crossReferences: ['SIM-12', 'SIM-14', 'SIM-27'],
  },
  {
    id: 'sim_29',
    number: 29,
    code: 'SIM-29',
    partId: 'sim_part_4_nature_spaces',
    title: 'Firma sonora de zonas industriales',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Comunicar escala utilitaria fría, peligro mecánico, aislamiento y decadencia oxidada en desguaces, hangares y subestaciones.',
    soughtIdentity:
      'Resonancia larga metálica, transformadores eléctricos envejecidos, viento en chapas sueltas, agua sobre aceite y ecos largos en hormigón.',
    mandatoryPrinciples: [
      'El Desguace Este suena fragmentado y quebradizo (chapa golpeando chapa, chispas de soplete, sierras manuales), mientras el Aeropuerto suena vasto y cavernoso (hangares vacíos y torres metálicas).',
      'Toda máquina superviviente tiene desgaste audible: cojinetes secos, correas chillando suavemente y arranques imperfectos.',
    ],
    practicalExamples: [
      'En un hangar vacío del Aeropuerto, una sola llave inglesa cayendo al suelo produce una cola metálica larga que delata inmediatamente la posición del jugador.',
    ],
    consistencyRules: [
      'La maquinaria pesada debe sonar fatigada por años sin repuestos originales, jamás limpia como planta robótica futurista.',
    ],
    risks: 'Saturar las zonas industriales con zumbidos continuos de 60 Hz molestos e inmutables.',
    approvalCriteria: [
      'Riqueza de micro-detalles orgánicos del desgaste industrial sin fatiga de graves continuos.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-13, AB-15)', 'PE-AU-1.0 (AU-22, AU-23)'],
    crossReferences: ['SIM-13', 'SIM-27', 'SIM-30'],
  },
  {
    id: 'sim_30',
    number: 30,
    code: 'SIM-30',
    partId: 'sim_part_5_machines_mobility',
    title: 'Firma sonora de los vehículos',
    ownerRole: 'Principal Sound Designer',
    emotionalIntent:
      'Hacer que cada vehículo terrestre se sienta mecánico, pesado, reparado a mano y vulnerable frente al terreno del Estrecho.',
    soughtIdentity:
      'Motores diésel y gasolina con historia: ralenti áspero, chasis traqueteando sobre adoquín o grava, suspensión sufriendo baches y paridad táctica absoluta.',
    mandatoryPrinciples: [
      'El sonido nace del cuerpo entero del vehículo: no solo el escape, también puertas que no ajustan, chapa vibrando al acelerar y gravilla golpeando pasos de rueda.',
      'Paridad anti-P2W invariable: cualquier vehículo especial o pintura premium puede alterar su timbre mecánico característico, pero nunca reducir su radio de audibilidad frente al equivalente estándar.',
    ],
    practicalExamples: [
      'El `Camión de Suministros` ruge grave al subir la cuesta hacia el Puente, con freno neumático jadeando al detenerse; el `Todoterreno` suena ágil y nervioso sobre tierra suelta.',
    ],
    consistencyRules: [
      'Ningún vehículo terrestre suena a deportivo eléctrico silencioso ni a coche de carreras pulido.',
    ],
    risks: 'Bucles de motor monótonos tipo "cortacésped" que cansan durante trayectos largos.',
    approvalCriteria: [
      'Prueba de conducción de 10 minutos sobre asfalto, adoquín y barro confirmando respuesta táctil del chasis y paridad sonora anti-P2W.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-17, GDB-35)', 'Live Ops v1.2.5', 'PE-AU-1.0 (AU-28)'],
    crossReferences: ['SIM-04', 'SIM-29', 'SIM-31', 'SIM-46'],
  },
  {
    id: 'sim_31',
    number: 31,
    code: 'SIM-31',
    partId: 'sim_part_5_machines_mobility',
    title: 'Firma sonora de las embarcaciones',
    ownerRole: 'Principal Sound Designer & Audio Director',
    emotionalIntent:
      'Convertir la navegación por el Estrecho en una experiencia inolvidable de fuerza marina, equilibrio precario y libertad.',
    soughtIdentity:
      'Diálogo físico constante entre casco, hélice y ola: zumbido fueraborda o diésel marino filtrado por agua, pantocazo de proa sobre el oleaje, madera/fibra crujiendo y estela viva.',
    mandatoryPrinciples: [
      'Cada categoría naval tiene voz inconfundible: lancha ligera nerviosa con hélice que airea en olas grandes; pesquero de Cofradía con diésel lento y campana; patrullera de la Guardia con casco metálico contundente.',
      'Al cortar motor en mitad del Estrecho, el barco no queda mudo: la proa sigue golpeando suavemente las olas y las cuerdas golpean el casco.',
    ],
    practicalExamples: [
      'En una travesía nocturna con mar agitado, el ritmo regular del casco golpeando olas rítmicas envuelve al jugador hasta que la sirena del Faro de Cabo Negro atraviesa la bruma.',
    ],
    consistencyRules: [
      'Las apariencias cosméticas de barcos en tienda mantienen estrictamente el mismo umbral de detección acústica que el barco base.',
    ],
    risks: 'Hacer que los barcos suenen exactamente igual que coches rodando sobre agua.',
    approvalCriteria: [
      'Sensación física verificada de flotación, cavitación de hélice en saltos y calma viva al apagar el motor.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-17)', 'PE-TB-1.0 (TB-22)', 'PE-AU-1.0 (AU-29)'],
    crossReferences: ['SIM-22', 'SIM-26', 'SIM-30', 'SIM-46'],
  },
];
