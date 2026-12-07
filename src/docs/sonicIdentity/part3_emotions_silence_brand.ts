import { EmotionalSoundFamilyEntry, SonicIdentityChapter } from './types';

export const EMOTIONAL_SOUND_FAMILIES: readonly EmotionalSoundFamilyEntry[] = [
  {
    id: 'ef_combat',
    familyOrState: 'Combate y Fuego Real',
    coreEmotion: 'Urgencia física seca, peso de consecuencias y supervivencia táctica',
    primaryElements: 'Transitorios crudos de pólvora con cola natural del entorno, percusión seca de marco/chapa y respiración forzada.',
    forbiddenPatterns: 'Rock agresivo, dubstep, coros heroicos y explosiones caricaturescas de cine inflado.',
    silhouetteRule: 'Cada bala y recarga debe ser leída antes de sentirse música encima.',
  },
  {
    id: 'ef_exploration',
    familyOrState: 'Exploración del Estrecho',
    coreEmotion: 'Curiosidad contenida, asombro silencioso y respeto geográfico',
    primaryElements: 'Paisaje vivo con aire generoso + frases sueltas de guitarra apagada, laúd o piano fieltro.',
    forbiddenPatterns: 'Música constante sin pausas ni respiración espacial.',
    silhouetteRule: 'El mundo lleva la batuta el 75% del tiempo; la partitura solo enmarca momentos de descubrimiento.',
  },
  {
    id: 'ef_danger',
    familyOrState: 'Peligro e Inminencia',
    coreEmotion: 'Vigilancia aguda, sospecha corporal y tensión contenida',
    primaryElements: 'Silencio súbito de fauna, armónicos tensos cercanos de chelo/viola, clics metálicos y respiración entrecortada.',
    forbiddenPatterns: 'Stingers baratos de violines chirriantes ("jump scare") sin causa física en el mundo.',
    silhouetteRule: 'El peligro siempre avisa primero mediante un cambio sutil del entorno antes del estallido.',
  },
  {
    id: 'ef_calm',
    familyOrState: 'Calma y Refugio',
    coreEmotion: 'Alivio humano frágil, calor doméstico y pertenencia',
    primaryElements: 'Crepitar de hoguera, agua tranquila, radio civil lejana y acorde abierto cálido de guitarra o piano fieltro.',
    forbiddenPatterns: 'Silencios estériles fríos ni música alegre artificial.',
    silhouetteRule: 'La calma se percibe como un espacio protegido donde por fin se puede escuchar el pulso propio bajar.',
  },
  {
    id: 'ef_hope',
    familyOrState: 'Esperanza',
    coreEmotion: 'Resiliencia luminosa que nace tras superar la fractura',
    primaryElements: 'Modulación clara al modo dórico abierto, entrada de violonchelo cálido ascendente y amanecer salino limpio.',
    forbiddenPatterns: 'Triunfalismo grandilocuente o sentimentalismo azucarado de violines masivos.',
    silhouetteRule: 'La esperanza en PROJECT ESTRECHO siempre conserva una cicatriz discreta; es luz sobria, nunca euforia fácil.',
  },
  {
    id: 'ef_loss',
    familyOrState: 'Pérdida y Duelo',
    coreEmotion: 'Gravedad digna, ausencia y memoria compartida',
    primaryElements: 'Silencio respetuoso, caída gradual del viento, nota única sostenida de chelo cercano o piano fieltro apagado.',
    forbiddenPatterns: 'Violines lacrimógenos manipuladores ni coros angelicales.',
    silhouetteRule: 'Cuando alguien muere o cae una comunidad, el juego calla el ruido innecesario para dejar espacio al duelo.',
  },
  {
    id: 'ef_victory',
    familyOrState: 'Victoria',
    coreEmotion: 'Alivio honesto, deber cumplido y conciencia del precio pagado',
    primaryElements: 'Resolución limpia de quinta justa en guitarra y chelo + retorno sutil del aire del mundo.',
    forbiddenPatterns: 'Fanfarrias de bronce de película deportiva o trompetas épicas de triunfo vacío.',
    silhouetteRule: 'Toda victoria suena a supervivencia ganada a pulso y descanso merecido, nunca a espectáculo.',
  },
  {
    id: 'ef_derrota',
    familyOrState: 'Derrota',
    coreEmotion: 'Peso trágico, fragilidad humana y aprendizaje amargo',
    primaryElements: 'Retirada lenta de las capas altas dejando solo graves del mar, pulso de radio cortado y un acorde sin resolver.',
    forbiddenPatterns: 'Bocinas burlonas de "Game Over", pitidos arcade o estrépitos gratuitos.',
    silhouetteRule: 'Incluso al caer, el universo mantiene dignidad acústica invitando a levantarse de nuevo.',
  },
  {
    id: 'ef_silence',
    familyOrState: 'Silencio Vivo',
    coreEmotion: 'Presencia, verdad interior, vértigo y escucha extrema',
    primaryElements: 'Respiración contenida, gota lejana, brisa mínima o portadora silenciosa de radio sin música ni ruido accesorio.',
    forbiddenPatterns: 'Silencio digital absoluto (`-inf dBFS` muerto) salvo cortes intencionales extremos <400ms.',
    silhouetteRule: 'El silencio nunca es ausencia de trabajo sonoro: es la herramienta emocional más cara y potente del juego.',
  },
];

export const SIM_CHAPTERS_PART_3: readonly SonicIdentityChapter[] = [
  {
    id: 'sim_32',
    number: 32,
    code: 'SIM-32',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora del combate',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Transmitir el riesgo real de cada bala sin romantizar ni convertir un tiroteo en espectáculo arcade.',
    soughtIdentity:
      'Combate seco, táctico y resonante: cada arma firma con su mecánica y su eco sobre las fachadas o el bosque, acompañado por percusión de marco y madera en tensión contenida.',
    mandatoryPrinciples: [
      'El disparo real tiene tres momentos audibles: ignición seca cercana, chasquido supersónico o golpe en superficie y cola de reflexión que revela dónde está el tirador.',
      'La música de combate nunca ahoga pisadas, recargas vacías ni gritos tácticos de facción.',
    ],
    practicalExamples: [
      'Un disparo de fusil en Puerto Bahía rebota entre contenedores metálicos como una bofetada seca de acero antes de que entre el pulso contenido de percusión naval.',
    ],
    consistencyRules: [
      'Las armas conmemorativas cosméticas conservan idéntica firma de distancia y peligro que las estándar (`ADR-AUD-006`).',
    ],
    risks: 'Saturar cada tiroteo con música de acción agresiva constante convirtiendo todo enfrentamiento en ruido plano.',
    approvalCriteria: [
      'Legibilidad táctica perfecta del 100% de amenazas en tiroteo múltiple bajo música activa.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-10, GDB-33)', 'PE-AU-1.0 (AU-11, AU-27)'],
    crossReferences: ['SIM-08', 'SIM-34', 'SIM-42'],
  },
  {
    id: 'sim_33',
    number: 33,
    code: 'SIM-33',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la exploración',
    ownerRole: 'Music Director & Principal Sound Designer',
    emotionalIntent:
      'Invitar a detenerse, escuchar pistas del mundo y sentir el viaje por ambas orillas como descubrimiento personal.',
    soughtIdentity:
      'Conversación equilibrada entre paisaje vivo y apariciones breves de música modal luminosa sin prisa.',
    mandatoryPrinciples: [
      'Durante al menos tres cuartos de la exploración libre manda el paisaje orgánico del Estrecho; la música aparece como comentario poético puntual.',
      'Las pistas ambientales interesantes (una radio encendida tras una puerta, un animal herido, un goteo metálico) atraen la atención sin flechas artificiales.',
    ],
    practicalExamples: [
      'Al subir una loma entre pinos y divisar de pronto el perfil de Nueva Ceuta, el viento cede medio paso y entran tres compases de guitarra española y laúd antes de volver al paisaje.',
    ],
    consistencyRules: [
      'Prohibido colocar bucles musicales continuos ininterrumpidos de 3 minutos en exploración abierta.',
    ],
    risks: 'Rellenar cada segundo de caminata con música de ascensor o silencio aburrido sin vida ambiental.',
    approvalCriteria: [
      'Prueba de 30 minutos de paseo libre generando sensación continua de descubrimiento y cero repetición obvia.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-05, GDB-07)', 'PE-AU-1.0 (AU-12)'],
    crossReferences: ['SIM-11', 'SIM-35', 'SIM-40'],
  },
  {
    id: 'sim_34',
    number: 34,
    code: 'SIM-34',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora del peligro',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Despertar el instinto de supervivencia mediante señales físicas creíbles antes del contacto directo.',
    soughtIdentity:
      'Inquietud orgánica: retirada súbita de aves, crujido cercano de metal o grava, respiración que se tensa y trémolo mínimo de cuerda grave.',
    mandatoryPrinciples: [
      'Nunca recurrir a golpes estridentes falsos ("jump scare" sin fuente real) para asustar gratuitamente al jugador.',
      'Todo peligro posee una "antesala acústica" justa que recompensa al jugador atento que escucha el entorno.',
    ],
    practicalExamples: [
      'Antes de ver a un Corredor entre la bruma del Pinar, callan los grillos, cruje una tabla mojada a doce metros y se percibe un jadeo húmedo irregular.',
    ],
    consistencyRules: [
      'La lectura del peligro debe ser honesta y coherente con la línea de amenaza real de `AIManager`.',
    ],
    risks: 'Lanzar alertas musicales de peligro cuando no existe amenaza cercana real generando falsa alarma crónica.',
    approvalCriteria: [
      'Correlación directa verificada entre advertencias acústicas de peligro y estado real de IA hostil.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-21, GDB-33)', 'PE-AU-1.0 (AU-13, AU-26)'],
    crossReferences: ['SIM-17', 'SIM-25', 'SIM-32', 'SIM-41'],
  },
  {
    id: 'sim_35',
    number: 35,
    code: 'SIM-35',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la calma',
    ownerRole: 'Audio Director & Music Director',
    emotionalIntent:
      'Hacer sentir que regresar a un refugio, hoguera o puerto amigo supone un descanso físico genuino para cuerpo y mente.',
    soughtIdentity:
      'Calidez cercana de madera, fuego vivo, murmullo sereno de comunidad, música de refugio en radio baja y piano fieltro o guitarra suave.',
    mandatoryPrinciples: [
      'La calma nunca es fría ni vacía: siempre protege con sonidos familiares y predecibles (agua tranquila, brasas, tetera, radio amiga).',
      'La transición desde el peligro hacia un refugio seguro disuelve lentamente la tensión permitiendo respirar.',
    ],
    practicalExamples: [
      'Sentarse junto a la fogata de Vigía Sur tras escapar de un temporal apaga la agresión del viento tras la lona y deja crepitar la leña junto al acorde tibio de `MOT-02`.',
    ],
    consistencyRules: [
      'Toda música de refugio adquirida en la tienda cumple estrictamente el tono íntimo mediterráneo.',
    ],
    risks: 'Interrumpir la calma del refugio con avisos de HUD estridentes o alarmas de sistema innecesarias.',
    approvalCriteria: [
      'Evaluación subjetiva de testers confirmando descenso real de tensión tras 2 minutos en refugio.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-15)', 'Live Ops v1.2.5 (Música para refugios)', 'PE-AU-1.0 (AU-15, AU-23)'],
    crossReferences: ['SIM-27', 'SIM-33', 'SIM-36', 'SIM-42'],
  },
  {
    id: 'sim_36',
    number: 36,
    code: 'SIM-36',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la esperanza',
    ownerRole: 'Music Director',
    emotionalIntent:
      'Permitir que pequeños triunfos humanos (curar a alguien, encender el faro, reabrir un puerto) brillen con autenticidad conmovedora.',
    soughtIdentity:
      'Luminosidad contenida en modo dórico abierto, entrada de violonchelo cálido o guitarra limpia coincidiendo con aire claro del mar.',
    mandatoryPrinciples: [
      'La esperanza en este universo es adulta y frágil: siempre nace del esfuerzo humano concreto, jamás de pomposidad artificial.',
      'Reserva el uso pleno de armonías mayores o abiertas para momentos ganados narrativamente por el jugador.',
    ],
    practicalExamples: [
      'Cuando vuelve a girar la óptica del Faro de Cabo Negro en M-05, el zumbido noble del motor restaurado se funde con una variación luminosa ascendente del Tema del Estrecho.',
    ],
    consistencyRules: [
      'Prohibido desgastar la firma de la esperanza en misiones secundarias triviales de recolecciones menores.',
    ],
    risks: 'Confundir esperanza con alegría ligera infantil o triunfo épico de película comercial.',
    approvalCriteria: [
      'Aprobación conjunta de Music Director y Narrative Director en los 8 hitos emocionales positivos de campaña.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-21..25)', 'PE-AU-1.0 (AU-07, AU-10)'],
    crossReferences: ['SIM-10', 'SIM-35', 'SIM-38'],
  },
  {
    id: 'sim_37',
    number: 37,
    code: 'SIM-37',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la pérdida',
    ownerRole: 'Audio Director & Music Director',
    emotionalIntent:
      'Honrar el peso moral de cada muerte, traición o comunidad caída sin manipular al jugador con lágrimas baratas.',
    soughtIdentity:
      'Despojamiento acústico extremo: cae la percusión, se apagan las capas medias y queda una única voz instrumental solitaria o el viento cayendo sobre un espacio vacío.',
    mandatoryPrinciples: [
      'Regla de contención ante el dolor: cuanto más dura sea la pérdida narrativa, menos instrumentos suenan.',
      'El silencio posterior a una tragedia (`3 a 6 segundos` sin música ni radio) comunica mucho más que una orquesta entera.',
    ],
    practicalExamples: [
      'Tras tomar una decisión fatal que condena un puesto aliado, la radio `144.8` queda en portadora vacía durante cuatro segundos antes de que entre una sola nota larga de chelo en arco cercano.',
    ],
    consistencyRules: [
      'Jamás reproducir UI sonora festiva ni alertas de recompensa durante los 15 segundos posteriores a una pérdida grave.',
    ],
    risks: 'Inundar escenas luctuosas con violines exagerados o mantener la música de combate tras morir un aliado.',
    approvalCriteria: [
      'Revisión dramática en escenas clave de Actos III, IV y V validando contención y respeto del silencio.',
    ],
    crossBibleAlignment: ['PE-NB-1.0 (NB-24, NB-25, NB-41)', 'PE-AU-1.0 (AU-02, AU-10)'],
    crossReferences: ['SIM-39', 'SIM-40', 'SIM-41'],
  },
  {
    id: 'sim_38',
    number: 38,
    code: 'SIM-38',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la victoria',
    ownerRole: 'Music Director & Principal Sound Designer',
    emotionalIntent:
      'Celebrar la superación de una crisis sin olvidar el desgaste, el humo ni las heridas de la batalla.',
    soughtIdentity:
      'Resolución sobria de tensión hacia calma respirable: baja la adrenalina, se escucha el último eco del entorno asentarse y emerge un motivo sereno de resistencia.',
    mandatoryPrinciples: [
      'Prohibida toda fanfarria triunfalista deportiva o estallido sintético de "nivel superado".',
      'La victoria devuelve el mundo vivo al jugador (vuelve el viento limpio, el mar, las voces aliadas recuperando el aliento).',
    ],
    practicalExamples: [
      'Al liberar un dique en Puerto Bahía, la música de combate se resuelve en una quinta justa abierta de guitarra y chelo mientras se apaga una sirena de alarma lejana.',
    ],
    consistencyRules: [
      'Incluso al completar el Epílogo M-50, la música final suena digna, melancólica y luminosa, nunca triunfante en exceso.',
    ],
    risks: 'Romper la verosimilitud realista con trompetas de victoria arcade.',
    approvalCriteria: [
      'Coherencia emocional total entre victoria jugable y atmósfera post-combate en misiones principales y eventos.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-27)', 'PE-NB-1.0 (NB-25)', 'PE-AU-1.0 (AU-11)'],
    crossReferences: ['SIM-35', 'SIM-36', 'SIM-39'],
  },
  {
    id: 'sim_39',
    number: 39,
    code: 'SIM-39',
    partId: 'sim_part_6_emotions_silence',
    title: 'Firma sonora de la derrota',
    ownerRole: 'Audio Director & Music Director',
    emotionalIntent:
      'Aceptar la caída con seriedad trágica y continuidad atmosférica que invite a intentarlo de nuevo con lucidez.',
    soughtIdentity:
      'Retirada lenta y digna del foco auditivo: los sonidos agudos se filtran como bajo el agua o distancia creciente hasta quedar el pulso grave del mar y una señal de radio intermitente.',
    mandatoryPrinciples: [
      'Cero tonos burlones, cero pitidos electrónicos de fallo y cero cortes secos agresivos salvo impacto mortal directo.',
      'La pantalla de derrota (`GAME_OVER`) mantiene un colchón salino mínimo que recuerda que el Estrecho sigue ahí esperando.',
    ],
    practicalExamples: [
      'Al caer derrotado en el agua del Estrecho, los disparos en cubierta se vuelven sordos y graves bajo la superficie mientras un acorde menor sin resolver acompaña el fundido.',
    ],
    consistencyRules: [
      'El timbre de derrota nunca resulta molesto o humillante tras diez intentos seguidos en dificultad alta.',
    ],
    risks: 'Irritar al jugador con jingles de derrota agresivos o cortes bruscos que parezcan fallos de audio.',
    approvalCriteria: [
      'Validación tras repeticiones sucesivas en pruebas de combate difícil sin frustración sonora.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-09)', 'PE-AU-1.0 (AU-02, AU-10)'],
    crossReferences: ['SIM-37', 'SIM-38', 'SIM-40'],
  },
  {
    id: 'sim_40',
    number: 40,
    code: 'SIM-40',
    partId: 'sim_part_6_emotions_silence',
    title: 'Reglas para el silencio',
    ownerRole: 'Audio Director & Creative Director',
    emotionalIntent:
      'Devolver al silencio su rango de instrumento expresivo supremo para dar contraste, alivio, sospecha y belleza al mundo.',
    soughtIdentity:
      'Tres niveles oficiales de silencio: Silencio Musical (solo mundo), Silencio Ecológico (antesala de peligro) y Silencio Dramático (contención tras shock o pérdida).',
    mandatoryPrinciples: [
      'Regla de oro: nunca confundir silencio dramático con mutismo técnico muerto; siempre permanece un hilo mínimo de realidad física (aliento, aire, puerto distante).',
      'Por cada minuto de música intensa en campaña debe garantizarse un margen equivalente de respiración ambiental sin partitura.',
      'Cuando el silencio ecológico detiene cigarras, aves y murmullos humanos, el jugador debe sentir el aviso en la nuca.',
    ],
    practicalExamples: [
      'Tras una explosión muy cercana en un búnker, el mundo entra brevemente en silencio amortiguado donde solo sobrevive un pulso lejano del propio corazón y polvo cayendo del techo.',
    ],
    consistencyRules: [
      'Ningún productor o diseñador puede pedir "rellenar con música" un tramo diseñado intencionalmente para el silencio.',
    ],
    risks: 'Miedo al silencio por parte del equipo ("parece vacío, pon algo") que termina destruyendo todo el rango dinámico emocional.',
    approvalCriteria: [
      'Auditoría de curvas de actividad musical asegurando pausas limpias en todos los biomas y actos.',
    ],
    crossBibleAlignment: ['PE-AU-1.0 (AU-02 · El silencio también comunica)', 'PE-NB-1.0 (NB-41)'],
    crossReferences: ['SIM-04', 'SIM-34', 'SIM-37', 'SIM-41'],
    diagramAscii: `[ RUIDO CONSTANTE = FATIGA E INDIFERENCIA ]\n          vs.\n[ AIRE AMBIENTAL ] ---> [ SILENCIO ECOLÓGICO ] ---> [ IMPACTO / REVELACIÓN ] ---> [ SILENCIO DRAMÁTICO ]`,
  },
  {
    id: 'sim_41',
    number: 41,
    code: 'SIM-41',
    partId: 'sim_part_6_emotions_silence',
    title: 'Psicología del sonido',
    ownerRole: 'Audio Director & Principal Sound Designer',
    emotionalIntent:
      'Comprender cómo el oído humano interpreta distancia, intimidad, amenaza y memoria para dirigir la emoción sin trucos baratos.',
    soughtIdentity:
      'Diseño psicoacústico honesto basado en proximidad física, contraste espectral y anticipación consciente.',
    mandatoryPrinciples: [
      'Cercanía = intimidad y vulnerabilidad (respiración, ropa, madera crujiendo al oído); Distancia = destino y mundo vasto (sirenas, viento, campanas).',
      'La fatiga auditiva destruye la inmersión: alternar densidades y evitar agudos estridentes prolongados preserva la sensibilidad del jugador durante sesiones de horas.',
    ],
    practicalExamples: [
      'Hacer audible el leve temblor en la respiración del protagonista cuando baja su resistencia o sube la infección comunica vulnerabilidad física mucho mejor que una alarma de pitidos.',
    ],
    consistencyRules: [
      'Toda decisión de diseño sonoro debe responder qué siente el jugador antes de explicar qué efecto suena.',
    ],
    risks: 'Competir por volumen entre música, clima, radio y armas hasta insensibilizar al oyente.',
    approvalCriteria: [
      'Sesión continua de 90 minutos sin fatiga auditiva reportada por el grupo de prueba.',
    ],
    crossBibleAlignment: ['PE-GDB-1.0 (GDB-08, GDB-33)', 'PE-AU-1.0 (AU-03, AU-30)'],
    crossReferences: ['SIM-04', 'SIM-34', 'SIM-40', 'SIM-42'],
  },
  {
    id: 'sim_42',
    number: 42,
    code: 'SIM-42',
    partId: 'sim_part_6_emotions_silence',
    title: 'Emociones que debe transmitir cada familia sonora',
    ownerRole: 'Audio Director & Brand Audio Director',
    emotionalIntent:
      'Asegurar que cada grupo de sonidos actúe al unísono hacia un mismo propósito sentimental y narrativo.',
    soughtIdentity:
      'Correspondencia exacta recogida en `EMOTIONAL_SOUND_FAMILIES` entre fuente material y respuesta afectiva del jugador.',
    mandatoryPrinciples: [
      'Mar = permanencia y vastedad; Viento = inquietud o libertad; Madera/Cuerda = calor humano; Hierro/Acero = autoridad o desgaste; Radio/VHF = conexión frágil entre sobrevivientes.',
      'Cuando dos familias chocan (por ejemplo acero militar entrando en una plaza de madera y voces), ese contraste físico narra automáticamente el conflicto sin diálogos.',
    ],
    practicalExamples: [
      'La llegada nocturna de una patrullera metálica con foco rompe acústicamente el murmullo de remo y madera de una cala pesquera de la Cofradía.',
    ],
    consistencyRules: [
      'Prohibido usar sonidos asignados a la familia de Autoridad/Amenaza para ilustrar espacios de refugio amigo sin motivo argumental.',
    ],
    risks: 'Mezclar materiales de forma arbitraria anulando el código afectivo compartido por el equipo.',
    approvalCriteria: [
      'Revisión de paleta afectiva completa antes de aprobar cada nuevo capítulo o bioma.',
    ],
    crossBibleAlignment: ['PE-AB-1.0 (AB-06)', 'PE-NB-1.0 (NB-16)', 'PE-AU-1.0 (AU-04, AU-05)'],
    crossReferences: ['SIM-05', 'SIM-15', 'SIM-32', 'SIM-41'],
  },
  {
    id: 'sim_43',
    number: 43,
    code: 'SIM-43',
    partId: 'sim_part_7_longevity_brand',
    title: 'Consistencia acústica durante cinco años de Live Operations',
    ownerRole: 'Audio Director & Live Ops Music Lead',
    emotionalIntent:
      'Garantizar que un jugador que regrese en el Año 5 reconozca inmediatamente el mismo universo sonoro que amó el primer día.',
    soughtIdentity:
      'Continuidad estilística transversal a lo largo de Gibraltar (Año 1), Aeropuerto (Año 2), Las Islas (Año 3), La Sierra (Año 4) y Convergencia (Año 5).',
    mandatoryPrinciples: [
      'Toda expansión anual integra su nuevo paisaje bajo las mismas leyes de la Trinidad Sonora (`SIM-01`) e instrumentación nuclear (`SIM-06`).',
      'Las voces de facciones, armas, embarcaciones y la emisora `144.8 MHz` conservan continuidad histórica: la radio envejece y suma memoria, nunca reinicia su estilo.',
    ],
    practicalExamples: [
      'En Año 4 (La Sierra), aunque aparecen torrentes de montaña, madera forjada y cencerros, el tema territorial dialoga armónicamente con `MOT-01` mediante la misma guitarra apagada y flauta de caña.',
    ],
    consistencyRules: [
      'Los equipos externos contratados para contenido post-lanzamiento reciben este Manual como cláusula contractual obligatoria.',
    ],
    risks: 'Desviación gradual ("aesthetic drift") tras rotaciones de compositores y diseñadores durante cinco años.',
    approvalCriteria: [
      'Auditoria anual de marca comparando muestras del Año 1 y Año 5 bajo la prueba ciega de cinco minutos.',
    ],
    crossBibleAlignment: ['Live Ops v1.2.5 (Roadmap 5 Años)', 'PE-NB-1.0 (NB-47)', 'PE-AU-1.0 (AU-48)'],
    crossReferences: ['SIM-01', 'SIM-18', 'SIM-44', 'SIM-46'],
  },
  {
    id: 'sim_44',
    number: 44,
    code: 'SIM-44',
    partId: 'sim_part_7_longevity_brand',
    title: 'Evolución controlada de la identidad sonora',
    ownerRole: 'Audio Director & Creative Director',
    emotionalIntent:
      'Permitir que el universo madure y respire durante una década completa sin quedar fosilizado ni traicionar sus cimientos.',
    soughtIdentity:
      'Crecimiento orgánico mediante "ramas nuevas sobre tronco firme": nuevos timbres regionales permitidos solo si conversan con la paleta fundacional.',
    mandatoryPrinciples: [
      'Regla 80/20 de evolución: al menos un 80% de cada obra o expansión nueva respeta íntegramente el canon fundacional; hasta un 20% puede introducir matices inéditos propios del nuevo territorio o momento histórico.',
      'Solo se introducen variaciones armónicas o tecnológicas cuando la sociedad del Estrecho evoluciona narrativamente (reconstrucción de talleres en Año 4–5).',
    ],
    practicalExamples: [
      'En Año 2 (Aeropuerto), los radares del Consorcio aportan ese 20% de síntesis estrecha fría, siempre contrastada por el 80% de viento real, chapa de hangar y guitarra humana.',
    ],
    consistencyRules: [
      'Toda ampliación superior al 20% de novedad tímbrica exige dictamen formal en Comité de Revisión de Biblias.',
    ],
    risks: 'Congelar el sonido hasta volverlo repetitivo tras cinco años o romperlo de golpe buscando novedad artificial.',
    approvalCriteria: [
      'Validación de proporción 80/20 en cada hito anual previo a producción.',
    ],
    crossBibleAlignment: ['PE-MI-1.0 (Reglas 1–4)', 'PE-NB-1.0 (NB-47)', 'PE-AU-1.0 (AU-48)'],
    crossReferences: ['SIM-06', 'SIM-08', 'SIM-43', 'SIM-46'],
  },
];
