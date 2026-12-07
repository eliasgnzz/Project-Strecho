import { BibleChapter } from './types';

export const CHAPTERS_PART_2: readonly BibleChapter[] = [
  {
    id: 'ch_11',
    number: 11,
    code: 'GDB-11',
    partId: 'part_3_survival_economy',
    title: 'Supervivencia',
    ownerDiscipline: 'Systems Design',
    designIntent:
      'Convertir el cuerpo del operador en un sistema táctico que exige preparación previa, evitando tanto el micromanagement tedioso cada minuto como la irrelevancia total del hambre o la sed.',
    coreRules: [
      'Cinco constantes vitales maestras: Salud (0–100+ por nivel), Energía/Stamina (0–100, regeneración activa en reposo), Hambre (0–100), Sed (0–100) y Exposición Infecciosa (0–100).',
      'Degradación calibrada por actividad: La sed desciende más rápido que el hambre (~1.5x bajo sprint); permanecer bien hidratado (> 65%) y nutrido (> 65%) habilita regeneración lenta pasiva de energía.',
      'Riesgo biológico acumulativo: Impactos de infectados y permanecer en niebla densa nocturna sin antiviral elevan la Exposición Infecciosa; al alcanzar 100%, reduce salud máxima efectiva hasta aplicar Antiviral o Botiquín.',
      'Sin muerte instantánea injusta: Cuando hambre o sed llegan a 0, drenan salud de forma progresiva y muestran señales audiovisuales claras, dando ventana amplia de reacción.',
    ],
    systemInteractions: [
      'PlayerManager actualiza metabolismo en cada tick y emite `player:vitals_changed` hacia UIManager/HUD sin acoplar el renderizado.',
      'BuildingManager (Fogata) acelera recuperación junto al fuego y permite purificar agua y cocinar carne de caza obtenida vía AIManager.',
    ],
    playerExperienceTarget:
      'La satisfacción táctica de preparar agua, vendas y comida antes de una expedición larga, sintiendo alivio tangible al encender una fogata bajo la lluvia.',
    technicalConstraints: [
      'Todos los deltas metabólicos se escalan por `deltaTime` autoritativo en servidor/anfitrión para que un PC a 144 FPS y un móvil a 30 FPS consuman exactamente los mismos recursos por minuto real.',
    ],
    practicalExample:
      'Tras ser arañado por un Corredor en las Ruinas del Centro, la infección sube al 38%. El jugador prioriza gastar su último Antiviral antes de abordar el regreso a Pueblo Pesquero en lugar de seguir saqueando cajas.',
    crossReferences: ['GDB-13', 'GDB-16', 'GDB-20', 'GDB-41'],
    dependentBibles: ['Technical Bible', 'QA Bible', 'Audio Specs'],
  },
  {
    id: 'ch_12',
    number: 12,
    code: 'GDB-12',
    partId: 'part_3_survival_economy',
    title: 'Sistema RPG',
    ownerDiscipline: 'Systems & Progression Design',
    designIntent:
      'Premiar la supervivencia continuada y la especialización práctica sin crear abismos matemáticos invencibles entre un veterano de 300 horas y un recién llegado competente.',
    coreRules: [
      'Progresión orgánica por XP sistémica: Se gana experiencia explorando sectores, eliminando amenazas, completando contratos, crafteando y ayudando a aliados.',
      'Crecimiento acotado (Bounded Power Curve): Subir de nivel otorga incrementos moderados de salud máxima (+10 HP por nivel hasta tope de campaña) y desbloqueo de planos avanzados, manteniendo el daño base de las armas constante.',
      'Habilidad del jugador por encima del nivel: Un jugador de nivel 3 con buena puntería, cobertura y escopeta bien posicionada puede abatir o ahuyentar a un jugador nivel 15 descuidado.',
      'Especializaciones no bloqueantes: Ramas de Supervivencia, Ingeniería de Refugios, Balística y Logística permiten optimizar eficiencia (menor coste de materiales o recarga ligeramente más limpia) sin crear clases rígidas.',
    ],
    systemInteractions: [
      'QuestManager, CombatManager y WorldManager alimentan XP hacia PlayerManager.',
      'El progreso RPG permanece 100% separado de LiveOpsManager (prohibido vender multiplicadores permanentes de daño o salud).',
    ],
    playerExperienceTarget:
      'Sentir que tu personaje se vuelve más resistente, conocedor del terreno y versátil con las semanas, mientras el mundo sigue exigiendo respeto táctico.',
    technicalConstraints: [
      'Toda fórmula de escalado RPG debe ejecutarse en servidor/Host durante sesiones multijugador para impedir alteración de atributos en clientes locales.',
    ],
    practicalExample:
      'Un operador que prioriza la rama de Ingeniería reduce de 5 a 4 unidades la chatarra necesaria para levantar barricadas en campo abierto, convirtiéndose en el constructor clave de su escuadrón durante Operación Gibraltar.',
    crossReferences: ['GDB-11', 'GDB-36', 'GDB-41'],
    dependentBibles: ['Technical Bible', 'Balance Sheets', 'QA Bible'],
  },
  {
    id: 'ch_13',
    number: 13,
    code: 'GDB-13',
    partId: 'part_3_survival_economy',
    title: 'Inventario',
    ownerDiscipline: 'Systems & UX Design',
    designIntent:
      'Convertir qué llevas en la mochila en la decisión táctica más importante antes de abandonar un refugio, combinando límite de ranuras con peso real en kilogramos.',
    coreRules: [
      'Doble restricción realista: 24 ranuras apilables y capacidad máxima estándar de 28.0 kg para todos los jugadores por igual.',
      'Categorización funcional estricta: `weapon`, `ammo`, `medical`, `food`, `resource`, `fuel`. Cada categoría tiene apilado máximo propio (ej. munición 40, vendas 10, chatarra 25, bidones 2).',
      'Peso con consecuencia física: Cargar un rifle pesado, munición de escopeta y 2 bidones de gasolina obliga a dejar chatarra atrás o depender de un vehículo cercano.',
      'Paridad estética total: Las mochilas cosméticas de tienda o Pase del Estrecho mantienen exactamente las 24 ranuras y los 28.0 kg sin excepciones.',
    ],
    systemInteractions: [
      'InventoryManager implementa `ISaveable` y emite `inventory:updated` tras añadir, consumir o equipar objetos.',
      'VehicleManager y BuildingManager (`storage`) extenderán la logística permitiendo trasladar carga pesada del inventario personal a maleteros y arcones de base.',
    ],
    playerExperienceTarget:
      'El dilema constante y emocionante ante un alijo lleno: "¿Dejo los cartuchos de escopeta o abandono esta madera para construir?".',
    technicalConstraints: [
      'El intercambio rápido en pantalla táctil requiere acciones de un solo toque ("Usar", "Equipar", "Soltar 1/Todo") sin depender de drag-and-drop milimétrico.',
    ],
    practicalExample:
      'Al encontrar un bidón de combustible (4.5 kg) en el Desguace Este con la mochila a 26.2/28.0 kg, el jugador decide consumir una ración de agua y combinar su chatarra para fabricar munición ligera y hacer sitio.',
    crossReferences: ['GDB-10', 'GDB-16', 'GDB-18', 'GDB-34'],
    dependentBibles: ['Technical Bible', 'UI/UX Specs', 'Business Bible'],
  },
  {
    id: 'ch_14',
    number: 14,
    code: 'GDB-14',
    partId: 'part_3_survival_economy',
    title: 'Economía',
    ownerDiscipline: 'Economy & LiveOps Design',
    designIntent:
      'Garantizar una economía cerrada y saludable a 5 años vista donde el esfuerzo jugable tenga valor sostenido y la moneda premium nunca corrompa el mercado de recursos.',
    coreRules: [
      'Separación absoluta de monedas: Créditos del Estrecho (CR) es la única moneda válida para munición, víveres, planos, reparaciones y subastas; Faros (FL) es exclusivamente cosmética y opcional.',
      'Prohibición de conversión FL -> CR: Nunca podrá comprarse dinero funcional del juego con moneda premium ni dinero real.',
      'Sumideros (Currency Sinks) equilibrados: Tasa del 5% en Mercado Global, compra de combustible y munición especial en facciones, reparaciones de estructuras y peajes de convoy.',
      'Economía dinámica regional: Las variables climáticas (`WeatherManager`) y eventos mundiales alteran oferta y demanda real (ej. lluvia/sequía cambia demanda de agua; Temporal de Levante dispara demanda de chatarra y reparaciones).',
    ],
    systemInteractions: [
      'FactionEconomyManager controla precios de compra/venta por reputación y registra transacciones en CR.',
      'LiveOpsManager gestiona saldos FL (incluyendo los FL ganados gratis en el Pase del Estrecho y Fidelización) con separación estricta.',
    ],
    playerExperienceTarget:
      'Un jugador atento a las rutas del Estrecho puede enriquecerse honestamente transportando medicina desde las Ruinas hasta el Puerto sin necesidad de pagar dinero real.',
    technicalConstraints: [
      'Todas las transacciones de Mercado Global y P2P se validan atómicamente en servidor autoritativo para evitar duplicación de ítems (duping) ante desconexiones.',
    ],
    practicalExample:
      'Durante el evento de Agosto (Sequía del Estrecho), los precios de agua purificada en puestos del interior suben un 25% en CR; los jugadores con acceso a pozos del Pueblo Pesquero organizan convoyes comerciales rentables.',
    crossReferences: ['GDB-15', 'GDB-38', 'GDB-41', 'GDB-42'],
    dependentBibles: ['Business Bible', 'Technical Bible', 'Live Ops Plan v1.2.5'],
  },
  {
    id: 'ch_15',
    number: 15,
    code: 'GDB-15',
    partId: 'part_3_survival_economy',
    title: 'Comercio',
    ownerDiscipline: 'Economy & Social Systems Design',
    designIntent:
      'Convertir el intercambio entre jugadores y con mercaderes de facción en un pilar social que fomente la confianza, las alianzas y la especialización de roles.',
    coreRules: [
      'Comercio con Mercaderes de Facción: Cada NPC comerciante posee inventario rotativo propio, afinidad de facción y precios escalados por la reputación del jugador (`[-100, +100]`).',
      'Trueque Directo P2P en Refugios: Ventana de intercambio seguro entre jugadores cercanos con doble confirmación obligatoria y bloqueo de 3 segundos cada vez que cualquiera modifica su oferta.',
      'Mercado Global Regional: Tablón de órdenes de compra/venta en asentamientos seguros, sujeto a bandas de precio reguladas en consumibles médicos para evitar acaparamiento especulativo.',
      'Comercio cooperativo sin fuego amigo: Los puestos comerciales cuentan con radio de tregua para garantizar intercambios pacíficos.',
    ],
    systemInteractions: [
      'UIManager gestiona los paneles `dialogue` y `trade` invocando operaciones atómicas de FactionEconomyManager.',
      'QuestManager escucha transacciones para completar misiones de suministro y contratos semanales del Pase del Estrecho.',
    ],
    playerExperienceTarget:
      'Negociar cara a cara en el muelle del Pueblo Pesquero con otro jugador o lograr un descuento valioso tras ganarte la confianza de Kael y la Hermandad.',
    technicalConstraints: [
      'En dispositivos móviles, la interfaz de comercio usa listados de doble columna colapsables con botones de confirmación grandes (>= 44px) para impedir compras accidentales al hacer scroll.',
    ],
    practicalExample:
      'Con reputación +45 ante la Hermandad, un jugador compra cartuchos 12G un 18% más baratos en Pueblo Pesquero y los intercambia en mano con un constructor a cambio de combustible para su 4x4.',
    crossReferences: ['GDB-14', 'GDB-23', 'GDB-25', 'GDB-30'],
    dependentBibles: ['Technical Bible', 'UI/UX Specs', 'QA Bible'],
  },
  {
    id: 'ch_16',
    number: 16,
    code: 'GDB-16',
    partId: 'part_3_survival_economy',
    title: 'Crafteo',
    ownerDiscipline: 'Systems Design',
    designIntent:
      'Dar utilidad inmediata a cada pieza de chatarra, tela, madera o carne recolectada, cerrando el vínculo entre exploración, combate y supervivencia.',
    coreRules: [
      'Recetas de Campo vs Recetas de Estación: Las recetas básicas (vendas improvisadas, barricadas simples) pueden ejecutarse desde la mochila; la cocina higiénica, munición reciclada y antivirales avanzados requieren estar junto a una Fogata o Banco de Trabajo.',
      'Claridad instantánea de ingredientes: El panel muestra en verde/rojo qué falta y de dónde proviene sin obligar a memorizar tablas externas.',
      'Reciclaje estratégico: El equipo sobrante puede desmantelarse en chatarra y tela comunes para aliviar peso durante incursiones largas.',
      'Cero temporizadores de pago: Fabricar objetos en campaña lleva tiempos de animación cortos o instantáneos; nunca se cobrará dinero real por "acelerar" crafteos.',
    ],
    systemInteractions: [
      'BuildingManager verifica proximidad a estructuras `campfire` para habilitar recetas térmicas en UI.',
      'FactionEconomyManager valida y consume materiales de InventoryManager emitiendo `crafting:completed` hacia AudioManager y QuestManager.',
    ],
    playerExperienceTarget:
      'La satisfacción artesanal de transformar tres trozos de chatarra y dos de madera recogidos bajo lluvia en el antiviral o la munición que salva tu regreso al refugio.',
    technicalConstraints: [
      'Las recetas se leen desde la tabla inmutable `recipes` de DataManager, permitiendo añadir docenas de nuevas recetas en parches Live Ops sin tocar lógica del cliente.',
    ],
    practicalExample:
      'Tras cazar un ciervo con el rifle cerca de la costa, el jugador despliega una Fogata de Campaña, cocina Carne Asada (restaura +45 hambre y +12 salud) y fabrica 4 vendas antes de continuar al Puente.',
    crossReferences: ['GDB-11', 'GDB-13', 'GDB-17', 'GDB-22'],
    dependentBibles: ['Technical Bible', 'Balance Sheets', 'Narrative Bible'],
  },
  {
    id: 'ch_17',
    number: 17,
    code: 'GDB-17',
    partId: 'part_3_survival_economy',
    title: 'Construcción',
    ownerDiscipline: 'Systems & World Design',
    designIntent:
      'Permitir al jugador transformar territorio hostil en puestos avanzados tácticos o refugios cooperativos persistentes mediante estructuras con función mecánica clara.',
    coreRules: [
      'Catálogo táctico modular: Fogata de Campaña (curación/cocina/luz), Barricada de Chatarra (cobertura física), Muro Reforzado (bloqueo completo), Baliza Luminosa (despeja oscuridad y niebla cercana) y Torreta Centinela (defensa automática contra infectados/hostiles).',
      'Reglas de colocación limpia: Vista previa en tiempo real con validación de terreno (prohibido construir en aguas profundas, carreteras troncales críticas o dentro de puntos de aparición NPC).',
      'Integridad física y mantenimiento: Todas las estructuras tienen salud destructible por Colosos, explosivos o ataques del Cartel, requiriendo reparación con chatarra común.',
      'Decoración de vivienda cosmética: Los refugios personales aceptan mobiliario y música de la Tienda Oficial sin añadir blindaje adicional frente a asaltos.',
    ],
    systemInteractions: [
      'BuildingManager registra estructuras en SaveManager y bloquea navegación de jugadores/IA mediante `blocksMovement` y radio de colisión.',
      'Las torretas consultan AIManager para adquirir blancos hostiles cercanos y emiten audio/proyectiles mediante CombatManager y AudioManager.',
    ],
    playerExperienceTarget:
      'Ver cómo una aldea en ruinas pasa a ser un bastión iluminado por balizas y fogatas defendido por tu escuadrón durante una noche de tormenta.',
    technicalConstraints: [
      'Cada sector impone un presupuesto de entidades construidas por radio (lod-grouped meshes) para mantener el rendimiento estable en tablets y teléfonos cuando varios jugadores construyen cerca.',
    ],
    practicalExample:
      'Al prepararse para un asalto nocturno cerca del Búnker Norte, un equipo coloca dos muros de chatarra en el cuello de botella, una baliza central para anular la penumbra y una torreta automática cubriendo el flanco derecho.',
    crossReferences: ['GDB-05', 'GDB-16', 'GDB-24', 'GDB-30'],
    dependentBibles: ['Technical Bible', 'Art Bible', 'QA Bible'],
  },
  {
    id: 'ch_18',
    number: 18,
    code: 'GDB-18',
    partId: 'part_4_vehicles_environment',
    title: 'Vehículos terrestres',
    ownerDiscipline: 'Vehicle & Gameplay Design',
    designIntent:
      'Proporcionar vehículos escasos, valiosos y físicos que multipliquen la capacidad logística sin trivializar el peligro del mundo ni convertir el mapa en un circuito de carreras.',
    coreRules: [
      'Arquetipos de lanzamiento: Todoterreno 4x4 (velocidad punta equilibrada, mejor agarre fuera de pista) y Camioneta de Suministros (mayor resistencia de chasis y maletero ampliado en multijugador).',
      'Logística de combustible y ruido: Conducir consume combustible continuo proporcional a la aceleración, emite ruido que atrae hordas y requiere bidones (`res_fuel`) para repostar.',
      'Iluminación táctica: Los faros delanteros perforan la oscuridad y la niebla nocturna, pero delatan la posición del vehículo a larga distancia frente a saqueadores y jugadores PvP.',
      'Paridad absoluta en Vehículos Especiales (v1.2.5): Los vehículos estéticos premium tienen diseño, pintura y sonido personalizados, pero exactamente la misma velocidad máxima, aceleración, capacidad de tanque y resistencia que los obtenibles jugando.',
    ],
    systemInteractions: [
      'VehicleManager controla física direccional, colisiones con obstáculos/agua y daño por atropello calculado por velocidad.',
      'GameManager delega el input de conducción cuando `player.activeVehicleId !== null` y actualiza la cámara para ampliar horizonte.',
    ],
    playerExperienceTarget:
      'El respeto por mantener un vehículo operativo: aparcarlo con faros apagados, vigilar la reserva de gasolina y sentir el rugido del motor cuando logras romper un cerco nocturno.',
    technicalConstraints: [
      'La física vehicular se simplifica a un modelo de bicicleta/cuatro puntos determinista en servidor para evitar desincronizaciones (rubber-banding) entre PC y móviles con latencia variable.',
    ],
    practicalExample:
      'Un jugador cruza el Desguace Este con 18% de combustible, evita usar el turbo para ahorrar gasolina, apaga los faros al acercarse al Puente y reposta rápidamente con un bidón mientras su compañero cubre la entrada.',
    crossReferences: ['GDB-10', 'GDB-19', 'GDB-21', 'GDB-41'],
    dependentBibles: ['Technical Bible', 'Audio Specs', 'Live Ops Plan v1.2.5'],
  },
  {
    id: 'ch_19',
    number: 19,
    code: 'GDB-19',
    partId: 'part_4_vehicles_environment',
    title: 'Embarcaciones',
    ownerDiscipline: 'Vehicle & Maritime Design',
    designIntent:
      'Hacer del agua del Estrecho una autopista estratégica viva y peligrosa, diferenciando PROJECT ESTRECHO de otros juegos de supervivencia puramente terrestres.',
    coreRules: [
      'Tipología marítima: Lancha Neumática Zodiac (ágil, silenciosa, poca capacidad), Pesquero Costero (estable en marejada, plataforma cooperativa de pesca y carga) y Patrullera Ligera (alta autonomía entre costas).',
      'Navegación condicionada por el clima: El estado `CLEAR` permite travesías rápidas; el `Temporal de Levante` genera oleaje lateral, deriva y menor visibilidad, convirtiendo la navegación en un desafío técnico real.',
      'Atraque en muelles y playas someras: Embarcar/desembarcar es seguro en playas arenosas y muelles (Pueblo Pesquero, Cabo Negro), pero imposible contra acantilados rocosos.',
      'Apariencias de barcos sin Pay-to-Win: Toda librea adquirida en la tienda oficial o Pase del Estrecho modifica exclusivamente casco, pintura y banderines con física marítima idéntica.',
    ],
    systemInteractions: [
      'WorldManager define la línea de costa navegable y futuros sectores insulares (Expansión III: Islas del Estrecho).',
      'WeatherManager transmite intensidad de viento y tormenta para modular la estabilidad y velocidad de deriva de las embarcaciones.',
    ],
    playerExperienceTarget:
      'La libertad de bordear el mapa entero bajo las estrellas con el motor al ralentí para eludir un bloqueo terrestre del Cartel en el Puente del Estrecho.',
    technicalConstraints: [
      'Simulación de flotabilidad mediante muestreo ligero de altura de ola (Gerstner analítico de 3 octavas) sin costosas simulaciones de fluidos completos en GPU móvil.',
    ],
    practicalExample:
      'Durante una emboscada en el Puente, dos supervivientes corren playa abajo hasta su pesquero amarrado, zarpan en medio de la niebla hacia Cabo Negro y transportan sus cajas de medicinas sin librar una batalla perdida.',
    crossReferences: ['GDB-07', 'GDB-18', 'GDB-20', 'GDB-40'],
    dependentBibles: ['Technical Bible', 'Art Bible', 'Audio Specs'],
  },
  {
    id: 'ch_20',
    number: 20,
    code: 'GDB-20',
    partId: 'part_4_vehicles_environment',
    title: 'Clima dinámico',
    ownerDiscipline: 'Environment & Systems Design',
    designIntent:
      'Transformar el clima de mero adorno visual en un árbitro sistémico que cambia el sonido, el alcance de visión, las rutas seguras y la economía regional.',
    coreRules: [
      'Cinco estados atmosféricos fundamentales: `CLEAR` (despejado), `OVERCAST` (nublado), `FOG` (niebla densa del Estrecho), `RAIN` (lluvia continua) y `STORM` (tormenta eléctrica / Temporal de Levante).',
      'Impacto táctico de la Niebla (`FOG`): Reduce drásticamente la detección visual tanto de jugadores como de patrullas/francotiradores IA, favoreciendo infiltración y combate cercano.',
      'Impacto acústico de la Lluvia/Tormenta (`RAIN`/`STORM`): El estruendo del agua y el viento enmascara el sonido de pisadas y disparos ligeros, aunque exige abrigo o fogata más frecuente.',
      'Autoridad compartida y Eventos Mundiales: En sesiones multijugador, el clima es dictado por el servidor/Host (`IReplicable`) y puede ser sobrescrito temporalmente por Eventos Mundiales (`LiveOpsManager`).',
    ],
    systemInteractions: [
      'WeatherManager interpola suavemente intensidad (`0.0–1.0`) y emite `weather:changed`.',
      'AIManager ajusta radios de percepción visual/auditiva según estado climático; GameWorldCanvas renderiza niebla, gotas de lluvia y relámpagos proporcionales a la intensidad.',
    ],
    playerExperienceTarget:
      'Adaptar planes sobre la marcha porque la bruma vespertina se cerró de golpe sobre el puerto, sintiendo el mundo vivo y ajeno a la comodidad del jugador.',
    technicalConstraints: [
      'En dispositivos móviles se desactivan partículas de lluvia en pantalla lejana y reflejos SSR costosos, conservando exactamente la misma densidad de niebla funcional para mantener equidad PvP/PvE en cross-play.',
    ],
    practicalExample:
      'Un francotirador planeaba limpiar el Desguace Este a larga distancia, pero la entrada repentina de `FOG` le obliga a cambiar a su escopeta y confiar en el oído para localizar a los Caminantes entre los contenedores.',
    crossReferences: ['GDB-21', 'GDB-24', 'GDB-29', 'GDB-33'],
    dependentBibles: ['Technical Bible', 'Art Bible', 'Audio Specs'],
  },
  {
    id: 'ch_21',
    number: 21,
    code: 'GDB-21',
    partId: 'part_4_vehicles_environment',
    title: 'Ciclo día/noche',
    ownerDiscipline: 'Environment & Systems Design',
    designIntent:
      'Establecer dos ritmos de juego claramente diferenciados: la logística, comercio y exploración expansiva durante el día frente a la tensión atmosférica, sigilo y supervivencia defensiva nocturna.',
    coreRules: [
      'Cuatro fases solares sobre reloj continuo de 24 horas: `DAWN` (05:30–07:30), `DAY` (07:30–18:30), `DUSK` (18:30–20:30) y `NIGHT` (20:30–05:30).',
      'Escalada nocturna justa: Durante la noche se multiplican las patrullas de Corredores y el riesgo de exposición en niebla, pero las cajas de alto valor y las misiones nocturnas ofrecen mejores recompensas en CR y XP.',
      'Economía de la luz: Linternas personales, fogatas, balizas construidas y faros de vehículos crean conos de luz auténticos; iluminar te permite apuntar con precisión, pero revela tu posición.',
      'Duración calibrada para sesiones reales: Un día completo dura aproximadamente 36 minutos reales (24 min de luz, 12 min de noche/crepúsculo) para que en sesiones cortas se perciba la transición sin frustrar por oscuridad eterna.',
    ],
    systemInteractions: [
      'DayNightManager implementa `ISaveable` e `IReplicable`, emitiendo `time:phase_changed` al cruzar cada umbral horario.',
      'BuildingManager (Balizas y Fogatas) y PlayerManager (Linterna `F`) dibujan máscaras de luz sobre la capa de oscuridad nocturna.',
    ],
    playerExperienceTarget:
      'Mirar el reloj al caer el crepúsculo y decidir con adrenalina si apuras un último edificio en las Ruinas o regresas a toda velocidad hacia la luz de Cabo Negro.',
    technicalConstraints: [
      'La curva de gamma y contraste mínimo nocturno está calibrada bajo normas de accesibilidad (GDB-35) para evitar "pantallas negras injugables" en pantallas móviles bajo luz solar ambiental.',
    ],
    practicalExample:
      'A las 19:45 (`DUSK`), el cielo vira a cobalto oscuro; el jugador activa la linterna solo durante 3 segundos para orientarse hacia la carretera del Pueblo Pesquero y la apaga en cuanto escucha pasos de saqueadores.',
    crossReferences: ['GDB-20', 'GDB-24', 'GDB-34', 'GDB-35'],
    dependentBibles: ['Art Bible', 'Technical Bible', 'QA Bible'],
  },
];
