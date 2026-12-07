import {
  ArtBibleChapter,
  ArtDecisionRecord,
  ArtGlossaryTerm,
  ArtNamingConventionRow,
} from './types';

export const AB_CHAPTERS_PART_4: readonly ArtBibleChapter[] = [
  {
    id: 'ab_40',
    number: 40,
    code: 'AB-40',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'Animaciones desde la perspectiva artística',
    ownerRole: 'Animation Director & Character Art Director',
    artisticIntent:
      'Dotar a cada movimiento humano, criatura y máquina de peso físico real, intención emocional y lectura táctica instantánea, logrando que el jugador perciba agotamiento, peligro, retroceso de arma y peso de inventario solo observando las poses.',
    visualObjectives: [
      'Contrastar claramente la locomoción táctica equilibrada del jugador/Guardia, la postura alerta encorvada del Cartel y los espasmos asimétricos de Infectados (`Caminante` lento, `Corredor` agresivo, `Coloso` sísmico).',
      'Crear `Gestos y animaciones` e `Inspecciones de Armas Conmemorativas` (`Live Ops v1.2.5`) llenas de carácter sin caer en bailes ridículos que rompan el tono del Estrecho.',
    ],
    visualLanguage:
      'Principios clásicos aplicados al realismo táctico: anticipación breve y legible (sin retrasar respuesta de input), peso de centro de gravedad en giros (banking/leaning), seguimiento secundario en mochilas/correas y poses clave nítidas.',
    mandatoryRules: [
      'Los `Gestos y animaciones` de Tienda (`Live Ops v1.2.5`) deben poder cancelarse instantáneamente al disparar o moverse y jamás alterar la altura de cabeza para esquivar disparos (cero Pay-to-Win).',
      'Toda arma en 1ª y 3ª persona debe reflejar visualmente su cadencia y retroceso con coherencia exacta frente a `CombatManager` (`TB-26`, `GDB-05`).',
    ],
    qualityStandards: [
      'Inverse Kinematics (IK) obligatorio en pies sobre pendientes y rocas + IK de manos en volantes de vehículos, timones de lanchas y guardamanos de armas (`TB-26`).',
    ],
    practicalExamples: [
      'Durante la animación de inspección de una Arma Conmemorativa, el personaje inclina el receptor hacia la luz del Estrecho, comprueba suavemente la recámara con el pulgar y pasa la mano por la culata grabada antes de recuperar la guardia.',
    ],
    commonMistakes: [
      'Deslizamiento de pies ("ice skating") al girar 180 grados o animaciones de recarga flotantes donde la mano no toca el cargador.',
    ],
    technicalConstraints:
      'Compresión de curvas de animación y reducción de huesos secundarios (dinámica de ropa/mochila desactivada > 20m en Móvil `TB-26`, `TB-30`).',
    gameplayImpact:
      'Telegrafía ataques de Colosos y Lobos (`GDB-22`, `GDB-24`) y permite anticipar cuándo un enemigo está recargando o curándose (`GDB-31`).',
    narrativeRelation:
      'Las poses inactivas (idle) de NPCs civiles (mirar el horizonte, secar redes, revisar listas) construyen vida cotidiana sin diálogos.',
    approvalCriteria: [
      'Revisión en cámara lenta (0.25x) y tiempo real (1.0x) en tres terrenos inclinados comprobando contacto plantar e IK.',
    ],
    gdbDependencies: ['GDB-05', 'GDB-10', 'GDB-22', 'GDB-24', 'GDB-38'],
    tbDependencies: ['TB-25', 'TB-26', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0', 'Live Ops v1.2.5'],
    crossReferences: ['AB-26', 'AB-28', 'AB-30', 'AB-41'],
  },
  {
    id: 'ab_41',
    number: 41,
    code: 'AB-41',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'VFX',
    ownerRole: 'VFX Art Director & Technical Art Director',
    artisticIntent:
      'Diseñar los efectos visuales en tiempo real (fogonazos balísticos, impactos por material, humo de señales, chispas eléctricas de torretas, aerosol marino y esporas) priorizando claridad física inmediata, impacto táctil y cero obstrucción visual injusta.',
    visualObjectives: [
      'Diferenciar visualmente al instante sobre qué material impacta un disparo (polvo calizo blanco en muro, chispas naranjas en chapa, salpicadura vertical en agua, astillas en madera).',
      'Dar personalidad visual especial sutil a los disparos/efectos de `Armas Conmemorativas` (`Live Ops v1.2.5`) sin deslumbrar ni ocultar al enemigo.',
    ],
    visualLanguage:
      'VFX naturalistas de respuesta rápida: fogonazos en estrella asimétrica realistas de 2–3 frames, trazadores sutiles de aire comprimido y humo fino que se disipa según el vector de viento global.',
    mandatoryRules: [
      'Ningún efecto VFX cosmético de tienda puede cegar menos al usuario ni oscurecer más al rival respecto al efecto estándar (`ADR-003`).',
      'Toda señal VFX vinculada a peligro biológico (`esporas`) o fuego (`fogata` / `barril`) mantiene visibilidad consistente bajo niebla y noche (`AB-08`, `AB-22`).',
    ],
    qualityStandards: [
      'Transparencia controlada con Alpha Eroding/Soft Particles en PC/Tablet para evitar líneas duras cortando suelos o muros.',
    ],
    practicalExamples: [
      'Al activar la `Torreta Centinela` construida por el jugador, un pulso breve de luz ámbar recorre el visor óptico, seguido de ráfagas cortas con chispas secas y una ligera columna de vapor térmico tras fuego sostenido.',
    ],
    commonMistakes: [
      'Generar nubes gigantes de humo opaco blanco en cada bala que impiden ver a quien disparas tras tres tiros en móviles.',
    ],
    technicalConstraints:
      'Uso obligatorio de Object Pooling para todos los prefabs de impacto y fogonazo (`ADR-006`, `TB-13`); prohibido `Instantiate`/`Destroy` en combate.',
    gameplayImpact:
      'Confirma visualmente alcance, acierto y tipo de cobertura (`GDB-05`) y refuerza respuesta háptica/sonora (`GDB-33`).',
    narrativeRelation:
      'Bengalas de rescate, humo en horizontes portuarios y estelas navales comunican actividad humana a kilómetros.',
    approvalCriteria: [
      'Prueba de estrés con 4 jugadores disparando simultáneamente en interior comprobando Overdraw GPU y lectura de silueta enemiga.',
    ],
    gdbDependencies: ['GDB-05', 'GDB-17', 'GDB-19', 'GDB-38'],
    tbDependencies: ['TB-13', 'TB-27', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Live Ops v1.2.5', 'QA Bible'],
    crossReferences: ['AB-19', 'AB-22', 'AB-30', 'AB-32', 'AB-42'],
  },
  {
    id: 'ab_42',
    number: 42,
    code: 'AB-42',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'Partículas',
    ownerRole: 'VFX Lead & Technical Artist',
    artisticIntent:
      'Controlar estrictamente la economía de sistemas de partículas (polvo en suspensión, lluvia, salpicaduras, cenizas de fogata, bandadas lejanas, esporas y casquillos) para maximizar atmósfera sin saturar el presupuesto de relleno gráfico (Fillrate) en móviles y tablets.',
    visualObjectives: [
      'Establecer presupuestos explícitos de emisores y partículas activas por Tier (`PC`, `Tablet`, `Móvil`).',
      'Emplear Flipbooks (Texture Sheets) compactos y GPU Particles donde sea soportado para reducir trabajo de CPU.',
    ],
    visualLanguage:
      'Partículas sutiles y orgánicas: polvo dorado bailando en haces de luz interior, pavesas ascendentes sobre hogueras nocturnas y rociones finos de agua en proa de lanchas.',
    diagramAscii:
      '[PRESUPUESTO MÁXIMO DE PARTÍCULAS EN PANTALLA POR PLATAFORMA]\n' +
      'PC High/Ultra : <= 2.500 partículas activas | Soft Particles ON  | Lit Smoke\n' +
      'Tablet 60 FPS : <=   900 partículas activas | Soft Particles Sel | Unlit/Half-Lit\n' +
      'Móvil Base    : <=   350 partículas activas | Soft Particles OFF | Atlas 1-Pass',
    mandatoryRules: [
      'Toda partícula de lluvia o tormenta se emite en una caja local pequeña (12x12m) anclada delante de la cámara del jugador, jamás cubriendo 3200x3200m del mapa (`TB-30`).',
      'Prohibido apilar más de 4 capas transparentes de partículas superpuestas en pantalla para evitar colapso de ancho de banda de memoria móvil.',
    ],
    qualityStandards: [
      'Todos los flipbooks de humo/agua/fuego empacados en Atlas de 1024px/2048px compartidos entre emisores.',
    ],
    practicalExamples: [
      'Al derrapar con el Todoterreno 4x4 por una pista de tierra seca, un emisor ligado a la velocidad de rueda proyecta polvo cálido rasante en 12–18 partículas grandes bien recortadas en móvil frente a 60 partículas finas en PC.',
    ],
    commonMistakes: [
      'Dejar sistemas de partículas con `Looping: true` emitiendo a 800 metros fuera de cámara por no configurar Culling Mode.',
    ],
    technicalConstraints:
      '`ParticleSystem.CullingMode = PauseAndCatchup` o `Pause` obligatorio para partículas ambientales fuera del frustum (`TB-29`, `TB-30`).',
    gameplayImpact:
      'Comunica dirección del viento, actividad de campamentos a distancia y zonas contaminadas de esporas sin HUD invasivo (`GDB-11`, `GDB-20`).',
    narrativeRelation:
      'Las partículas dan aire respirable al mundo: salitre, polen seco mediterráneo y ceniza viva.',
    approvalCriteria: [
      'Auditoría en Shader Overdraw View manteniendo áreas rojas/blancas bajo 15% de pantalla durante temporal.',
    ],
    gdbDependencies: ['GDB-11', 'GDB-18', 'GDB-20'],
    tbDependencies: ['TB-13', 'TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-22', 'AB-41', 'AB-45', 'AB-46'],
  },
  {
    id: 'ab_43',
    number: 43,
    code: 'AB-43',
    partId: 'ab_part_7_ui_animation_vfx',
    title: 'Postprocesado',
    ownerRole: 'Lighting Lead & Technical Art Director',
    artisticIntent:
      'Aplicar una capa cinematográfica sutil y calibrada (ACES Tonemapping, Color Grading coherente por clima/hora, Bloom contenido y Auto-Exposure controlada) que cohesione la imagen sin artificialidad ni sobrecoste móvil.',
    visualObjectives: [
      'Usar ACES Filmic Tonemapping unificado para evitar quemados digitales duros en blancos encalados y reflejos del mar.',
      'Mantener una estética nítida y cristalina: prohibido emborronar el juego con aberración cromática agresiva, viñeteados extremos permanentes ni Depth of Field invasivo durante el combate.',
    ],
    visualLanguage:
      'Gradación cinematográfica limpia con contraste natural en medios tonos, altas luces doradas cálidas y sombras frías contenidas; estados de salud crítica o infección usan desaturación y pulso periférico leve accesible (`AB-47`).',
    mandatoryRules: [
      'Prohibido usar Motion Blur en disparos rápidos competitivos por defecto (debe ser opcional y desactivado en Móvil/Tablet).',
      'En Móvil (`TB-30`), el stack de postprocesado en tiempo real se limita a LUT/Tonemapping rápido en 1 pase (`Fast ACES` + `Bloom` de umbral alto opcional), combinándose con la pasada final.',
    ],
    qualityStandards: [
      'Calibración de Bloom con `Threshold >= 1.15` para que solo brillen fuentes de luz reales, sol en agua y faros, jamás las paredes blancas encaladas.',
    ],
    practicalExamples: [
      'Al pasar de un callejón en sombra en Nueva Ceuta hacia el muelle soleado al mediodía, la Auto-Exposición compensa suavemente en 0.6 segundos sin dejar al jugador ciego durante 3 segundos en un tiroteo.',
    ],
    commonMistakes: [
      'Poner Bloom con umbral 0.7 haciendo brillar todas las camisas blancas, carteles y espuma de playa como si fueran radioactivos.',
    ],
    technicalConstraints:
      'Prohibido Depth of Field Bokeh multi-pass o Screen Space Ambient Occlusion completo en teléfonos de gama media; usar SSAO ligero en PC/Tablet High y AO horneado en vértice/textura en Móvil (`TB-28`–`TB-30`).',
    gameplayImpact:
      'Preserva nitidez de blancos lejanos y evita ceguera artificial al entrar o salir de refugios en PvP (`GDB-06`, `GDB-31`, `GDB-35`).',
    narrativeRelation:
      'Acompaña discretamente estados fisiológicos extremos (`PlayerManager`: deshidratación, infección alta, heridas) y transiciones de eventos mundiales.',
    approvalCriteria: [
      'Comparativa A/B con y sin stack de postprocesado asegurando mejora tonal sin pérdida de legibilidad a distancia.',
    ],
    gdbDependencies: ['GDB-06', 'GDB-11', 'GDB-21', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-07', 'AB-23', 'AB-24', 'AB-44', 'AB-47'],
  },
  {
    id: 'ab_44',
    number: 44,
    code: 'AB-44',
    partId: 'ab_part_8_rendering_optimization',
    title: 'Renderizado artístico',
    ownerRole: 'Technical Art Director & Rendering Engineer',
    artisticIntent:
      'Unificar el estilo visual sobre Unity 6 LTS URP Forward+ asegurando que shaders, iluminación, reflejos, escalado dinámico y antialiasing trabajen juntos para ofrecer una imagen nítida, libre de aliasing molesto y visualmente homogénea entre dispositivos.',
    visualObjectives: [
      'Garantizar soporte nativo de `SRP Batcher` en el 100% de shaders personalizados creados en Shader Graph o HLSL.',
      'Mantener fidelidad material entre PC (DLSS/FSR/TAA + Sombras Cascada 4 niveles), Tablet (MSAA 2x/TAA + 2 Cascadas) y Móvil (Dynamic Resolution + FXAA/SMAA ligero + 1–2 Cascadas).',
    ],
    visualLanguage:
      'Imagen estable y nítida sin "hormigueo" en verjas, cables ni espuma marina; sombras suaves definidas en primer plano con decaimiento limpio hacia distancia.',
    mandatoryRules: [
      'Cualquier shader personalizado que rompa compatibilidad con `SRP Batcher` será rechazado automáticamente en la puerta de Technical Art (`TB-27`, `ADR-001`).',
      'Prohibido depender de características gráficas exclusivas de DirectX 12 / Vulkan Desktop (ej. Compute Shaders complejos sin fallback) para elementos visuales esenciales de gameplay.',
    ],
    qualityStandards: [
      'Cero errores de compilación de variantes de shader en OpenGL ES 3.2 / Vulkan Mobile / Metal / DX11-DX12.',
    ],
    practicalExamples: [
      'Las vallas metálicas de zonas industriales usan alfa con Mipmap Alpha Coverage o distancia de fade gradual para evitar parpadeo pixelado al caminar frente a ellas en iPad y Android.',
    ],
    commonMistakes: [
      'Crear 30 variantes innecesarias de Shader Graph independientes por pequeño cambio de textura en vez de usar un único Shader Maestro con Material Instances.',
    ],
    technicalConstraints:
      'Límite estricto de Shader Variants recopiladas y precalentadas (`ShaderVariantCollection`) en Build Pipeline (`TB-40`) para eliminar stutters de compilación de shaders en partida.',
    gameplayImpact:
      'Frametime estable sin micro-congelaciones al apuntar rápido o entrar en zonas nuevas (`GDB-06`, `TB-28`–`TB-30`).',
    narrativeRelation:
      'Mantiene intacta la atmósfera cinematográfica independientemente de en qué dispositivo juegue cada miembro de la escuadra.',
    approvalCriteria: [
      'Verificación en RenderDoc / Unity Frame Debugger: número de pases, compatibilidad SRP Batcher y ausencia de fallbacks rotos.',
    ],
    gdbDependencies: ['GDB-03', 'GDB-06'],
    tbDependencies: ['TB-27', 'TB-28', 'TB-29', 'TB-30', 'TB-40'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'Build Pipeline'],
    crossReferences: ['AB-10', 'AB-19', 'AB-43', 'AB-45', 'AB-46'],
  },
  {
    id: 'ab_45',
    number: 45,
    code: 'AB-45',
    partId: 'ab_part_8_rendering_optimization',
    title: 'LOD artístico',
    ownerRole: 'Technical Art Director & Environment Lead',
    artisticIntent:
      'Diseñar cadenas de Nivel de Detalle (LOD0 -> LOD1 -> LOD2 -> LOD3/Impostor/HLOD) que preserven la silueta exterior y la lectura cromática sin saltos visibles ("popping") mientras reducen drásticamente vértices y materiales a media y larga distancia.',
    visualObjectives: [
      'Preservar el contorno reconocible de edificios, árboles, vehículos y personajes a través de cada transición de LOD.',
      'Integrar los HLODs de cuadrante (`TB-12`) con los horizontes del Estrecho para ver Puerto Bahía desde Cabo Negro sin coste prohibitivo.',
    ],
    visualLanguage:
      'Degradación inteligente: primero desaparecen tornillos, manillas y micro-biseles (LOD1); luego se simplifican cornisas y se fusionan sub-materiales (LOD2); finalmente permanece una silueta limpia en un único material (LOD3/HLOD).',
    diagramAscii:
      '[CADENA ESTÁNDAR DE LOD ARTISTICO EN PROJECT ESTRECHO]\n' +
      'LOD0 (100% tris, 2-3 mats) : 0m – 18m  (PC/Tablet Hero) | En Móvil se salta en props menores\n' +
      'LOD1 ( 50% tris, 1-2 mats) : 18m – 45m | Punto de entrada estándar en Móvil\n' +
      'LOD2 ( 20% tris, 1 mat   ) : 45m – 110m| Sombras simplificadas / Sin normal map detalle\n' +
      'LOD3 / HLOD (Proxy bloque) : 110m – 1km| Fusión de manzana/edificio en 1 draw call',
    mandatoryRules: [
      'Ningún asset hero, vehículo, edificio o árbol entra en repositorio sin su cadena completa de LODs + Lightmap/HLOD UV2 válidos.',
      'Prohibido usar decimación automática ciega que destruya la curvatura de ruedas, cúpulas de faros o bordes de ventanas.',
    ],
    qualityStandards: [
      'Transición suave mediante `LOD Crossfade` (Dithered) en PC/Tablet o ajuste calibrado de distancia en Móvil oculto tras perspectiva atmosférica (`AB-25`).',
    ],
    practicalExamples: [
      'Una grúa portuaria de 45.000 tris en LOD0 baja a 14.000 tris en LOD1, convierte celosías finas en planos alpha-cutout en LOD2 (3.000 tris) y forma parte de un proxy HLOD de 450 tris visto a 900m desde Nueva Ceuta.',
    ],
    commonMistakes: [
      'Desplazar el centro de pivote o cambiar bruscamente el color promedio del material entre LOD1 y LOD2 provocando un parpadeo evidente al caminar.',
    ],
    technicalConstraints:
      'En dispositivos móviles (`TB-30`), el parámetro global `LOD Bias` arranca en `0.6–0.75` descartando LOD0 en props distantes y cargando directamente LOD1 para ahorrar RAM y ancho de banda.',
    gameplayImpact:
      'Permite detectar vehículos y siluetas de jugadores a distancias largas de francotirador sin que desaparezcan detrás de árboles que aún cargaron (`GDB-09`, `GDB-31`).',
    narrativeRelation:
      'Mantiene visible la escala monumental de puertos, faros y del Peñón desde cualquier punto de la costa.',
    approvalCriteria: [
      'Vuelo lineal de cámara de 0m a 300m inspeccionando cada escalón LOD y medidor de popping visual.',
    ],
    gdbDependencies: ['GDB-07', 'GDB-09', 'GDB-31'],
    tbDependencies: ['TB-12', 'TB-13', 'TB-28', 'TB-29', 'TB-30'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    crossReferences: ['AB-20', 'AB-25', 'AB-31', 'AB-44', 'AB-46'],
  },
  {
    id: 'ab_46',
    number: 46,
    code: 'AB-46',
    partId: 'ab_part_8_rendering_optimization',
    title: 'Optimización gráfica',
    ownerRole: 'Technical Art Director',
    artisticIntent:
      'Garantizar que la belleza artística de PROJECT ESTRECHO funcione dentro de los presupuestos reales de GPU, RAM, VRAM y disipación térmica de PC, Tablets y Teléfonos móviles definidos en `TB-28`, `TB-29` y `TB-30`.',
    visualObjectives: [
      'Mantener una única fuente artística maestra ("Author High, Scale Clean") con exportaciones automatizadas de texturas y mallas para cada Tier sin degradar la intención visual.',
      'Eliminar cuellos de botella clásicos en móviles: overdraw transparente, ancho de banda de texturas sin comprimir, exceso de materiales por objeto y shadow casters innecesarios.',
    ],
    visualLanguage:
      'Economía visual inteligente: concentrar resolución de textura y detalle geométrico en la línea de vista del jugador (altura 0.5–3.0m, zonas de combate e interacción) y simplificar tejados altos inaccesibles y fondos lejanos.',
    diagramAscii:
      '[PRESUPUESTO ARTÍSTICO OBJETIVO POR FRAME]\n' +
      'PC High (1440p 60+ FPS)   : <= 1.8M tris | <= 1.400 Draw Calls | Tex Max 2048px (BC7)\n' +
      'Tablet (60 FPS estables)  : <= 750k tris | <=   550 Draw Calls | Tex Max 1024px (ASTC 6x6)\n' +
      'Móvil (30–60 FPS estables): <= 350k tris | <=   250 Draw Calls | Tex Max 512/1024 (ASTC 8x8)',
    mandatoryRules: [
      'Todos los small props decorativos deben marcar `Cast Shadows = Off` (proyectan sombra solo edificio, árbol grande, vehículo y personaje `TB-30`).',
      'Prohibido usar texturas de 4096×4096 en runtime salvo Atlas maestros de terreno/cielo en PC Ultra.',
      'Todo nuevo asset o paquete cosmético debe pasar el validador automático de presupuesto antes de entrar en `main` (`TB-39`, `TB-43`).',
    ],
    qualityStandards: [
      'Uso obligatorio de Texture Streaming (`Mipmap Streaming`) en Unity 6 LTS para evitar picos de VRAM en cambios rápidos de cámara o viajes en vehículo.',
    ],
    practicalExamples: [
      'En Puerto Bahía, 80 cajas de pescado, barriles y palets dispersos por un muelle se combinan en mallas estáticas por sector usando 1 solo Atlas ORM, bajando de 240 draw calls a 6 sin cambio visual perceptible.',
    ],
    commonMistakes: [
      'Poner un candado metálico de 5 centímetros con textura 2048×2048 y 4.000 polígonos sobre una puerta en la playa.',
    ],
    technicalConstraints:
      'Alineado 100% con `TB-13` (Memoria), `TB-28` (PC), `TB-29` (Tablet) y `TB-30` (Móvil / Thermal Throttling).',
    gameplayImpact:
      'Asegura respuesta precisa de puntería y conducción en sesiones de 45+ minutos en móvil sin caída térmica brusca de FPS (`GDB-03`, `GDB-06`).',
    narrativeRelation:
      'Protege la inmersión evitando parpadeos, texturas borrosas tardías o tirones en cinemáticas y diálogos.',
    approvalCriteria: [
      'Validación automática nocturna en granja de dispositivos reales (`TB-43`) dentro de presupuestos por Tier.',
    ],
    gdbDependencies: ['GDB-03', 'GDB-06', 'GDB-07'],
    tbDependencies: ['TB-13', 'TB-28', 'TB-29', 'TB-30', 'TB-43'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible', 'Production Bible'],
    crossReferences: ['AB-10', 'AB-35', 'AB-42', 'AB-44', 'AB-45'],
  },
  {
    id: 'ab_47',
    number: 47,
    code: 'AB-47',
    partId: 'ab_part_8_rendering_optimization',
    title: 'Accesibilidad visual',
    ownerRole: 'UI Art Director & Art Director',
    artisticIntent:
      'Cumplir rigurosamente el principio de Accesibilidad (`GDB-35`) desde el plano artístico: hacer que personas con daltonismo, baja visión, sensibilidad a destellos o pantallas bajo luz solar directa puedan disfrutar PROJECT ESTRECHO con igualdad de oportunidades.',
    visualObjectives: [
      'Garantizar que ninguna mecánica dependa únicamente de diferenciar rojo vs verde o azul vs amarillo.',
      'Ofrecer modos visuales dedicados en Ajustes (`SettingsManager`) para daltonismo (Protanopía, Deuteranopía, Tritanopía), Alto Contraste de UI/Retícula, Escalado Tipográfico (85%–135%) y Reducción de Destellos/Movimiento de Cámara.',
    ],
    visualLanguage:
      'Redundancia semántica universal: Color + Forma Geométrica Única + Etiqueta/Patrón (ej. estado crítico = rojo + triángulo/pulso + texto; construcciones válidas vs inválidas = ámbar/cian limpio vs rojo con trama rayada diagonal).',
    mandatoryRules: [
      'Prohibido usar flashes estroboscópicos intensos (> 3 Hz a pantalla completa) en relámpagos de tormenta, fogonazos o daños críticos para prevenir riesgos fotosensibles (`GDB-35`).',
      'Toda retícula de puntería, marcador de facción y alerta de daño debe permitir personalización de color y grosor desde el menú de Accesibilidad.',
    ],
    qualityStandards: [
      'Contraste mínimo de texto en UI y subtítulos >= 4.5:1 (recomendado 7:1 en subtítulos con caja opaca opcional configurada por el jugador).',
    ],
    practicalExamples: [
      'Al colocar una Barricada en modo construcción con daltonismo activo, el jugador no depende de distinguir verde vs rojo: la vista previa válida muestra contorno continuo suave y patrón limpio, mientras la inválida muestra contorno discontinuo con trama de cruces.',
    ],
    commonMistakes: [
      'Aplicar un filtro de daltonismo barato sobre toda la imagen 3D deformando el arte del mundo en vez de adaptar únicamente los canales de información de UI, marcadores, VFX de equipo y señales tácticas.',
    ],
    technicalConstraints:
      'Paletas accesibles gestionadas mediante Theme Tokens en UI Toolkit y parámetros globales de material para marcadores/construcción (`TB-27`, `SettingsManager`).',
    gameplayImpact:
      'Amplía la base real de jugadores competitivos y cooperativos permitiendo lectura clara en cualquier entorno (`GDB-04`, `GDB-35`).',
    narrativeRelation:
      'Subtítulos claros con identificación nominal de hablante permiten seguir la narrativa y radio sin audio alto.',
    approvalCriteria: [
      'Pruebas sistemáticas con simuladores de ceguera cromática + checklist de accesibilidad AAA (Xbox Accessibility Guidelines / WCAG AA).',
    ],
    gdbDependencies: ['GDB-04', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-27', 'TB-43'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'QA Bible', 'UI/UX'],
    crossReferences: ['AB-08', 'AB-33', 'AB-37', 'AB-38', 'AB-39'],
  },
  {
    id: 'ab_48',
    number: 48,
    code: 'AB-48',
    partId: 'ab_part_9_governance_evolution',
    title: 'Riesgos artísticos',
    ownerRole: 'Art Director & Technical Art Director',
    artisticIntent:
      'Anticipar las amenazas creativas, de producción y técnicas que podrían fragmentar la identidad visual de PROJECT ESTRECHO durante desarrollo y años de servicio en vivo, asignando protocolos preventivos concretos.',
    visualObjectives: [
      'Identificar los 6 mayores riesgos artísticos: 1) Deriva estilística por subcontratación externa (outsourcing); 2) Ruptura tonal por cosméticos Live Ops estridentes ("Fortnite-ización"); 3) Inconsistencia visual entre PC Ultra y Móvil Base; 4) Saturación de ruido/tiling en mundo abierto de 3200×3200m+; 5) Problemas legales/sensibles por similitud excesiva con enclaves reales; 6) Desbordamiento de VRAM/Fillrate en eventos masivos (Carnaval, Temporal).',
    ],
    visualLanguage:
      'Gobernanza proactiva mediante guías visuales cerradas, Look-Dev kits obligatorios y auditorías semanales de dirección artística ("Art Review Dailies").',
    mandatoryRules: [
      'Todo proveedor externo o nuevo artista recibe el paquete "Estrecho Visual Starter Kit" (paleta bloqueada, ball de calibración, props escala métrica y ejemplos de rechazo).',
      'Cualquier cosmético estacional (Halloween, Navidad, Carnaval `Live Ops v1.2.5`) debe pasar el "Test de Mundo Realista": si parece un disfraz plástico moderno imposible en el Estrecho, se reinterpreta con materiales artesanales reales (ej. máscaras de carnaval pintadas a mano sobre tela y cartón piedra en Nueva Ceuta).',
    ],
    qualityStandards: [
      'Revisión quincenal de capturas aleatorias del mapa completo comparándolas contra el Moodboard maestro.',
    ],
    practicalExamples: [
      'Para Halloween, en lugar de calabazas luminosas de neón y esqueletos fluorescentes, el Festival de Otoño Costero usa faroles de papel pergamino cálido, velas en tarros de cristal, telones oscuros con salitre y pinturas faciales artesanales.',
    ],
    commonMistakes: [
      'Aprobar cosméticos excéntricos a última hora por presión comercial destruyendo la credibilidad inmersiva del mundo en seis meses.',
    ],
    technicalConstraints:
      'Todo riesgo técnico de rendimiento derivado de arte dispara alertas en los gates automáticos de `TB-43` y `TB-48`.',
    gameplayImpact:
      'Protege la claridad táctica, la paridad visual competitiva y el rendimiento estable a largo plazo.',
    narrativeRelation:
      'Garantiza que las expansiones y eventos futuros se sientan parte orgánica de la misma historia del Estrecho.',
    approvalCriteria: [
      'Acta de revisión del Comité de Revisión de Biblias verificando cumplimiento de mitigación antes de cada hito mayor.',
    ],
    gdbDependencies: ['GDB-01', 'GDB-29', 'GDB-38', 'GDB-42'],
    tbDependencies: ['TB-38', 'TB-43', 'TB-48'],
    affectedBiblesOnChange: ['Business Bible', 'Live Ops v1.2.5', 'PE-TB-1.0', 'PE-GDB-1.0'],
    crossReferences: ['AB-01', 'AB-04', 'AB-29', 'AB-46', 'AB-49'],
  },
  {
    id: 'ab_49',
    number: 49,
    code: 'AB-49',
    partId: 'ab_part_9_governance_evolution',
    title: 'Evolución visual durante cinco años de Live Operations',
    ownerRole: 'Art Director & Creative Director',
    artisticIntent:
      'Trazar la progresión estética ordenada de PROJECT ESTRECHO a lo largo de los 5 años del Roadmap v1.2.5 (`LiveOpsManager`), asegurando que cada expansión anual y temporada refresque el mundo visualmente sin perder su identidad fundacional.',
    visualObjectives: [
      'Año 1 (Estrecho Base + Expansión Gibraltar): Consolidar el contraste luz mediterránea vs galerías subterráneas de piedra caliza y fortificaciones militares del Peñón (`AB-15`).',
      'Año 2 (Expansión Aeropuerto): Introducir arquitectura civil contemporánea de gran escala acristalada, pistas de aterrizaje abiertas batidas por viento, torres de control e iluminación nocturna de pista.',
      'Año 3 (Expansión Islas del Estrecho): Potenciar la estética marítima abierta, faros aislados antiguos, arrecifes turquesa-profundo, cabañas de pescadores, oleaje avanzado (`TB-49`) y convoyes navales.',
      'Año 4 (Expansión La Sierra): Elevar el mapa hacia altitud orográfica, bosques densos de pinsapos/encinas, niebla de montaña fría, presas hidráulicas y clima invernal de altitud.',
      'Año 5+ (Consolidación & Mejora Visual Generacional): Actualización gradual de shaders de agua/atmósfera en hardware nuevo manteniendo 100% compatibilidad de activos y lectura original.',
    ],
    visualLanguage:
      'Expansión armónica de la paleta maestra: cada nueva expansión añade un sub-tono regional distintivo conectado mediante la misma iluminación solar, cal, óxido y acento Ámbar Faro.',
    mandatoryRules: [
      'Ninguna actualización gráfica anual puede obligar a desechar o romper el estilo de zonas del Año 1; los mejoras de iluminación y materiales maestros se aplican progresivamente manteniendo el equilibrio cromático previo.',
      'Cada temporada del Pase del Estrecho (100 niveles) cuenta con una temática visual documentada 6 meses antes en consenso con Narrativa y Diseño.',
    ],
    qualityStandards: [
      'Libro de estilo suplementario de 10 páginas ("Expansion Art Addendum") aprobado por el Comité de Revisión de Biblias antes de iniciar producción de cada año.',
    ],
    practicalExamples: [
      'Al llegar la expansión `La Sierra` en Año 4, los pinares mediterráneos costeros transicionan gradualmente en altitud hacia roca gris alpina, niebla fría y arquitectura de piedra pizarra serrana conservando exactamente el mismo sistema modular y shader PBR.',
    ],
    commonMistakes: [
      'Dejar las zonas originales del Año 1 visualmente desatendidas mientras las expansiones del Año 4 usan otra iluminación o escala incompatible.',
    ],
    technicalConstraints:
      'Sincronizado con `TB-46` (Compatibilidad con futuras expansiones) y `TB-49` (Plan de evolución tecnológica a 5 años).',
    gameplayImpact:
      'Mantiene viva la emoción de descubrimiento visual y rejugabilidad durante años (`GDB-37`, `GDB-38`, `GDB-40`).',
    narrativeRelation:
      'Refleja visualmente el paso del tiempo en el Estrecho: nuevas rutas reabiertas, refugios prósperos y amenazas que mutan en nuevas geografías.',
    approvalCriteria: [
      'Revisión anual del Comité de Revisión de Biblias comparando capturas lado a lado Año N vs Año 1.',
    ],
    gdbDependencies: ['GDB-37', 'GDB-38', 'GDB-39', 'GDB-40'],
    tbDependencies: ['TB-38', 'TB-46', 'TB-49'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-TB-1.0', 'Business Bible', 'Narrative Bible'],
    crossReferences: ['AB-03', 'AB-09', 'AB-15', 'AB-48', 'AB-50'],
  },
  {
    id: 'ab_50',
    number: 50,
    code: 'AB-50',
    partId: 'ab_part_9_governance_evolution',
    title: 'Apéndices, glosario y referencias cruzadas',
    ownerRole: 'Art Director & Technical Art Director',
    artisticIntent:
      'Centralizar las herramientas operativas de gobernanza visual: normas del Comité de Revisión de Biblias, matriz completa de trazabilidad hacia `PE-GDB-1.0` y `PE-TB-1.0`, convenciones oficiales de nomenclatura de assets en Unity 6 LTS, flujo de aprobación y glosario artístico unificado.',
    visualObjectives: [
      'Servir como punto único de verificación para leads de arte, concept artists, modeladores, technical artists y productores.',
      'Asegurar que cualquier modificación futura registre qué Biblias quedan impactadas antes de recibir aprobación.',
    ],
    visualLanguage:
      'Documentación viva versionada e indexada directamente junto a las tablas inmutables de `DataManager` (`art_bible`) y el documento maestro `/ART_BIBLE.md`.',
    mandatoryRules: [
      'Comité de Revisión de Biblias: Ninguna Biblia nueva ni adenda de expansión se aprueba sin auditar trazabilidad hacia `PE-GDB-1.0` y `PE-TB-1.0`.',
      'Toda nomenclatura de mallas, materiales, texturas, prefabs y UI en Unity debe obedecer la tabla oficial (`SM_`, `SK_`, `M_`, `MI_`, `T_`, `FX_`, `UI_`, `PFB_`) descrita en `AB-50` y verificada por `TB-07` / `TB-39`.',
    ],
    qualityStandards: [
      'Cobertura 100% de trazabilidad: ninguno de los 50 capítulos de esta Art Bible queda huérfano sin relación explícita con GDB y TB.',
    ],
    practicalExamples: [
      'Antes de introducir un nuevo barco patrullero en Año 3, el Vehicle Art Lead verifica `AB-32`, comprueba las cotas físicas en `TB-24` y `GDB-19`, registra la afectación en `Live Ops` y nombra el recurso `SK_Boat_PatrolGuard_LOD0`.',
    ],
    commonMistakes: [
      'Subir texturas como `final_v2_buena_DEF.png` rompiendo convenciones del Build Pipeline y generando duplicados ocultos en memoria.',
    ],
    technicalConstraints:
      'Validadores automáticos en `Estrecho.Tools` (`TB-39`) comprueban prefijos de archivo y ubicación de carpeta antes de permitir commit.',
    gameplayImpact:
      'Elimina fricciones entre diseño, arte e ingeniería manteniendo entregas limpias y consistentes.',
    narrativeRelation:
      'Preserva el canon visual y tonal del mundo de PROJECT ESTRECHO durante toda su vida útil.',
    approvalCriteria: [
      'Firma oficial del Comité de Revisión de Biblias (Creative Director, CTO, Art Director, QA Lead).',
    ],
    gdbDependencies: ['GDB-01', 'GDB-02', 'GDB-44'],
    tbDependencies: ['TB-06', 'TB-07', 'TB-39', 'TB-50'],
    affectedBiblesOnChange: ['Todas las Biblias del Estudio (Comité de Revisión)'],
    crossReferences: ['AB-01', 'AB-02', 'AB-48', 'AB-49'],
  },
];

export const ART_DECISION_RECORDS: readonly ArtDecisionRecord[] = [
  {
    id: 'ADR-ART-001',
    title: 'Estética Mediterránea Contemporánea de Realismo Estilizado Contenido',
    status: 'OBLIGATORIA',
    context:
      'El fotorrealismo extremo lleno de micro-ruido colapsa visualmente en pantallas móviles comprimidas y dificulta la lectura de combate; el cartoon estilizado rompería el tono maduro de supervivencia.',
    decision:
      'Adoptar Grounded Stylized Realism: arquitectura y proporciones verosímiles inspiradas en el Estrecho sin copiar enclaves reales, con áreas limpias de descanso visual (regla 70/30) y biseles legibles.',
    visualConsequences:
      'Identidad visual única reconocible instantáneamente y lectura clara en pantallas desde 6 pulgadas hasta monitores 4K.',
    technicalAndGdbAlignment: 'GDB-01, GDB-04, GDB-06 · TB-01, TB-27, TB-30',
    relatedChapters: [1, 2, 4, 6],
  },
  {
    id: 'ADR-ART-002',
    title: 'Calibración PBR Estricta y Regla Cromática 60-30-10',
    status: 'OBLIGATORIA',
    context:
      'Las fachadas blancas mediterráneas pueden quemarse con el bloom o cegar al jugador bajo sol cenital si se pintan con valores albedo irreales.',
    decision:
      'Limitar albedo blanco máximo a sRGB #E4DFD5 (<= 0.85 lineal), reservar el 90% del entorno a tonos minerales/portuarios contenidos y concentrar el 10% de acento cromático en facciones, peligros y UI.',
    visualConsequences:
      'Alto contraste natural entre entorno y siluetas tácticas sin necesidad de ayudas visuales arcade intrusivas.',
    technicalAndGdbAlignment: 'GDB-06, GDB-34, GDB-35 · TB-27, TB-43',
    relatedChapters: [7, 8, 9, 10, 43],
  },
  {
    id: 'ADR-ART-003',
    title: 'Paridad Visual Anti-Pay-to-Win en Tienda, Packs y Pase del Estrecho',
    status: 'OBLIGATORIA',
    context:
      'La monetización ética v1.2.5 exige que ningún cosmético otorgue camuflaje extremo, miras superiores ni reducción de perfil.',
    decision:
      'Prohibir trajes monocromos negros puros, trajes tipo ghillie de tienda, miras ópticas alteradas o skins que imiten el uniforme identificable de facciones rivales.',
    visualConsequences:
      'Cosméticos deseables basados en materiales nobles, desgaste histórico, heráldica de puertos y estilo marítimo sin comprometer la justicia del juego.',
    technicalAndGdbAlignment: 'GDB-02, GDB-31, GDB-38 · TB-15, TB-38, TB-39 (ADR-003)',
    relatedChapters: [28, 29, 30, 31, 32, 48],
  },
  {
    id: 'ADR-ART-004',
    title: 'Iluminación Dinámica Unificada (1 Directional Light + Adaptive Probe Volumes)',
    status: 'APROBADA',
    context:
      'El ciclo día/noche de 24h impide depender de lightmaps estáticos fijos, pero la iluminación global en tiempo real tradicional es inviable en móviles.',
    decision:
      'Usar 1 única luz direccional activa con sombras (Sol o Luna según franja horaria), Adaptive Probe Volumes en PC/Tablet y Sky/Ground ambient probes ligeras en Móvil sobre URP Forward+.',
    visualConsequences:
      'Amaneceres y atardeceres dorados con interiores creíbles y noches azuladas navegables sin negros muertos.',
    technicalAndGdbAlignment: 'GDB-21, GDB-35 · TB-27, TB-28, TB-29, TB-30 (ADR-001)',
    relatedChapters: [22, 23, 24, 25, 44],
  },
  {
    id: 'ADR-ART-005',
    title: 'Sincronización Visual-Física del Mar del Estrecho y Embarcaciones',
    status: 'OBLIGATORIA',
    context:
      'Si el shader visual del océano difiere de las fuerzas de flotación, las lanchas flotan en el aire o se hunden bajo las olas, rompiendo la inmersión y puntería naval.',
    decision:
      'Compartir exactamente la misma curva de oleaje Gerstner/parámetros de `WeatherManager` entre el shader de agua y la física de `VehicleManager`, añadiendo máscara de agua interior en cada casco.',
    visualConsequences:
      'Navegación táctil y espectacular en temporales con cero agua traspasando las cubiertas de barcos.',
    technicalAndGdbAlignment: 'GDB-19, GDB-20, GDB-29 · TB-24, TB-25, TB-27',
    relatedChapters: [17, 19, 22, 32],
  },
  {
    id: 'ADR-ART-006',
    title: 'Estética UI Editorial Marítima (Pizarra Oscura, Ámbar Faro, Cero Slop)',
    status: 'OBLIGATORIA',
    context:
      'Los menús deben sentirse serios, legibles tanto en escritorio 1440p como táctiles en móvil, evitando ruido de paneles brillantes genéricos.',
    decision:
      'Establecer lienzos planos `#0B0D10`/`#11151B` con bordes finos de 1px `#242B35`, acento único Ámbar Faro `#D97706`, tipografía 2+1 con numeración tabular y eliminación total de píldoras ornamentales o barras laterales gruesas.',
    visualConsequences:
      'Interfaz madura, instantánea, accesible WCAG AA y coherente entre menús, inventario, tienda y documentación.',
    technicalAndGdbAlignment: 'GDB-34, GDB-35 · TB-28, TB-29, TB-30',
    relatedChapters: [37, 38, 39, 47],
  },
  {
    id: 'ADR-ART-007',
    title: 'Author High, Scale Clean — Cadena Única de LODs y Presupuestos Móviles',
    status: 'OBLIGATORIA',
    context:
      'Mantener dos juegos artísticos separados (uno PC y otro Móvil) multiplicaría costes e introduciría discrepancias en coberturas y colisiones.',
    decision:
      'Producir una única fuente de geometría modular con cadenas obligatorias LOD0–LOD3/HLOD, donde Móvil entra directamente en LOD1 para props no hero, usa Atlases ORM y desactiva sombras en micro-props.',
    visualConsequences:
      'Paridad completa de coberturas y composición espacial entre plataformas con rendimiento térmico sostenido en teléfonos.',
    technicalAndGdbAlignment: 'GDB-03, GDB-07 · TB-12, TB-13, TB-28, TB-29, TB-30 (ADR-005)',
    relatedChapters: [12, 35, 44, 45, 46],
  },
  {
    id: 'ADR-ART-008',
    title: 'Gobernanza por Comité de Revisión de Biblias y Trazabilidad Obligatoria',
    status: 'OBLIGATORIA',
    context:
      'En proyectos de 5+ años de servicio en vivo, las decisiones de Arte, Diseño e Ingeniería divergen si no existe verificación cruzada vinculante.',
    decision:
      'Instituir el Comité de Revisión de Biblias: cada capítulo exige trazabilidad explícita a `GDB-XX` y `TB-XX`, y todo cambio futuro registra qué Biblias hermanas resultan afectadas.',
    visualConsequences:
      'Coherencia documental y práctica garantizada entre todas las disciplinas durante producción y expansiones anuales.',
    technicalAndGdbAlignment: 'GDB-44 · TB-46, TB-47, TB-50',
    relatedChapters: [48, 49, 50],
  },
];

export const ART_NAMING_CONVENTIONS: readonly ArtNamingConventionRow[] = [
  {
    prefix: 'SM_',
    assetType: 'Static Mesh (Arquitectura / Props / Rocas)',
    pattern: 'SM_<RegionOCategoria>_<Nombre>_<Variante>',
    example: 'SM_Port_Container20ft_RustA',
    folderPath: 'Assets/Estrecho/Art/Environment/Meshes/',
  },
  {
    prefix: 'SK_',
    assetType: 'Skeletal Mesh (Personajes / Armas / Vehículos)',
    pattern: 'SK_<Dominio>_<Nombre>_<Variante>',
    example: 'SK_Faction_GuardPatrol_VestA',
    folderPath: 'Assets/Estrecho/Art/Characters/',
  },
  {
    prefix: 'M_ / MI_',
    assetType: 'Master Material / Material Instance',
    pattern: 'M_<Familia> | MI_<Region>_<Objeto>',
    example: 'M_Coast_StuccoMaster / MI_NCeuta_WallCream',
    folderPath: 'Assets/Estrecho/Art/Materials/',
  },
  {
    prefix: 'T_',
    assetType: 'Textura 2D (D=Albedo, N=Normal, ORM=AO/Rough/Metal, E=Emissive)',
    pattern: 'T_<Asset>_<Canal>',
    example: 'T_Port_CraneYellow_ORM',
    folderPath: 'Assets/Estrecho/Art/Textures/',
  },
  {
    prefix: 'FX_',
    assetType: 'VFX / Sistema de Partículas / Decal',
    pattern: 'FX_<Categoria>_<Evento>',
    example: 'FX_Water_BowSprayLevante',
    folderPath: 'Assets/Estrecho/Art/VFX/',
  },
  {
    prefix: 'UI_',
    assetType: 'Sprite UI / Icono / Atlas Tipográfico',
    pattern: 'UI_<Contexto>_<Elemento>',
    example: 'UI_Currency_FaroIcon_MSDF',
    folderPath: 'Assets/Estrecho/Art/UI/',
  },
  {
    prefix: 'PFB_',
    assetType: 'Prefab Ensamblado Listo para Mundo / Streaming',
    pattern: 'PFB_<SistemaORegion>_<Nombre>',
    example: 'PFB_Building_SentryTurret_Lv1',
    folderPath: 'Assets/Estrecho/Prefabs/',
  },
  {
    prefix: 'HLOD_',
    assetType: 'Malla Proxy Combinada de Cuadrante (400×400m)',
    pattern: 'HLOD_<ChunkCoord>_<Grupo>',
    example: 'HLOD_S04E02_PuertoBahiaCranes',
    folderPath: 'Assets/Estrecho/World/HLOD/',
  },
];

export const ART_GLOSSARY: readonly ArtGlossaryTerm[] = [
  {
    id: 'ag_01',
    term: 'Grounded Stylized Realism',
    discipline: 'Dirección Artística',
    definition:
      'Estilo rector de PROJECT ESTRECHO que combina proporciones y física verosímiles del Estrecho contemporáneo con limpieza formal de siluetas y reducción de micro-ruido para lectura óptima en PC, Tablet y Móvil.',
    relatedChapters: [1, 2, 6],
  },
  {
    id: 'ag_02',
    term: 'Regla Cromática 60-30-10',
    discipline: 'Color & Lighting',
    definition:
      'Distribución estricta donde 60% del campo visual lo ocupan tonos minerales/marinos dominantes, 30% superficies portuarias/estructurales y 10% acentos de facción, alerta, botín e interfaz.',
    relatedChapters: [7, 8, 9, 37],
  },
  {
    id: 'ag_03',
    term: 'Calibración Albedo PBR Segura',
    discipline: 'Materiales',
    definition:
      'Norma física que impide negros absolutos o blancos quemados en texturas difusas (cal máxima en sRGB #E4DFD5 / Albedo <= 0.85) para preservar respuesta correcta ante sol, lluvia y tonemapping ACES.',
    relatedChapters: [10, 11, 43],
  },
  {
    id: 'ag_04',
    term: 'Texel Density (Densidad de Téxeles)',
    discipline: 'Modelado & UVs',
    definition:
      'Resolución espacial uniforme de píxeles de textura por metro del mundo (512 px/m en props hero/armas, 256 px/m en arquitectura, 128 px/m en macro-terreno).',
    relatedChapters: [6, 12, 30, 35],
  },
  {
    id: 'ag_05',
    term: 'Trim Sheet & ORM Packing',
    discipline: 'Technical Art',
    definition:
      'Textura modular continua en franjas arquitectónicas combinada con empaquetado de Ambient Occlusion (R), Roughness (G) y Metallic (B) en un único mapa para ahorrar samplers de GPU móvil.',
    relatedChapters: [10, 11, 12, 46],
  },
  {
    id: 'ag_06',
    term: 'Adaptive Probe Volumes (APV)',
    discipline: 'Iluminación',
    definition:
      'Sistema de Unity 6 LTS empleado para iluminar indirectamente interiores y fachadas dinámicas a lo largo del ciclo día/noche de 24 horas.',
    relatedChapters: [23, 24, 44],
  },
  {
    id: 'ag_07',
    term: 'Water Mask (Stencil / Casco)',
    discipline: 'Vehículos Navales & Agua',
    definition:
      'Volumen oculto dentro del casco de embarcaciones que recorta visualmente el plano del mar evitando que las olas atraviesen el suelo de la cabina en temporales.',
    relatedChapters: [19, 32],
  },
  {
    id: 'ag_08',
    term: 'Regla Anti-P2W Visual',
    discipline: 'Personajes & Live Ops',
    definition:
      'Prohibición normativa de diseñar cosméticos que otorguen camuflaje extremo injusto, reduzcan siluetas de hitbox, amplíen miras de armas o imiten uniformes de otra facción.',
    relatedChapters: [26, 28, 29, 30, 31, 48],
  },
  {
    id: 'ag_09',
    term: 'HLOD (Hierarchical Level of Detail)',
    discipline: 'Streaming & Optimización',
    definition:
      'Mallas proxy fusionadas que representan edificios completos o manzanas portuarias en 1–2 draw calls cuando el jugador observa el Estrecho desde > 110 metros.',
    relatedChapters: [12, 14, 45, 46],
  },
  {
    id: 'ag_10',
    term: 'MSDF Iconography & SDF Fonts',
    discipline: 'UI Art',
    definition:
      'Renderizado vectorial por campos de distancia multi-canal que garantiza nitidez cristalina en iconos y tipografía a cualquier escala DPI desde smartphones hasta monitores 4K.',
    relatedChapters: [37, 38, 39],
  },
  {
    id: 'ag_11',
    term: 'Redundancia Semántica Accesible',
    discipline: 'Accesibilidad Visual',
    definition:
      'Principio obligatorio por el cual todo estado de juego o amenaza se expresa simultáneamente mediante color, forma geométrica distinta y texto/patrón para jugadores con daltonismo.',
    relatedChapters: [8, 33, 38, 47],
  },
  {
    id: 'ag_12',
    term: 'Comité de Revisión de Biblias',
    discipline: 'Gobernanza de Estudio',
    definition:
      'Regla vinculante de aprobación documental que exige no contradecir Biblias previas, mantener matriz de trazabilidad hacia GDB y TB y registrar qué otras Biblias resultan afectadas ante cualquier cambio futuro.',
    relatedChapters: [48, 49, 50],
  },
];
