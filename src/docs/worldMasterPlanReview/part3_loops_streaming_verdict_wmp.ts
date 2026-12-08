import {
  WorldMapRegionPin,
  WorldMasterPlanCharter,
  WorldMinorAdjustment,
  WorldReviewItem,
  WorldSpecificAnalysisItem,
} from './types';
import { OFFICIAL_WMP_MAP_ASSET } from './part1_geo_regions_biomes';

export const WMPR_ITEMS_PART_3: readonly WorldReviewItem[] = [
  {
    id: 'wmpr_36',
    number: 36,
    code: 'WMPR-36',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Distribución de recursos',
    status: 'Excelente',
    technicalJustification:
      'Correlación lógica perfecta con las 4 tarjetas inferiores y el canon económico (`GDB-08`, `GDB-15`): `Valle Verde` y `Campos del Sur` aportan alimento/agua limpia; `Puerto Industrial` y `Puerto Bahía` suministran acero, combustible e industria; `El Estrecho` e islas proveen pesca y contrabando; `Nueva Ceuta` concentra refugios y suministros civiles; `Gibraltar` concentra armamento pesado e inteligencia.',
    developmentImpact:
      'Impulsa naturalmente el movimiento entre regiones para craftear o mantener refugios, impidiendo que un jugador acampado en un solo sector sea autosuficiente al 100 %.',
    risk: 'Escasez excesiva de agua o comida limpia lejos de `Valle Verde` si no existen fuentes secundarias tratables en `Nueva Ceuta` o `Sierra`.',
    recommendation:
      'Incorporar aljibes purificables y colectores de lluvia en `Nueva Ceuta` y manantiales en `Sierra de los Alcornocales`, reservando la producción masiva agrícola a `Valle Verde` y `Campos del Sur`.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'La regionalización de recursos del plano es ejemplar; calibración puramente de tablas de spawn.',
    bibleRelations: ['PE-GDB-1.0 (GDB-08, GDB-11, GDB-15, GDB-16)', 'PE-NB-1.0 (NB-11)'],
  },
  {
    id: 'wmpr_37',
    number: 37,
    code: 'WMPR-37',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Distribución de loot',
    status: 'Muy bueno',
    technicalJustification:
      'La jerarquía de peligro (`Alto` en Algeciras y Ceuta, `Muy Alto` en Gibraltar, `Variable` en El Estrecho) estructura un gradiente limpio de rareza y riesgo para contenedores civiles, médicos y militares (`WorldLootCrate`).',
    developmentImpact:
      'Garantiza progresión justa (`anti-P2W` según `Live Ops v1.2.5`) basada en exploración espacial y riesgo táctico asumido.',
    risk: 'Si todo el loot militar de alto nivel aparece concentrado en `Gibraltar`, el PvP/PvE degenerará hacia un solo punto antes de equilibrar otras zonas.',
    recommendation:
      'Distribuir alijos militares escalonados también en la zona aduanera restringida de `Puerto Industrial`, búnkeres de `Monte Hacho`, hangares de guardia en el `Aeropuerto` y naufragios protegidos en `Isla de Tiranos`.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Ajuste en `worldSeed` y tablas de `LootManager` sobre POIs ya trazados en el mapa.',
    bibleRelations: ['PE-GDB-1.0 (GDB-08, GDB-16)', 'PE-TB-1.0 (TB-16)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_38',
    number: 38,
    code: 'WMPR-38',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Distribución de eventos',
    status: 'Excelente',
    technicalJustification:
      'Cada macro-área ofrece soporte nativo para los 8 Eventos Mundiales de `Live Ops v1.2.5`: `Festival del Puerto` y `Bloqueos` en `Puerto Bahía`; `Carnaval de Nueva Ceuta` y `Protestas` en las plazas de `Nueva Ceuta`; `Operación Gibraltar` y `Tensiones militares` en el Peñón; `Temporal de Levante` y `Naufragios` en el canal e islas.',
    developmentImpact:
      'Evita forzar eventos en escenarios incompatibles; todo el calendario anual de Live Ops a 5 años encuentra un hogar geográfico coherente.',
    risk: 'Concentrar múltiples eventos mundiales en la misma fecha podría saturar la memoria y red de un cuadrante urbano denso.',
    recommendation:
      'Mantener estrictamente la regla `GDB-29` (`máx. 2 eventos dinámicos por cuadrante`) y rotar los focos de evento mundial alternando orilla norte, canal marítimo y orilla sur.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Compatibilidad sobresaliente con todo el calendario estacional sin cambios de mapa.',
    bibleRelations: ['PE-GDB-1.0 (GDB-29)', 'PE-QA-1.0 (QA-28)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_39',
    number: 39,
    code: 'WMPR-39',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Eventos dinámicos',
    status: 'Muy bueno',
    technicalJustification:
      'La geografía fomenta emergencia sistémica real: convoyes por la `A-7`, buques a la deriva entre `Isla del Faro` e `Isla de Tiranos`, incursiones costeras en `Frontera Sur`, interceptaciones aéreas/radares en `Aeropuerto del Estrecho` y apagones de faro en `Tarifa Norte` / `Costa de Levante`.',
    developmentImpact:
      'Proporciona rejugabilidad diaria para jugadores veteranos sin inflar el tamaño de descarga de escenarios estáticos.',
    risk: 'Eventos marítimos demasiado alejados del jugador a pie pasan desapercibidos o caducan antes de conseguir embarcación.',
    recommendation:
      'Vincular eventos dinámicos marítimos a avisos de radio en `144.8 MHz` + bengalas visibles desde los puertos y playas cercanas (`GDB-09`, `AU-28`).',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Se implementa vía `LiveOpsManager` + `EventBus` sobre nodos náuticos existentes.',
    bibleRelations: ['PE-GDB-1.0 (GDB-28, GDB-29)', 'PE-NB-1.0 (NB-36, NB-37)', 'PE-AU-1.0'],
  },
  {
    id: 'wmpr_40',
    number: 40,
    code: 'WMPR-40',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Misiones principales',
    status: 'Muy bueno',
    technicalJustification:
      'El trazado espacial acompaña perfectamente la progresión en actos de `Narrative Bible 1.0` (`NB-25`..`NB-30`): supervivencia inicial en granjas/costa (`Valle Verde` / `Tarifa Norte`), crisis de suministros y faros (`Puerto Bahía` e islas), fractura social en `Nueva Ceuta` y revelación final de la cuarentena entre `Aeropuerto` y `Gibraltar`.',
    developmentImpact:
      'Reduce el riesgo de backtracking artificial en la campaña principal: cada capítulo desplaza el centro de gravedad hacia un bioma visual y acústico distinto.',
    risk: 'Falta definir claramente en qué punto exacto del plano arranca la inserción del Prólogo (equivalente funcional a `Base Vigía Sur`).',
    recommendation:
      'Designar una cala/faro seguro en el límite sur de `Tarifa Norte` – `Valle Verde` (o en `Costa de Levante`) como `Base Vigía Sur / Punto de Inserción M-01`, preservando intacta la narrativa de `NB-25`.',
    priority: 'Crítica',
    requiresMapModification: false,
    mapModificationRationale:
      'Anclaje de misión en micro-POI costero ya compatible con `Tarifa Norte` / `Valle Verde` sin alterar el mapa.',
    bibleRelations: ['PE-NB-1.0 (NB-25..NB-30)', 'PE-GDB-1.0 (GDB-26)'],
  },
  {
    id: 'wmpr_41',
    number: 41,
    code: 'WMPR-41',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Misiones secundarias',
    status: 'Excelente',
    technicalJustification:
      'La variedad de sub-regiones (`Campos del Sur`, `Costa de Levante`, `Monte Hacho`, `Frontera Sur`, las 3 islas, `Sierra de los Alcornocales`) abre espacio orgánico para las misiones secundarias y contratos gremiales de `NB-31`..`NB-35` (rescate de pescadores, reparación de faros, escoltas de convoyes en `A-7` y registros secretos).',
    developmentImpact:
      'Mantiene densidad narrativa alta sin recargar las arterias de la campaña principal.',
    risk: 'Subutilizar `Campos del Sur` y `Valle Verde` tras las primeras horas de juego.',
    recommendation:
      'Añadir contratos de abastecimiento estacional (cosecha, reparación de molinos/bombas de agua y defensa contra fauna) que devuelvan relevancia a `Valle Verde` y `Campos del Sur` en endgame.',
    priority: 'Baja',
    requiresMapModification: false,
    mapModificationRationale:
      'El plano ya provee los enclaves rurales adecuados.',
    bibleRelations: ['PE-GDB-1.0 (GDB-27)', 'PE-NB-1.0 (NB-31..NB-35)'],
  },
  {
    id: 'wmpr_42',
    number: 42,
    code: 'WMPR-42',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Supervivencia',
    status: 'Muy bueno',
    technicalJustification:
      'El mapa combina exposición climática diferenciada (vientos atlánticos fuertes en `Tarifa Norte` y `El Estrecho`, zonas húmedas de esporas en dársenas cerradas de `Puerto Industrial`, refugio térmico y médico en `Valle Verde` y `Nueva Ceuta`), dando sentido sistémico al hambre, sed, temperatura, bruma e infección (`GDB-11`, `GDB-12`).',
    developmentImpact:
      'Obliga al jugador a planificar mochilas y combustible antes de cruzar el mar o adentrarse en `Sierra` / `Gibraltar`.',
    risk: 'Si los puestos médicos/hospitales no están bien señalizados, un jugador infectado en alta mar o lejos de su base puede morir sin oportunidad justa de respuesta.',
    recommendation:
      'Ejecutar el ajuste menor de señalización de `Hospitales` y puntos de agua potable en los puertos principales y `Costa de Levante`.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Vinculado al ajuste de añadir pines de `Hospital` / refugio médico en la capa táctica del mapa (`WMPR-21`).',
    bibleRelations: ['PE-GDB-1.0 (GDB-11, GDB-12, GDB-20)', 'PE-TB-1.0 (TB-16)'],
  },
  {
    id: 'wmpr_43',
    number: 43,
    code: 'WMPR-43',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'PvE',
    status: 'Excelente',
    technicalJustification:
      'Ecosistema PvE claramente estratificado: fauna silvestre y patrullas menores en `Valle Verde` / `Sierra`; infectados densos en callejones de `Nueva Ceuta` y hangares del `Aeropuerto`; fuerzas organizadas armadas de élite y defensas en `Puerto Industrial`, `Frontera Sur` y `Gibraltar`; piratas/contrabandistas en el mar e islas.',
    developmentImpact:
      'Permite escalar arquetipos de IA (`AI_ARCHETYPES_CATALOG`) y territorios de facción (`SEVEN_FACTIONS_LORE`) de manera espacialmente limpia.',
    risk: 'Posibles solapamientos agresivos de IA entre patrullas de facciones opuestas justo en la frontera `Puerto Bahía` / `Aeropuerto`.',
    recommendation:
      'Definir zonas tampón de patrulla y límites de territorio (`TerritoryBounds`) en `AIManager` para que las escaramuzas entre facciones ocurran en nodos controlados sin consumir CPU de fondo.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Se implementa exclusivamente en lógica de spawn y patrulla de `AIManager`.',
    bibleRelations: ['PE-GDB-1.0 (GDB-22, GDB-24)', 'PE-TB-1.0 (TB-19)', 'PE-NB-1.0 (NB-19)'],
  },
  {
    id: 'wmpr_44',
    number: 44,
    code: 'WMPR-44',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'PvP',
    status: 'Muy bueno',
    technicalJustification:
      'El diseño de zonas de riesgo (`Alto`, `Muy Alto`, `Variable` y `Zona Segura` en Leyenda) armoniza con el PvP regulado con consecuencias de reputación (`GDB-31`): los choques de alto valor se concentran de forma natural en el `Estrecho` (contrabando), `Gibraltar`, `Puerto Industrial` y `Isla de Tiranos`, preservando zonas de tregua cívica.',
    developmentImpact:
      'Evita el "griefing" en zonas de novatos y convierte los tres nodos insulares y los convoyes marítimos en escenarios de riesgo/recompensa memorables.',
    risk: 'El cuello único terrestre de `Gibraltar` y `Frontera Sur` podrían sufrir bloqueos abusivos de jugadores PvP ("bridge/gate camping").',
    recommendation:
      'Asegurar al menos 3 vías de entrada en cada nodo PvP crítico (vía principal + aproximación naval por cala + túnel/sendero elevado lateral) y radio de protección anti-camping en puestos de la Guardia.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Refuerza el ajuste menor de `WMPR-07` y `WMPR-22` añadiendo pin de túnel y embarcadero secundario en `Gibraltar` y paso alternativo en `Frontera Sur` sin cambiar el contorno geográfico.',
    bibleRelations: ['PE-GDB-1.0 (GDB-30, GDB-31)', 'PE-QA-1.0 (QA-19)'],
  },
  {
    id: 'wmpr_45',
    number: 45,
    code: 'WMPR-45',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Streaming por cuadrantes de 400x400 metros',
    status: 'Muy bueno',
    technicalJustification:
      'La separación espacial entre urbes (`Puerto Bahía`, `Nueva Ceuta`), enclave rocoso (`Gibraltar`), llanura aeroportuaria (`Aeropuerto`) y el canal de agua abierto (`Estrecho de Gibraltar`) facilita enormemente la partición en celdas `400×400 m` definidas en `Sprint 0` (`S0-25`, `SceneStreamContract.ts`). Ninguna urbe densa exige cargar la orilla opuesta en memoria activa.',
    developmentImpact:
      'Valida directamente la viabilidad de `MOBILE_6GB` (1 carga asíncrona simultánea, techo `2400 MB`) y `PC_DESKTOP` (anillo 3×3 con 4 cargas paralelas).',
    risk: 'Si se proyecta todo el mapa de costa a costa en un único plano de `3200×3200 m`, los cuadrantes urbanos quedarían demasiado comprimidos (~1.5 cuadrantes por ciudad); si se extiende a malla expandida (`12×10` cuadrantes = `4800×4000 m`), exige etiquetar explícitamente los cuadrantes de mar abierto como `OceanOnly` ligeros.',
    recommendation:
      'Adoptar cuadrícula base compatible con `SceneStreamContract` (`400×400 m` por sector + histéresis de `40 m`): etiquetar el canal marítimo como celdas `OceanOnly` (< 12 MB/celda), aislar `Gibraltar` y `Aeropuerto` tras puertas de expansión modulares (`TB-46`) y reservar el anillo 3×3 al teatro local activo.',
    priority: 'Crítica',
    requiresMapModification: false,
    mapModificationRationale:
      'No exige modificar la geografía ilustrada: solo proyectar sobre ella la rejilla oficial `400×400 m` y clasificar cada cuadrante (`LandDense`, `LandRural`, `CoastPort`, `IslandNode`, `OceanOnly`).',
    bibleRelations: ['PE-TB-1.0 (TB-12, TB-46)', 'PE-S0-1.0 (S0-25, ADR-S0-006)', 'SceneStreamContract.ts'],
  },
  {
    id: 'wmpr_46',
    number: 46,
    code: 'WMPR-46',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Rendimiento esperado',
    status: 'Muy bueno',
    technicalJustification:
      'La topografía natural aporta oclusión geométrica gratuita: `Monte Hacho` oculta la `Costa de Levante` desde la dársena de `Nueva Ceuta`; la curva de la bahía y el `Peñón` fragmentan la línea de visión continental; el agua central actúa como separador natural de draw calls entre las dos ciudades principales.',
    developmentImpact:
      'Permite cumplir cómodamente los techos de `Sprint 0`: PC `60 FPS / ≤ 1800 DC`, Tablet `60 FPS / ≤ 950 DC`, Móvil 6 GB `30 FPS / ≤ 550 DC` y `0 B/frame` de GC en runtime.',
    risk: 'Picos puntuales de draw calls en el eje `Puerto Industrial` + `Puerto Bahía` si las grúas, contenedores y barcos amarrados no se agrupan con GPU Instancing y HLOD.',
    recommendation:
      'Forzar revisión obligatoria de presupuesto (`AssetBudgetGate` en `S0-40`) sobre los cuadrantes de `Puerto Bahía`, `Puerto Industrial` y plaza central de `Nueva Ceuta` desde el hito Vertical Slice.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Rendimiento viable con la geografía actual aplicando HLOD + GPU Instancing.',
    bibleRelations: ['PE-TB-1.0 (TB-27, TB-30)', 'PE-AB-1.0 (AB-13, AB-14, AB-43)', 'PE-S0-1.0 (S0-27..29)'],
  },
  {
    id: 'wmpr_47',
    number: 47,
    code: 'WMPR-47',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Escalabilidad futura',
    status: 'Excelente',
    technicalJustification:
      'El plano ya deja visualmente encajadas y geográficamente conectadas las cuatro grandes expansiones del Plan Maestro v1.2.5 (`Año 1: Gibraltar`, `Año 2: Aeropuerto del Estrecho`, `Año 3: Islas del Estrecho — Faro/Palomas/Tiranos`, `Año 4+: Sierra de los Alcornocales` al norte y expansión interior más allá de `Frontera Sur`).',
    developmentImpact:
      'Cada expansión se acopla como un paquete Addressable aditivo sobre cuadrantes existentes o adyacentes sin romper partidas guardadas (`SaveSchemaVersion`) ni rehacer costas ni carreteras.',
    risk: 'La frontera norte (`Sierra de los Alcornocales`) y sur (`Frontera Sur`) necesitan puertas de cierre verosímiles en Año 0 para que su apertura futura se sienta orgánica.',
    recommendation:
      'Colocar controles fronterizos sellados y derrumbes narrativos en `A-369` (norte), valla militar del `Aeropuerto`, compuertas del `Peñón` y puerto cerrado de `Isla de Tiranos` desde el lanzamiento 1.0.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'La arquitectura del mapa está pensada a 5–10 años vista de forma ejemplar; sin alteraciones necesarias.',
    bibleRelations: ['PE-GDB-1.0 (GDB-40)', 'PE-TB-1.0 (TB-46, TB-49)', 'PE-NB-1.0 (NB-44)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_48',
    number: 48,
    code: 'WMPR-48',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Preparación para producción',
    status: 'Muy bueno',
    technicalJustification:
      'Tras verificar geografía, redes viarias, biomas, puntos de referencia, streaming por cuadrantes y compatibilidad documental con todo el corpus (`MI 1.0`, `Rangos 1–8`, `MDP 1.0`, `AI 1.0`, `S0 1.0`), el plano posee el grado de madurez y claridad requerido para arrancar greyboxing 3D inmediatamente después del Sprint 0.',
    developmentImpact:
      'Desbloquea el inicio del Hito `M2 Vertical Slice` enfocando los primeros cuadrantes jugables sobre la costa occidental/puerto y puente marítimo hacia una isla sin esperar rediseños de nivel.',
    risk: 'Empezar el terreno 3D antes de cerrar los 6 ajustes menores (pines tácticos faltantes de Leyenda, emblema ficticio en Gibraltar, Zona Segura inicial y matriz de cuadrantes 400×400m) generaría retrabajo entre Arte y UI.',
    recommendation:
      'Certificar el plano como **WORLD MASTER PLAN 1.0 (`PE-WMP-1.0`)** y ejecutar los 6 ajustes menores (`AJ-WMP-01..06`) como tareas paralelas de cierre previo al bloqueo de greybox de Vertical Slice.',
    priority: 'Crítica',
    requiresMapModification: false,
    mapModificationRationale:
      'Aprobación oficial en firme; los ajustes menores no modifican la estructura ni identidad del plano.',
    bibleRelations: ['PE-PR-1.0 (PR-16..PR-24)', 'PE-MDP-1.0', 'PE-AI-1.0', 'PE-S0-1.0'],
  },
  {
    id: 'wmpr_49',
    number: 49,
    code: 'WMPR-49',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Riesgos detectados',
    status: 'Bueno',
    technicalJustification:
      'Se identificaron seis riesgos acotados y perfectamente mitigables sin rediseñar el mapa: (1) discordancia menor entre los iconos de la Leyenda (`Hospital`, `Base Militar`, `Túnel`, `Zona Segura`) y la ausencia de pines sobre el plano macro; (2) presencia de bandera nacional real en `Gibraltar` y nomenclatura externa en las 4 tarjetas inferiores frente a la regla de neutralidad ficticia de `NB-10`; (3) embudo terrestre único en el acceso a `Gibraltar` y `Frontera Sur`; (4) ausencia de `Zona Segura` verde explícita para nuevos jugadores; (5) alta densidad contigua en el clúster `Puerto Bahía`–`Puerto Industrial`–`Aeropuerto` para móviles de 6 GB; (6) desajuste textual menor en `GDB-07` respecto a las posiciones cardinales reales del plano.',
    developmentImpact:
      'Ninguno de los 6 riesgos representa un defecto estructural ni obliga a rehacer la geografía.',
    risk: 'Nivel agregado de riesgo de mundo: **Bajo-Medio**, 100 % absorbible antes de `Vertical Slice`.',
    recommendation:
      'Ejecutar el plan `AJ-WMP-01` a `AJ-WMP-06` bajo supervisión del Comité Oficial de Revisión del Mundo antes de congelar el greybox final de Alpha.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Solo requiere incorporar la capa superpuesta de pines tácticos/zonas de seguridad y actualizar símbolos de UI en cliente respetando intacta la ilustración/geografía base.',
    bibleRelations: ['PE-NB-1.0 (NB-10)', 'PE-TB-1.0 (TB-12, TB-30)', 'PE-QA-1.0', 'PE-GDB-1.0 (GDB-07)'],
  },
  {
    id: 'wmpr_50',
    number: 50,
    code: 'WMPR-50',
    partId: 'wmpr_part_3_loops_streaming_verdict',
    title: 'Conclusión ejecutiva',
    status: 'Excelente',
    technicalJustification:
      'El plano oficial de PROJECT ESTRECHO logra un equilibrio sobresaliente entre autenticidad geográfica del Estrecho de Gibraltar, diseño lúdico de mundo abierto condensado, claridad de navegación por tierra y mar, soporte integral para sistemas de supervivencia/PvE/PvP, viabilidad técnica de streaming en cuadrantes 400×400 m (PC/Tablet/Móvil 6 GB) y escalabilidad orgánica a 5–10 años de Live Operations.',
    developmentImpact:
      'Establece una base única, inspiradora y verificable para todo el estudio desde Vertical Slice hasta Gold Master y temporadas futuras.',
    risk: 'Bajo tras aplicar los 6 ajustes menores no destructivos recomendados en este dictamen.',
    recommendation:
      'Emitir dictamen **APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES** y promulgar de inmediato el documento oficial **WORLD MASTER PLAN 1.0 (`PE-WMP-1.0`)** registrado en el Master Index.',
    priority: 'Crítica',
    requiresMapModification: false,
    mapModificationRationale:
      'El mapa queda oficialmente congelado en su geografía macro y aprobado para producción AAA.',
    bibleRelations: ['PE-MI-1.0', 'PE-GDB-1.0', 'PE-TB-1.0', 'PE-AB-1.0', 'PE-NB-1.0', 'PE-S0-1.0'],
  },
];

export const WMPR_SPECIFIC_ANALYSES: readonly WorldSpecificAnalysisItem[] = [
  {
    id: 'sa_01',
    number: 1,
    axis: 'Identidad visual del mundo',
    rating: 'Excelente',
    diagnosis:
      'Paleta mediterránea realista y reconocible de inmediato: cal cálida, roca caliza escarpada del Peñón, acero naval de Puerto Bahía, pinares/alcornocales oscuros en la sierra norte y aguas azul profundo surcadas por estelas blancas. Encarna literalmente el lema "Sal, Cal, Hierro y Faro" de `AB-04`.',
    tacticalRecommendation:
      'Mantener estrictamente el contraste cromático entre orilla noroeste (industrial/verde rural), canal central (azul acero y niebla) y orilla sureste (cal encalada y roca de Monte Hacho).',
    relatedBibles: ['PE-AB-1.0 (AB-04, AB-08, AB-13..21)'],
  },
  {
    id: 'sa_02',
    number: 2,
    axis: 'Sensación de mundo abierto',
    rating: 'Excelente',
    diagnosis:
      'La doble costa enfrentada con el horizonte marítimo y tres islas intermedias genera una percepción inmediata de amplitud superior a su tamaño real en km², evitando los bordes cuadrados artificiales de muchos mapas terrestres.',
    tacticalRecommendation:
      'Proteger las vistas lejanas desde `Tarifa Norte`, `Monte Hacho` y `Gibraltar` mediante impostors HLOD de bajo coste para no ocultar el canal bajo muros opacos de niebla constante.',
    relatedBibles: ['PE-GDB-1.0 (GDB-07)', 'PE-AB-1.0 (AB-03)'],
  },
  {
    id: 'sa_03',
    number: 3,
    axis: 'Personalidad de cada región',
    rating: 'Excelente',
    diagnosis:
      'Ninguna región se siente clónica: `Valle Verde` es agraria y serena; `Puerto Bahía` y `Puerto Industrial` son titanes portuarios de hormigón; `Tarifa Norte` es litoral ventoso de acantilados; `Aeropuerto` es horizontalidad técnica; `Gibraltar` es fortaleza vertical caliza; `Nueva Ceuta` es densidad cívica amurallada; `Monte Hacho` es atalaya defensiva y las tres islas aportan aislamiento marítimo.',
    tacticalRecommendation:
      'Asegurar firmas sonoras y filtros sutiles LUT por bioma según `AB-08` y `PE-SIM-1.0` al cruzar de un sector a otro.',
    relatedBibles: ['PE-GDB-1.0 (GDB-08)', 'PE-NB-1.0 (NB-11)', 'PE-SIM-1.0'],
  },
  {
    id: 'sa_04',
    number: 4,
    axis: 'Coherencia entre biomas',
    rating: 'Excelente',
    diagnosis:
      'Todas las transiciones geológicas y ecológicas son continuas y naturales: bosque mediterráneo de montaña (`Sierra`) → praderas y campos (`Valle Verde`, `Campos del Sur`) → puerto hormigonado (`Puerto Bahía`) → acantilados y playas (`Tarifa Norte`, `Costa de Levante`) → afloramientos calizos abruptos (`Gibraltar`, `Monte Hacho`).',
    tacticalRecommendation:
      'Usar bandas de transición gradual de 60–100 m con Blending Triplanar y vegetación mixta de borde entre biomas contiguos.',
    relatedBibles: ['PE-AB-1.0 (AB-17, AB-20, AB-21)'],
  },
  {
    id: 'sa_05',
    number: 5,
    axis: 'Coherencia narrativa',
    rating: 'Muy bueno',
    diagnosis:
      'Geopolítica y trama de supervivencia encajan con claridad cristalina en el territorio. La única fricción documental menor reside en la bandera real visible sobre `Gibraltar` y etiquetas genéricas de facción en las 4 cajas inferiores respecto a `NB-10` y `SEVEN_FACTIONS_LORE`.',
    tacticalRecommendation:
      'Mantener el plano intacto y realizar la traducción simbólica y nominal en la UI in-game del jugador (`Vigilantes del Peñón`, `Guardia del Estrecho`, `Cartel de la Bruma`, `Cofradía`, `Hermandad`).',
    relatedBibles: ['PE-NB-1.0 (NB-10, NB-11, NB-19)'],
  },
  {
    id: 'sa_06',
    number: 6,
    axis: 'Equilibrio de exploración',
    rating: 'Muy bueno',
    diagnosis:
      'Excelente balance entre macro-hitos obvios visibles a distancia y zonas con relieve propicias para ocultar secretos, casetas forestales, pecios costeros y embarcaderos clandestinos.',
    tacticalRecommendation:
      'Evitar mostrar iconos exhaustivos desde el arranque; dejar que el jugador descubra micro-POIs siguiendo faros, vías de tren, antenas de radio y líneas costeras (`GDB-09`).',
    relatedBibles: ['PE-GDB-1.0 (GDB-09)'],
  },
  {
    id: 'sa_07',
    number: 7,
    axis: 'Navegación marítima',
    rating: 'Excelente',
    diagnosis:
      'El canal central es el gran diferenciador del juego: ofrece vías rápidas de norte a sur y oeste a este, puntos intermedios de descanso/tiroteo en las 3 islas y múltiples puntos de atraque.',
    tacticalRecommendation:
      'Marcar claramente bajos rocosos con espuma blanca (`AB-17`) y dotar a cada isla de un embarcadero seguro + puntos de varado discretos.',
    relatedBibles: ['PE-GDB-1.0 (GDB-19)', 'PE-TB-1.0 (TB-24)', 'PE-NB-1.0 (NB-12)'],
  },
  {
    id: 'sa_08',
    number: 8,
    axis: 'Navegación terrestre',
    rating: 'Excelente',
    diagnosis:
      'Jerarquía triple (`Autopista naranja A-7` / `Carretera Principal amarilla A-369 y anillos` / `Secundarias blancas`) muy fácil de leer en un vistazo. Las rotondas, nudos y anillos evitan callejones sin salida punitivos.',
    tacticalRecommendation:
      'Asegurar señalética diegética real en español/inglés en los enlaces de la `A-7`, desvíos a `Tarifa Norte` y accesos portuarios de `Nueva Ceuta`.',
    relatedBibles: ['PE-GDB-1.0 (GDB-07, GDB-18)', 'PE-AB-1.0 (AB-36)'],
  },
  {
    id: 'sa_09',
    number: 9,
    axis: 'Posibles cuellos de botella',
    rating: 'Bueno',
    diagnosis:
      'Detectados 3 cuellos críticos: (1) istmo único de entrada terrestre a `Gibraltar`; (2) garganta vial de `Frontera Sur` bajo `Nueva Ceuta`; (3) nudo vial entre `Puerto Bahía` y el borde sur hacia el `Aeropuerto`.',
    tacticalRecommendation:
      'Añadir rutas secundarias de túnel y desembarcadero en `Gibraltar` (`AJ-WMP-04`), senderos laterales costeros en `Frontera Sur` y paso elevado/canal lateral en el enlace Aeropuerto.',
    relatedBibles: ['PE-AB-1.0 (AB-15)', 'PE-GDB-1.0 (GDB-08, GDB-31)'],
  },
  {
    id: 'sa_10',
    number: 10,
    axis: 'Zonas excesivamente vacías',
    rating: 'Muy bueno',
    diagnosis:
      'La superficie terrestre carece casi por completo de zonas muertas. Solo las esquinas exteriores de agua abierta (noreste y suroeste extremo del canal) y los márgenes altos de `Sierra` requieren límites diegéticos claros.',
    tacticalRecommendation:
      'Colocar boyas de cuarentena naval en los bordes del mar abierto y pequeños puestos forestales/caminos cortados en la frontera de la `Sierra`.',
    relatedBibles: ['PE-GDB-1.0 (GDB-07)', 'PE-NB-1.0 (NB-11)'],
  },
  {
    id: 'sa_11',
    number: 11,
    axis: 'Zonas demasiado densas',
    rating: 'Bueno',
    diagnosis:
      'El triángulo occidental `Puerto Bahía` – `Puerto Industrial` – `Aeropuerto` agrupa un volumen considerable de malla urbana, infraestructura portuaria y tráfico dentro de una huella compacta.',
    tacticalRecommendation:
      'Separar las sub-escenas mediante canales de descarga, muros perimetrales del aeropuerto y límites estrictos de cuadrantes `400×400 m` para evitar cargas simultáneas en móvil.',
    relatedBibles: ['PE-AB-1.0 (AB-14)', 'PE-TB-1.0 (TB-12, TB-30)', 'PE-S0-1.0 (S0-25)'],
  },
  {
    id: 'sa_12',
    number: 12,
    axis: 'Posibilidades para futuros DLC',
    rating: 'Excelente',
    diagnosis:
      'Enclaves autónomos como `Isla de Tiranos`, el entramado subterráneo profundo de `Gibraltar`, las terminales científicas del `Aeropuerto` y los barrancos interiores de `Sierra de los Alcornocales` ofrecen contenido autoconclusivo de alta calidad para DLCs narrativos.',
    tacticalRecommendation:
      'Diseñar las entradas a galerías subterráneas y terminales cerradas con compuertas estandarizadas (`AdditiveSceneAnchor`) desde la build base.',
    relatedBibles: ['PE-TB-1.0 (TB-46)', 'Live Ops v1.2.5'],
  },
  {
    id: 'sa_13',
    number: 13,
    axis: 'Posibilidades para eventos Live Operations',
    rating: 'Excelente',
    diagnosis:
      'Configuración ideal para rotaciones semanales y estacionales: el Estrecho permite eventos navales comunitarios, `Puerto Bahía` y `Nueva Ceuta` soportan eventos cívicos/comerciales con sockets de decoración (`AB-13`) y el `Aeropuerto`/`Gibraltar` acogen alertas militares de alto nivel.',
    tacticalRecommendation:
      'Mantener anclajes modulares ligeros en plazas y puertos para activar eventos estacionales sin descargar geometría pesada nueva.',
    relatedBibles: ['PE-AB-1.0 (AB-13)', 'PE-QA-1.0 (QA-28)', 'Live Ops v1.2.5'],
  },
  {
    id: 'sa_14',
    number: 14,
    axis: 'Potencial para expansiones',
    rating: 'Excelente',
    diagnosis:
      'El mapa valida visual y topológicamente las 4 grandes expansiones del roadmap a 5 años (`Gibraltar`, `Aeropuerto`, `Islas`, `Sierra`) y deja incluso márgenes naturales al sur de `Frontera Sur` y al oeste de `Tarifa` para una eventual Era II.',
    tacticalRecommendation:
      'Registrar las fronteras de expansión en coordenadas fijas dentro de `WMP-1.0` para bloquear modificaciones accidentales durante Año 1.',
    relatedBibles: ['PE-GDB-1.0 (GDB-40)', 'PE-TB-1.0 (TB-46, TB-49)', 'Live Ops v1.2.5'],
  },
  {
    id: 'sa_15',
    number: 15,
    axis: 'Facilidad de producción',
    rating: 'Muy bueno',
    diagnosis:
      'La separación en dos masas continentales + tres islas y la división clara por distritos permite que varios pods trabajen en paralelo (`Pod Bahía`, `Pod Nueva Ceuta`, `Pod Islas/Naturaleza`) sin conflictos constantes de escena en Git.',
    tacticalRecommendation:
      'Asignar escenas aditivas independientes por cada cuadrante `400×400 m` y trabajar sobre Prefabs modulares según `S0-04` y `AB-12`.',
    relatedBibles: ['PE-PR-1.0 (PR-17..PR-22)', 'PE-S0-1.0 (S0-04, S0-25)'],
  },
  {
    id: 'sa_16',
    number: 16,
    axis: 'Facilidad de mantenimiento',
    rating: 'Muy bueno',
    diagnosis:
      'Cada región y vía tiene límites nítidos, reduciendo el radio de impacto ante parches: corregir un puente o muelle en `Nueva Ceuta` no obliga a recompilar iluminación ni navmesh en `Campo de Gibraltar`.',
    tacticalRecommendation:
      'Hornear NavMesh y Reflection Probes por celda individual (`400×400 m`) con enlaces de borde automáticos (`OffMeshLink`).',
    relatedBibles: ['PE-TB-1.0 (TB-12, TB-20)', 'PE-QA-1.0'],
  },
  {
    id: 'sa_17',
    number: 17,
    axis: 'Facilidad de streaming',
    rating: 'Muy bueno',
    diagnosis:
      'La separación hidráulica entre orilla norte y sur permite mantener presupuestos de memoria muy contenidos en `MOBILE_6GB` (`≤ 2.4 GB`), siempre que los cuadrantes del canal abierto sean ligeros (`OceanOnly`).',
    tacticalRecommendation:
      'Aplicar el planificador `SceneStreamContract.ts` (histéresis `40 m`, 1 carga simultánea en móvil, 2 en tablet, 4 en PC) y validar en `Soak Test` navegando el eje `Puerto Bahía` → `Isla Palomas` → `Nueva Ceuta`.',
    relatedBibles: ['PE-S0-1.0 (S0-25, ADR-S0-006)', 'SceneStreamContract.ts'],
  },
  {
    id: 'sa_18',
    number: 18,
    axis: 'Experiencia de jugadores nuevos',
    rating: 'Bueno',
    diagnosis:
      'La legibilidad geográfica general es alta, pero actualmente la ausencia de una `Zona Segura` verde explícita sobre el plano y la falta de iconos de `Hospital` pueden intimidar o desorientar al jugador recién llegado.',
    tacticalRecommendation:
      'Ejecutar los ajustes menores `AJ-WMP-01` (Hospitales/Bases) y `AJ-WMP-02` (Zona Segura inicial en el eje rural/costero oeste + enclave protegido de Nueva Ceuta).',
    relatedBibles: ['PE-GDB-1.0 (GDB-08, GDB-36)', 'PE-AB-1.0 (AB-36)'],
  },
  {
    id: 'sa_19',
    number: 19,
    axis: 'Experiencia de jugadores veteranos',
    rating: 'Excelente',
    diagnosis:
      'Ofrece enorme profundidad estratégica para clanes, contrabandistas y veteranos: cálculo de rutas marítimas según viento de Levante, control de los 3 pasos insulares, incursiones de alto riesgo en `Gibraltar`, comercio entre orillas y defensa territorial en `Frontera Sur`.',
    tacticalRecommendation:
      'Potenciar desde Año 1 la lectura de mareas, horarios de convoyes y rutas clandestinas entre islas para premiar el dominio geográfico del Estrecho.',
    relatedBibles: ['PE-GDB-1.0 (GDB-04, GDB-15, GDB-19, GDB-31)', 'PE-NB-1.0 (NB-42)'],
  },
];

export const WMPR_MAP_PINS: readonly WorldMapRegionPin[] = [
  {
    id: 'pin_sierra',
    name: 'Sierra de los Alcornocales',
    category: 'Bioma / Frontera',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Hijos de la Sierra (Montaraces)',
    mapCardRisk: 'Frontera Norte · Expansión IV',
    xPercent: 40,
    yPercent: 10,
    worldX: 1280,
    worldZ: 320,
    streamingTag: 'ExpansionGate',
    reviewNote: 'Macizo forestal norte conectado por la carretera A-369 y vía férrea; excelente cierre visual del horizonte.',
    minorAdjustment: 'Sellar desfiladeros norte con controles/túnel A-369 en Año 0 y poblar faldas iniciales con atalayas.',
  },
  {
    id: 'pin_valle_verde',
    name: 'Valle Verde',
    category: 'Ciudad / Pueblo',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Hermandad del Faro / Granjeros Locales',
    mapCardRisk: 'Sugerido: Zona Segura (Verde)',
    xPercent: 9.5,
    yPercent: 32,
    worldX: 304,
    worldZ: 1024,
    streamingTag: 'LandRural',
    reviewNote: 'Zonas rurales y granjas al noroeste; reserva clave de alimentos, agua limpia y curva inicial segura.',
    minorAdjustment: 'AJ-WMP-02: Marcar perímetro seguro verde y añadir dispensario médico básico.',
  },
  {
    id: 'pin_puerto_bahia',
    name: 'Puerto Bahía',
    category: 'Ciudad / Pueblo',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Guardia del Estrecho & Gremios Portuarios',
    mapCardRisk: 'Peligro: Alto (Núcleo Estratégico)',
    xPercent: 25,
    yPercent: 37,
    worldX: 800,
    worldZ: 1184,
    streamingTag: 'LandDense',
    reviewNote: 'Metrópoli portuaria occidental articulada por A-7, A-369, ferrocarril y puerto comercial.',
    minorAdjustment: 'AJ-WMP-01: Añadir marcador de Hospital comarcal al oeste y Base de la Guardia en sector norte.',
  },
  {
    id: 'pin_puerto_industrial',
    name: 'Puerto Industrial',
    category: 'Puerto',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Guardia del Estrecho / Contrabandistas',
    mapCardRisk: 'Peligro: Alto (Industria y Armamento)',
    xPercent: 32.5,
    yPercent: 41,
    worldX: 1040,
    worldZ: 1312,
    streamingTag: 'CoastPort',
    reviewNote: 'Cuatro muelles pesados ideales para GPU Instancing (AB-14) y fuente primaria de chatarra y combustible.',
    minorAdjustment: 'Separar frontera de cuadrante 400×400m respecto al Aeropuerto para proteger techo de 2.4 GB móvil.',
  },
  {
    id: 'pin_tarifa_norte',
    name: 'Tarifa Norte',
    category: 'Faro / Costa',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Hermandad del Faro',
    mapCardRisk: 'Riesgo Bajo-Medio · Costa y Acantilados',
    xPercent: 8.5,
    yPercent: 49.5,
    worldX: 272,
    worldZ: 1584,
    streamingTag: 'CoastPort',
    reviewNote: 'Faro occidental clave para orientación en niebla y borde atlántico-mediterráneo con acantilados.',
    minorAdjustment: 'Añadir escalerillas/calas de rescate cada 250–300 m bajo los acantilados.',
  },
  {
    id: 'pin_campos_sur',
    name: 'Campos del Sur',
    category: 'Bioma / Frontera',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Neutral / Disputado Cartel',
    mapCardRisk: 'Riesgo Medio · Agricultura',
    xPercent: 18,
    yPercent: 56,
    worldX: 576,
    worldZ: 1792,
    streamingTag: 'LandRural',
    reviewNote: 'Llanura agrícola que sirve de colchón visual y de streaming entre Tarifa Norte y el Aeropuerto.',
    minorAdjustment: 'Sembrar muros bajos rurales e invernaderos semiderruidos como cobertura intermedia.',
  },
  {
    id: 'pin_aeropuerto',
    name: 'Aeropuerto del Estrecho',
    category: 'Aeropuerto',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Consorcio Técnico del Aeropuerto',
    mapCardRisk: 'Expansión II · Peligro Alto',
    xPercent: 28,
    yPercent: 58,
    worldX: 896,
    worldZ: 1856,
    streamingTag: 'ExpansionGate',
    reviewNote: 'Excelente emplazamiento en plataforma sur costera con pista larga sin saturar el istmo de Gibraltar.',
    minorAdjustment: 'Delimitar perímetro de valla aeroportuaria como puerta Addressable independiente.',
  },
  {
    id: 'pin_gibraltar',
    name: 'Gibraltar (Territorio del Peñón)',
    category: 'Enclave Especial',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Vigilantes del Peñón & Guardia',
    mapCardRisk: 'Peligro: Muy Alto (Expansión I)',
    xPercent: 45,
    yPercent: 29.5,
    worldX: 1440,
    worldZ: 944,
    streamingTag: 'ExpansionGate',
    reviewNote: 'Hito vertical supremo del Estrecho. Istmo único requiere acceso naval/subterráneo paralelo.',
    minorAdjustment: 'AJ-WMP-03/04: Emblema ficticio en UI (NB-10) + pin de Túnel interior y dársena oeste secundaria.',
  },
  {
    id: 'pin_estrecho',
    name: 'Estrecho de Gibraltar (Canal)',
    category: 'Bioma / Frontera',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Globales / Cofradía / Cartel de la Bruma',
    mapCardRisk: 'Peligro: Variable · Clima Cambiante',
    xPercent: 51,
    yPercent: 43.5,
    worldX: 1632,
    worldZ: 1392,
    streamingTag: 'CoastPort',
    reviewNote: 'Corazón marítimo del juego con rutas comerciales, temporales, pesca y contrabando dinámico.',
    minorAdjustment: 'Etiquetar celdas de agua abierta como OceanOnly (< 12 MB RAM) en SceneStreamContract.',
  },
  {
    id: 'pin_isla_palomas',
    name: 'Isla de las Palomas',
    category: 'Isla',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Cofradía Marítima / Neutral Disputada',
    mapCardRisk: 'Peligro: Variable · Faro Central',
    xPercent: 51,
    yPercent: 57.5,
    worldX: 1632,
    worldZ: 1840,
    streamingTag: 'IslandNode',
    reviewNote: 'Pivote central que parte el cruce marítimo por la mitad y ofrece estación de escala segura en temporal.',
    minorAdjustment: 'Garantizar embarcadero sur/norte legible con baliza de atraque rápido.',
  },
  {
    id: 'pin_isla_faro',
    name: 'Isla del Faro',
    category: 'Isla',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Hermandad del Faro / Corsarios',
    mapCardRisk: 'Peligro: Medio · Guía Occidental',
    xPercent: 39,
    yPercent: 68.5,
    worldX: 1248,
    worldZ: 2192,
    streamingTag: 'IslandNode',
    reviewNote: 'Ancla óptica para travesías nocturnas desde Tarifa Norte y el Aeropuerto.',
    minorAdjustment: 'Registrar su haz rotatorio como Global Landmark independiente del chunk completo.',
  },
  {
    id: 'pin_isla_tiranos',
    name: 'Isla de Tiranos',
    category: 'Isla',
    releasePhase: 'Expansión Anual',
    canonicalFaction: 'Cartel de la Bruma / Contrabandistas',
    mapCardRisk: 'Peligro: Alto · Fortaleza Insular',
    xPercent: 54,
    yPercent: 72.5,
    worldX: 1728,
    worldZ: 2320,
    streamingTag: 'IslandNode',
    reviewNote: 'Bastión fortificado sureño ideal para incursiones PvE/PvP marítimas y botín de contrabando.',
    minorAdjustment: 'Confirmar 2 calas de desembarco clandestino opuestas al muelle vigilado.',
  },
  {
    id: 'pin_nueva_ceuta',
    name: 'Nueva Ceuta',
    category: 'Ciudad / Pueblo',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Cofradía de Armadores & Supervivientes',
    mapCardRisk: 'Peligro: Alto (Plaza Segura Interna)',
    xPercent: 70,
    yPercent: 53.5,
    worldX: 2240,
    worldZ: 1712,
    streamingTag: 'LandDense',
    reviewNote: 'Ciudad portuaria amurallada en ladera; polo comercial suroriental y sede de Carnaval de Nueva Ceuta.',
    minorAdjustment: 'AJ-WMP-01/02: Añadir icono Hospital, ancla de puerto norte y microzona Segura verde en plaza/lonja.',
  },
  {
    id: 'pin_monte_hacho',
    name: 'Monte Hacho',
    category: 'Bioma / Frontera',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Guardia / Supervivientes Fortificados',
    mapCardRisk: 'Riesgo Alto · Fortalezas y Mirador',
    xPercent: 82,
    yPercent: 46,
    worldX: 2624,
    worldZ: 1472,
    streamingTag: 'LandRural',
    reviewNote: 'Promontorio oriental con fortalezas antiguas, gran verticalidad y oclusión natural sobre Nueva Ceuta.',
    minorAdjustment: 'Añadir icono de Base Militar / galería de Túnel defensivo bajo la cumbre.',
  },
  {
    id: 'pin_frontera_sur',
    name: 'Frontera Sur',
    category: 'Ciudad / Pueblo',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Guardia del Estrecho / Tensiones Locales',
    mapCardRisk: 'Alto Riesgo · Control y Tensión',
    xPercent: 75,
    yPercent: 65,
    worldX: 2400,
    worldZ: 2080,
    streamingTag: 'LandDense',
    reviewNote: 'Puesto fronterizo sur clave para narrativa de cuarentena y escaramuzas de facción.',
    minorAdjustment: 'Garantizar paso lateral por costa/loma para evitar bloqueo PvP único sobre la carretera amarilla.',
  },
  {
    id: 'pin_costa_levante',
    name: 'Costa de Levante',
    category: 'Faro / Costa',
    releasePhase: 'Lanzamiento Base',
    canonicalFaction: 'Hermandad del Faro / Pescadores',
    mapCardRisk: 'Riesgo Medio · Playas y Acantilados',
    xPercent: 84.5,
    yPercent: 74,
    worldX: 2704,
    worldZ: 2368,
    streamingTag: 'CoastPort',
    reviewNote: 'Faro oriental y playas de desembarco táctico en el extremo sureste de la península.',
    minorAdjustment: 'Sembrar micro-embarcadero y botín arrastrado para potenciar ruta oriental en lancha.',
  },
];

export const WMPR_MINOR_ADJUSTMENTS: readonly WorldMinorAdjustment[] = [
  {
    id: 'aj_01',
    code: 'AJ-WMP-01',
    title: 'Paridad Completa de Pines entre Leyenda y Capa Táctica del Mapa',
    targetArea: 'Puerto Bahía, Nueva Ceuta, Monte Hacho, Gibraltar, Sierra A-369',
    priority: 'Crítica',
    owner: 'Lead Level Designer & UI/UX Lead',
    targetGate: 'Pre-M2 Vertical Slice',
    actionDescription:
      'Añadir sobre la capa de iconos tácticos (sin modificar relieve ni carreteras) 2 pines de Hospital (`Puerto Bahía` y `Nueva Ceuta`), 3 de Base Militar (`Puerto Bahía N`, `Gibraltar`, `Monte Hacho`), 3 bocas de Túnel (`Gibraltar`, `A-369`, `Monte Hacho`) y anclas portuarias en `Nueva Ceuta` y `Gibraltar`.',
    preservesMacroGeography: true,
  },
  {
    id: 'aj_02',
    code: 'AJ-WMP-02',
    title: 'Delimitación Visual de Zonas Seguras y Anillos de Riesgo (Leyenda Verde/Naranja/Roja)',
    targetArea: 'Valle Verde, Plaza Central de Nueva Ceuta, Perímetros de Alto Riesgo',
    priority: 'Alta',
    owner: 'Open World Director & Principal Gameplay Designer',
    targetGate: 'Pre-M2 Vertical Slice',
    actionDescription:
      'Renderizar en la capa interactiva del cliente los círculos cromáticos previstos en la Leyenda, garantizando al menos un refugio inicial `Zona Segura` verde en `Valle Verde` (y microzona cívica segura en `Nueva Ceuta`) para evitar que los jugadores nuevos sufran castigo inmediato.',
    preservesMacroGeography: true,
  },
  {
    id: 'aj_03',
    code: 'AJ-WMP-03',
    title: 'Reconciliación Simbólica y Nominal de Facciones con PE-NB-1.0 (NB-10)',
    targetArea: 'Gibraltar y Tarjetas Descriptivas de UI',
    priority: 'Crítica',
    owner: 'Narrative Director & UI/UX Lead',
    targetGate: 'M2 Vertical Slice',
    actionDescription:
      'En el cliente jugable construido a partir de `WMP-1.0`, sustituir la bandera británica real sobre Gibraltar por el emblema ficticio de `Vigilantes del Peñón` cumpliendo `NB-10`, y traducir las etiquetas genéricas de las tarjetas inferiores a los nombres canónicos (`Guardia del Estrecho`, `Cartel de la Bruma`, `Cofradía`, `Hermandad`).',
    preservesMacroGeography: true,
  },
  {
    id: 'aj_04',
    code: 'AJ-WMP-04',
    title: 'Rutas Anticuello de Botella en Istmo de Gibraltar y Frontera Sur',
    targetArea: 'Gibraltar (istmo + dársena) y Frontera Sur',
    priority: 'Alta',
    owner: 'Lead Level Designer',
    targetGate: 'Pre-M3 Alpha',
    actionDescription:
      'Garantizar conectividad triple (vía principal + sendero/acantilado lateral o túnel + desembarcadero naval secundario) en la entrada de `Gibraltar` y en `Frontera Sur` para eliminar bloqueos punitivos de IA o PvP.',
    preservesMacroGeography: true,
  },
  {
    id: 'aj_05',
    code: 'AJ-WMP-05',
    title: 'Mapeo Oficial de Rejilla 400×400 m y Etiquetas OceanOnly para Streaming Móvil',
    targetArea: 'Todo el Mapa · Enlace SceneStreamContract (Sprint 0)',
    priority: 'Crítica',
    owner: 'Technical World Architect',
    targetGate: 'Cierre Sprint 0 / Inicio M2',
    actionDescription:
      'Superponer la rejilla matemática de cuadrantes de 400×400 m (histéresis 40 m) sobre las coordenadas del mapa oficial, etiquetando los cuadrantes centrales del mar como `OceanOnly` (< 12 MB RAM) y blindando la transición `Puerto Bahía` ↔ `Aeropuerto` para móviles de 6 GB.',
    preservesMacroGeography: true,
  },
  {
    id: 'aj_06',
    code: 'AJ-WMP-06',
    title: 'Nota de Trazabilidad Cardinal GDB-07 -> WMP-1.0',
    targetArea: 'Trazabilidad Técnica WorldManager & DataManager',
    priority: 'Media',
    owner: 'World Director & Technical Director',
    targetGate: 'Registro Master Index WMP-1.0',
    actionDescription:
      'Documentar en la matriz de `WorldManager` que la nota temprana de `GDB-07` sobre referencias cardinales abstractas queda vinculada formalmente a la orientación oficial aprobada en `WMP-1.0` (Sierra al Norte, Peñón Norte-Centro, Campo/Puerto/Aeropuerto al Oeste-Suroeste, Islas al Centro-Sur, Nueva Ceuta al Sureste) sin modificar el texto de `PE-GDB-1.0`.',
    preservesMacroGeography: true,
  },
];

export const WMPR_FINAL_VERDICT = {
  verdict: 'APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES' as const,
  summaryScores: {
    excelente: 20,
    muyBueno: 23,
    bueno: 4,
    mejorable: 3,
    critico: 0,
    totalItems: 50,
  },
  executiveRationale:
    'De los 50 apartados auditados, 47 obtienen calificación Bueno/Muy Bueno/Excelente (94 %, con 43 apartados entre Muy Bueno y Excelente) y únicamente 3 apartados de layer simbólico (`Bases militares`, `Hospitales`, `Túneles`) resultan Mejorable, con 0 hallazgos Críticos. La macro-geografía, escala, polaridad urbana (`Puerto Bahía` vs `Nueva Ceuta`), corredor aéreo (`Aeropuerto del Estrecho`), tríada insular (`Isla del Faro`, `Las Palomas`, `Tiranos`), relieve vertical (`Gibraltar`, `Monte Hacho`, `Sierra de los Alcornocales`), redes de transporte y partición compatible con cuadrantes de 400×400 m demuestran calidad AAA lista para producción.',
  conditionsForVerticalSlice:
    'Se autoriza el inicio inmediato del modelado y diseño de niveles del Vertical Slice bajo las condiciones no bloqueantes registradas en `AJ-WMP-01..06`, preservando íntegramente el diseño geográfico aprobado.',
} as const;

export const WMP_OFFICIAL_CHARTER: WorldMasterPlanCharter = {
  code: 'PE-WMP-1.0',
  title: 'PROJECT ESTRECHO — WORLD MASTER PLAN 1.0',
  status: 'OFICIAL · VIGENTE PARA PRODUCCIÓN',
  version: '1.0',
  effectiveDate: '2026-12-07',
  derivedFromReview: 'PE-WMPR-1.0 (APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES)',
  officialAssetPath: OFFICIAL_WMP_MAP_ASSET,
  governanceSummary:
    'Documento rector de geografía de producción para PROJECT ESTRECHO. Declara el plano evaluado como la única referencia espacial oficial y congela su topografía, costas, islas, núcleos urbanos y ejes viarios frente a alteraciones unilaterales.',
  streamingCompatibilitySummary:
    'Certificado al 100 % con el contrato `SceneStreamContract` de Sprint 0 (`PE-S0-1.0`): partición en cuadrantes modulares de 400 × 400 metros, histéresis de 40 metros, límites de carga concurrente (PC = 4 / Tablet = 2 / Móvil 6 GB = 1), celdas marítimas `OceanOnly` ligeras y aislamiento modular Addressables para expansiones.',
  productionMilestonesBaseline: [
    'M2 — Vertical Slice (Costa Occidental, Puerto Bahía base, Tarifa/Valle Verde y travesía insular piloto)',
    'M3 — Alpha (Cierre geográfico jugable de ambas orillas base, carreteras A-7/A-369, ferrocarril y puertos)',
    'M4 — Beta & PTR (Estrés multijugador PvE/PvP, cuadrantes completos 400×400m y optimización móvil 6 GB)',
    'M5 — Release Candidate (Validación Sev-0, Zero-GC streaming soak test y certificación multiplataforma)',
    'M6 — Gold Master (Base cartográfica definitiva 1.0 bloqueada en Addressables)',
    'M7 — Live Operations 5+ Años (Acoplamiento sucesivo de Gibraltar, Aeropuerto, Islas y Sierra sobre este mismo WMP)',
  ],
  clauses: [
    {
      id: 'wmp_cl_01',
      number: 1,
      title: 'Declaración de Plano Oficial de Producción',
      decree:
        'Se declara formalmente el plano oficial revisado en `PE-WMPR-1.0` como el Mapa Oficial de Producción de PROJECT ESTRECHO en todas las plataformas (PC Desktop, Tablet y Móvil 6 GB RAM). Toda referencia en terrenos 3D, navmesh, cine, marketing y navegación táctica deberá construirse sobre su trazado.',
      verificationLink: 'OFFICIAL_WMP_MAP_ASSET + WMPR_MAP_PINS (16 nodos maestros)',
    },
    {
      id: 'wmp_cl_02',
      number: 2,
      title: 'Congelación Geográfica y Control del Comité',
      decree:
        'Cualquier modificación futura de la geografía macro —incluyendo líneas de costa, posición o escala de ciudades, islas, montañas, carreteras principales, autopistas, ferrocarril o límites regionales— queda terminantemente prohibida sin justificación técnica/de diseño documentada y aprobación expresa del Comité Oficial de Revisión del Mundo y Comité de Revisión de Biblias (`PE-MI-1.0`).',
      verificationLink: 'PE-MI-1.0 Reglas 1 y 4 · Comité Oficial de Revisión del Mundo',
    },
    {
      id: 'wmp_cl_03',
      number: 3,
      title: 'Registro en el Master Index para World Design',
      decree:
        'Se registra `WORLD MASTER PLAN 1.0 (PE-WMP-1.0)` junto con su auditoría de origen (`PE-WMPR-1.0`) en el catálogo oficial de documentos fundacionales y matriz de trazabilidad del `MASTER INDEX 1.0 (PE-MI-1.0)` como referencia única de World Design, sin alterar ninguna Biblia de Precedencia 1–8.',
      verificationLink: 'PE-MI-1.0 · OFFICIAL_DOCUMENT_CATALOG & MASTER_TRACEABILITY_SUMMARY',
    },
    {
      id: 'wmp_cl_04',
      number: 4,
      title: 'Compatibilidad Certificada de Streaming 400 × 400 m (Sprint 0)',
      decree:
        'Se confirma la compatibilidad total entre el trazado espacial de `PE-WMP-1.0` y el sistema de streaming por cuadrantes de 400 × 400 metros e histéresis de 40 metros implementado en Sprint 0 (`PE-S0-1.0`), clasificando sectores en `LandDense`, `LandRural`, `CoastPort`, `IslandNode`, `OceanOnly` y `ExpansionGate` para cumplir el techo móvil de 2.4 GB activos.',
      verificationLink: 'PE-S0-1.0 (S0-25, ADR-S0-006) · /src/engine/kernel/SceneStreamContract.ts',
    },
    {
      id: 'wmp_cl_05',
      number: 5,
      title: 'Línea Base Oficial de Ciclo Completo (VS → Live Operations)',
      decree:
        'A partir de la firma de este estatuto, `PE-WMP-1.0` pasa a ser la base obligatoria para la construcción progresiva de `Vertical Slice`, `Alpha`, `Beta`, `Release Candidate`, `Gold Master` y la hoja de ruta a cinco años de `Live Operations`, integrando los 6 ajustes menores no destructivos (`AJ-WMP-01..06`) en capa táctica y nivel antes de cerrar Vertical Slice.',
      verificationLink: 'PE-PR-1.0 · PE-QA-1.0 · PE-MDP-1.0 · Live Ops v1.2.5',
    },
  ],
  committeeSignOff: [
    'World Director — Comité Oficial de Revisión del Mundo',
    'Lead Level Designer — Aprobado con ajustes menores AJ-WMP-01..06',
    'Lead Environment Artist — Identidad visual y biomas certificados',
    'Technical World Architect — Rejilla 400×400m y presupuestos verificados',
    'Open World Director — Escalabilidad de mundo abierto y rutas confirmadas',
    'Principal Gameplay Designer — Flujo, supervivencia, PvE y PvP validados',
    'Production Director — Base oficial autorizada para VS → GM → Live Ops',
  ],
};
