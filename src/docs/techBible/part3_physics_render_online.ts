import { TechBibleChapter } from './types';

export const TB_CHAPTERS_PART_3: readonly TechBibleChapter[] = [
  {
    id: 'tb_26',
    number: 26,
    code: 'TB-26',
    partId: 'tb_part_5_vehicles_physics',
    title: 'Animación',
    ownerRole: 'Animation & Character Tech Lead',
    objective:
      'Lograr animaciones responsivas, legibles en combate/supervivencia y ligeras en CPU móvil, soportando intercambio modular de ropa/mochilas (10 categorías de tienda) y gestos sociales sin multiplicar esqueletos.',
    architecture:
      'Controlador modular `Animator` + Layering de Tren Superior/Inferior + GPU Skinning / LOD de Huesos + IK ligero de apuntado y pies en terreno.',
    responsibilities: [
      'Separar locomoción inferior (caminar, esprintar, agacharse) de acciones superiores (apuntar, recargar, curar, gestos `emotes`).',
      'Compartir exactamente el mismo esqueleto humanoide base entre todas las prendas de ropa (`apparel`) y skins conmemorativos para reutilizar clips al 100%.',
      'Desactivar IK costoso y física secundaria de tela fuera de distancia cercana (< 25 m).',
    ],
    dependencies: ['TB-03', 'TB-13', 'TB-28', 'TB-30'],
    dataFlow:
      'Input / Estado de Red -> Parámetros normalizados (`Speed`, `AimYaw`, `ReloadTrigger`, `EmoteId`) -> Animator Layers -> Pose final + Eventos de pisada/recarga.',
    mandatoryRules: [
      'Cero transiciones de salida lentas que retrasen el disparo o la curación (`HasExitTime = false` en interrupciones de combate).',
      'Máximo 4 influencias de hueso por vértice en PC/Tablets y optimización a 2 influencias en LOD2+ móvil.',
    ],
    implementationStandards: [
      'Uso de `AnimatorOverrideController` para las variaciones de inspección de Armas Conmemorativas sin duplicar la máquina de estados.',
      'Compresión Keyframe Reduction auditada por Art Technical Lead.',
    ],
    bestPractices: [
      'Emitir señales de audio (`Footstep`, `MagOut`, `MagIn`) desde Animation Events vinculados al bus de `AudioManager`.',
    ],
    commonMistakes: [
      'Mantener `Always Animate` activado en decenas de NPCs o infectados fuera de cámara consumiendo milisegundos valiosos en móviles.',
    ],
    advantages: [
      'Respuesta instantánea al disparar, compatibilidad total de animaciones de inspección y escalado limpio para cosméticos.',
    ],
    limitations: [
      'Las mascotas de refugio y fauna usan esqueletos dedicados ligeros sin capas complejas.',
    ],
    impactOnOtherAreas:
      'Arte (Rigging), Tienda (`emotes`, `apparel`, `weapon_skins` con inspección especial), Audio y Accesibilidad.',
    maintenanceCriteria:
      'Máximo 1.0 ms de tiempo `Animators.Update` en escena poblada en perfil móvil.',
    practicalExample:
      'Al adquirir un Arma Conmemorativa de la Tienda Oficial, un `AnimatorOverrideController` sustituye únicamente el clip `WeaponInspect` manteniendo exactamente la misma duración de recarga táctica que el fusil estándar.',
    technicalRisks:
      'Desincronización visual de recarga entre jugador local y espectadores remotos.',
    mitigationStrategies:
      'Los triggers de recarga se envían como eventos compactos en el snapshot de red y los estados de munición autoritativos residen en `PlayerManager`.',
    gdbRelations: ['GDB-10', 'GDB-38', 'GDB-41'],
    crossReferences: ['TB-13', 'TB-28', 'TB-30', 'TB-38'],
  },
  {
    id: 'tb_27',
    number: 27,
    code: 'TB-27',
    partId: 'tb_part_6_render_platforms',
    title: 'Renderizado',
    ownerRole: 'Graphics & Rendering Architect',
    objective:
      'Mantener identidad visual realista atmosférica del Estrecho (niebla volumétrica/costera, ciclo solar, reflejos marinos y linternas tácticas) mediante Universal Render Pipeline (URP) en Unity 6 LTS escalable de móvil a PC 4K.',
    architecture:
      'Unity 6 URP Forward+ (en PC/Tablets con múltiples luces de balizas y fogatas) y Forward optimizado (en móviles gama media) + SRP Batcher + GPU Resident Drawer + Post-procesado escalable por tier.',
    diagramAscii:
      '[DayNightManager + WeatherManager]\n        |\n        v (Color Solar, Densidad Niebla, Intensidad Tormenta)\n[Lighting & Atmosphere Controller]\n  ├── PC Tier (URP Forward+ · Sombras Cascada 4 · SSAO · Volumétrica ligera)\n  ├── Tablet Tier (Sombras Cascada 2 · Bloom suave · Agua Gerstner media)\n  └── Mobile Tier (1 Luz direccional con sombra + Luces adicionales por vértice/cluster limitado)',
    responsibilities: [
      'Traducir estado solar (`DAWN`, `DAY`, `DUSK`, `NIGHT`) y clima (`CLEAR`, `FOG`, `RAIN`, `STORM`) en perfiles interpolados sin saltos.',
      'Mantener legibilidad de siluetas de enemigos e ítems en la oscuridad nocturna respetando contraste mínimo de accesibilidad.',
      'Aplicar filtros opcionales de daltonismo (`protanopia`, `deuteranopia`, `tritanopia`) en el pase final de post-procesado.',
    ],
    dependencies: ['TB-03', 'TB-11', 'TB-12', 'TB-28', 'TB-29', 'TB-30'],
    dataFlow:
      '`DayNightManager`/`WeatherManager` -> Interpolador de Perfil URP -> Shader Globals (`_FogDensity`, `_WindStrength`, `_ColorblindMatrix`) -> Render Frame.',
    mandatoryRules: [
      'Prohibido usar shaders incompatibles con SRP Batcher en props comunes.',
      'Ningún efecto gráfico de PC puede otorgar ventaja de visibilidad competitiva respecto al perfil móvil (la distancia efectiva de niebla es idéntica).',
    ],
    implementationStandards: [
      'Compresión de texturas BC7 en PC y ASTC 6×6 / 8×8 en iOS/Android.',
      'Precalentamiento de variantes de shader (`ShaderVariantCollection`) durante `LOADING` para evitar tirones en el primer disparo o tormenta.',
    ],
    bestPractices: [
      'Combinar materiales PBR en shaders maestros con paletas e instancias por `MaterialPropertyBlock` o GPU Instancing.',
    ],
    commonMistakes: [
      'Colocar 20 luces puntuales con sombras dinámicas en un refugio construido destruyendo el frame rate en móviles.',
    ],
    advantages: [
      'Aspecto cohesivo AAA en escritorio y fluidez sorprendente en móviles sin mantener dos motores distintos.',
    ],
    limitations: [
      'Raytracing en tiempo real queda fuera de alcance obligatorio; solo reflejos SSR/planar ligeros opcionales en PC Ultra.',
    ],
    impactOnOtherAreas:
      'Art Bible, Clima Dinámico, Ciclo Día/Noche, Balizas de Construcción y Accesibilidad.',
    maintenanceCriteria:
      'Presupuesto de Shader Variants (< 15,000 compiladas en build) para controlar memoria y tiempos de compilación.',
    practicalExample:
      'En el prototipo web actual el lienzo modula niebla, iluminación nocturna y conos de linterna desde `DayNightManager` y `WeatherManager`; en Unity 6 LTS estos mismos estados alimentan los URP Volume Profiles interpolados.',
    technicalRisks:
      'Explosión combinatoria de variantes de shader URP aumentando la RAM y tiempos de carga en Android.',
    mitigationStrategies:
      'Shader Stripping automático en el Build Pipeline eliminando keywords no usadas (ej. GI en tiempo real o características de PC en builds móviles).',
    gdbRelations: ['GDB-20', 'GDB-21', 'GDB-35'],
    crossReferences: ['TB-11', 'TB-28', 'TB-29', 'TB-30', 'TB-40'],
  },
  {
    id: 'tb_28',
    number: 28,
    code: 'TB-28',
    partId: 'tb_part_6_render_platforms',
    title: 'Optimización para PC',
    ownerRole: 'PC Performance & Graphics Lead',
    objective:
      'Explotar el hardware de escritorio moderno (60–144+ FPS en 1080p/1440p/4K, ultra-wide y Steam Deck) manteniendo tiempos de fotograma consistentes y aprovechamiento multi-hilo.',
    architecture:
      'URP Forward+ con Occlusion Culling por hardware/GPU Occlusion, Job System multi-core para IA/Física y escalado dinámico opcional (DLSS/FSR/STP).',
    responsibilities: [
      'Soportar tasas de fotogramas configurables (`30`, `60`, `120`, `144`, `Ilimitado`), `resolutionScale`, `antiAliasing` (`off`, `fxaa`, `taa`) y modos de ventana (`windowed`, `borderless`, `fullscreen`).',
      'Escalar distancias de dibujado de vegetación, densidad de partículas de lluvia y calidad de sombras (`low`..`ultra`) desde `SettingsManager`.',
    ],
    dependencies: ['TB-03', 'TB-12', 'TB-27'],
    dataFlow:
      '`SettingsManager.Graphics` -> Perfil de Calidad PC -> URP Asset + Escalador dinámico -> Monitorización de GPU Time.',
    mandatoryRules: [
      'Soporte completo para relaciones de aspecto 16:9, 21:9 ultrawide y 16:10 (Steam Deck) con anclaje HUD seguro.',
    ],
    implementationStandards: [
      'Shader Warmup asíncrono DX12/Vulkan PSO cache en primer arranque tras actualización de drivers.',
    ],
    bestPractices: [
      'Aprovechar GPU Resident Drawer de Unity 6 LTS para renderizar millares de objetos estáticos de ciudad y puerto con mínimo coste de CPU.',
    ],
    commonMistakes: [
      'Limitar artificialmente el framerate o acoplar sensibilidad de ratón al FPS actual.',
    ],
    advantages: [
      'Experiencia fluida de alto refresco con gran alcance visual hacia el Estrecho.',
    ],
    limitations: [
      'Cualquier ventaja de distancia de renderizado no puede mostrar jugadores enemigos más allá del alcance máximo autoritativo sincronizado por red.',
    ],
    impactOnOtherAreas:
      'Ajustes Gráficos, Equilibrio PvP y Build Pipeline Windows/Linux.',
    maintenanceCriteria:
      'Benchmark automatizado sobre hardware de referencia PC mínimo (GTX 1660 / RX 580) y recomendado.',
    practicalExample:
      'En Steam Deck (perfil PC Low/Medium 800p), el juego activa FSR equilibrado y sombras medias alcanzando 60 FPS estables con autonomía térmica.',
    technicalRisks:
      'Shader compilation stutter en DX12/Vulkan durante las primeras explosiones o disparos.',
    mitigationStrategies:
      'Precompilación de caché PSO empaquetada y `GraphicsStateCollection` recolectada por QA antes de cada release.',
    gdbRelations: ['GDB-03', 'GDB-34', 'GDB-43'],
    crossReferences: ['TB-03', 'TB-27', 'TB-29', 'TB-30'],
  },
  {
    id: 'tb_29',
    number: 29,
    code: 'TB-29',
    partId: 'tb_part_6_render_platforms',
    title: 'Optimización para Tablets',
    ownerRole: 'Mobile & Tablet Platform Lead',
    objective:
      'Aprovechar la mayor superficie térmica y pantallas de alta resolución (iPadOS / Android Tablets) para ofrecer 60 FPS en calidad equilibrada con soporte híbrido táctil, mando y teclado/ratón.',
    architecture:
      'Perfil URP Intermedio: Resolución interna escalada al 75–85% del panel Retina/QHD + UI adaptativa para dedos con layouts anchos de doble columna sin pérdida de legibilidad.',
    responsibilities: [
      'Detectar dinámicamente si el usuario de tablet juega con toque directo, mando Bluetooth o teclado/trackpad adaptando los prompts UI en tiempo real.',
      'Mantener estabilidad térmica en chasis delgados reduciendo costes de ancho de banda de memoria (tile-based GPU optimization en Apple Silicon / Adreno).',
    ],
    dependencies: ['TB-03', 'TB-27', 'TB-30'],
    dataFlow:
      'Hardware Classifier al arranque -> `TabletBalancedProfile` + Escala resolución dinámica -> Monitorización térmica OS -> Ajuste fino transparente.',
    mandatoryRules: [
      'Prohibido renderizar a resolución nativa completa 2732×2048 cuando la carga GPU supera el 80% por defecto: usar `resolutionScale` inteligente (0.75–0.85) con nitidez UI nativa.',
    ],
    implementationStandards: [
      'Renderizado del HUD en canvas nativo a resolución completa encima del framebuffer 3D escalado para texto cristalino.',
    ],
    bestPractices: [
      'Minimizar pases de post-procesado que rompan la memoria tile-based (evitar múltiples blits innecesarios entre render targets).',
    ],
    commonMistakes: [
      'Tratar las tablets como un teléfono estirado (botones gigantes vacíos) o como un PC de sobremesa (sin margen térmico).',
    ],
    advantages: [
      'La plataforma ideal para sesiones híbridas de gestión de bases, comercio y expediciones tácticas portátiles.',
    ],
    limitations: [
      'Requiere gestionar interrupciones del sistema (multitarea Split View / Picture-in-Picture) guardando estado y liberando recursos gráficos transitorios.',
    ],
    impactOnOtherAreas:
      'UI/UX, InputManager y Gestión térmica.',
    maintenanceCriteria:
      'Sesiones de prueba continua de 60 minutos en iPad Air y Samsung Galaxy Tab midiendo caída de FPS por calor (< 5%).',
    practicalExample:
      'Al conectar un mando inalámbrico a un iPad, `InputManager` oculta automáticamente los joysticks virtuales manteniendo el panel de inventario y mapa navegables tanto por toque como por cruceta.',
    technicalRisks:
      'Thermal throttling tras 25 minutos a 60 FPS en exteriores con lluvia y balizas.',
    mitigationStrategies:
      'Adaptive Performance SDK ajustando escala de resolución (-10%) y distancia de sombras antes de que el sistema operativo recorte frecuencia de reloj bruscamente.',
    gdbRelations: ['GDB-04', 'GDB-10', 'GDB-34'],
    crossReferences: ['TB-27', 'TB-28', 'TB-30'],
  },
  {
    id: 'tb_30',
    number: 30,
    code: 'TB-30',
    partId: 'tb_part_6_render_platforms',
    title: 'Optimización para Teléfonos móviles',
    ownerRole: 'Mobile Performance Architect',
    objective:
      'Garantizar jugabilidad íntegra —mismo mundo, mismas mecánicas, mismo multijugador— en smartphones iOS y Android de gama media dentro de estrictos límites de RAM (<= 1.9 GB), batería y ancho de banda térmico.',
    architecture:
      'Pipeline Forward de un solo pase optimizado para GPUs Tile-Based (Metal / Vulkan Mobile) + ASTC texturas + Presupuesto estricto de Draw Calls (< 650–850) + Adaptive Performance.',
    responsibilities: [
      'Contener binario base (< 1.2 GB) descargando regiones/eventos opcionales mediante Addressables bajo Wi-Fi o consentimiento del usuario.',
      'Reducir overdraw agresivamente en vegetación costera, niebla y efectos alfa (partículas de humo y lluvia).',
      'Asegurar soporte limpio de ciclo de vida móvil (`OnApplicationPause`, pérdida de foco por llamada, cambio Wi-Fi <-> 5G sin perder sesión).',
    ],
    dependencies: ['TB-03', 'TB-12', 'TB-13', 'TB-27', 'TB-32'],
    dataFlow:
      'Device Tier Detection -> Perfil Low/Medium Mobile -> Culling agresivo + HLODs cercanos + Modo 30 FPS estables (o 60 FPS en buques insignia) + Guardado preventivo en pausa.',
    mandatoryRules: [
      'Toda pantalla UI debe respetar `Screen.safeArea` (muescas, cámaras frontales, barras de gestos) y objetivos táctiles >= 44px.',
      'Prohibido descargar paquetes Addressables grandes (> 50 MB) silenciosamente usando datos móviles sin aviso explícito.',
    ],
    implementationStandards: [
      'Un solo `DirectionalLight` con sombra proyectada + iluminación aproximada por Spherical Harmonics / Light Probes para interiores y farolas.',
      'Límite estricto de huesos animados y física desactivada fuera del radio inmediato.',
    ],
    bestPractices: [
      'Permitir al usuario elegir modo "Ahorro de batería (30 FPS)" vs "Fluidez (60 FPS)".',
    ],
    commonMistakes: [
      'Usar múltiples cámaras activas simultáneamente (ej. minimapa 3D en tiempo real + cámara principal) duplicando los draw calls en móvil.',
    ],
    advantages: [
      'Acceso masivo global con retención diaria móvil sin sacrificar la profundidad AAA.',
    ],
    limitations: [
      'Distancia visual de hierba menor y sombras estáticas en detalles secundarios respecto a PC Ultra, conservando intacta la silueta táctica.',
    ],
    impactOnOtherAreas:
      'Arte (presupuesto de polígonos y atlases), Red (reconexión tras cambio de antena), UI y QA en granja de dispositivos.',
    maintenanceCriteria:
      'Pruebas nocturnas automatizadas en dispositivos físicos Android gama media (4 GB RAM) e iOS base.',
    practicalExample:
      'El mapa táctico en móvil renderiza vectores SVG/2D ligeros cacheados en lugar de una segunda cámara ortográfica 3D, ahorrando 4.2 ms por frame y 180 MB de VRAM.',
    technicalRisks:
      'Cierre forzado por el OS (Jetsam/LMK) al exceder memoria durante cambios rápidos de zona o eventos mundiales.',
    mitigationStrategies:
      'Descarga agresiva de Addressables no usados al salir de región y `OnLowMemory` callback liberando cachés de audio/iconos no visibles.',
    gdbRelations: ['GDB-03', 'GDB-04', 'GDB-34', 'GDB-43'],
    crossReferences: ['TB-03', 'TB-13', 'TB-27', 'TB-29', 'TB-43'],
  },
  {
    id: 'tb_31',
    number: 31,
    code: 'TB-31',
    partId: 'tb_part_7_audio_online',
    title: 'Audio técnico',
    ownerRole: 'Lead Audio Programmer',
    objective:
      'Implementar un motor de audio espacial de baja latencia con mezcla por buses dinámicos, oclusión geométrica, atenuación climática y síntesis/bancos optimizados para PC y memoria móvil.',
    architecture:
      'Middleware de Audio (Wwise/FMOD o Unity Audio Mixer avanzado) envuelto tras la interfaz `AudioManager : ISystem`, alimentado por eventos del `EventBus` y perfiles de `SettingsManager`.',
    responsibilities: [
      'Administrar 5 buses independientes (`master`, `music`, `sfx`, `voice`, `ambient`) con persistencia inmediata y mute global.',
      'Aplicar Voice Limiting y Virtualización (máximo 24–32 voces reales simultáneas en móvil, priorizando disparos cercanos, pasos hostiles y voz de proximidad).',
      'Ejecutar raycasts de oclusión acústica simplificados entre fuente sonora y oyente para atenuar pasos o disparos detrás de edificios.',
    ],
    dependencies: ['TB-08', 'TB-10', 'TB-13', 'TB-33'],
    dataFlow:
      'Evento Bus (`combat:weapon_fired`, `weather:changed`, `ui:cue`) -> `AudioManager` selecciona variación aleatoria (pitch/clip) -> Cálculo espacial HRTF/Oclusión -> Bus Mixer -> Salida.',
    mandatoryRules: [
      'Todas las muestras largas (ambiente de lluvia, cintas musicales de refugio `shelter_music`) deben configurarse en modo `Streaming` o `Compressed in Memory` (Vorbis/ADPCM) para no saturar RAM móvil.',
      'La síntesis/bancos soportan interruptor instantáneo cuando `AudioSettings.muted` o pérdida de foco móvil ocurre.',
    ],
    implementationStandards: [
      'Pooling estricto de `AudioEmitter` con sistema de prioridades para impedir corte abrupto del disparo propio por sonido ambiental.',
    ],
    bestPractices: [
      'Aplicar variación ligera de tono (`±4%`) y ganancia en disparos y pisadas repetitivas para evitar fatiga auditiva.',
    ],
    commonMistakes: [
      'Cargar en memoria PCM sin comprimir las pistas musicales de 10 minutos para refugios, consumiendo cientos de megabytes.',
    ],
    advantages: [
      'Claridad táctica superior en combate, bajo consumo de CPU/RAM y soporte perfecto de música coleccionable Live Ops.',
    ],
    limitations: [
      'La reflexión acústica por trazado de rayos completo (convolution reverb dinámico) se limita a presets por zona en móviles.',
    ],
    impactOnOtherAreas:
      'IA (ruido acústico coherente con lo que oye el jugador), Chat de Proximidad, Accesibilidad (subtítulos) y Tienda (`shelter_music`).',
    maintenanceCriteria:
      'Presupuesto máximo de bancos residentes en RAM móvil <= 85 MB y <= 1.2 ms CPU audio.',
    practicalExample:
      'Si `SettingsManager.Audio.spatialAudio` está activo, un disparo de escopeta detrás de una nave del Desguace aplica filtro paso-bajo (650 Hz) y paneo HRTF exacto hacia el ángulo de amenaza.',
    technicalRisks:
      'Saturación/clipping digital cuando coinciden relámpagos de tormenta, torreta y escopeta.',
    mitigationStrategies:
      'Sidechain compression y limitador maestro (-1 dBFS ceiling) configurado en el bus Master.',
    gdbRelations: ['GDB-20', 'GDB-32', 'GDB-33', 'GDB-35'],
    crossReferences: ['TB-10', 'TB-13', 'TB-30', 'TB-33'],
  },
  {
    id: 'tb_32',
    number: 32,
    code: 'TB-32',
    partId: 'tb_part_7_audio_online',
    title: 'Red y multijugador',
    ownerRole: 'Principal Network Architect',
    objective:
      'Proveer sincronización autoritativa de servidor para decenas de jugadores concurrentes por instancia en cross-play PC/Tablets/Móviles con consumo mínimo de datos y resiliencia ante redes inestables.',
    architecture:
      'Modelo Cliente-Servidor Autoritativo (Dedicated Linux Headless Server basado en el mismo código Core + Netcode for GameObjects / Transport UDP confiable-no-confiable con fallback), compatible con modo `LOCAL`, `HOST` y `CLIENT` vía `IReplicable`.',
    diagramAscii:
      '[Clientes PC/Tablet/Móvil] --(Inputs Secuenciados + Predicción Local)--> [Servidor Autoritativo Estrecho]\n[Clientes PC/Tablet/Móvil] <--(Snapshots Delta Comprimidos + AOI 250m)--- [Servidor Autoritativo Estrecho]',
    responsibilities: [
      'Simular autoritativamente movimiento validado, combate, daño, botín, IA, vehículos, clima y economía.',
      'Aplicar Area of Interest (AOI) / Spatial Relevancy: cada cliente solo recibe deltas de jugadores, vehículos e IA dentro de su radio relevante (~250–350 m) más estado global compacto (hora, clima, evento mundial).',
      'Ejecutar reconciliación de predicción cliente para movimiento propio e interpolación de buffer (100 ms) para jugadores y vehículos remotos.',
    ],
    dependencies: ['TB-04', 'TB-08', 'TB-25', 'TB-34', 'TB-35'],
    dataFlow:
      'Tick Cliente (envía comandos de input con número de secuencia) -> Tick Servidor (20–30 Hz valida física/combate y aplica estado) -> Delta Snapshot cuantizado por AOI -> Cliente reconcilia/interpola.',
    mandatoryRules: [
      'El cliente jamás decide si un disparo hizo daño, cuánto botín contiene una caja ni cuál es su nuevo saldo de CR/FL.',
      'Reconexión automática transparente ante cambios de red móvil (Wi-Fi <-> 4G/5G) mediante token de sesión de corta duración.',
    ],
    implementationStandards: [
      'Cuantización de posiciones y rotaciones (`half-float` / enteros escalados) y compresión de bits en snapshots.',
      'Canales separados: UDP no confiable secuenciado para posiciones; confiable ordenado para inventario, comercio, misiones y chat.',
    ],
    bestPractices: [
      'Simular en desarrollo pérdida de paquetes del 5%, jitter de 40 ms y latencia de 180 ms antes de dar por cerrada cualquier mecánica vehicular o balística.',
    ],
    commonMistakes: [
      'Replicar todos los enemigos e ítems de todo el mapa 3200×3200m a todos los jugadores saturando conexiones móviles.',
    ],
    advantages: [
      'Inmunidad estructural frente a trampas de cliente, cross-play real y escalabilidad a futuros shards regionales.',
    ],
    limitations: [
      'Exige compensación de lag acotada (<= 150 ms) en disparos para evitar sensaciones injustas de "me mataron tras cubrirme".',
    ],
    impactOnOtherAreas:
      'Combate, Vehículos, Embarcaciones, IA, Seguridad y Costes de servidores cloud.',
    maintenanceCriteria:
      'Tope de ancho de banda medio <= 35 KB/s descarga y <= 12 KB/s subida por cliente en tiroteo activo.',
    practicalExample:
      'Cuando `DayNightManager` y `WeatherManager` implementan `IReplicable`, en modo `CLIENT` dejan de avanzar relojes propios arbitrariamente y aplican los snapshots autoritativos emitidos por el `HOST`/Servidor.',
    technicalRisks:
      'Desincronización de vehículos o saturación de servidor durante Eventos Mundiales con alta concentración de jugadores en un único puerto.',
    mitigationStrategies:
      'Instanciación dinámica por capacidad (soft cap ~32–48 jugadores por instancia de Estrecho) con prioridad de escuadrón y amigos para entrar juntos.',
    gdbRelations: ['GDB-30', 'GDB-31', 'GDB-42', 'GDB-43'],
    crossReferences: ['TB-08', 'TB-23', 'TB-33', 'TB-34', 'TB-36'],
  },
  {
    id: 'tb_33',
    number: 33,
    code: 'TB-33',
    partId: 'tb_part_7_audio_online',
    title: 'Chat de proximidad',
    ownerRole: 'Online & Audio Systems Engineer',
    objective:
      'Proveer comunicación por voz espacial 3D en tiempo real, separada del canal de radio de escuadrón, con bajo consumo de ancho de banda, control parental/privacidad y herramientas inmediatas contra abuso.',
    architecture:
      'Servicio de Voz dedicado (Vivox / WebRTC SFU o Relay Opus dedicado) integrado con posiciones espaciales autoritativas y filtros de oclusión de `AudioManager`.',
    responsibilities: [
      'Enrutar paquetes de voz Opus (16–24 kbps) únicamente entre clientes dentro del radio audible máximo (35 m) para proximidad o entre miembros del escuadrón para radio privada.',
      'Aplicar curva de caída de volumen espacial y filtro de oclusión detrás de obstáculos.',
      'Proveer mute instantáneo por jugador, modo Push-to-Talk, modo "Solo Escuadrón" y reporte con ventana de buffer auditivo efímero para moderación.',
    ],
    dependencies: ['TB-31', 'TB-32', 'TB-35'],
    dataFlow:
      'Captura Micrófono -> VAD (Detección de Actividad Vocal) + Codificación Opus -> Servidor Relay (filtra por distancia espacial/lista bloqueados) -> Receptores -> AudioSource 3D.',
    mandatoryRules: [
      'Respeto estricto de permisos de micrófono en iOS/Android/Windows: jamás activar captura sin consentimiento explícito ni indicador visual claro en pantalla.',
      'Los jugadores bloqueados se filtran en el servidor/relay para que ni siquiera reciban metadatos de presencia de voz.',
    ],
    implementationStandards: [
      'Cancelación de eco acústico hardware (AEC) obligatoria en móviles y tablets usando altavoces.',
    ],
    bestPractices: [
      'Acompañar la voz con rueda de frases rápidas localizadas para usuarios sin micrófono o en lugares públicos.',
    ],
    commonMistakes: [
      'Enviar audio sin comprimir o reenviar voz de jugadores a 500 metros desperdiciando datos móviles.',
    ],
    advantages: [
      'Inmersión social única en encuentros casuales manteniendo control total de seguridad.',
    ],
    limitations: [
      'Algunas redes corporativas o móviles restringidas bloquean UDP directo; requiere fallback TURN/TCP transparente.',
    ],
    impactOnOtherAreas:
      'Accesibilidad, Moderación (`Studio Manual`), Audio y Consumo de batería móvil.',
    maintenanceCriteria:
      'Latencia boca-a-oído <= 140 ms en condiciones normales y 0 fugas de IP entre pares (todo tráfico pasa por relay, nunca P2P directo que exponga IPs).',
    practicalExample:
      'Al acercarse dos desconocidos en las Ruinas del Centro, el relay empieza a mezclar su audio suavemente a 30 m; si un jugador pulsa "Silenciar", la supresión es instantánea.',
    technicalRisks:
      'Exposición de direcciones IP de jugadores (DDoS) o acoso verbal sin pruebas.',
    mitigationStrategies:
      'Topología Relay/SFU obligatoria (cero IP directa P2P) + moderación con buffer temporal cifrado únicamente adjuntado si el usuario envía un reporte.',
    gdbRelations: ['GDB-32', 'GDB-35'],
    crossReferences: ['TB-31', 'TB-32', 'TB-35'],
  },
  {
    id: 'tb_34',
    number: 34,
    code: 'TB-34',
    partId: 'tb_part_7_audio_online',
    title: 'Backend y servicios online',
    ownerRole: 'Backend & Cloud Infrastructure Lead',
    objective:
      'Diseñar una infraestructura cloud escalable horizontalmente (sin estado en microservicios de juego + persistencia distribuida) para autenticación cross-platform, almacenamiento en nube, Mercado Global, Live Ops y matchmaking.',
    architecture:
      'Microservicios contenerizados (Kubernetes) tras API Gateway: Auth/Identity (Cross-Platform Account Linking), Cloud Save Service, Economy & Global Market Service (ACID SQL/Postgres), LiveOps Config & Catalog CDN, Matchmaker/Fleet Orchestrator (Agones) y Telemetry Collector.',
    diagramAscii:
      '[Clientes / Dedicated Servers] ---> [API Gateway + Rate Limiter + TLS 1.3]\n       ├── Auth & Cross-Save (Steam / Apple / Google / Email Linking)\n       ├── Economy & Global Market (ACID PostgreSQL + Redis Locks)\n       ├── LiveOps Config & Store (Versioned Catalogs + Receipt Verification)\n       └── Fleet Orchestrator (Auto-scaling Dedicated Instances por Región)',
    responsibilities: [
      'Proveer identidad unificada para jugar con la misma cuenta en PC, iPad y Teléfono.',
      'Verificar recibos oficiales de tiendas (Steam, Apple App Store, Google Play) de forma autoritativa en servidor antes de acreditar `FL` o ediciones.',
      'Orquestar instancias dedicadas escalando automáticamente ante picos de Eventos Mundiales (Navidad, Operación Gibraltar).',
    ],
    dependencies: ['TB-14', 'TB-20', 'TB-32', 'TB-35', 'TB-38'],
    dataFlow:
      'Cliente solicita login -> Token JWT corta duración + Refresh rotativo -> Matchmaker asigna servidor regional óptimo -> Servidor lee inventario/reputación desde Backend -> Persistencia asíncrona periódica.',
    mandatoryRules: [
      'Cero credenciales o claves de API privadas dentro del binario cliente.',
      'Todas las compras reales pasan por verificación server-to-server con Store APIs y deduplicación por `receiptId`.',
    ],
    implementationStandards: [
      'Base de datos relacional transaccional para inventario online, créditos, Faros y subastas; caché distribuida para lectura rápida de catálogos Live Ops.',
    ],
    bestPractices: [
      'Separar completamente servidores de autenticación/economía del plano de tráfico de juego en tiempo real para que un pico de jugadores no tumbe las transacciones.',
    ],
    commonMistakes: [
      'Hacer consultas directas a SQL desde cada tick del servidor de juego en lugar de mantener estado en memoria durante la sesión con guardado por intervalos y eventos críticos.',
    ],
    advantages: [
      'Disponibilidad objetivo 99.95%, tolerancia a fallos de nodo y despliegue sin cortes (zero-downtime rolling updates).',
    ],
    limitations: [
      'Requiere modos de degradación elegante (ej. si el Mercado Global está en mantenimiento, el resto del mundo abierto sigue plenamente jugable).',
    ],
    impactOnOtherAreas:
      'Seguridad, Economía, Live Ops, Cross-Progression y Costes Operativos.',
    maintenanceCriteria:
      'Pruebas de carga trimestrales simulando 5× el pico concurrente esperado antes de grandes expansiones.',
    practicalExample:
      'Un jugador compra un pack cosmético en iOS mientras va en metro; el servidor verifica el recibo con Apple, acredita los `FL` en la cuenta unificada y, al abrir el juego en PC por la noche, ya dispone del saldo y cosméticos.',
    technicalRisks:
      'Caída regional de base de datos o saturación durante estreno de Temporada.',
    mitigationStrategies:
      'Réplicas de lectura multi-zona, colas de mensajería para telemetría/subastas no críticas y circuit breakers en API Gateway.',
    gdbRelations: ['GDB-03', 'GDB-14', 'GDB-38', 'GDB-40'],
    crossReferences: ['TB-14', 'TB-20', 'TB-35', 'TB-38'],
  },
  {
    id: 'tb_35',
    number: 35,
    code: 'TB-35',
    partId: 'tb_part_8_security_liveops',
    title: 'Seguridad',
    ownerRole: 'Security Architect',
    objective:
      'Proteger cuentas de jugadores, comunicaciones, economía, privacidad de menores/usuarios y secretos del estudio mediante seguridad por diseño en todas las capas.',
    architecture:
      'Defensa en profundidad: Cifrado en tránsito (TLS 1.3 / DTLS en UDP) + Validación estricta de entradas en backend + Principio de mínimo privilegio (IAM) + Protección contra replay y manipulación de memoria.',
    responsibilities: [
      'Proteger sesiones y tokens de autenticación contra secuestro o suplantación.',
      'Garantizar que ningún endpoint acepte precios, cantidades de ítems ni recompensas calculadas por el cliente.',
      'Cumplir GDPR/CCPA y requisitos de privacidad de Apple/Google (borrado de cuenta y exportación de datos bajo petición).',
    ],
    dependencies: ['TB-20', 'TB-32', 'TB-34', 'TB-36'],
    dataFlow:
      'Petición Cliente -> TLS + Firma/Token Sesión -> Rate Limiter & Schema Validator -> Lógica Autoritativa -> Auditoría Inmutable.',
    mandatoryRules: [
      'Prohibido almacenar secretos, claves privadas o endpoints administrativos internos en código fuente cliente.',
      'Toda entrada de texto libre (nombres de partida, chat, reportes) pasa sanitización y límites de longitud estrictos.',
    ],
    implementationStandards: [
      'Rotación automática de claves de firma JWT cada 30 días; almacenamiento de contraseñas/tokens con algoritmos estándar modernos (Argon2id / KMS).',
    ],
    bestPractices: [
      'Ejecutar análisis SAST/DAST y escaneo de dependencias (`Dependabot` / `Trivy`) en cada build del backend y cliente.',
    ],
    commonMistakes: [
      'Confiar en que "ofuscar el binario IL2CPP" hace seguro mandar la recompensa desde el cliente.',
    ],
    advantages: [
      'Confianza de usuarios y cumplimiento total de certificaciones de plataformas PC/iOS/Android.',
    ],
    limitations: [
      'Las capas adicionales de verificación añaden latencia marginal (< 15 ms) en llamadas económicas.',
    ],
    impactOnOtherAreas:
      'Backend, Comercio, Chat de Proximidad, CI/CD y Legal/Studio Manual.',
    maintenanceCriteria:
      'Auditoría externa anual (pentesting) sobre APIs públicas y servidores de juego.',
    practicalExample:
      'Cuando un cliente pulsa "Comprar en Tienda Oficial", envía únicamente `{ itemId, currency: "FL" }`; el servidor consulta el precio real en `DataManager` y descuenta o rechaza atómicamente.',
    technicalRisks:
      'Ataques DDoS contra nodos de juego o robo de credenciales mediante phishing.',
    mitigationStrategies:
      'Anycast DDoS mitigation delante de flotas UDP/API + soporte nativo de autenticación federada (Steam/Apple/Google) y 2FA opcional.',
    gdbRelations: ['GDB-14', 'GDB-31', 'GDB-42'],
    crossReferences: ['TB-20', 'TB-32', 'TB-34', 'TB-36'],
  },
  {
    id: 'tb_36',
    number: 36,
    code: 'TB-36',
    partId: 'tb_part_8_security_liveops',
    title: 'Antitrampas',
    ownerRole: 'Anti-Cheat & Online Security Lead',
    objective:
      'Preservar la integridad competitiva y cooperativa mediante detección silenciosa, validación física en servidor y contramedidas proporcionales compatibles con Linux/Steam Deck, Windows y Móviles.',
    architecture:
      'Híbrido Multicapa: 1) Prevención por arquitectura autoritativa (imposibilidad de speed-hack, god-mode o spawn de ítems), 2) Heurística estadística en servidor (puntería anómala, visibilidad tras niebla/muros, cadencia imposible) y 3) Protección ligera de integridad de cliente compatible multiplataforma.',
    responsibilities: [
      'Detectar en servidor discrepancias de movimiento, teleportación, velocidad vehicular superior al techo físico, cadencia de tiro imposible y atravesar paredes.',
      'Registrar infracciones confirmadas con evidencia reproducible antes de aplicar sanciones escalonadas (shadow-flagging / revisión / suspensión).',
      'Evitar bloqueos injustos en Steam Deck/Linux o por picos legítimos de latencia móvil.',
    ],
    dependencies: ['TB-25', 'TB-32', 'TB-35', 'TB-37'],
    dataFlow:
      'Inputs/Eventos del Servidor -> Validador Físico en Tiempo Real + Analizador Heurístico Asíncrono -> Puntuación de Riesgo -> Revisión / Acción Automática sobre pruebas deterministas.',
    mandatoryRules: [
      'Cero falsos positivos por lag: las anomalías aisladas de red corrigen posición sin banear; solo patrones repetidos o acciones físicamente imposibles escalan sanción.',
      'El servidor oculta entidades fuera de línea de visión lejana o detrás de niebla densa extrema cuando proceda (anti-wallhack de red).',
    ],
    implementationStandards: [
      'Compilación IL2CPP + strip de símbolos y ofuscación básica de metadatos sensibles sin usar rootkits kernel intrusivos incompatibles con móviles o Linux.',
    ],
    bestPractices: [
      'Aplicar olas de sanción diferidas contra cheats complejos para no revelar inmediatamente qué vector heurístico los detectó.',
    ],
    commonMistakes: [
      'Confiar exclusivamente en soluciones anti-cheat locales del cliente mientras el servidor acepta posiciones sin validar.',
    ],
    advantages: [
      'Compatible nativamente con Windows, Linux/Steam Deck, iPadOS y móviles sin fricción de drivers invasivos.',
    ],
    limitations: [
      'Los aimbots puramente visuales por captura externa de pantalla requieren análisis estadístico a lo largo de múltiples sesiones para confirmarse sin falsos positivos.',
    ],
    impactOnOtherAreas:
      'PvP, Economía (anti-bot), Telemetría y Atención al Jugador.',
    maintenanceCriteria:
      'Actualización continua de reglas heurísticas ante nuevas versiones y canal oficial de apelación revisable.',
    practicalExample:
      'Si un cliente alterado intenta disparar el fusil a 50 ms entre balas en lugar de los 130 ms definidos en `DataManager`, el servidor descarta los disparos excedentes al instante y marca la sesión para auditoría.',
    technicalRisks:
      'Falsos positivos en móviles modificados por usuarios o pérdida súbita de paquetes en trenes.',
    mitigationStrategies:
      'Distinción clara entre anomalía de transporte (reconciliación suave) y violación determinista de reglas de simulación.',
    gdbRelations: ['GDB-31', 'GDB-42'],
    crossReferences: ['TB-32', 'TB-34', 'TB-35', 'TB-37'],
  },
  {
    id: 'tb_37',
    number: 37,
    code: 'TB-37',
    partId: 'tb_part_8_security_liveops',
    title: 'Telemetría',
    ownerRole: 'Data Engineering & Analytics Lead',
    objective:
      'Proveer observabilidad completa sobre rendimiento técnico (FPS, crashes, latencia) y KPIs reales de experiencia de diseño (GDB-43) sin penalizar el rendimiento ni invadir la interfaz del jugador.',
    architecture:
      'Pipeline asíncrono por lotes: Hooks pasivos sobre `EventBus` -> Buffer circular en memoria comprimido -> Envío periódico en segundo plano (cada 60s o fin de sesión) -> Ingesta Kafka/Queue -> Data Warehouse y Alertas.',
    responsibilities: [
      'Capturar métricas técnicas: frametime percentiles (P50, P95, P99), uso de RAM pico, tasa de crashes, latencia media y errores de red.',
      'Capturar métricas de diseño GDB-43: tasa de finalización FTUE, causas de muerte, distribución de armas, flujos CR/FL y participación en Eventos Mundiales.',
      'Permitir muestreo dinámico (sampling) configurable remotamente para controlar costes de ingesta.',
    ],
    dependencies: ['TB-10', 'TB-34', 'TB-35', 'TB-45'],
    dataFlow:
      'Evento en Bus -> Agregador Local Anonimizado -> Lote JSON/Protobuf comprimido -> Endpoint Ingesta -> Dashboards de Ingeniería y Diseño.',
    mandatoryRules: [
      'Cero envío de telemetría síncrono que bloquee el hilo principal o pantallas de cierre.',
      'Anonimización por `playerTelemetryId` rotativo separado de datos personales PII (email, IP real).',
      'Prohibido mostrar contadores internos de telemetría artificiales en el HUD comercial del jugador.',
    ],
    implementationStandards: [
      'Esquemas de eventos de telemetría versionados (`telemetry_v1`) con validación automática en ingesta.',
    ],
    bestPractices: [
      'Incluir correlación por `buildVersion`, `platformTier` y `activeWorldEventId` en cada métrica agregada.',
    ],
    commonMistakes: [
      'Mandar un evento HTTP por cada bala disparada saturando la batería del móvil y el servidor de analítica.',
    ],
    advantages: [
      'Decisiones de balance y optimización basadas en datos reales de miles de sesiones multiplataforma.',
    ],
    limitations: [
      'Sesiones offline no envían eventos hasta recuperar conectividad (cola local acotada a 2 MB máximo).',
    ],
    impactOnOtherAreas:
      'Equilibrio (`GDB-41`), KPIs (`GDB-43`), QA Técnico y Live Operations.',
    maintenanceCriteria:
      'Política de retención y limpieza de métricas crudas tras 90 días conservando agregados históricos.',
    practicalExample:
      'La telemetría revela un P95 de 190 ms de pico al entrar al Desguace Este en Android gama media; Ingeniería localiza un collider no combinado y corrige el frame spike en el parche siguiente.',
    technicalRisks:
      'Consumo excesivo de datos celulares del jugador en móviles.',
    mitigationStrategies:
      'Lotes comprimidos < 15 KB cada 2 minutos y envío de volcados pesados de diagnóstico únicamente bajo Wi-Fi con consentimiento.',
    gdbRelations: ['GDB-41', 'GDB-43'],
    crossReferences: ['TB-10', 'TB-34', 'TB-43', 'TB-45'],
  },
  {
    id: 'tb_38',
    number: 38,
    code: 'TB-38',
    partId: 'tb_part_8_security_liveops',
    title: 'Live Operations',
    ownerRole: 'Live Operations Tech Lead',
    objective:
      'Soportar la operación continua del Plan Maestro v1.2.5 (12 meses de eventos, 8 eventos mundiales, tienda en 10 categorías, Pase del Estrecho de 100 niveles y Fidelización) mediante configuración remota desacoplada sin exigir actualizaciones de binario constantes.',
    architecture:
      '`LiveOpsManager : ISystem, ISaveable` en cliente/servidor + Servicio remoto de Configuración Estacional + Addressables dinámicos para contenido cosmético/eventos + Validación Anti-P2W automática.',
    responsibilities: [
      'Activar/desactivar Eventos Mundiales programados en el calendario de 12 meses aplicando overrides en `WeatherManager` e indicadores en mundo/HUD.',
      'Gestionar progreso del Pase del Estrecho (100 niveles, doble rama gratuita/premium, XP por juego normal y misiones semanales).',
      'Ejecutar adquisiciones de Tienda Oficial (10 categorías) y Packs Justos garantizando paridad estadística absoluta.',
    ],
    dependencies: ['TB-14', 'TB-15', 'TB-19', 'TB-20', 'TB-34'],
    dataFlow:
      'Calendario / Config Remota CDN -> `LiveOpsManager` valida firma & paridad -> Activa evento mundial / sincroniza Pase -> Emite `liveops:world_event_changed` y `liveops:state_updated`.',
    mandatoryRules: [
      'Toda rotación estacional debe poder activarse, pausarse o revertirse mediante feature flag remoto (Kill Switch) en < 5 minutos sin recompilar.',
      'Aserción en build y runtime: ningún ítem entregado por `LiveOpsManager` altera daño de armas, salud o velocidad vehicular.',
    ],
    implementationStandards: [
      'Tablas inmutables `editions`, `store_categories`, `store_items`, `season_pass_tiers`, `world_events`, `premium_packs`, `annual_calendar`, `monetization_rules` registradas en `DataManager`.',
    ],
    bestPractices: [
      'Probar cada evento estacional en servidor Staging/PTR adelantando el reloj del sistema semanas antes de su activación pública.',
    ],
    commonMistakes: [
      'Codificar fechas fijas (`DateTime.Month == 10`) en el código del cliente en lugar de consultar ventanas firmadas por el servidor.',
    ],
    advantages: [
      'El mundo se mantiene vivo los 12 meses del año sin fricción de aprobaciones constantes en tiendas móviles.',
    ],
    limitations: [
      'Las mecánicas radicalmente nuevas de expansiones sí requieren actualización de binario programada junto a los Addressables.',
    ],
    impactOnOtherAreas:
      'Clima, Economía, UI/UX, Marketing, QA y Backend.',
    maintenanceCriteria:
      'Simulación previa mensual del siguiente bloque del calendario anual sobre entorno PTR.',
    practicalExample:
      'Al entrar en vigor `Temporal de Levante` desde la configuración Live Ops, `LiveOpsManager` transiciona `WeatherManager` a `STORM` (0.94), habilita la obtención de chatarra costera extra y notifica al jugador sin reiniciar la sesión.',
    technicalRisks:
      'Desfase de zonas horarias o error de configuración causando recompensas duplicadas.',
    mitigationStrategies:
      'Todos los timestamps Live Ops operan estrictamente en UTC y cada recompensa de nivel/hito utiliza clave única idempotente por temporada y cuenta.',
    gdbRelations: ['GDB-29', 'GDB-38', 'GDB-39', 'GDB-41'],
    crossReferences: ['TB-14', 'TB-15', 'TB-20', 'TB-34', 'TB-46'],
  },
];
