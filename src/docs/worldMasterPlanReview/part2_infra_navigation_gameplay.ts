import { WorldReviewItem } from './types';

export const WMPR_ITEMS_PART_2: readonly WorldReviewItem[] = [
  {
    id: 'wmpr_18',
    number: 18,
    code: 'WMPR-18',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Puertos',
    status: 'Excelente',
    technicalJustification:
      'El plano consolida un sistema portuario asimétrico muy sólido: `Puerto Industrial` al este de `Puerto Bahía` con cuatro espigones profundos para carga pesada/contenedores, dársena urbana integrada en `Puerto Bahía`, muelle civil de acceso en la cara norte de `Nueva Ceuta` y embarcaderos secundarios en `Gibraltar`.',
    developmentImpact:
      'Soporta economía marítima (`GDB-15`), atraque multi-embarcación (`GDB-19`), puntos de viaje rápido pagados con CR y eventos como `Festival del Puerto`.',
    risk: 'Falta el icono explícito de ancla (`Puerto`) en las dársenas de `Nueva Ceuta` y `Gibraltar` dentro de la capa simbólica superior, aunque los muelles están dibujados.',
    recommendation:
      'Activar iconos de ancla de sub-nivel sobre los muelles de `Nueva Ceuta` y `Gibraltar` en el mapa táctico del jugador sin alterar la traza física portuaria.',
    priority: 'Media',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de iconografía en capa UI sobre el plano: añadir marcador de ancla secundario en los muelles visibles de Nueva Ceuta y Gibraltar para que coincida con la Leyenda.',
    bibleRelations: ['PE-AB-1.0 (AB-14, AB-18)', 'PE-GDB-1.0 (GDB-15, GDB-19)', 'PE-SIM-1.0'],
  },
  {
    id: 'wmpr_19',
    number: 19,
    code: 'WMPR-19',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Faros',
    status: 'Excelente',
    technicalJustification:
      'Cuatro faros estratégicamente triangulados alrededor de las aguas del Estrecho: `Tarifa Norte` (entrada oeste), `Isla del Faro` (pivote suroeste), `Isla de las Palomas` (eje central del canal) y `Costa de Levante` (extremo suroriental de Nueva Ceuta). Crean líneas de visión luminosas continuas durante niebla y noche (`AB-03`, `AB-17`, `GDB-07`).',
    developmentImpact:
      'Refuerzan directamente la temática de la `Hermandad del Faro` y garantizan orientación sin HUD incluso durante `Temporal de Levante`.',
    risk: 'Sincronizar el alcance visual real del haz volumétrico con la distancia de culling de cuadrantes vecinos en perfil móvil.',
    recommendation:
      'Implementar los faros como marcadores globales persistentes (`Global Landmark Anchor` fuera de carga de chunk completo) para que su haz rotatorio sea visible a 1.5–2 km con mínimo gasto CPU.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Triangulación lumínica perfecta sobre el plano; la solución técnica ocurre en capa de streaming global del faro.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07, GDB-09)', 'PE-AB-1.0 (AB-03, AB-17)', 'PE-AU-1.0', 'PE-SIM-1.0'],
  },
  {
    id: 'wmpr_20',
    number: 20,
    code: 'WMPR-20',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Bases militares',
    status: 'Mejorable',
    technicalJustification:
      'Aunque la Leyenda incluye el símbolo oficial `Base Militar` (estrella roja en círculo) y la narrativa de `Gibraltar`, `Puerto Bahía` y `Frontera Sur` describe guarniciones activas de la Guardia y Vigilantes, en el plano macro actual no aparece estampado ningún icono de `Base Militar`.',
    developmentImpact:
      'Los equipos de Level Design, Encounters y AI necesitan saber exactamente dónde ubicar guarniciones, armerías militares y zonas restringidas de alto nivel.',
    risk: 'Ambigüedad entre la Leyenda y la lectura rápida del jugador sobre dónde esperan controles armados severos.',
    recommendation:
      'Colocar en la capa de iconos tácticos 3 marcadores de `Base Militar` sin cambiar el relieve: (1) sector norte fortificado de `Puerto Bahía` / entrada `A-369`, (2) complejo interior de `Gibraltar`, y (3) guarnición de `Monte Hacho` / `Frontera Sur`.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de marcadores (sin tocar geografía): añadir los pines de `Base Militar` ya contemplados en la Leyenda para dar uso real al símbolo.',
    bibleRelations: ['PE-GDB-1.0 (GDB-08)', 'PE-NB-1.0 (NB-10, NB-19)', 'PE-TB-1.0 (TB-19)'],
  },
  {
    id: 'wmpr_21',
    number: 21,
    code: 'WMPR-21',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Hospitales',
    status: 'Mejorable',
    technicalJustification:
      'La Leyenda define explícitamente el símbolo `Hospital` (cruz roja en fondo blanco), pero el plano macro no muestra ningún marcador médico ni en `Puerto Bahía` ni en `Nueva Ceuta` ni en `Valle Verde`. En un juego de supervivencia con infección y metabolismo (`GDB-11`, `GDB-12`), los nodos sanitarios son críticos.',
    developmentImpact:
      'Obliga al equipo de Level Design a definir antes de Alpha dónde están las clínicas saqueables y puestos médicos de la Hermandad.',
    risk: 'Jugadores nuevos o heridos no identifican rutas médicas de emergencia si los hospitales quedan invisibles en el mapa maestro.',
    recommendation:
      'Estampar en la capa táctica al menos 2 marcadores de `Hospital`: Hospital Comarcal al oeste de `Puerto Bahía` y Puesto Clínico/Hospital de `Nueva Ceuta` (y un dispensario menor en `Valle Verde`).',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de iconografía de Leyenda (sin cambiar calles ni costa): añadir 2–3 iconos de Hospital sobre el plano táctico.',
    bibleRelations: ['PE-GDB-1.0 (GDB-08, GDB-12)', 'PE-NB-1.0 (NB-08, NB-18)'],
  },
  {
    id: 'wmpr_22',
    number: 22,
    code: 'WMPR-22',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Túneles',
    status: 'Mejorable',
    technicalJustification:
      'El símbolo `Túnel` aparece en la Leyenda oficial, y `AB-15` exige galerías en roca viva para el Peñón, además de posibles pasos subterráneos en `Sierra de los Alcornocales` y `Monte Hacho`; sin embargo, en la ilustración macro actual no hay iconos de bocas de túnel visibles.',
    developmentImpact:
      'Los túneles resuelven dos problemas críticos a la vez: sirven como rutas alternativas antibloqueo (Gibraltar / Sierra / Monte Hacho) y como transiciones oclusivas perfectas para streaming subterráneo (`TB-46`, `TB-49`).',
    risk: 'Si no se fijan sus bocas antes de producción de terreno, el equipo de Terrain deberá reesculpir laderas ya texturizadas.',
    recommendation:
      'Fijar 3 bocas de `Túnel` en capa táctica: (1) paso interior en `Gibraltar`, (2) túnel vial de enlace en `A-369` hacia `Sierra de los Alcornocales`, y (3) galería defensiva bajo `Monte Hacho`.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de anotación de nodos (sin rediseñar regiones): marcar los 3 portales de túnel sobre la capa técnica del plano antes de esculpir terrenos.',
    bibleRelations: ['PE-AB-1.0 (AB-15)', 'PE-TB-1.0 (TB-46, TB-49)'],
  },
  {
    id: 'wmpr_23',
    number: 23,
    code: 'WMPR-23',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Puntos de interés',
    status: 'Bueno',
    technicalJustification:
      'Las macro-localizaciones con etiqueta tipográfica cubren muy bien la estructura mayor del mapa (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`, `Monte Hacho`, `Frontera Sur`, `Costa de Levante`, islas), mientras que la estrella amarilla `Punto de Interés` de la Leyenda solo figura de forma genérica para futuros micro-POIs.',
    developmentImpact:
      'Permite separar visualmente los macro-sectores de orientación temprana de los POIs descubribles bajo niebla de guerra (`GDB-09`).',
    risk: 'Confusión si un mismo mapa mezcla todos los micro-secretos revelados desde el minuto 0.',
    recommendation:
      'Reservar el icono de estrella amarilla (`Punto de Interés`) exclusivamente para revelación progresiva in-game (`world:poi_discovered`) sobre pecios, miradores, estaciones de radar y almacenes ocultos.',
    priority: 'Baja',
    requiresMapModification: false,
    mapModificationRationale:
      'No exige modificar el plano base: mantener los macro-rótulos fijos y activar estrellas amarillas al explorar.',
    bibleRelations: ['PE-GDB-1.0 (GDB-09)', 'PE-TB-1.0 (TB-12)'],
  },
  {
    id: 'wmpr_24',
    number: 24,
    code: 'WMPR-24',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Rutas marítimas',
    status: 'Excelente',
    technicalJustification:
      'Las líneas punteadas navales con buques mercantes dibujados conectan lógicamente el eje oeste-este del Estrecho y bifurcan entre `Puerto Industrial`, `Gibraltar`, las tres islas y el puerto norte de `Nueva Ceuta`. Reflejan exactamente la dualidad tráfico principal vs cabotaje/contrabando.',
    developmentImpact:
      'Define de inmediato las rutas de patrulla naval, líneas de suministro entre facciones, zonas de naufragios dinámicos y trayectos de embarcaciones de jugador (`GDB-19`).',
    risk: 'Tramos largos al nordeste de `Nueva Ceuta` o al oeste de `Isla del Faro` podrían percibirse demasiado planos en tiempo despejado.',
    recommendation:
      'Añadir boyas cardinales sonoras, pequeños pesqueros a la deriva y manchas de corriente entre islas para dar textura espacial y referencia de velocidad sobre el agua.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Traza marítima brillante y fiel; el enriquecimiento se realiza con props náuticos en el océano.',
    bibleRelations: ['PE-GDB-1.0 (GDB-19, GDB-20)', 'PE-NB-1.0 (NB-12)', 'PE-SIM-1.0'],
  },
  {
    id: 'wmpr_25',
    number: 25,
    code: 'WMPR-25',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Rutas terrestres',
    status: 'Excelente',
    technicalJustification:
      'Ambas masas continentales poseen redes de conectividad redundantes: en el oeste, `Tarifa Norte` – `Campos del Sur` – `Aeropuerto` – `Puerto Bahía` – `Valle Verde` forman circuitos internos; en el este, `Nueva Ceuta` – `Monte Hacho` – `Costa de Levante` – `Frontera Sur` componen un circuito cerrado continuo.',
    developmentImpact:
      'Evita la frustración de callejones sin salida largos al conducir y ofrece flanqueos constantes ante barricadas de facciones.',
    risk: 'El enlace norte `Puerto Bahía` → `Gibraltar` → `Sierra` depende demasiado del eje `A-7`/`A-369`.',
    recommendation:
      'Mantener una pista forestal secundaria (`Carretera Secundaria`) en las estribaciones norte que bordeé `A-369` hacia el flanco occidental de la Sierra como alternativa off-road para vehículos 4×4.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Caminos ya visibles en la textura rural norte; basta con marcarlos como navmesh vehicular transitable en nivel.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07, GDB-18)', 'PE-AB-1.0 (AB-21)'],
  },
  {
    id: 'wmpr_26',
    number: 26,
    code: 'WMPR-26',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Rutas de exploración',
    status: 'Muy bueno',
    technicalJustification:
      'El diseño invita a encadenar exploración por gradientes: granjas tranquilas de `Valle Verde` → acantilados de `Tarifa Norte` → ruinas costeras/pistas del `Aeropuerto` → salto en lancha por `Isla del Faro` / `Las Palomas` / `Tiranos` → exploración vertical en `Monte Hacho` y `Gibraltar`.',
    developmentImpact:
      'Sostiene la regla de exploración sin marcadores burocráticos (`GDB-09`): faros visibles, buques varados, humos de campamento y emisoras de radio.',
    risk: 'El centro-norte de `Sierra de los Alcornocales` podría sentirse vacío en lanzamiento si no tiene ruinas de vigilancia forestal ni atalayas iniciales.',
    recommendation:
      'Ubicar torres de vigilancia contra incendios y un repetidor de radio `144.8 MHz` accesibles en los primeros pliegues de la Sierra para recompensar la exploración hacia el norte.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Geografía excelente para exploración; solo poblar micro-hitos en las faldas de la Sierra.',
    bibleRelations: ['PE-GDB-1.0 (GDB-09)', 'PE-NB-1.0 (NB-11)', 'PE-AU-1.0'],
  },
  {
    id: 'wmpr_27',
    number: 27,
    code: 'WMPR-27',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Rutas comerciales',
    status: 'Excelente',
    technicalJustification:
      'La economía asimétrica encaja como un guante en el plano: productos agrícolas y agua limpia de `Valle Verde` / `Campos del Sur` convergen por carretera hacia `Puerto Bahía`; piezas industriales y metal de `Puerto Industrial` cruzan por mar (esquivando al Cartel en las islas) hacia `Nueva Ceuta`; bienes médicos y suministros locales salen de `Nueva Ceuta`.',
    developmentImpact:
      'Hace tangible `FactionEconomyManager` (`GDB-15`): el jugador descubre físicamente por qué sube el precio de alimentos o combustible según qué ruta sea bloqueada en un evento.',
    risk: 'Si todos los tráficos de la IA se concentran en una sola línea marítima central, los contrabandistas del jugador elegirán rutas idénticas en cada sesión.',
    recommendation:
      'Trazar 3 corredores marítimos diferenciados (Norte vigilado por Guardia, Central vía `Las Palomas`, Sur furtivo bajo `Tiranos`) con riesgo/beneficio distinto.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'El plano ya sugiere múltiples estelas navales; basta asignar pesos de riesgo y rutas en simulación.',
    bibleRelations: ['PE-GDB-1.0 (GDB-15, GDB-19)', 'PE-NB-1.0 (NB-11, NB-19)'],
  },
  {
    id: 'wmpr_28',
    number: 28,
    code: 'WMPR-28',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Emboscadas naturales',
    status: 'Muy bueno',
    technicalJustification:
      'Puntos obvios de emboscada orgánica existen en los desfiladeros de acceso a `Gibraltar`, en el cuello de `Frontera Sur`, en los recodos arbolados entre `Tarifa Norte` y `Campos del Sur`, en los pasillos de contenedores de `Puerto Industrial` y entre los estrechos canales de `Isla de las Palomas`.',
    developmentImpact:
      'Maximiza el rol táctico de la IA y del `Cartel de la Bruma` sin necesidad de construir barricadas artificiales inverosímiles en medio de llanuras abiertas.',
    risk: 'En `Frontera Sur` y la entrada de `Gibraltar`, una emboscada de IA o PvP demasiado punitiva sin ruta alternativa frustrará al jugador solitario.',
    recommendation:
      'Asegurar siempre 1 ruta de flanqueo a pie/escalada o acantilado lateral en cada paso estrecho para contrarrestar emboscadas mediante reconocimiento previo con prismáticos.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Se resuelve en geometría local de micro-terreno y elevaciones laterales sin alterar el mapa maestro.',
    bibleRelations: ['PE-GDB-1.0 (GDB-13, GDB-22, GDB-25)', 'PE-AB-1.0 (AB-16)'],
  },
  {
    id: 'wmpr_29',
    number: 29,
    code: 'WMPR-29',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Verticalidad',
    status: 'Muy bueno',
    technicalJustification:
      'Fuerte gradiente vertical en toda la escena: desde cota `0 m` en bahía y playas hasta azoteas medias en `Puerto Bahía` (+12–25 m), terrazas escalonadas de `Nueva Ceuta` (+10–45 m), cumbre fortificada de `Monte Hacho` (+180 m), cornisa de `Gibraltar` (+350 m) y estribaciones norte de `Sierra de los Alcornocales`.',
    developmentImpact:
      'Aporta ventaja táctica real en combate de largo alcance, oteo con prismáticos, tirolinas/escaleras y planeo de rutas visuales (`AB-12`, `AB-15`).',
    risk: 'En controles táctiles móviles, apuntar verticalmente desde lo alto de `Gibraltar` o `Monte Hacho` requiere auto-asistencia equilibrada y cámara estable (`AB-12`).',
    recommendation:
      'Aplicar la métrica modular estandarizada (`3.2 m/planta`, petos `1.1 m`) de `AB-12` y limitar la verticalidad jugable de `Sierra` y `Gibraltar` a plataformas claras sin laderas resbaladizas frustrantes.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Las cotas dibujadas en el plano transmiten claramente esta lectura vertical; sin modificaciones de mapa.',
    bibleRelations: ['PE-AB-1.0 (AB-12, AB-13, AB-15)', 'PE-GDB-1.0 (GDB-10, GDB-13)'],
  },
  {
    id: 'wmpr_30',
    number: 30,
    code: 'WMPR-30',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Visibilidad',
    status: 'Excelente',
    technicalJustification:
      'Las siluetas monumentales (`Peñón de Gibraltar`, `grúas de Puerto Industrial`, `torre del Aeropuerto`, `cumbres de Monte Hacho`, `faros de Isla del Faro / Palomas / Tarifa / Levante`) crean puntos de referencia intervisibles a través de toda la cuenca del Estrecho.',
    developmentImpact:
      'Permite orientarse intuitivamente de día y con balizas de noche, cumpliendo al 100 % la regla de landmarks de `GDB-07` y `AB-03`.',
    risk: 'Si no se controla la distancia de render en móviles (`< 550 draw calls`), el jugador mirando a través del canal podría cargar geometría excesiva de la otra orilla.',
    recommendation:
      'Activar sistema estricto de `Impostors / HLOD` lejanos (`TB-12`, `S0-25`) para representar `Gibraltar`, `Monte Hacho` y grúas del puerto desde la orilla contraria con < 15 draw calls totales.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'La visibilidad espacial del diseño es una de las mayores virtudes del plano; optimización puramente de rendering.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07)', 'PE-AB-1.0 (AB-03)', 'PE-TB-1.0 (TB-12, TB-27)'],
  },
  {
    id: 'wmpr_31',
    number: 31,
    code: 'WMPR-31',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Coberturas',
    status: 'Muy bueno',
    technicalJustification:
      'El reparto entre entornos urbanos densos (`Puerto Bahía`, `Nueva Ceuta`), áreas industriales (`Puerto Industrial`, hangares del `Aeropuerto`), zonas rurales con muros de piedra y bosques (`Valle Verde`, `Sierra`) y campo despejado (`Campos del Sur`, pistas aeroportuarias) genera distintos regímenes de cobertura.',
    developmentImpact:
      'Evita el uso de un solo arquetipo de arma dominante: subfusiles/escopetas rinden en `Nueva Ceuta` y `Puerto Industrial`; rifles tácticos en `Tarifa Norte`, `Aeropuerto` y pasos entre islas.',
    risk: 'Las llanuras de `Campos del Sur` y las pistas del `Aeropuerto` pueden quedar demasiado expuestas ante francotiradores sin cobertura intermedia.',
    recommendation:
      'Distribuir muros de piedra rural, invernaderos semiderruidos, pacas, vehículos quemados y zanjas de drenaje cada 25–35 m en zonas abiertas sin romper su lectura abierta.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Micro-diseño de nivel (`AB-12`, `AB-16`); el plano general ya balancea sectores densos y despejados.',
    bibleRelations: ['PE-GDB-1.0 (GDB-13)', 'PE-AB-1.0 (AB-12, AB-16)'],
  },
  {
    id: 'wmpr_32',
    number: 32,
    code: 'WMPR-32',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Flujo del jugador',
    status: 'Muy bueno',
    technicalJustification:
      'La lectura izquierda-centro-derecha y norte-sur ofrece una progresión espacial intuitiva: zonas rurales/costeras occidentales (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`) → primer núcleo logístico (`Puerto Bahía` + `Aeropuerto`) → cruce marítimo escalonado por las tres islas → enclave cívico-fortificado (`Nueva Ceuta` / `Monte Hacho`) → desafío extremo (`Gibraltar`).',
    developmentImpact:
      'Facilita diseñar la curva de campaña (`NB-25`..`NB-30`) siguiendo rutas naturales de desplazamiento sin saltos geográficos bruscos.',
    risk: 'Sin una guía inicial clara desde el punto de inserción (`Zona Segura` verde no marcada todavía en el plano), jugadores nuevos podrían adentrarse prematuramente en zonas de `Alto Riesgo`.',
    recommendation:
      'Definir `Valle Verde` (sector rural oeste) y un refugio costero en `Costa de Levante` / dársena protegida como nodos `Zona Segura` iniciales que dirijan orgánicamente hacia `Tarifa Norte` y `Puerto Bahía`.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de superposición de zonas de riesgo (colorear verde `Zona Segura` en enclave de arranque según Leyenda) sin alterar carreteras ni asentamientos.',
    bibleRelations: ['PE-GDB-1.0 (GDB-08, GDB-26)', 'PE-NB-1.0 (NB-25)'],
  },
  {
    id: 'wmpr_33',
    number: 33,
    code: 'WMPR-33',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Backtracking',
    status: 'Muy bueno',
    technicalJustification:
      'Las mallas circulares de carreteras en ambos continentes, los cuatro puertos de enlace marítimo y los tres nodos insulares permiten regresar por rutas distintas a las de ida, reduciendo la monotonía.',
    developmentImpact:
      'Encaja con la regla de `GDB-09` ("sin teletransporte gratuito abusivo", solo embarcaderos/convoyes pagados en CR entre zonas aseguradas).',
    risk: 'Cruzar el Estrecho repetidas veces en lancha lenta durante misiones tardías entre `Nueva Ceuta` y `Puerto Bahía` podría volverse repetitivo tras 20 horas.',
    recommendation:
      'Habilitar el servicio de ferry/convoy rápido en CR entre `Puerto Bahía`, `Isla de las Palomas` y `Nueva Ceuta` una vez asegurados sus embarcaderos y tras completar el primer cruce manual.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Sistema económico/logístico sobre puertos ya presentes en el mapa.',
    bibleRelations: ['PE-GDB-1.0 (GDB-09, GDB-15, GDB-19)'],
  },
  {
    id: 'wmpr_34',
    number: 34,
    code: 'WMPR-34',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Densidad del mapa',
    status: 'Muy bueno',
    technicalJustification:
      'Excelente ritmo de densidad alternada: picos de alta complejidad arquitectónica en `Puerto Bahía`, `Puerto Industrial`, `Nueva Ceuta` y `Gibraltar`, equilibrados con valles respirables (`Valle Verde`, `Campos del Sur`), lámina de agua abierta y bosquetes de `Sierra de los Alcornocales`.',
    developmentImpact:
      'Evita la saturación de iconos y fatiga sensorial del jugador a la vez que da margen al motor de streaming para liberar memoria al abandonar zonas densas.',
    risk: 'La franja continua `Puerto Bahía` – `Puerto Industrial` – `Aeropuerto` concentra tres grandes áreas en el cuadrante centro-oeste.',
    recommendation:
      'Asegurar al menos una franja de amortiguación visual/streaming (150–250 m de ribera o zona tampón industrial abierta) entre el borde sur de `Puerto Bahía` y el perímetro norte del `Aeropuerto`.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Espaciado ya legible en el plano; formalizar su anchura exacta como límite de chunk `400×400m` en producción.',
    bibleRelations: ['PE-TB-1.0 (TB-12, TB-30)', 'PE-S0-1.0 (S0-25)'],
  },
  {
    id: 'wmpr_35',
    number: 35,
    code: 'WMPR-35',
    partId: 'wmpr_part_2_infra_navigation_gameplay',
    title: 'Vacíos innecesarios',
    status: 'Muy bueno',
    technicalJustification:
      'El plano aprovecha prácticamente el 100 % de la superficie terrestre útil con identidad clara. En el plano marítimo, la presencia de las 3 islas evita el problema clásico de océanos muertos, quedando únicamente dos franjas amplias de agua al noreste (entre Gibraltar, Nueva Ceuta y el borde este) y al suroeste.',
    developmentImpact:
      'Reduce el desperdicio de horas de arte en terrenos sin gameplay y concentra el esfuerzo de producción en zonas significativas.',
    risk: 'Las esquinas extremas de agua abierta (noreste y suroeste del canal) podrían sentirse vacías si los barcos circulan por allí sin encuentros.',
    recommendation:
      'Declarar el perímetro exterior de esas franjas acuáticas como zona de corrientes fuertes/patrulla de cordón sanitario (límite suave diegético del mundo) y concentrar eventos navales/pecios en el triángulo central entre costas e islas.',
    priority: 'Baja',
    requiresMapModification: false,
    mapModificationRationale:
      'El encuadre del mar funciona muy bien como escenario y borde natural; sin cambios necesarios.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07, GDB-19)', 'PE-NB-1.0 (NB-12)'],
  },
];
