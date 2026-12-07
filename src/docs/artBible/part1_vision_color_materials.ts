import {
  ArtBibleChapter,
  ArtBiblePartMeta,
  ArtColorSwatchRow,
  ArtDocumentControl,
} from './types';

export const AB_DOCUMENT_CONTROL: ArtDocumentControl = {
  documentId: 'PE-AB-1.0',
  title: 'PROJECT ESTRECHO — Art Bible Oficial (Documento Maestro de Dirección Artística)',
  subtitle: 'Identidad Visual Mediterránea Contemporánea · Supervivencia Táctica en el Estrecho',
  version: '1.0.0',
  status: 'APROBADO POR COMITÉ DE REVISIÓN DE BIBLIAS · ESTÁNDAR VISUAL OBLIGATORIO',
  releaseDate: '2026-12-04',
  studioAuthority: 'Dirección Artística & Comité de Revisión de Biblias de PROJECT ESTRECHO',
  masterReferences: [
    'Game Design Bible 1.0 (PE-GDB-1.0)',
    'Technical Bible 1.0 (PE-TB-1.0)',
    'Live Operations & Monetization Master Plan v1.2.5',
  ],
  targetEngine: 'Unity 6 LTS (URP Forward+ · PBR Metallic/Roughness · Addressables · Quality Tiers)',
  targetPlatforms: [
    'PC (Windows / Linux · 60–144 FPS)',
    'Tablets (iPadOS / Android · 60 FPS)',
    'Teléfonos Móviles (iOS / Android · 30–60 FPS)',
  ],
  authoringRoles: [
    'Art Director',
    'Creative Director',
    'Technical Art Director',
    'Environment Art Director',
    'Character Art Director',
    'UI Art Director',
    'Principal Concept Artist',
  ],
  bibleReviewCommitteeRules: [
    'REGLA 01 (No Contradicción): Ninguna Biblia se considera aprobada hasta demostrar formalmente en sesión del Comité de Revisión de Biblias que no contradice ninguna regla normativa de la Game Design Bible 1.0 (PE-GDB-1.0) ni restricción de ingeniería de la Technical Bible 1.0 (PE-TB-1.0).',
    'REGLA 02 (Trazabilidad Obligatoria): Todo capítulo de cada nueva Biblia debe declarar explícitamente sus dependencias exactas hacia códigos GDB-XX y TB-XX en la Matriz de Trazabilidad Bidireccional.',
    'REGLA 03 (Registro de Afectación): Cualquier modificación futura de alcance, material, escala, paleta funcional o presupuesto de renderizado debe registrar qué otras Biblias hermanas (GDB, TB, Narrative, Business, QA, Production, Studio Manual) quedan afectadas y disparar revisión cruzada.',
    'REGLA 04 (Paridad Multiplataforma y Anti-P2W): Ningún recurso cosmético o variación visual de Tienda Oficial / Pase del Estrecho puede romper la legibilidad táctica (camuflaje injusto) ni exceder el presupuesto técnico de Unity 6 LTS en dispositivos móviles.',
  ],
  visualCoherenceNorms: [
    'Autenticidad mediterránea-atlántica contemporánea sin turismo postal ni copia literal: arquitectura inspirada en el Estrecho con pátina realista, cal erosionada, hormigón marino y hierro salino.',
    'Calibración PBR estricta: prohibido valores albedo absolutos (#000000 o #FFFFFF). Los blancos encalados oscilan en sRGB #DCD7CE – #EAE5DC y las sombras oscuras mantienen información en #1A1F26.',
    'Jerarquía de lectura táctica 60-30-10: el entorno ocupa tonos minerales/costeros contenidos (60-30) para que siluetas de jugadores, amenazas, señalética y objetos interactivos destaquen inmediatamente (10%).',
    'Cada asset producido pasa por tres puertas de validación: Look-Dev/Color Gate -> Silhouette & Gameplay Readability Gate -> Technical Art LOD/Shader/Memory Gate.',
  ],
  approvalPipelineAscii:
    '[Concept Art + Referencias + Trazabilidad GDB/TB]\n' +
    '                     |\n' +
    '                     v\n' +
    '   [Gate 1: Revisión Art Director (Identidad & Silueta)]\n' +
    '                     |\n' +
    '                     v\n' +
    '   [Greybox / Blockout In-Engine + Validación Gameplay (GDB)]\n' +
    '                     |\n' +
    '                     v\n' +
    '   [Gate 2: Look-Dev PBR (Bajo Sol 12:00 / Niebla / Noche)]\n' +
    '                     |\n' +
    '                     v\n' +
    '   [Gate 3: Technical Art Audit (LOD, ASTC, SRP Batcher, TB-27..30)]\n' +
    '                     |\n' +
    '                     v\n' +
    '   [Aprobación Comité & Merge en Addressables Main]',
  revisionHistory: [
    {
      version: '0.1',
      date: '2026-Q1',
      authorRole: 'Art Director & Concept Lead',
      summary: 'Primeros pilares cromáticos del Estrecho, moodboards de costa atlántico-mediterránea y lenguaje de UI táctica.',
      affectedBibles: ['PE-GDB-1.0', 'PE-TB-1.0'],
    },
    {
      version: '0.8 – 1.1',
      date: '2026-Q3',
      authorRole: 'Environment & Technical Art Leads',
      summary: 'Validación de legibilidad en tiempo real sobre mapa 3200×3200m, sombreado día/noche, clima dinámico, vehículos y construcciones.',
      affectedBibles: ['PE-GDB-1.0', 'PE-TB-1.0', 'QA Bible'],
    },
    {
      version: '1.2.5',
      date: '2026-Q4',
      authorRole: 'Art Director & Live Ops Art Lead',
      summary: 'Estándares cosméticos sin Pay-to-Win para Tienda Oficial (10 categorías), Pase del Estrecho (100 niveles) y 8 Eventos Mundiales atmosféricos.',
      affectedBibles: ['Live Ops v1.2.5', 'Business Bible', 'PE-TB-1.0'],
    },
    {
      version: '1.0.0 (AB)',
      date: '2026-12-04',
      authorRole: 'Art Director / Technical Art Director / Creative Director',
      summary: 'Consolidación integral de la Art Bible 1.0 (50 capítulos, ADRs artísticos, paletas PBR, nomenclatura Unity, Comité de Revisión y Matriz de Trazabilidad).',
      affectedBibles: ['PE-GDB-1.0', 'PE-TB-1.0', 'Narrative Bible', 'QA Bible', 'Business Bible'],
    },
  ],
};

export const ART_BIBLE_PARTS: readonly ArtBiblePartMeta[] = [
  { id: 'ab_part_1_vision_language', numeral: 'Parte I', title: 'Visión, Filosofía, Identidad y Lenguaje', chapterRange: 'Capítulos 1–6' },
  { id: 'ab_part_2_color_materials', numeral: 'Parte II', title: 'Color, Psicología, Paletas, Materiales y Superficies', chapterRange: 'Capítulos 7–11' },
  { id: 'ab_part_3_architecture_biomes', numeral: 'Parte III', title: 'Arquitectura Regional, Biomas y Geología', chapterRange: 'Capítulos 12–21' },
  { id: 'ab_part_4_atmosphere_lighting', numeral: 'Parte IV', title: 'Clima Visual, Ciclo Solar, Iluminación y Niebla', chapterRange: 'Capítulos 22–25' },
  { id: 'ab_part_5_characters_factions', numeral: 'Parte V', title: 'Personajes, NPCs, Facciones y Vestimenta', chapterRange: 'Capítulos 26–29' },
  { id: 'ab_part_6_props_vehicles_interiors', numeral: 'Parte VI', title: 'Armas, Vehículos, Embarcaciones, Interiores y Señalética', chapterRange: 'Capítulos 30–36' },
  { id: 'ab_part_7_ui_animation_vfx', numeral: 'Parte VII', title: 'UI Visual, Iconografía, Tipografía, Animación, VFX y Postprocesado', chapterRange: 'Capítulos 37–43' },
  { id: 'ab_part_8_rendering_optimization', numeral: 'Parte VIII', title: 'Renderizado Artístico, LOD, Optimización y Accesibilidad', chapterRange: 'Capítulos 44–47' },
  { id: 'ab_part_9_governance_evolution', numeral: 'Parte IX', title: 'Riesgos Artísticos, Evolución 5 Años y Apéndices', chapterRange: 'Capítulos 48–50' },
];

export const ART_COLOR_MATRICES: readonly ArtColorSwatchRow[] = [
  {
    id: 'col_cal_mediterranea',
    name: 'Cal Salina de Fachada',
    hex: '#E4DFD5',
    pbrAlbedoRange: 'sRGB 228,223,213 (Albedo <= 0.85)',
    roleAllocation: '60% Dominante',
    zoneOrFactionUsage: 'Nueva Ceuta, pueblos blancos costeros, muretes de puerto',
    psychologicalEffect: 'Luminosidad limpia del sur, contraste nítido para siluetas oscuras en exterior',
  },
  {
    id: 'col_caliza_gibraltar',
    name: 'Caliza del Peñón',
    hex: '#8C877C',
    pbrAlbedoRange: 'sRGB 140,135,124 (Roughness 0.78–0.92)',
    roleAllocation: '60% Dominante',
    zoneOrFactionUsage: 'Acantilados, Sierra, fortificaciones de Gibraltar, escolleras',
    psychologicalEffect: 'Solidez geológica, antigüedad tectónica y anclaje realista del horizonte',
  },
  {
    id: 'col_asfalto_humedo',
    name: 'Asfalto Salitre',
    hex: '#2B313A',
    pbrAlbedoRange: 'sRGB 43,49,58 (Min safe dark)',
    roleAllocation: '30% Estructural',
    zoneOrFactionUsage: 'Carreteras costeras, pistas portuarias, patios industriales',
    psychologicalEffect: 'Tensión contenida y legibilidad de marcas viales y vehículos',
  },
  {
    id: 'col_atlantico_profundo',
    name: 'Azul Estrecho Profundo',
    hex: '#16384B',
    pbrAlbedoRange: 'Volumen agua absorción profunda',
    roleAllocation: '60% Dominante',
    zoneOrFactionUsage: 'Aguas abiertas del Estrecho, canales profundos de navegación',
    psychologicalEffect: 'Profundidad, respeto marítimo y separación visual costa vs mar',
  },
  {
    id: 'col_oxido_naval',
    name: 'Óxido Ferroso Portuario',
    hex: '#8D492C',
    pbrAlbedoRange: 'sRGB 141,73,44 (Matte 0.82)',
    roleAllocation: '30% Estructural',
    zoneOrFactionUsage: 'Contenedores, grúas de Puerto Bahía, cascos varados, Desguace Este',
    psychologicalEffect: 'Desgaste histórico, huella del viento de Levante y memoria industrial',
  },
  {
    id: 'col_olivo_seco',
    name: 'Monte Bajo Mediterráneo',
    hex: '#5E6B4D',
    pbrAlbedoRange: 'sRGB 94,107,77 (Foliage subsurface)',
    roleAllocation: '30% Estructural',
    zoneOrFactionUsage: 'Acebuches, pinos piñoneros, matorral costero, laderas de sierra',
    psychologicalEffect: 'Aridez viva resiliente; evita verdes tropicales o sintéticos irreales',
  },
  {
    id: 'col_faro_ambar',
    name: 'Ámbar Baliza del Faro',
    hex: '#D97706',
    pbrAlbedoRange: 'UI CTA + Emissive moderado',
    roleAllocation: '10% Acento',
    zoneOrFactionUsage: 'Hermandad del Faro, balizas seguras, foco activo UI, señales de refugio',
    psychologicalEffect: 'Guía esperanzadora en la niebla, calor humano y prioridad de lectura',
  },
  {
    id: 'col_guardia_cobalto',
    name: 'Azul Naval Guardia',
    hex: '#2563EB',
    pbrAlbedoRange: 'sRGB 37,99,235 (Desaturado en tela)',
    roleAllocation: '10% Acento',
    zoneOrFactionUsage: 'Guardia del Estrecho, patrulleras, aduanas y controles de carretera',
    psychologicalEffect: 'Autoridad disciplinada, orden institucional y rápida identificación amigo/patrulla',
  },
  {
    id: 'col_cartel_terracota',
    name: 'Ocre Bruma / Carmín Peligro',
    hex: '#DC2626',
    pbrAlbedoRange: 'sRGB 220,38,38 (En señalética/combate)',
    roleAllocation: '10% Acento',
    zoneOrFactionUsage: 'Cartel de la Bruma (pañuelos/marcas), alerta biológica, daño crítico',
    psychologicalEffect: 'Urgencia táctica inmediata, hostilidad y peligro ambiental',
  },
  {
    id: 'col_espora_bio',
    name: 'Verde Espora Contenido',
    hex: '#4D7C4F',
    pbrAlbedoRange: 'Matte orgánico con rim tenue nocturno',
    roleAllocation: '10% Acento',
    zoneOrFactionUsage: 'Núcleos infecciosos, zonas contaminadas, indicadores de infección',
    psychologicalEffect: 'Amenaza biológica creíble sin caer en neón radioactivo de ciencia ficción',
  },
];

export const AB_CHAPTERS_PART_1: readonly ArtBibleChapter[] = [
  {
    id: 'ab_01',
    number: 1,
    code: 'AB-01',
    partId: 'ab_part_1_vision_language',
    title: 'Visión artística',
    ownerRole: 'Art Director & Creative Director',
    artisticIntent:
      'Definir el alma visual de PROJECT ESTRECHO: un mundo mediterráneo-atlántico contemporáneo azotado por la sal, el sol rasante y una crisis biológica silenciosa, donde la belleza natural de una costa viva convive con infraestructuras portuarias erosionadas y refugios improvisados.',
    visualObjectives: [
      'Lograr que cualquier fotograma del juego sea reconocible al instante como PROJECT ESTRECHO gracias a su luz blanca-dorada meridional, su arquitectura portuaria encalada e industrial y la presencia constante del mar y la bruma.',
      'Equilibrar crudeza realista y claridad lúdica para que la tensión de supervivencia nunca sacrifique la lectura rápida en PC, Tablet ni Teléfono móvil.',
      'Sustentar visualmente las 4 regiones iniciales y las 4 expansiones futuras (Gibraltar, Aeropuerto, Islas, Sierra) bajo un mismo ADN visual escalable.',
    ],
    visualLanguage:
      'Realismo estilizado contenido ("Grounded Stylized Realism"): proporciones anatómicas y arquitectónicas reales con simplificación intencionada de micro-ruido de alta frecuencia en texturas y siluetas limpias optimizadas para lectura a larga distancia y pantallas pequeñas.',
    diagramAscii:
      '                  [SOL MERIDIONAL + MAR DEL ESTRECHO]\n' +
      '                                   |\n' +
      '      +----------------------------+----------------------------+\n' +
      '      v                            v                            v\n' +
      '[Naturaleza Mineral]       [Arquitectura Híbrida]      [Huella Humana]\n' +
      '(Caliza, pino, viento)    (Encalado + Hierro Portuario) (Refugios, faros, sal)',
    mandatoryRules: [
      'Prohibido convertir el Estrecho en un páramo gris postapocalíptico genérico o en un escenario cyberpunk saturado de neones.',
      'Toda localización debe narrar visualmente su historia anterior al colapso y cómo los supervivientes la han reutilizado después.',
      'Toda decisión visual debe ser compatible con el escalado URP Forward+ de la Technical Bible (`TB-27`–`TB-30`).',
    ],
    qualityStandards: [
      'Claridad de primer vistazo: a 50 metros en pantalla móvil de 6 pulgadas deben distinguirse inequívocamente cubierta usable, vehículo, puerta y amenaza.',
      'Coherencia física PBR verificada bajo HDRI neutro antes de integrarse en escena.',
    ],
    practicalExamples: [
      'Un muelle de Puerto Bahía combina grúas pórtico oxidadas pintadas originalmente en amarillo industrial con barricadas de sacos de arena, redes de pesca tendidas y balizas ámbar de la Hermandad.',
    ],
    commonMistakes: [
      'Sobre-saturar ruinas o ensuciar todo con manchas marrones uniformes destruyendo la luminosidad mediterránea característica.',
      'Copiar literalmente monumentos reales con carteles identificativos reales en lugar de reinterpretar tipologías locales.',
    ],
    technicalConstraints:
      'Todas las geometrías y materiales deben operar dentro de un único pipeline URP Forward+ compartido entre PC, Tablet y Móvil (`TB-01`, `TB-27`).',
    gameplayImpact:
      'La visibilidad del horizonte marino y las líneas arquitectónicas sirven como orientación natural sin depender constantemente de flechas artificiales en pantalla (`GDB-09`).',
    narrativeRelation:
      'Refleja un mundo donde la civilización no ha desaparecido en cenizas, sino que resiste entre puertos fracturados y rutas estratégicas (`GDB-01`, `GDB-26`).',
    approvalCriteria: [
      'Validación de moodboard y vertical slice por Art Director y Creative Director.',
      'Comprobación de paridad visual en PC 1440p, iPad Pro y smartphone gama media.',
    ],
    gdbDependencies: ['GDB-01', 'GDB-02', 'GDB-07', 'GDB-08'],
    tbDependencies: ['TB-01', 'TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Narrative Bible'],
    crossReferences: ['AB-02', 'AB-03', 'AB-04', 'AB-06'],
  },
  {
    id: 'ab_02',
    number: 2,
    code: 'AB-02',
    partId: 'ab_part_1_vision_language',
    title: 'Filosofía visual',
    ownerRole: 'Art Director',
    artisticIntent:
      'Establecer los diez mandamientos estéticos que resuelven cualquier dilema de producción artística: Credibilidad, Cohesión visual, Realismo estilizado, Legibilidad, Escalabilidad, Optimización, Consistencia, Identidad propia, Inmersión y Accesibilidad visual.',
    visualObjectives: [
      'Evitar la trampa del fotorrealismo ruidoso que colapsa en compresión móvil o impide distinguir enemigos.',
      'Garantizar que 40 artistas y 5 años de Live Operations produzcan piezas que parezcan esculpidas por una sola mente creativa.',
    ],
    visualLanguage:
      'Jerarquía visual por frecuencias: formas primarias grandes y contundentes (silueta), formas secundarias estructurales (volumen arquitectónico o equipamiento) y descanso visual en superficies limpias reservando el micro-detalle para bordes y puntos de desgaste.',
    mandatoryRules: [
      'La Legibilidad y el Gameplay vencen siempre al adorno superfluo: ningún efecto artístico ni sombra dramática puede ocultar un peligro letal o una ruta principal.',
      'Cero estética "plástica" de tienda de assets: cada asset comercial o subcontratado debe repintarse y re-texturizarse bajo el shader y paleta de PROJECT ESTRECHO.',
      'Accesibilidad visual nativa: nunca comunicar estados críticos solo por matiz de color (`AB-47`, `GDB-35`).',
    ],
    qualityStandards: [
      'Regla 70/30 de detalle: al menos el 30% de cada asset o fachada funciona como área de descanso visual libre de ruido de normal map.',
      'Proporción de contraste valor-luminancia mínimo 3:1 entre silueta interactiva y fondo arquitectónico medio.',
    ],
    practicalExamples: [
      'En una carretera costera, el asfalto tiene micro-textura suavizada mientras los grietas, bordes salinos y parches de reparación se concentran en los márgenes para no fatigar la vista al conducir.',
    ],
    commonMistakes: [
      'Añadir suciedad grunge aleatoria a toda la textura al 100% de intensidad provocando vibración de píxeles (shimmering) en tablets y móviles.',
    ],
    technicalConstraints:
      'Alineado con `TB-02` y `TB-27`: materiales modulares compartidos (`SRP Batcher`) y presupuesto estricto de draw calls e instrucciones de shader.',
    gameplayImpact:
      'Reduce la fatiga visual en sesiones largas de exploración y combate, permitiendo detectar movimiento de IA entre cobertura con rapidez (`GDB-06`, `GDB-24`).',
    narrativeRelation:
      'La contención realista da peso emocional a los pequeños rastros de humanidad: una persiana subida a medias, un bote amarrado con mimo, un muro con marcas de tiza.',
    approvalCriteria: [
      'Prueba de "escala de grises": si una escena o personaje sigue leyéndose con claridad tras quitar todo el color, cumple la filosofía visual.',
    ],
    gdbDependencies: ['GDB-02', 'GDB-06', 'GDB-35'],
    tbDependencies: ['TB-02', 'TB-27', 'TB-48'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-01', 'AB-06', 'AB-11', 'AB-47'],
  },
  {
    id: 'ab_03',
    number: 3,
    code: 'AB-03',
    partId: 'ab_part_1_vision_language',
    title: 'Objetivos estéticos',
    ownerRole: 'Art Director & Creative Director',
    artisticIntent:
      'Traducir la filosofía visual en metas artísticas verificables para el lanzamiento, las regiones base y el soporte multiplataforma durante 5 años.',
    visualObjectives: [
      'Diferenciar a simple vista las 4 identidades geográficas principales (Puerto Bahía, Nueva Ceuta, Desguace/Industria y Cabo Negro/Costa) mediante siluetas de horizonte, temperatura lumínica y materiales dominantes.',
      'Hacer que el clima dinámico (`WeatherManager`) y el ciclo solar (`DayNightManager`) transformen radicalmente la atmósfera de una misma localización sin romper orientación.',
      'Mantener una transición visual armoniosa al escalar de PC Ultra a Móvil Base sin cambios abruptos de color ni desaparición de referencias geográficas.',
    ],
    visualLanguage:
      'Contraste estructurado entre luz atlántica fría en bruma matinal, sol cenital mediterráneo cálido-mineral y nocturnidad azul acero puntuada por faros, hogueras y balizas.',
    mandatoryRules: [
      'Cada sector POI (`world_sectors`) debe contar con al menos un hito vertical (Landmark) visible desde 800m+ para navegación orgánica.',
      'Los objetivos estéticos de cosméticos premium (`Live Ops v1.2.5`) nunca pueden superar o distorsionar la estética contemporánea del mundo (prohibidas alas brillantes, auras mágicas o trajes futuristas).',
    ],
    qualityStandards: [
      'Reconocimiento de POI en 2 segundos en capturas sin HUD.',
      'Consistencia de exposición lumínica entre calidades Low/Medium/High dentro de +/- 10% de luminancia percibida.',
    ],
    practicalExamples: [
      'El Faro de Cabo Negro proyecta un haz volumétrico en PC/Tablet y un cono aditivo ligero en Móvil, conservando exactamente el mismo ritmo visual de orientación desde cualquier playa.',
    ],
    commonMistakes: [
      'Diseñar zonas interiores tan oscuras que obliguen a subir el brillo del monitor o rompan la visibilidad en pantallas móviles bajo luz exterior.',
    ],
    technicalConstraints:
      'Cumplir simultáneamente budgets de `TB-28` (PC 60–144 FPS), `TB-29` (Tablet 60 FPS) y `TB-30` (Móvil 30–60 FPS).',
    gameplayImpact:
      'Los landmarks orientan rutas de saqueo y extracción (`GDB-09`), mientras la diferenciación visual de zonas prepara psicológicamente al jugador para su nivel de riesgo (`GDB-08`).',
    narrativeRelation:
      'Cada objetivo estético refuerza la historia territorial de las tres facciones y la tensión fronteriza del Estrecho (`GDB-25`).',
    approvalCriteria: [
      'Revisión en vivo del Vertical Slice comparando los tres Quality Tiers lado a lado.',
    ],
    gdbDependencies: ['GDB-03', 'GDB-08', 'GDB-09', 'GDB-38'],
    tbDependencies: ['TB-03', 'TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Business Bible'],
    crossReferences: ['AB-01', 'AB-12', 'AB-23', 'AB-46'],
  },
  {
    id: 'ab_04',
    number: 4,
    code: 'AB-04',
    partId: 'ab_part_1_vision_language',
    title: 'Identidad visual de PROJECT ESTRECHO',
    ownerRole: 'Art Director & Principal Concept Artist',
    artisticIntent:
      'Cristalizar los elementos visuales únicos que diferencian PROJECT ESTRECHO de cualquier otro juego de supervivencia o mundo abierto en el mercado.',
    visualObjectives: [
      'Establecer el motivo visual rector: "Sal, Cal, Hierro y Faro" — superficies minerales blancas desgastadas por viento marino, acero portuario oxidado, agua profunda en movimiento y señales luminosas de ámbar.',
      'Crear una estética mediterránea contemporánea creíble: arquitectura en terrazas escalonadas, persianas metálicas o de madera turquesa/verde desvaído, azoteas con depósitos de agua, antenas y pérgolas improvisadas.',
    ],
    visualLanguage:
      'Síntesis entre arquitectura vernácula del sur mediterráneo, ingeniería marítima portuaria y estética táctica pragmática de supervivencia sin ornamentación exagerada.',
    mandatoryRules: [
      'Evitar copiar rótulos reales, escudos oficiales ni edificios protegidos identificables de ciudades reales de España, Gibraltar o Marruecos.',
      'Todo diseño inédito debe mantener proporciones creíbles de la década 2010–2026 adaptadas con soluciones artesanales de supervivencia.',
    ],
    qualityStandards: [
      'Paleta de marca cohesionada con el UI (`#0B0D10` pizarra profunda + `#D97706` ámbar faro + `#E4DFD5` cal salina).',
      'Presencia mínima de dos de los cuatro elementos identitarios ("Sal, Cal, Hierro, Faro") en toda escena exterior clave.',
    ],
    practicalExamples: [
      'En Nueva Ceuta, un edificio residencial encalado con balcones de hierro negro muestra un toldo beige rasgado por el Levante, placas solares desconectadas y una cuerda con ropa o lonas azules de refuerzo.',
    ],
    commonMistakes: [
      'Introducir arquitectura centroeuropea (tejados empinados de pizarra, abetos nevados) o rascacielos americanos en la línea costera del Estrecho.',
    ],
    technicalConstraints:
      'Los módulos arquitectónicos identitarios deben ser reutilizables mediante sistemas de kits modulares y Trim Sheets (`TB-12`, `TB-13`).',
    gameplayImpact:
      'Las azoteas planas transitables y balcones definen verticalidad táctica en tiroteos y rutas de parkour contenido (`GDB-10`).',
    narrativeRelation:
      'Construye una identidad geopolítica ficticia pero inmediatamente familiar para el jugador sin ofender ni imitar documentalmente (`GDB-08`).',
    approvalCriteria: [
      'Test de reconocimiento de marca ("Brand Blind Test") positivo por Dirección Creativa.',
    ],
    gdbDependencies: ['GDB-01', 'GDB-07', 'GDB-08'],
    tbDependencies: ['TB-12', 'TB-13', 'TB-27'],
    affectedBiblesOnChange: ['Narrative Bible', 'Business Bible', 'PE-GDB-1.0'],
    crossReferences: ['AB-05', 'AB-12', 'AB-13', 'AB-14', 'AB-15'],
  },
  {
    id: 'ab_05',
    number: 5,
    code: 'AB-05',
    partId: 'ab_part_1_vision_language',
    title: 'Influencias y referencias',
    ownerRole: 'Art Director & Principal Concept Artist',
    artisticIntent:
      'Curar el marco de referencias visuales, cinematográficas, fotográficas y videolúdicas que inspiran la dirección artística sin caer en el plagio ni en mezclas incoherentes.',
    visualObjectives: [
      'Tomar de la fotografía documental mediterránea la dureza solar, las sombras azuladas frescas y la textura mineral de piedra y sal.',
      'Tomar de referentes AAA la legibilidad narrativa de escenarios reutilizados (Naughty Dog / The Division), la escala costera y clima atmosférico (Guerrilla / Ubisoft) y la limpieza táctil de UI (Remedy / Tarkov contenido).',
    ],
    visualLanguage:
      'Cinematografía naturalista con lentes anamórficas sutiles o esféricas nítidas (35mm–50mm), grano mínimo, contraste atmosférico real y ausencia de filtros estilizados extremos.',
    mandatoryRules: [
      'Toda carpeta de referencia en concepto debe separar claramente: Referencia Real (material/arquitectura), Referencia Lumínica (hora/clima) y Referencia de Lectura Gameplay.',
      'Prohibido usar conceptos generados por terceros o arte promocional de otros estudios dentro de materiales finales o builds internas.',
    ],
    qualityStandards: [
      'Cada bioma y cada facción dispone de un Moodboard oficial de 1 hoja aprobado y versionado en el repositorio de arte.',
    ],
    practicalExamples: [
      'Para la luz de Temporal de Levante se referencia fotografía real de bruma marina sobre acantilados calizos combinada con la dispersión volumétrica de niebla de litoral.',
    ],
    commonMistakes: [
      'Mezclar referencias de estética militar hiperoscura con playas caribeñas turquesas saturadas creando disonancia tonal.',
    ],
    technicalConstraints:
      'Las referencias de postprocesado deben traducirse a operaciones ligeras compatibles con URP móvil (`TB-27`, `TB-30`, `AB-43`).',
    gameplayImpact:
      'Unifica expectativas visuales entre diseñadores de niveles y artistas cuando discuten visibilidad y ritmo de escenario.',
    narrativeRelation:
      'Conecta el tono adulto, verosímil y tenso de las misiones principales y archivos de historia (`story_lore`).',
    approvalCriteria: [
      'Aprobación de tablero de referencias al inicio de preproducción de cada región o expansión.',
    ],
    gdbDependencies: ['GDB-01', 'GDB-04', 'GDB-20'],
    tbDependencies: ['TB-27', 'TB-46'],
    affectedBiblesOnChange: ['Narrative Bible', 'Art Bible Apéndices'],
    crossReferences: ['AB-01', 'AB-04', 'AB-07', 'AB-22'],
  },
  {
    id: 'ab_06',
    number: 6,
    code: 'AB-06',
    partId: 'ab_part_1_vision_language',
    title: 'Lenguaje artístico',
    ownerRole: 'Art Director & Technical Art Director',
    artisticIntent:
      'Definir la gramática formal (formas, proporciones, biseles, densidad de detalle y ritmo visual) que garantiza coherencia entre personajes, edificios, vehículos, props e interfaz.',
    visualObjectives: [
      'Aplicar una proporción estilizada sutil ("Heroic-Grounded Scale"): puertas 10–15% más anchas que en arquitectura real para facilitar fluidez de movimiento, cámara en tercera/primera persona y navegación de IA.',
      'Implementar el principio de bordes suavizados (bevels legibles) en props y arquitectura para capturar reflejos especulares naturales sin aliasing.',
    ],
    visualLanguage:
      'Geometría sólida con biseles consistentes (1.5–3 cm en props, 5–8 cm en hormigón arquitectónico), formas primarias robustas y transiciones claras entre materiales duros (metal/roca) y orgánicos (lona/madera/vegetación).',
    mandatoryRules: [
      'Todas las aberturas transitables (puertas, pasillos, portones) deben cumplir las métricas métricas de colisión definidas en `GDB-10` y `TB-16` (NavMesh agente humano estándar).',
      'Prohibido usar aristas de 90 grados perfectamente afiladas en modelos hero o medios; todo borde exterior necesita bisel o normal baked.',
    ],
    qualityStandards: [
      'Densidad uniforme de texels (Texel Density): 512 px/m para props cercanos/armas, 256 px/m para arquitectura estándar, 128 px/m para macro-terreno y rocas lejanas.',
    ],
    practicalExamples: [
      'Un contenedor marítimo estándar mantiene su proporción industrial reconocible pero sus nervaduras y cerraduras se modelan con profundidad ligeramente acentuada para captar la luz oblicua del amanecer en dispositivos móviles.',
    ],
    commonMistakes: [
      'Mezclar assets con 1024 px/m junto a paredes de 64 px/m generando choque visual evidente en el mismo encuadre.',
    ],
    technicalConstraints:
      'La densidad de texel y escala de biseles evita aliasing especular (specular fireflies) en resoluciones sub-HD de teléfonos móviles (`TB-30`).',
    gameplayImpact:
      'Puertas ligeramente ampliadas y coberturas de altura estandarizada (1.1m media, 2.0m completa) garantizan combate predecible (`GDB-05`, `GDB-10`).',
    narrativeRelation:
      'Aporta tactilidad y credibilidad al mundo físico, evitando que el jugador perciba costuras artificiales de videojuego.',
    approvalCriteria: [
      'Verificación automática mediante herramienta checkerboard de Texel Density y métrica de cápsula de jugador en greybox (`TB-39`).',
    ],
    gdbDependencies: ['GDB-05', 'GDB-10', 'GDB-17'],
    tbDependencies: ['TB-16', 'TB-25', 'TB-27', 'TB-39'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-02', 'AB-11', 'AB-12', 'AB-35'],
  },
  {
    id: 'ab_07',
    number: 7,
    code: 'AB-07',
    partId: 'ab_part_2_color_materials',
    title: 'Dirección de color',
    ownerRole: 'Art Director & Lighting Lead',
    artisticIntent:
      'Establecer el sistema jerárquico de color y valor (luminancia) del mundo de PROJECT ESTRECHO aplicando estrictamente la regla 60-30-10 para dirigir la atención del jugador sin ruido visual.',
    visualObjectives: [
      'Separar cromáticamente fondo/terreno (desaturado y estable), arquitectura/coberturas (saturación baja-media) y puntos de interacción/combate (saturación controlada y alto contraste de valor).',
      'Mantener estabilidad de color bajo diferentes condiciones climáticas (despejado, niebla, lluvia, temporal de Levante) y horas del día.',
    ],
    visualLanguage:
      'Gráfica tonal anclada en valores medios (Value 25%–78% en entorno) con reservas extremas de valor exclusivamente para fuentes de luz, espuma marina, faros e indicadores tácticos.',
    diagramAscii:
      '[DISTRIBUCIÓN CROMÁTICA 60 - 30 - 10]\n' +
      '60% Dominante Mineral/Marino -> Piedra caliza, cal desvaída, azul Estrecho, arena seca\n' +
      '30% Estructural Portuario   -> Asfalto salino, hierro oxidado, madera lavada, verde olivo\n' +
      '10% Acento Táctico & Guía   -> Ámbar Faro, Azul Guardia, Rojo Alerta/Cartel, Botín usable',
    mandatoryRules: [
      'Ningún material de arquitectura o suelo puede superar 45% de saturación HSV en su textura albedo base.',
      'Los colores semánticos de facción (`#D97706` Hermandad, `#2563EB` Guardia, `#DC2626` Cartel/Hostil) se reservan para marcas identificables, brazaletes, faros, señalética y UI.',
    ],
    qualityStandards: [
      'Calibración en espacio lineal (Linear Color Space) obligatorio en Unity 6 LTS (`TB-27`).',
      'Comprobación periódica de histograma in-game evitando aplastamiento de negros (< 10 sRGB) o quemado de blancos (> 235 sRGB).',
    ],
    practicalExamples: [
      'En Puerto Bahía, los contenedores marítimos están decolorados por el sol y la sal (saturación 25-35%) para que el chaleco reflectante ámbar de un técnico o una caja de suministros médicos destaque al instante.',
    ],
    commonMistakes: [
      'Pintar toda la vegetación y vehículos en colores saturados al 80–90% convirtiendo el mundo en una mezcla confusa donde el jugador no distingue amenazas ni botín.',
    ],
    technicalConstraints:
      'Las texturas comprimidas ASTC 6x6/8x8 en móviles sufren banding si los degradados suaves exceden ciertos saltos tonales; el dithering sutil o micro-grano controlado mitiga este defecto (`TB-30`).',
    gameplayImpact:
      'Mejora directamente el tiempo de reacción en combate PvP y Co-op al acelerar el escaneo visual de siluetas (`GDB-30`, `GDB-31`, `GDB-35`).',
    narrativeRelation:
      'La progresión de color acompaña el estado del territorio: zonas seguras de la Hermandad poseen tonos cálidos limpios; zonas del Cartel o infecciosas giran hacia fríos aceitosos y ocres apagados.',
    approvalCriteria: [
      'Revisión con LUT neutro y comprobación de histograma por Lighting Artist y Art Director.',
    ],
    gdbDependencies: ['GDB-06', 'GDB-25', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-30'],
    affectedBiblesOnChange: ['UI Art', 'PE-GDB-1.0', 'PE-TB-1.0'],
    crossReferences: ['AB-08', 'AB-09', 'AB-24', 'AB-47'],
  },
  {
    id: 'ab_08',
    number: 8,
    code: 'AB-08',
    partId: 'ab_part_2_color_materials',
    title: 'Psicología del color',
    ownerRole: 'Art Director & UI Art Director',
    artisticIntent:
      'Utilizar el significado emocional y fisiológico del color para modular la tensión, la esperanza, la hostilidad y la orientación espacial del jugador sin necesidad de textos explicativos constantes.',
    visualObjectives: [
      'Asociar el Ámbar Cálido (`#D97706`) con refugio, fuego, comercio justo, Hermandad del Faro y orientación segura.',
      'Asociar el Azul Acero/Cobalto (`#2563EB` / `#16384B`) con autoridad fría, inmensidad del mar, noche y patrullas disciplinadas.',
      'Asociar el Verde Turbio contenido (`#4D7C4F`) con infección orgánica, humedad estancada y zonas de riesgo biológico.',
      'Asociar el Carmín/Terracota oscuro (`#DC2626`) con agresión, territorios del Cartel, advertencia y daño.',
    ],
    visualLanguage:
      'Codificación emocional coherente entre iluminación ambiental, vestimenta de facciones, VFX climáticos e iconografía del HUD.',
    mandatoryRules: [
      'Nunca usar el mismo tono exacto para dos significados opuestos (ej. prohibido usar luces verdes brillantes en puertas seguras porque el verde turbio indica amenaza de esporas).',
      'Toda señal psicológica de color debe ir acompañada de forma o icono distintivo para accesibilidad de daltonismo (`AB-47`).',
    ],
    qualityStandards: [
      'Verificación de separación de matrices bajo simuladores de protanopía, deuteranopía y tritanopía.',
    ],
    practicalExamples: [
      'Al entrar de noche en la playa bajo niebla azulada fría y divisar a 200 metros el resplandor cálido ámbar de una fogata o baliza de jugador, el jugador siente alivio inmediato antes de leer ningún marcador de mapa.',
    ],
    commonMistakes: [
      'Usar luces rojas decorativas en zonas amigables generando falsa sensación de combate o alarma.',
    ],
    technicalConstraints:
      'Las luces de color semántico en móviles usan preferentemente emisivos horneados/shader ligero antes que luces puntuales en tiempo real costosas (`TB-30`).',
    gameplayImpact:
      'Comunica peligro ambiental (esporas/infección `GDB-11`), territorios de facción (`GDB-25`) y puntos de descanso de forma intuitiva.',
    narrativeRelation:
      'Refuerza el arco emocional del jugador: del desamparo costero inicial a la calidez comunitaria de los enclaves reconstruidos.',
    approvalCriteria: [
      'Validación de intención emocional en playtest ciego preguntando a testers qué zona perciben como segura u hostil.',
    ],
    gdbDependencies: ['GDB-06', 'GDB-11', 'GDB-25', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-30'],
    affectedBiblesOnChange: ['Narrative Bible', 'UI/UX Design', 'PE-GDB-1.0'],
    crossReferences: ['AB-07', 'AB-09', 'AB-28', 'AB-37', 'AB-47'],
  },
  {
    id: 'ab_09',
    number: 9,
    code: 'AB-09',
    partId: 'ab_part_2_color_materials',
    title: 'Paletas cromáticas',
    ownerRole: 'Art Director & Environment Art Director',
    artisticIntent:
      'Documentar las paletas maestras calibradas por región, facción, clima e interfaz para impedir derivas cromáticas entre equipos internos y colaboradores externos.',
    visualObjectives: [
      'Proveer swatches cerrados para las regiones base (Nueva Ceuta, Puerto Bahía, Desguace Este, Cabo Negro) y directrices para expansiones (Gibraltar, Aeropuerto, Islas, Sierra).',
      'Garantizar armonía cromática global mediante temperaturas base compartidas.',
    ],
    visualLanguage:
      'Paletas de triada acotada por bioma: 2 tonos dominantes neutros-minerales + 1 acento regional moderado + 1 acento táctico compartido.',
    mandatoryRules: [
      'Todos los artistas de entorno deben muestrear colores base únicamente desde el Atlas de Paleta Oficial en Substance/Unity.',
      'Prohibido introducir nuevos colores acento en cosméticos de tienda que entren en conflicto con alertas tácticas de combate.',
    ],
    qualityStandards: [
      'Conformidad 100% con los rangos Albedo PBR definidos en la Matriz Oficial de Color (`ART_COLOR_MATRICES`).',
    ],
    practicalExamples: [
      'Paleta Nueva Ceuta: Cal Salina `#E4DFD5` (dominante) + Terracota tejado `#A05A3C` (estructural) + Carpintería Azul Lavado `#4E748A` + Baliza Ámbar `#D97706`.',
      'Paleta Puerto Bahía: Hormigón Salitre `#7A8086` + Asfalto `#2B313A` + Óxido Ferroso `#8D492C` + Grúa Ocre Desgastado `#B48232`.',
    ],
    commonMistakes: [
      'Usar valores sRGB copiados de fotografías reales sin corregir la exposición lumínica, haciendo que los blancos quemen el bloom en el motor.',
    ],
    technicalConstraints:
      'Paletas diseñadas para comprimir limpiamente en texturas BC7 (PC) y ASTC (iOS/Android) sin artefactos cromáticos severos (`TB-28`–`TB-30`).',
    gameplayImpact:
      'El jugador reconoce en qué región del mapa se encuentra por la paleta dominante sin abrir el mapa (`GDB-08`, `GDB-09`).',
    narrativeRelation:
      'Expresa la historia económica y social de cada zona (civil residencial vs logística industrial vs enclave militar).',
    approvalCriteria: [
      'Auditoría trimestral de escenas en motor mediante herramienta Color Checker.',
    ],
    gdbDependencies: ['GDB-08', 'GDB-25', 'GDB-38', 'GDB-40'],
    tbDependencies: ['TB-15', 'TB-27', 'TB-40'],
    affectedBiblesOnChange: ['Business Bible', 'Live Ops v1.2.5', 'PE-TB-1.0'],
    crossReferences: ['AB-07', 'AB-08', 'AB-13', 'AB-14', 'AB-15'],
  },
  {
    id: 'ab_10',
    number: 10,
    code: 'AB-10',
    partId: 'ab_part_2_color_materials',
    title: 'Materiales principales',
    ownerRole: 'Technical Art Director & Material Lead',
    artisticIntent:
      'Definir la biblioteca PBR de materiales fundamentales del Estrecho (cal, caliza, hormigón marino, acero pintado/oxidado, madera salinizada, asfalto, vidrio sucio, lona y tejido táctico) con respuesta física consistente ante sol, lluvia y noche.',
    visualObjectives: [
      'Construir una librería de materiales maestros modulares en Substance Designer y Unity URP Shader Graph reutilizable en el 85% del mundo.',
      'Asegurar contraste material nítido entre dieléctricos mates (cal, tela, piedra) y metálicos/semihúmedos (cascos de barco, barandillas, asfalto bajo lluvia).',
    ],
    visualLanguage:
      'Fidelidad física calibrada: valores Metallic binarios (0 para dieléctricos, 1 para metales limpios) y Roughness rico en historia (huella de humedad, sal seca en parte inferior, pulido por roce en cantos).',
    mandatoryRules: [
      'Todo material arquitectónico debe soportar el parámetro global `_Wetness` y `_WindDust` controlado por `WeatherManager` (`TB-27`, `AB-22`).',
      'Prohibido usar shaders pesados con teselación hardware o múltiples capas de refracción costosa en materiales estándar que deban correr en móviles (`TB-30`).',
    ],
    qualityStandards: [
      'Empaquetado estricto de mapas ORM/MAS (AO / Roughness / Metallic / Height o Detail) en un único texture sample para minimizar ancho de banda GPU en móviles.',
      'Albedo dentro de rango físico seguro: dieléctricos entre sRGB 35 y 225; metales reflectantes calibrados según tabla real.',
    ],
    practicalExamples: [
      'El material maestro `M_Wall_Stucco_Coast` mezcla cal blanca arriba con un gradiente de humedad salina y musgo/salitre en el primer metro desde el suelo mediante vertex color RGBA.',
    ],
    commonMistakes: [
      'Hacer el hormigón o la ropa con Metallic > 0.2 generando aspecto plástico grasiento bajo el sol del Estrecho.',
    ],
    technicalConstraints:
      'Límite de 3–4 texture samplers en shader estándar móvil para respetar presupuestos de relleno de píxeles (`Fillrate`) definidos en `TB-29` y `TB-30`.',
    gameplayImpact:
      'La lectura física permite anticipar acústica e impacto de materiales: chapa metálica frente a muro de hormigón o madera penetrable (`GDB-05`, `TB-25`).',
    narrativeRelation:
      'El deterioro material comunica cuánto tiempo lleva abandonada una zona o si ha sido mantenida recientemente por una facción.',
    approvalCriteria: [
      'Prueba en escena estándar de Look-Dev ("Material Calibration Ball + Wall Kit") en 3 horas del día y lluvia.',
    ],
    gdbDependencies: ['GDB-05', 'GDB-20'],
    tbDependencies: ['TB-25', 'TB-27', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-11', 'AB-12', 'AB-22', 'AB-44', 'AB-46'],
  },
  {
    id: 'ab_11',
    number: 11,
    code: 'AB-11',
    partId: 'ab_part_2_color_materials',
    title: 'Tratamiento de superficies',
    ownerRole: 'Material Lead & Environment Art Director',
    artisticIntent:
      'Establecer las reglas de envejecimiento, erosión marina, suciedad direccional y variación superficial que evitan que el mundo abierto luzca repetitivo o sintético.',
    visualObjectives: [
      'Implementar la narrativa de superficie en capas: Base de fabricación -> Exposición solar/UV -> Corrosión salina/viento de Levante -> Uso humano o abandono biológico.',
      'Eliminar el tiling evidente en grandes muros, carreteras y acantilados mediante Trim Sheets, Decals proyectados y Vertex Blending.',
    ],
    visualLanguage:
      'Desgaste motivado y direccional: el óxido nace en tornillos, juntas y bordes inferiores; la pintura se descascarilla en caras expuestas al mar (Este/Sur); las huellas de manos y barro aparecen a altura humana (0.8–1.5m).',
    mandatoryRules: [
      'Cero desgaste aleatorio uniforme tipo "nube de ruido": toda mancha o rozadura debe responder a gravedad, agua de lluvia, viento o contacto.',
      'En móviles y tablets, el micro-detalle de superficie se hornea inteligentemente en el normal/roughness del Trim Sheet evitando Detail Maps costosos en objetos lejanos.',
    ],
    qualityStandards: [
      'Cualquier muro continuo de más de 8 metros debe romper repetición con mínimo 2 variaciones de vertex blend o decals integrados.',
    ],
    practicalExamples: [
      'Una farola portuaria muestra pintura azul lavada en su cara expuesta al mar, una junta oxidada en la base atornillada y pegatinas descoloridas o marca de facción a 1.6m del suelo.',
    ],
    commonMistakes: [
      'Colocar grietas y manchas de sangre o suciedad flotando en el centro de paneles limpios sin relación estructural.',
    ],
    technicalConstraints:
      'Uso controlado de Decals URP con fade por distancia agresivo en dispositivos móviles para no disparar el overdraw (`TB-30`).',
    gameplayImpact:
      'Los rastros de roce en cornisas, escaleras y barro en pistas sirven como pistas sutiles de traversal y rutas transitadas por jugadores o IA (`GDB-09`, `GDB-10`).',
    narrativeRelation:
      'Las superficies narran eventos pasados sin texto: marcas de impacto en aduanas, hollín de incendios antiguos, reparaciones recientes con chapa remachada.',
    approvalCriteria: [
      'Inspección en plano cercano (1m) y medio (15m) sin patrón visible de repetición ni ruido parpadeante.',
    ],
    gdbDependencies: ['GDB-09', 'GDB-10', 'GDB-17'],
    tbDependencies: ['TB-27', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Narrative Bible'],
    crossReferences: ['AB-06', 'AB-10', 'AB-12', 'AB-35'],
  },
];
