import { BibleChapter } from './types';

export const CHAPTERS_PART_3: readonly BibleChapter[] = [
  {
    id: 'ch_22',
    number: 22,
    code: 'GDB-22',
    partId: 'part_5_ecosystem_factions',
    title: 'Fauna',
    ownerDiscipline: 'AI & World Ecosystem Design',
    designIntent:
      'Poblar los bosques y litorales del Estrecho con vida animal creíble que proporcione alimento, señales de alerta ambiental y peligro natural independiente de los infectados.',
    coreRules: [
      'Fauna pasiva / huidiza (`Deer` - Ciervo del Estrecho): Detecta movimiento y disparos a gran distancia, huye en manada y proporciona Carne Cruda (`food_meat`) y cuero/tela tras ser cazado.',
      'Fauna depredadora territorial (`Wolf` - Lobo Gris): Caza en parejas o pequeños grupos en bosques interiores, acecha al jugador aislado y también puede distraerse o enfrentarse con infectados aislados.',
      'Avifauna y fauna costera ambiental: Gaviotas sobre barcos y contenedores a la deriva que actúan como pistas visuales diegéticas de botín o tormenta próxima.',
      'Equilibrio anti-granja: La caza aporta nutrición vital de emergencia, pero con tasas de reaparición reguladas por sector para impedir granjas estáticas infinitas.',
    ],
    systemInteractions: [
      'AIManager simula estados de huida, patrulla y ataque de fauna dentro del presupuesto compartido de entidades.',
      'Los disparos contra fauna alertan a amenazas humanas e infectadas cercanas (`noiseRadius`), convirtiendo la caza con rifle en un cálculo de riesgo.',
    ],
    playerExperienceTarget:
      'Sentir que el bosque tiene vida propia: escuchar el aullido de lobos en la penumbra o ver huir a tres ciervos te avisa de que algo —animal, infectado o jugador— se acerca por el flanco.',
    technicalConstraints: [
      'Las entidades de fauna fuera del radio de interés cercano pasan a simulación estadística simplificada para ahorrar ciclos de CPU en tablets y teléfonos.',
    ],
    practicalExample:
      'Con hambre al 18%, un jugador rastrea un ciervo al este del Faro y decide abatirlo con cuchillo o pistola silenciosa para evitar atraer a una patrulla del Cartel cercana.',
    crossReferences: ['GDB-11', 'GDB-16', 'GDB-24'],
    dependentBibles: ['Art Bible', 'Audio Specs', 'Technical Bible'],
  },
  {
    id: 'ch_23',
    number: 23,
    code: 'GDB-23',
    partId: 'part_5_ecosystem_factions',
    title: 'NPC',
    ownerDiscipline: 'Narrative & World Design',
    designIntent:
      'Crear personajes no jugables memorables, útiles y anclados en el mundo físico que representen la vida civil y militar de las distintas facciones.',
    coreRules: [
      'Arquetipos de NPC amigables/neutrales: Líderes de refugio (Elena en Pueblo Pesquero), Mercaderes itinerantes o estacionarios (Kael), Comandantes tácticos (Comandante Varga en Búnker Norte).',
      'Interacción contextual limpia: Acercarse ofrece diálogo ramificado con información práctica del mundo, contexto narrativo y acceso directo al panel de comercio cuando corresponda.',
      'Protección contra griefing en zonas seguras: Los NPCs clave de facción residen en perímetros protegidos donde no pueden ser asesinados ni bloqueados de forma permanente por troles.',
      'Evolución por estado del mundo: Sus líneas de diálogo y existencias comerciales reflejan progreso de campaña, reputación del jugador y Eventos Mundiales activos.',
    ],
    systemInteractions: [
      'WorldManager ubica y persiste referencias de NPCs; UIManager abre `dialogue` y `trade` al interactuar (`INTERACT`).',
      'FactionEconomyManager vincula el inventario comercial y precios del NPC a su facción de origen.',
    ],
    playerExperienceTarget:
      'Tratar a Elena, Kael o Varga como referentes humanos reales del territorio en los que apoyarte cuando vuelves herido de una incursión.',
    technicalConstraints: [
      'Los diálogos se diseñan con brevedad editorial clara (máximo 3 líneas por intervención) para una lectura cómoda tanto en monitores 4K como en pantallas de móvil.',
    ],
    practicalExample:
      'Tras despejar el Puente del Estrecho, el jugador vuelve al Búnker Norte y el Comandante Varga actualiza su diálogo reconociendo la ruta abierta y habilitando el contrato hacia el arsenal pesado.',
    crossReferences: ['GDB-15', 'GDB-25', 'GDB-26', 'GDB-27'],
    dependentBibles: ['Narrative Bible', 'Art Bible', 'UI/UX Specs'],
  },
  {
    id: 'ch_24',
    number: 24,
    code: 'GDB-24',
    partId: 'part_5_ecosystem_factions',
    title: 'IA',
    ownerDiscipline: 'AI & Combat Systems Design',
    designIntent:
      'Implementar comportamientos diferenciados, legibles y tácticamente explotables para infectados, fauna y facciones armadas bajo la supervisión de un Director de IA.',
    coreRules: [
      'Taxonomía de Infectados: Caminante (lento, peligroso en masa), Corredor (rápido, agresivo en distancias cortas y noche) y Coloso (tanque blindado pesado que destruye barricadas y exige munición de alto calibre o fuego coordinado).',
      'IA Humana Armada: Patrullas de la Guardia del Estrecho (aliadas salvo hostilidad) y Saqueadores del Cartel (disparan con fusil/pistola, guardan distancia de combate y responden a facciones rivales).',
      'Percepción dual realista: Conos de visión acortados por niebla/noche y audición por `noiseRadius` emitido al disparar armas, conducir vehículos o talar.',
      'AI Director adaptativo: Ajusta densidad de población y oleadas dinámicas según hora del día, ruido acumulado y número de jugadores en el sector sin generar apariciones injustas justo detrás de la espalda del jugador.',
    ],
    systemInteractions: [
      'AIManager consulta obstáculos y estructuras de BuildingManager, reacciona a `combat:weapon_fired` y notifica bajas (`combat:entity_killed`) a PlayerManager, QuestManager y LiveOpsManager.',
      'Combate triangular emergente: Patrullas del Cartel, Guardia e Infectados pueden enfrentarse entre sí si coinciden en carretera.',
    ],
    playerExperienceTarget:
      'Poder leer la intención de cada enemigo por su silueta y sonido, premiando el uso inteligente de señuelos sonoros, barricadas y posicionamiento.',
    technicalConstraints: [
      'Presupuesto estricto del bucle IA (< 2.5 ms por tick en móviles) mediante actualización escalonada (time-sliced ticks) para agentes lejanos.',
    ],
    practicalExample:
      'Un jugador en inferioridad numérica dispara un tiro de pistola al aire junto a un campamento del Cartel durante la noche y se retira en silencio; los Corredores acuden al ruido y desgastan a los saqueadores antes de que el jugador intervenga.',
    crossReferences: ['GDB-17', 'GDB-20', 'GDB-22', 'GDB-25'],
    dependentBibles: ['Technical Bible', 'QA Bible', 'Audio Specs'],
  },
  {
    id: 'ch_25',
    number: 25,
    code: 'GDB-25',
    partId: 'part_5_ecosystem_factions',
    title: 'Facciones',
    ownerDiscipline: 'World & Systems Design',
    designIntent:
      'Estructurar el conflicto político-económico del Estrecho mediante tres facciones con ideologías claras cuyas relaciones cambian dinámicamente según los actos del jugador.',
    coreRules: [
      'Hermandad del Faro (Reconstrucción Civil y Medicina): Prioriza el refugio del Pueblo Pesquero, rutas sanitarias, conservación de energía y comercio justo.',
      'Guardia del Estrecho (Orden Militar y Contención): Controla el Búnker Norte, realiza patrullas armadas, organiza Operación Gibraltar y exige disciplina.',
      'Cartel de la Bruma (Contrabando y Control Viario): Domina el Puente del Estrecho, cobra peajes violentos y trafica con armamento y suministros robados.',
      'Escala de Reputación continua `[-100, +100]`: Ayudar a una facción mejora descuentos comerciales y apoyo de patrullas; atacar a sus miembros hunde el trato comercial y convierte sus patrullas en hostiles.',
    ],
    systemInteractions: [
      'FactionEconomyManager persiste reputación (`ISaveable`) y emite `faction:reputation_changed`.',
      'AIManager y QuestManager consultan reputación para definir si una patrulla de la Guardia te defiende o te abre fuego, y qué ramas de misión permanecen accesibles.',
    ],
    playerExperienceTarget:
      'Sentir que tus decisiones diplomáticas y tus disparos tienen peso político real: ganar acceso al arsenal del Búnker Norte se siente ganado, no regalado.',
    technicalConstraints: [
      'La reputación se vincula al perfil persistente de sesión/servidor con reglas anti-explotación que evitan subir reputación infinita repitiendo el mismo trueque trivial.',
    ],
    practicalExample:
      'Al eliminar a 4 saqueadores del Cartel en el Puente durante la misión principal, la reputación con la Guardia sube +25 (desbloqueando precios militares), mientras la del Cartel cae a -55 haciendo peligrosas sus zonas.',
    crossReferences: ['GDB-15', 'GDB-23', 'GDB-26', 'GDB-31'],
    dependentBibles: ['Narrative Bible', 'Technical Bible', 'Business Bible'],
  },
  {
    id: 'ch_26',
    number: 26,
    code: 'GDB-26',
    partId: 'part_6_narrative_multiplayer',
    title: 'Misiones principales',
    ownerDiscipline: 'Narrative & Quest Design',
    designIntent:
      'Ofrecer una columna vertebral narrativa apasionante sobre el origen del colapso en el Estrecho sin jamás coartar la libertad sandbox del jugador.',
    coreRules: [
      'Estructura episódica escalable: Campaña base de 4 grandes capítulos ("Primeros Auxilios en el Estrecho", "Limpieza en la Niebla", "La Ruta del Puente", "Bastión del Faro"), ampliada gratuitamente y mediante las 4 expansiones.',
      'Seguimiento automático sistémico: Los objetivos se completan de forma orgánica jugando (explorar POIs, abastecerse, eliminar amenazas o construir balizas) sin scripts rígidos frágiles.',
      'Integración de Lore desbloqueable: Cada capítulo descifra registros narrativos (`story_lore`) que revelan las decisiones militares, médicas y civiles previas a la cuarentena.',
      'Cero bloqueo coercitivo: El jugador puede ignorar la misión principal durante días para comerciar o construir y retomarla exactamente donde la dejó.',
    ],
    systemInteractions: [
      'QuestManager escucha eventos globales del EventBus (`world:poi_discovered`, `combat:entity_killed`, `building:placed`) para actualizar objetivos desacoplados.',
      'Al completarse, acredita XP en PlayerManager, CR en economía y reputación en FactionEconomyManager.',
    ],
    playerExperienceTarget:
      'Descubrir la verdad detrás del bloqueo del Estrecho al ritmo propio, sintiendo que cada capítulo culmina en un hito físico memorable sobre el mapa.',
    technicalConstraints: [
      'En modo cooperativo, el progreso compartido de misión respeta la instancia del líder de escuadrón mientras replica recompensas equivalentes a los acompañantes.',
    ],
    practicalExample:
      'El jugador sigue la señal hacia Cabo Negro (Capítulo 4), coloca una Baliza Luminosa real con el sistema de construcción para reactivar el faro y observa cómo la zona queda iluminada permanentemente de noche.',
    crossReferences: ['GDB-09', 'GDB-23', 'GDB-27', 'GDB-40'],
    dependentBibles: ['Narrative Bible', 'Technical Bible', 'QA Bible'],
  },
  {
    id: 'ch_27',
    number: 27,
    code: 'GDB-27',
    partId: 'part_6_narrative_multiplayer',
    title: 'Misiones secundarias',
    ownerDiscipline: 'Quest & Narrative Design',
    designIntent:
      'Enriquecer el tejido humano y cotidiano del Estrecho mediante contratos opcionales y pequeñas historias que conectan regiones, facciones y sistemas de supervivencia.',
    coreRules: [
      'Tres categorías de misiones secundarias: Historias de Personaje (arcos íntimos de habitantes), Contratos de Facción (logística, escolta, recuperación de suministros) y Encargos Técnicos (reparación de generadores o balizas).',
      'Resoluciones múltiples: Siempre que tenga sentido narrativo, ofrecer solución de combate, solución comercial/material o solución diplomática.',
      'Recompensas tangibles útiles: Planos raros de crafteo, alijos médicos, reputación de facción, Créditos CR y experiencia del Pase del Estrecho.',
      'Rechazo y rotación natural: Los contratos de facción rotan sin castigar al jugador por dejar pasar uno.',
    ],
    systemInteractions: [
      'Se integran en el mismo `QuestManager` bajo bandera de rama secundaria/contrato y alimentan igualmente `story_lore` o economía regional.',
    ],
    playerExperienceTarget:
      'Sentir que ayudar al Pueblo Pesquero con un envío de medicinas desde las Ruinas tiene sentido humano y repercute en cómo te tratan sus habitantes.',
    technicalConstraints: [
      'Plantillas parametrizadas de contratos en `DataManager` para generar variedad sostenible sin inflar el tamaño de descarga en móviles.',
    ],
    practicalExample:
      'Un médico de la Hermandad pide 3 Antivirales; el jugador puede buscarlos en la farmacia de las Ruinas del Centro o comprarlos con su propio beneficio comercial en el mercado para acelerar la entrega.',
    crossReferences: ['GDB-23', 'GDB-25', 'GDB-26', 'GDB-37'],
    dependentBibles: ['Narrative Bible', 'Balance Sheets'],
  },
  {
    id: 'ch_28',
    number: 28,
    code: 'GDB-28',
    partId: 'part_6_narrative_multiplayer',
    title: 'Eventos dinámicos',
    ownerDiscipline: 'World & AI Director Design',
    designIntent:
      'Romper la previsibilidad de los trayectos repetidos generando situaciones emergentes localizadas en tiempo real mientras los jugadores atraviesan carreteras y costas.',
    coreRules: [
      'Ejemplos canónicos: Convoy de la Hermandad atascado bajo ataque de lobos; caja de suministros lanzada/varada en la playa; patrulla del Cartel montando control temporal en carretera; bengala de auxilio nocturna.',
      'Espontaneidad justa: Aparecen a distancia media de visión/radio (180–350 m) para que el jugador elija acercarse o rodearlos, jamás encima del jugador.',
      'Ventana temporal real: Si nadie interviene tras unos minutos, el evento se resuelve orgánicamente (los saqueadores se marchan con el botín o la marea retira la caja).',
      'Sin penalización por ignorarlos: Son oportunidades adicionales de riesgo/recompensa, nunca obligaciones.',
    ],
    systemInteractions: [
      'AIManager y WorldManager coordinan el spawn temporal de entidades/cajas; AudioManager dispara pistas sonoras direccionales (sirenas lejanas, bengalas, disparos).',
    ],
    playerExperienceTarget:
      'La sensación inolvidable de ir camino al Desguace a por chatarra y toparse con una columna de humo y un tiroteo real que cambia tu plan para los siguientes diez minutos.',
    technicalConstraints: [
      'Máximo 2 eventos dinámicos activos simultáneamente por cuadrante de jugador para mantener memoria y tráfico de red bajo control en móviles.',
    ],
    practicalExample:
      'Al recorrer la carretera sur al anochecer, el jugador divisa una bengala roja cerca del Puente: al acudir descubre a dos guardias repeliendo Corredores, los ayuda y recibe munición 9mm y +10 de reputación.',
    crossReferences: ['GDB-09', 'GDB-24', 'GDB-29', 'GDB-30'],
    dependentBibles: ['Technical Bible', 'AI Specs', 'QA Bible'],
  },
  {
    id: 'ch_29',
    number: 29,
    code: 'GDB-29',
    partId: 'part_6_narrative_multiplayer',
    title: 'Eventos mundiales',
    ownerDiscipline: 'Live Operations & Creative Direction',
    designIntent:
      'Mantener el mundo entero conectado a un calendario vivo durante los 12 meses del año mediante macro-eventos estacionales que transforman clima, economía, estética y cooperación comunitaria.',
    coreRules: [
      'Los 8 Eventos Mundiales Oficiales (Plan Maestro v1.2.5): Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween (Noche de Esporas), Navidad en el Estrecho, Año Nuevo y Aniversario del Juego.',
      'Impacto físico temporal en el mundo: Cada evento altera el estado atmosférico (`WeatherManager`), iluminación festiva/sombría, aparición de cofres/hordas temáticas y descuentos o contratos de facción.',
      'Acceso universal 100% gratuito: Ningún Evento Mundial está bloqueado tras pagos ni requiere comprar el Pase Premium para participar o ganar su recompensa principal.',
      'Recompensas conmemorativas equilibradas: Ropa estacional, libreas de barco, casetes musicales, decoración de refugio y armas conmemorativas con potencia exacta al arsenal estándar.',
    ],
    systemInteractions: [
      'LiveOpsManager activa el evento mundial vigente, sincroniza automáticamente `WeatherManager`, publica notificaciones en `UIManager` y registra metas comunitarias.',
    ],
    playerExperienceTarget:
      'Sentir que el Estrecho tiene calendario, memoria y fiestas propias compartidas por toda la comunidad, desde tormentas épicas de invierno hasta farolillos en verano.',
    technicalConstraints: [
      'Los recursos visuales de eventos temporales (pancartas, luces, casetes) se descargan bajo demanda vía Unity Addressables para no saturar el almacenamiento de teléfonos móviles fuera de temporada.',
    ],
    practicalExample:
      'Durante `Temporal de Levante`, el sistema fuerza clima `STORM` de alta intensidad en la costa, la marea arroja contenedores comunes extra en las playas y los jugadores completan desafíos para desbloquear gratis el chubasquero amarillo costero.',
    crossReferences: ['GDB-20', 'GDB-38', 'GDB-39', 'GDB-40'],
    dependentBibles: ['Live Ops Plan v1.2.5', 'Art Bible', 'Business Bible'],
  },
  {
    id: 'ch_30',
    number: 30,
    code: 'GDB-30',
    partId: 'part_6_narrative_multiplayer',
    title: 'Cooperativo',
    ownerDiscipline: 'Multiplayer & Social Systems Design',
    designIntent:
      'Hacer que colaborar en escuadrón o ayudar a desconocidos sea orgánicamente más divertido, seguro y rentable que la hostilidad gratuita.',
    coreRules: [
      'Escuadrones flexibles (2–4 jugadores) entre PC, Tablets y Teléfonos móviles con marcadores tácticos discretos, estado vital compartido de grupo y chat de proximidad/radio.',
      'Sinergia natural de roles: Mientras un operador conduce o dispara desde la torreta/cubierta, otro repara, cura con botiquín a aliados caídos o construye barricadas rápidas.',
      'Botín individual instanciado en cajas + botín físico compartido en vehículos/refugios: Elimina peleas tóxicas por quién abrió antes un cofre.',
      'Recompensas de Fidelización por cooperación: Reanimar compañeros, escoltar caravanas y compartir comida en fogatas otorga puntos de Mentor, gestos y Faros gratuitos.',
    ],
    systemInteractions: [
      'NetworkAuthorityMode (`HOST`/`CLIENT` o Servidor Dedicado) sincroniza estado de escuadrón, construcción cooperativa y vehículos compartidos.',
      'LiveOpsManager premia acciones solidarias dentro de los pilares de Fidelización.',
    ],
    playerExperienceTarget:
      'La camaradería genuina de sobrevivir juntos a una emboscada nocturna: "Tú mantén el faro encendido y la torreta cargada, yo corro a reanimar al compañero".',
    technicalConstraints: [
      'Asistencia de apuntado calibrada y límites de ancho de banda por entidad para garantizar fluidez cooperativa incluso en conexiones móviles 4G/5G con 80–120 ms de latencia.',
    ],
    practicalExample:
      'En Pueblo Pesquero, un escuadrón de tres jugadores coordina una incursión al Búnker Norte: uno aporta el 4x4, otro aporta 2 torretas y munición de escopeta, y el tercero lleva medicinas para reanimar en combate.',
    crossReferences: ['GDB-15', 'GDB-17', 'GDB-31', 'GDB-32'],
    dependentBibles: ['Technical Bible', 'QA Bible', 'Live Ops Plan v1.2.5'],
  },
  {
    id: 'ch_31',
    number: 31,
    code: 'GDB-31',
    partId: 'part_6_narrative_multiplayer',
    title: 'PvP',
    ownerDiscipline: 'Combat & Multiplayer Design',
    designIntent:
      'Incorporar la tensión del conflicto humano en zonas disputadas sin permitir el acoso abusivo (griefing) contra jugadores novatos, solitarios en zona segura o usuarios de dispositivos táctiles.',
    coreRules: [
      'Zonificación clara de riesgo: Asentamientos principales (Cabo Negro, Pueblo Pesquero) son Santuarios con PvP desactivado; carreteras interiores tienen PvP de facción/opcional; zonas de alto botín (Puente del Estrecho, convoys del Cartel) son Zonas Disputadas.',
      'Time-to-Kill (TTK) táctico y legible: Suficientemente letal para respetar coberturas, pero nunca tan instantáneo como para impedir reaccionar, lanzar humo o cubrirse.',
      'Sistema de Reputación y Consecuencias: Matar injustificadamente a jugadores pacíficos o aliados de tu propia facción penaliza reputación y marca temporalmente al agresor en alertas regionales de la Guardia.',
      'Prohibición absoluta de Pay-to-Win en PvP: Cero ventajas comprables de daño, armadura, visibilidad o munición especial.',
    ],
    systemInteractions: [
      'CombatManager valida autoritativamente línea de tiro, daño y reglas de zona antes de aplicar baja.',
      'FactionEconomyManager penaliza al infractor si ataca miembros de facciones con las que mantiene tratado.',
    ],
    playerExperienceTarget:
      'Adrenalina auténtica al cruzar el Puente del Estrecho sabiendo que otro escuadrón podría vigilar el peaje, junto con tranquilidad absoluta al regresar al Pueblo Pesquero.',
    technicalConstraints: [
      'Validación autoritativa de impactos con compensación acotada de latencia (lag compensation <= 150 ms) y opción de emparejamiento preferente por dispositivo o libre en escuadrón mixto.',
    ],
    practicalExample:
      'Dos grupos rivales se cruzan en el Puente durante la niebla; el sonido de recarga alerta a ambos y se libra un intercambio de coberturas corto donde uno logra huir en camioneta dejando una caja señuelo.',
    crossReferences: ['GDB-25', 'GDB-30', 'GDB-32', 'GDB-42'],
    dependentBibles: ['Technical Bible', 'QA Bible', 'Balance Sheets'],
  },
  {
    id: 'ch_32',
    number: 32,
    code: 'GDB-32',
    partId: 'part_6_narrative_multiplayer',
    title: 'Chat de proximidad',
    ownerDiscipline: 'Audio & Social UX Design',
    designIntent:
      'Convertir la voz y comunicación espacial en una herramienta de rol, negociación tensa y coordinación espontánea en el mundo abierto.',
    coreRules: [
      'Atenuación acústica realista 3D: La voz de proximidad se escucha clara a 0–10 m, cae gradualmente hasta los 32 m y se atenúa tras muros gruesos o durante tormentas (`STORM`).',
      'Canal de Escuadrón / Radio separado: Los compañeros de grupo disponen de canal de radio privado cifrado con sutil filtro analógico opcional, independiente de la proximidad.',
      'Transmisión audible para terceros: Hablar en canal abierto de proximidad puede ser oído por jugadores enemigos cercanos (y generar alerta menor en IA humana próxima si se grita).',
      'Seguridad, silencio instantáneo y accesibilidad: Botón rápido de "Silenciar jugador", "Solo escuadrón", "Desactivar voz" y transcripción/rueda de frases rápidas tácticas para quienes juegan sin micrófono o en transporte público móvil.',
    ],
    systemInteractions: [
      'AudioManager aplica filtros espaciales HRTF/oclusión coherentes con WeatherManager y obstáculos de WorldManager.',
      'AccessibilitySettings permite activar subtítulos espaciales o rueda de comandos silenciosos.',
    ],
    playerExperienceTarget:
      'Escuchar a otro superviviente al otro lado de una pared en las Ruinas preguntando "¿Eres de la Hermandad o del Cartel?" antes de decidir si salir con el arma baja o abrir fuego.',
    technicalConstraints: [
      'Códec Opus de baja tasa de bits (< 24 kbps), Push-to-Talk o detección de voz calibrada y permiso explícito del sistema operativo en iOS/Android/PC respetando privacidad.',
    ],
    practicalExample:
      'Un jugador en tablet sin micrófono utiliza la rueda rápida ("Alto / Comerciamos") con señal de linterna y escucha por chat de proximidad al conductor del 4x4 indicándole que suba antes de que lleguen los lobos.',
    crossReferences: ['GDB-15', 'GDB-30', 'GDB-33', 'GDB-35'],
    dependentBibles: ['Audio Specs', 'Technical Bible', 'Studio Manual (Moderation)'],
  },
];
