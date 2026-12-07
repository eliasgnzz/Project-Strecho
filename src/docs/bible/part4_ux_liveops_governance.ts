import { BibleChapter, BibleGlossaryTerm, CrossBibleMapping } from './types';

export const CHAPTERS_PART_4: readonly BibleChapter[] = [
  {
    id: 'ch_33',
    number: 33,
    code: 'GDB-33',
    partId: 'part_7_presentation_ux',
    title: 'Audio desde el punto de vista del diseño',
    ownerDiscipline: 'Audio & Systems Design',
    designIntent:
      'Utilizar el sonido como canal primario de información táctica y emocional —no solo ambiente decorativo—, permitiendo al jugador anticipar peligros, navegar con poca visibilidad y sentir el impacto físico de cada acción.',
    coreRules: [
      'Jerarquía estricta de mezcla (Priority Ducking): 1) Señales letales/combate y pasos hostiles cercanos, 2) Chat de proximidad/radio y voces clave, 3) Interacciones UI y crafteo, 4) Clima y ambiente, 5) Música de refugio o tensión.',
      'Identidad acústica de armas y amenazas: El jugador debe distinguir por el oído un disparo de pistola 9mm de una escopeta 12G o un fusil del Cartel, así como el gruñido rápido de un Corredor frente al paso pesado de un Coloso.',
      'Propagación física real: Los disparos emiten `noiseRadius` táctico consumido por la IA; bajo lluvia o tormenta eléctrica, la atenuación permite acercamientos sigilosos reales.',
      'Música diegética de refugio (`shelter_music`): En campo abierto domina el paisaje sonoro natural del Estrecho; la música melódica aparece mediante radios, guitarras y casetes coleccionables en refugios seguros.',
    ],
    systemInteractions: [
      'AudioManager gestiona 5 buses independientes (`master`, `music`, `sfx`, `voice`, `ambient`) + modo `spatialAudio` HRTF desde SettingsManager.',
      'CombatManager y VehicleManager envían eventos de disparo, recarga, impacto y motor.',
    ],
    playerExperienceTarget:
      'Poder jugar con auriculares en la niebla nocturna orientándose por el oleaje de la costa oeste, los truenos lejanos y los crujidos de pasos antes de ver una sola silueta.',
    technicalConstraints: [
      'En teléfonos móviles sin auriculares (altavoces pequeños), el perfil de mezcla comprime dinámicamente las frecuencias subgraves y añade indicadores direccionales visuales opcionales.',
    ],
    practicalExample:
      'En medio de `FOG`, el jugador escucha primero el zumbido de una torreta aliada abriendo fuego al norte y el chasquido metálico de una recarga de escopeta, permitiéndole flanquear sin ver aún al enemigo.',
    crossReferences: ['GDB-20', 'GDB-24', 'GDB-32', 'GDB-35'],
    dependentBibles: ['Art Bible (Audio)', 'Technical Bible', 'QA Bible'],
  },
  {
    id: 'ch_34',
    number: 34,
    code: 'GDB-34',
    partId: 'part_7_presentation_ux',
    title: 'UI/UX desde el punto de vista del diseño',
    ownerDiscipline: 'UI/UX Design',
    designIntent:
      'Mantener el mundo abierto como protagonista visual absoluto, presentando datos tácticos críticos sin saturar la pantalla ni provocar fatiga cognitiva entre PC, Tablet y Teléfono móvil.',
    coreRules: [
      'HUD Perimetral Minimalista: Esquina inferior izquierda para vitales (Salud, Energía, Hambre, Sed, Infección); inferior derecha para arma/cargador o vehículo/combustible; franja superior discreta para hora solar, clima, evento mundial y objetivo activo.',
      'Arquitectura Modular de Paneles: 9 módulos independientes (`inventory`, `quests`, `map`, `player_status`, `notifications`, `dialogue`, `trade`, `building`, `liveops`) accesibles por atajos en PC o barra táctil inferior.',
      'Regla de cero ruido decorativo: Prohibidos los indicadores falsos de telemetría, etiquetas mecánicas tipo código o cápsulas repetitivas que compitan con las alertas reales.',
      'Responsividad nativa PC / Tablet / Móvil: Botones táctiles >= 44×44 px en pantallas pequeñas, acciones de 1 toque en inventario y tipografía escalable (`hudScale`) con numerales tabulares (`tabular-nums`).',
    ],
    systemInteractions: [
      'UIManager centraliza apertura/cierre exclusivo de paneles, notificaciones acumuladas y contexto de entrada (`GAMEPLAY` <-> `UI_PANEL`) en InputManager.',
      'SettingsManager propaga escala de HUD, idioma (`ES`/`EN`) y filtros visuales instantáneamente.',
    ],
    playerExperienceTarget:
      'Entender de un vistazo cuántas balas quedan en el cargador y si puedes correr hasta el coche, sin apartar los ojos de la acción.',
    technicalConstraints: [
      'En móviles con muesca (notch/Dynamic Island) y relación 20:9, todos los elementos interactivos respetan áreas seguras (`SafeArea`) y mantienen el centro del lienzo libre de controles superpuestos.',
    ],
    practicalExample:
      'Al acercarse a Elena en Pueblo Pesquero aparece un único botón contextual (`E` en PC / botón táctil grande en móvil) para abrir Diálogo -> Comercio en dos clics fluidos.',
    crossReferences: ['GDB-04', 'GDB-13', 'GDB-35'],
    dependentBibles: ['Art Bible (UI)', 'Technical Bible', 'QA Bible'],
  },
  {
    id: 'ch_35',
    number: 35,
    code: 'GDB-35',
    partId: 'part_7_presentation_ux',
    title: 'Accesibilidad',
    ownerDiscipline: 'UX & Accessibility Lead',
    designIntent:
      'Garantizar que cualquier persona, independientemente de sus capacidades visuales, auditivas o motoras, pueda disfrutar la experiencia completa de PROJECT ESTRECHO en igualdad de condiciones.',
    coreRules: [
      'Cinco pilares integrados desde v0.1 en SettingsManager: Escala de HUD (`small`, `normal`, `large`), Modo Alto Contraste, Reducción de Animaciones/Movimiento (`reducedMotion`), Subtítulos/Transcripciones completas y Filtros para Daltonismo (`protanopia`, `deuteranopia`, `tritanopia`).',
      'Prohibido comunicar estados únicamente por color: Toda barra crítica, estado de misión, precio o peligro combina color + etiqueta textual clara o icono funcional.',
      'Reasignación total de entradas (`REBINDING`): Toda acción en teclado/ratón/mando es reasignable e incluye opción de mantener vs alternar (toggle) para sprint y apuntado.',
      'Radar visual de audio opcional: Subtítulos direccionales discretos para disparos cercanos, pasos de Corredores o motores en beneficio de jugadores sordos o en modo silencioso móvil.',
    ],
    systemInteractions: [
      'SettingsManager persiste el perfil completo de accesibilidad y emite `settings:updated` aplicándose a nivel raíz en CSS/Canvas/Audio sin reiniciar partida.',
    ],
    playerExperienceTarget:
      'Configurar el juego en treinta segundos para jugar con comodidad visual y ergonómica sin sentir que se usa una versión recortada.',
    technicalConstraints: [
      'Todo texto de interfaz cumple contraste mínimo WCAG AA (4.5:1 cuerpo, 3:1 títulos grandes), incluso superpuesto al mundo abierto mediante velos/scrims calibrados.',
    ],
    practicalExample:
      'Un jugador con deuteranopía activa el filtro correspondiente y escala de HUD `large` desde el menú; instantáneamente los marcadores de facción, barras vitales y alertas se vuelven inequívocos.',
    crossReferences: ['GDB-04', 'GDB-21', 'GDB-33', 'GDB-34'],
    dependentBibles: ['UI/UX Specs', 'QA Bible', 'Studio Manual'],
  },
  {
    id: 'ch_36',
    number: 36,
    code: 'GDB-36',
    partId: 'part_8_liveops_governance',
    title: 'Progresión',
    ownerDiscipline: 'Progression & Systems Design',
    designIntent:
      'Ofrecer tres vectores paralelos de progreso significativo —supervivencia/RPG, infraestructura/facciones y temporada/colección— sin provocar obsolescencia punitiva entre parches.',
    coreRules: [
      'Vector 1 — Progresión de Superviviente: Nivel RPG, mejora paulatina de resistencia, dominio de recetas de crafteo y acceso a armamento de facción.',
      'Vector 2 — Progresión Territorial y Política: Reputación con Hermandad/Guardia/Cartel, red de balizas/refugios construidos y vehículos mantenidos.',
      'Vector 3 — Progresión Estacional (Pase del Estrecho): 100 niveles por temporada con recompensas cosméticas y Faros gratuitos sin caducidad punitiva del progreso básico del jugador.',
      'Progresión horizontal en el endgame: Las nuevas expansiones y temporadas introducen entornos, recetas térmicas, navegación y retos cooperativos en lugar de inflar infinitamente el daño de las armas.',
    ],
    systemInteractions: [
      'PlayerManager, FactionEconomyManager, BuildingManager, QuestManager y LiveOpsManager mantienen historiales persistentes en `SaveManager`.',
    ],
    playerExperienceTarget:
      'Volver tras dos meses de descanso y comprobar que tu equipo y tus refugios siguen siendo competitivos y útiles frente a los nuevos desafíos.',
    technicalConstraints: [
      'Las curvas de XP (`level * 120` en campaña base; `250 XP` lineales por nivel en Pase del Estrecho) evitan picos artificiosos en los últimos niveles diseñados para vender saltos de nivel.',
    ],
    practicalExample:
      'Al alcanzar el nivel 10 y completar el Capítulo 4, el jugador no queda "sin nada que hacer": optimiza puestos avanzados en el Puente, sube reputación con la Guardia y completa misiones semanales del Pase hacia el nivel 100.',
    crossReferences: ['GDB-12', 'GDB-37', 'GDB-39', 'GDB-40'],
    dependentBibles: ['Balance Sheets', 'Live Ops Plan v1.2.5', 'Business Bible'],
  },
  {
    id: 'ch_37',
    number: 37,
    code: 'GDB-37',
    partId: 'part_8_liveops_governance',
    title: 'Rejugabilidad',
    ownerDiscipline: 'Lead Game Designer',
    designIntent:
      'Asegurar que la segunda, quinta o vigésima expedición por el Estrecho ofrezca rutas, decisiones y desenlaces distintos.',
    coreRules: [
      'Variabilidad por semilla del mundo (`worldSeed`): Cambia distribución de cajas, rutas de saqueadores y micro-recursos en cada nueva partida o instancia privada.',
      'Alineamiento de facción flexible: Jugar aliado con la Hermandad y la Guardia produce una campaña radicalmente distinta a pactar contrabando en las sombras con el Cartel.',
      'Estilos de juego viables alternativos: Recorrer el juego como médico nómada en zodiac, constructor fortificador de aldeas o tirador táctico en 4x4.',
      'Eventos Dinámicos + Eventos Mundiales + Temporadas: Garantizan que el mismo cruce de carreteras se sienta distinto en Julio (Festival del Puerto) que en Noviembre (Temporal de Otoño).',
    ],
    systemInteractions: [
      'WorldManager inicializa instancias deterministas por semilla; FactionEconomyManager y LiveOpsManager alteran variables macro del mundo.',
    ],
    playerExperienceTarget:
      'Terminar una campaña o temporada y sentir ganas genuinas de empezar una nueva ruta con otra facción o en cooperativo con amigos.',
    technicalConstraints: [
      'El soporte multi-ranura de `SaveManager` permite mantener simultáneamente una partida en solitario exploratoria y otra cooperativa con amigos.',
    ],
    practicalExample:
      'Un jugador que completó la historia aliado a la Guardia inicia una segunda partida en ranura nueva con semilla aleatoria priorizando sigilo nocturno, lancha costera y rutas de comercio en la niebla.',
    crossReferences: ['GDB-07', 'GDB-25', 'GDB-28', 'GDB-29'],
    dependentBibles: ['Narrative Bible', 'Technical Bible', 'Production Bible'],
  },
  {
    id: 'ch_38',
    number: 38,
    code: 'GDB-38',
    partId: 'part_8_liveops_governance',
    title: 'Live Operations',
    ownerDiscipline: 'Live Operations Director',
    designIntent:
      'Convertir PROJECT ESTRECHO en un mundo vivo operado durante 5+ años mediante un calendario continuo de 12 meses, fidelización ética y contenido cosmético no intrusivo (Plan Maestro v1.2.5).',
    coreRules: [
      'Calendario anual ininterrumpido (Enero–Diciembre): Todos los meses combinan un Evento Mundial o campaña comunitaria con actividades secundarias para que el mundo nunca se sienta vacío.',
      'Tienda Oficial transparente en 10 categorías exactas: Cosméticos, Ropa, Mochilas, Apariencias de armas, Apariencias de barcos, Decoración de viviendas, Decoración de vehículos, Gestos y animaciones, Mascotas de refugio y Música para refugios.',
      'Packs Premium con Paridad Total: Pack Médico y Pack de Recursos (100% obtenibles jugando), Vehículos Especiales (misma velocidad/resistencia) y Armas Conmemorativas (misma potencia, distinta historia, FX e inspección).',
      'Sistema de Fidelización de 4 pilares: Juego diario (racha con Faros cada 7º día), completar eventos mundiales, ayudar a otros jugadores y participación en pruebas PTR.',
    ],
    systemInteractions: [
      'LiveOpsManager coordina eventos mundiales, balance de Faros/Créditos, racha diaria y tablas inmutables de DataManager (`annual_calendar`, `store_items`, `premium_packs`).',
    ],
    playerExperienceTarget:
      'Un servicio respetuoso que recompensa el tiempo invertido y la camaradería, sin pop-ups agresivos al entrar ni ansiedad por gastar dinero.',
    technicalConstraints: [
      'Todas las configuraciones estacionales residen en tablas versionadas desacopladas (`DataManager`) para activar o ajustar rotaciones sin necesidad de aprobar nuevos binarios largos en tiendas móviles.',
    ],
    practicalExample:
      'En mayo el calendario activa Operación Gibraltar: el servidor publica objetivos comunitarios de escolta, los jugadores ganan puntos de fidelización ayudando en convoyes y desbloquean pintura conmemorativa gratuita.',
    crossReferences: ['GDB-14', 'GDB-29', 'GDB-39', 'GDB-40'],
    dependentBibles: ['Business Bible', 'Live Ops Plan v1.2.5', 'Production Bible'],
  },
  {
    id: 'ch_39',
    number: 39,
    code: 'GDB-39',
    partId: 'part_8_liveops_governance',
    title: 'Temporadas',
    ownerDiscipline: 'Live Operations & Economy Design',
    designIntent:
      'Estructurar el año en cuatro grandes Temporadas trimestrales de 100 niveles cada una mediante el Pase del Estrecho, manteniendo ritmo constante de metas sin prácticas predatorias.',
    coreRules: [
      'Pase del Estrecho de 100 Niveles: Progresión lineal clara (250 XP por nivel) alimentada por jugar normalmente (combate, exploración, misiones) y por Misiones Exclusivas Semanales del Pase.',
      'Doble Rama Justa: La rama gratuita entrega Créditos CR, planos de refugio, gestos, vehículos estándar y hasta 400 Faros (FL) gratuitos; la rama premium entrega cosméticos, música, mascotas de refugio y arma conmemorativa nivel 100 con stats idénticas.',
      'Progresión multiplataforma unificada: Un nivel subido jugando 15 minutos en teléfono avanza exactamente igual en tu cuenta de PC.',
      'Cero FOMO tóxico en mecánicas: Ninguna arma funcional ni plano de supervivencia útil queda jamás atrapado en un pase caducado.',
    ],
    systemInteractions: [
      'LiveOpsManager escucha eventos de `CombatManager`, `QuestManager` y `WorldManager` para otorgar XP del Pase sin código acoplado en esos gestores.',
    ],
    playerExperienceTarget:
      'Cada partida deja un avance visible hacia la siguiente recompensa del Pase del Estrecho, incluso si solo pudiste jugar veinte minutos.',
    technicalConstraints: [
      'Sincronización idempotente de recompensas desbloqueadas para impedir duplicaciones si se reclama una recompensa al mismo tiempo desde móvil y PC.',
    ],
    practicalExample:
      'Al explorar el Búnker Norte y completar la misión semanal "Resistencia al Levante", el jugador sube del nivel 49 al 50 del Pase y desbloquea tanto el Farol de Latón (gratis) como la pintura "Patrulla del Cabo" (premium, misma velocidad).',
    crossReferences: ['GDB-29', 'GDB-36', 'GDB-38', 'GDB-41'],
    dependentBibles: ['Business Bible', 'Live Ops Plan v1.2.5', 'QA Bible'],
  },
  {
    id: 'ch_40',
    number: 40,
    code: 'GDB-40',
    partId: 'part_8_liveops_governance',
    title: 'Diseño de expansiones',
    ownerDiscipline: 'Creative Director & World Design',
    designIntent:
      'Ampliar el mundo y la profundidad mecánica año tras año mediante cuatro grandes expansiones geográficas sin dividir a la comunidad ni romper el equilibrio previo.',
    coreRules: [
      'Expansión I — Gibraltar (Año 1 Q4): El Peñón fortificado, túneles navales subterráneos, generadores eléctricos y origen de la cuarentena.',
      'Expansión II — Aeropuerto (Año 2 Q3): Pista internacional en la niebla, hangares de carga, torre de control, defensa de radar y vehículos utilitarios.',
      'Expansión III — Islas del Estrecho (Año 3 Q3): Archipiélago costero, navegación marítima con oleaje avanzado, refugios flotantes y buceo somero.',
      'Expansión IV — La Sierra (Año 4 Q3): Cordillera boscosa norte, embalses hidroeléctricos, supervivencia térmica ante frío extremo y fauna alpina.',
      'Regla anti-fragmentación: Los objetos cosméticos, mejoras técnicas del motor y cambios climáticos base se comparten globalmente; las expansiones añaden regiones físicas, campañas y mecánicas propias de su bioma.',
    ],
    systemInteractions: [
      'Cada expansión se registra como módulo adicional en `WorldManager`, `DataManager` y `QuestManager`, heredando el mismo `SaveManager` y economía CR.',
    ],
    playerExperienceTarget:
      'Sentir el mismo asombro de descubrimiento al cruzar por primera vez hacia Gibraltar o zarpar rumbo a las Islas que en el primer día de lanzamiento.',
    technicalConstraints: [
      'Las expansiones se empaquetan como módulos descargables opcionales en dispositivos móviles para que quien no la posea o tenga poco almacenamiento no sufra descargas innecesarias de texturas pesadas.',
    ],
    practicalExample:
      'Un jugador con la Edición Estándar puede jugar cooperativamente en el Pueblo Pesquero junto a un amigo con la Edición Coleccionista que luce el fusil conmemorativo de Gibraltar sin barreras de compatibilidad.',
    crossReferences: ['GDB-03', 'GDB-07', 'GDB-19', 'GDB-38'],
    dependentBibles: ['Production Bible', 'Narrative Bible', 'Art Bible', 'Business Bible'],
  },
  {
    id: 'ch_41',
    number: 41,
    code: 'GDB-41',
    partId: 'part_8_liveops_governance',
    title: 'Equilibrio del juego',
    ownerDiscipline: 'Principal Systems & Balance Designer',
    designIntent:
      'Mantener una matriz matemática rigurosa donde todas las armas, fuentes de ingresos, peligros ambientales y dispositivos multiplataforma coexistan sin estrategias dominantes rotas ni Pay-to-Win.',
    coreRules: [
      'Matriz Balística de Roles (sin armas obsoletas): Cuchillo (0 ruido, emergencia/sigilo), Pistola 9mm (28 daño, movilidad y respaldo fiable), Escopeta 12G (5 perdigones × 18 daño, letal a corta distancia y alto ruido), Fusil de Asalto (38 daño, versatilidad media), Rifle de Precisión (92 daño, alto alcance, cadencia lenta).',
      'Auditoría Anti-Pay-to-Win (Las 5 Prohibiciones de v1.2.5): Prohibido comprar ventaja competitiva, poder exclusivo, armas superiores, vehículos con mejores estadísticas o bloquear contenido esencial tras pagos.',
      'Equilibrio Cross-Platform PC vs Móvil: La diferencia de precisión entre ratón y pantalla táctil se compensa con TTK legible, coberturas generosas, importancia de posicionamiento/sonido y una asistencia táctil sutil que nunca iguala un aimbot.',
      'Paridad Económica: Un jugador gratuito debe poder sostener munición, reparaciones y comercio completo en CR con margen positivo jugando misiones o saqueo inteligente.',
    ],
    systemInteractions: [
      'DataManager centraliza todas las constantes numéricas en tablas auditables (`weapons`, `items`, `vehicles`, `recipes`, `monetization_rules`).',
    ],
    playerExperienceTarget:
      'No existe "el único arma buena del juego": llevar escopeta en las Ruinas o rifle en el Desguace son decisiones tácticas genuinas.',
    technicalConstraints: [
      'Telemetría agregada anónima (tasas de victoria por arma, duración de combates, inflación de CR) revisada semanalmente antes de ajustar parámetros en DataManager.',
    ],
    practicalExample:
      'Si la telemetría muestra que el Fusil de Asalto supera el 70% de uso frente a la Escopeta en interiores, el equipo ajusta ligeramente su dispersión en movimiento o el coste de munición 5.56 en mercaderes sin nerfear su identidad.',
    crossReferences: ['GDB-02', 'GDB-12', 'GDB-14', 'GDB-31', 'GDB-43'],
    dependentBibles: ['Balance Sheets', 'QA Bible', 'Technical Bible'],
  },
  {
    id: 'ch_42',
    number: 42,
    code: 'GDB-42',
    partId: 'part_8_liveops_governance',
    title: 'Riesgos de diseño y estrategias de mitigación',
    ownerDiscipline: 'Creative Director & Principal Designer',
    designIntent:
      'Identificar proactivamente los puntos críticos donde un proyecto de mundo abierto persistente multiplataforma suele fracasar y establecer contramedidas estructurales antes de que ocurran.',
    coreRules: [
      'Riesgo 1 — Desigualdad PC vs Móvil en PvP: Mitigado mediante zonas santuario seguras, foco cooperativo mayoritario, TTK legible y emparejamiento opcional por tipo de control.',
      'Riesgo 2 — Inflación económica o duplicación de objetos: Mitigado con sumideros del 5% en Mercado Global, transacciones atómicas en servidor y ausencia de conversión de dinero real en CR.',
      'Riesgo 3 — Griefing y toxicidad en mundo persistente: Mitigado con áreas seguras en asentamientos, penalización de reputación ante fuego amigo, botón instantáneo de silencio en chat de proximidad y botín instanciado.',
      'Riesgo 4 — Fatiga de contenido entre expansiones: Mitigado con el calendario de 12 meses, rotación de los 8 Eventos Mundiales, eventos dinámicos en carretera y misiones semanales del Pase.',
      'Riesgo 5 — Corrupción de partidas guardadas al escalar años: Mitigado mediante contratos `ISaveable` versionados con migración segura y validación anti-NaN.',
    ],
    systemInteractions: [
      'SaveManager, PlayerManager y LiveOpsManager implementan saneamiento defensivo automático al cargar ranuras de versiones anteriores.',
    ],
    playerExperienceTarget:
      'Un servicio fiable donde ni tramposos, ni desequilibrios de plataforma ni parches defectuosos arruinan el progreso acumulado del jugador.',
    technicalConstraints: [
      'Todas las validaciones críticas de combate, comercio y guardado se diseñan asumiendo cliente no confiable ("Never trust the client") para el modo multijugador.',
    ],
    practicalExample:
      'Al migrar una partida antigua de v0.1 hacia v1.2.5 donde faltaban campos nuevos de vehículos o LiveOps, `PlayerManager` y `LiveOpsManager` restauran valores iniciales seguros sin lanzar errores de renderizado.',
    crossReferences: ['GDB-03', 'GDB-14', 'GDB-31', 'GDB-41'],
    dependentBibles: ['QA Bible', 'Technical Bible', 'Production Bible', 'Studio Manual'],
  },
  {
    id: 'ch_43',
    number: 43,
    code: 'GDB-43',
    partId: 'part_8_liveops_governance',
    title: 'KPIs de diseño para evaluar la experiencia del jugador',
    ownerDiscipline: 'Design Analytics & Production',
    designIntent:
      'Medir objetivamente si el diseño está cumpliendo sus promesas de diversión, justicia y estabilidad multiplataforma —no solo métricas de facturación— para guiar las decisiones de ajuste.',
    coreRules: [
      'Salud de Experiencia Inicial (FTUE): >= 82% de nuevos jugadores completan el primer rescate/abastecimiento en Pueblo Pesquero durante los primeros 20 minutos.',
      'Equilibrio de Supervivencia y Combate: Mortalidad por hambre/sed < 8% tras la primera hora (indica claridad, no castigo injusto); distribución de uso de armas < 40% en cualquier categoría única.',
      'Salud Social y Cooperativa: Tasa de interacción cooperativa (trueque, reanimación o escuadrón) >= 45% en sesiones multijugador de más de 30 minutos; tasa de reportes de toxicidad < 0.5%.',
      'Equidad Económica y Anti-P2W: Diferencia de tasa de supervivencia y ratio K/D entre jugadores gratuitos y compradores de tienda/pase = 0% estadísticamente significativo.',
      'Estabilidad Técnica Multiplataforma: >= 58 FPS medios en perfil PC recomendado y >= 30 FPS estables en gama móvil objetivo con latencia de evento < 120 ms.',
    ],
    systemInteractions: [
      'EventBus provee puntos de instrumentación limpia (`combat:entity_killed`, `quest:updated`, `save:completed`, `liveops:state_updated`) hacia futuros recolectores analíticos anónimos en la Technical Bible.',
    ],
    playerExperienceTarget:
      'Cada parche mejora el juego escuchando tanto el feedback cualitativo de la comunidad (PTR) como datos reales de experiencia sin perder la visión creativa.',
    technicalConstraints: [
      'La telemetría debe ser estrictamente agregada y respetuosa con GDPR/privacidad móvil, sin mostrar contadores falsos ni distraer al jugador en interfaz.',
    ],
    practicalExample:
      'Si los datos de KPI detectan que el 35% de jugadores móviles abandona antes de entender cómo repostar combustible en el 4x4, UX rediseña el botón contextual de repostaje en lugar de subir la capacidad del tanque.',
    crossReferences: ['GDB-03', 'GDB-35', 'GDB-41', 'GDB-42'],
    dependentBibles: ['Production Bible', 'Business Bible', 'QA Bible', 'Technical Bible'],
  },
  {
    id: 'ch_44',
    number: 44,
    code: 'GDB-44',
    partId: 'part_8_liveops_governance',
    title: 'Apéndices y glosario',
    ownerDiscipline: 'Creative Direction & All Leads',
    designIntent:
      'Consolidar la matriz oficial de gobierno documental hacia las siete Biblias dependientes del estudio y unificar la terminología exacta utilizada por todos los equipos.',
    coreRules: [
      'Jerarquía documental absoluta: Ante cualquier ambigüedad entre documentos, prevalece la Game Design Bible 1.0 (`PE-GDB-1.0`).',
      'Mantenimiento continuo: Ningún sistema nuevo entra en producción sin actualizar su capítulo correspondiente, su entrada de tabla en `DataManager` y su trazabilidad de pruebas en la `QA Bible`.',
      'Sincronización bilingüe: Todo término maestro definido en el glosario posee equivalente oficial verificado en Español e Inglés.',
    ],
    systemInteractions: [
      'La tabla `game_design_bible` registrada en `DataManager` y el lector integrado en la aplicación mantienen esta referencia siempre accesible para el equipo y evaluadores.',
    ],
    playerExperienceTarget:
      'Cohesión total del producto final: que la narrativa, el arte, el sonido, las mecánicas y la monetización parezcan nacidos de una sola mente creativa.',
    technicalConstraints: [
      'Control de versiones estricto siguiendo esquema semántico (`Major.Minor.Patch`) ligado a hitos del proyecto (`v0.1` -> `v1.1` -> `v1.2.5` -> `GDB 1.0`).',
    ],
    practicalExample:
      'Cuando Art Bible diseña el Uniforme de la Guardia o Technical Bible implementa la replicación de torretas, ambos consultan `GDB-17`, `GDB-25` y `GDB-41` para respetar colores, radios de alcance y paridad de blindaje.',
    crossReferences: ['Todos los capítulos GDB-01 a GDB-43', 'Plan Maestro v1.2.5'],
    dependentBibles: [
      'Technical Bible',
      'Art Bible',
      'Narrative Bible',
      'Business Bible',
      'QA Bible',
      'Production Bible',
      'Studio Manual',
    ],
  },
];

export const CROSS_BIBLE_MATRIX: readonly CrossBibleMapping[] = [
  {
    bible: 'Technical Bible',
    scope: 'Implementación en Unity 6 LTS, arquitectura modular `ISystem`/`EventBus`/`ISaveable`/`IReplicable`, netcode HOST/CLIENT y optimización de memoria PC/Móvil.',
    inheritedContracts: 'Todos los sistemas deben respetar las reglas de latencia, persistencia segura sin NaN y separación estricta entre estado jugable y cosméticos.',
    primaryChapters: [1, 2, 3, 7, 10, 17, 18, 24, 30, 31, 42],
  },
  {
    bible: 'Art Bible',
    scope: 'Dirección de arte realista costera del Estrecho, siluetas de facciones/infectados, iluminación día/noche, clima visual y cosméticos de 10 categorías.',
    inheritedContracts: 'Respetar legibilidad de siluetas en niebla, contraste mínimo WCAG AA en UI/entorno y cero distorsión de hitboxes en skins de armas o vehículos.',
    primaryChapters: [1, 7, 8, 19, 20, 21, 29, 34, 38],
  },
  {
    bible: 'Narrative Bible',
    scope: 'Canon del colapso biológico en el Estrecho, arcos de las 3 facciones, biografías de Elena/Kael/Varga, misiones, lore encriptado e historias de armas conmemorativas.',
    inheritedContracts: 'Coherencia tonal realista, brevedad en diálogos en pantalla móvil y convergencia entre capítulos principales y expansiones.',
    primaryChapters: [1, 8, 23, 25, 26, 27, 40],
  },
  {
    bible: 'Business Bible',
    scope: 'Ediciones Estándar/Deluxe/Coleccionista, economía CR/FL, Tienda Oficial de 10 categorías, Pase del Estrecho, packs justos y proyecciones a 5 años.',
    inheritedContracts: 'Cumplimiento estricto de las 5 Prohibiciones Anti-Pay-to-Win y ausencia total de cajas aleatorias de pago.',
    primaryChapters: [2, 3, 14, 15, 38, 39, 40, 41],
  },
  {
    bible: 'QA Bible',
    scope: 'Matrices de pruebas de combate, migración de guardados antiguos, validación anti-explotación P2P, pruebas táctiles/PC y auditoría de paridad estadística.',
    inheritedContracts: 'Cada parche valida cero regresiones de FPS en móvil, integridad de `ISaveable` y paridad exacta entre objetos estándar y conmemorativos.',
    primaryChapters: [11, 13, 15, 24, 31, 35, 41, 42, 43],
  },
  {
    bible: 'Production Bible',
    scope: 'Hitos trimestrales, calendario anual de 12 meses de Live Ops, pipeline de expansiones Gibraltar/Aeropuerto/Islas/Sierra y asignación por disciplinas.',
    inheritedContracts: 'Priorizar estabilidad arquitectónica antes que volumen superficial y cumplir ventanas de pruebas PTR previas a cada gran actualización.',
    primaryChapters: [3, 6, 38, 39, 40, 43],
  },
  {
    bible: 'Studio Manual',
    scope: 'Procesos de revisión creativa, gobernanza de cambios sobre la Game Design Bible, políticas de moderación en chat de proximidad y estándares de accesibilidad.',
    inheritedContracts: 'Ninguna modificación de diseño entra al repositorio sin trazabilidad cruzada hacia este documento maestro.',
    primaryChapters: [2, 32, 35, 42, 44],
  },
];

export const BIBLE_GLOSSARY: readonly BibleGlossaryTerm[] = [
  {
    id: 'gl_eventbus',
    term: 'EventBus',
    category: 'Arquitectura',
    definition: 'Bus central de eventos tipados (síncronos y en cola diferida) que permite a los gestores comunicarse sin acoplamiento directo ni dependencias circulares.',
    relatedChapters: [2, 3, 26],
  },
  {
    id: 'gl_isystem',
    term: 'ISystem / ISaveable / IReplicable',
    category: 'Arquitectura',
    definition: 'Contratos fundamentales del motor para inicialización por fases (0–3), persistencia multi-ranura versionada y replicación de red autoritativa.',
    relatedChapters: [2, 3, 30, 42],
  },
  {
    id: 'gl_cr',
    term: 'Créditos del Estrecho (CR)',
    category: 'Economía',
    definition: 'Moneda gratuita obtenida exclusivamente jugando (misiones, botín, comercio). Única moneda admitida para armas, munición, medicinas y mercado funcional.',
    relatedChapters: [14, 15, 38, 41],
  },
  {
    id: 'gl_fl',
    term: 'Faros (FL)',
    category: 'Economía',
    definition: 'Moneda premium opcional destinada únicamente a cosméticos de las 10 categorías de tienda, Pase del Estrecho estético y packs de ahorro sin ventaja. Obtenible también gratis en el Pase y Fidelización.',
    relatedChapters: [14, 38, 39],
  },
  {
    id: 'gl_pase',
    term: 'Pase del Estrecho',
    category: 'Live Ops',
    definition: 'Pase de temporada de 100 niveles con rama gratuita y rama premium estrictamente cosmética, acompañado de misiones semanales temáticas.',
    relatedChapters: [36, 38, 39],
  },
  {
    id: 'gl_paridad',
    term: 'Paridad Estadística (Anti-P2W)',
    category: 'Equilibrio',
    definition: 'Garantía técnica por la cual cualquier arma conmemorativa, vehículo especial, ropa o mochila de pago conserva exactamente el mismo daño, velocidad, resistencia y carga que su equivalente gratuito.',
    relatedChapters: [2, 13, 18, 19, 38, 41],
  },
  {
    id: 'gl_levante',
    term: 'Temporal de Levante',
    category: 'Mundo y Clima',
    definition: 'Evento mundial periódico de clima tormentoso intenso que altera visibilidad, oleaje marítimo y aparición de chatarra arrastrada a la costa.',
    relatedChapters: [19, 20, 29, 38],
  },
  {
    id: 'gl_poi',
    term: 'POI (Punto de Interés)',
    category: 'Mundo Abierto',
    definition: 'Sector geográfico con identidad táctica, narrativa y económica propia (ej. Cabo Negro, Pueblo Pesquero, Puente del Estrecho, Búnker Norte).',
    relatedChapters: [7, 8, 9],
  },
  {
    id: 'gl_ai_director',
    term: 'AI Director',
    category: 'IA y Simulación',
    definition: 'Módulo supervisor de `AIManager` que regula presión de hordas, patrullas y eventos dinámicos según ciclo solar, clima y ruido acústico.',
    relatedChapters: [21, 24, 28],
  },
  {
    id: 'gl_ttk',
    term: 'TTK (Time-to-Kill)',
    category: 'Combate y PvP',
    definition: 'Tiempo medio necesario para abatir a un oponente; calibrado en PROJECT ESTRECHO para premiar cobertura y táctica en lugar de eliminaciones instantáneas sin margen de reacción.',
    relatedChapters: [31, 41, 43],
  },
  {
    id: 'gl_ptr',
    term: 'PTR (Servidor de Pruebas Públicas)',
    category: 'Fidelización y QA',
    definition: 'Entorno experimental previo a grandes parches donde la comunidad valida equilibrio y expansiones a cambio de recompensas de Fidelización.',
    relatedChapters: [38, 42, 43],
  },
  {
    id: 'gl_ftue',
    term: 'FTUE (First Time User Experience)',
    category: 'UX y KPIs',
    definition: 'Los primeros 15–20 minutos de partida desde la aparición en Cabo Negro hasta completar las bases de supervivencia, comercio y combate en Pueblo Pesquero.',
    relatedChapters: [6, 34, 43],
  },
];
