import {
  WorldReviewDocumentControl,
  WorldReviewItem,
  WorldReviewPartMeta,
} from './types';

export const OFFICIAL_WMP_MAP_ASSET =
  '/assets/aistudio/7CDB7520-E603-4B1B-AE08-C93BF5C55BA9_a9965409.png';

export const WMPR_DOCUMENT_CONTROL: WorldReviewDocumentControl = {
  code: 'PE-WMPR-1.0',
  title: 'PROJECT ESTRECHO — WORLD MASTER PLAN REVIEW 1.0',
  subtitle:
    'Auditoría Técnica, Artística, de Nivel, Navegación, Rendimiento y Streaming del Plano Oficial del Mundo',
  classification: 'Dictamen Oficial del Comité de Revisión del Mundo (No Biblia)',
  committee: [
    'World Director',
    'Lead Level Designer',
    'Lead Environment Artist',
    'Technical World Architect',
    'Open World Director',
    'Principal Gameplay Designer',
    'Production Director',
  ],
  version: '1.0',
  date: '2026-12-07',
  officialMapAssetPath: OFFICIAL_WMP_MAP_ASSET,
  verdict: 'APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES',
  executiveOverview:
    'Revisión exhaustiva en 50 apartados y 19 análisis especializados sobre el plano oficial del Estrecho de Gibraltar, verificando compatibilidad absoluta con el corpus fundacional (MI 1.0, Rangos 1–8, Live Ops v1.2.5, MDP 1.0, AI 1.0 y Sprint 0 Kernel 400×400 m).',
  canonComplianceStatement:
    'Esta revisión respeta íntegramente la geografía, identidad territorial, toponimia macro y estructura del plano aprobado. No modifica ni contradice ninguna Biblia oficial; cualquier refinamiento se ejecuta en capa táctica UI, anclajes de sub-nivel o presupuesto de cuadrantes.',
};

export const WMPR_PARTS: readonly WorldReviewPartMeta[] = [
  {
    id: 'wmpr_part_1_geo_regions_biomes',
    numeral: 'Parte I',
    title: 'Geografía, Escala, Regiones, Biomas e Infraestructura Viaria',
    itemRange: 'WMPR-01 a WMPR-17',
  },
  {
    id: 'wmpr_part_2_infra_navigation_gameplay',
    numeral: 'Parte II',
    title: 'Nodos Tácticos, Rutas, Combate Espacial y Flujo de Exploración',
    itemRange: 'WMPR-18 a WMPR-35',
  },
  {
    id: 'wmpr_part_3_loops_streaming_verdict',
    numeral: 'Parte III',
    title: 'Sistemas de Mundo, Streaming 400×400m, Riesgos y Conclusión',
    itemRange: 'WMPR-36 a WMPR-50',
  },
];

export const WMPR_ITEMS_PART_1: readonly WorldReviewItem[] = [
  {
    id: 'wmpr_01',
    number: 1,
    code: 'WMPR-01',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Coherencia geográfica',
    status: 'Excelente',
    technicalJustification:
      'El plano reproduce con fidelidad estilizada la fisiografía real del Estrecho: macizo septentrional (Sierra de los Alcornocales), arco de la bahía (Puerto Bahía / Puerto Industrial), promontorio rocoso del Peñón (Gibraltar), frente occidental ventoso (Tarifa Norte / Valle Verde / Campos del Sur), canal marítimo central salpicado de tres islas y península suroriental dominada por Nueva Ceuta y Monte Hacho.',
    developmentImpact:
      'Acelera la dirección de arte y geografía de terreno al poder aprovechar datos topográficos reales transformados a escala jugable sin invenciones inverosímiles.',
    risk: 'Riesgo mínimo de anacronismo si en sub-niveles se mezclaran arquitecturas desérticas genéricas fuera de `PE-AB-1.0`.',
    recommendation:
      'Mantener el trazado macro intacto y anclar la tabla de coordenadas de `WorldManager` (`GDB-07`) directamente a esta distribución norte-sur/este-oeste.',
    priority: 'Baja',
    requiresMapModification: false,
    mapModificationRationale:
      'No requiere modificar el plano; únicamente alinear en documentación técnica las referencias cardinales tempranas (`GDB-07`) con esta orientación real.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07)', 'PE-AB-1.0 (AB-03, AB-13..21)', 'PE-NB-1.0 (NB-11, NB-12)'],
  },
  {
    id: 'wmpr_02',
    number: 2,
    code: 'WMPR-02',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Escala del mundo',
    status: 'Muy bueno',
    technicalJustification:
      'La densidad de nodos sobre el plano (2 urbes mayores, 1 enclave especial, 1 aeropuerto, 3 islas, valle agrícola, sierra y promontorio oriental) encaja con una escala comprimida AAA de alta densidad equivalente a cuadrícula modular 400×400m (`3200×3200 m` por teatro operativo o malla expandida `4800×3600 m` para el conjunto completo tras expansiones).',
    developmentImpact:
      'Evita los recorridos vacíos de decenas de kilómetros imposibles de sostener en dispositivos móviles de 6 GB RAM (`S0-25`, `TB-30`).',
    risk: 'Riesgo medio de sensación de "maqueta encogida" entre Puerto Bahía y el Aeropuerto si los taludes y vegetación no bloquean adecuadamente las vistas directas.',
    recommendation:
      'Aplicar la regla de líneas de visión rotas (`AB-03`) usando taludes de la `A-7`, arboledas de `Campos del Sur` y calima salina para estirar psicológicamente las distancias.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'La proporción en el plano es correcta; el ajuste se resuelve en altura de relieve y niebla atmosférica del motor 3D.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07)', 'PE-TB-1.0 (TB-12, TB-30)', 'PE-S0-1.0 (S0-25)'],
  },
  {
    id: 'wmpr_03',
    number: 3,
    code: 'WMPR-03',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Distribución de regiones',
    status: 'Excelente',
    technicalJustification:
      'Las cuatro macrozonas de las tarjetas inferiores (`Algeciras / Campo de Gibraltar`, `Gibraltar`, `El Estrecho`, `Ceuta`) y las subregiones internas (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`, `Sierra de los Alcornocales`, `Costa de Levante`) forman un arco completo tierra-mar-tierra con funciones de gameplay complementarias.',
    developmentImpact:
      'Permite desbloquear progresivamente sectores base y expansiones anuales (`Gibraltar`, `Aeropuerto`, `Islas`, `Sierra`) sin romper la continuidad geográfica.',
    risk: 'Riesgo bajo de desajuste nominal entre regiones tempranas abstractas (`Cabo Negro / Desguace Este`) y la toponimia ilustrada.',
    recommendation:
      'Consolidar en la capa de datos del cliente el mapeo explícito: zonas base del Estrecho + subsectores nombrados en `WMP-1.0` como parte de un mismo canon geográfico.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'No exige alterar regiones ni topónimos del plano aprobado; solo enlazar sus IDs en `DataManager` (`world_sectors`).',
    bibleRelations: ['PE-GDB-1.0 (GDB-08, GDB-40)', 'PE-NB-1.0 (NB-11)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_04',
    number: 4,
    code: 'WMPR-04',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Distribución de ciudades',
    status: 'Excelente',
    technicalJustification:
      'Existe una polaridad urbana muy equilibrada: `Puerto Bahía` domina la orilla noroeste como metrópoli portuaria industrial, `Nueva Ceuta` articula la península sureste como plaza fuerte cívica amurallada, y `Valle Verde` + `Frontera Sur` actúan como asentamientos satélite con escala diferenciada.',
    developmentImpact:
      'Evita concentrar toda la geometría urbana pesada en un único clúster de cuadrantes 400×400m, distribuyendo los polígonos y draw calls a ambos lados del canal.',
    risk: 'Riesgo medio si `Puerto Bahía` y `Nueva Ceuta` intentan simular demasiados interiores simultáneos en móviles.',
    recommendation:
      'Mantener la distinción estricta `AB-13`/`AB-14`: 25–30 % de edificios enterables clave por distrito y el resto con fachadas modulares HLOD.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'La separación espacial entre ciudades en extremos opuestos de la bahía y del Estrecho es óptima para streaming.',
    bibleRelations: ['PE-AB-1.0 (AB-12, AB-13, AB-14)', 'PE-TB-1.0 (TB-12, TB-27)'],
  },
  {
    id: 'wmpr_05',
    number: 5,
    code: 'WMPR-05',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ubicación de Nueva Ceuta',
    status: 'Excelente',
    technicalJustification:
      'Situada en la península sureste en forma de abanico hacia `Monte Hacho` y protegida por `Frontera Sur` y `Costa de Levante`. Su geometría semicircular ofrece tres accesos naturales: dársena norte, istmo/carretera sur y senderos costeros orientales.',
    developmentImpact:
      'Convierte a `Nueva Ceuta` en un teatro autosuficiente ideal para albergar eventos cívicos (`Carnaval de Nueva Ceuta`), comercio de la Cofradía y defensa perimetral.',
    risk: 'La tarjeta marca "Peligro: Alto", lo que podría abrumar al jugador nuevo si spawnea en la ciudad sin zona neutral interna.',
    recommendation:
      'Designar en la capa táctica una microzona segura (`Zona Segura` verde) alrededor de la plaza/lonja central protegida por la Cofradía y la Hermandad, conservando el entorno exterior en riesgo medio/alto.',
    priority: 'Alta',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor de capa UI/overlay (sin alterar geografía): superponer un marcador de microzona segura verde en el núcleo cívico/puerto protegido para alinear la Leyenda con `NB-08` y el flujo inicial.',
    bibleRelations: ['PE-AB-1.0 (AB-13)', 'PE-NB-1.0 (NB-08)', 'PE-SIM-1.0 (Cap. 22)'],
  },
  {
    id: 'wmpr_06',
    number: 6,
    code: 'WMPR-06',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ubicación de Puerto Bahía',
    status: 'Excelente',
    technicalJustification:
      'Anclada en el arco interno de la bahía occidental, entre el nudo autopista `A-7`, la vía hacia `A-369`, el ferrocarril entrante y los espigones de `Puerto Industrial`. Es el punto de articulación logística perfecto entre tierra, rail y mar.',
    developmentImpact:
      'Soporta de forma natural todas las mecánicas de aduana de la Guardia, comercio dinámico, embarcaderos rápidos hacia las islas/Ceuta y el evento `Festival del Puerto`.',
    risk: 'Alta concentración adyacente de malla urbana + grúas + contenedores + enlace ferroviario dentro de 4 cuadrantes contiguos (800×800m).',
    recommendation:
      'Aplicar GPU Instancing obligatorio (`AB-14`) en contenedores/grúas de `Puerto Industrial` y limitar la carga simultánea en móvil (`1 chunk/turno`) al aproximarse desde la `A-7`.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Ubicación inmejorable; no mover ni redibujar. El control de densidad se gestiona mediante HLOD y presupuestos de `Sprint 0`.',
    bibleRelations: ['PE-AB-1.0 (AB-14)', 'PE-NB-1.0 (NB-09)', 'PE-S0-1.0 (S0-25)'],
  },
  {
    id: 'wmpr_07',
    number: 7,
    code: 'WMPR-07',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ubicación de Gibraltar',
    status: 'Muy bueno',
    technicalJustification:
      'Ubicado en el promontorio vertical norte-central proyectándose hacia el centro del canal marítimo. Visualmente actúa como el hito geológico más reconocible del Estrecho desde casi cualquier costa y cumple su rol de enclave de altísimo riesgo (`Peligro: Muy Alto`).',
    developmentImpact:
      'Al quedar en un istmo peninsular delimitado, resulta ideal para sellarse narrativamente en lanzamiento y desbloquearse como `Expansión I: Gibraltar` y escenario de `Operación Gibraltar` mediante streaming modular (`TB-46`).',
    risk: 'Dos riesgos detectados: (1) el cuello del istmo es un embudo único terrestre vulnerable a camping; (2) el icono de bandera británica actual choca con la restricción de `NB-10` sobre símbolos nacionales vigentes.',
    recommendation:
      'Añadir acceso secundario por bote hacia su dársena oeste y paso subterráneo (`Túnel`); en la UI jugable sustituir la bandera nacional por el emblema ficticio de `Vigilantes del Peñón` cumpliendo `NB-10`.',
    priority: 'Crítica',
    requiresMapModification: true,
    mapModificationRationale:
      'Ajuste menor obligatorio en capa simbólica/UI y conectividad: reemplazar la bandera real por insignia de facción ficticia (`NB-10`) y habilitar pin de túnel/embarcadero secundario en su base sin alterar el Peñón.',
    bibleRelations: ['PE-NB-1.0 (NB-10)', 'PE-AB-1.0 (AB-15)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_08',
    number: 8,
    code: 'WMPR-08',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ubicación del Aeropuerto',
    status: 'Muy bueno',
    technicalJustification:
      'Emplazado al sur de `Puerto Bahía` y al este de `Campos del Sur`, sobre una plataforma costera despejada orientada al Estrecho. A diferencia de la pista real estrecha del istmo, esta ubicación en el Campo de Gibraltar ofrece espacio realista para pista larga, hangares, torre de control y perímetro táctico sin saturar el istmo de Gibraltar.',
    developmentImpact:
      'Permite desarrollar la `Expansión II: Aeropuerto` (`Consorcio Técnico`) con combates en campo abierto, coberturas de fuselajes/hangares y misiones de radar sin solapar memoria con `Puerto Bahía`.',
    risk: 'La cercanía inmediata al borde sur de `Puerto Bahía` exige separación por muralla perimetral/vía elevada y una transición climática/audio limpia.',
    recommendation:
      'Delimitar claramente la valla perimetral aeroportuaria y canal de desagüe como frontera de cuadrante 400×400m para cargar sus interiores solo al cruzar los controles.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Excelente decisión espacial de gameplay sobre la llanura sur; no requiere reubicación.',
    bibleRelations: ['PE-NB-1.0 (NB-11)', 'PE-GDB-1.0 (GDB-40)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_09',
    number: 9,
    code: 'WMPR-09',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ubicación de las islas',
    status: 'Excelente',
    technicalJustification:
      'Tres islas escalonadas diagonalmente a través del `Estrecho de Gibraltar` (`Isla del Faro` al suroeste, `Isla de las Palomas` en el centro, `Isla de Tiranos` al sur-sureste). Actúan como "piedras de paso" visuales y tácticas que fragmentan el cruce marítimo en tramos cortos con refugio, oteo y puntos de emboscada.',
    developmentImpact:
      'Habilita de manera orgánica la `Expansión III: Islas del Estrecho` y proporciona hitos intermedios clave para navegación con lancha cuando la niebla de Levante reduce la visibilidad (`GDB-20`).',
    risk: 'Si no cuentan con embarcaderos señalizados desde baja altura, las lanchas pueden embarrancar en escollos perimetrales.',
    recommendation:
      'Dotar a cada isla de al menos un varadero iluminado de acceso seguro + 2 calas rocosas de desembarco furtivo, manteniendo distancias compatibles con cuadrantes `OceanNode` ligeros.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Su posición triangular en el centro-sur del canal está calibrada de forma ejemplar; sin cambios geométricos.',
    bibleRelations: ['PE-GDB-1.0 (GDB-19, GDB-40)', 'PE-NB-1.0 (NB-11, NB-12)', 'PE-AB-1.0 (AB-17)'],
  },
  {
    id: 'wmpr_10',
    number: 10,
    code: 'WMPR-10',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Costas',
    status: 'Excelente',
    technicalJustification:
      'El perímetro costero combina bahía abrigada industrial (`Puerto Bahía`), litoral atlántico-mediterráneo recortado (`Tarifa Norte` / `Campo de Gibraltar`), tómbolo rocoso vertical (`Gibraltar`), perímetro insular escarpado y costa abrupta de `Monte Hacho` / `Costa de Levante`.',
    developmentImpact:
      'Garantiza variedad visual inmediata y dicta mecánicamente dónde anclar botes, dónde buscar pecios arrastrados y dónde el oleaje bloquea el paso a pie (`GDB-10`).',
    risk: 'El coste de shader de espuma y línea húmeda triplanar en todo el perímetro costero debe escalarse por distancia en perfil móvil.',
    recommendation:
      'Estandarizar los tramos costeros en 3 presets de inclinación (`Playa suave`, `Roca media`, `Muelles hormigón`) para reutilizar colliders marinos en `WorldManager`.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'El recorte costero del plano es rico y orgánico; no necesita redibujado.',
    bibleRelations: ['PE-AB-1.0 (AB-17, AB-19)', 'PE-TB-1.0 (TB-24)', 'PE-GDB-1.0 (GDB-10, GDB-19)'],
  },
  {
    id: 'wmpr_11',
    number: 11,
    code: 'WMPR-11',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Acantilados',
    status: 'Muy bueno',
    technicalJustification:
      'Claramente presentes en `Tarifa Norte` ("Costa y acantilados"), vertiente oriental de `Gibraltar`, perímetro noreste de `Monte Hacho` y `Costa de Levante` ("Playas y acantilados"). Generan barreras naturales creíbles sin muros invisibles artificiales.',
    developmentImpact:
      'Delimitan naturalmente los bordes jugables del mundo y crean nidos elevados de francotirador/observación con riesgo de caída.',
    risk: 'Riesgo de que los bordes de corte marítimo parezcan inabordables si un jugador cae al agua desde un acantilado sin escalerilla o sendero de retorno cercano.',
    recommendation:
      'Asegurar al menos cada 250–300 metros de acantilado costero una cala accesible o cuerda/escalera oxidada para rescatar jugadores que caigan al mar.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Ajuste a nivel de geometría de colisión y diseño de nivel 3D, sin cambios al plano maestro.',
    bibleRelations: ['PE-AB-1.0 (AB-15, AB-17)', 'PE-GDB-1.0 (GDB-10)'],
  },
  {
    id: 'wmpr_12',
    number: 12,
    code: 'WMPR-12',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Montañas',
    status: 'Muy bueno',
    technicalJustification:
      'Dos ejes orográficos contundentes encuadran la composición: al norte `Sierra de los Alcornocales` (frontera natural continental y futuro escenario de `Expansión IV: La Sierra`) y al sureste `Monte Hacho` y el macizo calizo de `Gibraltar`.',
    developmentImpact:
      'Proporcionan oclusión natural de horizonte (Culling/HLOD) que reduce drásticamente el número de sectores visibles simultáneamente desde los valles.',
    risk: 'La `Sierra de los Alcornocales` en el borde norte debe gestionar bien el límite del mundo para no dar sensación de muro plano de skybox.',
    recommendation:
      'Usar pasos serranos cortados por derrumbes/controles en `A-369` como puertas limpias hacia la futura `Expansión IV: La Sierra`.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Orographía bien resuelta; únicamente planificar las puertas de expansión en los desfiladeros norte.',
    bibleRelations: ['PE-AB-1.0 (AB-21)', 'PE-NB-1.0 (NB-11)', 'Live Ops v1.2.5'],
  },
  {
    id: 'wmpr_13',
    number: 13,
    code: 'WMPR-13',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Bosques',
    status: 'Muy bueno',
    technicalJustification:
      'Las masas forestales se distribuyen lógicamente en las estribaciones de `Sierra de los Alcornocales`, laderas occidentales de `Valle Verde`, manchas entre `Tarifa Norte` y `Campos del Sur` y las lomas orientales de `Monte Hacho` y las islas.',
    developmentImpact:
      'Sostienen la obtención de madera para construcción base (`GDB-17`), fauna salvaje (`ciervos, lobos`) y coberturas blandas para infiltración fuera de carretera.',
    risk: 'Exceso de vegetación transparente alpha-clipped puede disparar el overdraw en GPUs móviles (`< 550` draw calls y fillrate móvil).',
    recommendation:
      'Usar densidad adaptativa de arbustos/alcornoques en móviles según `TB-30` y mantener los bosques como corredores orgánicos entre carreteras en lugar de muros impenetrables.',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'Distribución correcta; control exclusivo de densidad de instancias en `Sprint 0 / Art Pipeline`.',
    bibleRelations: ['PE-AB-1.0 (AB-20)', 'PE-TB-1.0 (TB-30)', 'PE-GDB-1.0 (GDB-17)'],
  },
  {
    id: 'wmpr_14',
    number: 14,
    code: 'WMPR-14',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Playas',
    status: 'Bueno',
    technicalJustification:
      'Identificadas en `Tarifa Norte`, tramo sur de `Campo de Gibraltar` junto al aeropuerto y explícitamente en `Costa de Levante` ("Playas y acantilados"), además de calas menores en las tres islas.',
    developmentImpact:
      'Aportan zonas llanas perfectas para desembarco de embarcaciones (`GDB-19`), recolección de restos de naufragio tras temporales y combates despejados con visibilidad amplia.',
    risk: 'Riesgo de que los tramos de playa sur (bajo `Campo de Gibraltar`) queden subutilizados si carecen de micro-POIs (chiringuitos abandonados, embarcaderos, balizas de marea).',
    recommendation:
      'Sembrar 3–4 micro-enclaves costeros en las playas sur y `Costa de Levante` para recompensar la exploración anfibia y eventos `Temporal de Levante`.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'La geografía de playas existe en el plano; basta con poblar su capa de micro-POIs en diseño de nivel.',
    bibleRelations: ['PE-AB-1.0 (AB-17)', 'PE-GDB-1.0 (GDB-09, GDB-19, GDB-20)'],
  },
  {
    id: 'wmpr_15',
    number: 15,
    code: 'WMPR-15',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Carreteras',
    status: 'Excelente',
    technicalJustification:
      'Red muy clara en dos niveles de carretera amarilla (principal) y blanca (secundaria). La principal cierra un anillo funcional en `Nueva Ceuta` – `Frontera Sur` – `Monte Hacho` – `Costa de Levante`, y al norte conecta `Tarifa Norte`, `Campos del Sur`, `Puerto Bahía` y `A-369`. Las secundarias penetran granjas de `Valle Verde`, acantilados y laderas.',
    developmentImpact:
      'Garantiza navegación vehicular sin frustración y sirve como guía diegética primaria incluso con HUD oculto (`GDB-07`, `GDB-09`).',
    risk: 'Las carreteras secundarias en `Valle Verde` y `Sierra` terminan en pequeños ramales rurales que deben tener zonas de giro para camiones/4x4.',
    recommendation:
      'Asegurar un ancho mínimo transitable de 5.5 m en secundarias y rotondas/plazoletas de maniobra en granjas terminales.',
    priority: 'Baja',
    requiresMapModification: false,
    mapModificationRationale:
      'El trazado viario del plano presenta bucles sólidos y bifurcaciones lógicas.',
    bibleRelations: ['PE-GDB-1.0 (GDB-07, GDB-18)', 'PE-NB-1.0 (NB-36)'],
  },
  {
    id: 'wmpr_16',
    number: 16,
    code: 'WMPR-16',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Autopistas',
    status: 'Muy bueno',
    technicalJustification:
      'La arteria naranja `A-7` atraviesa diagonalmente de oeste a este el sector `Campo de Gibraltar` / `Puerto Bahía` con rumbo al arco de la bahía y acceso hacia `Gibraltar`; en `Nueva Ceuta` aparece una vía rápida urbana que enlaza puerto y `Frontera Sur`. También figura `A-369` como eje norte hacia la Sierra.',
    developmentImpact:
      'Define la autopista como columna vertebral rápida para convoyes, patrullas motorizadas, barricadas del Cartel y persecuciones vehiculares.',
    risk: 'Vehículos a alta velocidad sobre la `A-7` multiplican la tasa de cruce entre cuadrantes de 400×400m, tensionando el streaming secuencial de móviles (`1 carga/turno`).',
    recommendation:
      'Combinar la lógica de preload direccional por vector de velocidad (`TB-23`, `S0-31`) con puntos naturales de retención táctica (peajes derruidos o chicanes de contenedores en la `A-7`).',
    priority: 'Alta',
    requiresMapModification: false,
    mapModificationRationale:
      'La traza naranja de autopista está bien situada; la velocidad efectiva de streaming se controla con barricadas jugables y prefetch direccional.',
    bibleRelations: ['PE-TB-1.0 (TB-12, TB-23)', 'PE-GDB-1.0 (GDB-18)', 'PE-S0-1.0 (S0-31)'],
  },
  {
    id: 'wmpr_17',
    number: 17,
    code: 'WMPR-17',
    partId: 'wmpr_part_1_geo_regions_biomes',
    title: 'Ferrocarril',
    status: 'Bueno',
    technicalJustification:
      'Línea discontinua blanca entrando desde el norte hacia `Puerto Bahía` y terminando en los muelles de `Puerto Industrial`. Es completamente coherente con la realidad logística al existir ferrocarril en el arco continental y no en las islas ni en Nueva Ceuta.',
    developmentImpact:
      'Crea un corredor industrial único ideal para emboscadas entre vagones varados, transporte a pie sigiloso desde `Sierra`/`A-369` hacia `Puerto Industrial` y eventos de convoy ferroviario.',
    risk: 'Su trazado termina abruptamente en la dársena portuaria y puede quedar infrautilizado si solo es un raíl plano decorativo.',
    recommendation:
      'Poblar la línea férrea con 2 apartaderos con vagones de mercancía saqueables, un puente ferroviario sobre vaguada y uso como ruta alternativa de infiltración hacia `Puerto Industrial`.',
    priority: 'Media',
    requiresMapModification: false,
    mapModificationRationale:
      'Traza correcta en continente norte; su potencial se maximiza poblando la vía en diseño de nivel.',
    bibleRelations: ['PE-AB-1.0 (AB-14, AB-16)', 'PE-NB-1.0 (NB-09)'],
  },
];
