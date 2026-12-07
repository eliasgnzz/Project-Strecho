# PROJECT ESTRECHO — AUDIO BIBLE 1.0 (Biblia Maestra de Identidad Sonora)

**Código oficial:** `PE-AU-1.0` · **Versión:** `1.0` · **Estado:** APROBADO · INTEGRADO EN MASTER INDEX 1.0 (PE-MI-1.0)
**Rango de precedencia:** Precedencia Oficial #5 (Subordinada a GDB #1, TB #2, AB #3 y NB #4)
**Fecha:** 2026-12-04
**Responsables:** Audio Director · Audio Lead · Principal Sound Designer · Music Director · Dialogue Director · Voice Director · Technical Audio Director · Audio Systems Architect

## Filosofía Sonora Fundacional (9 Reglas Inviolables)
1. El sonido cuenta historias.
2. El silencio también comunica.
3. Cada región debe poder reconocerse con los ojos cerrados.
4. Cada facción debe poseer una identidad sonora propia.
5. Cada personaje principal debe tener una firma acústica.
6. El mundo nunca debe sentirse artificialmente silencioso.
7. La música debe acompañar la emoción, nunca sustituirla.
8. El audio debe mejorar la jugabilidad además de la inmersión.
9. El sonido debe ser accesible para todos los jugadores.

## Reglas de Gobernanza del Comité de Biblias
- PRECEDENCIA MASTER INDEX (PE-MI-1.0): Ningún banco de audio, pista musical ni línea de voz puede contradecir las mecánicas de PE-GDB-1.0 (#1), presupuestos CPU/RAM de PE-TB-1.0 (#2), tono realista de PE-AB-1.0 (#3) ni hechos/facciones de PE-NB-1.0 (#4).
- TRAZABILIDAD TOTAL: Cada capítulo (`AU-01`–`AU-50`) declara dependencias exactas con `GDB`, `TB`, `AB` y `NB`, además de su tabla de Biblias afectadas ante cambios.
- COHERENCIA MULTIPLATAFORMA: Toda mezcla, cadena DSP y sistema adaptativo debe validar simultáneamente en monitores de PC/Consola, altavoces estéreo de Tablet y microaltavoces/auriculares de Teléfono Móvil.

## Historial de Revisiones
- **v0.1 – 0.4 (2026-Q1 – Q2) — Technical Audio Director**: Implementación inicial de AudioManager Web Audio en motor base: buses master/music/sfx/voice/ambient y síntesis procedimental de UI/Armas. *(Afecta: PE-TB-1.0, PE-MI-1.0)*
- **v0.8 (2026-Q3) — Audio Director & Music Director**: Integración de frecuencia 144.8 MHz, audio de vehículos terrestres/marítimos, clima Levante y categoría Música para Refugios en Live Ops v1.2.5. *(Afecta: Live Ops v1.2.5, PE-NB-1.0)*
- **v1.0 (2026-12-04) — Audio Director / Audio Systems Architect**: Publicación oficial completa de AUDIO BIBLE 1.0 (`PE-AU-1.0`): 50 capítulos exhaustivos, leitmotivs, 7 facciones, 8 regiones, buses dinámicos, chat espacial, pipeline Unity 6 LTS, 8 ADR-AUD y trazabilidad completa. *(Afecta: PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, QA Bible)*

## Índice Jerárquico (8 Partes · 50 Capítulos)
- **Parte I — Visión, Filosofía e Identidad Acústica** (Capítulos 1–4)
- **Parte II — Dirección Musical, Leitmotivs y Música Adaptativa** (Capítulos 5–15)
- **Parte III — Paisajes Sonoros de Regiones, Mar, Fauna e Interiores** (Capítulos 16–24)
- **Parte IV — Interacción, Foley, Armas, Vehículos y Embarcaciones** (Capítulos 25–29)
- **Parte V — Mezcla Dinámica, Audio 3D, Acústica y Chat Espacial** (Capítulos 30–33)
- **Parte VI — Radio del Mundo, Doblaje, NPCs, UI y Accesibilidad** (Capítulos 34–41)
- **Parte VII — Optimización Multiplataforma, Pipeline, Unity 6 y QA** (Capítulos 42–47)
- **Parte VIII — Evolución 5 Años, ADRs, Trazabilidad y Glosario** (Capítulos 48–50)

## Leitmotivs Musicales (6)
| Código | Sujeto | Centro Tonal | Instrumentación | Arco Emocional | Variaciones Adaptativas |
|---|---|---|---|---|---|
| `MOT-01` | Tema Principal del Estrecho ("Horizonte Salino") | Re menor dórico (Dorian) | Guitarra acústica española con cuerdas de nailon apagadas, violonchelo solista con arco cercano, laúd mediterráneo y dron analógico cálido. | De la soledad de las dos orillas separadas por la niebla hacia una melancolía resiliente y luminosa. | Solo guitarra íntima al amanecer; orquestación completa en el clímax de M-49 y Epílogo M-50. |
| `MOT-02` | Hermandad del Faro & Dra. Elena Soria | Sol mayor con novena añadida (sus2/add9) | Piano fieltro íntimo, clarinete bajo cálido y armónicos de viola. | Calidez humana fatigada, esperanza clínica en medio del racionamiento. | Motivo de 4 notas ascendentes usado en dispensarios, refugios seguros y escenas médicas de Elena. |
| `MOT-03` | Guardia del Estrecho & Comandante Mateo Varga | Do menor severo (C minor) | Contrabajos en staccato medido, timbal apagado, metales graves con sordina y tic metálico de reloj naval. | Orden férreo, peso burocrático y aislamiento del deber bajo presión. | Pulso lento marcial en controles portuarios; tensión percusiva opresiva en purgas o bloqueos. |
| `MOT-04` | Cartel de la Bruma & Darío Benítez | Mi menor frigio (Phrygian) | Mandola metálica raspada, bajo eléctrico fretless, percusión de bidones/madera y armónica seca. | Astucia callejera, peligro imprevisible y melancolía del contrabandista atrapado. | Groove sincopado en mercados negros y puentes; tensión fría en emboscadas sobre niebla. |
| `MOT-05` | Misterio 144.8 MHz & Dr. Tomás Galván | Atonalidad modal suspendida + pulso sinusoidal de radio VHF | Sintetizador modular filtrado en banda estrecha, cristalófono, arpa preparada y eco de sonar marino. | Intriga fría, desconfianza científica y revelación de verdades ocultas bajo el mar. | Se entreteje sutilmente cada vez que el jugador descifra cajas negras o entra en búnkeres del Consorcio. |
| `MOT-06` | La Naturaleza del Estrecho (Levante y Sierra) | La menor eólico | Flauta de caña grave, percusión de marco (pandero/bendir), cuerdas en sul tasto aireado. | Grandeza indómita del viento, mareas y bosque frente a la fragilidad humana. | Acompaña travesías largas por Pinar de la Niebla, Islas y temporales sin saturar al viento real. |

## Identidades Sonoras de Facción (7)
| Facción | Paleta Sonora | Percusión y Ritmo | Firma Foley y Radio | Stinger de Combate |
|---|---|---|---|---|
| **Hermandad del Faro** | Acústica cálida: madera, cristal clínico, piano fieltro y balizas mecánicas estables. | Pulsos lentos y regulares (60–72 BPM), nunca agresivos. | Chasquido limpio de radio VHF civil, campanillas de puerta de enfermería y hervidores en refugios. | Acorde grave contenido de chelo + advertencia firme de voz sin histeria. |
| **Guardia del Estrecho** | Acero frío, transmisores militares encriptados, sirenas portuarias lejanas y botas sincronizadas. | Compases binarios estrictos (4/4, 96 BPM) con caja seca. | Beep PTT agudo doble (`roger beep`), crujido de chaleco táctico balístico y megafonía filtrada. | Golpe metálico seco + metales graves descendentes. |
| **Cartel de la Bruma** | Motores fueraborda trucados, cuerdas pulsadas rasposas, vidrio, cadenas y dialecto portuario rápido. | Ritmos irregulares sincopados (5/8 o 7/8 en persecuciones). | Walkies analógicos baratos con ruido de estática y silbidos tácticos entre vigías. | Riff rápido de mandola + impacto de tambor metálico. |
| **Cofradía de Armadores (Nueva Ceuta)** | Campanas de bronce, sirenas de vapor pesquero, madera crujiente de cascos y voces de lonja. | Cadencia de remo y oleaje (6/8 balanceado). | Frecuencia abierta de pescadores con avisos de mareas y pregones de mercado. | Bocina grave de remolcador + trémolo de cuerdas bajas. |
| **Consorcio Técnico del Aeropuerto** | Zumbido eléctrico de radares, turbinas auxiliares, tonos digitales estériles y síntesis limpia. | Polirritmia electrónica mínima tipo metrónomo de laboratorio. | Portadoras digitales encriptadas (`Frecuencia 144.8`) y pitidos de tarjetas de acceso. | Alarma armónica bitonal estéril + subgrave pulsado. |
| **Vigilantes del Peñón (Gibraltar)** | Ecos cavernosos de piedra caliza, compuertas hidráulicas pesadas y metales resonantes. | Compás contenido de guardia subterránea con silencios largos. | Repeticiones de radio rebotadas en túneles con reverberación metálica corta. | Golpe de compuerta hidráulica + acorde grave cerrado. |
| **Hijos de la Sierra** | Agua corriente, viento en pinos, hierro forjado, campanas de ganado lejanas y madera seca. | Percusión orgánica de troncos y pandero lento (64–84 BPM). | Señales por bocina acústica de montaña y radios de onda corta alimentadas por dinamo. | Cuerda tensa de arco + golpe seco de madera y piedra. |

## Paisajes Sonoros Regionales (8)
| Región | Fase | Capas Base | Emisores Puntuales | Carácter Acústico | Firma "Ojos Cerrados" |
|---|---|---|---|---|---|
| **Nueva Ceuta** | Lanzamiento Base | Murmullo humano de plaza, oleaje calmo contra espigón de cal, gaviotas de tejado y toldos ondeando en brisa tibia. | Campanas de iglesia civil, herramientas de carpintería naval, radios en ventanas, agua corriendo en fuentes públicas. | Reverberación corta y viva entre fachadas blancas estrechas (`Slapback callejero 0.6s`). | Calidez vecinal + campana de mercado + gaviota cercana sobre piedra blanca. |
| **Puerto Bahía** | Lanzamiento Base | Zumbido constante de generadores diésel portuarios, crujido grave de grúas pórtico y chapoteo denso bajo muelles metálicos. | Cadenas de estiba, megafonía filtrada de la Guardia, alarmas lentas de descarga, cascos de acero golpeando defensas de goma. | Ecos metálicos largos sobre hormigón abierto y superficies de agua reflejantes (`RT60 1.4–2.1s`). | Bocina grave portuaria + vibración diésel en 70 Hz + estacha tensada. |
| **Gibraltar** | Expansión Anual | Viento alto canalizado sobre acantilado calizo, goteo cavernoso subterráneo y resonancia de compuertas blindadas. | Conductos de ventilación antiguos, repetidores encriptados en galerías, macacos lejanos y ecos de botas en roca. | Doble firma: viento agudo expuesto en cumbre vs cámara caliza densa en túneles (`RT60 2.4s`). | Viento de altura + eco mineral de galería excavada en piedra. |
| **Mar del Estrecho** | Lanzamiento Base | Masa oceánica viva paramétrica (Beaufort 1 a 8), crujido del casco, viento de través y boyas de campana a la deriva. | Estela de proa, sirena de niebla del Faro de Cabo Negro cada 28s, motores fueraborda lejanos. | Horizonte infinito sin reflexiones cercanas; alta atenuación selectiva de agudos a larga distancia. | Campana de boya oscilando con el oleaje + sirena grave de Cabo Negro en la bruma. |
| **Pinar de la Niebla** | Lanzamiento Base | Agujas de pino barridas por brisa húmeda, crujido orgánico de troncos, cigarras de sombra y humedad densa. | Aullidos distantes de lobos (`AIManager`), pisadas de ciervo sobre hojarasca, chasquidos de rama seca, generadores ocultos del Cartel. | Absorción pronunciada de frecuencias medias-altas en espesura + dispersión difusa sin eco metálico. | Susurro de copas de pino + pájaros de alarma cuando se acerca amenaza. |
| **Desguace Este y Puente del Estrecho** | Lanzamiento Base | Viento silbando entre chapas sueltas, cables de acero del puente vibrando como cuerdas gigantes y chispazos eléctricos esporádicos. | Gotas sobre chapa ondulada, perros guardando peajes del Cartel, portones golpeados por ráfagas de Levante. | Reflexiones tempranas brillantes y ásperas de acero galvanizado. | Vibración eólica de cables tensados + golpeteo rítmico de chapa suelta. |
| **Aeropuerto Costero** | Expansión Anual | Viento plano barriendo pistas de asfalto abiertas, giro periódico de radar aéreo y zumbido de balizas de pista. | Hangares metálicos resonantes (`RT60 3.2s`), cintas de equipaje paradas, transformadores del Consorcio Técnico. | Contraste brutal entre exterior abierto plano y cavernosidad masiva dentro de hangares. | Barrido cíclico mecánico de antena radar + silbido limpio sobre pista vacía. |
| **Islas del Estrecho y La Sierra** | Expansión Anual | Islas: resaca en cuevas marinas y viento salino; La Sierra: arroyos de deshielo, viento en roquedales fríos y madera de presa. | Aves marinas de acantilado, esclusas hidroeléctricas, cencerros distantes, motores pequeños de dinamo. | Reflexiones naturales de acantilado costero vs valles de montaña profundos con eco lejano. | Agua viva de embalse/acantilado + pureza acústica alejada de chatarra urbana. |

## Matriz de Buses de Mezcla Dinámica
| Bus | Bus Padre | Target LUFS | Sidechain | Comportamiento Ducking | Límite Móvil |
|---|---|---|---|---|---|
| `Master Bus` | Hardware Output | -24 LUFS (PC) / -16 LUFS (Móvil) | Limitador True Peak (-1.0 dBTP) | Protección final anti-clipping y modos Nocturno / Auriculares / Altavoz Móvil. | Techo global 32 voces reales |
| `Voice & Dialogue Bus` | Master Bus | Prioridad #1 (-16 dB relativo) | Dispara ducking sobre Music, Ambient y CombatSFX (-4 a -8 dB) | Atenuado solo por explosión extrema cercana (<200ms) con recuperación rápida. | 4 voces (Prioridad Absoluta) |
| `Proximity Voice (SFU)` | Voice & Dialogue Bus | Balanceado con VO narrativo | Atenúa Radio del Mundo y Música Exploración al hablar escuadra | Aplica filtrado espacial 3D + efecto VHF opcional a larga distancia. | 6 streams WebRTC/SFU simultáneos |
| `Weapons & Threats Bus` | SFX Bus | Prioridad #2 (Transitorios nítidos) | Comprime brevemente colas largas y música de combate (-3 dB) | Preserva disparos del jugador y alertas enemigas por encima de explosiones lejanas. | 8 voces |
| `Foley & Interaction Bus` | SFX Bus | Prioridad #3 (Medio cercano) | Sub-ducking de pasos propios ante amenazas críticas | Pasos enemigos cercanos escalan +3 dB sobre pasos aliados. | 6 voces |
| `Vehicles & Vessels Bus` | SFX Bus | -20 dB continuo en cabina | Cede -6 dB en medias cuando entra Radio del Mundo o Voz | Filtro LP en interior de cabina para proteger claridad vocal. | 4 voces |
| `Radio & Broadcast Bus` | Master Bus | EQ banda estrecha 350 Hz–3.6 kHz | Se atenúa -10 dB o pausa si entra cinemática/diálogo presencial | Modulación realista por estática de distancia/tormenta. | 2 voces |
| `Music Bus` | Master Bus | Adaptativo (-28 a -19 LUFS) | Recibe sidechain desde Voice (-6 dB), Threats (-3 dB) y Radio (-12 dB) | Crossfades suaves y recorte de banda vocal 1.5–3 kHz durante diálogos. | 4 canales (Stems en streaming) |
| `Ambient & Weather Bus` | Master Bus | Suelo mínimo -54 dBFS / Máx -22 LUFS | Recibe ducking desde Voice (-4 dB) y portales de interior (LPF) | Compensación automática según distancia a refugio o temporal activo. | 4 voces (Camas + Spots clave) |
| `UI & Accessibility Bus` | Master Bus | Claro sin reverb ni oclusión 3D | Bypassa filtros ambientales y portales de interior | Mantiene señales de accesibilidad y cues UI audibles bajo cualquier tormenta. | 2 voces |

## Emisoras de Radio del Mundo (5 · Libres de DMCA)
| Frecuencia / Nombre | Afiliación | Programación | Procesado Sonoro |
|---|---|---|---|
| **Frecuencia 144.8 MHz (Socorro y Misterio)** | Canal Histórico / Señales del Consorcio y Vigilantes | Portadoras encriptadas, llamadas de emergencia grabadas, balizas automáticas de faro y pistas progresivas de la trama central. | Compresión VHF estrecha (400 Hz–3.2 kHz), flutter de propagación marítima y bursts de datos encriptados. |
| **Radio Libre Nueva Ceuta (98.4 FM)** | Civil · Cofradía de Armadores & Hermandad del Faro | Noticias vecinales, avisos sanitarios de la Dra. Elena Soria, dedicatorias nocturnas, música acústica mediterránea y debates sobre racionamiento. | Calidez de emisora artesanal de válvulas con ligera deriva de señal en valles de sierra. |
| **Boletín Portuario Oficial (103.2 FM)** | Guardia del Estrecho | Partes meteorológicos marítimos, horarios de aduana en Puerto Bahía, avisos de toque de queda y comunicados formales del Comandante Varga. | Microfonía limpia militar de consola, tono seco y pitido de apertura institucional. |
| **Frecuencia Pirata de la Bruma (89.1 FM)** | Cartel de la Bruma / Contrabandistas | Pistas cifradas en clave coloquial sobre rutas libres de patrullas, chistes mordaces, flamenco eléctrico/rock costeño crudo y subastas clandestinas. | Saturación analógica agresiva, transmisor portátil con interferencias de motor diésel. |
| **Archivo Costero & Música de Refugio (106.8 FM)** | Neutral · Cultura del Estrecho | Selección instrumental acústica, grabaciones históricas previas a 2024 y pistas coleccionables desbloqueadas en temporadas (`Live Ops v1.2.5`). | Alta fidelidad cálida estilo cinta magnética preservada en estudio portátil. |

---

## Parte I: Visión, Filosofía e Identidad Acústica (Capítulos 1–4)

### AU-01 · Capítulo 1: Visión sonora
**Responsable:** Audio Director

- **Objetivos:** Construir la arquitectura sensorial que convierte al Estrecho en un ecosistema vivo reconocible sin ver la pantalla. / Consolidar un sonido adulto, táctil y costero-mediterráneo donde cada sonido cumpla simultáneamente función narrativa y utilidad táctica.
- **Intención artística:** El audio de PROJECT ESTRECHO rehúye la grandilocuencia artificial de película de catástrofes; abraza el realismo físico de la sal, el hierro oxidado, la radio VHF y la respiración humana en el viento.
- **Intención emocional:** Transmitir soledad vigilante al cruzar la niebla, calidez compartida alrededor de una hoguera portuaria y tensión seca cuando la radio cruje a medianoche.
- **Reglas obligatorias:**
  - Regla de doble propósito: ningún efecto sonoro costoso se mezcla sin aportar inmersión emocional o información espacial/táctica útil.
  - Prohibido saturar las frecuencias medias (1–3 kHz) donde habitan las voces humanas y el chat de proximidad.
- **Estándares de calidad:** Cumplimiento estricto del estándar dinámico ITU-R BS.1770 / LUFS `-24 LUFS` (Home Cinema) y `-16 LUFS` (Móvil/Portátil).
- **Integración gameplay:** Permite detectar dirección de disparos, paso sobre charcos o cristales, estado de infección por respiración y proximidad de embarcaciones (`GDB-33`).
- **Integración narrativa:** Refleja en tiempo real el ánimo del Estrecho mediante radio `144.8 MHz`, grabaciones y leitmotivs psicológicos (`NB-29`, `NB-30`).
- **Integración artística:** Equivalente sonoro exacto del lema visual "Sal, Cal, Hierro y Faro" establecido en `AB-04`.
- **Integración técnica:** Ejecutado sobre arquitectura modular de buses en `AudioManager` y middleware Unity 6 LTS (`TB-31`).
- **Dependencias:** GDB (GDB-01, GDB-02, GDB-33) · TB (TB-10, TB-31) · AB (AB-01, AB-04) · NB (NB-01, NB-05)
- **Biblias afectadas ante cambio:** PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Muro sonoro constante que cause fatiga auditiva en sesiones de más de 90 minutos. — *Mitigación:* Gestión estricta de silencio relativo, ventanas dinámicas y prioridad inteligente de voces.
- **Criterios de aprobación:** Prueba ciega de 15 minutos con testers logrando identificar bioma, clima y amenazas solo por oído.
- **Ejemplos prácticos:** Al acercarte de noche al Muelle Pesquero, primero oyes la campana de boya lejana, luego el motor diésel de un generador al ralentí y finalmente la guitarra apagada saliendo de una ventana cerrada.
- **Referencias cruzadas:** AU-02, AU-04, AU-30, AU-49

### AU-02 · Capítulo 2: Filosofía de audio
**Responsable:** Audio Director & Audio Lead

- **Objetivos:** Operacionalizar los nueve principios de la filosofía sonora del proyecto en reglas de mezcla, composición y scripting.
- **Intención artística:** Tratar el silencio como un instrumento activo con tanto peso dramático como una explosión o un acorde de chelo.
- **Intención emocional:** Generar respeto por el espacio físico: cuando la música calla antes de una emboscada, la subida sutil del viento y el crujido de botas disparan la atención del jugador.
- **Reglas obligatorias:**
  - El silencio nunca es "nada": siempre persiste un suelo ambiental coherente (`room tone` de `-54 dBFS` mínimo) para que el mundo jamás parezca roto o artificialmente mudo.
  - La música acompaña la emoción vivida, jamás dicta artificialmente lo que el jugador debe sentir si no corresponde a la acción.
- **Estándares de calidad:** Auditoría de espectro y rango dinámico mínimo de 18 LU en perfil PC.
- **Integración gameplay:** Sube legibilidad de señales críticas (`empty`, `reload`, alertas de Coloso, radar de embarcación) bajando música automáticamente durante eventos críticos (`GDB-33`).
- **Integración narrativa:** Respeto absoluto por las pausas dramáticas y subtexto actoral (`NB-40`, `NB-42`, `NB-43`).
- **Integración artística:** Complementa la contención visual anti-slop y ausencia de ruido visual gratuito (`AB-01`, `AB-48`).
- **Integración técnica:** Implementado mediante snapshots paramétricos y límites de concurrencia en `TB-31`.
- **Dependencias:** GDB (GDB-02, GDB-06, GDB-33) · TB (TB-31) · AB (AB-01, AB-48) · NB (NB-02, NB-40, NB-42)
- **Biblias afectadas ante cambio:** PE-NB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Sobre-música constante durante exploración libre convirtiendo la experiencia en ruido de fondo. — *Mitigación:* Regla 60/40: al menos el 40% del tiempo de exploración libre prioriza paisaje sonoro natural sin música activa.
- **Criterios de aprobación:** Validación de curvas de densidad musical y silencio orgánico en sesiones de 1 hora.
- **Ejemplos prácticos:** Durante una negociación tensa con Darío Benítez en el Puente, la música se desvanece por completo dejando únicamente el viento entre los tirantes metálicos y las olas abajo.
- **Referencias cruzadas:** AU-01, AU-03, AU-08, AU-30

### AU-03 · Capítulo 3: Objetivos del diseño sonoro
**Responsable:** Principal Sound Designer

- **Objetivos:** Garantizar retroalimentación inmediata en menos de 20ms ante acciones del jugador (disparo, bloqueo, crafteo, construcción, navegación). / Construir una biblioteca sonora orgánica grabada con materiales reales del entorno marítimo e industrial.
- **Intención artística:** Evitar librerías genéricas de "Hollywood blockbuster" gastadas; grabar golpes de bidones oxidados, estachas de amarre tensándose, portones de hojalata y madera húmeda.
- **Intención emocional:** Hacer que cada objeto fabricado o arma empuñada transmita peso, desgaste mecánico e historia real.
- **Reglas obligatorias:**
  - Mínimo 4 variaciones de ronda (`Random Container`) con micro-modulación de pitch (±4%) y volumen (±1.5 dB) para todo sonido repetitivo (pasos, disparos, impactos, recolección).
- **Estándares de calidad:** Cero efecto "ametralladora" (repetición idéntica audible) en animaciones cíclicas o fuego automático.
- **Integración gameplay:** Cada arma y herramienta de `WEAPONS_CATALOG` / `ITEMS_CATALOG` posee un timbre mecánico único reconocible al instante (`GDB-16`, `GDB-17`).
- **Integración narrativa:** Los sonidos de mecanismos viejos reflejan la cronología de dos años desde el Día Cero (`NB-06`).
- **Integración artística:** Sincronizado al fotograma con los estados de desgaste PBR (`AB-10`, `AB-11`, `AB-40`).
- **Integración técnica:** Eventos ligeros en `AudioManager` sin asignaciones de heap ni latencia en bucle principal (`TB-30`, `TB-31`).
- **Dependencias:** GDB (GDB-13, GDB-16, GDB-17, GDB-33) · TB (TB-17, TB-30, TB-31) · AB (AB-10, AB-11, AB-40) · NB (NB-06, NB-26)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Desincronización entre animación/Foley al variar framerate entre PC 120fps y Móvil 30fps. — *Mitigación:* Disparadores por evento normalizado de animación (`AnimationEvent`) en Unity 6 LTS.
- **Criterios de aprobación:** Auditoría fotograma a fotograma en disparos, recargas y pasos de personaje sobre 6 superficies.
- **Ejemplos prácticos:** Al quedar 3 balas en el cargador del rifle de asalto, la mezcla añade gradualmente un clic metálico de muelle más seco anticipando el estado `empty`.
- **Referencias cruzadas:** AU-25, AU-26, AU-27, AU-46

### AU-04 · Capítulo 4: Identidad acústica de PROJECT ESTRECHO
**Responsable:** Audio Director & Music Director

- **Objetivos:** Sintetizar el ADN sonoro irrepetible del Estrecho: la fusión entre el mundo acústico mediterráneo-atlántico y el tejido electromagnético de la radio analógica.
- **Intención artística:** Toda la paleta —desde el stinger de misión hasta el sonido del mar— comparte una firma armónica coherente: calidez de madera y cuerda frente a frialdad de metal salino y ondas VHF.
- **Intención emocional:** Que en los primeros 5 segundos de audio un jugador identifique inmediatamente que está dentro de PROJECT ESTRECHO.
- **Reglas obligatorias:**
  - Cero sintetizadores EDM agresivos, bajos dubstep ni estridencias futuristas de ciencia ficción.
- **Estándares de calidad:** Firma acústica verificable entre menú principal, radio `144.8 MHz`, temas musicales y UI.
- **Integración gameplay:** Unifica transiciones entre menú principal, juego abierto y eventos globales sin saltos estilísticos (`GDB-33`, `GDB-34`).
- **Integración narrativa:** Ancla auditivamente los temas de frontera, paso marítimo y supervivencia humana (`NB-04`, `NB-05`).
- **Integración artística:** Complementa la arquitectura de cal blanca, acero portuario y luz ámbar de `AB-04` y `AB-08`.
- **Integración técnica:** Plantillas maestras de masterización y perfiles de reverberación compartidos en el middleware (`TB-31`).
- **Dependencias:** GDB (GDB-01, GDB-33, GDB-34) · TB (TB-31) · AB (AB-04, AB-08) · NB (NB-04, NB-05, NB-12)
- **Biblias afectadas ante cambio:** PE-MI-1.0, Marketing/Trailers
- **Riesgos y Mitigación:** Pérdida de identidad al contratar múltiples compositores o estudios externos en futuras expansiones. — *Mitigación:* Entrega obligatoria de guía de estilo y librería de stems de referencia de `PE-AU-1.0`.
- **Criterios de aprobación:** Consistencia verificada de timbre entre tema principal, UI y paisajes de los 4 sectores base.
- **Ejemplos prácticos:** El tema del menú principal arranca con el murmullo real del oleaje filtrado pasando sin corte al acorde Re menor dórico en guitarra española apagada y un eco lejano de baliza VHF.
- **Referencias cruzadas:** AU-05, AU-06, AU-07, AU-34

```text
[EJE ORGÁNICO MEDITERRÁNEO]                [EJE ELECTRO-PORTUARIO EN CRISIS]
 Guitarra nailon · Chelo · Madera   <===>   Radio VHF 144.8 · Hierro · Sonar
 Viento Levante · Gaviotas · Agua           Generadores · Boyas · Sirenas
```

---

## Parte II: Dirección Musical, Leitmotivs y Música Adaptativa (Capítulos 5–15)

### AU-05 · Capítulo 5: Dirección musical
**Responsable:** Music Director

- **Objetivos:** Establecer el rol dramático de la música: contener la emoción, ampliar la escala del mar y evitar la sobrecarga orquestal genérica.
- **Intención artística:** Orquesta de cámara íntima reforzada por instrumentos del entorno (guitarra española, laúd, piano preparado, percusión de marco) y electrónica analógica sutil.
- **Intención emocional:** Sensibilidad melancólica pero firme: el Estrecho sufre, pero su gente resiste con dignidad.
- **Reglas obligatorias:**
  - Prohibidas fanfarrias heroicas triunfales tipo fantasía o superhéroes incluso al completar misiones mayores.
  - Toda pieza escrita debe entregar stems aislados compatibles con remezcla interactiva.
- **Estándares de calidad:** Grabación real de instrumentos solistas principales (cuerdas y guitarras) para aportar micro-imperfecciones humanas imposibles en librerías MIDI puras.
- **Integración gameplay:** Responde al nivel de amenaza, clima, región y progreso narrativo sin distraer de pasos o disparos (`GDB-21`, `GDB-33`).
- **Integración narrativa:** Apoya directamente los puntos de inflexión de `Las Voces del Estrecho` (`NB-21`, `NB-22`).
- **Integración artística:** Refleja la calidez ámbar de refugios vs el azul salino de las noches abiertas (`AB-08`, `AB-23`).
- **Integración técnica:** Streaming optimizado por capas musicales en Ogg Vorbis / Opus dentro del presupuesto RAM de `TB-31`.
- **Dependencias:** GDB (GDB-06, GDB-21, GDB-33) · TB (TB-30, TB-31) · AB (AB-08, AB-23) · NB (NB-03, NB-21)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Marketing
- **Riesgos y Mitigación:** Música demasiado invasiva que tape pistas tácticas o diálogos de radio. — *Mitigación:* Curva de ducking automático `-6 dB` en medias frecuencias cuando hablan NPCs o suena `144.8 MHz`.
- **Criterios de aprobación:** Aprobación de pistas piloto en mezcla simultánea con diálogos, lluvia y combate.
- **Ejemplos prácticos:** Tras completar `M-50`, en lugar de trompetas triunfales, el chelo y la guitarra interpretan el tema principal en tono mayor contenido mientras amanece sobre el muelle.
- **Referencias cruzadas:** AU-06, AU-07, AU-08, AU-10

### AU-06 · Capítulo 6: Lenguaje musical
**Responsable:** Music Director

- **Objetivos:** Codificar las escalas, armonías, tempos, tímbricas y reglas de producción que todos los compositores del proyecto deben obedecer.
- **Intención artística:** Coherencia interválica basada en modos Dórico, Eólico y Frigio (sin caer en estereotipos turísticos flamencos ni orientalismos clichés), con preferencia por quintas abiertas, intervalos de cuarta y disonancias suaves de segunda.
- **Intención emocional:** Crear una sonoridad inconfundiblemente meridional, sobria y contemporánea.
- **Reglas obligatorias:**
  - Prohibido usar palmas estereotipadas, castañuelas ni melodías exóticas forzadas; la raíz cultural se expresa mediante timbre (madera, nailon, pandero grave) y cadencia modal contenida.
- **Estándares de calidad:** Guía armónica de referencia entregada con afinación estándar `A = 440 Hz`, rango dinámico controlado y plantillas de reverberación comunes.
- **Integración gameplay:** Los tiempos (`60`, `72`, `96`, `120 BPM`) facilitan transiciones musicales en compás exacto (`Beat Sync` / `Bar Sync` `TB-31`).
- **Integración narrativa:** Asigna centros tonales y timbres propios a cada orilla, facción y misterio (`NB-13`, `NB-15`).
- **Integración artística:** Comparte la honestidad de materiales naturales vs acero industrial de `AB-09` y `AB-10`.
- **Integración técnica:** Cuantización rítmica limpia en rejilla de middleware para crossfades sin saltos armónicos.
- **Dependencias:** GDB (GDB-33) · TB (TB-31) · AB (AB-09, AB-10) · NB (NB-05, NB-13)
- **Biblias afectadas ante cambio:** Audio Design, Localization/Marketing
- **Riesgos y Mitigación:** Caer en clichés folclóricos que rompan el tono dramático de supervivencia seria. — *Mitigación:* Revisión temprana de maquetas MIDI/acústicas por Music Director y Narrative Director.
- **Criterios de aprobación:** Cero temas aprobados fuera de la paleta instrumental y modal autorizada.
- **Ejemplos prácticos:** Un motivo de guitarra española tocado con púa de fieltro en modo Dórico transmite inmediatamente la costa del Estrecho sin necesidad de escalas exóticas obvias.
- **Referencias cruzadas:** AU-05, AU-07, AU-08, AU-09

### AU-07 · Capítulo 7: Leitmotivs y temas musicales
**Responsable:** Music Director & Narrative Director

- **Objetivos:** Establecer los seis leitmotivs maestros (`MOT-01` a `MOT-06`) vinculados al Estrecho, las facciones, el misterio `144.8 MHz` y los personajes centrales.
- **Intención artística:** Utilizar células melódicas cortas de 3 a 6 notas capaces de transformarse armónicamente (tiernas en piano, amenazantes en contrabajo, desnudas en armónica) según la evolución del personaje.
- **Intención emocional:** Construir memoria emocional a largo plazo: cuando el motivo de Elena suena fracturado en `M-36`, el jugador siente el peligro antes de leer una sola línea.
- **Reglas obligatorias:**
  - Cada tema de personaje o facción debe mantener su perfil melódico reconocible incluso cuando cambia de modo mayor a menor o reduce su instrumentación.
- **Estándares de calidad:** Partituras guía y grabaciones limpias de cada leitmotiv archivadas en el repositorio central del estudio.
- **Integración gameplay:** Se disparan al entrar en bastiones de facción, dialogar con líderes o alcanzar puntos críticos de misión (`GDB-25`, `GDB-26`).
- **Integración narrativa:** Espejo musical exacto de `CHARACTER_DOSSIERS` y `NB-19` (Evolución psicológica de personajes).
- **Integración artística:** Dialoga con la codificación de siluetas y colores identitarios de `AB-28`.
- **Integración técnica:** Indexados por estado en `MusicDirectorState` con prioridad frente a loops genéricos (`TB-18`, `TB-31`).
- **Dependencias:** GDB (GDB-25, GDB-26, GDB-33) · TB (TB-18, TB-31) · AB (AB-26, AB-28) · NB (NB-13, NB-15, NB-17, NB-19)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Marketing
- **Riesgos y Mitigación:** Sobreutilizar leitmotivs hasta volverlos repetitivos cada vez que hablas con un mercader. — *Mitigación:* Cooldown de repetición y reserva de tema completo para hitos narrativos reales (`Stinger` sutil en visitas normales).
- **Criterios de aprobación:** Test de reconocimiento: el equipo distingue los 6 leitmotivs sin etiqueta visual.
- **Ejemplos prácticos:** El motivo de Mateo Varga (`MOT-03`) inicia frío y mecánico en el Acto I; en el Acto IV, si lograste humanizar su relación con Nueva Ceuta, el timbal desaparece quedando solo el chelo.
- **Referencias cruzadas:** AU-05, AU-06, AU-10, AU-48

### AU-08 · Capítulo 8: Banda sonora adaptativa
**Responsable:** Music Director & Technical Audio Director

- **Objetivos:** Construir un sistema musical híbrido de capas verticales (`Vertical Layering`) y transiciones horizontales por compás (`Horizontal Resequencing`) sensible a 7 variables del juego.
- **Intención artística:** Evitar cortes abruptos de canción al abrir combate o subir a un barco; la música respira, muta de densidad instrumental y resuelve cadencias de manera invisible.
- **Intención emocional:** Fluidez hipnótica que acompaña sin costuras el paso de explorar un bosque tranquilo a huir de una jauría en la tormenta.
- **Reglas obligatorias:**
  - Mínimo 4 capas verticales sincronizadas por pista interactiva: Base Ambiental/Tonal, Textura Armónica, Pulso Rítmico y Melodía Principal.
  - Ninguna transición de combate a calma puede cortar el audio en seco; debe ejecutar una cola de resolución (`Tail / Outro Stinger`) de 2 a 4 compases.
- **Estándares de calidad:** Latencia máxima de respuesta de intensidad <= 1 compás en combate o <= 1 beat para stingers de impacto.
- **Integración gameplay:** Lee parámetros en tiempo real desde `CombatManager`, `AIManager`, `WeatherManager`, `PlayerManager` y `DayNightManager` (`GDB-33`).
- **Integración narrativa:** Respeta bloqueos de estado (`NarrativeLock`) para cinemáticas y momentos dramáticos (`NB-41`, `NB-44`).
- **Integración artística:** Sincronizado con el ritmo visual de luz y niebla de `AB-22` y `AB-23`.
- **Integración técnica:** Matriz de estados alimentada por eventos tipados de `EventBus` sin polling costoso por frame (`TB-10`, `TB-31`).
- **Dependencias:** GDB (GDB-20, GDB-21, GDB-22, GDB-33) · TB (TB-10, TB-16, TB-31) · AB (AB-22, AB-23) · NB (NB-25, NB-41, NB-44)
- **Biblias afectadas ante cambio:** PE-TB-1.0, QA Bible
- **Riesgos y Mitigación:** Efecto ping-pong musical si un lobo entra y sale del radio de detección cada 3 segundos. — *Mitigación:* Histéresis temporal mínima de 8 segundos antes de bajar del estado Combate a Tensión/Exploración.
- **Criterios de aprobación:** Prueba automatizada de estrés alternando calma/sigilo/combate sin clicks, desfases de compás ni cortes abruptos.
- **Ejemplos prácticos:** En sigilo dentro de una nave ocupada solo suena la capa 1 (subgrave + pulso apagado); al ser detectado entra en el siguiente tiempo fuerte la percusión y las cuerdas en ostinato.
- **Referencias cruzadas:** AU-09, AU-11, AU-12, AU-13

```text
[EXPLORACIÓN CALMA (L1)] --(Sospecha IA)--> [TENSIÓN/SIGILO (L1+L2)]
         ^                                           |
  (Cooldown 8s + Outro)                     (Combate Confirmado)
         |                                           v
[RESOLUCIÓN (Tail 4 bars)] <---(Fin Amenaza)--- [COMBATE ACTIVO (L1+L2+L3+L4)]
```

### AU-09 · Capítulo 9: Música dinámica por regiones
**Responsable:** Music Director

- **Objetivos:** Asignar a cada una de las ocho regiones (`NB-11`, `AB-13`–`AB-21`) una paleta instrumental propia que refuerce su geografía y tejido social sin caer en loops cansinos.
- **Intención artística:** Al cruzar en coche o barco de Nueva Ceuta hacia el Pinar de la Niebla o Puerto Bahía, los instrumentos cambian suavemente antes incluso de entrar en los barrios.
- **Intención emocional:** Convertir los traslados largos del mundo abierto en un viaje sensorial con sensación real de territorio y frontera.
- **Reglas obligatorias:**
  - Cada región cuenta con al menos 2 variaciones horarias (Día luminoso vs Noche/Niebla) integradas con `DayNightManager`.
- **Estándares de calidad:** Crossfade territorial progresivo de 12–18 segundos sin huecos ni disonancias al cruzar fronteras entre sectores 400×400m.
- **Integración gameplay:** Refuerza orientación espacial intuitiva durante navegación libre y rutas comerciales (`GDB-08`, `GDB-09`).
- **Integración narrativa:** Acompaña la historia específica de las 8 regiones definidas en `EIGHT_REGIONS_LORE` (`NB-11`).
- **Integración artística:** Armonizado con la transición cromática regional de `AB-08` y `AB-13`–`AB-21`.
- **Integración técnica:** Carga bajo demanda vía Addressables por bloque de sector en `WorldManager` (`TB-12`, `TB-30`, `TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-09, GDB-21) · TB (TB-12, TB-30, TB-31) · AB (AB-08, AB-13, AB-14, AB-15, AB-20) · NB (NB-08, NB-09, NB-10, NB-11)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Retener en RAM pistas musicales de las 8 regiones a la vez saturando dispositivos móviles. — *Mitigación:* Streaming desde disco y descarga de bancos regionales lejanos al salir de su perímetro (`AU-44`).
- **Criterios de aprobación:** Recorrido continuo del mapa validando memoria audio constante y transiciones musicales limpias entre fronteras.
- **Ejemplos prácticos:** Puerto Bahía utiliza armónicos metálicos de cuerdas frotadas y pulsos contenidos; al cruzar hacia Nueva Ceuta entra suavemente la guitarra de nailon cálida.
- **Referencias cruzadas:** AU-08, AU-12, AU-16, AU-19

### AU-10 · Capítulo 10: Música narrativa
**Responsable:** Music Director & Narrative Director

- **Objetivos:** Acompañar las 50 misiones principales ("Las Voces del Estrecho") y arcos clave con partituras específicas sincronizadas con los giros dramáticos del guion.
- **Intención artística:** Priorizar el subtexto: muchas escenas ganan el doble si la música entra cuatro segundos después de la confesión de un personaje, no mientras habla.
- **Intención emocional:** Sellar en la memoria del jugador decisiones irreversibles (`M-10`, `M-20`, `M-30`, `M-40`, `M-50`).
- **Reglas obligatorias:**
  - Toda secuencia narrativa con música propia bloquea temporalmente la música reactiva genérica de exploración para impedir choques armónicos.
  - Sincronización con la regla de silencio dramático antes de dilemas morales importantes.
- **Estándares de calidad:** Puntos de edición musicales flexibles (`Loops de espera durante diálogo`) capaces de durar 15 segundos o 3 minutos según cuánto tarde el jugador en elegir respuesta.
- **Integración gameplay:** Se adapta en tiempo real a decisiones tomadas en `QuestManager` y votaciones cooperativas (`GDB-26`, `NB-35`).
- **Integración narrativa:** Ejecución sonora directa de la curva emocional de `NB-03`, `NB-21` y `NB-41`.
- **Integración artística:** Coreografiada con planos de Cinemachine y animación facial de `AB-40` (`NB-41`, `NB-42`).
- **Integración técnica:** Triggers declarativos en grafos de `QuestManager` con prioridad sobre la capa sandbox (`TB-18`, `TB-31`).
- **Dependencias:** GDB (GDB-23, GDB-26, GDB-33) · TB (TB-18, TB-31) · AB (AB-40, AB-43) · NB (NB-03, NB-21, NB-22, NB-41, NB-44)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Localization/Cutscenes
- **Riesgos y Mitigación:** Que la música termine prematuramente si el jugador lee lento o se entretiene en una elección difícil. — *Mitigación:* Uso de segmentos en bucle invisible (`Hold Loops`) hasta recibir confirmación de la elección del jugador.
- **Criterios de aprobación:** Validación conjunta de Music Director y Cinematic Director sobre los cierres de los 5 Actos.
- **Ejemplos prácticos:** Durante el dilema final de `M-30`, mientras decides qué transmisión liberar en el repetidor, la música mantiene un trémolo contenido en bucle abierto; en el instante de pulsar la opción elegida resuelve al motivo correspondiente.
- **Referencias cruzadas:** AU-07, AU-08, AU-37, AU-38

### AU-11 · Capítulo 11: Música de combate
**Responsable:** Music Director & Combat Audio Lead

- **Objetivos:** Elevar la adrenalina táctica en enfrentamientos contra humanos e infectados sin ocultar jamás información acústica vital como pasos por la espalda o recargas.
- **Intención artística:** Percusión seca de madera/metal, bajos pulsantes y ostinatos de cuerda con gran claridad transitoria, dejando hueco espectral limpio en 2–5 kHz para armas y gritos tácticos.
- **Intención emocional:** Urgencia enfocada y peligro real de supervivencia, nunca música heroica invencible.
- **Reglas obligatorias:**
  - Diferenciar musicalmente enfrentamientos contra hordas de Afectados/Colosos (tensión física errática) frente a tiroteos tácticos con Guardia o Cartel (pulso rítmico tenso).
  - Sidechain sutil que atenúa `Music Bus` -3 dB en transitorios agudos de disparos cercanos.
- **Estándares de calidad:** 3 niveles de intensidad de combate: Escaramuza, Combate Sostenido y Jefe/Coloso o Asedio Cooperativo.
- **Integración gameplay:** Informa de forma subliminal si aún quedan enemigos hostiles activos en la zona antes de bajar la guardia (`GDB-18`, `GDB-22`).
- **Integración narrativa:** Incorpora sutilmente fragmentos del motivo de facción cuando luchas contra el Cartel o la Guardia (`AU-07`, `NB-13`).
- **Integración artística:** Sintonizado con la velocidad visual de partículas y cámara en `AB-40` y `AB-41`.
- **Integración técnica:** Alimentado por contador de amenazas y distancia de `AIManager` / `CombatManager` (`TB-16`, `TB-17`, `TB-31`).
- **Dependencias:** GDB (GDB-18, GDB-22, GDB-33) · TB (TB-16, TB-17, TB-31) · AB (AB-40, AB-41) · NB (NB-13, NB-22)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Enmascarar el sonido de aproximación de un Corredor o una granada bajo platillos orquestales ruidosos. — *Mitigación:* Prohibición de platos/crash continuos densos y recorte EQ quirúrgico en banda de peligro táctico.
- **Criterios de aprobación:** En pruebas de combate 4v6, los testers detectan correctamente flanqueos enemigos con música al 100%.
- **Ejemplos prácticos:** Al aparecer un Coloso en `M-39`, entra un contrabajo grave frotado con colofonia áspera manteniendo el foco audible de sus pisadas.
- **Referencias cruzadas:** AU-08, AU-13, AU-27, AU-30

### AU-12 · Capítulo 12: Música de exploración
**Responsable:** Music Director

- **Objetivos:** Acompañar largas sesiones de exploración libre, navegación y recolección respetando largos periodos de paisaje natural puro.
- **Intención artística:** Viñetas breves (45–90 segundos) que brotan suavemente del silencio ambiental cuando alcanzas miradores, sales a mar abierto o caminas al amanecer, y vuelven a disolverse en el viento.
- **Intención emocional:** Asombro contenido, curiosidad exploratoria y melancolía contemplativa.
- **Reglas obligatorias:**
  - Intervalo mínimo de descanso silencioso (`Silence Gap`) de 90 a 180 segundos entre viñetas musicales en exploración libre.
  - Si el jugador enciende la radio de su vehículo o barco, la música extradiegética de exploración se silencia automáticamente para dejar protagonismo al dial del mundo (`AU-35`).
- **Estándares de calidad:** Entradas y salidas en fade exponencial imperceptible (>= 4 segundos) sin romper el tono del entorno.
- **Integración gameplay:** Recompensa descubrir nuevos sectores y paisajes emblemáticos sin sobrecargar las tareas de crafteo/saqueo (`GDB-08`, `GDB-09`).
- **Integración narrativa:** Deja espacio mental para absorber historias ambientales y pensar en las decisiones tomadas (`NB-26`, `NB-44`).
- **Integración artística:** Disparado a menudo al coincidir vistas panorámicas (`Landmarks` `AB-03`) con horas doradas de `AB-23`.
- **Integración técnica:** Planificador de silencios (`ExplorationCueScheduler`) integrado en `AudioManager` (`TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-09, GDB-21, GDB-33) · TB (TB-12, TB-31) · AB (AB-03, AB-23) · NB (NB-26, NB-44)
- **Biblias afectadas ante cambio:** PE-GDB-1.0
- **Riesgos y Mitigación:** Conflicto simultáneo entre música de exploración y música diegética de radio o refugio. — *Mitigación:* Prioridad exclusiva de fuente diegética (`Radio / Gramófono`) sobre música de exploración.
- **Criterios de aprobación:** Sesión de 45 minutos navegando y explorando sin sensación de música intrusiva ni choque con radio vehicular.
- **Ejemplos prácticos:** Al subir en calma matinal hacia el Faro de Cabo Negro por primera vez, tras 2 minutos de puro viento y gaviotas, entra una frase solitaria de violonchelo y guitarra durante 50 segundos.
- **Referencias cruzadas:** AU-02, AU-09, AU-35, AU-44

### AU-13 · Capítulo 13: Música de tensión
**Responsable:** Music Director & Sound Designer

- **Objetivos:** Sustentar la infiltración nocturna, los interiores infectados por esporas y los momentos previos a una emboscada sin delatar falsos positivos.
- **Intención artística:** Frontera borrosa entre música y diseño sonoro (`Hybrid Sound Design`): cuerdas en sul ponticello, agua resonante en bidones, zumbidos subgraves de transformador eléctrico y pausas largas.
- **Intención emocional:** Alerta física contenida; sentir que alguien o algo observa desde el otro lado de la mampara o entre la niebla.
- **Reglas obligatorias:**
  - Prohibidos "jump scares" baratos con acordes estridentes gratuitos; la tensión debe crecer desde el espacio real.
  - Mantener el umbral bajo `-18 dB` respecto a pasos enemigos para que el sigilo siga siendo 100% justo por oído.
- **Estándares de calidad:** Transición suave tanto hacia Calma (si evades peligro) como hacia Combate (si eres descubierto).
- **Integración gameplay:** Refleja niveles de sospecha de `AIManager` y densidad de esporas ambientales (`GDB-11`, `GDB-22`, `GDB-33`).
- **Integración narrativa:** Acompaña búnkeres sellados y descubrimientos de lore oscuro (`NB-27`, `NB-28`).
- **Integración artística:** Emparejado con linternas, haces volumétricos y zonas oscuras de `AB-24` y `AB-33`.
- **Integración técnica:** Impulsado por `StealthSuspicionLevel` en el rango `0.15–0.85` dentro de `TB-16` / `TB-31`.
- **Dependencias:** GDB (GDB-11, GDB-22, GDB-33) · TB (TB-16, TB-31) · AB (AB-24, AB-33) · NB (NB-24, NB-27)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Spoilear la presencia de enemigos ocultos antes de que el jugador pueda detectarlos visual/auditivamente. — *Mitigación:* La música de tensión solo escala tras la primera pista sensorial real (sonido enemigo o alerta cercana).
- **Criterios de aprobación:** Pruebas de sigilo confirman que el audio ayuda a anticipar riesgo sin arruinar el elemento sorpresa legítimo.
- **Ejemplos prácticos:** Al bajar con linterna al sótano húmedo del Búnker Norte, un dron armónico mínimo acompaña el eco de gotas hasta que una tabla cruje arriba.
- **Referencias cruzadas:** AU-08, AU-11, AU-23, AU-32

### AU-14 · Capítulo 14: Música para eventos mundiales
**Responsable:** Music Director & Live Ops Audio Lead

- **Objetivos:** Dotar a cada uno de los 8 Eventos Mundiales de `Live Ops v1.2.5` (`Temporal de Levante`, `Festival del Puerto`, `Operación Gibraltar`, `Carnaval de Nueva Ceuta`, `Halloween`, `Navidad`, `Año Nuevo`, `Aniversario`) de identidad musical diegética y adaptativa coherente.
- **Intención artística:** Separar eventos dramáticos de crisis (donde la banda sonora se vuelve urgente/tormentosa) de eventos comunitarios (donde la música nace principalmente de altavoces portuarios, bandas callejeras acústicas y radios locales).
- **Intención emocional:** Hacer sentir que todo el Estrecho celebra o resiste junto cuando llega la fecha del calendario anual.
- **Reglas obligatorias:**
  - Prohibido romper el tono adulto (`NB-05`, `NB-37`) con villancicos comerciales genéricos o pistas electrónicas de club; toda música festiva suena interpretada por habitantes reales del Estrecho.
- **Estándares de calidad:** Cada evento dispone de mínimo 1 pieza temática diegética en plazas/refugios y 1 variación adaptativa de mundo.
- **Integración gameplay:** Sincronizado en tiempo real con el estado activo de `LiveOpsManager` y `WORLD_EVENTS_CATALOG` (`GDB-29`, `GDB-38`).
- **Integración narrativa:** Refuerza el trasfondo cultural y realista documentado en `NB-37`.
- **Integración artística:** Acompaña visualmente las iluminaciones y escenarios modulares temporales de `AB-13`, `AB-14` y `AB-22`.
- **Integración técnica:** Descarga estacional limpia vía bundles remotos (`Addressables`) sin inflar el binario base (`TB-38`, `TB-46`).
- **Dependencias:** GDB (GDB-29, GDB-38) · TB (TB-31, TB-38, TB-46) · AB (AB-13, AB-14, AB-22, AB-48) · NB (NB-31, NB-37)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, PE-NB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Cansancio si la misma música de festival suena en bucle durante 14 días seguidos en toda Nueva Ceuta. — *Mitigación:* Rotación diurna/nocturna + origen espacial diegético (plazas y tabernas) que se atenúa al alejarte a calles tranquilas.
- **Criterios de aprobación:** Los 8 eventos de v1.2.5 cuentan con ficha musical aprobada antes de su ventana mensual.
- **Ejemplos prácticos:** En `Carnaval de Nueva Ceuta`, altavoces comunitarios en la plaza reproducen guitarras, panderos y coplas satíricas acústicas grabadas con reverbero callejero real; en `Temporal de Levante`, las cuerdas graves dialogan con el viento aullando.
- **Referencias cruzadas:** AU-15, AU-35, AU-48

### AU-15 · Capítulo 15: Música para Live Operations y temporadas
**Responsable:** Music Director & Live Ops Audio Lead

- **Objetivos:** Sostener la frescura musical durante cinco años mediante temas de temporada, colecciones de `Música para Refugios` de tienda ética (`Live Ops v1.2.5`) y partituras de las 4 expansiones.
- **Intención artística:** Cada temporada trimestral del `Pase del Estrecho` añade un tema original coherente con su arco narrativo (`NB-38`) más vinilos/cintas coleccionables para el tocadiscos o radio del refugio del jugador.
- **Intención emocional:** Convertir el refugio personal en un hogar sonoro personalizable y marcar el paso real del tiempo en el juego.
- **Reglas obligatorias:**
  - Cero ventajas competitivas: la categoría de tienda `Música para Refugios` es estrictamente estética/ambiental en zonas seguras (`GDB-39`, `Live Ops v1.2.5`).
  - Toda música nueva respeta el lenguaje modal y tímbrico de `AU-06`.
- **Estándares de calidad:** Compresión coherente y entrega modular trimestral compatible con los límites de almacenamiento móvil (`AU-44`).
- **Integración gameplay:** Integrado en recompensas gratuitas/premium del `Pase del Estrecho` y decoración sonora de refugios (`GDB-18`, `GDB-39`).
- **Integración narrativa:** Acompaña los arcos estacionales de `NB-38` y expansiones de `NB-39`.
- **Integración artística:** Los reproductores físicos en refugios siguen la estética analógica de `AB-34` y `AB-35`.
- **Integración técnica:** Registrado en tablas remotas de `LiveOpsManager` (`store_items`, `season_pass_tiers`) y cargado en streaming bajo demanda (`TB-31`, `TB-38`, `TB-46`).
- **Dependencias:** GDB (GDB-18, GDB-38, GDB-39, GDB-40) · TB (TB-31, TB-38, TB-46) · AB (AB-29, AB-34, AB-49) · NB (NB-38, NB-39, NB-47)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, Business Bible, PE-TB-1.0
- **Riesgos y Mitigación:** Aumento descontrolado del peso de descarga acumulado tras 3–4 años de música de temporadas. — *Mitigación:* Streaming opcional bajo demanda o caché LRU de pistas pasadas de refugio en dispositivos móviles.
- **Criterios de aprobación:** Verificación de peso total <= presupuesto trimestral y aprobación anti-P2W del Comité de Biblias.
- **Ejemplos prácticos:** Un jugador desbloquea en el nivel 45 gratuito del Pase del Estrecho la cinta "Nocturnos de la Bahía", que puede reproducirse en la radio de su refugio junto al mar.
- **Referencias cruzadas:** AU-14, AU-35, AU-44, AU-48

---

## Parte III: Paisajes Sonoros de Regiones, Mar, Fauna e Interiores (Capítulos 16–24)

### AU-16 · Capítulo 16: Paisaje sonoro de Nueva Ceuta
**Responsable:** Principal Sound Designer

- **Objetivos:** Capturar el pulso humano y marítimo cálido de Nueva Ceuta como enclave cívico de refugio y comercio vecinal.
- **Intención artística:** Construir una mezcla acogedora con voces cercanas sin saturar, telas de toldos, cubos de agua y carpintería artesanal sobre piedra encalada.
- **Intención emocional:** Sentir al entrar por sus portones que la vida comunitaria continúa resistiendo con dignidad.
- **Reglas obligatorias:**
  - Atenuar el zumbido hostil de páramo y subir gradualmente emisores humanos al aproximarse a 80m de las murallas.
- **Estándares de calidad:** Mínimo 4 subzonas acústicas diferenciadas: Mercado de Lonja, Cuesta de los Faroleros, Dispensario de la Hermandad y Espigón.
- **Integración gameplay:** Comunica visual/auditivamente zona segura con tregua armada y proximidad a puestos de comercio/crafteo (`GDB-08`, `GDB-15`).
- **Integración narrativa:** Refleja la historia cívica de `NB-08` y variaciones del `Carnaval de Nueva Ceuta` (`NB-37`).
- **Integración artística:** Emparejado 1:1 con calles estrechas encaladas, toldos y ropa tendida de `AB-13`.
- **Integración técnica:** Volúmenes de portal acústico (`AudioPortal`) separando plaza concurrida de callejones silenciosos (`TB-12`, `TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-15, GDB-33) · TB (TB-12, TB-31) · AB (AB-13) · NB (NB-08, NB-32, NB-37)
- **Biblias afectadas ante cambio:** PE-AB-1.0, PE-NB-1.0
- **Riesgos y Mitigación:** Cacofonía de voces ambientales tapando a NPCs de misión en la plaza. — *Mitigación:* Radio estricto de atenuación sobre conversaciones secundarias y ducking al abrir diálogo (`AU-39`).
- **Criterios de aprobación:** Recorrido a pie por los 4 barrios valida transición limpia de callejón silencioso a plaza viva.
- **Ejemplos prácticos:** Al cruzar bajo el arco de la Lonja, el eco seco de pasos cambia a rumor de cajas de pescado, risas contenidas y el martillo lejano de un calafate.
- **Referencias cruzadas:** AU-17, AU-19, AU-22, AU-39

### AU-17 · Capítulo 17: Paisaje sonoro de Puerto Bahía
**Responsable:** Principal Sound Designer

- **Objetivos:** Transmitir la escala monumental industrial, tensión militar de la Guardia y peso mecánico de los seis muelles de Puerto Bahía.
- **Intención artística:** Capas subgraves de generadores portuarios, metal tensado de grúas movidas por el viento, goteo bajo muelles y avisos distantes por megafonía.
- **Intención emocional:** Imponer respeto, vigilia aduanera y magnitud logística.
- **Reglas obligatorias:**
  - Diferenciar acústicamente la zona de trabajo de estibadores (muelles 1–3) frente a la zona precintada y nerviosa (`Muelle 4` y Búnker de la Guardia).
- **Estándares de calidad:** Reflexiones tempranas realistas sobre agua del puerto y paredes de contenedores metálicos.
- **Integración gameplay:** Ayuda a orientarse en la niebla hacia diques de combustible, aduanas y armerías (`GDB-08`, `GDB-19`, `GDB-25`).
- **Integración narrativa:** Sustenta la fricción laboral y marcial descrita en `NB-09` y `NB-14`.
- **Integración artística:** Espejo sonoro de las grúas amarillas, contenedores y hormigón húmedo de `AB-14` y `AB-18`.
- **Integración técnica:** Gestión de emisores industriales agrupados (`Multi-Position Emitters`) para no agotar canales en móvil (`TB-30`, `TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-19, GDB-25, GDB-33) · TB (TB-12, TB-30, TB-31) · AB (AB-14, AB-18) · NB (NB-09, NB-14)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Ruido blanco constante de generadores resultando fatigoso tras 20 minutos comerciando o crafteando. — *Mitigación:* Modulación lenta orgánica y atenuación de -9 dB dentro de los refugios/tiendas cerradas.
- **Criterios de aprobación:** Prueba de permanencia de 30 minutos en muelles 1–4 sin fatiga auditiva y clara lectura direccional.
- **Ejemplos prácticos:** Cada vez que una racha de viento supera 25 nudos, la gran grúa norte emite un crujido largo de torsión metálica seguido del tintineo de grilletes.
- **Referencias cruzadas:** AU-16, AU-18, AU-22, AU-29

### AU-18 · Capítulo 18: Paisaje sonoro de Gibraltar
**Responsable:** Principal Sound Designer

- **Objetivos:** Diseñar la doble firma sonora del Peñón: cumbre caliza azotada por viento oceánico frente al laberinto subterráneo hermético de los Vigilantes.
- **Intención artística:** Contraste drástico entre exterior de inmensidad abierta y cavernas artificiales de piedra con puertas hidráulicas pesadas y ecos largos.
- **Intención emocional:** Misterio antiguo, vigilancia secreta y claustrofobia estratégica.
- **Reglas obligatorias:**
  - Al cruzar una compuerta blindada hacia los túneles del Peñón, el viento exterior debe colapsar en menos de 0.8s dando paso al silencio denso mineral y zumbido de conductos.
- **Estándares de calidad:** Reverberación de túneles calibrada para que las voces y disparos reboten realísticamente sin volver ininteligibles los diálogos (`RT60 <= 2.4s`).
- **Integración gameplay:** Alerta acústica de aperturas de compuerta y ecos revelando patrullas de Vigilantes a la vuelta de galerías (`GDB-22`, `GDB-40`).
- **Integración narrativa:** Prepara desde Año 0 (`144.8 MHz`) y despliega en Año 1 la historia del Territorio Franco (`NB-10`, `NB-39`).
- **Integración artística:** Alineado con roca caliza, baterías históricas y puertas estancas de `AB-15`.
- **Integración técnica:** Zonas `ReverbZone` anidadas y oclusión física por malla en túneles para la Expansión 1 (`TB-31`, `TB-46`).
- **Dependencias:** GDB (GDB-08, GDB-33, GDB-40) · TB (TB-31, TB-46) · AB (AB-15) · NB (NB-10, NB-39)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, PE-AB-1.0
- **Riesgos y Mitigación:** Reverb excesiva en túneles que emborrone los diálogos cooperativos o disparos. — *Mitigación:* High-pass en envíos `Wet` (corte <250 Hz) y techo controlado de cola `RT60`.
- **Criterios de aprobación:** Pruebas de inteligibilidad de voz >95% dentro de galerías subterráneas con reverberación activa.
- **Ejemplos prácticos:** Un disparo de pistola dentro de la galería norte rebota dos veces sobre la roca caliza antes de perderse en un conducto profundo.
- **Referencias cruzadas:** AU-19, AU-23, AU-32, AU-48

### AU-19 · Capítulo 19: Paisajes sonoros de las ocho regiones
**Responsable:** Audio Lead & Principal Sound Designer

- **Objetivos:** Garantizar el principio innegociable: "Cada región debe poder reconocerse con los ojos cerrados" cubriendo las 8 zonas del mapa completo (`REGION_SOUNDSCAPE_PROFILES`).
- **Intención artística:** Asignar a cada sector un trío inconfundible: Cama Ambiental Base + Emisor Único Característico + Carácter Acústico de Reflexión.
- **Intención emocional:** Hacer que viajar 500 metros cambie la textura mental del jugador tanto como la paleta visual.
- **Reglas obligatorias:**
  - Prohibido reciclar la misma cama ambiental cruda entre dos regiones distintas (ej. Desguace Este vs Puerto Bahía deben sonar distintos en resonancia y emisores).
- **Estándares de calidad:** Test a ciegas de 10 segundos por región superado con >=90% de acierto por el equipo interno.
- **Integración gameplay:** Informa de peligros locales y transición territorial sin mirar el minimapa (`GDB-08`, `GDB-09`).
- **Integración narrativa:** Sustenta la memoria histórica de las ocho regiones canonizadas en `NB-11`.
- **Integración artística:** Paralelo sonoro directo de `AB-03` y `AB-13`–`AB-21`.
- **Integración técnica:** Banco ambiental modular de capas 2D/Quad + emisores puntuales por celda 400×400m en `WorldManager` (`TB-12`, `TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-09, GDB-33, GDB-40) · TB (TB-12, TB-31, TB-46) · AB (AB-03, AB-13, AB-14, AB-15, AB-16, AB-17, AB-20, AB-21) · NB (NB-11, NB-39)
- **Biblias afectadas ante cambio:** PE-AB-1.0, PE-TB-1.0, PE-NB-1.0
- **Riesgos y Mitigación:** Cambios bruscos de viento o pájaros al cruzar la línea matemática entre dos sectores. — *Mitigación:* Zonas de transición (`Blend Zones`) de 60–90m de ancho con crossfade suave de camas.
- **Criterios de aprobación:** Las 8 fichas de `REGION_SOUNDSCAPE_PROFILES` superan prueba ciega de identidad sonora.
- **Ejemplos prácticos:** Escuchar el silbido metálico de los cables del Puente del Estrecho identifica al instante el sector `poi_puente` antes de que la silueta aparezca en la niebla.
- **Referencias cruzadas:** AU-09, AU-16, AU-17, AU-18, AU-20

### AU-20 · Capítulo 20: Sonido del mar, viento y clima
**Responsable:** Principal Sound Designer & Technical Audio Director

- **Objetivos:** Conectar de forma continua `WeatherManager` y el oleaje costero con síntesis multicapa sensible a fuerza del viento, lluvia sobre distintas superficies y temporal de Levante.
- **Intención artística:** El clima nunca es un bucle plano pegado a los oídos: la lluvia suena diferente sobre lona, chapa de coche, cubierta de lancha o copas de pino.
- **Intención emocional:** Vulnerabilidad física ante temporales reales del Estrecho y alivio visceral cuando escampa el cielo.
- **Reglas obligatorias:**
  - Diferenciar acústicamente 4 tipos de precipitación/bruma: Calma Salina, Niebla Densa (absorción de agudos), Lluvia Costera y Temporal de Levante (`WeatherManager`).
  - Viento direccional modulado por exposición del jugador (azote en acantilados vs refugio tras un muro).
- **Estándares de calidad:** Crossfades paramétricos suaves con cero saltos audibles al cambiar estado climático (`TB-10`, `TB-31`).
- **Integración gameplay:** La lluvia fuerte y el oleaje enmascaran parcialmente pasos de sigilo, modificando tácticas de infiltración (`GDB-20`, `GDB-22`).
- **Integración narrativa:** Realza la mística del viento de Levante y eventos mundiales (`NB-12`, `NB-37`).
- **Integración artística:** Sincronizado exactamente con partículas de lluvia, espuma marina y niebla volumétrica (`AB-19`, `AB-22`).
- **Integración técnica:** Suscriptor directo de `weather:changed` y parámetros continuos `WindSpeed` / `RainIntensity` (`TB-10`, `TB-31`).
- **Dependencias:** GDB (GDB-19, GDB-20, GDB-22, GDB-33) · TB (TB-10, TB-24, TB-31) · AB (AB-19, AB-22) · NB (NB-12, NB-24, NB-37)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Ruidos de lluvia o viento saturando el espectro e impidiendo escuchar voces en cooperativo o móviles. — *Mitigación:* Filtro dinámico que recorta banda de voz (1.2–2.8 kHz) en la capa climática cuando hay diálogo activo.
- **Criterios de aprobación:** Pruebas bajo Temporal de Levante validan inmersión épica conservando inteligibilidad de chat y disparos.
- **Ejemplos prácticos:** Al guarecerte dentro de una caseta de chapa bajo tormenta, el viento de fondo se filtra en graves y entra el tamborileo nítido de gotas sobre el techo metálico.
- **Referencias cruzadas:** AU-23, AU-24, AU-29, AU-32

### AU-21 · Capítulo 21: Fauna y naturaleza
**Responsable:** Principal Sound Designer

- **Objetivos:** Poblar aire, costa y pinar con vida animal reactiva a hora del día, clima y presencia de amenazas (`DayNightManager`, `AIManager`).
- **Intención artística:** Gaviotas, estorninos, chicharras de verano, grillos nocturnos, ranas en charcas, ciervos huyendo y lobos territoriales comportándose como sensores naturales del mundo.
- **Intención emocional:** Sentir que el ecosistema respira por sí mismo y reacciona ante intrusiones humanas o de infectados.
- **Reglas obligatorias:**
  - Regla de silencio de fauna ante peligro: si un tiroteo o un grupo de Afectados irrumpe en un pinar, los pájaros y grillos cercanos callan durante 25–45 segundos.
  - Diferenciación acústica inequívoca entre fauna pasiva (ciervo) y depredador en caza (lobo en `AI_ARCHETYPES_CATALOG`).
- **Estándares de calidad:** Cero bucles reconocibles con el mismo canto de pájaro cada 12 segundos; usar reproductor aleatorio granular de llamadas aisladas en 3D.
- **Integración gameplay:** El repentino silencio de grillos o el vuelo de gaviotas advierte de jugadores PvP o emboscadas próximas (`GDB-24`, `GDB-33`).
- **Integración narrativa:** Refleja la recuperación parcial de la fauna tras la reducción de tráfico industrial desde 2024 (`NB-06`, `NB-25`).
- **Integración artística:** Sincronizado con vegetación reactiva, aves visuales y modelos de fauna en `AB-20` y `AB-27`.
- **Integración técnica:** Emisores aleatorios de bajo coste ligados a `AIArchetype` y `DayNightManager` (`TB-16`, `TB-31`).
- **Dependencias:** GDB (GDB-21, GDB-24, GDB-33) · TB (TB-16, TB-31) · AB (AB-20, AB-27) · NB (NB-06, NB-25)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Pájaros sonando en mitad de una tormenta fuerte o en interiores cerrados. — *Mitigación:* Modulación automática por `RainIntensity` (>0.5 suprime aves diurnas) y oclusión por portal interior.
- **Criterios de aprobación:** Ciclo de 24 horas completo en Pinar de la Niebla sin loops repetitivos detectables.
- **Ejemplos prácticos:** Mientras acechas un alijo nocturno, los grillos se apagan súbitamente 15 metros a tu izquierda segundos antes de que oigas el gruñido bajo de un lobo.
- **Referencias cruzadas:** AU-19, AU-20, AU-24

### AU-22 · Capítulo 22: Ambientes urbanos e industriales
**Responsable:** Principal Sound Designer

- **Objetivos:** Dar textura detallada a calles abandonadas, talleres mecánicos, centrales eléctricas, desguaces y mercados en funcionamiento.
- **Intención artística:** Mezclar micro-sonidos eléctricos (neones parpadeantes, transformadores viejos), fontanería (tuberías golpeadas por presión) y actividad artesanal donde hay facciones vivas.
- **Intención emocional:** Contrastes nítidos entre barrios vivos llenos de reparación y sectores fantasma detenidos desde Junio 2024.
- **Reglas obligatorias:**
  - Distinguir barrios habitados (voces, fragua, motores mantenidos) de zonas en cuarentena (metal suelto, cristal roto, silencio eléctrico).
- **Estándares de calidad:** Cada punto de interés industrial (`WORLD_POIS`) posee al menos 3 emisores 3D anclados físicamente a maquinaria o estructuras reales.
- **Integración gameplay:** Los zumbidos eléctricos señalan generadores activos reparables o puertas electrónicas accesibles (`GDB-08`, `GDB-09`).
- **Integración narrativa:** Comunica qué facción controla el mantenimiento o saqueo de una manzana (`NB-13`, `NB-26`).
- **Integración artística:** Alineado al 100% con props industriales, postes eléctricos y deterioro PBR de `AB-14`, `AB-18` y `AB-35`.
- **Integración técnica:** Curvas de atenuación realistas (`Roll-off Logarítmico`) y culling estricto más allá de 45m para emisores menores (`TB-30`, `TB-31`).
- **Dependencias:** GDB (GDB-08, GDB-09, GDB-33) · TB (TB-12, TB-30, TB-31) · AB (AB-14, AB-18, AB-35) · NB (NB-13, NB-26)
- **Biblias afectadas ante cambio:** PE-AB-1.0, Level Design
- **Riesgos y Mitigación:** Exceso de emisores puntuales activos simultáneamente saturando las 32 voces de un teléfono móvil. — *Mitigación:* Sistema `Virtual Voice Management` y fusión espacial de grupos de máquinas repetitivas (`AU-44`).
- **Criterios de aprobación:** Medición de voces activas <= límite por plataforma incluso en el centro industrial de Puerto Bahía.
- **Ejemplos prácticos:** Un letrero luminoso roto en Nueva Ceuta emite un zumbido de 50 Hz intermitente que ayuda a localizar la entrada de la clínica de noche.
- **Referencias cruzadas:** AU-16, AU-17, AU-23, AU-44

### AU-23 · Capítulo 23: Audio de interiores
**Responsable:** Technical Audio Director & Sound Designer

- **Objetivos:** Garantizar transiciones acústicas realistas al cruzar umbrales hacia casas de Nueva Ceuta, almacenes portuarios, búnkeres de hormigón, cabinas de barco y cuevas.
- **Intención artística:** Al entrar en un edificio, el jugador siente físicamente el aislamiento de la atmósfera exterior, el cambio de presión en los graves y la nueva huella de reverberación.
- **Intención emocional:** Calidez protectora en refugios cerrados o opresión húmeda en búnkeres olvidados.
- **Reglas obligatorias:**
  - Toda habitación cerrada aplica filtro paso-bajo progresivo al ambiente exterior (`LPF 450–900 Hz` según grosor de muro) y sustituye la cama abierta por `RoomTone` propio del recinto.
  - Abrir una puerta o romper una ventana recalcula instantáneamente el portal acústico dejando entrar lluvia, olas o tiroteos lejanos.
- **Estándares de calidad:** Cero transiciones bruscas de tipo "corte seco"; interpolación de portal de `180ms` al cruzar puertas o aberturas.
- **Integración gameplay:** Permite saber si hay tiroteo en la calle mientras saqueas un edificio o si alguien ha abierto una puerta cercana (`GDB-10`, `GDB-22`, `GDB-33`).
- **Integración narrativa:** Acompaña la intimidad de los interiores cargados de historia de `NB-26` y `AB-34`.
- **Integración artística:** Adaptado al volumen, altura y materiales (madera, cal, hormigón, metal) de `AB-34`.
- **Integración técnica:** Portales acústicos ligeros en Unity 6 LTS (`Portal Geometry` / `Box Zones`) calibrados para coste CPU <0.4ms en móvil (`TB-31`).
- **Dependencias:** GDB (GDB-10, GDB-22, GDB-33) · TB (TB-31) · AB (AB-34) · NB (NB-26, NB-28)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0, Level Design
- **Riesgos y Mitigación:** Errores geométricos donde llueve acústicamente a pleno volumen dentro de un búnker sellado. — *Mitigación:* Validador automático de `AudioRoomVolumes` en herramientas editoriales de QA (`AU-47`).
- **Criterios de aprobación:** Validación de puertas abiertas vs cerradas y cambio inmediato de filtro exterior en todos los prototipos de interior.
- **Ejemplos prácticos:** Dentro de la caseta del farero escuchas las ráfagas de Levante amortiguadas tras los cristales gruesos y el tictac seco del mecanismo de rotación; al abrir la puerta hacia el balcón, el viento te golpea a espectro completo.
- **Referencias cruzadas:** AU-20, AU-24, AU-32

### AU-24 · Capítulo 24: Audio ambiental dinámico
**Responsable:** Audio Systems Architect

- **Objetivos:** Unificar clima, hora del día, altitud, proximidad al mar, densidad urbana y estado narrativo/económico en un único motor ambiental paramétrico sin costuras.
- **Intención artística:** Evitar pistas fijas muertas; el paisaje sonoro se recompone minuto a minuto reflejando si el puerto está próspero tras un festival o tenso bajo toque de queda.
- **Intención emocional:** Hacer sentir que el mundo está realmente vivo y recuerda tus acciones.
- **Reglas obligatorias:**
  - Prohibido silenciar completamente la capa ambiental base por eventos menores; se modula mediante RTPCs continuos (`TimeOfDay`, `ProximityToSea`, `UrbanActivity`, `Contamination`).
- **Estándares de calidad:** Transición diurna -> atardecer -> nocturna continua de 24 horas sin saltos audibles.
- **Integración gameplay:** Se enlaza con `DayNightManager`, `WeatherManager`, `FactionEconomyManager` y `LiveOpsManager` (`GDB-20`, `GDB-21`, `GDB-29`).
- **Integración narrativa:** Refleja la evolución progresiva de los enclaves tras misiones principales (`NB-34`, `NB-47`).
- **Integración artística:** Espejo continuo del ciclo visual de `AB-22` y `AB-23`.
- **Integración técnica:** Buscador matricial RTPC de bajo coste CPU en Unity 6 LTS (`TB-10`, `TB-31`).
- **Dependencias:** GDB (GDB-20, GDB-21, GDB-29, GDB-33) · TB (TB-10, TB-31) · AB (AB-22, AB-23) · NB (NB-25, NB-34, NB-47)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Complejidad excesiva de parámetros que rompa la estabilidad del mix en ciertas combinaciones raras. — *Mitigación:* Limitadores suaves por bus y matriz de verificación automática de estados extremos (`AU-47`).
- **Criterios de aprobación:** Simulación acelerada de 24 horas en cada región aprobada sin clipping ni caídas silenciosas.
- **Ejemplos prácticos:** Al caer el sol mientras sube el índice de actividad comercial de Puerto Bahía tras `M-20`, los grillos costeros ceden protagonismo al bullicio lejano de grúas y barcazas nocturnas.
- **Referencias cruzadas:** AU-19, AU-20, AU-21, AU-30

---

## Parte IV: Interacción, Foley, Armas, Vehículos y Embarcaciones (Capítulos 25–29)

### AU-25 · Capítulo 25: Sonidos de interacción
**Responsable:** Principal Sound Designer

- **Objetivos:** Hacer táctil y gratificante cada interacción directa con el mundo: abrir taquillas, craftear en mesa, colocar fogatas/barricadas/torretas (`BuildingManager`), usar vendajes o recoger suministros.
- **Intención artística:** Sonidos de contacto real con textura material (papel rasgado al leer documentos `LORE`, cremallera de mochila al abrir `InventoryManager`, madera encajando al construir).
- **Intención emocional:** Satisfacción física inmediata que convierte la supervivencia diaria y el crafteo en un placer sensorial.
- **Reglas obligatorias:**
  - Diferenciar auditivamente las familias de objetos de `ITEMS_CATALOG` (metal, tela/médico, vidrio/combustible, comida/agua, madera).
  - Toda acción cancelada por daño o movimiento debe interrumpir limpiamente su sonido en <60ms.
- **Estándares de calidad:** Latencia cero (<15ms desde input visual) y sincronía con el progreso de barra/animación.
- **Integración gameplay:** Confirma de inmediato acciones de `InventoryManager`, `BuildingManager`, `PlayerManager` y `AudioManager` (`loot`, `build`, `GDB-13`, `GDB-18`).
- **Integración narrativa:** El sonido distinto de encender un dictáfono o abrir un viejo archivador marca momentos clave de investigación (`NB-28`, `NB-29`).
- **Integración artística:** Alineado con iconografía de materiales y animaciones manuales de `AB-35` y `AB-40`.
- **Integración técnica:** Pre-cargado en memoria residente para respuesta instantánea en PC, Tablet y Móvil (`TB-31`).
- **Dependencias:** GDB (GDB-11, GDB-13, GDB-18, GDB-33) · TB (TB-19, TB-25, TB-31) · AB (AB-35, AB-40) · NB (NB-28, NB-29)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Interacciones ruidosas que molesten cuando ordenas rápidamente 20 objetos en el inventario. — *Mitigación:* Ventana de enfriamiento de 45ms y curvas suaves para arrastre rápido en UI/inventario.
- **Criterios de aprobación:** Todas las recetas, curaciones y estructuras colocables cuentan con timbre propio verificable.
- **Ejemplos prácticos:** Al aplicar un `Botiquín` bajo presión se oye primero el chasquido plástico del cierre, luego tela de venda tensándose y finalmente la exhalación de alivio del personaje.
- **Referencias cruzadas:** AU-03, AU-26, AU-40

### AU-26 · Capítulo 26: Foley
**Responsable:** Principal Sound Designer

- **Objetivos:** Modelar con realismo el movimiento completo de personajes y criaturas sobre todas las superficies del Estrecho, incluyendo equipo cargado y peso de inventario.
- **Intención artística:** Capas acumulativas: Calzado + Superficie Física (8 materiales: asfalto, arena mojada, madera de muelle, chapa metálica, grava, hojarasca de pino, charco, hormigón) + Capa de Ropa/Mochila según carga.
- **Intención emocional:** Que el peso del personaje y la fragilidad del sigilo se sientan en cada pisada.
- **Reglas obligatorias:**
  - El volumen y brillo del Foley deben escalar proporcionalmente con la velocidad (sigilo lento vs sprint) y con el porcentaje de peso en `InventoryManager`.
  - Diferenciar los pasos pesados arrítmicos de Caminantes, pasos rápidos nerviosos de Corredores y temblor subgrave del Coloso.
- **Estándares de calidad:** Detección de superficie automática por `PhysicsMaterial` / textura de terreno (`Terrain Layer`) con 6 variaciones mínimo por par calzado-suelo.
- **Integración gameplay:** El ruido real de pasos y chatarra emite ondas detectables en `AIManager` (`combat:noise_emitted` `GDB-12`, `GDB-22`, `GDB-24`).
- **Integración narrativa:** Comunica agotamiento, heridas o sigilo tenso durante misiones de infiltración (`NB-42`).
- **Integración artística:** Coincidencia exacta con IK de pies y materiales de `AB-10`, `AB-26` y `AB-40`.
- **Integración técnica:** Disparado por `AnimationEvent` optimizado + pooling espacial en `TB-26` y `TB-31`.
- **Dependencias:** GDB (GDB-12, GDB-22, GDB-24, GDB-33) · TB (TB-16, TB-26, TB-31) · AB (AB-10, AB-26, AB-40) · NB (NB-25, NB-42)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Pasos dobles en transiciones de blend-tree de caminar a correr. — *Mitigación:* Filtro de umbral de peso en `Animator` + debounce de 110ms en servidor de Foley.
- **Criterios de aprobación:** Validación en 8 superficies con jugador ligero vs sobrecargado, andando, agachado y esprintando.
- **Ejemplos prácticos:** Correr con la mochila llena sobre las tablas mojadas de un embarcadero añade el tintineo apagado de cantimplora/chatarra al crujido húmedo de la madera.
- **Referencias cruzadas:** AU-03, AU-25, AU-31, AU-42

### AU-27 · Capítulo 27: Armas
**Responsable:** Combat Audio Lead

- **Objetivos:** Diseñar un sistema balístico modular de cuatro capas (`Ataque Mecánico`, `Cuerpo del Disparo`, `Cola Reflexiva Ambiental`, `Silbido/Impacto`) para todas las armas de `WEAPONS_CATALOG`.
- **Intención artística:** Sonido seco, contundente y peligroso — más cercano a grabaciones reales al aire libre que a detonaciones sintéticas infladas — adaptado al entorno donde se dispara.
- **Intención emocional:** Sentir la letalidad real de cada bala disparada y el valor estratégico de la munición escasa.
- **Reglas obligatorias:**
  - Cada disparo selecciona dinámicamente su cola (`Exterior Abierto`, `Cañón Urbano`, `Bosque`, `Interior Cerrado`) según el entorno del tirador.
  - Paridad competitiva absoluta: las `Armas Conmemorativas` de `Live Ops v1.2.5` pueden tener un matiz mecánico único memorable, pero jamás ventaja audible encubierta ni menor alcance de alerta táctica que la versión estándar (`GDB-39`).
- **Estándares de calidad:** Distinguibilidad a 150 metros entre pistola, escopeta, rifle de asalto, francotirador y arma cuerpo a cuerpo (`AudioManager` / `WEAPONS_CATALOG`).
- **Integración gameplay:** Informa del calibre enemigo, posición aproximada por retardo de cola, estado de recarga y últimas balas del cargador (`GDB-16`, `GDB-17`, `GDB-33`).
- **Integración narrativa:** Las armas improvisadas y conmemorativas suenan coherentes con su historia de fabricación (`Live Ops`, `NB-38`).
- **Integración artística:** Sincronizado con fogonazo, retroceso, expulsión de casquillos y chispas de impacto (`AB-30`, `AB-41`).
- **Integración técnica:** Gestión de prioridad alta en `CombatManager` + `AudioManager` evitando corte de disparos del jugador bajo fuego denso (`TB-22`, `TB-31`).
- **Dependencias:** GDB (GDB-16, GDB-17, GDB-33, GDB-39) · TB (TB-22, TB-31) · AB (AB-30, AB-41) · NB (NB-25, NB-38)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, PE-GDB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Pérdida de inteligibilidad o clipping digital en tiroteos multijugador 4v4 en interiores. — *Mitigación:* Compresor paralelo de bus de armas + límite dinámico de 6 colas simultáneas lejanas (`AU-30`).
- **Criterios de aprobación:** Pruebas en 4 entornos (puerto, bosque, interior, mar) confirmando identificación exacta de calibre y distancia.
- **Ejemplos prácticos:** Un tiro de francotirador desde los acantilados suena primero como un chasquido supersónico junto a tu oído seguido 0.4s después por el estampido grave lejano rebotando contra el Peñón.
- **Referencias cruzadas:** AU-11, AU-26, AU-30, AU-32

```text
[DISPARO] -> [1. Mecánica Aguja/Cierre (0-15ms)]
          -> [2. Cuerpo Transitorio Calibre (15-90ms)]
          -> [3. Cola Dinámica: Abierto | Urbano | Bosque | Interior (90-1800ms)]
          -> [4. Casquillo 3D + Eco de Impacto según Material]
```

### AU-28 · Capítulo 28: Vehículos terrestres
**Responsable:** Vehicle Audio Lead

- **Objetivos:** Construir síntesis multicapa por RPM, carga de motor, superficie de rodadura, suspensión y desgaste mecánico para todoterrenos, furgonetas, camiones y `Vehículos Especiales`.
- **Intención artística:** Motores diésel y gasolina vividos, con vibración metálica en chasis, crujidos de amortiguadores al saltar baches y traqueteo al ir bajos de combustible o dañados.
- **Intención emocional:** Sentir que el vehículo es un compañero mecánico frágil y vital en carreteras hostiles.
- **Reglas obligatorias:**
  - Cero loops fijos planos de motor; usar bancos granulares o multi-capa por RPM + carga del acelerador.
  - Paridad anti-P2W: los `Vehículos Especiales` (`Live Ops v1.2.5`, `AB-31`) poseen timbre único exclusivo de motor/escape sin ser ni más silenciosos ante IA/PvP ni más rápidos (`GDB-39`).
- **Estándares de calidad:** Diferenciación clara de rodadura entre asfalto, barro/tierra, grava costera y madera de puente.
- **Integración gameplay:** El sonido advierte al conductor antes de gripaje por daño, derrape o reserva crítica de combustible (`VehicleManager`, `GDB-18`, `GDB-33`).
- **Integración narrativa:** Los vehículos especiales cuentan su origen industrial/portuario a través de su carácter sonoro (`NB-24`, `NB-38`).
- **Integración artística:** Sincronizado con humo de escape, giro de ruedas y vibración de carrocería (`AB-31`, `AB-41`).
- **Integración técnica:** Telemetría directa desde físicas de rueda y RPM de `VehicleManager` (`TB-23`, `TB-31`).
- **Dependencias:** GDB (GDB-18, GDB-33, GDB-39) · TB (TB-23, TB-31) · AB (AB-31, AB-41) · NB (NB-24, NB-38)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, PE-TB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Ruido cansino de motor al conducir 10 minutos por la costa tapando la radio o conversaciones de escuadra. — *Mitigación:* Vista interior atenúa el escape 8 dB manteniendo graves cálidos y deja nítida la radio del salpicadero.
- **Criterios de aprobación:** Prueba completa de aceleración, frenada, derrape, colisión y conducción en 4 terrenos sin fases/flanging artificial.
- **Ejemplos prácticos:** Al bajar del 15% de salud mecánica, un traqueteo irregular en el bloque avisa acústicamente al jugador de que necesita reparar en la próxima parada.
- **Referencias cruzadas:** AU-29, AU-34, AU-35, AU-44

### AU-29 · Capítulo 29: Embarcaciones
**Responsable:** Vehicle Audio Lead & Principal Sound Designer

- **Objetivos:** Dar personalidad acústica al pilar naval del juego: lanchas neumáticas rápidas, botes de pesca, patrulleras y remolcadores cruzando el Estrecho.
- **Intención artística:** Combinar el motor fuera-borda/intraborda sumergido parcialmente con los golpes secos del casco sobre crestas de ola, espuma de estela y crujidos de madera o fibra.
- **Intención emocional:** Poder del mar abierto bajo los pies, emoción en travesías rápidas y vulnerabilidad en plena niebla nocturna.
- **Reglas obligatorias:**
  - Cuando la hélice sale brevemente del agua al saltar una ola grande en Temporal de Levante, el sonido del motor debe revolucionarse en vacío con pérdida súbita de carga hidráulica.
  - Paridad anti-P2W: apariencias y modelos especiales de barco mantienen exactamente el mismo perfil de detectabilidad por oído (`GDB-19`, `GDB-39`).
- **Estándares de calidad:** Separación nítida entre motor a popa, golpeo de proa 3D y lavado de estela trasero.
- **Integración gameplay:** El oído ayuda a estimar estado del mar, velocidad sin mirar marcadores y proximidad de embarcaciones en niebla cerrada (`GDB-19`, `GDB-20`).
- **Integración narrativa:** Acompaña travesías emblemáticas entre orillas y misiones de pecio (`NB-12`, `NB-22`).
- **Integración artística:** Sincronizado al fotograma con espuma de proa, hélices y cabeceo en `AB-19` y `AB-32`.
- **Integración técnica:** Acoplado a física de flotación y puntos de impacto de casco en `VehicleManager` (`TB-24`, `TB-31`).
- **Dependencias:** GDB (GDB-19, GDB-20, GDB-33, GDB-39) · TB (TB-24, TB-31) · AB (AB-19, AB-32) · NB (NB-12, NB-22)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0, Live Ops v1.2.5
- **Riesgos y Mitigación:** Sonido monótono de zumbido fueraborda durante travesías de 4 minutos. — *Mitigación:* Variación continua de carga por choque con cada ola paramétrica y modulación de timbre al girar timón.
- **Criterios de aprobación:** Travesía de costa a costa en mar calmo y en Temporal de Levante validada con auriculares y altavoces.
- **Ejemplos prácticos:** Al apagar el motor a 120m de un embarcadero vigilado por el Cartel, el silencio del agua golpeando suavemente la borda permite oír la conversación de los vigías en el muelle.
- **Referencias cruzadas:** AU-20, AU-28, AU-31, AU-34

---

## Parte V: Mezcla Dinámica, Audio 3D, Acústica y Chat Espacial (Capítulos 30–33)

### AU-30 · Capítulo 30: Sistema de mezcla dinámica
**Responsable:** Technical Audio Director & Audio Director

- **Objetivos:** Implementar una jerarquía HDR (High Dynamic Range) de 10 buses inteligentes (`DYNAMIC_MIX_BUS_MAP`) que mantenga claridad absoluta independientemente de cuántas explosiones, olas y voces coincidan.
- **Intención artística:** Simular cómo funciona el oído humano bajo estrés: en lugar de subir todos los volúmenes a la vez, la mezcla enfoca el primer plano dramático y empuja el fondo ligeramente atrás.
- **Intención emocional:** Limpieza cristalina y pegada profesional sin distorsión ni fatiga.
- **Reglas obligatorias:**
  - Jerarquía de prioridad estricta: 1) Diálogo/Voz y Accesibilidad, 2) Peligro Inmediato/Armas, 3) Movimiento Táctico, 4) Vehículos/Radio, 5) Música, 6) Ambiente Lejano.
  - Incluir 3 perfiles seleccionables en `SettingsManager`: Cine/Auriculares (Amplio), TV/Altavoces (Balanceado) y Móvil/Noche (Comprimido claro).
- **Estándares de calidad:** Cero picos por encima de `-1.0 dBTP` (True Peak Limiter certificado en todos los buses).
- **Integración gameplay:** Garantiza que las señales de peligro vital nunca queden sepultadas bajo música o motores (`GDB-33`, `GDB-35`).
- **Integración narrativa:** Asegura comprensión 100% del doblaje y emisiones de radio en plena tormenta (`NB-30`, `NB-43`).
- **Integración artística:** Análogo auditivo de la legibilidad visual y contraste UI de `AB-08` y `AB-37`.
- **Integración técnica:** Ejecutado en DSP nativo sobre `AudioMixer` / Middleware con snapshots de <0.1ms CPU (`TB-31`).
- **Dependencias:** GDB (GDB-33, GDB-34, GDB-35) · TB (TB-15, TB-31) · AB (AB-08, AB-37) · NB (NB-30, NB-43)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Efecto "bombeo" antinatural si los tiempos de ataque/liberación del sidechain son demasiado agresivos. — *Mitigación:* Curvas musicales suaves (`Attack 40ms / Release 350ms`) y uso de EQ dinámico en lugar de solo bajar ganancia global.
- **Criterios de aprobación:** Medición integrada ITU-R BS.1770 en los 3 perfiles de `SettingsManager` durante combate + tormenta + diálogo.
- **Ejemplos prácticos:** Cuando Elena llama por `144.8 MHz` mientras conduces bajo lluvia fuerte, la lluvia y el motor bajan selectivamente entre 800 Hz y 3 kHz dejando su voz nítida sin sensación de apagón falso.
- **Referencias cruzadas:** AU-01, AU-02, AU-31, AU-42, AU-44

```text
[Master -24 LUFS / -1dBTP]
 ├── Voice Bus (P1) ──[Sidechain -6dB]──> Music Bus / Ambient Bus
 ├── Proximity SFU (P1) ──[Duck -8dB]──> Radio Bus
 ├── SFX Bus
 │    ├── Weapons & Threats (P2) ──[Transient Duck -3dB]──> Music
 │    ├── Foley & Interaction (P3)
 │    └── Vehicles & Vessels (P4)
 └── UI & Accessibility Bus (Bypass Oclusión/Reverb)
```

### AU-31 · Capítulo 31: Audio espacial 3D
**Responsable:** Audio Systems Architect

- **Objetivos:** Permitir localización precisa en 360 grados (azimut, elevación aproximada y distancia) compatible con estéreo clásico, auriculares HRTF binaurales y sistemas 5.1/7.1.
- **Intención artística:** Que cerrar los ojos en un patio te permita señalar con exactitud en qué piso y esquina está recargando un francotirador.
- **Intención emocional:** Presencia física absoluta dentro del mundo abierto.
- **Reglas obligatorias:**
  - Cada categoría de emisor posee curva personalizada de atenuación por distancia y dispersión (`Spread`): los disparos lejanos se cierran en foco puntual mientras las olas mantienen amplitud abierta.
  - Modo Binaural/HRTF seleccionable automáticamente en auriculares en PC, Tablet y Móvil.
- **Estándares de calidad:** Margen de error medio en pruebas de localización angular de fuentes <= ±12° en plano horizontal.
- **Integración gameplay:** Ventaja informativa justa en combate táctico y detección de embarcaciones/vehículos en niebla cerrada (`GDB-19`, `GDB-22`, `GDB-33`).
- **Integración narrativa:** Posiciona voces de NPCs y eventos dinámicos con coherencia física real (`NB-24`, `NB-32`).
- **Integración artística:** Coincide exactamente con marcadores diegéticos y dirección de mirada (`AB-40`, `AB-41`).
- **Integración técnica:** Posición de oyente híbrida (`Camera Position` para rotación + `Player Character` para distancia de atenuación en 3ª persona `TB-31`).
- **Dependencias:** GDB (GDB-19, GDB-22, GDB-33) · TB (TB-27, TB-31) · AB (AB-40, AB-41) · NB (NB-24, NB-32)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Error típico de cámara en tercera persona donde sonidos tras la espalda del personaje se escuchan delante por estar detrás de la cámara. — *Mitigación:* Listener dividido obligatorio: atenuación calculada desde la cabeza del avatar y paneo/orientación desde la cámara.
- **Criterios de aprobación:** Test de localización 360° con ojos cerrados en 3ª persona superado por QA de Audio.
- **Ejemplos prácticos:** Al girar la cámara sobre cubierta en la niebla, el tintineo de una boya a babor mantiene exactamente su ángulo relativo mientras la distancia se mide desde el propio timón.
- **Referencias cruzadas:** AU-26, AU-27, AU-32, AU-33

### AU-32 · Capítulo 32: Oclusión, reflexión y reverberación
**Responsable:** Technical Audio Director

- **Objetivos:** Simular acústica geométrica creíble (paredes bloqueando agudos, sonidos rodeando esquinas en callejones, eco diferenciado en muelles, bosques y cuevas) dentro de presupuestos estrictos multiplataforma.
- **Intención artística:** Los materiales reales del Estrecho (cal gruesa, chapa fina, agua reflectante, pino absorbente) moldean cada sonido emitido.
- **Intención emocional:** Inmersión física que distingue al instante un disparo tras muro de ladrillo de uno al otro lado de una lona.
- **Reglas obligatorias:**
  - En PC se ejecuta trazado de rayos acústicos ligero (hasta 16 rayos/frame distribuidos); en Tablets/Móviles se usa propagación por portales + raycast directo amortiguado (<0.5ms CPU).
  - Diferenciar grosor/material al ocluir: muro de hormigón (`-14 dB / LPF 600 Hz`) vs chapa/madera (`-7 dB / LPF 1.8 kHz`).
- **Estándares de calidad:** Cero saltos bruscos de oclusión al moverse tras pilares delgados (`Smoothing Window 120ms`).
- **Integración gameplay:** Informa de cobertura sólida vs blanda y advierte enemigos acercándose por esquinas de pasillo mediante difracción acústica (`GDB-18`, `GDB-22`).
- **Integración narrativa:** Da gravedad íntima a conversaciones tras puertas o en túneles del Peñón (`NB-10`, `NB-26`).
- **Integración artística:** Clasificación de materiales acústicos vinculada al catálogo físico/PBR de `AB-09` y `AB-10`.
- **Integración técnica:** Sistema escalable por tier gráfico/CPU conforme a `TB-28`, `TB-29`, `TB-30` y `TB-31`.
- **Dependencias:** GDB (GDB-18, GDB-22, GDB-33) · TB (TB-28, TB-29, TB-30, TB-31) · AB (AB-09, AB-10, AB-34) · NB (NB-10, NB-26)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Pérdida de framerate en teléfonos de gama media si cada bala o paso lanza múltiples raycasts síncronos. — *Mitigación:* Presupuesto fijo escalonado (`Ray Budget`) y caché espacial temporal de oclusión por emisor activo (`AU-44`).
- **Criterios de aprobación:** Perfilado CPU de oclusión <= 0.8ms en PC y <= 0.4ms en móvil objetivo.
- **Ejemplos prácticos:** Un Corredor gritando detrás de un contenedor de acero en Puerto Bahía suena apagado en agudos hasta que dobla la esquina, momento en que la difracción abre progresivamente el brillo de su voz.
- **Referencias cruzadas:** AU-23, AU-31, AU-42, AU-44

### AU-33 · Capítulo 33: Chat de proximidad con posicionamiento espacial
**Responsable:** Audio Systems Architect & Multiplayer Lead

- **Objetivos:** Integrar el chat de voz de proximidad (`GDB-32`, `TB-33`) directamente en la física acústica 3D del Estrecho para cooperación táctica, encuentros diplomáticos y rol emergente.
- **Intención artística:** La voz de un compañero o desconocido se comporta igual que cualquier otro sonido físico del mundo: eco en hangares, amortiguamiento tras puertas cerradas y paso automático a radio VHF cuando te alejas más allá de 45 metros.
- **Intención emocional:** Realismo electrizante al escuchar a otro operador susurrando en la niebla o pidiendo ayuda por radio desde la costa opuesta.
- **Reglas obligatorias:**
  - Rango físico directo de 0 a 45 metros (con atenuación y oclusión real); más allá de 45m, si pertenecen a la misma escuadra o canal VHF sintonizado, conmuta suavemente a filtro de radio con ruido de distancia.
  - Controles obligatorios accesibles: Pulsador de Susurro/Normal/Grito, Push-to-Talk vs Detección de Voz, Silencio inmediato individual/global y filtro anti-toxicidad.
- **Estándares de calidad:** Latencia vidrio-a-vidrio <= 120ms vía SFU (`TB-33`) con cancelación de eco (`AEC`) y supresión de ruido de fondo activas en móviles.
- **Integración gameplay:** En zonas de riesgo/PvP, hablar fuerte cerca de enemigos o Afectados genera alerta sonora detectable (`GDB-31`, `GDB-32`).
- **Integración narrativa:** Materializa la identidad ficcional de operadores comunicándose en frecuencias compartidas (`NB-35`, `NB-36`).
- **Integración artística:** Animación discreta labial y micro-indicador visual no intrusivo en cabeza/HUD (`AB-37`, `AB-40`).
- **Integración técnica:** Ingesta de streams Opus desde SFU hacia canales 3D espaciales del mixer (`TB-32`, `TB-33`).
- **Dependencias:** GDB (GDB-30, GDB-31, GDB-32, GDB-33, GDB-35) · TB (TB-31, TB-32, TB-33) · AB (AB-37, AB-40) · NB (NB-35, NB-36)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0, Trust & Safety
- **Riesgos y Mitigación:** Eco de altavoces en teléfonos o sobrecarga de red al coincidir 25 jugadores en Puerto Bahía. — *Mitigación:* AEC por hardware en iOS/Android y tope duro SFU de los 6 hablantes más cercanos/escuadra (`TB-33`).
- **Criterios de aprobación:** Pruebas cross-play PC-Tablet-Móvil con 12 jugadores cercanos verificando oclusión 3D, conmutación VHF y 0 eco.
- **Ejemplos prácticos:** Tu amigo entra dentro de una nave industrial mientras tú vigilas fuera: su voz coge inmediatamente el eco metálico del hangar desde la puerta entreabierta.
- **Referencias cruzadas:** AU-30, AU-31, AU-32, AU-41

---

## Parte VI: Radio del Mundo, Doblaje, NPCs, UI y Accesibilidad (Capítulos 34–41)

### AU-34 · Capítulo 34: Radio del mundo
**Responsable:** Audio Director & Dialogue Director

- **Objetivos:** Convertir la red radiofónica (`RADIO_STATIONS_CATALOG`) en un sistema vivo accesible tanto en receptores físicos de refugios/muelles como desde vehículos, lanchas y radio portátil.
- **Intención artística:** Sensación tangible de sintonizar ondas reales sobre el agua: desvanecimiento selectivo, interferencia eléctrica durante tormentas solares o temporales y solapamiento breve entre canales adyacentes al mover el dial.
- **Intención emocional:** Compañía humana en travesías solitarias y conexión permanente con el pulso político del Estrecho.
- **Reglas obligatorias:**
  - La `Frecuencia 144.8 MHz` permanece fiel al canon de `DataManager` (`lore_03`) y `NB-30` como canal histórico de socorro y misterio.
  - Cambio de frecuencia acompañado de barrido corto auténtico de estática analógica.
- **Estándares de calidad:** Sincronía en tiempo de reloj mundial: en multijugador cooperativo, todos los pasajeros del mismo coche o barco escuchan la misma emisión simultáneamente.
- **Integración gameplay:** Permite recibir alertas de clima, cambios económicos y eventos mundiales mientras exploras sin abrir menús (`GDB-29`, `GDB-33`).
- **Integración narrativa:** Canal estructural definido en `NB-30` con dos lecturas opuestas de cada noticia mayor.
- **Integración artística:** Dial físico analógico en salpicaderos, barcos y receptores de refugio (`AB-31`, `AB-32`, `AB-34`).
- **Integración técnica:** Planificador sincronizado por seed/servidor conectado a eventos `EventBus` (`TB-10`, `TB-31`, `TB-38`).
- **Dependencias:** GDB (GDB-19, GDB-29, GDB-33) · TB (TB-10, TB-31, TB-32, TB-38) · AB (AB-31, AB-32, AB-34) · NB (NB-29, NB-30, NB-31)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Live Ops v1.2.5
- **Riesgos y Mitigación:** Interrumpir líneas importantes de radio por un cambio breve de clima o colisión menor. — *Mitigación:* Buffer de recuperación: si un diálogo presencial corta un boletín importante, este puede consultarse en el historial del Códice.
- **Criterios de aprobación:** Sincronía verificada entre dos jugadores dentro del mismo vehículo sintonizando las 5 emisoras.
- **Ejemplos prácticos:** Durante `Temporal de Levante`, al navegar mar adentro, la música de la 98.4 FM pierde claridad entre chasquidos atmosféricos dando mayor urgencia al parte náutico.
- **Referencias cruzadas:** AU-35, AU-36, AU-38, AU-48

### AU-35 · Capítulo 35: Emisoras musicales
**Responsable:** Music Director & Live Ops Audio Lead

- **Objetivos:** Componer y licenciar piezas musicales originales diegéticas para `Radio Libre Nueva Ceuta`, `Frecuencia Pirata de la Bruma`, `Archivo Costero` y los reproductores personales de refugio.
- **Intención artística:** Música "escrita e interpretada dentro del mundo": cantautores acústicos locales, piezas instrumentales costeras, grabaciones de vinilo recuperadas previas a 2024 y rock alternativo seco sin estridencias.
- **Intención emocional:** Aportar identidad cultural auténtica, humor resiliente y nostalgia cálida sin chocar con la banda sonora original.
- **Reglas obligatorias:**
  - 100% libre de problemas de copyright para streamers/creadores de contenido: toda música de emisoras cuenta con derechos propios completos o modo "Streamer Safe" garantizado (`AU-41`).
- **Estándares de calidad:** Mínimo 35 pistas únicas en lanzamiento repartidas por emisora, ampliables cada temporada vía `Live Ops v1.2.5`.
- **Integración gameplay:** Vinculado a la categoría de tienda `Música para Refugios` y dial vehicular/naval (`GDB-18`, `GDB-39`).
- **Integración narrativa:** Las letras reflejan sutilmente el mundo del Estrecho sin mencionar mecánicas artificiales (`NB-30`, `NB-37`).
- **Integración artística:** Carátulas y cassettes coleccionables diseñados con el estilo editorial de `AB-35` y `AB-38`.
- **Integración técnica:** Streaming optimizado `Voris/Opus 96–128 kbps` con descarga progresiva en móvil (`TB-31`, `TB-38`).
- **Dependencias:** GDB (GDB-18, GDB-33, GDB-39) · TB (TB-31, TB-38) · AB (AB-35, AB-38) · NB (NB-30, NB-37, NB-38)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, Legal/Streaming
- **Riesgos y Mitigación:** Reclamaciones DMCA en directos de Twitch/YouTube si se licencian canciones comerciales mal acotadas. — *Mitigación:* Producción 100% in-house / licencia perpetua mundial libre de Content-ID para todo el catálogo.
- **Criterios de aprobación:** Certificación legal de 0 strikes DMCA y verificación de contraste limpio entre emisoras.
- **Ejemplos prácticos:** Mientras reparas una valla en tu refugio al anochecer, la emisora 106.8 FM pincha una guitarra instrumental grabada en cinta con leve crepitar cálido.
- **Referencias cruzadas:** AU-14, AU-15, AU-34, AU-36

### AU-36 · Capítulo 36: Noticias y boletines
**Responsable:** Dialogue Director & Live Ops Narrative Lead

- **Objetivos:** Producir cuñas breves de noticias dinámicas que reaccionan a misiones principales completadas, cambios de precios en puertos y eventos mundiales.
- **Intención artística:** Locutores con personalidad editorial opuesta: la prudencia cívica de Nueva Ceuta, la frialdad burocrática de la Guardia y el sarcasmo callejero del Cartel.
- **Intención emocional:** Confirmar al jugador que sus actos trascendieron la pantalla local y resonaron en ambas orillas.
- **Reglas obligatorias:**
  - Regla de caducidad y cooldown: ninguna noticia de misión antigua se repite tras cambiar de Acto o pasados 45 minutos en la misma sesión.
  - Duración máxima de boletín: 15–28 segundos.
- **Estándares de calidad:** Procesado idéntico al carácter técnico de cada emisora (`RADIO_STATIONS_CATALOG`) + separación musical de jingle de 2 segundos.
- **Integración gameplay:** Anuncia escaseces/excedentes económicos reales de `FactionEconomyManager` y ventanas de eventos de `LiveOpsManager` (`GDB-14`, `GDB-29`).
- **Integración narrativa:** Ejecuta en audio las noticias y tablones de `NB-30` y `NB-31`.
- **Integración artística:** Reforzado por carteles y portadas visuales actualizadas en puertos (`AB-36`).
- **Integración técnica:** Ensamblado modular (`Jingle + Titular + Contexto`) disparado por `EventBus` (`TB-10`, `TB-31`, `TB-38`).
- **Dependencias:** GDB (GDB-14, GDB-29, GDB-33) · TB (TB-10, TB-31, TB-38) · AB (AB-36) · NB (NB-30, NB-31, NB-37)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Localization, Live Ops v1.2.5
- **Riesgos y Mitigación:** Desfase entre el titular leído en radio y el estado económico real del servidor/sesión. — *Mitigación:* Validación previa de estado (`Precondition Check`) justo antes de lanzar la cola del boletín.
- **Criterios de aprobación:** Pruebas integradas verificando que cada uno de los 8 eventos mundiales y 5 cierres de Acto disparan boletín correcto.
- **Ejemplos prácticos:** Al activar el evento `Festival del Puerto`, la 103.2 FM abre con el aviso oficial de suspensión de tasas en Muelle 2 seguido por el comentario irónico en la 89.1 FM.
- **Referencias cruzadas:** AU-34, AU-35, AU-37, AU-48

### AU-37 · Capítulo 37: Doblaje
**Responsable:** Dialogue Director & Voice Director

- **Objetivos:** Planificar, grabar, editar y localizar todas las voces del juego (Español origen + Inglés + idiomas adicionales priorizados) manteniendo paridad emocional, sincronía y calidad técnica homogénea.
- **Intención artística:** Respetar la identidad original mediterránea en la versión española y conservar el realismo seco sin exageraciones en la adaptación inglesa y demás idiomas.
- **Intención emocional:** Autenticidad humana sin voces de "locutor de anuncio".
- **Reglas obligatorias:**
  - Grabar en cadena única calibrada (`Neumann U87 / MKH 416` o equivalente de estudio certificado, 24-bit / 48 kHz WAV mono seco sin reverberación añadida).
  - Toda localización debe respetar holgura de duración para no cortar animaciones ni líneas de radio (`NB-40`).
- **Estándares de calidad:** Suelo de ruido <= -65 dBFS, normalización RMS uniforme por perfil de volumen y cero sibilancias agresivas o plosives.
- **Integración gameplay:** Voces de combate, avisos tácticos de aliados y misiones claras incluso en acción intensa (`GDB-23`, `GDB-33`).
- **Integración narrativa:** Cumple al 100% los guiones y especificaciones de `NB-40` y `NB-43`.
- **Integración artística:** Generación precisa de curvas de lip-sync y expresión facial para `AB-26` y `AB-40`.
- **Integración técnica:** Compresión adaptada por idioma y streaming bajo demanda para no multiplicar el tamaño del paquete móvil (`TB-15`, `TB-30`, `TB-31`).
- **Dependencias:** GDB (GDB-23, GDB-33, GDB-35) · TB (TB-15, TB-30, TB-31) · AB (AB-26, AB-40) · NB (NB-29, NB-40, NB-43)
- **Biblias afectadas ante cambio:** Localization, PE-TB-1.0, PE-NB-1.0
- **Riesgos y Mitigación:** Paquetes de idioma gigantes que expulsen la descarga móvil de 4 GB o diferencias de volumen entre tandas grabadas meses aparte. — *Mitigación:* Descarga modular por idioma seleccionado + perfil de calibración maestro compartido en cada estudio remoto.
- **Criterios de aprobación:** Aprobación de lote maestro verificando consistencia tímbrica entre sesiones de Año 0 y sesiones de Live Ops.
- **Ejemplos prácticos:** Las líneas de combate en lluvia de Elena y Varga se graban en toma abierta + toma contenida con el mismo micrófono de cañón para conservar distancia física creíble.
- **Referencias cruzadas:** AU-38, AU-39, AU-43, AU-44

### AU-38 · Capítulo 38: Dirección de actores de voz
**Responsable:** Voice Director & Narrative Director

- **Objetivos:** Traducir `NB-43` (Guía para actores de voz) a metodología práctica de dirección en cabina: contexto dramático, niveles de esfuerzo físico y firma acústica única de cada protagonista y antagonista.
- **Intención artística:** Cada personaje principal posee una cadencia respiratoria, registro y vocabulario físico propio: Elena cálida pero fatigada, Varga preciso y contenido, Darío ágil con sonrisa torcida, Nadia resolutiva.
- **Intención emocional:** Conexión inmediata con el alma de los personajes sin sobreactuación teatral.
- **Reglas obligatorias:**
  - El Voice Director y un representante de Narrativa asisten a toda sesión de elenco principal para responder dudas de relación/pasado (`NB-18`).
  - Grabación sistemática de 3 estados vocales para NPCs de acción: Reposo/Refugio, Alerta/Susurro y Esfuerzo/Combate.
- **Estándares de calidad:** Hoja de sesión previa con contexto de escena, mapa emocional y referencia sonora del entorno donde ocurre el diálogo.
- **Integración gameplay:** La variación de esfuerzo vocal refleja salud baja, cansancio (`PlayerManager`) y estado de alerta enemiga (`GDB-11`, `GDB-22`).
- **Integración narrativa:** Encarna directamente las directrices de actuación de `NB-15`, `NB-17`, `NB-42` y `NB-43`.
- **Integración artística:** Acoplado a las micro-expresiones y lenguaje corporal de `AB-40` (`NB-42`).
- **Integración técnica:** Etiquetado estricto en metadatos (`Intensity_Low/Mid/High`, `Environment_Open/Radio`) para selección automática en runtime (`TB-17`, `TB-31`).
- **Dependencias:** GDB (GDB-11, GDB-22, GDB-23) · TB (TB-17, TB-31) · AB (AB-26, AB-40) · NB (NB-15, NB-17, NB-18, NB-42, NB-43)
- **Biblias afectadas ante cambio:** PE-NB-1.0, Localization
- **Riesgos y Mitigación:** Lectura plana sin saber a qué distancia está el interlocutor ni el ruido de viento real de la escena. — *Mitigación:* Reproducción de guía ambiental en auriculares del actor (sin sangrar al micro) cuando la escena ocurre en tormenta o cubierta.
- **Criterios de aprobación:** Casting y primeras sesiones piloto validadas en motor con cámara real antes de grabar diálogos masivos.
- **Ejemplos prácticos:** Antes de grabar la confrontación de `M-28`, el actor de Mateo Varga escucha el ambiente frío del despacho portuario y realiza la toma a baja intensidad sin gritar, respetando el subtexto de `NB-42`.
- **Referencias cruzadas:** AU-37, AU-39, AU-45

### AU-39 · Capítulo 39: Conversaciones dinámicas entre NPC
**Responsable:** Dialogue Director & AI Audio Lead

- **Objetivos:** Implementar técnicamente la reproducción natural, espacializada y no saturada de conversaciones ambientales entre NPCs y barks tácticos (`NB-32`).
- **Intención artística:** Voces que se cruzan con pausas humanas creíbles, pequeñas muletillas, miradas mutuas y reacción física si un jugador se acerca demasiado o dispara.
- **Intención emocional:** Sentir comunidades vivas que hablan entre ellas sobre sus problemas reales, no autómatas recitando frases sueltas.
- **Reglas obligatorias:**
  - Límite duro de 1 conversación ambiental audible en un radio de 20 metros (`NB-32`).
  - Si el jugador inicia combate o corre cerca, la conversación se interrumpe con un "corte natural de alerta" ("¿Oíste eso?" / silencio seco) en lugar de seguir hablando como si nada pasara.
- **Estándares de calidad:** Sistema de turno modular sin huecos mecánicos de 2 segundos entre réplica A y réplica B.
- **Integración gameplay:** Revela chismes útiles sobre comercio, patrullas y atajos mientras escuchas con discreción (`GDB-09`, `GDB-23`).
- **Integración narrativa:** Ejecuta en motor toda la especificación literaria de `NB-32`.
- **Integración artística:** Sincronizado con gestos cotidianos y contacto visual IK de `AB-27` y `AB-40`.
- **Integración técnica:** Coordinador de turnos en `AIManager` + `AudioManager` con pool reducido de voces virtuales (`TB-16`, `TB-17`, `TB-31`).
- **Dependencias:** GDB (GDB-09, GDB-23, GDB-33) · TB (TB-16, TB-17, TB-31) · AB (AB-27, AB-40) · NB (NB-16, NB-32)
- **Biblias afectadas ante cambio:** PE-NB-1.0, PE-TB-1.0
- **Riesgos y Mitigación:** Voces duplicadas cuando dos guardias cercanos comparten exactamente el mismo timbre de actor. — *Mitigación:* Asignación exclusiva de perfiles vocales dentro de un radio de 40 metros por el gestor de spawns.
- **Criterios de aprobación:** Paseo por mercado de Nueva Ceuta confirmando interrupciones naturales, cero solapamiento y cero voces repetidas juntas.
- **Ejemplos prácticos:** Dos operarios discuten sobre el precio del gasóleo en el muelle; al pasar con una camioneta cerca, suben brevemente la voz sobre el motor y pausan mirando el vehículo.
- **Referencias cruzadas:** AU-16, AU-32, AU-37, AU-38

### AU-40 · Capítulo 40: Audio de interfaz (UI/UX)
**Responsable:** Principal Sound Designer & UI Audio Lead

- **Objetivos:** Diseñar una familia cohesiva de sonidos de interfaz que armonice con la estética editorial-táctil de `AB-37` y los cues fundacionales ya implementados en `AudioManager` (`hover`, `confirm`, `back`, `save`, `error`).
- **Intención artística:** Inspiración táctil en mecanismos analógicos de precisión: latón apagado, clic de interruptor de consola naval, papel grueso de carta náutica y armónicos cálidos contenidos.
- **Intención emocional:** Transmitir solidez, elegancia sobria y calma operativa incluso al navegar tablas complejas o inventarios.
- **Reglas obligatorias:**
  - Cero pitidos láser futuristas ni sonidos agudos chirriantes de videojuego arcade.
  - Mantener compatibilidad exacta con los 5 cues clave (`hover`, `confirm`, `back`, `save`, `error`) y los cues de recompensa (`quest`, `loot`) definidos en `AudioManager.ts`.
  - En pantallas táctiles (Tablets y Móviles), suprimir el sonido `hover` ya que no existe puntero flotante continuo (`GDB-34`).
- **Estándares de calidad:** Duración máxima de cues de navegación estándar <= 90ms; envolvente limpia sin clics de corte.
- **Integración gameplay:** Aporta confirmación inmediata sin mirar el botón al equipar armas, guardar partida o confirmar compra/trueque (`GDB-15`, `GDB-34`).
- **Integración narrativa:** Usa acentos suaves tipo radio/carta náutica al abrir el Códice o el registro de misiones (`NB-28`, `NB-30`).
- **Integración artística:** Sincronizado en velocidad y tono sobrio con micro-transiciones UI de `AB-37` y `AB-38`.
- **Integración técnica:** Residente 100% en memoria RAM sin compresión lenta en `UI & Accessibility Bus` (`TB-25`, `TB-31`).
- **Dependencias:** GDB (GDB-15, GDB-33, GDB-34) · TB (TB-25, TB-31) · AB (AB-37, AB-38) · NB (NB-28, NB-30)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-AB-1.0
- **Riesgos y Mitigación:** Fatiga por repetición aguda al recorrer listas largas con teclado/mando. — *Mitigación:* Alternancia sutil de 3 micro-variaciones apagadas en `hover` con ganancia muy baja (`-24 dB`).
- **Criterios de aprobación:** Pruebas de navegación en PC (ratón + mando), Tablet y Móvil táctil verificando respuesta instantánea y limpia.
- **Ejemplos prácticos:** El cue `save` suena como una tríada breve cálida resonando sobre una caja metálica apagada, confirmando serenamente que el progreso se ha guardado.
- **Referencias cruzadas:** AU-04, AU-25, AU-41

### AU-41 · Capítulo 41: Señales sonoras para accesibilidad
**Responsable:** Audio Director & Accessibility Lead

- **Objetivos:** Cumplir la norma "El sonido debe ser accesible para todos los jugadores" y los estándares de `GDB-35` y `AB-47` tanto para personas con pérdida auditiva como para jugadores con baja visión.
- **Intención artística:** Diseñar señales sonoras inequívocas por timbre y patrón rítmico (no solo por volumen) más una traducción visual opcional de cada evento sonoro crítico.
- **Intención emocional:** Inclusión plena y digna sin obligar a activar modos "feos" o molestos.
- **Reglas obligatorias:**
  - Modo Radar/Visualizador Acústico Opcional (`Visual Sound Cues`): traduce pasos enemigos, dirección de disparos, bocinas y alertas de radio en indicadores direccionales limpios de `AB-47`.
  - Subtítulos avanzados configurables: tamaño, opacidad, identificación de hablante y descripción de sonidos ambientales narrativos (`[Sirena lejana de niebla]`).
  - Alternancia Mono Downmix real, reducción de zumbidos agudos (`Tinnitus Filter` / corte configurable 6–10 kHz), y modo "Streamer Safe" para música.
- **Estándares de calidad:** Cumplimiento estricto de pautas Xbox Accessibility Guidelines (XAG) y `GDB-35` en controles de audio.
- **Integración gameplay:** Permite jugar competitiva y cooperativamente en igualdad de condiciones sin depender exclusivamente del oído ni sufrir saturación sensorial (`GDB-35`).
- **Integración narrativa:** Asegura acceso completo a grabaciones (`NB-29`), radio (`NB-30`) y diálogos ambientales (`NB-32`) vía subtítulos.
- **Integración artística:** Emparejado con tipografía escalable y señalética de alto contraste de `AB-39` y `AB-47`.
- **Integración técnica:** Preferencias persistidas en `SettingsManager` (`monoAudio`, `tinnitusFilter`, `visualAudioCues`, `subtitleScale` `TB-15`, `TB-31`).
- **Dependencias:** GDB (GDB-33, GDB-35) · TB (TB-15, TB-31) · AB (AB-37, AB-39, AB-47) · NB (NB-29, NB-30, NB-32, NB-40)
- **Biblias afectadas ante cambio:** PE-GDB-1.0, PE-AB-1.0, QA Bible
- **Riesgos y Mitigación:** Desincronizar subtítulos descriptivos con el estado real del sonido en multijugador. — *Mitigación:* Disparar el subtítulo/indicador visual desde el mismo evento de emisión acústica que lanza el clip de audio.
- **Criterios de aprobación:** Validación jugando una incursión completa con sonido silenciado (solo pistas visuales/subtítulos) y otra con asistencia auditiva reforzada.
- **Ejemplos prácticos:** Un jugador con hipoacusia unilateral activa `Downmix Mono` + indicadores discretos de origen acústico, leyendo inmediatamente que un disparo provino del sector sudeste.
- **Referencias cruzadas:** AU-30, AU-33, AU-40, AU-47

---

## Parte VII: Optimización Multiplataforma, Pipeline, Unity 6 y QA (Capítulos 42–47)

### AU-42 · Capítulo 42: Optimización para PC
**Responsable:** Technical Audio Director

- **Objetivos:** Exprimir al máximo el hardware de escritorio (`TB-28`) ofreciendo fidelidad espacial completa, trazado acústico rico y 96–128 voces físicas simultáneas dentro de presupuestos estables.
- **Intención artística:** Aprovechar la reserva de CPU/RAM en PC para reflejar cada rebote en acantilados, capas musicales completas y muestras sin compresión excesiva.
- **Intención emocional:** Inmersión de referencia en auriculares de estudio o altavoces envolventes.
- **Reglas obligatorias:**
  - Presupuesto objetivo en PC: <= 14% de 1 hilo dedicado de audio (asíncrono en Audio Thread), RAM residente <= 320 MB y 96–128 voces físicas máximas.
  - Soporte nativo para Estéreo, Auriculares Binaurales (HRTF) y 5.1/7.1 Surround.
- **Estándares de calidad:** Cero micro-stuttering por carga síncrona de audio (`Streaming Async Preload`).
- **Integración gameplay:** Máxima precisión de alcance espacial en combates largos y temporales marinos (`GDB-22`, `GDB-33`).
- **Integración narrativa:** Calidad íntegra en diálogos, grabaciones y música narrativa (`NB-29`, `NB-43`).
- **Integración artística:** Complementa la fidelidad visual Ultra/Alta de `AB-44` y `AB-45`.
- **Integración técnica:** Alineado exactamente con los presupuestos PC de `TB-28` y memoria de `TB-30`/`TB-31`.
- **Dependencias:** GDB (GDB-33, GDB-34) · TB (TB-28, TB-30, TB-31) · AB (AB-44, AB-45) · NB (NB-29, NB-43)
- **Biblias afectadas ante cambio:** PE-TB-1.0, QA Bible
- **Riesgos y Mitigación:** Desperdiciar RAM cargando en memoria pistas largas que deberían ir en streaming. — *Mitigación:* Regla estricta: todo clip > 8 segundos va en modo `Streaming` salvo disparos críticos y UI.
- **Criterios de aprobación:** Captura en Unity Profiler bajo combate masivo en Puerto Bahía cumpliendo CPU/RAM de `TB-28`.
- **Ejemplos prácticos:** Las colas ambientales de disparos en PC usan convolución ligera real de muelle/túnel mientras la música fluye en stems 48 kHz desde disco.
- **Referencias cruzadas:** AU-31, AU-32, AU-43, AU-44

### AU-43 · Capítulo 43: Optimización para Tablets
**Responsable:** Technical Audio Director

- **Objetivos:** Adaptar mezcla, voces simultáneas y compresión para Tablets (`TB-29`), compensando altavoces estéreo integrados de rango medio frente a auriculares.
- **Intención artística:** Mantener el alma atmosférica del Estrecho asegurando que ni las voces de diálogo ni el oleaje desaparezcan en altavoces pequeños de chasis fino.
- **Intención emocional:** Experiencia fluida, portátil y sin distorsión por resonancia de altavoz.
- **Reglas obligatorias:**
  - Presupuesto objetivo en Tablet: <= 64 voces físicas, RAM residente <= 160 MB, tasa de muestreo de mezcla 48 kHz (downsampled DSP si baja de tier térmico).
  - Detección automática de salida (`Altavoces Integrados` vs `Auriculares`): en altavoces aplica filtro de protección <90 Hz y realce suave de inteligibilidad vocal.
- **Estándares de calidad:** Cero saturación térmica tras 60 minutos de juego continuo.
- **Integración gameplay:** Mantiene respuesta nítida de alertas y UI táctil (`GDB-33`, `GDB-34`).
- **Integración narrativa:** Garantiza claridad de doblaje y radio sin requerir subir el volumen al máximo (`NB-40`).
- **Integración artística:** Sincronizado con los presupuestos de Tablet de `AB-45` y `AB-46`.
- **Integración técnica:** Perfiles de calidad escalonados implementados en `TB-29` y `TB-31`.
- **Dependencias:** GDB (GDB-33, GDB-34) · TB (TB-29, TB-30, TB-31) · AB (AB-45, AB-46) · NB (NB-30, NB-40)
- **Biblias afectadas ante cambio:** PE-TB-1.0, QA Bible
- **Riesgos y Mitigación:** Pérdida de graves que haga sonar vacíos los motores diésel o el Temporal de Levante en iPad/Android Tablet. — *Mitigación:* Armónicos sintéticos controlados en 150–300 Hz (`Psychoacoustic Bass Enhancement`) cuando detecta altavoz integrado.
- **Criterios de aprobación:** Pruebas en hardware Tablet real en habitación normal confirmando inteligibilidad al 50% de volumen.
- **Ejemplos prácticos:** Al conectar unos auriculares Bluetooth a la Tablet, el motor conmuta automáticamente del perfil Altavoz al perfil Binaural completo en <200ms.
- **Referencias cruzadas:** AU-30, AU-42, AU-44, AU-47

### AU-44 · Capítulo 44: Optimización para Teléfonos móviles
**Responsable:** Technical Audio Director & Audio Systems Architect

- **Objetivos:** Garantizar un sonido digno de AAA en teléfonos móviles (`TB-30`) con un techo duro de 32 voces físicas, RAM <= 85 MB, mínimo consumo de batería y huella de descarga contenida.
- **Intención artística:** Compensar las limitaciones físicas sin empobrecer la emoción: menos sonidos simultáneos, pero mejor elegidos (`Priority Virtualization`).
- **Intención emocional:** Que jugar en móvil con o sin auriculares se sienta igual de inmersivo e inteligible que en escritorio.
- **Reglas obligatorias:**
  - Límite estricto en Móvil: máximo 32 voces físicas simultáneas (emisores lejanos pasan a modo `Virtual` sin consumir CPU DSP).
  - Oclusión optimizada: sustituye raycasts geométricos múltiples por portal único + amortiguamiento sencillo; frecuencia de muestreo interna de banco comprimido (`Opus/Vorbis` Q4–Q6, 24–48 kHz según categoría).
  - Curva de mezcla específica `Mobile Speaker Profile` para microaltavoz único/estéreo cercano: corte <140 Hz, compresor firme para poder escuchar pasos jugando en transporte público o exterior.
- **Estándares de calidad:** Consumo CPU del hilo de audio <= 5% en dispositivos de referencia gama media y peso total de audio base <= 450 MB tras compresión.
- **Integración gameplay:** Garantiza 0 caídas de framerate en tiroteos móviles y lectura exacta de amenazas (`GDB-33`, `GDB-34`).
- **Integración narrativa:** Conserva 100% intactos los diálogos clave y boletines descargando idiomas bajo demanda (`NB-40`, `AU-37`).
- **Integración artística:** Alineado con el presupuesto térmico y de rendimiento móvil de `AB-46` y `TB-30`.
- **Integración técnica:** Ejecución estricta del presupuesto de voces, culling y compresión de `TB-30` y `TB-31`.
- **Dependencias:** GDB (GDB-33, GDB-34, GDB-35) · TB (TB-30, TB-31, TB-33) · AB (AB-46) · NB (NB-40, NB-43)
- **Biblias afectadas ante cambio:** PE-TB-1.0, QA Bible, Production Bible
- **Riesgos y Mitigación:** Que la música o lluvia constante expulse del límite de 32 voces a un disparo o paso enemigo mortal. — *Mitigación:* Reserva de canales protegidos (`Protected Slots`): 8 voces reservadas exclusivamente para Voz, Combate y Amenazas cercanas.
- **Criterios de aprobación:** Benchmark de 45 minutos en teléfono móvil gama media sin thermal throttling ni cortes de sonido.
- **Ejemplos prácticos:** En móvil dentro de Puerto Bahía, de 18 emisores ambientales posibles solo suenan físicamente los 3 más cercanos al jugador mientras los 8 slots de peligro/voz quedan siempre garantizados.
- **Referencias cruzadas:** AU-30, AU-32, AU-42, AU-43, AU-46

### AU-45 · Capítulo 45: Pipeline de producción de audio
**Responsable:** Audio Lead & Audio Producer

- **Objetivos:** Estandarizar el flujo completo desde el diseño conceptual y la grabación de campo en el Estrecho hasta el empaquetado final multiplataforma en Unity 6 LTS (`TB-43`). / Eliminar entregas ad-hoc asegurando nomenclatura estricta, control de sonoridad (`LUFS`), metadatos de evento y revisión cruzada antes de integrar en rama principal.
- **Intención artística:** Capturar la textura acústica auténtica del Mediterráneo y los materiales reales (cal, chapa naval, roca caliza, pino) antes de recurrir a librerías sintéticas.
- **Intención emocional:** Que cada activo sonoro conserve organicidad humana y física, evitando la frialdad estéril de sonidos genéricos de stock.
- **Reglas obligatorias:**
  - Toda grabación de campo o foley se captura a 96 kHz / 24-bit WAV sin compresión para archivo maestro (`Master Vault`), exportándose a bancos de motor según perfil de plataforma (`AU-42..44`).
  - Ningún asset entra en el proyecto sin prefijo normalizado (`MUS_`, `AMB_`, `SFX_`, `FOLEY_`, `WPN_`, `VEH_`, `VO_`, `RAD_`, `UI_`) ni revisión previa de nivel (`Peak <= -3.0 dBFS` en fuentes crudas).
  - Las líneas de diálogo narrativo y radio requieren guion aprobado por `PE-NB-1.0`, hoja de metadatos emocionales y pase de reducción de sibilancia/ruido antes del empaquetado.
- **Estándares de calidad:** 0 clips sin metadatos de variación, distancia máxima o bus destino en el repositorio del proyecto. / Revisión semanal conjunta entre Audio Lead, Narrative Director y Technical Audio Director previo al corte de build.
- **Integración gameplay:** Asegura que armas, vehículos y alertas nuevas lleguen a producción con curvas de atenuación y prioridad verificadas (`GDB-33`).
- **Integración narrativa:** Alinea calendario de sesiones de voz y radio con el bloqueo de guion de `NB-40` y los eventos de `Live Ops v1.2.5`.
- **Integración artística:** Sincroniza la entrega de bancos sonoros con el bloque de animación y acabado de biomas/materiales en `AB-47`.
- **Integración técnica:** Integra validación automática de bancos en el pipeline CI/CD definido en `TB-43` antes de generar artefactos PC/Tablet/Móvil.
- **Dependencias:** GDB (GDB-33, GDB-42) · TB (TB-31, TB-42, TB-43) · AB (AB-47, AB-49) · NB (NB-40, NB-44)
- **Biblias afectadas ante cambio:** PE-TB-1.0, Production Bible, QA Bible
- **Riesgos y Mitigación:** Cuellos de botella al final del sprint por grabar voces antes de cerrar diseño de misión o importar WAV pesados sin perfiles de compresión móvil. — *Mitigación:* Uso de placeholder TTS etiquetado `[TEMP_VO]` durante prototipado (`NB-40`) y validador automático en commit que bloquea WAV sin preset de compresión.
- **Criterios de aprobación:** Auditoria de repositorio con 100% de assets conformes a nomenclatura y presupuestos de banco por plataforma.
- **Ejemplos prácticos:** Para un nuevo motor fueraborda: (1) Ficha mecánica GDB -> (2) Grabación multipista en embarcación real -> (3) Edición de bucles RPM en DAW -> (4) Asignación en EventBus/Middleware -> (5) Test móvil de 32 voces.
- **Referencias cruzadas:** AU-42, AU-43, AU-44, AU-46, AU-47, AU-50

```text
[ Diseño GDB/NB ] -> [ Campo / Foley 96k/24b ] -> [ DAW Edit & LUFS ]
       |                                                   |
       v                                                   v
[ Metadatos Bus/Prioridad ] -> [ Middleware Banks ] -> [ CI/CD Presupuesto PC/Móvil ]
```

### AU-46 · Capítulo 46: Herramientas, middleware e integración con Unity 6 LTS
**Responsable:** Technical Audio Director & Audio Systems Architect

- **Objetivos:** Definir el contrato exacto entre el motor de juego (`AudioManager`, `EventBus`, `DataManager` en `TB-04`, `TB-05`, `TB-31`) y el middleware de audio en Unity 6 LTS. / Mantener cero acoplamiento directo de audio en scripts de gameplay: los sistemas emiten eventos de dominio y el subsistema de audio resuelve pistas, buses y parámetros `RTPC`.
- **Intención artística:** Dar al equipo creativo control total sobre curvas de mezcla, crossfades y espacialización sin obligar a recompilar código C# por cada ajuste artístico.
- **Intención emocional:** Que las transiciones emocionales (calma -> amenaza -> combate -> clímax) sucedan con precisión de milisegundos gracias a parámetros continuos del mundo.
- **Reglas obligatorias:**
  - El middleware estándar recomendado sobre Unity 6 LTS (`FMOD Studio` / `Wwise` o puente nativo `AudioMixer + Addressables`) se alimenta exclusivamente vía `AudioManager` suscrito a `EventManager` (`TB-05`).
  - El prototipo ejecutable actual garantiza paridad conceptual mediante 5 buses base (`master`, `music`, `sfx`, `voice`, `ambient`) y síntesis Web Audio en tiempo real para UI y combate (`AU-30`).
  - Todo banco de audio regional o de evento estacional se carga de forma asíncrona mediante `Addressables` vinculado al streaming de sectores `400x400m` (`TB-08`, `TB-31`).
- **Estándares de calidad:** 0 llamadas directas a `AudioSource.Play()` dispersas fuera de `AudioManager` / `AudioSpatialEmitter`. / Liberación completa de bancos de sector descargado en < 500ms tras cruzar el umbral de streaming.
- **Integración gameplay:** Escucha eventos de `CombatManager`, `VehicleManager`, `BuildingManager` y `QuestManager` (`TB-20..25`, `GDB-33`).
- **Integración narrativa:** Recibe triggers de línea dialogada, frecuencia `144.8 MHz` y estados de reputación desde `QuestManager` y `FactionEconomyManager` (`NB-30`, `NB-32`).
- **Integración artística:** Sincroniza eventos de animación (`AnimEvents`) de pisadas, recargas y partículas VFX definidas en `AB-40` y `AB-42`.
- **Integración técnica:** Cumple estrictamente los contratos de ciclo de vida `ISystem` (`SystemInitPhase.PLATFORM`) descritos en `TB-03` y `TB-31`.
- **Dependencias:** GDB (GDB-33, GDB-34) · TB (TB-03, TB-04, TB-05, TB-08, TB-31) · AB (AB-40, AB-42) · NB (NB-30, NB-32, NB-40)
- **Biblias afectadas ante cambio:** PE-TB-1.0, PE-GDB-1.0
- **Riesgos y Mitigación:** Desincronización entre eventos del motor y nombres de eventos en bancos del middleware causando sonidos mudos silenciosos. — *Mitigación:* Generación automática de constantes tipadas (`AudioEventCatalog`) verificadas contra `DataManager` en tiempo de compilación.
- **Criterios de aprobación:** Verificación de flujo desacoplado EventBus -> AudioManager y carga/descarga limpia de Addressables sin memory leaks en sesiones de 2 horas.
- **Ejemplos prácticos:** `WeatherManager` actualiza el parámetro global `RTPC_WindIntensity (0.0..1.0)` y `RTPC_SeaState (1..8)`; el bus `Ambient` modula oleaje, lona y viento sin lógica extra en C#.
- **Referencias cruzadas:** AU-24, AU-30, AU-42, AU-44, AU-45, AU-47

```text
[ Gameplay / Weather / AI / Quest ] --(EventBus & RTPC)--> [ AudioManager (ISystem) ]
                                                                   |
        +----------------------------------------------------------+
        v                                                          v
[ 10 Dynamic Mix Buses (LUFS/Ducking) ]               [ Addressables Regional Banks ]
        |                                                          |
        +--------------------------> [ PC / Tablet / Mobile Output ]
```

### AU-47 · Capítulo 47: QA de audio y métricas de calidad
**Responsable:** Audio QA Lead & Technical Audio Director

- **Objetivos:** Establecer puertas objetivas de validación sonora (telemetría acústica + pruebas ciegas de oído humano) obligatorias antes de certificar cualquier parche o expansión.
- **Intención artística:** Preservar la claridad elegante de la mezcla frente a la acumulación natural de capas durante meses de desarrollo.
- **Intención emocional:** Que ni un error de volumen, corte abrupto ni silencio involuntario saque al jugador de la atmósfera del Estrecho.
- **Reglas obligatorias:**
  - Métricas bloqueantes de certificación: True Peak global <= `-1.0 dBTP`; Sonoridad integrada `-24 LUFS (+/- 1.5)` en PC/Auriculares y `-16 LUFS (+/- 1.5)` en perfil Altavoz Móvil.
  - Prueba obligatoria "Ojos Cerrados": 5 testers deben identificar correctamente las 8 regiones y distinguir las 7 facciones únicamente por su paisaje sonoro y radio en menos de 12 segundos.
  - Cero pops o clicks digitales en cortes de loops, carga de sectores o cambios de estado del motor (`MAIN_MENU` <-> `LOADING` <-> `IN_GAME` <-> `PAUSED`).
- **Estándares de calidad:** Voice Count pico <= 32 voces físicas en Móvil, <= 48 en Tablet, <= 96 en PC. / CPU del hilo de audio <= 5% en Móvil y <= 3.5% en PC durante tiroteo de 12 entidades bajo Temporal de Levante.
- **Integración gameplay:** Valida lectura inequívoca de disparos, pasos enemigos, alarmas y señales de accesibilidad (`GDB-33`, `GDB-34`).
- **Integración narrativa:** Audita sincronía labial/subtítulos, volumen parejo entre actores y emisión intacta de boletines `144.8 MHz` (`NB-30`, `NB-40`).
- **Integración artística:** Verifica correspondencia exacta entre material visual PBR (`AB-10`), clima (`AB-24`) e indicador visual sonoro en UI (`AB-35`).
- **Integración técnica:** Ejecuta profiler automatizado integrado en la batería de QA técnico de `TB-44`.
- **Dependencias:** GDB (GDB-33, GDB-34, GDB-42) · TB (TB-29, TB-30, TB-31, TB-44) · AB (AB-10, AB-24, AB-35) · NB (NB-30, NB-40)
- **Biblias afectadas ante cambio:** QA Bible, PE-TB-1.0, PE-MI-1.0
- **Riesgos y Mitigación:** Regresiones silenciosas de volumen introducidas al añadir armas cosméticas o eventos estacionales tardíos. — *Mitigación:* Bot automatizado en build nocturna que reproduce secuencia estándar de 3 minutos en Puerto Bahía y falla el pipeline si se desvía > 1.5 LUFS.
- **Criterios de aprobación:** Informe verde de Audio QA sin defectos Severidad A/B en las tres familias de hardware (PC, Tablet, Móvil).
- **Ejemplos prácticos:** Test automatizado de Temporal de Levante + diálogo crítico de Sofía Benítez: valida que el diálogo mantenga >= +6 dB sobre el viento en móvil sin disparar limitador.
- **Referencias cruzadas:** AU-03, AU-30, AU-41, AU-42, AU-44, AU-46

---

## Parte VIII: Evolución 5 Años, ADRs, Trazabilidad y Glosario (Capítulos 48–50)

### AU-48 · Capítulo 48: Evolución sonora durante cinco años de Live Operations
**Responsable:** Audio Director & Live Ops Music Lead

- **Objetivos:** Planificar el crecimiento sonoro progresivo del universo desde el Lanzamiento Base hasta el Año 5 (`Live Ops v1.2.5`, `NB-47`, `TB-50`) sin degradar el peso base ni la identidad original.
- **Intención artística:** Expandir la paleta sonora hacia nuevos biomas (acantilados de Gibraltar, pistas aéreas abandonadas, islotes oceánicos y cumbres de La Sierra) conservando el ADN mediterráneo.
- **Intención emocional:** Que el jugador veterano sienta cómo el Estrecho evoluciona, cicatriza y abre horizontes cada año sin perder su alma original.
- **Reglas obligatorias:**
  - Año 1 (Expansión Gibraltar): introduce cámara caliza profunda de túneles (`RT60 2.4s`), viento de altura, ecos metálicos de compuertas y variaciones industriales del tema de El Peñón.
  - Año 2 (Expansión Aeropuerto): incorpora resonancias inmensas de hangares de chapa (`RT60 3.2s`), viento silbando en torres de radar oxidadas y estática aeronáutica en VHF.
  - Año 3 (Expansión Las Islas): domina el paisaje puramente oceánico 360°, acantilados batidos, grutas marinas y percusión de madera naval de Los Navegantes.
  - Año 4 (Expansión La Sierra): introduce altitud continental, bosque de pinos/alcornoques, eco amplio de valle de montaña y tormentas eléctricas secas con truenos largos.
  - Año 5 (Convergencia del Estrecho): evolución orquestal y electrónica madura de los leitmotivs fundacionales más programación histórica de `144.8 MHz`.
- **Estándares de calidad:** Cada expansión anual entrega su propio banco modular descargable vía `Addressables`, manteniendo el tamaño obligatorio móvil <= 450 MB para jugadores nuevos.
- **Integración gameplay:** Acompaña la apertura de regiones, facciones tardías y nuevas embarcaciones de `GDB-38` y `Live Ops v1.2.5`.
- **Integración narrativa:** Traduce acústicamente los arcos de los Años 1 a 5 definidos en `NB-47` y la evolución de la radio comunitaria.
- **Integración artística:** Refleja el paso estacional y arquitectónico de cada nueva región definida en `AB-47` y `AB-48`.
- **Integración técnica:** Respeta el ciclo de descarga modular y retrocompatibilidad de snapshots y eventos de `TB-50`.
- **Dependencias:** GDB (GDB-38, GDB-39) · TB (TB-31, TB-45, TB-50) · AB (AB-47, AB-48) · NB (NB-47, NB-48)
- **Biblias afectadas ante cambio:** Live Ops v1.2.5, PE-NB-1.0, Production Bible
- **Riesgos y Mitigación:** Inflación descontrolada del almacenamiento en móviles al acumular 5 años de bancos WAV/Opus o ruptura de mezclas antiguas. — *Mitigación:* Bancos por expansión descargables bajo demanda (`On-Demand DLC Audio`) y congelación de buses base bajo pruebas de regresión `AU-47`.
- **Criterios de aprobación:** Validación de huella de disco por expansión y audición de continuidad estilística con los capítulos `AU-04` y `AU-05`.
- **Ejemplos prácticos:** En Año 4 (La Sierra), el tema principal `MOT-01` cambia el chapoteo de puerto por viola cálida y brisa en pinos altos sin perder la tonalidad original en Re menor dórico.
- **Referencias cruzadas:** AU-05, AU-14, AU-15, AU-16, AU-44, AU-49

### AU-49 · Capítulo 49: Registro de decisiones de audio (ADR) y matriz de trazabilidad con todas las Biblias
**Responsable:** Audio Director & Comité de Revisión de Biblias

- **Objetivos:** Consolidar los 8 Registros de Decisión de Audio (`ADR-AUD-001` a `ADR-AUD-008`) con carácter vinculante y su matriz de trazabilidad cruzada bajo `MASTER INDEX 1.0 (PE-MI-1.0)`.
- **Intención artística:** Blindar las decisiones fundacionales (paridad anti-P2W, radio libre de DMCA, mezcla dinámica por amenazas) contra erosiones futuras.
- **Intención emocional:** Dar tranquilidad creativa y operativa al equipo: todos saben por qué existe cada regla y a qué Biblia consultar ante dudas.
- **Reglas obligatorias:**
  - La `AUDIO BIBLE 1.0 (PE-AU-1.0)` ocupa oficialmente el **Rango de Precedencia #5** dentro de `PE-MI-1.0`: está subordinada a `PE-GDB-1.0 (#1)`, `PE-TB-1.0 (#2)`, `PE-AB-1.0 (#3)` y `PE-NB-1.0 (#4)`.
  - Toda modificación sobre un capítulo aprobado o ADR de audio exige completar los 5 pasos del Comité de Revisión de Biblias (Justificación, Impacto, Revisión Cruzada, Validación, Historial).
  - Queda prohibido aprobar packs cosméticos de tienda o vehículos cuyo perfil acústico reduzca la detectabilidad táctica respecto al arma o vehículo estándar (`ADR-AUD-006`).
- **Estándares de calidad:** 100% de los 50 capítulos (`AU-01`–`AU-50`) trazados bidireccionalmente con capítulos concretos de GDB, TB, AB y NB.
- **Integración gameplay:** Sincroniza reglas de combate justo, vehículos, accesibilidad y eventos mundiales con `GDB-01..44`.
- **Integración narrativa:** Mantiene cohesión con el canon de las 7 facciones, 8 regiones, 50 misiones y frecuencia `144.8 MHz` (`NB-01..50`).
- **Integración artística:** Coordina materiales físicos, biomas, clima, HUD accesible y VFX con `AB-01..50`.
- **Integración técnica:** Se alinea con la arquitectura Unity 6 LTS, buses, EventBus, móvil/PC y CI/CD de `TB-01..50`.
- **Dependencias:** GDB (GDB-33, GDB-34, GDB-44) · TB (TB-31, TB-48, TB-49) · AB (AB-49, AB-50) · NB (NB-49, NB-50)
- **Biblias afectadas ante cambio:** PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0
- **Riesgos y Mitigación:** Cambios unilaterales en Audio (ej. acortar colas de disparo o reescribir boletines de radio) que rompan equilibrio PvP o lore oficial. — *Mitigación:* Auditoría automatizada de dependencias cruzadas y bloqueo editorial hasta obtener firma de Design, Tech, Art y Narrative Leads.
- **Criterios de aprobación:** Aprobación formal del Comité de Revisión de Biblias y reflejo inmediato en `MASTER INDEX 1.0`.
- **Ejemplos prácticos:** Si un arma de Temporada 4 quiere introducir un silenciador cosmético, `ADR-AUD-006` y GDB/TB bloquean el cambio de radio audible: cambia el timbre metálico, jamás los metros de detección.
- **Referencias cruzadas:** AU-01, AU-02, AU-30, AU-34, AU-48, AU-50

```text
ORDEN DE PRECEDENCIA (PE-MI-1.0):
[1] GDB 1.0  -->  [2] TB 1.0  -->  [3] AB 1.0  -->  [4] NB 1.0
                                                         |
                                                         v
  [5] AUDIO BIBLE 1.0 (PE-AU-1.0)  ==>  [6] Production / [7] QA / [8] Studio
```

### AU-50 · Capítulo 50: Apéndices, glosario técnico-musical y referencias cruzadas
**Responsable:** Audio Director & Technical Audio Director

- **Objetivos:** Entregar al equipo de desarrollo las convenciones oficiales de nomenclatura (`AUDIO_NAMING_CONVENTIONS`), el glosario técnico-musical unificado (`AUDIO_GLOSSARY`) y las referencias cruzadas maestras entre las cinco Biblias aprobadas.
- **Intención artística:** Unificar el vocabulario entre compositores, diseñadores de sonido, ingenieros de DSP, guionistas y QA para eliminar ambigüedades.
- **Intención emocional:** Construir una obra colectiva coherente donde cualquier miembro nuevo hable el mismo idioma sonoro desde su primer día.
- **Reglas obligatorias:**
  - Todas las carpetas, bancos, eventos y archivos maestros de `PROJECT ESTRECHO` deben respetar estrictamente los 9 prefijos de nomenclatura de este apéndice.
  - El glosario técnico-musical de `PE-AU-1.0` es la referencia única para definir conceptos como `LUFS`, `RTPC`, `Sidechain Ducking`, `Vertical Layering`, `Audio Portal` y `Protected Slots`.
- **Estándares de calidad:** 100% de correspondencia entre la documentación Markdown (`/AUDIO_BIBLE.md`), el registro en `DataManager` (`audio_bible`) y el visor interactivo in-app.
- **Integración gameplay:** Sirve de guía rápida de consulta para diseñadores al pedir nuevos eventos de sonido o radio (`GDB-33`, `GDB-34`).
- **Integración narrativa:** Conecta códigos `VO_` y `RAD_` directamente con IDs de misión `M-01..50` y facciones de `PE-NB-1.0`.
- **Integración artística:** Empareja prefijos de materiales y biomas sonoros con la nomenclatura de `AB-50`.
- **Integración técnica:** Sincroniza rutas de `Addressables` y tablas de `DataManager` con `TB-49` y `TB-50`.
- **Dependencias:** GDB (GDB-44) · TB (TB-49, TB-50) · AB (AB-50) · NB (NB-50)
- **Biblias afectadas ante cambio:** PE-MI-1.0, Studio Manual
- **Riesgos y Mitigación:** Creación de carpetas duplicadas o términos ambiguos (`"bajar volumen"` vs `"ducking sidechain -4dB"`) entre estudios externos de doblaje y el equipo interno. — *Mitigación:* Este apéndice se entrega como anexo obligatorio en todo contrato con estudios de locución, compositores externos y nuevos ingresos.
- **Criterios de aprobación:** Verificación completa de los 50 capítulos (`AU-01..50`), 6 leitmotivs, 7 facciones, 8 regiones, 10 buses, 5 emisoras, 8 ADR-AUD, 9 prefijos y glosario.
- **Ejemplos prácticos:** Un ingeniero de doblaje entrega `VO_GUARDIA_SOFIA_M12_004.wav`; el validador reconoce al instante facción, personaje, misión `M-12` y ruta destino en `Assets/Audio/VO/Guardia/`.
- **Referencias cruzadas:** AU-01, AU-37, AU-45, AU-46, AU-49

---
## Registros de Decisión de Audio (`ADR-AUD-001` – `ADR-AUD-008`)
### ADR-AUD-001 · Sistema Musical Híbrido (Capas Verticales + Resecuenciado Horizontal) [OBLIGATORIA]
- **Contexto:** Un mundo abierto dinámico requiere música capaz de responder tanto a pequeños cambios de tensión como a giros súbitos de combate o clima.
- **Decisión:** Combinar vertical layering por stems sincronizados a rejilla con resecuenciado horizontal en barras musicales para transiciones entre Exploración, Tensión y Combate.
- **Consecuencias sonoras:** Elimina cortes bruscos al entrar o salir de tiroteos y permite variaciones por facción sin multiplicar el peso en memoria.
- **Alineación:** PE-GDB-1.0 (GDB-33) · PE-TB-1.0 (TB-31) · PE-NB-1.0 (NB-43) *(Caps. AU: 8, 11, 12, 13)*

### ADR-AUD-002 · Reserva de 8 Canales Protegidos en Móvil (Protected Slots) [OBLIGATORIA]
- **Contexto:** Bajo el techo estricto de 32 voces físicas en teléfonos móviles (`TB-30`), la lluvia, viento y fauna podrían expulsar sonidos letales.
- **Decisión:** Reservar de forma inviolable 8 canales físicos exclusivos para Diálogo Narrativo, Amenazas Cercanas, Disparos Propios/Enemigos y Pasos Hostiles.
- **Consecuencias sonoras:** Garantiza legibilidad táctica del 100% en cualquier tormenta o plaza densa, pasando capas ambientales secundarias a modo Virtual.
- **Alineación:** PE-TB-1.0 (TB-30, TB-31) · PE-GDB-1.0 (GDB-33, GDB-34) *(Caps. AU: 30, 43, 44, 47)*

### ADR-AUD-003 · Split Listener 3D para Cámara en Tercera Persona / Isométrica [APROBADA]
- **Contexto:** Ubicar tanto atenuación como paneo en la cámara hace que enemigos detrás del avatar suenen más fuertes que disparos junto al personaje.
- **Decisión:** Calcular la atenuación por distancia respecto al Avatar del jugador y la orientación estéreo/binaural desde el Vector de Cámara.
- **Consecuencias sonoras:** Lectura espacial intuitiva y coherente con el ángulo de visión sin distorsionar distancias reales de combate.
- **Alineación:** PE-GDB-1.0 (GDB-07, GDB-33) · PE-TB-1.0 (TB-31) *(Caps. AU: 25, 27, 31, 32)*

### ADR-AUD-004 · Radio del Mundo 100% Original e In-House Libre de DMCA [OBLIGATORIA]
- **Contexto:** Creadores de contenido, streamers y preservación a largo plazo sufren bloqueos por licencias musicales comerciales caducadas.
- **Decisión:** Todas las emisoras (`144.8 MHz`, Radio Caleta, Pulso Bahía, Canal Gibraltar, Onda Refugio) emiten exclusivamente composiciones originales y locución propia del estudio.
- **Consecuencias sonoras:** Cero riesgo de strikes DMCA para jugadores/creadores y control narrativo total sobre boletines dinámicos.
- **Alineación:** PE-NB-1.0 (NB-29, NB-30) · Live Ops v1.2.5 *(Caps. AU: 15, 34, 35, 36)*

### ADR-AUD-005 · Compensación Psicoacústica para Altavoces de Móvil y Tablet [APROBADA]
- **Contexto:** Los microaltavoces móviles no reproducen subgraves reales (< 140 Hz), dejando vacíos motores diésel, truenos y el Temporal de Levante.
- **Decisión:** Aplicar perfiles automáticos por salida (`Headphones/PC`, `Tablet Speaker`, `Mobile Speaker`, `Night Mode`) con síntesis controlada de armónicos entre 150 y 320 Hz.
- **Consecuencias sonoras:** Conserva contundencia percibida del océano y armamento en móvil al 50% de volumen sin saturar ni distorsionar.
- **Alineación:** PE-TB-1.0 (TB-29, TB-30) · PE-GDB-1.0 (GDB-34) *(Caps. AU: 30, 42, 43, 44)*

### ADR-AUD-006 · Paridad Sonora Anti Pay-to-Win en Tienda y Pase del Estrecho [OBLIGATORIA]
- **Contexto:** Las apariencias de armas, barcos, vehículos y música de refugio son pilares comerciales en `Live Ops v1.2.5`, con riesgo de ofrecer ventajas acústicas encubiertas.
- **Decisión:** Todo cosmético o Pack Conmemorativo debe conservar idéntico radio de audibilidad, duración de alerta y perfil de sigilo que su equivalente base gratuita.
- **Consecuencias sonoras:** Solo varía el timbre estético o la melodía de refugio; cero armas "más silenciosas" de pago.
- **Alineación:** PE-GDB-1.0 (GDB-35) · Live Ops v1.2.5 · PE-AB-1.0 (AB-29) *(Caps. AU: 15, 27, 28, 29, 49)*

### ADR-AUD-007 · Contrato EventBus -> AudioManager y Puente Web Audio / Unity 6 LTS [OBLIGATORIA]
- **Contexto:** Los 20 sistemas desacoplados no pueden conocer detalles de DSP, bancos ni hardware de audio.
- **Decisión:** Mantener `AudioManager` (`SystemInitPhase.PLATFORM`) como único suscriptor de audio en `EventBus`, preservando los 5 buses base (`master`, `music`, `sfx`, `voice`, `ambient`) extensible a los 10 buses del middleware Unity 6.
- **Consecuencias sonoras:** Portabilidad limpia desde la síntesis procedimental actual hacia FMOD/Wwise sin reescribir gameplay.
- **Alineación:** PE-TB-1.0 (TB-03, TB-04, TB-05, TB-31) *(Caps. AU: 30, 40, 45, 46)*

### ADR-AUD-008 · Accesibilidad Sonora Dual (Downmix Mono + Indicadores Visuales Direccionales) [OBLIGATORIA]
- **Contexto:** Jugadores sordos, con hipoacusia unilateral o jugando sin volumen en transporte público deben competir e interpretar peligros en igualdad de condiciones.
- **Decisión:** Integrar modo Downmix Mono sin cancelación de fase, perfiles de subtítulos diferenciados (Diálogo/Radio/Entorno) y brújula acústica visual sincronizada con `UIManager` (`AB-35`).
- **Consecuencias sonoras:** Accesibilidad nativa auditiva y visual sin comprometer la inmersión del jugador que la desactiva.
- **Alineación:** PE-GDB-1.0 (GDB-34) · PE-AB-1.0 (AB-35, AB-43) *(Caps. AU: 37, 40, 41, 47)*

## Convenciones de Nomenclatura de Audio
| Prefijo | Categoría | Patrón | Ejemplo | Ruta |
|---|---|---|---|---|
| `MUS_` | Música y Stems Adaptativos | `MUS_<Estado_o_Region>_<Faccion_o_Tema>_<Capa_BPM>` | `MUS_CMB_CARTEL_PULSO_PERC_128BPM.wav` | `Assets/Audio/Music/<RegionOrFaction>/` |
| `AMB_` | Paisajes Sonoros y Clima | `AMB_<Region>_<Capa_o_Clima>_<Variante>` | `AMB_MAR_ESTRECHO_LEVANTE_BEAUFORT7_LP.wav` | `Assets/Audio/Ambient/<Region>/` |
| `SFX_` | Efectos de Mundo e Interacción | `SFX_<Sistema>_<Objeto>_<Accion>_<Var>` | `SFX_WORLD_PUERTA_METAL_OXIDADO_ABRIR_02.wav` | `Assets/Audio/SFX/<System>/` |
| `FOLEY_` | Ropa, Pasos y Superficies | `FOLEY_<Categoria>_<Superficie_o_Material>_<Intensidad>_<Var>` | `FOLEY_PASO_PIEDRA_CALIZA_CORRER_04.wav` | `Assets/Audio/Foley/<Category>/` |
| `WPN_` | Armamento y Balística | `WPN_<Familia>_<Arma>_<Evento>_<Distancia>` | `WPN_RIFLE_TACTICO_DISPARO_LEJANO_01.wav` | `Assets/Audio/Weapons/<WeaponId>/` |
| `VEH_` | Vehículos Terrestres y Embarcaciones | `VEH_<Tipo>_<Modelo>_<Capa_o_RPM>` | `VEH_BARCO_PATRULLERA_MOTOR_2400RPM_LP.wav` | `Assets/Audio/Vehicles/<VehicleId>/` |
| `VO_` | Voces, Doblaje y NPCs Dinámicos | `VO_<Faccion>_<Personaje>_<Mision_o_Contexto>_<Linea>` | `VO_GUARDIA_SOFIA_M12_004.wav` | `Assets/Audio/VO/<Locale>/<Faction>/` |
| `RAD_` | Radio del Mundo y Frecuencia 144.8 MHz | `RAD_<Emisora>_<Segmento_o_Boletin>_<Id>` | `RAD_1448_BOLETIN_LEVANTE_ALERTA_02.wav` | `Assets/Audio/Radio/<StationId>/` |
| `UI_` | Interfaz, HUD y Señales de Accesibilidad | `UI_<Contexto>_<Accion_o_Alerta>_<Variante>` | `UI_MENU_CONFIRM_BRASS_01.wav` | `Assets/Audio/UI/` |

## Glosario Técnico-Musical
- **LUFS (Loudness Units Full Scale)** *(Mix & QA)*: Estándar psicoacústico de medición de sonoridad percibida. PROJECT ESTRECHO fija -24 LUFS en PC/Auriculares y -16 LUFS en perfil Altavoz Móvil. *(AU: 30, 42, 44, 47)*
- **dBTP (True Peak Decibels)** *(Mix & QA)*: Medición de pico real incluyendo picos intermuestra tras reconstrucción analógica. Límite duro del juego fijado en -1.0 dBTP para evitar clipping en cualquier DAC. *(AU: 30, 44, 47)*
- **RTPC (Real-Time Parameter Control)** *(Ingeniería de Audio)*: Variable continua enviada desde el motor (`intensidad_viento`, `estado_mar`, `salud_jugador`, `rpm_motor`) que modula en tiempo real filtros, volumen o capas en el middleware. *(AU: 8, 24, 28, 46)*
- **Sidechain Ducking** *(Mix & QA)*: Reducción automática y suave del volumen de un bus secundario (música o ambiente) cuando entra señal prioritaria en el bus rector (diálogo, radio o disparo cercano). *(AU: 30, 34, 37, 41)*
- **Vertical Layering (Capas Verticales)** *(Música Adaptativa)*: Técnica donde varios stems musicales sincronizados suenan en paralelo y entran o salen mediante volumen/filtro según el nivel de tensión sin cambiar de compás. *(AU: 8, 11, 12, 13)*
- **Horizontal Resequencing** *(Música Adaptativa)*: Salto cuantizado al siguiente pulso o compás hacia un bloque musical distinto (ej. de Exploración a Asalto o Clímax) usando puentes de transición armónica. *(AU: 8, 10, 11, 14)*
- **Virtual Voice (Voz Virtual)** *(Ingeniería de Audio)*: Emisor sonoro cuya posición y tiempo de reproducción siguen calculándose en lógica con coste casi nulo, pero cuyo DSP permanece apagado mientras exceda el límite de voces físicas. *(AU: 30, 43, 44)*
- **Protected Slots (Canales Protegidos)** *(Ingeniería de Audio)*: Reserva estricta de 8 voces físicas en dispositivos móviles destinada exclusivamente a Voz, Disparos y Amenazas cercanas para impedir que el entorno las silencie. *(AU: 30, 44, 47)*
- **Audio Portal & Oclusión Acústica** *(Diseño Sonoro)*: Abertura geométrica (puerta, ventana, escotilla, boca de túnel) por donde se propaga y filtra el sonido entre dos zonas con reverberaciones distintas. *(AU: 23, 31, 32)*
- **RT60 (Tiempo de Reverberación)** *(Diseño Sonoro)*: Tiempo que tarda una reflexión acústica en decaer 60 dB: ~0.6s en callejones de Nueva Ceuta, ~2.4s en cavernas de Gibraltar y ~3.2s en hangares portuarios. *(AU: 16, 18, 23, 32)*
- **HRTF Binaural** *(Ingeniería de Audio)*: Función de transferencia relacionada con la cabeza que simula elevación, distancia y posición trasera 360° en auriculares estéreo estándar. *(AU: 31, 41, 42)*
- **Leitmotiv** *(Música Adaptativa)*: Célula melódica o tímbrica identificable ligada a un lugar, facción o personaje (`MOT-01`–`MOT-06`) capaz de mutar de tono entre calma, duda y tragedia. *(AU: 5, 7, 10, 15)*
- **SFU Spatial Proximity Voice** *(Voz y Radio)*: Enrutado de chat de voz multijugador a través de Selective Forwarding Unit que espacializa en 3D la voz del jugador cercano y conmuta a filtro VHF a larga distancia. *(AU: 33, 44, 46)*