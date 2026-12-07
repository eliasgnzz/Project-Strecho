import { NarrativeBibleChapter } from './types';

export const NB_CHAPTERS_PART_3: readonly NarrativeBibleChapter[] = [
  {
    id: 'nb_25',
    number: 25,
    code: 'NB-25',
    partId: 'nb_part_6_emergent_lore',
    title: 'Narrativa emergente en mundo abierto',
    ownerRole: 'Narrative Director & Systems Designer',
    narrativeIntent:
      'Hacer que la colisión orgánica entre clima, ciclo día/noche, IA territorial, facciones y jugadores genere historias únicas jamás escritas literalmente en un guion, convirtiendo cada incursión en una anécdota memorable.',
    objectives: [
      'Acoplar sistemas sistémicos (`AIManager`, `FactionEconomyManager`, `WeatherManager`) para producir cadenas causa-efecto comprensibles.',
      'Permitir que patrullas de la Guardia y saqueadores del Cartel disputen suministros y reaccionen ante hordas atraídas por disparos del jugador.',
    ],
    mandatoryRules: [
      'La narrativa emergente debe seguir reglas causales transparentes; el jugador siempre entiende por qué apareció una manada o por qué cambió una patrulla.',
    ],
    qualityStandards: [
      'Diario de Sesión / Barks contextuales que reconocen hitos emergentes recientes sin saturar la pantalla.',
    ],
    practicalExamples: [
      'Un jugador dispara en la niebla contra un camión del Cartel; el estruendo (`combat:noise_emitted`) atrae a un Coloso cercano, obligando al Cartel y al jugador a huir o disparar al enemigo común.',
    ],
    gameplayImpact:
      'Multiplica la rejugabilidad y crea momentos compartibles entre amigos en cooperativo (`GDB-02`, `GDB-28`, `GDB-37`).',
    technicalImpact:
      'Depende totalmente de la comunicación desacoplada por `EventBus` entre sistemas de dominio (`TB-10`, `TB-16`).',
    artisticImpact:
      'Requiere señales audibles y visuales claras de estado de alerta y peligro (`AB-28`, `AB-40`, `AB-41`).',
    gdbRelation: 'Materializa el pilar "Sistemas que interactúan entre sí" de `GDB-02` y `GDB-24`.',
    tbRelation: 'Ejecutado vía `EventBus` en `TB-10` y `TB-16`.',
    abRelation: 'Se expresa en lenguaje corporal e iluminación de combate (`AB-40`, `AB-41`).',
    gdbDependencies: ['GDB-02', 'GDB-24', 'GDB-28', 'GDB-37'],
    tbDependencies: ['TB-10', 'TB-16'],
    abDependencies: ['AB-28', 'AB-40', 'AB-41'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: colisiones caóticas simultáneas cerca de cinemáticas de misión. Mitigación: ventana de exclusión alrededor de diálogos críticos.',
    approvalCriteria: [
      'Pruebas de campo confirman cadenas causales legibles vía `EventBus` sin ruido gratuito.',
    ],
    crossReferences: ['NB-24', 'NB-26', 'NB-35'],
  },
  {
    id: 'nb_26',
    number: 26,
    code: 'NB-26',
    partId: 'nb_part_6_emergent_lore',
    title: 'Historias ambientales',
    ownerRole: 'Worldbuilding Director & Environment Art Director',
    narrativeIntent:
      'Hacer cumplir estrictamente el principio "El entorno también narra": construir viñetas silenciosas con mobiliario, cadáveres, pintadas, equipaje y daños estructurales que revelan tragedias o victorias pasadas sin una sola línea de texto UI.',
    objectives: [
      'Diseñar cada edificio abandonado, vehículo varado y cala como una micro-escena congelada en el tiempo con sentido lógico.',
      'Permitir que el jugador deduzca peligros cercanos (marcas de arañazos, esporas en rejillas, casquillos frescos) observando el espacio.',
    ],
    mandatoryRules: [
      'Prohibido colocar esqueletos o manchas de sangre al azar como decoración vacía; toda escena ambiental debe responder al "¿qué pasó aquí cinco minutos antes de quedar abandonado?".',
    ],
    qualityStandards: [
      'Mínimo 2 micro-historias ambientales deliberadas por cada sector POI y cruce principal.',
    ],
    practicalExamples: [
      'En una azotea de Nueva Ceuta, dos sillas apuntan al mar junto a prismáticos caídos, tazas secas y una sábana colgada con las palabras pintadas "SIGUEN EN EL MUELLE 2", explicando sin texto dónde buscar supervivientes.',
    ],
    gameplayImpact:
      'Guía al jugador hacia botín oculto, rutas seguras de escalada y trampas biológicas (`GDB-09`, `GDB-10`).',
    technicalImpact:
      'Implementado mediante conjuntos de props fusionados optimizados (`AB-35`, `TB-30`).',
    artisticImpact:
      'Trabajo conjunto estrecho con `AB-11` (Tratamiento de superficies), `AB-34` (Interiores) y `AB-35` (Props).',
    gdbRelation: 'Recompensa exploración visual en `GDB-09`.',
    tbRelation: 'Optimizado mediante prefetch y fusión de props (`TB-12`, `TB-30`).',
    abRelation: 'Ejecución visual directa de `AB-11`, `AB-34` y `AB-35`.',
    gdbDependencies: ['GDB-08', 'GDB-09', 'GDB-10'],
    tbDependencies: ['TB-12', 'TB-30'],
    abDependencies: ['AB-11', 'AB-34', 'AB-35'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'Level Design'],
    risks: 'Riesgo: exceso de props narrativos sueltos que penalicen draw calls en móviles. Mitigación: agrupación estática y presupuestos de `TB-30`/`AB-35`.',
    approvalCriteria: [
      'Cada sector POI supera paseo de lectura ambiental sin texto UI por Art y Narrative Leads.',
    ],
    crossReferences: ['NB-27', 'NB-28', 'NB-32'],
  },
  {
    id: 'nb_27',
    number: 27,
    code: 'NB-27',
    partId: 'nb_part_6_emergent_lore',
    title: 'Lore oculto',
    ownerRole: 'Worldbuilding Director',
    narrativeIntent:
      'Esconder capas profundas de conspiración logística, secretos previos al incidente de 2023 y verdades incómodas sobre el Consorcio y los Vigilantes para quienes investigan más allá del camino obvio.',
    objectives: [
      'Recompensar la exploración arriesgada (túneles inundados, pecios, acantilados remotos) con revelaciones que recontextualizan lo que cuentan los líderes de facción.',
    ],
    mandatoryRules: [
      'El lore oculto nunca contradice la historia principal, sino que ilumina sus zonas grises y demuestra que ningún bando cuenta toda la verdad.',
    ],
    qualityStandards: [
      'Toda revelación secreta importante requiere al menos 2 pistas dispersas que el jugador conecta en su Códice.',
    ],
    practicalExamples: [
      'Cruzando los manifiestos aduaneros de `Muelle 4` con una caja fuerte sumergida cerca de Cabo Negro, el jugador descubre que el buque siniestrado de 2024 llevaba un doble código de carga autorizado por un comité mixto del Aeropuerto y Gibraltar.',
    ],
    gameplayImpact:
      'Desbloquea opciones de diálogo exclusivas ("Sé lo que autorizaron en Muelle 4") ante Varga, Galván y Vance-Kerr (`GDB-09`, `GDB-23`).',
    technicalImpact:
      'Flags de conocimiento registrados en `QuestManager`/`SaveManager` (`TB-14`, `TB-18`).',
    artisticImpact:
      'Ubicado en zonas ocultas diseñadas con iluminación guía sutil (`AB-24`, `AB-33`).',
    gdbRelation: 'Cumple "la exploración recompensa con información" (`GDB-09`, `GDB-37`).',
    tbRelation: 'Persistido en Códice e `ISaveable` (`TB-14`, `TB-15`).',
    abRelation: 'Requiere micro-entornos cuidados (`AB-24`, `AB-34`).',
    gdbDependencies: ['GDB-09', 'GDB-23', 'GDB-37'],
    tbDependencies: ['TB-14', 'TB-15', 'TB-18'],
    abDependencies: ['AB-24', 'AB-34'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'Localization'],
    risks: 'Riesgo: lore secreto tan críptico que resulte incomprensible o irrelevante. Mitigación: mínimo 2 pistas convergentes y desbloqueo de opciones reales de diálogo.',
    approvalCriteria: [
      'Playtests confirman comprensión de pistas cruzadas sin depender de wikis externas.',
    ],
    crossReferences: ['NB-07', 'NB-28', 'NB-29', 'NB-34'],
  },
  {
    id: 'nb_28',
    number: 28,
    code: 'NB-28',
    partId: 'nb_part_6_emergent_lore',
    title: 'Documentos coleccionables',
    ownerRole: 'Lead Writer & Lore Editor',
    narrativeIntent:
      'Diseñar cartas, diarios clínicos, órdenes militares, albaranes portuarios y panfletos como textos breves, realistas y adictivos que expanden el mundo sin interrumpir el ritmo.',
    objectives: [
      'Mantener cada documento por debajo de 180–240 palabras, escrito en voz auténtica de su autor (lenguaje técnico médico, jerga portuaria, carta íntima familiar).',
      'Conectar directamente los archivos nuevos con `STORY_LORE_ENTRIES` (`lore_01`, `lore_02`, `lore_03`) ya registrados en `DataManager`.',
    ],
    mandatoryRules: [
      'Prohibido el "síndrome del diario conveniente": nadie escribe un monólogo expositivo explicando la trama entera antes de morir; las notas reflejan urgencia, facturas, dosis médicas o despedidas reales.',
      'Todo texto se presenta tipográficamente limpio conforme a `AB-39` y escalable según accesibilidad `GDB-35`.',
    ],
    qualityStandards: [
      '100% de documentos etiquetados con código `LORE_<Region>_<Num>`, fecha temporal (`NB-06`) y autor verificable.',
    ],
    practicalExamples: [
      '"Recibo de Varadero Nº 412": lista manuscrita de piezas de motor cedidas a Lucas Ferrer con una nota al margen pidiéndole que no cruce el Puente de noche porque "el Práctico ha puesto perros y focos nuevos".',
    ],
    gameplayImpact:
      'Muchos documentos incluyen códigos de taquillas, ubicaciones de escondites o pistas de vulnerabilidad de enemigos (`GDB-09`, `GDB-13`).',
    technicalImpact:
      'Almacenados en tabla `story_lore` de `DataManager` y desbloqueo incremental en `SaveManager` (`TB-14`, `TB-15`).',
    artisticImpact:
      'Objetos físicos en mesa respetan formato visual legible de `AB-33` y tipografía UI `AB-39`.',
    gdbRelation: 'Directamente integrado en `GDB-09` y `GDB-35`.',
    tbRelation: 'Extiende `story_lore` en `DataManager` (`TB-15`, `TB-18`).',
    abRelation: 'Usa tipografía UI/SDF legible (`AB-37`, `AB-39`).',
    gdbDependencies: ['GDB-09', 'GDB-26', 'GDB-35'],
    tbDependencies: ['TB-14', 'TB-15', 'TB-18'],
    abDependencies: ['AB-33', 'AB-37', 'AB-39'],
    affectedBiblesOnChange: ['Localization', 'PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Riesgo: muros interminables de texto que el jugador cierra sin leer. Mitigación: límite estricto de 180–240 palabras y utilidad práctica in-game.',
    approvalCriteria: [
      'Todos los archivos `LORE_*` cumplen formato de fecha, longitud máxima y tipografía `AB-39`.',
    ],
    crossReferences: ['NB-06', 'NB-27', 'NB-29'],
  },
  {
    id: 'nb_29',
    number: 29,
    code: 'NB-29',
    partId: 'nb_part_6_emergent_lore',
    title: 'Grabaciones',
    ownerRole: 'Narrative Designer & Audio Director',
    narrativeIntent:
      'Utilizar grabaciones de audio encontradas en cajas negras navales, dictáfonos clínicos y terminales portátiles para escuchar voces del pasado mientras el jugador sigue moviéndose libremente por el mundo.',
    objectives: [
      'Permitir reproducción en segundo plano sin congelar al jugador ni forzar pantallas modales mientras explora zonas peligrosas.',
      'Transmitir emoción íntima mediante ruido ambiental real de fondo (oleaje, sirenas lejanas, estática de radio, respiración agitada).',
    ],
    mandatoryRules: [
      'Duración ideal entre 25 y 55 segundos; cero monólogos interminables de 4 minutos.',
      'Subtítulos obligatorios con identificación de hablante y volumen balanceado sobre combate (`GDB-33`, `GDB-35`).',
    ],
    qualityStandards: [
      'Diseño sonoro diegético grabado con textura de micrófono real (walkie-talkie VHF, grabadora médica, grabadora de puente de mando).',
    ],
    practicalExamples: [
      'La grabación "Última Llamada del Estrella del Sur" deja escuchar al capitán comunicando pérdida de visibilidad en `144.8 MHz` mientras se oye el impacto contra la boya norte y el corte brusco de transmisión.',
    ],
    gameplayImpact:
      'Mantiene al jugador alerta escuchando el entorno mientras absorbe historia clave (`GDB-06`, `GDB-33`).',
    technicalImpact:
      'Gestionado por canales de voz prioritarios en `AudioManager` con streaming comprimido Vorbis/Opus (`TB-31`, `TB-30`).',
    artisticImpact:
      'Los dictáfonos/radios en el mundo muestran LED ámbar parpadeante discreto legible en sombra (`AB-33`).',
    gdbRelation: 'Alineado con audio diegético `GDB-33` y accesibilidad `GDB-35`.',
    tbRelation: 'Streaming y prioridades en `TB-31`.',
    abRelation: 'Diseño de prop interactivo en `AB-33`.',
    gdbDependencies: ['GDB-06', 'GDB-33', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-31'],
    abDependencies: ['AB-33', 'AB-37'],
    affectedBiblesOnChange: ['Audio/VO', 'Localization', 'PE-TB-1.0'],
    risks: 'Riesgo: solapamiento de audio logs con conversaciones activas o disparos. Mitigación: cola prioritaria en `AudioManager` y pausa segura al iniciar diálogo.',
    approvalCriteria: [
      'Subtitulado completo, duración <55s y mezcla clara validada en altavoces de móvil.',
    ],
    crossReferences: ['NB-28', 'NB-30', 'NB-43'],
  },
  {
    id: 'nb_30',
    number: 30,
    code: 'NB-30',
    partId: 'nb_part_6_emergent_lore',
    title: 'Emisiones de radio',
    ownerRole: 'Lead Writer & Audio Director',
    narrativeIntent:
      'Convertir la red de radio del Estrecho (canal de socorro `144.8 MHz`, Radio Libre Nueva Ceuta, Boletín Portuario de la Guardia y Frecuencia Pirata de la Bruma) en la arteria viva que narra el pulso del mundo en tiempo real mientras conduces o navegas.',
    objectives: [
      'Hacer que la radio reaccione a tus acciones recientes (ej. tras reactivar Cabo Negro o resolver una crisis en Puerto Bahía, los locutores debaten sobre ello desde perspectivas distintas).',
      'Integrar alertas de clima real (`Temporal de Levante`), noticias de precios comerciales y piezas musicales de época/regionales.',
    ],
    mandatoryRules: [
      'Cualquier emisora tiene al menos dos puntos de vista sesgados sobre un mismo hecho para reforzar la ambigüedad moral (`NB-02`).',
      'Silenciamiento automático o atenuación inmediata cuando comienza un diálogo presencial de misión o chat de proximidad activo (`GDB-32`, `TB-33`).',
    ],
    qualityStandards: [
      'Banco modular de boletines cortos (15–30s) rotados con cooldown estricto para no repetir la misma cuña en menos de 45 minutos.',
    ],
    practicalExamples: [
      'Tras entregar las baterías en `M-20` a Nueva Ceuta, el Boletín de la Guardia critica la "irresponsabilidad civil al desproteger radares", mientras Radio Libre Nueva Ceuta celebra el encendido de los quirófanos de noche.',
    ],
    gameplayImpact:
      'Advierte cambios de clima, eventos mundiales y fluctuaciones económicas sin mirar tablas de sistema (`GDB-14`, `GDB-20`, `GDB-29`).',
    technicalImpact:
      'Suscriptor directo de `EventBus` (`quest:completed`, `weather:changed`, `liveops:world_event_changed`) dentro de `AudioManager` (`TB-10`, `TB-31`).',
    artisticImpact:
      'Dial discreto en HUD de vehículos/barcos y radios físicas en refugios (`AB-31`, `AB-34`, `AB-37`).',
    gdbRelation: 'Conecta `GDB-18`, `GDB-19`, `GDB-20`, `GDB-29` y `GDB-33`.',
    tbRelation: 'Enrutado por eventos en `TB-10`, `TB-31` y `TB-38`.',
    abRelation: 'Reflejado en receptores físicos e interfaz vehicular (`AB-31`, `AB-34`).',
    gdbDependencies: ['GDB-14', 'GDB-18', 'GDB-19', 'GDB-20', 'GDB-29', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-31', 'TB-38'],
    abDependencies: ['AB-31', 'AB-34', 'AB-37'],
    affectedBiblesOnChange: ['Audio/VO', 'Live Ops v1.2.5', 'Localization'],
    risks: 'Riesgo: repetición molesta de los mismos boletines de radio cada 5 minutos. Mitigación: cooldown mínimo de 45 min y variación por evento/clima.',
    approvalCriteria: [
      'Pruebas de conducción/navegación de 2 horas sin repetición temprana de cuñas radiofónicas.',
    ],
    crossReferences: ['NB-29', 'NB-31', 'NB-37', 'NB-38'],
  },
  {
    id: 'nb_31',
    number: 31,
    code: 'NB-31',
    partId: 'nb_part_6_emergent_lore',
    title: 'Noticias del mundo',
    ownerRole: 'Worldbuilding Director & Live Ops Narrative Lead',
    narrativeIntent:
      'Mantener tablones comunitarios físicos en plazas/muelles y un boletín editorial ligero en refugios ("Crónica del Estrecho") que documenten el avance de temporadas, eventos mundiales y grandes logros cooperativos de la comunidad.',
    objectives: [
      'Mostrar que el mundo tiene memoria colectiva: cambios de precios, llegadas de convoyes, fechas del Carnaval o alertas sanitarias quedan escritas en tablones.',
    ],
    mandatoryRules: [
      'Cero lenguaje corporativo o de marketing tipo "Parche 1.4 ¡Compra ya!"; las noticias se redactan dentro del universo ("Aviso de Capitanía: Llegada del Temporal del Este").',
    ],
    qualityStandards: [
      'Actualización sincronizada con el calendario anual de 12 meses de `LiveOpsManager`.',
    ],
    practicalExamples: [
      'Durante `Festival del Puerto`, los tablones de Puerto Bahía anuncian exención temporal de tasas en muelle 2 y regata simbólica de armadores.',
    ],
    gameplayImpact:
      'Comunica visualmente rotaciones semanales, desafíos del Pase del Estrecho y eventos mundiales de forma inmersiva (`GDB-29`, `GDB-38`).',
    technicalImpact:
      'Textos remotos descargados y cacheados vía CDN de `LiveOpsManager` (`TB-34`, `TB-38`).',
    artisticImpact:
      'Presentación tipográfica impresa/tablón en mundo y UI editorial en refugio (`AB-36`, `AB-37`, `AB-39`).',
    gdbRelation: 'Da coherencia diegética a `GDB-29`, `GDB-38` y `GDB-39`.',
    tbRelation: 'Desplegado mediante configuración remota Live Ops (`TB-38`).',
    abRelation: 'Alineado con señalética y UI editorial (`AB-36`, `AB-37`, `AB-39`).',
    gdbDependencies: ['GDB-29', 'GDB-38', 'GDB-39'],
    tbDependencies: ['TB-34', 'TB-38'],
    abDependencies: ['AB-36', 'AB-37', 'AB-39'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'Localization'],
    risks: 'Riesgo: tablones desactualizados tras concluir un evento mundial o lenguaje publicitario meta-juego. Mitigación: plantillas diegéticas y expiración automática por calendario CDN.',
    approvalCriteria: [
      'Sincronización 100% verificada con las rotaciones mensuales de `LiveOpsManager`.',
    ],
    crossReferences: ['NB-30', 'NB-37', 'NB-38'],
  },
  {
    id: 'nb_32',
    number: 32,
    code: 'NB-32',
    partId: 'nb_part_6_emergent_lore',
    title: 'Conversaciones entre NPC',
    ownerRole: 'Lead Writer & AI Narrative Designer',
    narrativeIntent:
      'Dar vida cotidiana a puertos, mercados y patrullas mediante diálogos ambientales espontáneos entre dos o más NPCs que reaccionan al clima, la hora, la economía y las acciones recientes del jugador.',
    objectives: [
      'Hacer sentir al jugador que escucha conversaciones privadas reales al pasar por un callejón o esperar junto a una fogata.',
      'Transmitir pistas útiles de juego (dónde hay más chatarra hoy, qué puente está cortado) a través del chisme urbano natural.',
    ],
    mandatoryRules: [
      'Las conversaciones ambientales nunca se activan sobre el jugador ni interrumpen diálogos principales.',
      'Máximo 1 conversación activa audible dentro de un radio de 20 metros para evitar cacofonía.',
    ],
    qualityStandards: [
      'Escritura natural con interrupciones, silencios creíbles y variaciones según reputación local del jugador.',
    ],
    practicalExamples: [
      'Dos centinelas de la Guardia en Puerto Bahía comentan en voz baja: "Dicen que el forastero que volvió de Cabo Negro trajo piezas nuevas para el faro" / "Mientras no las venda al Cartel, por mí que encienda el puerto entero".',
    ],
    gameplayImpact:
      'Refleja en tiempo real cómo percibe la calle tu reputación (`GDB-23`, `GDB-25`) y da pistas orgánicas de exploración (`GDB-09`).',
    technicalImpact:
      'Sistema de Barks/Ambient Conversations en `AIManager` sujeto a presupuesto de voces simultáneas en móvil (`TB-17`, `TB-31`).',
    artisticImpact:
      'Sincronizado con gestos casuales de espera y contacto visual en `AB-27` y `AB-40`.',
    gdbRelation: 'Enriquece `GDB-09`, `GDB-23` y `GDB-25`.',
    tbRelation: 'Gestionado por `TB-17` y `TB-31`.',
    abRelation: 'Apoyado en gestualidad cotidiana de `AB-27` y `AB-40`.',
    gdbDependencies: ['GDB-09', 'GDB-23', 'GDB-25'],
    tbDependencies: ['TB-17', 'TB-31'],
    abDependencies: ['AB-27', 'AB-40'],
    affectedBiblesOnChange: ['Audio/VO', 'Localization'],
    risks: 'Riesgo: saturación sonora de múltiples NPCs hablando a la vez en mercados concurridos. Mitigación: límite estricto de 1 diálogo ambiental por radio de 20 metros.',
    approvalCriteria: [
      'Aprobación acústica y de escritura natural tras pase por Puerto Bahía y Nueva Ceuta.',
    ],
    crossReferences: ['NB-16', 'NB-26', 'NB-33', 'NB-40'],
  },
  {
    id: 'nb_33',
    number: 33,
    code: 'NB-33',
    partId: 'nb_part_7_consequences_mp',
    title: 'Sistema de reputación narrativa',
    ownerRole: 'Principal Quest Designer & Systems Designer',
    narrativeIntent:
      'Ir más allá de una simple barra numérica de afinidad: traducir el historial moral y reputacional del jugador en cómo lo nombran, qué secretos le confían, qué puertas le abren y qué favores o emboscadas recibe en cada orilla.',
    objectives: [
      'Vincular las métricas de `FactionEconomyManager` con estados cualitativos narrativos ("Sospechoso", "Conocido", "Fiable", "Respetado", "Veto de Orilla").',
      'Asegurar que ayudar a una facción no bloquee artificialmente toda la campaña principal, pero sí cambie drásticamente el tono y el coste de negociar con sus rivales.',
    ],
    mandatoryRules: [
      'La reputación se gana y se pierde por hechos concretos visibles; los NPCs explican explícitamente por qué confían o recelan de ti.',
    ],
    qualityStandards: [
      'Cada rango de reputación modifica saludos de guardias, opciones de persuasión en misiones y comentarios en radio.',
    ],
    practicalExamples: [
      'Con reputación alta en la Hermandad pero hostil en la Guardia, al entrar en Puerto Bahía los centinelas te cachean verbalmente y te suben aranceles, pero el dispensario civil te deja pasar por la puerta trasera.',
    ],
    gameplayImpact:
      'Acoplado directamente a descuentos/recargos comerciales y accesos a misiones secundarias (`GDB-14`, `GDB-15`, `GDB-25`).',
    technicalImpact:
      'Lectura directa de `FactionStanding` en `FactionEconomyManager` sin duplicar estado (`TB-20`).',
    artisticImpact:
      'Emblemas y marcas de estatus visibles en el perfil y animaciones de saludo NPC (`AB-28`, `AB-40`).',
    gdbRelation: 'Conecta directamente `GDB-14`, `GDB-15` y `GDB-25`.',
    tbRelation: 'Consume estado de `TB-20` y dispara condiciones en `TB-18`.',
    abRelation: 'Reflejado en UI de facciones y lenguaje corporal NPC (`AB-37`, `AB-40`).',
    gdbDependencies: ['GDB-14', 'GDB-15', 'GDB-25'],
    tbDependencies: ['TB-18', 'TB-20'],
    abDependencies: ['AB-28', 'AB-37', 'AB-40'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: bloqueo total de la trama si un jugador enfada simultáneamente a todas las facciones. Mitigación: salvoconductos temporales y rutas de redención costosas.',
    approvalCriteria: [
      'Matriz reputación-diálogo verificada en extremos negativos y positivos sin soft-locks.',
    ],
    crossReferences: ['NB-13', 'NB-14', 'NB-34'],
  },
  {
    id: 'nb_34',
    number: 34,
    code: 'NB-34',
    partId: 'nb_part_7_consequences_mp',
    title: 'Consecuencias de las decisiones',
    ownerRole: 'Narrative Director & Principal Quest Designer',
    narrativeIntent:
      'Hacer cumplir la regla "Toda decisión tiene consecuencias": cada elección clave deja rastro tangible a corto, medio y largo plazo en personajes vivos, geografía local, precios y epílogos.',
    objectives: [
      'Evitar la falsa ilusión de elección ("respondes A o B y el NPC responde lo mismo").',
      'Diseñar consecuencias en 3 horizontes: Inmediata (escena), Regional (Acto siguiente) y Mundial (final y Live Ops).',
    ],
    mandatoryRules: [
      'Ningún personaje que pueda morir o desaparecer por decisión del jugador puede reaparecer en escenas futuras sin explicar o respetar su estado.',
      'Las consecuencias nunca castigan bloqueando la progresión completa de la partida ("soft-lock"); siempre existe una ruta alternativa más costosa o difícil.',
    ],
    qualityStandards: [
      'Matriz verificada en QA con mínimo 6 permutaciones mayores probadas de principio a fin.',
    ],
    practicalExamples: [
      'Si en `M-39` sacrificas el viejo barco escuela para taponar la cala de Cabo Negro, en el Acto V el muelle muestra permanentemente el casco varado como rompeolas cubierto de balizas ámbar y un nuevo acceso peatonal.',
    ],
    gameplayImpact:
      'Fomenta múltiples partidas (`GDB-37`) y debates reales entre jugadores comparando el estado de sus enclaves.',
    technicalImpact:
      'Estados mundiales persistentes por bitmask/flags en `SaveManager` y capas de prefabs condicionales en `WorldManager` (`TB-12`, `TB-14`).',
    artisticImpact:
      'Variantes de escena (ej. Puente íntegro vs tramo reparado; faro brillante vs faro regulado) contempladas en `AB-12`, `AB-18` y `AB-34`.',
    gdbRelation: 'Sustenta agencia del jugador y rejugabilidad (`GDB-02`, `GDB-37`).',
    tbRelation: 'Persistido atómicamente en `TB-14` y sincronizado en `TB-12`/`TB-18`.',
    abRelation: 'Requiere estados visuales alternativos ligeros en `AB-12`–`AB-18`.',
    gdbDependencies: ['GDB-02', 'GDB-26', 'GDB-37'],
    tbDependencies: ['TB-12', 'TB-14', 'TB-18'],
    abDependencies: ['AB-12', 'AB-18', 'AB-34'],
    affectedBiblesOnChange: ['QA Bible', 'PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Riesgo: explosión combinatoria inmanejable o falsa ilusión de elección sin cambios visibles. Mitigación: 3 horizontes claros y ramas convergentes controladas.',
    approvalCriteria: [
      'QA valida las 6 permutaciones mayores de campaña de principio a fin sin inconsistencias.',
    ],
    crossReferences: ['NB-02', 'NB-19', 'NB-22', 'NB-33'],
  },
  {
    id: 'nb_35',
    number: 35,
    code: 'NB-35',
    partId: 'nb_part_7_consequences_mp',
    title: 'Narrativa cooperativa',
    ownerRole: 'Principal Quest Designer & Multiplayer Lead',
    narrativeIntent:
      'Permitir que escuadras de 2 a 4 amigos vivan la campaña, misiones secundarias y dilemas juntos sin que el multijugador rompa el peso dramático ni relegue a los invitados a simples cámaras silenciosas.',
    objectives: [
      'Implementar un sistema ágil de votación o diálogo compartido en decisiones clave de escuadra, respetando al anfitrión como árbitro de mundo cuando hay empate o conflicto.',
      'Permitir progresión cruzada honesta: los invitados conservan loot, XP y conocimiento desbloqueado aunque hayan acompañado la rama elegida por el líder de sesión.',
    ],
    mandatoryRules: [
      'En escenas de diálogo cooperativas, todos los miembros presentes en la estancia aparecen encuadrados en la puesta en escena o reciben subtítulos/audio sincronizados.',
      'Prohibido desconectar o teletransportar bruscamente a compañeros lejanos sin aviso previo claro.',
    ],
    qualityStandards: [
      'Sincronización exacta de cinemáticas ligeras y eventos de misión en clientes PC, Tablet y Móvil (`TB-32`).',
    ],
    practicalExamples: [
      'Ante el ultimátum de Darío Benítez en `M-13`, cada miembro de la escuadra marca discretamente su recomendación en pantalla; si el anfitrión elige el pacto, el resto ve la escena completa con las reacciones combinadas.',
    ],
    gameplayImpact:
      'Refuerza el juego cooperativo táctico y la discusión moral entre amigos en el chat de proximidad (`GDB-30`, `GDB-32`).',
    technicalImpact:
      'Replicación de estado de diálogo y votación autoritativa en `Netcode` (`TB-18`, `TB-32`).',
    artisticImpact:
      'Encuadres cinematográficos multi-personaje adaptables en `AB-40` y UI no intrusiva (`AB-37`).',
    gdbRelation: 'Implementa el diseño cooperativo de `GDB-30` y `GDB-32`.',
    tbRelation: 'Acoplado a replicación autoritativa de `TB-32` y voz `TB-33`.',
    abRelation: 'Requiere encuadres de cámara flexibles y UI limpia (`AB-37`, `AB-40`).',
    gdbDependencies: ['GDB-26', 'GDB-30', 'GDB-32'],
    tbDependencies: ['TB-18', 'TB-32', 'TB-33'],
    abDependencies: ['AB-37', 'AB-40'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Riesgo: desincronización de cinemáticas o pérdida de progreso de invitados en cooperativo. Mitigación: votación ágil en host y conservación de loot/conocimiento para invitados.',
    approvalCriteria: [
      'Pruebas cross-platform (PC + Tablet + Móvil) confirman diálogos cooperativos sincronizados.',
    ],
    crossReferences: ['NB-22', 'NB-36', 'NB-41'],
  },
  {
    id: 'nb_36',
    number: 36,
    code: 'NB-36',
    partId: 'nb_part_7_consequences_mp',
    title: 'Narrativa multijugador',
    ownerRole: 'Narrative Director & Online Systems Designer',
    narrativeIntent:
      'Integrar la presencia de otros operadores humanos (aliados comerciales, rivales PvP regulados y participantes del Mercado Global) dentro de la ficción coherente del Estrecho sin romper nunca la inmersión.',
    objectives: [
      'Explicar narrativamente a todos los jugadores como operadores independientes, escoltas navales y mercaderes libres registrados en las frecuencias portuarias.',
      'Enmarcar el PvP regulado (`GDB-31`) como disputas territoriales en zonas de alto riesgo sin ley (Puente, Desguace, pecios), mientras los puertos permanecen bajo tregua armada.',
    ],
    mandatoryRules: [
      'No pretender en el guion que "eres el único superviviente especial del mundo" cuando 30 jugadores están comerciando en el muelle de Puerto Bahía.',
      'El chat de proximidad (`GDB-32`, `TB-33`) actúa narrativamente como la voz real e interferencias de radio VHF entre operadores.',
    ],
    qualityStandards: [
      'Coherencia total entre historias escritas, recompensas comunitarias y reglas PvP/PvE.',
    ],
    practicalExamples: [
      'En el Mercado Global de `Live Ops v1.2.5`, los envíos entre jugadores se presentan en ficción como consignaciones selladas de la Cofradía de Armadores sujetas a tasa portuaria del 5%.',
    ],
    gameplayImpact:
      'Da legitimidad social al comercio entre jugadores, escoltas de convoy y enfrentamientos territoriales (`GDB-15`, `GDB-31`, `GDB-32`).',
    technicalImpact:
      'Vinculado a servidores dedicados, Mercado Global y voz SFU (`TB-21`, `TB-32`, `TB-33`, `TB-34`).',
    artisticImpact:
      'Personalización realista sin disfraces absurdamente anacrónicos (`AB-29`, `AB-48`).',
    gdbRelation: 'Unifica `GDB-15`, `GDB-30`, `GDB-31` y `GDB-32`.',
    tbRelation: 'Alineado con `TB-21`, `TB-32`, `TB-33` y `TB-34`.',
    abRelation: 'Exige coherencia visual de avatares (`AB-26`, `AB-29`).',
    gdbDependencies: ['GDB-15', 'GDB-30', 'GDB-31', 'GDB-32'],
    tbDependencies: ['TB-21', 'TB-32', 'TB-33', 'TB-34'],
    abDependencies: ['AB-26', 'AB-29', 'AB-48'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Business Bible'],
    risks: 'Riesgo: disonancia inmersiva entre la narrativa del héroe solitario y lobbies compartidos. Mitigación: ficción de red plural de operadores y consignaciones de Cofradía.',
    approvalCriteria: [
      'Textos de Mercado Global, PvP y voz SFU coherentes con la ficción oficial del Estrecho.',
    ],
    crossReferences: ['NB-35', 'NB-37', 'NB-38'],
  },
  {
    id: 'nb_37',
    number: 37,
    code: 'NB-37',
    partId: 'nb_part_7_consequences_mp',
    title: 'Narrativa de eventos mundiales',
    ownerRole: 'Live Ops Narrative Lead',
    narrativeIntent:
      'Dotar a cada uno de los 8 Eventos Mundiales del Plan Maestro v1.2.5 (`Temporal de Levante`, `Festival del Puerto`, `Operación Gibraltar`, `Carnaval de Nueva Ceuta`, `Halloween`, `Navidad`, `Año Nuevo`, `Aniversario`) de un marco narrativo auténtico, arraigado en la cultura del Estrecho y con impacto temporal en el mundo.',
    objectives: [
      'Reinterpretar festividades globales (como Halloween o Navidad) desde la realidad material del Estrecho en crisis (ej. "Noche de los Faroles / Memoria de Difuntos", "Solsticio de Invierno en los Muelles").',
      'Conectar cada evento mundial con líneas especiales de radio, misiones temporales y decoración modular en `AB-13`/`AB-18`.',
    ],
    mandatoryRules: [
      'Prohibido introducir eventos cómicos o fantasiosos (ovnis, zombis payaso, Papá Noel mágico volador); toda celebración se explica como tradición resiliente de los habitantes del Estrecho.',
    ],
    qualityStandards: [
      'Cada evento mundial posee su sinopsis oficial, 2+ voces nuevas en radio, 1 misión narrativa breve y cambios ambientales documentados.',
    ],
    practicalExamples: [
      'Durante `Carnaval de Nueva Ceuta`, las chirigotas y comparsas improvisadas en las plazas cantan coplas satíricas sobre el Comandante Varga y los peajes del Práctico, recordando a todos que el humor sobrevive al miedo.',
    ],
    gameplayImpact:
      'Motiva participación comunitaria, modifica clima y rotaciones económicas durante las semanas activas (`GDB-29`, `LiveOpsManager`).',
    technicalImpact:
      'Activado mediante `world_events` en `DataManager` y overrides de `LiveOpsManager` (`TB-38`).',
    artisticImpact:
      'Usa sockets de decoración festiva realistas y cambios atmosféricos de `AB-13`, `AB-22` y `AB-48`.',
    gdbRelation: 'Sustenta narrativamente `GDB-29` y calendario `GDB-38`.',
    tbRelation: 'Ejecutado sobre `TB-38` sin recompilación.',
    abRelation: 'Respetuoso con los límites anti-slop y realismo estacional de `AB-13` y `AB-48`.',
    gdbDependencies: ['GDB-20', 'GDB-29', 'GDB-38'],
    tbDependencies: ['TB-15', 'TB-38'],
    abDependencies: ['AB-13', 'AB-22', 'AB-48'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'PE-AB-1.0', 'Audio/VO'],
    risks: 'Riesgo: eventos estacionales paródicos que rompan la identidad realista. Mitigación: regla anti-slop estricta anclada en tradiciones costeras resilientes.',
    approvalCriteria: [
      'Los 8 eventos de v1.2.5 cuentan con guion diegético, cuñas de radio y aprobación tonal.',
    ],
    crossReferences: ['NB-30', 'NB-31', 'NB-38', 'NB-47'],
  },
  {
    id: 'nb_38',
    number: 38,
    code: 'NB-38',
    partId: 'nb_part_7_consequences_mp',
    title: 'Narrativa de temporadas',
    ownerRole: 'Live Ops Narrative Lead',
    narrativeIntent:
      'Estructurar las temporadas trimestrales asociadas al `Pase del Estrecho` (100 niveles) como capítulos crónicos de la vida en el mundo abierto, conectando las recompensas estéticas y misiones semanales con conflictos reales de la estación.',
    objectives: [
      'Dar a cada temporada título propio, facción protagonista y micro-trama resuelta mediante misiones semanales sin depender de Pay-to-Win.',
      'Asegurar que las `Armas Conmemorativas` y `Vehículos Especiales` lleven pequeñas crónicas históricas ligadas a esa temporada.',
    ],
    mandatoryRules: [
      'Las historias de temporada no pueden eliminar ni reemplazar la campaña principal para nuevos jugadores; funcionan como arcos paralelos/posteriores accesibles en la línea viva.',
    ],
    qualityStandards: [
      'Cada nivel clave del Pase del Estrecho con recompensa narrativa incluye 1 entrada breve de Códice o cita histórica.',
    ],
    practicalExamples: [
      'La Temporada "Mareas de Hierro" sigue la competencia entre astilleros de Puerto Bahía y Nueva Ceuta por rescatar remolcadores hundidos; su recompensa final es el acabado histórico "Estrella del Faro" acompañado de su crónica escrita.',
    ],
    gameplayImpact:
      'Da contexto significativo a las misiones semanales y al progreso del Pase del Estrecho (`GDB-36`, `GDB-38`, `GDB-39`).',
    technicalImpact:
      'Vinculado a `season_pass_tiers` y tablas remotas de `LiveOpsManager` (`TB-15`, `TB-38`).',
    artisticImpact:
      'Alinea temática de skins, música de refugio y llaveros visuales con `AB-29`, `AB-30` y `AB-49`.',
    gdbRelation: 'Da soporte narrativo a `GDB-36`, `GDB-38` y `GDB-39`.',
    tbRelation: 'Gestionado por `TB-38`.',
    abRelation: 'Sincronizado con dirección estacional de `AB-29`, `AB-30` y `AB-49`.',
    gdbDependencies: ['GDB-36', 'GDB-38', 'GDB-39'],
    tbDependencies: ['TB-15', 'TB-38'],
    abDependencies: ['AB-29', 'AB-30', 'AB-49'],
    affectedBiblesOnChange: ['Business Bible', 'Live Ops v1.2.5', 'PE-AB-1.0'],
    risks: 'Riesgo: temporadas desconectadas del conflicto del Estrecho o FOMO narrativo destructivo para jugadores nuevos. Mitigación: arcos paralelos y Códice permanente.',
    approvalCriteria: [
      'Cada temporada valida cero ventaja P2W y ficha histórica propia para sus recompensas.',
    ],
    crossReferences: ['NB-31', 'NB-37', 'NB-39', 'NB-47'],
  },
  {
    id: 'nb_39',
    number: 39,
    code: 'NB-39',
    partId: 'nb_part_7_consequences_mp',
    title: 'Narrativa de futuras expansiones',
    ownerRole: 'Narrative Director & Worldbuilding Director',
    narrativeIntent:
      'Diseñar las premisas narrativas, conflictos centrales y nuevos elencos para las cuatro expansiones planificadas (`Gibraltar`, `Aeropuerto`, `Islas del Estrecho` y `La Sierra`) asegurando continuidad perfecta desde `M-50` sin incongruencias retrospectivas.',
    objectives: [
      'Expansión 1 (Gibraltar): Explorar el interior completo del Peñón, la fractura interna de los Vigilantes y el archivo secreto de 2023.',
      'Expansión 2 (Aeropuerto): Lucha política por el control de los radares y el primer puente aéreo médico de evacuación/abastecimiento dirigido por el Dr. Galván y la disidencia científica.',
      'Expansión 3 (Islas del Estrecho): Travesías oceánicas entre santuarios insulares, arqueología marítima reciente y corsarios autónomos.',
      'Expansión 4 (La Sierra): Crisis hídrica y energética con los Hijos de la Sierra, embalses de montaña y amenazas biológicas adaptadas al frío.',
    ],
    mandatoryRules: [
      'Todo jugador que no compre/entre inmediatamente en la expansión sigue entendiendo los ecos de esa historia a través de la radio y noticias del mundo base (`NB-30`, `NB-31`).',
    ],
    qualityStandards: [
      'Continuidad garantizada entre las banderas de decisión guardadas en el juego base y las reacciones de personajes en las expansiones.',
    ],
    practicalExamples: [
      'Si salvaste a la Inspectora Clara Ríos y le confiaste los archivos en `M-40`, aparece como aliada clave dentro del consejo de reconstrucción en la Expansión 2 (Aeropuerto).',
    ],
    gameplayImpact:
      'Ofrece grandes campañas nuevas de 15–20 horas cada una ampliando regiones, vehículos y facciones (`GDB-40`).',
    technicalImpact:
      'Importación modular de tablas de campaña y flags sobre `TB-46` sin refactorizar `QuestManager`.',
    artisticImpact:
      'Alineado año a año con la evolución estética de `AB-15` y `AB-49`.',
    gdbRelation: 'Soporta narrativamente todo el bloque de diseño `GDB-40`.',
    tbRelation: 'Construido sobre extensibilidad `TB-46` y `TB-49`.',
    abRelation: 'Espejo narrativo del plan visual a 5 años (`AB-15`, `AB-49`).',
    gdbDependencies: ['GDB-38', 'GDB-40'],
    tbDependencies: ['TB-18', 'TB-46', 'TB-49'],
    abDependencies: ['AB-15', 'AB-49'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'Business Bible'],
    risks: 'Riesgo: contradicciones retroactivas (retcons) al abrir Gibraltar, Aeropuerto, Islas o La Sierra. Mitigación: semillas ya sembradas en el juego base y sucesores de estado.',
    approvalCriteria: [
      'Aprobación estratégica de Comité de Biblias para los 4 arcos de expansión (Años 1–4).',
    ],
    crossReferences: ['NB-10', 'NB-11', 'NB-20', 'NB-47'],
  },
  {
    id: 'nb_40',
    number: 40,
    code: 'NB-40',
    partId: 'nb_part_8_craft_direction',
    title: 'Reglas de escritura de diálogos',
    ownerRole: 'Lead Writer',
    narrativeIntent:
      'Establecer el manual de estilo gramatical, rítmico y estructural para todos los guionistas del estudio, garantizando voces humanas distintas, subtexto rico y legibilidad multiplataforma.',
    objectives: [
      'Lograr que cualquier línea de diálogo pueda leerse de forma natural en voz alta y encaje cómodamente en subtítulos de PC, Tablet y Móvil.',
      'Diferenciar la cadencia verbal de cada personaje (Elena precisa y cálida, Varga lacónico y formal, Darío directo con ironía portuaria, Nadia pragmática y persuasiva).',
    ],
    mandatoryRules: [
      'Regla de las 2 líneas por turno: en diálogos interactivos activos, cada intervención debe intentar mantenerse bajo <= 140–180 caracteres para no tapar la pantalla móvil ni cansar la vista.',
      'Subtexto obligatorio: los personajes rara vez dicen exactamente lo que sienten en crudo; muestran sus emociones a través de lo que hacen, callan o desvían.',
      'Cero exposición forzada ("Como bien sabes, hermano, hace dos años cayó el ferry...").',
    ],
    qualityStandards: [
      'Lectura en mesa ("Table Read") obligatoria antes de enviar cualquier guion a estudio de grabación o traducción.',
    ],
    practicalExamples: [
      'Malo: "Tengo miedo de que el Cartel ataque este puerto esta noche porque necesitamos comida". Bueno (Nadia): "Cinco barcas sin gasóleo y tres hombres mirando hacia el Puente con prismáticos. Hazte a la idea de dormir vestido hoy".',
    ],
    gameplayImpact:
      'Mantiene el ritmo de partida ágil y reduce saltos impacientes de texto por parte del jugador (`GDB-06`, `GDB-34`).',
    technicalImpact:
      'Controla longitudes máximas para localización (alemán/francés +30% expansión respecto a español/inglés `TB-15`).',
    artisticImpact:
      'Respeta cajas de subtítulos seguras de `AB-37` y `AB-39`.',
    gdbRelation: 'Optimiza legibilidad UI/UX (`GDB-34`, `GDB-35`).',
    tbRelation: 'Asegura tablas limpias de localización en `TB-15`.',
    abRelation: 'Acoplado a límites tipográficos de `AB-39`.',
    gdbDependencies: ['GDB-06', 'GDB-23', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-31'],
    abDependencies: ['AB-37', 'AB-39'],
    affectedBiblesOnChange: ['Localization', 'Audio/VO', 'UI Art'],
    risks: 'Riesgo: líneas largas que desborden subtítulos móviles o exposición artificial. Mitigación: regla de 2 líneas (~180 chars) y lecturas obligatorias en mesa.',
    approvalCriteria: [
      '100% de diálogos verificados dentro de límites de expansión +30% para localización.',
    ],
    crossReferences: ['NB-05', 'NB-15', 'NB-42', 'NB-43'],
  },
  {
    id: 'nb_41',
    number: 41,
    code: 'NB-41',
    partId: 'nb_part_8_craft_direction',
    title: 'Dirección cinematográfica',
    ownerRole: 'Cinematic Director',
    narrativeIntent:
      'Definir la puesta en escena de cámaras en tiempo real, transiciones de conversación y secuencias clave sin quitar jamás innecesariamente el control ni romper el flujo del mundo abierto.',
    objectives: [
      'Priorizar planos-secuencia en motor (In-Engine Seamless Transitions) donde la cámara se desliza desde la espalda del jugador al encuadre dramático de diálogo y regresa al gameplay sin pantallas negras.',
      'Usar lenguaje de lente naturalista (35mm–50mm, altura humana real, composición por regla de tercios dejando ver el mar o el faro detrás cuando sea significativo).',
    ],
    mandatoryRules: [
      'Cero cortes de cámara frenéticos tipo tráiler de acción; usar montaje contenido que permita leer expresiones y entorno (`AB-43`).',
      'Toda secuencia cinemática no interactiva debe soportar salto/confirmación y estar optimizada para renderizado en tiempo real en Móvil (sin depender de vídeos pre-renderizados de gigabytes).',
    ],
    qualityStandards: [
      'Encuadre seguro validado simultáneamente en relación de aspecto `16:9` (PC/Consola), `4:3` (iPad) y `20:9` (Smartphone panorámico).',
    ],
    practicalExamples: [
      'Al entrar en el despacho del Comandante Varga, la cámara pasa suavemente del hombro del jugador a un plano medio sobre el mapa naval desplegado entre ambos, manteniendo de fondo los focos del Búnker Norte en tiempo real.',
    ],
    gameplayImpact:
      'Preserva la inmersión continua y respeta la fluidez multijugador (`GDB-06`, `GDB-30`).',
    technicalImpact:
      'Uso de Unity Cinemachine con perfiles de FOV seguros y fallback limpio si un enemigo irrumpe cerca (`TB-27`, `TB-32`).',
    artisticImpact:
      'Trabaja junto a iluminación de escena (`AB-24`), DOF muy sutil (`AB-43`) y UI segura (`AB-37`).',
    gdbRelation: 'Sirve a inmersión (`GDB-02`, `GDB-06`) y cooperativo (`GDB-30`).',
    tbRelation: 'Construido sobre Cinemachine + `TB-27`–`TB-30` y `TB-32`.',
    abRelation: 'Alineado con lentes y postprocesado de `AB-05`, `AB-40` y `AB-43`.',
    gdbDependencies: ['GDB-02', 'GDB-06', 'GDB-30'],
    tbDependencies: ['TB-27', 'TB-29', 'TB-30', 'TB-32'],
    abDependencies: ['AB-05', 'AB-37', 'AB-40', 'AB-43'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: cámaras obstruidas por geometría dinámica o encuadres cortados en pantallas ultra-anchas móviles. Mitigación: pruebas simultáneas 16:9, 4:3 y 20:9.',
    approvalCriteria: [
      'Transiciones Cinemachine fluidas sin pantallas negras ni pérdida brusca de control.',
    ],
    crossReferences: ['NB-35', 'NB-42', 'NB-44'],
  },
  {
    id: 'nb_42',
    number: 42,
    code: 'NB-42',
    partId: 'nb_part_8_craft_direction',
    title: 'Lenguaje corporal y actuación',
    ownerRole: 'Cinematic Director & Animation Director',
    narrativeIntent:
      'Asegurar que las manos, miradas, postura, respiración y pequeños gestos físicos comuniquen tensión o alivio tanto como las palabras habladas.',
    objectives: [
      'Sustituir poses rígidas de "soldado/NPC mirando al frente" por acciones físicas ancladas (limpiar gafas con la manga, apoyar el peso sobre la barandilla del muelle, mirar el reloj o el horizonte).',
    ],
    mandatoryRules: [
      'Prohibido exagerar ademanes teatrales ("brazos de molino"); la actuación física debe sentirse íntima y realista.',
      'El contacto visual (Look-At IK) debe seguir al hablante o al objeto manipulado con naturalidad.',
    ],
    qualityStandards: [
      'Consistencia total con `AB-40` (Animaciones desde perspectiva artística) y presupuesto de blendshapes faciales de `AB-26`.',
    ],
    practicalExamples: [
      'Durante `M-28`, mientras Mateo Varga escucha tu acusación con el expediente sobre la mesa, no grita: simplemente cierra despacio la carpeta, ajusta el puño de la chaqueta y evita mirar directamente a Clara Ríos.',
    ],
    gameplayImpact:
      'Ayuda al jugador a intuir cuándo un interlocutor miente, duda o está a punto de desenfundar (`GDB-23`, `GDB-26`).',
    technicalImpact:
      'Capa modular de gestos aditivos + Look-At IK en `TB-26`.',
    artisticImpact:
      'Ejecución directa de los principios de animación de `AB-26` y `AB-40`.',
    gdbRelation: 'Eleva la calidad interpretativa de `GDB-23` y `GDB-26`.',
    tbRelation: 'Implementado con capas de animación e IK de `TB-26`.',
    abRelation: 'Emparejado 1:1 con `AB-26` y `AB-40`.',
    gdbDependencies: ['GDB-23', 'GDB-26'],
    tbDependencies: ['TB-26'],
    abDependencies: ['AB-26', 'AB-40'],
    affectedBiblesOnChange: ['PE-AB-1.0', 'PE-TB-1.0'],
    risks: 'Riesgo: efecto "maniquí inexpresivo" o exageración teatral durante diálogos serios. Mitigación: capa gestual sutil con Look-At IK anclado a objetos cotidianos.',
    approvalCriteria: [
      'Validación visual conjunta de Cinematic Director y Animation Director según `AB-40`.',
    ],
    crossReferences: ['NB-19', 'NB-40', 'NB-41', 'NB-43'],
  },
  {
    id: 'nb_43',
    number: 43,
    code: 'NB-43',
    partId: 'nb_part_8_craft_direction',
    title: 'Guía para actores de voz',
    ownerRole: 'Narrative Director & Voice Casting Director',
    narrativeIntent:
      'Proveer dirección interpretativa clara y homogénea a los elencos de doblaje (Español origen + Inglés y localizaciones) respecto a tono, acentos regionales contenidos, esfuerzo físico y contexto de cada línea.',
    objectives: [
      'Evitar interpretaciones impostadas o sobreactuadas de "tráiler"; buscar naturalidad conversacional con matices realistas del sur ibérico-mediterráneo y del Estrecho sin caer jamás en parodia caricaturesca.',
      'Grabar variantes por intensidad acústica (Susurro en sigilo / Conversación en refugio / Grito bajo fuego y viento de Levante).',
    ],
    mandatoryRules: [
      'Cada hoja de sesión de grabación debe indicar: estado emocional previo, distancia del oyente, ruido de fondo (mar/disparos) y pronunciación oficial de topónimos y nombres (`Estrecho`, `Nueva Ceuta`, `Varga`, `Al-Mansoor`).',
    ],
    qualityStandards: [
      'Ecualización y compresión coherente entre voces en estudio y filtros de radio VHF reales procesados en runtime (`TB-31`).',
    ],
    practicalExamples: [
      'Las líneas de combate del jugador o compañeros en lluvia se graban con respiración agitada real tras ejercicio breve en cabina para que el esfuerzo en el muelle suene auténtico.',
    ],
    gameplayImpact:
      'La diferencia entre susurro y grito comunica estado de sigilo/alerta en `CombatManager` y `AIManager` (`GDB-33`).',
    technicalImpact:
      'Nomenclatura estricta `VO_<Char>_<Context>_<LineId>` y bancos comprimidos por plataforma (`TB-30`, `TB-31`).',
    artisticImpact:
      'Sincronía labial (Lip-Sync) automática o por curvas de fonema ligada al rig facial `AB-26`.',
    gdbRelation: 'Alineado con `GDB-33` (Audio desde diseño) y `GDB-35` (Subtítulos).',
    tbRelation: 'Gestionado por pipelines de `TB-31` y `TB-30`.',
    abRelation: 'Vinculado a expresión facial de `AB-26` y `AB-40`.',
    gdbDependencies: ['GDB-23', 'GDB-33', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-30', 'TB-31'],
    abDependencies: ['AB-26', 'AB-40'],
    affectedBiblesOnChange: ['Audio Design', 'Localization'],
    risks: 'Riesgo: inconsistencia de acentos, mala pronunciación de topónimos o saturación en gritos de combate. Mitigación: glosario fonético y 3 niveles de intensidad vocal.',
    approvalCriteria: [
      'Casting y primeras sesiones piloto validadas por Narrative Director y Audio Director.',
    ],
    crossReferences: ['NB-05', 'NB-29', 'NB-30', 'NB-40'],
  },
  {
    id: 'nb_44',
    number: 44,
    code: 'NB-44',
    partId: 'nb_part_8_craft_direction',
    title: 'Ritmo narrativo',
    ownerRole: 'Narrative Director & Principal Quest Designer',
    narrativeIntent:
      'Orquestar la cadencia entre tensión climática, investigación tranquila, acción cooperativa, exploración marítima y descanso en refugios a lo largo de la campaña de 50 misiones.',
    objectives: [
      'Aplicar la regla de onda dramática: ningún pico de combate extremo ocurre sin una fase previa de preparación/intriga y un valle posterior de asimilación emocional.',
    ],
    mandatoryRules: [
      'Después de cada final de Acto (`M-10`, `M-20`, `M-30`, `M-40`), habilitar explícitamente una "ventana abierta de respiro" donde el jugador puede explorar, comerciar, construir o hacer secundarias sin falsa urgencia apocalíptica.',
    ],
    qualityStandards: [
      'Curva de intensidad validada con playtesters midiendo fatiga y comprensión argumental tras sesiones de 2 horas.',
    ],
    practicalExamples: [
      'Tras sobrevivir al asedio nocturno `M-39 (Faro de Sangre)`, los líderes agradecen el respiro del amanecer permitiendo al jugador reparar equipo y recorrer las misiones secundarias del puerto antes de activar la escalada hacia el transmisor `M-40`.',
    ],
    gameplayImpact:
      'Elimina la disonancia ludonarrativa ("tienes 10 minutos para salvar el mundo pero ponte a pescar cuatro horas") dando pausas justificadas (`GDB-02`, `GDB-06`).',
    technicalImpact:
      'Activación controlada de disparadores de Acto en `QuestManager` (`TB-18`).',
    artisticImpact:
      'Acompañado por transiciones climáticas y solares (`AB-22`, `AB-23`).',
    gdbRelation: 'Protege la libertad de mundo abierto (`GDB-02`, `GDB-06`, `GDB-26`).',
    tbRelation: 'Modelado mediante gates explícitos en `TB-18`.',
    abRelation: 'Sincronizado con ciclos de luz y calma/tormenta (`AB-22`, `AB-23`).',
    gdbDependencies: ['GDB-02', 'GDB-06', 'GDB-09', 'GDB-26'],
    tbDependencies: ['TB-18'],
    abDependencies: ['AB-22', 'AB-23'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'QA Bible'],
    risks: 'Riesgo: urgencia artificial constante que impida disfrutar de pesca, crafteo o exploración libre. Mitigación: ventanas explícitas de respiro entre Actos.',
    approvalCriteria: [
      'Métricas de playtest muestran ritmo balanceado entre tensión climática y calma estratégica.',
    ],
    crossReferences: ['NB-03', 'NB-22', 'NB-45'],
  },
  {
    id: 'nb_45',
    number: 45,
    code: 'NB-45',
    partId: 'nb_part_8_craft_direction',
    title: 'Equilibrio entre historia y libertad',
    ownerRole: 'Narrative Director & Creative Director',
    narrativeIntent:
      'Resolver el dilema central de todo mundo abierto AAA: mantener una narrativa potente, coherente y emotiva sin encadenar jamás al jugador con muros invisibles, fallos instantáneos por alejarse 10 metros o caminos lineales opresivos.',
    objectives: [
      'Estructurar misiones abiertas ("Objetivo + Zona + Herramientas") en lugar de guiones hiper-coreografiados ("Pisa exactamente aquí en 5 segundos o Misión Fallida").',
      'Permitir completar objetivos en orden flexible e integrar descubrimientos previos del jugador ("Ya encontré esa caja negra explorando antes -> entrega inmediata con diálogo especial").',
    ],
    mandatoryRules: [
      'Prohibido usar pantallas de "Has abandonado la zona de misión" salvo en instancias cerradas muy puntuales justificadas físicamente (ej. túnel sellado de Gibraltar); en mundo abierto la misión se pausa limpiamente si te retiras y se retoma al volver.',
      'Recompensa sistémica de proactividad: si el jugador ya limpió o investigó un lugar antes de recibir el encargo, los diálogos reconocen su iniciativa.',
    ],
    qualityStandards: [
      'Pruebas de secuenciación rota ("Sequence Breaking") en QA garantizando que investigar fuera de orden enriquece la historia en lugar de romper scripts.',
    ],
    practicalExamples: [
      'Si explorando libremente por las calas encontraste ya la carta náutica de `M-15` antes de hablar con Nadia Al-Mansoor, al aceptar el encargo tu personaje dice "Por casualidad guardé esto ayer en Capitanía" evitando viajes redundantes.',
    ],
    gameplayImpact:
      'Realiza plenamente el primer pilar de `GDB-02` ("Libertad total para el jugador") respetando al mismo tiempo la norma narrativa permanente.',
    technicalImpact:
      'Condiciones declarativas idempotentes en `QuestManager` y `InventoryManager` (`TB-18`, `TB-19`).',
    artisticImpact:
      'Señalética ambiental y landmarks claros permiten navegar misiones sin flechas invasivas (`AB-03`, `AB-36`).',
    gdbRelation: 'Síntesis definitiva de `GDB-02`, `GDB-09` y `GDB-26`.',
    tbRelation: 'Resiliencia de estado en `TB-18` y `TB-44`.',
    abRelation: 'Navegación natural por landmarks y señalética (`AB-03`, `AB-36`).',
    gdbDependencies: ['GDB-02', 'GDB-09', 'GDB-26'],
    tbDependencies: ['TB-18', 'TB-19', 'TB-44'],
    abDependencies: ['AB-03', 'AB-36'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'QA Bible'],
    risks: 'Riesgo: secuencia rota si el jugador explora un búnker antes de recibir la misión oficial. Mitigación: condiciones idempotentes y diálogos reactivos de reconocimiento.',
    approvalCriteria: [
      'Pruebas de Sequence Breaking en QA completan todos los Actos sin bloqueos ni duplicidades.',
    ],
    crossReferences: ['NB-01', 'NB-22', 'NB-25', 'NB-44'],
  },
];
