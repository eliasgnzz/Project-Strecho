import { AudioBibleChapter, RegionSoundscapeProfile } from './types';

export const REGION_SOUNDSCAPE_PROFILES: readonly RegionSoundscapeProfile[] = [
  {
    id: 'reg_au_01',
    region: 'Nueva Ceuta',
    releasePhase: 'Lanzamiento Base',
    keyBedLayers: 'Murmullo humano de plaza, oleaje calmo contra espigón de cal, gaviotas de tejado y toldos ondeando en brisa tibia.',
    spotEmitters: 'Campanas de iglesia civil, herramientas de carpintería naval, radios en ventanas, agua corriendo en fuentes públicas.',
    acousticCharacter: 'Reverberación corta y viva entre fachadas blancas estrechas (`Slapback callejero 0.6s`).',
    recognitionSignature: 'Calidez vecinal + campana de mercado + gaviota cercana sobre piedra blanca.',
  },
  {
    id: 'reg_au_02',
    region: 'Puerto Bahía',
    releasePhase: 'Lanzamiento Base',
    keyBedLayers: 'Zumbido constante de generadores diésel portuarios, crujido grave de grúas pórtico y chapoteo denso bajo muelles metálicos.',
    spotEmitters: 'Cadenas de estiba, megafonía filtrada de la Guardia, alarmas lentas de descarga, cascos de acero golpeando defensas de goma.',
    acousticCharacter: 'Ecos metálicos largos sobre hormigón abierto y superficies de agua reflejantes (`RT60 1.4–2.1s`).',
    recognitionSignature: 'Bocina grave portuaria + vibración diésel en 70 Hz + estacha tensada.',
  },
  {
    id: 'reg_au_03',
    region: 'Gibraltar',
    releasePhase: 'Expansión Anual',
    keyBedLayers: 'Viento alto canalizado sobre acantilado calizo, goteo cavernoso subterráneo y resonancia de compuertas blindadas.',
    spotEmitters: 'Conductos de ventilación antiguos, repetidores encriptados en galerías, macacos lejanos y ecos de botas en roca.',
    acousticCharacter: 'Doble firma: viento agudo expuesto en cumbre vs cámara caliza densa en túneles (`RT60 2.4s`).',
    recognitionSignature: 'Viento de altura + eco mineral de galería excavada en piedra.',
  },
  {
    id: 'reg_au_04',
    region: 'Mar del Estrecho',
    releasePhase: 'Lanzamiento Base',
    keyBedLayers: 'Masa oceánica viva paramétrica (Beaufort 1 a 8), crujido del casco, viento de través y boyas de campana a la deriva.',
    spotEmitters: 'Estela de proa, sirena de niebla del Faro de Cabo Negro cada 28s, motores fueraborda lejanos.',
    acousticCharacter: 'Horizonte infinito sin reflexiones cercanas; alta atenuación selectiva de agudos a larga distancia.',
    recognitionSignature: 'Campana de boya oscilando con el oleaje + sirena grave de Cabo Negro en la bruma.',
  },
  {
    id: 'reg_au_05',
    region: 'Pinar de la Niebla',
    releasePhase: 'Lanzamiento Base',
    keyBedLayers: 'Agujas de pino barridas por brisa húmeda, crujido orgánico de troncos, cigarras de sombra y humedad densa.',
    spotEmitters: 'Aullidos distantes de lobos (`AIManager`), pisadas de ciervo sobre hojarasca, chasquidos de rama seca, generadores ocultos del Cartel.',
    acousticCharacter: 'Absorción pronunciada de frecuencias medias-altas en espesura + dispersión difusa sin eco metálico.',
    recognitionSignature: 'Susurro de copas de pino + pájaros de alarma cuando se acerca amenaza.',
  },
  {
    id: 'reg_au_06',
    region: 'Desguace Este y Puente del Estrecho',
    releasePhase: 'Lanzamiento Base',
    keyBedLayers: 'Viento silbando entre chapas sueltas, cables de acero del puente vibrando como cuerdas gigantes y chispazos eléctricos esporádicos.',
    spotEmitters: 'Gotas sobre chapa ondulada, perros guardando peajes del Cartel, portones golpeados por ráfagas de Levante.',
    acousticCharacter: 'Reflexiones tempranas brillantes y ásperas de acero galvanizado.',
    recognitionSignature: 'Vibración eólica de cables tensados + golpeteo rítmico de chapa suelta.',
  },
  {
    id: 'reg_au_07',
    region: 'Aeropuerto Costero',
    releasePhase: 'Expansión Anual',
    keyBedLayers: 'Viento plano barriendo pistas de asfalto abiertas, giro periódico de radar aéreo y zumbido de balizas de pista.',
    spotEmitters: 'Hangares metálicos resonantes (`RT60 3.2s`), cintas de equipaje paradas, transformadores del Consorcio Técnico.',
    acousticCharacter: 'Contraste brutal entre exterior abierto plano y cavernosidad masiva dentro de hangares.',
    recognitionSignature: 'Barrido cíclico mecánico de antena radar + silbido limpio sobre pista vacía.',
  },
  {
    id: 'reg_au_08',
    region: 'Islas del Estrecho y La Sierra',
    releasePhase: 'Expansión Anual',
    keyBedLayers: 'Islas: resaca en cuevas marinas y viento salino; La Sierra: arroyos de deshielo, viento en roquedales fríos y madera de presa.',
    spotEmitters: 'Aves marinas de acantilado, esclusas hidroeléctricas, cencerros distantes, motores pequeños de dinamo.',
    acousticCharacter: 'Reflexiones naturales de acantilado costero vs valles de montaña profundos con eco lejano.',
    recognitionSignature: 'Agua viva de embalse/acantilado + pureza acústica alejada de chatarra urbana.',
  },
];

export const AU_CHAPTERS_PART_2: readonly AudioBibleChapter[] = [
  {
    id: 'au_16',
    number: 16,
    code: 'AU-16',
    partId: 'au_part_3_world_soundscapes',
    title: 'Paisaje sonoro de Nueva Ceuta',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Capturar el pulso humano y marítimo cálido de Nueva Ceuta como enclave cívico de refugio y comercio vecinal.',
    ],
    artisticIntent:
      'Construir una mezcla acogedora con voces cercanas sin saturar, telas de toldos, cubos de agua y carpintería artesanal sobre piedra encalada.',
    emotionalIntent:
      'Sentir al entrar por sus portones que la vida comunitaria continúa resistiendo con dignidad.',
    mandatoryRules: [
      'Atenuar el zumbido hostil de páramo y subir gradualmente emisores humanos al aproximarse a 80m de las murallas.',
    ],
    qualityStandards: [
      'Mínimo 4 subzonas acústicas diferenciadas: Mercado de Lonja, Cuesta de los Faroleros, Dispensario de la Hermandad y Espigón.',
    ],
    gameplayIntegration:
      'Comunica visual/auditivamente zona segura con tregua armada y proximidad a puestos de comercio/crafteo (`GDB-08`, `GDB-15`).',
    narrativeIntegration:
      'Refleja la historia cívica de `NB-08` y variaciones del `Carnaval de Nueva Ceuta` (`NB-37`).',
    artIntegration:
      'Emparejado 1:1 con calles estrechas encaladas, toldos y ropa tendida de `AB-13`.',
    technicalIntegration:
      'Volúmenes de portal acústico (`AudioPortal`) separando plaza concurrida de callejones silenciosos (`TB-12`, `TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-15', 'GDB-33'],
    tbDependencies: ['TB-12', 'TB-31'],
    abDependencies: ['AB-13'],
    nbDependencies: ['NB-08', 'NB-32', 'NB-37'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-NB-1.0'],
    risks: 'Cacofonía de voces ambientales tapando a NPCs de misión en la plaza.',
    mitigationStrategies: 'Radio estricto de atenuación sobre conversaciones secundarias y ducking al abrir diálogo (`AU-39`).',
    approvalCriteria: [
      'Recorrido a pie por los 4 barrios valida transición limpia de callejón silencioso a plaza viva.',
    ],
    practicalExamples: [
      'Al cruzar bajo el arco de la Lonja, el eco seco de pasos cambia a rumor de cajas de pescado, risas contenidas y el martillo lejano de un calafate.',
    ],
    crossReferences: ['AU-17', 'AU-19', 'AU-22', 'AU-39'],
  },
  {
    id: 'au_17',
    number: 17,
    code: 'AU-17',
    partId: 'au_part_3_world_soundscapes',
    title: 'Paisaje sonoro de Puerto Bahía',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Transmitir la escala monumental industrial, tensión militar de la Guardia y peso mecánico de los seis muelles de Puerto Bahía.',
    ],
    artisticIntent:
      'Capas subgraves de generadores portuarios, metal tensado de grúas movidas por el viento, goteo bajo muelles y avisos distantes por megafonía.',
    emotionalIntent:
      'Imponer respeto, vigilia aduanera y magnitud logística.',
    mandatoryRules: [
      'Diferenciar acústicamente la zona de trabajo de estibadores (muelles 1–3) frente a la zona precintada y nerviosa (`Muelle 4` y Búnker de la Guardia).',
    ],
    qualityStandards: [
      'Reflexiones tempranas realistas sobre agua del puerto y paredes de contenedores metálicos.',
    ],
    gameplayIntegration:
      'Ayuda a orientarse en la niebla hacia diques de combustible, aduanas y armerías (`GDB-08`, `GDB-19`, `GDB-25`).',
    narrativeIntegration:
      'Sustenta la fricción laboral y marcial descrita en `NB-09` y `NB-14`.',
    artIntegration:
      'Espejo sonoro de las grúas amarillas, contenedores y hormigón húmedo de `AB-14` y `AB-18`.',
    technicalIntegration:
      'Gestión de emisores industriales agrupados (`Multi-Position Emitters`) para no agotar canales en móvil (`TB-30`, `TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-19', 'GDB-25', 'GDB-33'],
    tbDependencies: ['TB-12', 'TB-30', 'TB-31'],
    abDependencies: ['AB-14', 'AB-18'],
    nbDependencies: ['NB-09', 'NB-14'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Ruido blanco constante de generadores resultando fatigoso tras 20 minutos comerciando o crafteando.',
    mitigationStrategies: 'Modulación lenta orgánica y atenuación de -9 dB dentro de los refugios/tiendas cerradas.',
    approvalCriteria: [
      'Prueba de permanencia de 30 minutos en muelles 1–4 sin fatiga auditiva y clara lectura direccional.',
    ],
    practicalExamples: [
      'Cada vez que una racha de viento supera 25 nudos, la gran grúa norte emite un crujido largo de torsión metálica seguido del tintineo de grilletes.',
    ],
    crossReferences: ['AU-16', 'AU-18', 'AU-22', 'AU-29'],
  },
  {
    id: 'au_18',
    number: 18,
    code: 'AU-18',
    partId: 'au_part_3_world_soundscapes',
    title: 'Paisaje sonoro de Gibraltar',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Diseñar la doble firma sonora del Peñón: cumbre caliza azotada por viento oceánico frente al laberinto subterráneo hermético de los Vigilantes.',
    ],
    artisticIntent:
      'Contraste drástico entre exterior de inmensidad abierta y cavernas artificiales de piedra con puertas hidráulicas pesadas y ecos largos.',
    emotionalIntent:
      'Misterio antiguo, vigilancia secreta y claustrofobia estratégica.',
    mandatoryRules: [
      'Al cruzar una compuerta blindada hacia los túneles del Peñón, el viento exterior debe colapsar en menos de 0.8s dando paso al silencio denso mineral y zumbido de conductos.',
    ],
    qualityStandards: [
      'Reverberación de túneles calibrada para que las voces y disparos reboten realísticamente sin volver ininteligibles los diálogos (`RT60 <= 2.4s`).',
    ],
    gameplayIntegration:
      'Alerta acústica de aperturas de compuerta y ecos revelando patrullas de Vigilantes a la vuelta de galerías (`GDB-22`, `GDB-40`).',
    narrativeIntegration:
      'Prepara desde Año 0 (`144.8 MHz`) y despliega en Año 1 la historia del Territorio Franco (`NB-10`, `NB-39`).',
    artIntegration:
      'Alineado con roca caliza, baterías históricas y puertas estancas de `AB-15`.',
    technicalIntegration:
      'Zonas `ReverbZone` anidadas y oclusión física por malla en túneles para la Expansión 1 (`TB-31`, `TB-46`).',
    gdbDependencies: ['GDB-08', 'GDB-33', 'GDB-40'],
    tbDependencies: ['TB-31', 'TB-46'],
    abDependencies: ['AB-15'],
    nbDependencies: ['NB-10', 'NB-39'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-AB-1.0'],
    risks: 'Reverb excesiva en túneles que emborrone los diálogos cooperativos o disparos.',
    mitigationStrategies: 'High-pass en envíos `Wet` (corte <250 Hz) y techo controlado de cola `RT60`.',
    approvalCriteria: [
      'Pruebas de inteligibilidad de voz >95% dentro de galerías subterráneas con reverberación activa.',
    ],
    practicalExamples: [
      'Un disparo de pistola dentro de la galería norte rebota dos veces sobre la roca caliza antes de perderse en un conducto profundo.',
    ],
    crossReferences: ['AU-19', 'AU-23', 'AU-32', 'AU-48'],
  },
  {
    id: 'au_19',
    number: 19,
    code: 'AU-19',
    partId: 'au_part_3_world_soundscapes',
    title: 'Paisajes sonoros de las ocho regiones',
    ownerRole: 'Audio Lead & Principal Sound Designer',
    objectives: [
      'Garantizar el principio innegociable: "Cada región debe poder reconocerse con los ojos cerrados" cubriendo las 8 zonas del mapa completo (`REGION_SOUNDSCAPE_PROFILES`).',
    ],
    artisticIntent:
      'Asignar a cada sector un trío inconfundible: Cama Ambiental Base + Emisor Único Característico + Carácter Acústico de Reflexión.',
    emotionalIntent:
      'Hacer que viajar 500 metros cambie la textura mental del jugador tanto como la paleta visual.',
    mandatoryRules: [
      'Prohibido reciclar la misma cama ambiental cruda entre dos regiones distintas (ej. Desguace Este vs Puerto Bahía deben sonar distintos en resonancia y emisores).',
    ],
    qualityStandards: [
      'Test a ciegas de 10 segundos por región superado con >=90% de acierto por el equipo interno.',
    ],
    gameplayIntegration:
      'Informa de peligros locales y transición territorial sin mirar el minimapa (`GDB-08`, `GDB-09`).',
    narrativeIntegration:
      'Sustenta la memoria histórica de las ocho regiones canonizadas en `NB-11`.',
    artIntegration:
      'Paralelo sonoro directo de `AB-03` y `AB-13`–`AB-21`.',
    technicalIntegration:
      'Banco ambiental modular de capas 2D/Quad + emisores puntuales por celda 400×400m en `WorldManager` (`TB-12`, `TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-09', 'GDB-33', 'GDB-40'],
    tbDependencies: ['TB-12', 'TB-31', 'TB-46'],
    abDependencies: ['AB-03', 'AB-13', 'AB-14', 'AB-15', 'AB-16', 'AB-17', 'AB-20', 'AB-21'],
    nbDependencies: ['NB-11', 'NB-39'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-TB-1.0', 'PE-NB-1.0'],
    risks: 'Cambios bruscos de viento o pájaros al cruzar la línea matemática entre dos sectores.',
    mitigationStrategies: 'Zonas de transición (`Blend Zones`) de 60–90m de ancho con crossfade suave de camas.',
    approvalCriteria: [
      'Las 8 fichas de `REGION_SOUNDSCAPE_PROFILES` superan prueba ciega de identidad sonora.',
    ],
    practicalExamples: [
      'Escuchar el silbido metálico de los cables del Puente del Estrecho identifica al instante el sector `poi_puente` antes de que la silueta aparezca en la niebla.',
    ],
    crossReferences: ['AU-09', 'AU-16', 'AU-17', 'AU-18', 'AU-20'],
  },
  {
    id: 'au_20',
    number: 20,
    code: 'AU-20',
    partId: 'au_part_3_world_soundscapes',
    title: 'Sonido del mar, viento y clima',
    ownerRole: 'Principal Sound Designer & Technical Audio Director',
    objectives: [
      'Conectar de forma continua `WeatherManager` y el oleaje costero con síntesis multicapa sensible a fuerza del viento, lluvia sobre distintas superficies y temporal de Levante.',
    ],
    artisticIntent:
      'El clima nunca es un bucle plano pegado a los oídos: la lluvia suena diferente sobre lona, chapa de coche, cubierta de lancha o copas de pino.',
    emotionalIntent:
      'Vulnerabilidad física ante temporales reales del Estrecho y alivio visceral cuando escampa el cielo.',
    mandatoryRules: [
      'Diferenciar acústicamente 4 tipos de precipitación/bruma: Calma Salina, Niebla Densa (absorción de agudos), Lluvia Costera y Temporal de Levante (`WeatherManager`).',
      'Viento direccional modulado por exposición del jugador (azote en acantilados vs refugio tras un muro).',
    ],
    qualityStandards: [
      'Crossfades paramétricos suaves con cero saltos audibles al cambiar estado climático (`TB-10`, `TB-31`).',
    ],
    gameplayIntegration:
      'La lluvia fuerte y el oleaje enmascaran parcialmente pasos de sigilo, modificando tácticas de infiltración (`GDB-20`, `GDB-22`).',
    narrativeIntegration:
      'Realza la mística del viento de Levante y eventos mundiales (`NB-12`, `NB-37`).',
    artIntegration:
      'Sincronizado exactamente con partículas de lluvia, espuma marina y niebla volumétrica (`AB-19`, `AB-22`).',
    technicalIntegration:
      'Suscriptor directo de `weather:changed` y parámetros continuos `WindSpeed` / `RainIntensity` (`TB-10`, `TB-31`).',
    gdbDependencies: ['GDB-19', 'GDB-20', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-24', 'TB-31'],
    abDependencies: ['AB-19', 'AB-22'],
    nbDependencies: ['NB-12', 'NB-24', 'NB-37'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0'],
    risks: 'Ruidos de lluvia o viento saturando el espectro e impidiendo escuchar voces en cooperativo o móviles.',
    mitigationStrategies: 'Filtro dinámico que recorta banda de voz (1.2–2.8 kHz) en la capa climática cuando hay diálogo activo.',
    approvalCriteria: [
      'Pruebas bajo Temporal de Levante validan inmersión épica conservando inteligibilidad de chat y disparos.',
    ],
    practicalExamples: [
      'Al guarecerte dentro de una caseta de chapa bajo tormenta, el viento de fondo se filtra en graves y entra el tamborileo nítido de gotas sobre el techo metálico.',
    ],
    crossReferences: ['AU-23', 'AU-24', 'AU-29', 'AU-32'],
  },
  {
    id: 'au_21',
    number: 21,
    code: 'AU-21',
    partId: 'au_part_3_world_soundscapes',
    title: 'Fauna y naturaleza',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Poblar aire, costa y pinar con vida animal reactiva a hora del día, clima y presencia de amenazas (`DayNightManager`, `AIManager`).',
    ],
    artisticIntent:
      'Gaviotas, estorninos, chicharras de verano, grillos nocturnos, ranas en charcas, ciervos huyendo y lobos territoriales comportándose como sensores naturales del mundo.',
    emotionalIntent:
      'Sentir que el ecosistema respira por sí mismo y reacciona ante intrusiones humanas o de infectados.',
    mandatoryRules: [
      'Regla de silencio de fauna ante peligro: si un tiroteo o un grupo de Afectados irrumpe en un pinar, los pájaros y grillos cercanos callan durante 25–45 segundos.',
      'Diferenciación acústica inequívoca entre fauna pasiva (ciervo) y depredador en caza (lobo en `AI_ARCHETYPES_CATALOG`).',
    ],
    qualityStandards: [
      'Cero bucles reconocibles con el mismo canto de pájaro cada 12 segundos; usar reproductor aleatorio granular de llamadas aisladas en 3D.',
    ],
    gameplayIntegration:
      'El repentino silencio de grillos o el vuelo de gaviotas advierte de jugadores PvP o emboscadas próximas (`GDB-24`, `GDB-33`).',
    narrativeIntegration:
      'Refleja la recuperación parcial de la fauna tras la reducción de tráfico industrial desde 2024 (`NB-06`, `NB-25`).',
    artIntegration:
      'Sincronizado con vegetación reactiva, aves visuales y modelos de fauna en `AB-20` y `AB-27`.',
    technicalIntegration:
      'Emisores aleatorios de bajo coste ligados a `AIArchetype` y `DayNightManager` (`TB-16`, `TB-31`).',
    gdbDependencies: ['GDB-21', 'GDB-24', 'GDB-33'],
    tbDependencies: ['TB-16', 'TB-31'],
    abDependencies: ['AB-20', 'AB-27'],
    nbDependencies: ['NB-06', 'NB-25'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Pájaros sonando en mitad de una tormenta fuerte o en interiores cerrados.',
    mitigationStrategies: 'Modulación automática por `RainIntensity` (>0.5 suprime aves diurnas) y oclusión por portal interior.',
    approvalCriteria: [
      'Ciclo de 24 horas completo en Pinar de la Niebla sin loops repetitivos detectables.',
    ],
    practicalExamples: [
      'Mientras acechas un alijo nocturno, los grillos se apagan súbitamente 15 metros a tu izquierda segundos antes de que oigas el gruñido bajo de un lobo.',
    ],
    crossReferences: ['AU-19', 'AU-20', 'AU-24'],
  },
  {
    id: 'au_22',
    number: 22,
    code: 'AU-22',
    partId: 'au_part_3_world_soundscapes',
    title: 'Ambientes urbanos e industriales',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Dar textura detallada a calles abandonadas, talleres mecánicos, centrales eléctricas, desguaces y mercados en funcionamiento.',
    ],
    artisticIntent:
      'Mezclar micro-sonidos eléctricos (neones parpadeantes, transformadores viejos), fontanería (tuberías golpeadas por presión) y actividad artesanal donde hay facciones vivas.',
    emotionalIntent:
      'Contrastes nítidos entre barrios vivos llenos de reparación y sectores fantasma detenidos desde Junio 2024.',
    mandatoryRules: [
      'Distinguir barrios habitados (voces, fragua, motores mantenidos) de zonas en cuarentena (metal suelto, cristal roto, silencio eléctrico).',
    ],
    qualityStandards: [
      'Cada punto de interés industrial (`WORLD_POIS`) posee al menos 3 emisores 3D anclados físicamente a maquinaria o estructuras reales.',
    ],
    gameplayIntegration:
      'Los zumbidos eléctricos señalan generadores activos reparables o puertas electrónicas accesibles (`GDB-08`, `GDB-09`).',
    narrativeIntegration:
      'Comunica qué facción controla el mantenimiento o saqueo de una manzana (`NB-13`, `NB-26`).',
    artIntegration:
      'Alineado al 100% con props industriales, postes eléctricos y deterioro PBR de `AB-14`, `AB-18` y `AB-35`.',
    technicalIntegration:
      'Curvas de atenuación realistas (`Roll-off Logarítmico`) y culling estricto más allá de 45m para emisores menores (`TB-30`, `TB-31`).',
    gdbDependencies: ['GDB-08', 'GDB-09', 'GDB-33'],
    tbDependencies: ['TB-12', 'TB-30', 'TB-31'],
    abDependencies: ['AB-14', 'AB-18', 'AB-35'],
    nbDependencies: ['NB-13', 'NB-26'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'Level Design'],
    risks: 'Exceso de emisores puntuales activos simultáneamente saturando las 32 voces de un teléfono móvil.',
    mitigationStrategies: 'Sistema `Virtual Voice Management` y fusión espacial de grupos de máquinas repetitivas (`AU-44`).',
    approvalCriteria: [
      'Medición de voces activas <= límite por plataforma incluso en el centro industrial de Puerto Bahía.',
    ],
    practicalExamples: [
      'Un letrero luminoso roto en Nueva Ceuta emite un zumbido de 50 Hz intermitente que ayuda a localizar la entrada de la clínica de noche.',
    ],
    crossReferences: ['AU-16', 'AU-17', 'AU-23', 'AU-44'],
  },
  {
    id: 'au_23',
    number: 23,
    code: 'AU-23',
    partId: 'au_part_3_world_soundscapes',
    title: 'Audio de interiores',
    ownerRole: 'Technical Audio Director & Sound Designer',
    objectives: [
      'Garantizar transiciones acústicas realistas al cruzar umbrales hacia casas de Nueva Ceuta, almacenes portuarios, búnkeres de hormigón, cabinas de barco y cuevas.',
    ],
    artisticIntent:
      'Al entrar en un edificio, el jugador siente físicamente el aislamiento de la atmósfera exterior, el cambio de presión en los graves y la nueva huella de reverberación.',
    emotionalIntent:
      'Calidez protectora en refugios cerrados o opresión húmeda en búnkeres olvidados.',
    mandatoryRules: [
      'Toda habitación cerrada aplica filtro paso-bajo progresivo al ambiente exterior (`LPF 450–900 Hz` según grosor de muro) y sustituye la cama abierta por `RoomTone` propio del recinto.',
      'Abrir una puerta o romper una ventana recalcula instantáneamente el portal acústico dejando entrar lluvia, olas o tiroteos lejanos.',
    ],
    qualityStandards: [
      'Cero transiciones bruscas de tipo "corte seco"; interpolación de portal de `180ms` al cruzar puertas o aberturas.',
    ],
    gameplayIntegration:
      'Permite saber si hay tiroteo en la calle mientras saqueas un edificio o si alguien ha abierto una puerta cercana (`GDB-10`, `GDB-22`, `GDB-33`).',
    narrativeIntegration:
      'Acompaña la intimidad de los interiores cargados de historia de `NB-26` y `AB-34`.',
    artIntegration:
      'Adaptado al volumen, altura y materiales (madera, cal, hormigón, metal) de `AB-34`.',
    technicalIntegration:
      'Portales acústicos ligeros en Unity 6 LTS (`Portal Geometry` / `Box Zones`) calibrados para coste CPU <0.4ms en móvil (`TB-31`).',
    gdbDependencies: ['GDB-10', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-31'],
    abDependencies: ['AB-34'],
    nbDependencies: ['NB-26', 'NB-28'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0', 'Level Design'],
    risks: 'Errores geométricos donde llueve acústicamente a pleno volumen dentro de un búnker sellado.',
    mitigationStrategies: 'Validador automático de `AudioRoomVolumes` en herramientas editoriales de QA (`AU-47`).',
    approvalCriteria: [
      'Validación de puertas abiertas vs cerradas y cambio inmediato de filtro exterior en todos los prototipos de interior.',
    ],
    practicalExamples: [
      'Dentro de la caseta del farero escuchas las ráfagas de Levante amortiguadas tras los cristales gruesos y el tictac seco del mecanismo de rotación; al abrir la puerta hacia el balcón, el viento te golpea a espectro completo.',
    ],
    crossReferences: ['AU-20', 'AU-24', 'AU-32'],
  },
  {
    id: 'au_24',
    number: 24,
    code: 'AU-24',
    partId: 'au_part_3_world_soundscapes',
    title: 'Audio ambiental dinámico',
    ownerRole: 'Audio Systems Architect',
    objectives: [
      'Unificar clima, hora del día, altitud, proximidad al mar, densidad urbana y estado narrativo/económico en un único motor ambiental paramétrico sin costuras.',
    ],
    artisticIntent:
      'Evitar pistas fijas muertas; el paisaje sonoro se recompone minuto a minuto reflejando si el puerto está próspero tras un festival o tenso bajo toque de queda.',
    emotionalIntent:
      'Hacer sentir que el mundo está realmente vivo y recuerda tus acciones.',
    mandatoryRules: [
      'Prohibido silenciar completamente la capa ambiental base por eventos menores; se modula mediante RTPCs continuos (`TimeOfDay`, `ProximityToSea`, `UrbanActivity`, `Contamination`).',
    ],
    qualityStandards: [
      'Transición diurna -> atardecer -> nocturna continua de 24 horas sin saltos audibles.',
    ],
    gameplayIntegration:
      'Se enlaza con `DayNightManager`, `WeatherManager`, `FactionEconomyManager` y `LiveOpsManager` (`GDB-20`, `GDB-21`, `GDB-29`).',
    narrativeIntegration:
      'Refleja la evolución progresiva de los enclaves tras misiones principales (`NB-34`, `NB-47`).',
    artIntegration:
      'Espejo continuo del ciclo visual de `AB-22` y `AB-23`.',
    technicalIntegration:
      'Buscador matricial RTPC de bajo coste CPU en Unity 6 LTS (`TB-10`, `TB-31`).',
    gdbDependencies: ['GDB-20', 'GDB-21', 'GDB-29', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-31'],
    abDependencies: ['AB-22', 'AB-23'],
    nbDependencies: ['NB-25', 'NB-34', 'NB-47'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Complejidad excesiva de parámetros que rompa la estabilidad del mix en ciertas combinaciones raras.',
    mitigationStrategies: 'Limitadores suaves por bus y matriz de verificación automática de estados extremos (`AU-47`).',
    approvalCriteria: [
      'Simulación acelerada de 24 horas en cada región aprobada sin clipping ni caídas silenciosas.',
    ],
    practicalExamples: [
      'Al caer el sol mientras sube el índice de actividad comercial de Puerto Bahía tras `M-20`, los grillos costeros ceden protagonismo al bullicio lejano de grúas y barcazas nocturnas.',
    ],
    crossReferences: ['AU-19', 'AU-20', 'AU-21', 'AU-30'],
  },
  {
    id: 'au_25',
    number: 25,
    code: 'AU-25',
    partId: 'au_part_4_foley_combat_vehicles',
    title: 'Sonidos de interacción',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Hacer táctil y gratificante cada interacción directa con el mundo: abrir taquillas, craftear en mesa, colocar fogatas/barricadas/torretas (`BuildingManager`), usar vendajes o recoger suministros.',
    ],
    artisticIntent:
      'Sonidos de contacto real con textura material (papel rasgado al leer documentos `LORE`, cremallera de mochila al abrir `InventoryManager`, madera encajando al construir).',
    emotionalIntent:
      'Satisfacción física inmediata que convierte la supervivencia diaria y el crafteo en un placer sensorial.',
    mandatoryRules: [
      'Diferenciar auditivamente las familias de objetos de `ITEMS_CATALOG` (metal, tela/médico, vidrio/combustible, comida/agua, madera).',
      'Toda acción cancelada por daño o movimiento debe interrumpir limpiamente su sonido en <60ms.',
    ],
    qualityStandards: [
      'Latencia cero (<15ms desde input visual) y sincronía con el progreso de barra/animación.',
    ],
    gameplayIntegration:
      'Confirma de inmediato acciones de `InventoryManager`, `BuildingManager`, `PlayerManager` y `AudioManager` (`loot`, `build`, `GDB-13`, `GDB-18`).',
    narrativeIntegration:
      'El sonido distinto de encender un dictáfono o abrir un viejo archivador marca momentos clave de investigación (`NB-28`, `NB-29`).',
    artIntegration:
      'Alineado con iconografía de materiales y animaciones manuales de `AB-35` y `AB-40`.',
    technicalIntegration:
      'Pre-cargado en memoria residente para respuesta instantánea en PC, Tablet y Móvil (`TB-31`).',
    gdbDependencies: ['GDB-11', 'GDB-13', 'GDB-18', 'GDB-33'],
    tbDependencies: ['TB-19', 'TB-25', 'TB-31'],
    abDependencies: ['AB-35', 'AB-40'],
    nbDependencies: ['NB-28', 'NB-29'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Interacciones ruidosas que molesten cuando ordenas rápidamente 20 objetos en el inventario.',
    mitigationStrategies: 'Ventana de enfriamiento de 45ms y curvas suaves para arrastre rápido en UI/inventario.',
    approvalCriteria: [
      'Todas las recetas, curaciones y estructuras colocables cuentan con timbre propio verificable.',
    ],
    practicalExamples: [
      'Al aplicar un `Botiquín` bajo presión se oye primero el chasquido plástico del cierre, luego tela de venda tensándose y finalmente la exhalación de alivio del personaje.',
    ],
    crossReferences: ['AU-03', 'AU-26', 'AU-40'],
  },
  {
    id: 'au_26',
    number: 26,
    code: 'AU-26',
    partId: 'au_part_4_foley_combat_vehicles',
    title: 'Foley',
    ownerRole: 'Principal Sound Designer',
    objectives: [
      'Modelar con realismo el movimiento completo de personajes y criaturas sobre todas las superficies del Estrecho, incluyendo equipo cargado y peso de inventario.',
    ],
    artisticIntent:
      'Capas acumulativas: Calzado + Superficie Física (8 materiales: asfalto, arena mojada, madera de muelle, chapa metálica, grava, hojarasca de pino, charco, hormigón) + Capa de Ropa/Mochila según carga.',
    emotionalIntent:
      'Que el peso del personaje y la fragilidad del sigilo se sientan en cada pisada.',
    mandatoryRules: [
      'El volumen y brillo del Foley deben escalar proporcionalmente con la velocidad (sigilo lento vs sprint) y con el porcentaje de peso en `InventoryManager`.',
      'Diferenciar los pasos pesados arrítmicos de Caminantes, pasos rápidos nerviosos de Corredores y temblor subgrave del Coloso.',
    ],
    qualityStandards: [
      'Detección de superficie automática por `PhysicsMaterial` / textura de terreno (`Terrain Layer`) con 6 variaciones mínimo por par calzado-suelo.',
    ],
    gameplayIntegration:
      'El ruido real de pasos y chatarra emite ondas detectables en `AIManager` (`combat:noise_emitted` `GDB-12`, `GDB-22`, `GDB-24`).',
    narrativeIntegration:
      'Comunica agotamiento, heridas o sigilo tenso durante misiones de infiltración (`NB-42`).',
    artIntegration:
      'Coincidencia exacta con IK de pies y materiales de `AB-10`, `AB-26` y `AB-40`.',
    technicalIntegration:
      'Disparado por `AnimationEvent` optimizado + pooling espacial en `TB-26` y `TB-31`.',
    gdbDependencies: ['GDB-12', 'GDB-22', 'GDB-24', 'GDB-33'],
    tbDependencies: ['TB-16', 'TB-26', 'TB-31'],
    abDependencies: ['AB-10', 'AB-26', 'AB-40'],
    nbDependencies: ['NB-25', 'NB-42'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Pasos dobles en transiciones de blend-tree de caminar a correr.',
    mitigationStrategies: 'Filtro de umbral de peso en `Animator` + debounce de 110ms en servidor de Foley.',
    approvalCriteria: [
      'Validación en 8 superficies con jugador ligero vs sobrecargado, andando, agachado y esprintando.',
    ],
    practicalExamples: [
      'Correr con la mochila llena sobre las tablas mojadas de un embarcadero añade el tintineo apagado de cantimplora/chatarra al crujido húmedo de la madera.',
    ],
    crossReferences: ['AU-03', 'AU-25', 'AU-31', 'AU-42'],
  },
  {
    id: 'au_27',
    number: 27,
    code: 'AU-27',
    partId: 'au_part_4_foley_combat_vehicles',
    title: 'Armas',
    ownerRole: 'Combat Audio Lead',
    objectives: [
      'Diseñar un sistema balístico modular de cuatro capas (`Ataque Mecánico`, `Cuerpo del Disparo`, `Cola Reflexiva Ambiental`, `Silbido/Impacto`) para todas las armas de `WEAPONS_CATALOG`.',
    ],
    artisticIntent:
      'Sonido seco, contundente y peligroso — más cercano a grabaciones reales al aire libre que a detonaciones sintéticas infladas — adaptado al entorno donde se dispara.',
    emotionalIntent:
      'Sentir la letalidad real de cada bala disparada y el valor estratégico de la munición escasa.',
    mandatoryRules: [
      'Cada disparo selecciona dinámicamente su cola (`Exterior Abierto`, `Cañón Urbano`, `Bosque`, `Interior Cerrado`) según el entorno del tirador.',
      'Paridad competitiva absoluta: las `Armas Conmemorativas` de `Live Ops v1.2.5` pueden tener un matiz mecánico único memorable, pero jamás ventaja audible encubierta ni menor alcance de alerta táctica que la versión estándar (`GDB-39`).',
    ],
    qualityStandards: [
      'Distinguibilidad a 150 metros entre pistola, escopeta, rifle de asalto, francotirador y arma cuerpo a cuerpo (`AudioManager` / `WEAPONS_CATALOG`).',
    ],
    gameplayIntegration:
      'Informa del calibre enemigo, posición aproximada por retardo de cola, estado de recarga y últimas balas del cargador (`GDB-16`, `GDB-17`, `GDB-33`).',
    narrativeIntegration:
      'Las armas improvisadas y conmemorativas suenan coherentes con su historia de fabricación (`Live Ops`, `NB-38`).',
    artIntegration:
      'Sincronizado con fogonazo, retroceso, expulsión de casquillos y chispas de impacto (`AB-30`, `AB-41`).',
    technicalIntegration:
      'Gestión de prioridad alta en `CombatManager` + `AudioManager` evitando corte de disparos del jugador bajo fuego denso (`TB-22`, `TB-31`).',
    gdbDependencies: ['GDB-16', 'GDB-17', 'GDB-33', 'GDB-39'],
    tbDependencies: ['TB-22', 'TB-31'],
    abDependencies: ['AB-30', 'AB-41'],
    nbDependencies: ['NB-25', 'NB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Pérdida de inteligibilidad o clipping digital en tiroteos multijugador 4v4 en interiores.',
    mitigationStrategies: 'Compresor paralelo de bus de armas + límite dinámico de 6 colas simultáneas lejanas (`AU-30`).',
    approvalCriteria: [
      'Pruebas en 4 entornos (puerto, bosque, interior, mar) confirmando identificación exacta de calibre y distancia.',
    ],
    practicalExamples: [
      'Un tiro de francotirador desde los acantilados suena primero como un chasquido supersónico junto a tu oído seguido 0.4s después por el estampido grave lejano rebotando contra el Peñón.',
    ],
    diagramAscii:
      '[DISPARO] -> [1. Mecánica Aguja/Cierre (0-15ms)]\n' +
      '          -> [2. Cuerpo Transitorio Calibre (15-90ms)]\n' +
      '          -> [3. Cola Dinámica: Abierto | Urbano | Bosque | Interior (90-1800ms)]\n' +
      '          -> [4. Casquillo 3D + Eco de Impacto según Material]',
    crossReferences: ['AU-11', 'AU-26', 'AU-30', 'AU-32'],
  },
  {
    id: 'au_28',
    number: 28,
    code: 'AU-28',
    partId: 'au_part_4_foley_combat_vehicles',
    title: 'Vehículos terrestres',
    ownerRole: 'Vehicle Audio Lead',
    objectives: [
      'Construir síntesis multicapa por RPM, carga de motor, superficie de rodadura, suspensión y desgaste mecánico para todoterrenos, furgonetas, camiones y `Vehículos Especiales`.',
    ],
    artisticIntent:
      'Motores diésel y gasolina vividos, con vibración metálica en chasis, crujidos de amortiguadores al saltar baches y traqueteo al ir bajos de combustible o dañados.',
    emotionalIntent:
      'Sentir que el vehículo es un compañero mecánico frágil y vital en carreteras hostiles.',
    mandatoryRules: [
      'Cero loops fijos planos de motor; usar bancos granulares o multi-capa por RPM + carga del acelerador.',
      'Paridad anti-P2W: los `Vehículos Especiales` (`Live Ops v1.2.5`, `AB-31`) poseen timbre único exclusivo de motor/escape sin ser ni más silenciosos ante IA/PvP ni más rápidos (`GDB-39`).',
    ],
    qualityStandards: [
      'Diferenciación clara de rodadura entre asfalto, barro/tierra, grava costera y madera de puente.',
    ],
    gameplayIntegration:
      'El sonido advierte al conductor antes de gripaje por daño, derrape o reserva crítica de combustible (`VehicleManager`, `GDB-18`, `GDB-33`).',
    narrativeIntegration:
      'Los vehículos especiales cuentan su origen industrial/portuario a través de su carácter sonoro (`NB-24`, `NB-38`).',
    artIntegration:
      'Sincronizado con humo de escape, giro de ruedas y vibración de carrocería (`AB-31`, `AB-41`).',
    technicalIntegration:
      'Telemetría directa desde físicas de rueda y RPM de `VehicleManager` (`TB-23`, `TB-31`).',
    gdbDependencies: ['GDB-18', 'GDB-33', 'GDB-39'],
    tbDependencies: ['TB-23', 'TB-31'],
    abDependencies: ['AB-31', 'AB-41'],
    nbDependencies: ['NB-24', 'NB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Ruido cansino de motor al conducir 10 minutos por la costa tapando la radio o conversaciones de escuadra.',
    mitigationStrategies: 'Vista interior atenúa el escape 8 dB manteniendo graves cálidos y deja nítida la radio del salpicadero.',
    approvalCriteria: [
      'Prueba completa de aceleración, frenada, derrape, colisión y conducción en 4 terrenos sin fases/flanging artificial.',
    ],
    practicalExamples: [
      'Al bajar del 15% de salud mecánica, un traqueteo irregular en el bloque avisa acústicamente al jugador de que necesita reparar en la próxima parada.',
    ],
    crossReferences: ['AU-29', 'AU-34', 'AU-35', 'AU-44'],
  },
  {
    id: 'au_29',
    number: 29,
    code: 'AU-29',
    partId: 'au_part_4_foley_combat_vehicles',
    title: 'Embarcaciones',
    ownerRole: 'Vehicle Audio Lead & Principal Sound Designer',
    objectives: [
      'Dar personalidad acústica al pilar naval del juego: lanchas neumáticas rápidas, botes de pesca, patrulleras y remolcadores cruzando el Estrecho.',
    ],
    artisticIntent:
      'Combinar el motor fuera-borda/intraborda sumergido parcialmente con los golpes secos del casco sobre crestas de ola, espuma de estela y crujidos de madera o fibra.',
    emotionalIntent:
      'Poder del mar abierto bajo los pies, emoción en travesías rápidas y vulnerabilidad en plena niebla nocturna.',
    mandatoryRules: [
      'Cuando la hélice sale brevemente del agua al saltar una ola grande en Temporal de Levante, el sonido del motor debe revolucionarse en vacío con pérdida súbita de carga hidráulica.',
      'Paridad anti-P2W: apariencias y modelos especiales de barco mantienen exactamente el mismo perfil de detectabilidad por oído (`GDB-19`, `GDB-39`).',
    ],
    qualityStandards: [
      'Separación nítida entre motor a popa, golpeo de proa 3D y lavado de estela trasero.',
    ],
    gameplayIntegration:
      'El oído ayuda a estimar estado del mar, velocidad sin mirar marcadores y proximidad de embarcaciones en niebla cerrada (`GDB-19`, `GDB-20`).',
    narrativeIntegration:
      'Acompaña travesías emblemáticas entre orillas y misiones de pecio (`NB-12`, `NB-22`).',
    artIntegration:
      'Sincronizado al fotograma con espuma de proa, hélices y cabeceo en `AB-19` y `AB-32`.',
    technicalIntegration:
      'Acoplado a física de flotación y puntos de impacto de casco en `VehicleManager` (`TB-24`, `TB-31`).',
    gdbDependencies: ['GDB-19', 'GDB-20', 'GDB-33', 'GDB-39'],
    tbDependencies: ['TB-24', 'TB-31'],
    abDependencies: ['AB-19', 'AB-32'],
    nbDependencies: ['NB-12', 'NB-22'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0', 'Live Ops v1.2.5'],
    risks: 'Sonido monótono de zumbido fueraborda durante travesías de 4 minutos.',
    mitigationStrategies: 'Variación continua de carga por choque con cada ola paramétrica y modulación de timbre al girar timón.',
    approvalCriteria: [
      'Travesía de costa a costa en mar calmo y en Temporal de Levante validada con auriculares y altavoces.',
    ],
    practicalExamples: [
      'Al apagar el motor a 120m de un embarcadero vigilado por el Cartel, el silencio del agua golpeando suavemente la borda permite oír la conversación de los vigías en el muelle.',
    ],
    crossReferences: ['AU-20', 'AU-28', 'AU-31', 'AU-34'],
  },
];
