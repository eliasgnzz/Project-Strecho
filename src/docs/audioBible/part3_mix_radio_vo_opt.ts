import { AudioBibleChapter, DynamicMixBusSpec, RadioStationSpec } from './types';

export const DYNAMIC_MIX_BUS_MAP: readonly DynamicMixBusSpec[] = [
  {
    busName: 'Master Bus',
    parentBus: 'Hardware Output',
    defaultLufsTarget: '-24 LUFS (PC) / -16 LUFS (Móvil)',
    sidechainTriggers: 'Limitador True Peak (-1.0 dBTP)',
    duckingBehavior: 'Protección final anti-clipping y modos Nocturno / Auriculares / Altavoz Móvil.',
    voiceLimitMobile: 'Techo global 32 voces reales',
  },
  {
    busName: 'Voice & Dialogue Bus',
    parentBus: 'Master Bus',
    defaultLufsTarget: 'Prioridad #1 (-16 dB relativo)',
    sidechainTriggers: 'Dispara ducking sobre Music, Ambient y CombatSFX (-4 a -8 dB)',
    duckingBehavior: 'Atenuado solo por explosión extrema cercana (<200ms) con recuperación rápida.',
    voiceLimitMobile: '4 voces (Prioridad Absoluta)',
  },
  {
    busName: 'Proximity Voice (SFU)',
    parentBus: 'Voice & Dialogue Bus',
    defaultLufsTarget: 'Balanceado con VO narrativo',
    sidechainTriggers: 'Atenúa Radio del Mundo y Música Exploración al hablar escuadra',
    duckingBehavior: 'Aplica filtrado espacial 3D + efecto VHF opcional a larga distancia.',
    voiceLimitMobile: '6 streams WebRTC/SFU simultáneos',
  },
  {
    busName: 'Weapons & Threats Bus',
    parentBus: 'SFX Bus',
    defaultLufsTarget: 'Prioridad #2 (Transitorios nítidos)',
    sidechainTriggers: 'Comprime brevemente colas largas y música de combate (-3 dB)',
    duckingBehavior: 'Preserva disparos del jugador y alertas enemigas por encima de explosiones lejanas.',
    voiceLimitMobile: '8 voces',
  },
  {
    busName: 'Foley & Interaction Bus',
    parentBus: 'SFX Bus',
    defaultLufsTarget: 'Prioridad #3 (Medio cercano)',
    sidechainTriggers: 'Sub-ducking de pasos propios ante amenazas críticas',
    duckingBehavior: 'Pasos enemigos cercanos escalan +3 dB sobre pasos aliados.',
    voiceLimitMobile: '6 voces',
  },
  {
    busName: 'Vehicles & Vessels Bus',
    parentBus: 'SFX Bus',
    defaultLufsTarget: '-20 dB continuo en cabina',
    sidechainTriggers: 'Cede -6 dB en medias cuando entra Radio del Mundo o Voz',
    duckingBehavior: 'Filtro LP en interior de cabina para proteger claridad vocal.',
    voiceLimitMobile: '4 voces',
  },
  {
    busName: 'Radio & Broadcast Bus',
    parentBus: 'Master Bus',
    defaultLufsTarget: 'EQ banda estrecha 350 Hz–3.6 kHz',
    sidechainTriggers: 'Se atenúa -10 dB o pausa si entra cinemática/diálogo presencial',
    duckingBehavior: 'Modulación realista por estática de distancia/tormenta.',
    voiceLimitMobile: '2 voces',
  },
  {
    busName: 'Music Bus',
    parentBus: 'Master Bus',
    defaultLufsTarget: 'Adaptativo (-28 a -19 LUFS)',
    sidechainTriggers: 'Recibe sidechain desde Voice (-6 dB), Threats (-3 dB) y Radio (-12 dB)',
    duckingBehavior: 'Crossfades suaves y recorte de banda vocal 1.5–3 kHz durante diálogos.',
    voiceLimitMobile: '4 canales (Stems en streaming)',
  },
  {
    busName: 'Ambient & Weather Bus',
    parentBus: 'Master Bus',
    defaultLufsTarget: 'Suelo mínimo -54 dBFS / Máx -22 LUFS',
    sidechainTriggers: 'Recibe ducking desde Voice (-4 dB) y portales de interior (LPF)',
    duckingBehavior: 'Compensación automática según distancia a refugio o temporal activo.',
    voiceLimitMobile: '4 voces (Camas + Spots clave)',
  },
  {
    busName: 'UI & Accessibility Bus',
    parentBus: 'Master Bus',
    defaultLufsTarget: 'Claro sin reverb ni oclusión 3D',
    sidechainTriggers: 'Bypassa filtros ambientales y portales de interior',
    duckingBehavior: 'Mantiene señales de accesibilidad y cues UI audibles bajo cualquier tormenta.',
    voiceLimitMobile: '2 voces',
  },
];

export const RADIO_STATIONS_CATALOG: readonly RadioStationSpec[] = [
  {
    id: 'rad_1448',
    frequencyOrName: 'Frecuencia 144.8 MHz (Socorro y Misterio)',
    factionAffiliation: 'Canal Histórico / Señales del Consorcio y Vigilantes',
    programmingFocus: 'Portadoras encriptadas, llamadas de emergencia grabadas, balizas automáticas de faro y pistas progresivas de la trama central.',
    sonicProcessing: 'Compresión VHF estrecha (400 Hz–3.2 kHz), flutter de propagación marítima y bursts de datos encriptados.',
  },
  {
    id: 'rad_ceuta',
    frequencyOrName: 'Radio Libre Nueva Ceuta (98.4 FM)',
    factionAffiliation: 'Civil · Cofradía de Armadores & Hermandad del Faro',
    programmingFocus: 'Noticias vecinales, avisos sanitarios de la Dra. Elena Soria, dedicatorias nocturnas, música acústica mediterránea y debates sobre racionamiento.',
    sonicProcessing: 'Calidez de emisora artesanal de válvulas con ligera deriva de señal en valles de sierra.',
  },
  {
    id: 'rad_guardia',
    frequencyOrName: 'Boletín Portuario Oficial (103.2 FM)',
    factionAffiliation: 'Guardia del Estrecho',
    programmingFocus: 'Partes meteorológicos marítimos, horarios de aduana en Puerto Bahía, avisos de toque de queda y comunicados formales del Comandante Varga.',
    sonicProcessing: 'Microfonía limpia militar de consola, tono seco y pitido de apertura institucional.',
  },
  {
    id: 'rad_bruma',
    frequencyOrName: 'Frecuencia Pirata de la Bruma (89.1 FM)',
    factionAffiliation: 'Cartel de la Bruma / Contrabandistas',
    programmingFocus: 'Pistas cifradas en clave coloquial sobre rutas libres de patrullas, chistes mordaces, flamenco eléctrico/rock costeño crudo y subastas clandestinas.',
    sonicProcessing: 'Saturación analógica agresiva, transmisor portátil con interferencias de motor diésel.',
  },
  {
    id: 'rad_costa',
    frequencyOrName: 'Archivo Costero & Música de Refugio (106.8 FM)',
    factionAffiliation: 'Neutral · Cultura del Estrecho',
    programmingFocus: 'Selección instrumental acústica, grabaciones históricas previas a 2024 y pistas coleccionables desbloqueadas en temporadas (`Live Ops v1.2.5`).',
    sonicProcessing: 'Alta fidelidad cálida estilo cinta magnética preservada en estudio portátil.',
  },
];

export const AU_CHAPTERS_PART_3: readonly AudioBibleChapter[] = [
  {
    id: 'au_30',
    number: 30,
    code: 'AU-30',
    partId: 'au_part_5_mix_spatial_comms',
    title: 'Sistema de mezcla dinámica',
    ownerRole: 'Technical Audio Director & Audio Director',
    objectives: [
      'Implementar una jerarquía HDR (High Dynamic Range) de 10 buses inteligentes (`DYNAMIC_MIX_BUS_MAP`) que mantenga claridad absoluta independientemente de cuántas explosiones, olas y voces coincidan.',
    ],
    artisticIntent:
      'Simular cómo funciona el oído humano bajo estrés: en lugar de subir todos los volúmenes a la vez, la mezcla enfoca el primer plano dramático y empuja el fondo ligeramente atrás.',
    emotionalIntent:
      'Limpieza cristalina y pegada profesional sin distorsión ni fatiga.',
    mandatoryRules: [
      'Jerarquía de prioridad estricta: 1) Diálogo/Voz y Accesibilidad, 2) Peligro Inmediato/Armas, 3) Movimiento Táctico, 4) Vehículos/Radio, 5) Música, 6) Ambiente Lejano.',
      'Incluir 3 perfiles seleccionables en `SettingsManager`: Cine/Auriculares (Amplio), TV/Altavoces (Balanceado) y Móvil/Noche (Comprimido claro).',
    ],
    qualityStandards: [
      'Cero picos por encima de `-1.0 dBTP` (True Peak Limiter certificado en todos los buses).',
    ],
    gameplayIntegration:
      'Garantiza que las señales de peligro vital nunca queden sepultadas bajo música o motores (`GDB-33`, `GDB-35`).',
    narrativeIntegration:
      'Asegura comprensión 100% del doblaje y emisiones de radio en plena tormenta (`NB-30`, `NB-43`).',
    artIntegration:
      'Análogo auditivo de la legibilidad visual y contraste UI de `AB-08` y `AB-37`.',
    technicalIntegration:
      'Ejecutado en DSP nativo sobre `AudioMixer` / Middleware con snapshots de <0.1ms CPU (`TB-31`).',
    gdbDependencies: ['GDB-33', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-31'],
    abDependencies: ['AB-08', 'AB-37'],
    nbDependencies: ['NB-30', 'NB-43'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Efecto "bombeo" antinatural si los tiempos de ataque/liberación del sidechain son demasiado agresivos.',
    mitigationStrategies: 'Curvas musicales suaves (`Attack 40ms / Release 350ms`) y uso de EQ dinámico en lugar de solo bajar ganancia global.',
    approvalCriteria: [
      'Medición integrada ITU-R BS.1770 en los 3 perfiles de `SettingsManager` durante combate + tormenta + diálogo.',
    ],
    practicalExamples: [
      'Cuando Elena llama por `144.8 MHz` mientras conduces bajo lluvia fuerte, la lluvia y el motor bajan selectivamente entre 800 Hz y 3 kHz dejando su voz nítida sin sensación de apagón falso.',
    ],
    diagramAscii:
      '[Master -24 LUFS / -1dBTP]\n' +
      ' ├── Voice Bus (P1) ──[Sidechain -6dB]──> Music Bus / Ambient Bus\n' +
      ' ├── Proximity SFU (P1) ──[Duck -8dB]──> Radio Bus\n' +
      ' ├── SFX Bus\n' +
      ' │    ├── Weapons & Threats (P2) ──[Transient Duck -3dB]──> Music\n' +
      ' │    ├── Foley & Interaction (P3)\n' +
      ' │    └── Vehicles & Vessels (P4)\n' +
      ' └── UI & Accessibility Bus (Bypass Oclusión/Reverb)',
    crossReferences: ['AU-01', 'AU-02', 'AU-31', 'AU-42', 'AU-44'],
  },
  {
    id: 'au_31',
    number: 31,
    code: 'AU-31',
    partId: 'au_part_5_mix_spatial_comms',
    title: 'Audio espacial 3D',
    ownerRole: 'Audio Systems Architect',
    objectives: [
      'Permitir localización precisa en 360 grados (azimut, elevación aproximada y distancia) compatible con estéreo clásico, auriculares HRTF binaurales y sistemas 5.1/7.1.',
    ],
    artisticIntent:
      'Que cerrar los ojos en un patio te permita señalar con exactitud en qué piso y esquina está recargando un francotirador.',
    emotionalIntent:
      'Presencia física absoluta dentro del mundo abierto.',
    mandatoryRules: [
      'Cada categoría de emisor posee curva personalizada de atenuación por distancia y dispersión (`Spread`): los disparos lejanos se cierran en foco puntual mientras las olas mantienen amplitud abierta.',
      'Modo Binaural/HRTF seleccionable automáticamente en auriculares en PC, Tablet y Móvil.',
    ],
    qualityStandards: [
      'Margen de error medio en pruebas de localización angular de fuentes <= ±12° en plano horizontal.',
    ],
    gameplayIntegration:
      'Ventaja informativa justa en combate táctico y detección de embarcaciones/vehículos en niebla cerrada (`GDB-19`, `GDB-22`, `GDB-33`).',
    narrativeIntegration:
      'Posiciona voces de NPCs y eventos dinámicos con coherencia física real (`NB-24`, `NB-32`).',
    artIntegration:
      'Coincide exactamente con marcadores diegéticos y dirección de mirada (`AB-40`, `AB-41`).',
    technicalIntegration:
      'Posición de oyente híbrida (`Camera Position` para rotación + `Player Character` para distancia de atenuación en 3ª persona `TB-31`).',
    gdbDependencies: ['GDB-19', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-27', 'TB-31'],
    abDependencies: ['AB-40', 'AB-41'],
    nbDependencies: ['NB-24', 'NB-32'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0'],
    risks: 'Error típico de cámara en tercera persona donde sonidos tras la espalda del personaje se escuchan delante por estar detrás de la cámara.',
    mitigationStrategies: 'Listener dividido obligatorio: atenuación calculada desde la cabeza del avatar y paneo/orientación desde la cámara.',
    approvalCriteria: [
      'Test de localización 360° con ojos cerrados en 3ª persona superado por QA de Audio.',
    ],
    practicalExamples: [
      'Al girar la cámara sobre cubierta en la niebla, el tintineo de una boya a babor mantiene exactamente su ángulo relativo mientras la distancia se mide desde el propio timón.',
    ],
    crossReferences: ['AU-26', 'AU-27', 'AU-32', 'AU-33'],
  },
  {
    id: 'au_32',
    number: 32,
    code: 'AU-32',
    partId: 'au_part_5_mix_spatial_comms',
    title: 'Oclusión, reflexión y reverberación',
    ownerRole: 'Technical Audio Director',
    objectives: [
      'Simular acústica geométrica creíble (paredes bloqueando agudos, sonidos rodeando esquinas en callejones, eco diferenciado en muelles, bosques y cuevas) dentro de presupuestos estrictos multiplataforma.',
    ],
    artisticIntent:
      'Los materiales reales del Estrecho (cal gruesa, chapa fina, agua reflectante, pino absorbente) moldean cada sonido emitido.',
    emotionalIntent:
      'Inmersión física que distingue al instante un disparo tras muro de ladrillo de uno al otro lado de una lona.',
    mandatoryRules: [
      'En PC se ejecuta trazado de rayos acústicos ligero (hasta 16 rayos/frame distribuidos); en Tablets/Móviles se usa propagación por portales + raycast directo amortiguado (<0.5ms CPU).',
      'Diferenciar grosor/material al ocluir: muro de hormigón (`-14 dB / LPF 600 Hz`) vs chapa/madera (`-7 dB / LPF 1.8 kHz`).',
    ],
    qualityStandards: [
      'Cero saltos bruscos de oclusión al moverse tras pilares delgados (`Smoothing Window 120ms`).',
    ],
    gameplayIntegration:
      'Informa de cobertura sólida vs blanda y advierte enemigos acercándose por esquinas de pasillo mediante difracción acústica (`GDB-18`, `GDB-22`).',
    narrativeIntegration:
      'Da gravedad íntima a conversaciones tras puertas o en túneles del Peñón (`NB-10`, `NB-26`).',
    artIntegration:
      'Clasificación de materiales acústicos vinculada al catálogo físico/PBR de `AB-09` y `AB-10`.',
    technicalIntegration:
      'Sistema escalable por tier gráfico/CPU conforme a `TB-28`, `TB-29`, `TB-30` y `TB-31`.',
    gdbDependencies: ['GDB-18', 'GDB-22', 'GDB-33'],
    tbDependencies: ['TB-28', 'TB-29', 'TB-30', 'TB-31'],
    abDependencies: ['AB-09', 'AB-10', 'AB-34'],
    nbDependencies: ['NB-10', 'NB-26'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-AB-1.0'],
    risks: 'Pérdida de framerate en teléfonos de gama media si cada bala o paso lanza múltiples raycasts síncronos.',
    mitigationStrategies: 'Presupuesto fijo escalonado (`Ray Budget`) y caché espacial temporal de oclusión por emisor activo (`AU-44`).',
    approvalCriteria: [
      'Perfilado CPU de oclusión <= 0.8ms en PC y <= 0.4ms en móvil objetivo.',
    ],
    practicalExamples: [
      'Un Corredor gritando detrás de un contenedor de acero en Puerto Bahía suena apagado en agudos hasta que dobla la esquina, momento en que la difracción abre progresivamente el brillo de su voz.',
    ],
    crossReferences: ['AU-23', 'AU-31', 'AU-42', 'AU-44'],
  },
  {
    id: 'au_33',
    number: 33,
    code: 'AU-33',
    partId: 'au_part_5_mix_spatial_comms',
    title: 'Chat de proximidad con posicionamiento espacial',
    ownerRole: 'Audio Systems Architect & Multiplayer Lead',
    objectives: [
      'Integrar el chat de voz de proximidad (`GDB-32`, `TB-33`) directamente en la física acústica 3D del Estrecho para cooperación táctica, encuentros diplomáticos y rol emergente.',
    ],
    artisticIntent:
      'La voz de un compañero o desconocido se comporta igual que cualquier otro sonido físico del mundo: eco en hangares, amortiguamiento tras puertas cerradas y paso automático a radio VHF cuando te alejas más allá de 45 metros.',
    emotionalIntent:
      'Realismo electrizante al escuchar a otro operador susurrando en la niebla o pidiendo ayuda por radio desde la costa opuesta.',
    mandatoryRules: [
      'Rango físico directo de 0 a 45 metros (con atenuación y oclusión real); más allá de 45m, si pertenecen a la misma escuadra o canal VHF sintonizado, conmuta suavemente a filtro de radio con ruido de distancia.',
      'Controles obligatorios accesibles: Pulsador de Susurro/Normal/Grito, Push-to-Talk vs Detección de Voz, Silencio inmediato individual/global y filtro anti-toxicidad.',
    ],
    qualityStandards: [
      'Latencia vidrio-a-vidrio <= 120ms vía SFU (`TB-33`) con cancelación de eco (`AEC`) y supresión de ruido de fondo activas en móviles.',
    ],
    gameplayIntegration:
      'En zonas de riesgo/PvP, hablar fuerte cerca de enemigos o Afectados genera alerta sonora detectable (`GDB-31`, `GDB-32`).',
    narrativeIntegration:
      'Materializa la identidad ficcional de operadores comunicándose en frecuencias compartidas (`NB-35`, `NB-36`).',
    artIntegration:
      'Animación discreta labial y micro-indicador visual no intrusivo en cabeza/HUD (`AB-37`, `AB-40`).',
    technicalIntegration:
      'Ingesta de streams Opus desde SFU hacia canales 3D espaciales del mixer (`TB-32`, `TB-33`).',
    gdbDependencies: ['GDB-30', 'GDB-31', 'GDB-32', 'GDB-33', 'GDB-35'],
    tbDependencies: ['TB-31', 'TB-32', 'TB-33'],
    abDependencies: ['AB-37', 'AB-40'],
    nbDependencies: ['NB-35', 'NB-36'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'PE-GDB-1.0', 'Trust & Safety'],
    risks: 'Eco de altavoces en teléfonos o sobrecarga de red al coincidir 25 jugadores en Puerto Bahía.',
    mitigationStrategies: 'AEC por hardware en iOS/Android y tope duro SFU de los 6 hablantes más cercanos/escuadra (`TB-33`).',
    approvalCriteria: [
      'Pruebas cross-play PC-Tablet-Móvil con 12 jugadores cercanos verificando oclusión 3D, conmutación VHF y 0 eco.',
    ],
    practicalExamples: [
      'Tu amigo entra dentro de una nave industrial mientras tú vigilas fuera: su voz coge inmediatamente el eco metálico del hangar desde la puerta entreabierta.',
    ],
    crossReferences: ['AU-30', 'AU-31', 'AU-32', 'AU-41'],
  },
  {
    id: 'au_34',
    number: 34,
    code: 'AU-34',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Radio del mundo',
    ownerRole: 'Audio Director & Dialogue Director',
    objectives: [
      'Convertir la red radiofónica (`RADIO_STATIONS_CATALOG`) en un sistema vivo accesible tanto en receptores físicos de refugios/muelles como desde vehículos, lanchas y radio portátil.',
    ],
    artisticIntent:
      'Sensación tangible de sintonizar ondas reales sobre el agua: desvanecimiento selectivo, interferencia eléctrica durante tormentas solares o temporales y solapamiento breve entre canales adyacentes al mover el dial.',
    emotionalIntent:
      'Compañía humana en travesías solitarias y conexión permanente con el pulso político del Estrecho.',
    mandatoryRules: [
      'La `Frecuencia 144.8 MHz` permanece fiel al canon de `DataManager` (`lore_03`) y `NB-30` como canal histórico de socorro y misterio.',
      'Cambio de frecuencia acompañado de barrido corto auténtico de estática analógica.',
    ],
    qualityStandards: [
      'Sincronía en tiempo de reloj mundial: en multijugador cooperativo, todos los pasajeros del mismo coche o barco escuchan la misma emisión simultáneamente.',
    ],
    gameplayIntegration:
      'Permite recibir alertas de clima, cambios económicos y eventos mundiales mientras exploras sin abrir menús (`GDB-29`, `GDB-33`).',
    narrativeIntegration:
      'Canal estructural definido en `NB-30` con dos lecturas opuestas de cada noticia mayor.',
    artIntegration:
      'Dial físico analógico en salpicaderos, barcos y receptores de refugio (`AB-31`, `AB-32`, `AB-34`).',
    technicalIntegration:
      'Planificador sincronizado por seed/servidor conectado a eventos `EventBus` (`TB-10`, `TB-31`, `TB-38`).',
    gdbDependencies: ['GDB-19', 'GDB-29', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-31', 'TB-32', 'TB-38'],
    abDependencies: ['AB-31', 'AB-32', 'AB-34'],
    nbDependencies: ['NB-29', 'NB-30', 'NB-31'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Live Ops v1.2.5'],
    risks: 'Interrumpir líneas importantes de radio por un cambio breve de clima o colisión menor.',
    mitigationStrategies: 'Buffer de recuperación: si un diálogo presencial corta un boletín importante, este puede consultarse en el historial del Códice.',
    approvalCriteria: [
      'Sincronía verificada entre dos jugadores dentro del mismo vehículo sintonizando las 5 emisoras.',
    ],
    practicalExamples: [
      'Durante `Temporal de Levante`, al navegar mar adentro, la música de la 98.4 FM pierde claridad entre chasquidos atmosféricos dando mayor urgencia al parte náutico.',
    ],
    crossReferences: ['AU-35', 'AU-36', 'AU-38', 'AU-48'],
  },
  {
    id: 'au_35',
    number: 35,
    code: 'AU-35',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Emisoras musicales',
    ownerRole: 'Music Director & Live Ops Audio Lead',
    objectives: [
      'Componer y licenciar piezas musicales originales diegéticas para `Radio Libre Nueva Ceuta`, `Frecuencia Pirata de la Bruma`, `Archivo Costero` y los reproductores personales de refugio.',
    ],
    artisticIntent:
      'Música "escrita e interpretada dentro del mundo": cantautores acústicos locales, piezas instrumentales costeras, grabaciones de vinilo recuperadas previas a 2024 y rock alternativo seco sin estridencias.',
    emotionalIntent:
      'Aportar identidad cultural auténtica, humor resiliente y nostalgia cálida sin chocar con la banda sonora original.',
    mandatoryRules: [
      '100% libre de problemas de copyright para streamers/creadores de contenido: toda música de emisoras cuenta con derechos propios completos o modo "Streamer Safe" garantizado (`AU-41`).',
    ],
    qualityStandards: [
      'Mínimo 35 pistas únicas en lanzamiento repartidas por emisora, ampliables cada temporada vía `Live Ops v1.2.5`.',
    ],
    gameplayIntegration:
      'Vinculado a la categoría de tienda `Música para Refugios` y dial vehicular/naval (`GDB-18`, `GDB-39`).',
    narrativeIntegration:
      'Las letras reflejan sutilmente el mundo del Estrecho sin mencionar mecánicas artificiales (`NB-30`, `NB-37`).',
    artIntegration:
      'Carátulas y cassettes coleccionables diseñados con el estilo editorial de `AB-35` y `AB-38`.',
    technicalIntegration:
      'Streaming optimizado `Voris/Opus 96–128 kbps` con descarga progresiva en móvil (`TB-31`, `TB-38`).',
    gdbDependencies: ['GDB-18', 'GDB-33', 'GDB-39'],
    tbDependencies: ['TB-31', 'TB-38'],
    abDependencies: ['AB-35', 'AB-38'],
    nbDependencies: ['NB-30', 'NB-37', 'NB-38'],
    affectedBiblesOnChange: ['Live Ops v1.2.5', 'Legal/Streaming'],
    risks: 'Reclamaciones DMCA en directos de Twitch/YouTube si se licencian canciones comerciales mal acotadas.',
    mitigationStrategies: 'Producción 100% in-house / licencia perpetua mundial libre de Content-ID para todo el catálogo.',
    approvalCriteria: [
      'Certificación legal de 0 strikes DMCA y verificación de contraste limpio entre emisoras.',
    ],
    practicalExamples: [
      'Mientras reparas una valla en tu refugio al anochecer, la emisora 106.8 FM pincha una guitarra instrumental grabada en cinta con leve crepitar cálido.',
    ],
    crossReferences: ['AU-14', 'AU-15', 'AU-34', 'AU-36'],
  },
  {
    id: 'au_36',
    number: 36,
    code: 'AU-36',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Noticias y boletines',
    ownerRole: 'Dialogue Director & Live Ops Narrative Lead',
    objectives: [
      'Producir cuñas breves de noticias dinámicas que reaccionan a misiones principales completadas, cambios de precios en puertos y eventos mundiales.',
    ],
    artisticIntent:
      'Locutores con personalidad editorial opuesta: la prudencia cívica de Nueva Ceuta, la frialdad burocrática de la Guardia y el sarcasmo callejero del Cartel.',
    emotionalIntent:
      'Confirmar al jugador que sus actos trascendieron la pantalla local y resonaron en ambas orillas.',
    mandatoryRules: [
      'Regla de caducidad y cooldown: ninguna noticia de misión antigua se repite tras cambiar de Acto o pasados 45 minutos en la misma sesión.',
      'Duración máxima de boletín: 15–28 segundos.',
    ],
    qualityStandards: [
      'Procesado idéntico al carácter técnico de cada emisora (`RADIO_STATIONS_CATALOG`) + separación musical de jingle de 2 segundos.',
    ],
    gameplayIntegration:
      'Anuncia escaseces/excedentes económicos reales de `FactionEconomyManager` y ventanas de eventos de `LiveOpsManager` (`GDB-14`, `GDB-29`).',
    narrativeIntegration:
      'Ejecuta en audio las noticias y tablones de `NB-30` y `NB-31`.',
    artIntegration:
      'Reforzado por carteles y portadas visuales actualizadas en puertos (`AB-36`).',
    technicalIntegration:
      'Ensamblado modular (`Jingle + Titular + Contexto`) disparado por `EventBus` (`TB-10`, `TB-31`, `TB-38`).',
    gdbDependencies: ['GDB-14', 'GDB-29', 'GDB-33'],
    tbDependencies: ['TB-10', 'TB-31', 'TB-38'],
    abDependencies: ['AB-36'],
    nbDependencies: ['NB-30', 'NB-31', 'NB-37'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Localization', 'Live Ops v1.2.5'],
    risks: 'Desfase entre el titular leído en radio y el estado económico real del servidor/sesión.',
    mitigationStrategies: 'Validación previa de estado (`Precondition Check`) justo antes de lanzar la cola del boletín.',
    approvalCriteria: [
      'Pruebas integradas verificando que cada uno de los 8 eventos mundiales y 5 cierres de Acto disparan boletín correcto.',
    ],
    practicalExamples: [
      'Al activar el evento `Festival del Puerto`, la 103.2 FM abre con el aviso oficial de suspensión de tasas en Muelle 2 seguido por el comentario irónico en la 89.1 FM.',
    ],
    crossReferences: ['AU-34', 'AU-35', 'AU-37', 'AU-48'],
  },
  {
    id: 'au_37',
    number: 37,
    code: 'AU-37',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Doblaje',
    ownerRole: 'Dialogue Director & Voice Director',
    objectives: [
      'Planificar, grabar, editar y localizar todas las voces del juego (Español origen + Inglés + idiomas adicionales priorizados) manteniendo paridad emocional, sincronía y calidad técnica homogénea.',
    ],
    artisticIntent:
      'Respetar la identidad original mediterránea en la versión española y conservar el realismo seco sin exageraciones en la adaptación inglesa y demás idiomas.',
    emotionalIntent:
      'Autenticidad humana sin voces de "locutor de anuncio".',
    mandatoryRules: [
      'Grabar en cadena única calibrada (`Neumann U87 / MKH 416` o equivalente de estudio certificado, 24-bit / 48 kHz WAV mono seco sin reverberación añadida).',
      'Toda localización debe respetar holgura de duración para no cortar animaciones ni líneas de radio (`NB-40`).',
    ],
    qualityStandards: [
      'Suelo de ruido <= -65 dBFS, normalización RMS uniforme por perfil de volumen y cero sibilancias agresivas o plosives.',
    ],
    gameplayIntegration:
      'Voces de combate, avisos tácticos de aliados y misiones claras incluso en acción intensa (`GDB-23`, `GDB-33`).',
    narrativeIntegration:
      'Cumple al 100% los guiones y especificaciones de `NB-40` y `NB-43`.',
    artIntegration:
      'Generación precisa de curvas de lip-sync y expresión facial para `AB-26` y `AB-40`.',
    technicalIntegration:
      'Compresión adaptada por idioma y streaming bajo demanda para no multiplicar el tamaño del paquete móvil (`TB-15`, `TB-30`, `TB-31`).',
    gdbDependencies: ['GDB-23', 'GDB-33', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-30', 'TB-31'],
    abDependencies: ['AB-26', 'AB-40'],
    nbDependencies: ['NB-29', 'NB-40', 'NB-43'],
    affectedBiblesOnChange: ['Localization', 'PE-TB-1.0', 'PE-NB-1.0'],
    risks: 'Paquetes de idioma gigantes que expulsen la descarga móvil de 4 GB o diferencias de volumen entre tandas grabadas meses aparte.',
    mitigationStrategies: 'Descarga modular por idioma seleccionado + perfil de calibración maestro compartido en cada estudio remoto.',
    approvalCriteria: [
      'Aprobación de lote maestro verificando consistencia tímbrica entre sesiones de Año 0 y sesiones de Live Ops.',
    ],
    practicalExamples: [
      'Las líneas de combate en lluvia de Elena y Varga se graban en toma abierta + toma contenida con el mismo micrófono de cañón para conservar distancia física creíble.',
    ],
    crossReferences: ['AU-38', 'AU-39', 'AU-43', 'AU-44'],
  },
  {
    id: 'au_38',
    number: 38,
    code: 'AU-38',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Dirección de actores de voz',
    ownerRole: 'Voice Director & Narrative Director',
    objectives: [
      'Traducir `NB-43` (Guía para actores de voz) a metodología práctica de dirección en cabina: contexto dramático, niveles de esfuerzo físico y firma acústica única de cada protagonista y antagonista.',
    ],
    artisticIntent:
      'Cada personaje principal posee una cadencia respiratoria, registro y vocabulario físico propio: Elena cálida pero fatigada, Varga preciso y contenido, Darío ágil con sonrisa torcida, Nadia resolutiva.',
    emotionalIntent:
      'Conexión inmediata con el alma de los personajes sin sobreactuación teatral.',
    mandatoryRules: [
      'El Voice Director y un representante de Narrativa asisten a toda sesión de elenco principal para responder dudas de relación/pasado (`NB-18`).',
      'Grabación sistemática de 3 estados vocales para NPCs de acción: Reposo/Refugio, Alerta/Susurro y Esfuerzo/Combate.',
    ],
    qualityStandards: [
      'Hoja de sesión previa con contexto de escena, mapa emocional y referencia sonora del entorno donde ocurre el diálogo.',
    ],
    gameplayIntegration:
      'La variación de esfuerzo vocal refleja salud baja, cansancio (`PlayerManager`) y estado de alerta enemiga (`GDB-11`, `GDB-22`).',
    narrativeIntegration:
      'Encarna directamente las directrices de actuación de `NB-15`, `NB-17`, `NB-42` y `NB-43`.',
    artIntegration:
      'Acoplado a las micro-expresiones y lenguaje corporal de `AB-40` (`NB-42`).',
    technicalIntegration:
      'Etiquetado estricto en metadatos (`Intensity_Low/Mid/High`, `Environment_Open/Radio`) para selección automática en runtime (`TB-17`, `TB-31`).',
    gdbDependencies: ['GDB-11', 'GDB-22', 'GDB-23'],
    tbDependencies: ['TB-17', 'TB-31'],
    abDependencies: ['AB-26', 'AB-40'],
    nbDependencies: ['NB-15', 'NB-17', 'NB-18', 'NB-42', 'NB-43'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'Localization'],
    risks: 'Lectura plana sin saber a qué distancia está el interlocutor ni el ruido de viento real de la escena.',
    mitigationStrategies: 'Reproducción de guía ambiental en auriculares del actor (sin sangrar al micro) cuando la escena ocurre en tormenta o cubierta.',
    approvalCriteria: [
      'Casting y primeras sesiones piloto validadas en motor con cámara real antes de grabar diálogos masivos.',
    ],
    practicalExamples: [
      'Antes de grabar la confrontación de `M-28`, el actor de Mateo Varga escucha el ambiente frío del despacho portuario y realiza la toma a baja intensidad sin gritar, respetando el subtexto de `NB-42`.',
    ],
    crossReferences: ['AU-37', 'AU-39', 'AU-45'],
  },
  {
    id: 'au_39',
    number: 39,
    code: 'AU-39',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Conversaciones dinámicas entre NPC',
    ownerRole: 'Dialogue Director & AI Audio Lead',
    objectives: [
      'Implementar técnicamente la reproducción natural, espacializada y no saturada de conversaciones ambientales entre NPCs y barks tácticos (`NB-32`).',
    ],
    artisticIntent:
      'Voces que se cruzan con pausas humanas creíbles, pequeñas muletillas, miradas mutuas y reacción física si un jugador se acerca demasiado o dispara.',
    emotionalIntent:
      'Sentir comunidades vivas que hablan entre ellas sobre sus problemas reales, no autómatas recitando frases sueltas.',
    mandatoryRules: [
      'Límite duro de 1 conversación ambiental audible en un radio de 20 metros (`NB-32`).',
      'Si el jugador inicia combate o corre cerca, la conversación se interrumpe con un "corte natural de alerta" ("¿Oíste eso?" / silencio seco) en lugar de seguir hablando como si nada pasara.',
    ],
    qualityStandards: [
      'Sistema de turno modular sin huecos mecánicos de 2 segundos entre réplica A y réplica B.',
    ],
    gameplayIntegration:
      'Revela chismes útiles sobre comercio, patrullas y atajos mientras escuchas con discreción (`GDB-09`, `GDB-23`).',
    narrativeIntegration:
      'Ejecuta en motor toda la especificación literaria de `NB-32`.',
    artIntegration:
      'Sincronizado con gestos cotidianos y contacto visual IK de `AB-27` y `AB-40`.',
    technicalIntegration:
      'Coordinador de turnos en `AIManager` + `AudioManager` con pool reducido de voces virtuales (`TB-16`, `TB-17`, `TB-31`).',
    gdbDependencies: ['GDB-09', 'GDB-23', 'GDB-33'],
    tbDependencies: ['TB-16', 'TB-17', 'TB-31'],
    abDependencies: ['AB-27', 'AB-40'],
    nbDependencies: ['NB-16', 'NB-32'],
    affectedBiblesOnChange: ['PE-NB-1.0', 'PE-TB-1.0'],
    risks: 'Voces duplicadas cuando dos guardias cercanos comparten exactamente el mismo timbre de actor.',
    mitigationStrategies: 'Asignación exclusiva de perfiles vocales dentro de un radio de 40 metros por el gestor de spawns.',
    approvalCriteria: [
      'Paseo por mercado de Nueva Ceuta confirmando interrupciones naturales, cero solapamiento y cero voces repetidas juntas.',
    ],
    practicalExamples: [
      'Dos operarios discuten sobre el precio del gasóleo en el muelle; al pasar con una camioneta cerca, suben brevemente la voz sobre el motor y pausan mirando el vehículo.',
    ],
    crossReferences: ['AU-16', 'AU-32', 'AU-37', 'AU-38'],
  },
  {
    id: 'au_40',
    number: 40,
    code: 'AU-40',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Audio de interfaz (UI/UX)',
    ownerRole: 'Principal Sound Designer & UI Audio Lead',
    objectives: [
      'Diseñar una familia cohesiva de sonidos de interfaz que armonice con la estética editorial-táctil de `AB-37` y los cues fundacionales ya implementados en `AudioManager` (`hover`, `confirm`, `back`, `save`, `error`).',
    ],
    artisticIntent:
      'Inspiración táctil en mecanismos analógicos de precisión: latón apagado, clic de interruptor de consola naval, papel grueso de carta náutica y armónicos cálidos contenidos.',
    emotionalIntent:
      'Transmitir solidez, elegancia sobria y calma operativa incluso al navegar tablas complejas o inventarios.',
    mandatoryRules: [
      'Cero pitidos láser futuristas ni sonidos agudos chirriantes de videojuego arcade.',
      'Mantener compatibilidad exacta con los 5 cues clave (`hover`, `confirm`, `back`, `save`, `error`) y los cues de recompensa (`quest`, `loot`) definidos en `AudioManager.ts`.',
      'En pantallas táctiles (Tablets y Móviles), suprimir el sonido `hover` ya que no existe puntero flotante continuo (`GDB-34`).',
    ],
    qualityStandards: [
      'Duración máxima de cues de navegación estándar <= 90ms; envolvente limpia sin clics de corte.',
    ],
    gameplayIntegration:
      'Aporta confirmación inmediata sin mirar el botón al equipar armas, guardar partida o confirmar compra/trueque (`GDB-15`, `GDB-34`).',
    narrativeIntegration:
      'Usa acentos suaves tipo radio/carta náutica al abrir el Códice o el registro de misiones (`NB-28`, `NB-30`).',
    artIntegration:
      'Sincronizado en velocidad y tono sobrio con micro-transiciones UI de `AB-37` y `AB-38`.',
    technicalIntegration:
      'Residente 100% en memoria RAM sin compresión lenta en `UI & Accessibility Bus` (`TB-25`, `TB-31`).',
    gdbDependencies: ['GDB-15', 'GDB-33', 'GDB-34'],
    tbDependencies: ['TB-25', 'TB-31'],
    abDependencies: ['AB-37', 'AB-38'],
    nbDependencies: ['NB-28', 'NB-30'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0'],
    risks: 'Fatiga por repetición aguda al recorrer listas largas con teclado/mando.',
    mitigationStrategies: 'Alternancia sutil de 3 micro-variaciones apagadas en `hover` con ganancia muy baja (`-24 dB`).',
    approvalCriteria: [
      'Pruebas de navegación en PC (ratón + mando), Tablet y Móvil táctil verificando respuesta instantánea y limpia.',
    ],
    practicalExamples: [
      'El cue `save` suena como una tríada breve cálida resonando sobre una caja metálica apagada, confirmando serenamente que el progreso se ha guardado.',
    ],
    crossReferences: ['AU-04', 'AU-25', 'AU-41'],
  },
  {
    id: 'au_41',
    number: 41,
    code: 'AU-41',
    partId: 'au_part_6_radio_voice_ui',
    title: 'Señales sonoras para accesibilidad',
    ownerRole: 'Audio Director & Accessibility Lead',
    objectives: [
      'Cumplir la norma "El sonido debe ser accesible para todos los jugadores" y los estándares de `GDB-35` y `AB-47` tanto para personas con pérdida auditiva como para jugadores con baja visión.',
    ],
    artisticIntent:
      'Diseñar señales sonoras inequívocas por timbre y patrón rítmico (no solo por volumen) más una traducción visual opcional de cada evento sonoro crítico.',
    emotionalIntent:
      'Inclusión plena y digna sin obligar a activar modos "feos" o molestos.',
    mandatoryRules: [
      'Modo Radar/Visualizador Acústico Opcional (`Visual Sound Cues`): traduce pasos enemigos, dirección de disparos, bocinas y alertas de radio en indicadores direccionales limpios de `AB-47`.',
      'Subtítulos avanzados configurables: tamaño, opacidad, identificación de hablante y descripción de sonidos ambientales narrativos (`[Sirena lejana de niebla]`).',
      'Alternancia Mono Downmix real, reducción de zumbidos agudos (`Tinnitus Filter` / corte configurable 6–10 kHz), y modo "Streamer Safe" para música.',
    ],
    qualityStandards: [
      'Cumplimiento estricto de pautas Xbox Accessibility Guidelines (XAG) y `GDB-35` en controles de audio.',
    ],
    gameplayIntegration:
      'Permite jugar competitiva y cooperativamente en igualdad de condiciones sin depender exclusivamente del oído ni sufrir saturación sensorial (`GDB-35`).',
    narrativeIntegration:
      'Asegura acceso completo a grabaciones (`NB-29`), radio (`NB-30`) y diálogos ambientales (`NB-32`) vía subtítulos.',
    artIntegration:
      'Emparejado con tipografía escalable y señalética de alto contraste de `AB-39` y `AB-47`.',
    technicalIntegration:
      'Preferencias persistidas en `SettingsManager` (`monoAudio`, `tinnitusFilter`, `visualAudioCues`, `subtitleScale` `TB-15`, `TB-31`).',
    gdbDependencies: ['GDB-33', 'GDB-35'],
    tbDependencies: ['TB-15', 'TB-31'],
    abDependencies: ['AB-37', 'AB-39', 'AB-47'],
    nbDependencies: ['NB-29', 'NB-30', 'NB-32', 'NB-40'],
    affectedBiblesOnChange: ['PE-GDB-1.0', 'PE-AB-1.0', 'QA Bible'],
    risks: 'Desincronizar subtítulos descriptivos con el estado real del sonido en multijugador.',
    mitigationStrategies: 'Disparar el subtítulo/indicador visual desde el mismo evento de emisión acústica que lanza el clip de audio.',
    approvalCriteria: [
      'Validación jugando una incursión completa con sonido silenciado (solo pistas visuales/subtítulos) y otra con asistencia auditiva reforzada.',
    ],
    practicalExamples: [
      'Un jugador con hipoacusia unilateral activa `Downmix Mono` + indicadores discretos de origen acústico, leyendo inmediatamente que un disparo provino del sector sudeste.',
    ],
    crossReferences: ['AU-30', 'AU-33', 'AU-40', 'AU-47'],
  },
  {
    id: 'au_42',
    number: 42,
    code: 'AU-42',
    partId: 'au_part_7_optimization_pipeline',
    title: 'Optimización para PC',
    ownerRole: 'Technical Audio Director',
    objectives: [
      'Exprimir al máximo el hardware de escritorio (`TB-28`) ofreciendo fidelidad espacial completa, trazado acústico rico y 96–128 voces físicas simultáneas dentro de presupuestos estables.',
    ],
    artisticIntent:
      'Aprovechar la reserva de CPU/RAM en PC para reflejar cada rebote en acantilados, capas musicales completas y muestras sin compresión excesiva.',
    emotionalIntent:
      'Inmersión de referencia en auriculares de estudio o altavoces envolventes.',
    mandatoryRules: [
      'Presupuesto objetivo en PC: <= 14% de 1 hilo dedicado de audio (asíncrono en Audio Thread), RAM residente <= 320 MB y 96–128 voces físicas máximas.',
      'Soporte nativo para Estéreo, Auriculares Binaurales (HRTF) y 5.1/7.1 Surround.',
    ],
    qualityStandards: [
      'Cero micro-stuttering por carga síncrona de audio (`Streaming Async Preload`).',
    ],
    gameplayIntegration:
      'Máxima precisión de alcance espacial en combates largos y temporales marinos (`GDB-22`, `GDB-33`).',
    narrativeIntegration:
      'Calidad íntegra en diálogos, grabaciones y música narrativa (`NB-29`, `NB-43`).',
    artIntegration:
      'Complementa la fidelidad visual Ultra/Alta de `AB-44` y `AB-45`.',
    technicalIntegration:
      'Alineado exactamente con los presupuestos PC de `TB-28` y memoria de `TB-30`/`TB-31`.',
    gdbDependencies: ['GDB-33', 'GDB-34'],
    tbDependencies: ['TB-28', 'TB-30', 'TB-31'],
    abDependencies: ['AB-44', 'AB-45'],
    nbDependencies: ['NB-29', 'NB-43'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    risks: 'Desperdiciar RAM cargando en memoria pistas largas que deberían ir en streaming.',
    mitigationStrategies: 'Regla estricta: todo clip > 8 segundos va en modo `Streaming` salvo disparos críticos y UI.',
    approvalCriteria: [
      'Captura en Unity Profiler bajo combate masivo en Puerto Bahía cumpliendo CPU/RAM de `TB-28`.',
    ],
    practicalExamples: [
      'Las colas ambientales de disparos en PC usan convolución ligera real de muelle/túnel mientras la música fluye en stems 48 kHz desde disco.',
    ],
    crossReferences: ['AU-31', 'AU-32', 'AU-43', 'AU-44'],
  },
  {
    id: 'au_43',
    number: 43,
    code: 'AU-43',
    partId: 'au_part_7_optimization_pipeline',
    title: 'Optimización para Tablets',
    ownerRole: 'Technical Audio Director',
    objectives: [
      'Adaptar mezcla, voces simultáneas y compresión para Tablets (`TB-29`), compensando altavoces estéreo integrados de rango medio frente a auriculares.',
    ],
    artisticIntent:
      'Mantener el alma atmosférica del Estrecho asegurando que ni las voces de diálogo ni el oleaje desaparezcan en altavoces pequeños de chasis fino.',
    emotionalIntent:
      'Experiencia fluida, portátil y sin distorsión por resonancia de altavoz.',
    mandatoryRules: [
      'Presupuesto objetivo en Tablet: <= 64 voces físicas, RAM residente <= 160 MB, tasa de muestreo de mezcla 48 kHz (downsampled DSP si baja de tier térmico).',
      'Detección automática de salida (`Altavoces Integrados` vs `Auriculares`): en altavoces aplica filtro de protección <90 Hz y realce suave de inteligibilidad vocal.',
    ],
    qualityStandards: [
      'Cero saturación térmica tras 60 minutos de juego continuo.',
    ],
    gameplayIntegration:
      'Mantiene respuesta nítida de alertas y UI táctil (`GDB-33`, `GDB-34`).',
    narrativeIntegration:
      'Garantiza claridad de doblaje y radio sin requerir subir el volumen al máximo (`NB-40`).',
    artIntegration:
      'Sincronizado con los presupuestos de Tablet de `AB-45` y `AB-46`.',
    technicalIntegration:
      'Perfiles de calidad escalonados implementados en `TB-29` y `TB-31`.',
    gdbDependencies: ['GDB-33', 'GDB-34'],
    tbDependencies: ['TB-29', 'TB-30', 'TB-31'],
    abDependencies: ['AB-45', 'AB-46'],
    nbDependencies: ['NB-30', 'NB-40'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible'],
    risks: 'Pérdida de graves que haga sonar vacíos los motores diésel o el Temporal de Levante en iPad/Android Tablet.',
    mitigationStrategies: 'Armónicos sintéticos controlados en 150–300 Hz (`Psychoacoustic Bass Enhancement`) cuando detecta altavoz integrado.',
    approvalCriteria: [
      'Pruebas en hardware Tablet real en habitación normal confirmando inteligibilidad al 50% de volumen.',
    ],
    practicalExamples: [
      'Al conectar unos auriculares Bluetooth a la Tablet, el motor conmuta automáticamente del perfil Altavoz al perfil Binaural completo en <200ms.',
    ],
    crossReferences: ['AU-30', 'AU-42', 'AU-44', 'AU-47'],
  },
  {
    id: 'au_44',
    number: 44,
    code: 'AU-44',
    partId: 'au_part_7_optimization_pipeline',
    title: 'Optimización para Teléfonos móviles',
    ownerRole: 'Technical Audio Director & Audio Systems Architect',
    objectives: [
      'Garantizar un sonido digno de AAA en teléfonos móviles (`TB-30`) con un techo duro de 32 voces físicas, RAM <= 85 MB, mínimo consumo de batería y huella de descarga contenida.',
    ],
    artisticIntent:
      'Compensar las limitaciones físicas sin empobrecer la emoción: menos sonidos simultáneos, pero mejor elegidos (`Priority Virtualization`).',
    emotionalIntent:
      'Que jugar en móvil con o sin auriculares se sienta igual de inmersivo e inteligible que en escritorio.',
    mandatoryRules: [
      'Límite estricto en Móvil: máximo 32 voces físicas simultáneas (emisores lejanos pasan a modo `Virtual` sin consumir CPU DSP).',
      'Oclusión optimizada: sustituye raycasts geométricos múltiples por portal único + amortiguamiento sencillo; frecuencia de muestreo interna de banco comprimido (`Opus/Vorbis` Q4–Q6, 24–48 kHz según categoría).',
      'Curva de mezcla específica `Mobile Speaker Profile` para microaltavoz único/estéreo cercano: corte <140 Hz, compresor firme para poder escuchar pasos jugando en transporte público o exterior.',
    ],
    qualityStandards: [
      'Consumo CPU del hilo de audio <= 5% en dispositivos de referencia gama media y peso total de audio base <= 450 MB tras compresión.',
    ],
    gameplayIntegration:
      'Garantiza 0 caídas de framerate en tiroteos móviles y lectura exacta de amenazas (`GDB-33`, `GDB-34`).',
    narrativeIntegration:
      'Conserva 100% intactos los diálogos clave y boletines descargando idiomas bajo demanda (`NB-40`, `AU-37`).',
    artIntegration:
      'Alineado con el presupuesto térmico y de rendimiento móvil de `AB-46` y `TB-30`.',
    technicalIntegration:
      'Ejecución estricta del presupuesto de voces, culling y compresión de `TB-30` y `TB-31`.',
    gdbDependencies: ['GDB-33', 'GDB-34', 'GDB-35'],
    tbDependencies: ['TB-30', 'TB-31', 'TB-33'],
    abDependencies: ['AB-46'],
    nbDependencies: ['NB-40', 'NB-43'],
    affectedBiblesOnChange: ['PE-TB-1.0', 'QA Bible', 'Production Bible'],
    risks: 'Que la música o lluvia constante expulse del límite de 32 voces a un disparo o paso enemigo mortal.',
    mitigationStrategies: 'Reserva de canales protegidos (`Protected Slots`): 8 voces reservadas exclusivamente para Voz, Combate y Amenazas cercanas.',
    approvalCriteria: [
      'Benchmark de 45 minutos en teléfono móvil gama media sin thermal throttling ni cortes de sonido.',
    ],
    practicalExamples: [
      'En móvil dentro de Puerto Bahía, de 18 emisores ambientales posibles solo suenan físicamente los 3 más cercanos al jugador mientras los 8 slots de peligro/voz quedan siempre garantizados.',
    ],
    crossReferences: ['AU-30', 'AU-32', 'AU-42', 'AU-43', 'AU-46'],
  },
];
