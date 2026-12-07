# PROJECT ESTRECHO — Game Design Bible (Documento Maestro Oficial)

**Código de Documento:** `PE-GDB-1.0`  
**Versión:** `1.0.0`  
**Estado:** APROBADO PARA PRODUCCIÓN · FUENTE DE VERDAD ÚNICA  
**Motor Objetivo:** Unity 6 LTS (Arquitectura modular desacoplada + prototipo de validación web v1.2.5)  
**Plataformas:** PC (Windows / Linux / Steam Deck) · Tablets (iPadOS / Android) · Teléfonos Móviles (iOS / Android)  
**Autoría:** Creative Director · Lead Game Designer · Principal Game Designer

---

## Control de Versiones

| Versión | Hito | Autoría | Resumen de Cambios |
| :--- | :--- | :--- | :--- |
| `0.1` | 2026-Q1 | Systems Architecture & Lead Design | Fundación estructural desacoplada (15 gestores base, EventBus, ServiceRegistry, SaveManager multi-ranura). |
| `0.2 – 1.1` | 2026-Q2/Q3 | Core Gameplay & World Design | Validación jugable en mundo abierto de 3200×3200m, metabolismo de supervivencia, combate, vehículos, construcción, IA y facciones. |
| `1.2.5` | 2026-Q4 | Live Operations & Economy Design | Plan Maestro de Operaciones en Vivo, modelo anti-Pay-to-Win, Pase del Estrecho de 100 niveles, 8 eventos mundiales y roadmap a 5 años. |
| `1.0.0 (GDB)` | 2026-12-04 | Creative Director / Principal Game Designer | Consolidación normativa en la Game Design Bible maestra (44 capítulos, glosario y matriz de referencia cruzada hacia las 7 Biblias del estudio). |

---

## Índice Jerárquico Completo (Capítulos 1–44)

### Parte I — Visión, Filosofía y Audiencia (Capítulos 1–6)
- [1. Visión del juego (GDB-01)](#1-gdb-01)
- [2. Filosofía de diseño (GDB-02)](#2-gdb-02)
- [3. Objetivos del proyecto (GDB-03)](#3-gdb-03)
- [4. Público objetivo (GDB-04)](#4-gdb-04)
- [5. Pilares fundamentales del gameplay (GDB-05)](#5-gdb-05)
- [6. Experiencia del jugador (GDB-06)](#6-gdb-06)

### Parte II — Mundo Abierto, Regiones y Traversal (Capítulos 7–10)
- [7. Diseño del mundo abierto (GDB-07)](#7-gdb-07)
- [8. Diseño de regiones y ciudades (GDB-08)](#8-gdb-08)
- [9. Exploración (GDB-09)](#9-gdb-09)
- [10. Movimiento y traversal (GDB-10)](#10-gdb-10)

### Parte III — Supervivencia, RPG, Economía y Construcción (Capítulos 11–17)
- [11. Supervivencia (GDB-11)](#11-gdb-11)
- [12. Sistema RPG (GDB-12)](#12-gdb-12)
- [13. Inventario (GDB-13)](#13-gdb-13)
- [14. Economía (GDB-14)](#14-gdb-14)
- [15. Comercio (GDB-15)](#15-gdb-15)
- [16. Crafteo (GDB-16)](#16-gdb-16)
- [17. Construcción (GDB-17)](#17-gdb-17)

### Parte IV — Vehículos, Embarcaciones, Clima y Ciclo Solar (Capítulos 18–21)
- [18. Vehículos terrestres (GDB-18)](#18-gdb-18)
- [19. Embarcaciones (GDB-19)](#19-gdb-19)
- [20. Clima dinámico (GDB-20)](#20-gdb-20)
- [21. Ciclo día/noche (GDB-21)](#21-gdb-21)

### Parte V — Ecosistema Vivo, IA y Facciones (Capítulos 22–25)
- [22. Fauna (GDB-22)](#22-gdb-22)
- [23. NPC (GDB-23)](#23-gdb-23)
- [24. IA (GDB-24)](#24-gdb-24)
- [25. Facciones (GDB-25)](#25-gdb-25)

### Parte VI — Misiones, Eventos y Multijugador (Capítulos 26–32)
- [26. Misiones principales (GDB-26)](#26-gdb-26)
- [27. Misiones secundarias (GDB-27)](#27-gdb-27)
- [28. Eventos dinámicos (GDB-28)](#28-gdb-28)
- [29. Eventos mundiales (GDB-29)](#29-gdb-29)
- [30. Cooperativo (GDB-30)](#30-gdb-30)
- [31. PvP (GDB-31)](#31-gdb-31)
- [32. Chat de proximidad (GDB-32)](#32-gdb-32)

### Parte VII — Audio, UI/UX y Accesibilidad (Capítulos 33–35)
- [33. Audio desde el punto de vista del diseño (GDB-33)](#33-gdb-33)
- [34. UI/UX desde el punto de vista del diseño (GDB-34)](#34-gdb-34)
- [35. Accesibilidad (GDB-35)](#35-gdb-35)

### Parte VIII — Progresión, Live Ops, Equilibrio, KPIs y Glosario (Capítulos 36–44)
- [36. Progresión (GDB-36)](#36-gdb-36)
- [37. Rejugabilidad (GDB-37)](#37-gdb-37)
- [38. Live Operations (GDB-38)](#38-gdb-38)
- [39. Temporadas (GDB-39)](#39-gdb-39)
- [40. Diseño de expansiones (GDB-40)](#40-gdb-40)
- [41. Equilibrio del juego (GDB-41)](#41-gdb-41)
- [42. Riesgos de diseño y estrategias de mitigación (GDB-42)](#42-gdb-42)
- [43. KPIs de diseño para evaluar la experiencia del jugador (GDB-43)](#43-gdb-43)
- [44. Apéndices y glosario (GDB-44)](#44-gdb-44)

---

## Parte I: Visión, Filosofía y Audiencia

### 1. Visión del juego (`GDB-01`) <a id="1-gdb-01"></a>

**Disciplina Responsable:** Creative Direction  
**Biblias Dependientes:** Technical Bible · Art Bible · Narrative Bible · Business Bible  
**Referencias Cruzadas:** GDB-02 (Filosofía) · GDB-05 (Pilares) · GDB-07 (Mundo Abierto)

#### 1.1 Intención de Diseño
PROJECT ESTRECHO nace como un videojuego AAA de supervivencia táctica y rol en mundo abierto persistente ambientado en un estrecho marítimo estratégico fracturado por un colapso biológico y logístico. Su propósito creativo es fusionar la tensión física de sobrevivir en un entorno costero hostil con la agencia política, comercial y constructiva de reconstruir o disputar un territorio vivo junto a otros jugadores.

#### 1.2 Reglas Formales del Sistema
- Identidad de género: Shooter táctico de supervivencia RPG en mundo abierto persistente con soporte cooperativo y PvP regulado.
- Fantasía central del jugador: Sobrevivir como operador independiente, comerciante, constructor o escolta marítimo/terrestre en una frontera estratégica donde cada decisión deja huella.
- Coherencia tonal: Realismo contenido, arquitectura portuaria y mediterránea-atlántica deteriorada, tecnología analógica-militar reconocible y horror biológico contenido (esporas e infectados sin exceso fantástico).
- Continuidad multiplataforma real: Un único mundo y una misma cuenta compartida entre PC, Tablets y Teléfonos móviles mediante Unity 6 LTS y arquitectura desacoplada.

#### 1.3 Interacciones entre Sistemas
- Todos los gestores de dominio (WorldManager, PlayerManager, FactionEconomyManager, LiveOpsManager) materializan la fantasía de frontera viva mediante eventos desacoplados.
- La narrativa ambiental (Art Bible / Narrative Bible) se apoya directamente en el clima dinámico, los ciclos día/noche y las marcas físicas de facciones sobre las rutas.

#### 1.4 Objetivo de Experiencia del Jugador
El jugador debe sentir desde los primeros diez minutos que habita un lugar plausible, peligroso y lleno de oportunidades emergentes, donde colaborar con un desconocido en la niebla resulta tan significativo como asegurar un convoy propio.

#### 1.5 Limitaciones Técnicas y Multiplataforma
La ambición visual y sistémica debe escalar limpiamente en Unity 6 LTS desde GPUs dedicadas de escritorio (120+ FPS) hasta SoCs móviles de gama media (30–60 FPS estables) sin recortar sistemas jugables ni separar servidores por plataforma.

#### 1.6 Ejemplo Práctico
Un jugador en PC coordina la construcción de una baliza costera en Cabo Negro mientras su compañero en tablet vigila la aproximación de lobos desde el muelle y negocia el precio de antibióticos con un mercader de la Hermandad.

---

### 2. Filosofía de diseño (`GDB-02`) <a id="2-gdb-02"></a>

**Disciplina Responsable:** Principal Game Designer  
**Biblias Dependientes:** Technical Bible · Business Bible · QA Bible · Studio Manual  
**Referencias Cruzadas:** GDB-01 · GDB-38 (Live Ops) · GDB-41 (Equilibrio)

#### 2.1 Intención de Diseño
Establecer los nueve mandamientos irrenunciables que arbitran cualquier conflicto de diseño durante los años de producción y operación en vivo. Cuando dos departamentos discrepen sobre una mecánica, prevalecerá la opción que maximice estos principios.

#### 2.2 Reglas Formales del Sistema
- Libertad total para el jugador: Prohibido encarrilar al jugador en una única profesión o ruta; el combate, el comercio, la construcción, la exploración marítima y la diplomacia deben ser igual de viables.
- Mundo vivo y creíble: Los NPCs, la fauna y las facciones operan bajo reglas causales consistentes, nunca como dispensadores estáticos de misiones.
- Inmersión constante: Reducir al mínimo la fricción de menús opacos, pantallas de telemetría artificial o interrupciones injustificadas del ritmo diegético.
- Sistemas que interactúan entre sí: Toda mecánica nueva debe tener al menos dos acoplamientos emergentes (ej. lluvia afecta ruido acústico y consumo de fogata; clima altera precios de agua y carga en el puerto).
- Accesibilidad sin perder profundidad: Controles comprensibles en cinco minutos con techo de maestría alto en balística, rutas económicas y gestión territorial.
- Monetización justa sin Pay-to-Win: Ninguna compra altera la estadística base ni bloquea contenido jugable esencial.

#### 2.3 Interacciones entre Sistemas
- EventBus obliga a que cada sistema publique efectos observables para terceros (combat:weapon_fired -> AIManager escucha ruido; weather:changed -> FactionEconomyManager y LiveOpsManager ajustan estado).
- LiveOpsManager implementa validaciones duras que impiden que DataManager inyecte modificadores de combate en registros de tienda.

#### 2.4 Objetivo de Experiencia del Jugador
Sensación de justicia sistémica: si el jugador fracasa, entiende exactamente qué combinación de entorno, preparación o decisión táctica falló, nunca por un muro comercial ni por reglas arbitrarias.

#### 2.5 Limitaciones Técnicas y Multiplataforma
La arquitectura desacoplada en Unity 6 LTS mediante interfaces ISystem, ISaveable e IReplicable garantiza que añadir un sistema en el Año 3 no exija reescribir los del Año 1.

#### 2.6 Ejemplo Práctico
Si el equipo propone añadir una mejora de mochila de pago con +10 kg de capacidad, la filosofía GDB-02 la rechaza automáticamente: toda mochila de tienda conserva exactamente los mismos 28 kg que la obtenible jugando.

---

### 3. Objetivos del proyecto (`GDB-03`) <a id="3-gdb-03"></a>

**Disciplina Responsable:** Creative Director & Production  
**Biblias Dependientes:** Production Bible · Business Bible · Technical Bible  
**Referencias Cruzadas:** GDB-38 · GDB-40 · GDB-43 (KPIs)

#### 3.1 Intención de Diseño
Traducir la ambición artística en metas verificables de producto, arquitectura y negocio a corto, medio y largo plazo para alinear a Dirección, Producción, Ingeniería y Live Operations.

#### 3.2 Reglas Formales del Sistema
- Objetivo de producto (Año 1): Lanzamiento sólido multiplataforma PC/Mobile con cross-progression completo, 4 capítulos narrativos iniciales, economía dinámica funcional y primer ciclo anual de eventos.
- Objetivo de arquitectura: 100% de sistemas críticos desacoplados con serialización versionada (ISaveable) y replicación autoritativa (HOST/Server) preparada para miles de instancias persistentes.
- Objetivo de retención ética: Alcanzar retención orgánica por variedad sistémica y cooperación social, evitando mecánicas coercitivas de fatiga o castigo por ausencia.
- Objetivo de longevidad (5 años): Expandir el Estrecho mediante 4 grandes regiones (Gibraltar, Aeropuerto, Islas, Sierra) y 20 temporadas sin fragmentar la base de jugadores.

#### 3.3 Interacciones entre Sistemas
- SaveManager versiona esquemas por subsistema permitiendo migraciones limpias entre v0.1, v1.1, v1.2.5 y parches futuros.
- Production Bible y QA Bible validan cada hito contra los KPIs definidos en GDB-43.

#### 3.4 Objetivo de Experiencia del Jugador
El usuario percibe un proyecto estable que crece de forma predecible cada mes sin perder sus logros previos ni su inversión de tiempo.

#### 3.5 Limitaciones Técnicas y Multiplataforma
Un solo código fuente compartido en Unity 6 LTS con perfiles de renderizado URP escalables (PC High/Ultra frente a Mobile Low/Medium) y presupuesto estricto de memoria RAM (< 2.4 GB en móviles objetivo).

#### 3.6 Ejemplo Práctico
Un expediente guardado en el prototipo temprano o en el lanzamiento de Año 1 sigue cargando sin errores ni valores corruptos (NaN) cuando se introduce la Expansión IV: La Sierra en el Año 4.

---

### 4. Público objetivo (`GDB-04`) <a id="4-gdb-04"></a>

**Disciplina Responsable:** Lead Game Designer & Market Strategy  
**Biblias Dependientes:** Business Bible · Art Bible · UI/UX Specs  
**Referencias Cruzadas:** GDB-06 · GDB-34 (UI/UX) · GDB-35 (Accesibilidad)

#### 4.1 Intención de Diseño
Definir con precisión los perfiles de jugador que conviven en el ecosistema del Estrecho para diseñar bucles que satisfagan estilos distintos sin diluir la identidad del juego.

#### 4.2 Reglas Formales del Sistema
- Perfil Primario — Superviviente Táctico (Core PC / Consola portátil): Busca tensión balística, gestión de escasez, exploración metódica y riesgo real nocturno (edad 18–38).
- Perfil Secundario — Constructor y Logístico Cooperativo: Disfruta levantando refugios, asegurando rutas de suministro, crafteando y manteniendo una base útil para el grupo.
- Perfil Terciario — Comerciante y Explorador de Sesiones Cortas (Tablet / Móvil): Entra 15–25 minutos en movilidad para revisar el mercado global, completar contratos diarios, pescar o escoltar trayectos cortos.
- Perfil Social — Veterano de Facciones y Eventos Mundiales: Motiva el endgame cooperativo durante Operación Gibraltar, Temporales de Levante y temporadas.

#### 4.3 Interacciones entre Sistemas
- InputManager separa contextos y sensibilidades por dispositivo (ratón/teclado, mando, doble joystick táctil con asistencia opcional calibrada).
- LiveOpsManager ofrece actividades de 15 minutos (misiones diarias de fidelización) y campañas de varias horas para cubrir ambos ritmos de sesión.

#### 4.4 Objetivo de Experiencia del Jugador
Ningún jugador siente que el juego le expulsa por tener poco tiempo entre semana ni que se queda corto durante sesiones largas de fin de semana.

#### 4.5 Limitaciones Técnicas y Multiplataforma
Las sesiones móviles exigen reconexión rápida (< 8 segundos), guardado seguro al pasar a segundo plano y legibilidad tipográfica mínima equivalente a 14px efectivos en pantallas de 6.1 pulgadas.

#### 4.6 Ejemplo Práctico
Un jugador gestiona su inventario, craftea vendas junto a la fogata y vende chatarra en el mercado desde su teléfono durante el trayecto en tren; por la noche, en su PC, continúa esa misma partida para cruzar el Puente del Estrecho con su escuadrón.

---

### 5. Pilares fundamentales del gameplay (`GDB-05`) <a id="5-gdb-05"></a>

**Disciplina Responsable:** Lead Game Designer  
**Biblias Dependientes:** Technical Bible · QA Bible · Narrative Bible  
**Referencias Cruzadas:** GDB-02 · GDB-11 · GDB-17 · GDB-25

#### 5.1 Intención de Diseño
Formalizar los cinco pilares jugables que sostienen toda la experiencia momento a momento. Toda nueva característica debe reforzar al menos dos de estos pilares.

#### 5.2 Reglas Formales del Sistema
- Pilar 1 — Supervivencia Metódica y Gestión de Recursos: Cada bala, venda, litro de combustible y ración cuenta; el hambre, la sed y la exposición biológica dictan la planificación antes de salir del refugio.
- Pilar 2 — Combate Táctico Legible y Sonoro: Armas con identidad balística marcada, dispersión real, recarga manual bajo presión y propagación acústica que atrae amenazas cercanas.
- Pilar 3 — Construcción, Logística y Dominio Territorial: Transformar ruinas y carreteras en puntos seguros mediante fogatas, barricadas, balizas luminosas y torretas.
- Pilar 4 — Mundo Marítimo-Terrestre Conectado: Alternancia fluida entre avance a pie, todoterrenos 4x4 por carreteras rotas y embarcaciones por la costa del Estrecho.
- Pilar 5 — Agencia Social, Facciones y Economía Viva: Elegir alianzas entre Hermandad, Guardia y Cartel altera precios, rutas seguras, misiones y el equilibrio multijugador.

#### 5.3 Interacciones entre Sistemas
- Disparar una escopeta (CombatManager) genera un cono de ruido acústico que despierta corredores cercanos (AIManager) y puede comprometer el sigilo de un convoy aliado (QuestManager/Co-op).
- Construir una fogata (BuildingManager) habilita recetas médicas y culinarias (FactionEconomyManager) además de iluminar sectores nocturnos (DayNightManager).

#### 5.4 Objetivo de Experiencia del Jugador
Cada incursión fuera de un refugio seguro genera una historia memorable nacida del choque entre preparación, azar climático y decisiones bajo estrés.

#### 5.5 Limitaciones Técnicas y Multiplataforma
Los cinco pilares deben permanecer activos simultáneamente dentro de un presupuesto de fotograma de 16.6 ms en PC y 33.3 ms (o 16.6 ms adaptativo) en dispositivos móviles.

#### 5.6 Ejemplo Práctico
Al quedarse sin combustible cerca del Puente del Estrecho al anochecer, el jugador abandona el 4x4, levanta una barricada rápida con chatarra de cajas cercanas, enciende una bengala y resiste hasta que amanece o llega un compañero en lancha.

---

### 6. Experiencia del jugador (`GDB-06`) <a id="6-gdb-06"></a>

**Disciplina Responsable:** Lead Game Designer & UX  
**Biblias Dependientes:** Narrative Bible · QA Bible · Production Bible  
**Referencias Cruzadas:** GDB-04 · GDB-21 · GDB-34

#### 6.1 Intención de Diseño
Estructurar el ritmo emocional en tres bucles temporales (Micro 30s, Meso 20min, Macro semanas/temporadas) para evitar tanto el agotamiento constante como el aburrimiento por planicie.

#### 6.2 Reglas Formales del Sistema
- Bucle Micro (10–90 segundos): Explorar línea de visión -> Detectar recurso o amenaza -> Evaluar consumo (munición/energía/ruido) -> Actuar o evadir -> Recoger recompensa.
- Bucle Meso (15–45 minutos): Preparar equipo en refugio -> Elegir contrato o ruta POI -> Afrontar clima y ciclo solar -> Asegurar botín o vehículo -> Regresar para craftear, comerciar y construir.
- Bucle Macro (Días a Temporadas): Subir nivel RPG y reputación de facción -> Desbloquear rutas/sectores difíciles -> Participar en Eventos Mundiales -> Completar capítulos de historia y Pase del Estrecho.
- Curva de Tensión y Alivio: Tras cada pico de combate o tormenta nocturna, el juego garantiza espacios de descompresión (amanecer claro, fogata curativa, radio del refugio, conversación con mercaderes).

#### 6.3 Interacciones entre Sistemas
- DayNightManager y WeatherManager modulan naturalmente la curva tensión/alivio: la noche y la niebla elevan la alerta, mientras el alba despejada invita a viajar y comerciar.
- AudioManager acompaña el estado emocional con silencio ambiental en tensión y guitarra/radio suave en zonas seguras.

#### 6.4 Objetivo de Experiencia del Jugador
Un arco emocional de vulnerabilidad inicial -> competencia táctica -> pertenencia comunitaria, manteniendo siempre un propósito claro a la vista.

#### 6.5 Limitaciones Técnicas y Multiplataforma
El primer contacto (FTUE - First Time User Experience) debe enseñar movimiento, interacción, curación y disparo de forma orgánica en los primeros 4 minutos sin muros de texto modales.

#### 6.6 Ejemplo Práctico
El jugador aparece en Cabo Negro con poca salud y niebla matinal; sigue la carretera hasta el Pueblo Pesquero, habla con Elena, cocina raciones junto a la fogata y experimenta el primer ciclo completo de preparación y salida.

---

## Parte II: Mundo Abierto, Regiones y Traversal

### 7. Diseño del mundo abierto (`GDB-07`) <a id="7-gdb-07"></a>

**Disciplina Responsable:** World & Level Design  
**Biblias Dependientes:** Art Bible · Technical Bible · Narrative Bible  
**Referencias Cruzadas:** GDB-08 · GDB-09 · GDB-40

#### 7.1 Intención de Diseño
Construir una geografía continua, creíble y altamente legible donde el paisaje cuente la historia del colapso y guíe al jugador sin depender de flechas gigantes en pantalla.

#### 7.2 Reglas Formales del Sistema
- Métrica base de referencia: Cuadrante inicial de 3200 × 3200 metros (10.24 km²) ampliable por streaming de sectores adyacentes sin pantallas de carga.
- Regla de líneas de visión y puntos de referencia (Landmarks): Desde cualquier carretera principal debe ser visible al menos un hito vertical (Faro de Cabo Negro, arcos del Puente del Estrecho, torres de vigilancia o grúas del puerto).
- Gradiente geográfico de riesgo: Costa oeste y Pueblo Pesquero ofrecen densidad baja-media de amenaza; carreteras interiores y Ruinas del Centro aumentan botín y agresividad; el Puente del Estrecho y el Búnker Norte concentran el alto riesgo.
- Generación determinista híbrida: Macro-geografía y carreteras diseñadas a mano; micro-distribución de cajas, escombros y patrullas gobernadas por semilla del mundo (`worldSeed`).

#### 7.3 Interacciones entre Sistemas
- WorldManager expone consultas espaciales (`isWaterAt`, obstáculos, sectores descubiertos) consumidas por GameManager, VehicleManager, AIManager y BuildingManager.
- La arquitectura por chunks en Unity 6 LTS permite acoplar expansiones futuras (Gibraltar al sur, Aeropuerto y Sierra al norte) manteniendo coordenadas consistentes.

#### 7.4 Objetivo de Experiencia del Jugador
Sensación de territorio auténtico del Estrecho: olor salino visualizado en niebla costera, carreteras rotas por raíles y un mapa que el jugador termina aprendiendo de memoria por sus siluetas.

#### 7.5 Limitaciones Técnicas y Multiplataforma
Streaming asíncrono por celdas de 400×400m con HLODs agresivos en móviles para mantener un draw-call budget inferior a 900 llamadas por fotograma en dispositivos portátiles.

#### 7.6 Ejemplo Práctico
Incluso con la interfaz oculta, un jugador perdido al sur sabe que avanzando hacia el haz intermitente del Faro de Cabo Negro encontrará agua dulce, costa navegable y refugio amigo.

---

### 8. Diseño de regiones y ciudades (`GDB-08`) <a id="8-gdb-08"></a>

**Disciplina Responsable:** World & Level Design  
**Biblias Dependientes:** Art Bible · Narrative Bible · Technical Bible  
**Referencias Cruzadas:** GDB-07 · GDB-15 · GDB-25 · GDB-40

#### 8.1 Intención de Diseño
Dotar a cada núcleo urbano, puesto avanzado y región natural de una función económica, narrativa y táctica diferenciada para impedir regiones clónicas.

#### 8.2 Reglas Formales del Sistema
- Cabo Negro (Costa Suroeste): Zona de inserción segura relativa, faro activo, costa navegable para embarcaciones menores y acceso rápido a chatarra costera.
- Pueblo Pesquero (Asentamiento Neutral / Hermandad): Eje social y artesanal con muelles, fogatas comunitarias, mercaderes de víveres y misiones iniciales.
- Ruinas del Centro (Área Urbana Densa): Alta densidad de interiores saqueables, farmacias con botiquines, callejones con líneas de tiro cortas propicias para escopeta y emboscadas.
- Puente del Estrecho (Cuello de Botella Estratégico): Infraestructura viaria parcialmente bloqueada disputada por el Cartel de la Bruma; punto crítico de paso vehicular y conflicto PvP/PvE.
- Búnker Norte (Bastión de la Guardia): Zona militar fortificada con munición de alto calibre, contratos de limpieza y defensas automatizadas.
- Desguace Este (Núcleo Industrial): Principal fuente de chatarra metálica, combustible y piezas para reparación de vehículos y construcción avanzada.

#### 8.3 Interacciones entre Sistemas
- Cada POI descubierto activa recompensas de XP en PlayerManager, progreso en LiveOpsManager y desbloquea entradas históricas en QuestManager.
- La economía regional conecta regiones: la medicina abunda en Ruinas del Centro, la chatarra en Desguace Este y la comida en Pueblo Pesquero.

#### 8.4 Objetivo de Experiencia del Jugador
Viajar entre regiones requiere cambiar de equipo, táctica y vehículo: lo que funciona en campo abierto cerca del Faro fracasa en los callejones de las Ruinas.

#### 8.5 Limitaciones Técnicas y Multiplataforma
Uso de conjuntos modulares arquitectónicos compartidos con variación de decals, desgaste por salinidad y mobiliario para contener el tamaño de descarga en dispositivos móviles.

#### 8.6 Ejemplo Práctico
Un escuadrón abastece combustible en el Desguace Este por la tarde para cruzar en 4x4 el Puente del Estrecho antes de que la niebla nocturna haga imposible detectar barricadas del Cartel.

---

### 9. Exploración (`GDB-09`) <a id="9-gdb-09"></a>

**Disciplina Responsable:** World & Systems Design  
**Biblias Dependientes:** Art Bible · Narrative Bible · UI/UX Specs  
**Referencias Cruzadas:** GDB-07 · GDB-20 · GDB-28

#### 9.1 Intención de Diseño
Recompensar la curiosidad genuina y la observación del entorno sin convertir el mapa en una lista burocrática de iconos que anulan la sorpresa.

#### 9.2 Reglas Formales del Sistema
- Cartografía Progresiva: El mapa táctico parte con topografía básica; los sectores y POIs pasan a estado "Explorado" únicamente al aproximarse físicamente o usar balizas/prismáticos.
- Señalización Diegética de Interés: Columnas de humo de campamentos, luces de baliza, bengalas costeras y transmisiones de radio guían antes de mostrar marcadores.
- Descubrimiento Sistémico: Hallar diarios encriptados (`story_lore`), cajas de botín arrastradas por el Temporal de Levante o atajos marítimos otorga XP, conocimiento económico y puntos de Pase.
- Sin teletransporte gratuito abusivo: Los viajes rápidos se limitan a embarcaderos/convoyes pagados con CR entre zonas seguras ya aseguradas para preservar el valor espacial de los vehículos.

#### 9.3 Interacciones entre Sistemas
- WorldManager emite `world:poi_discovered`, escuchado simultáneamente por UIManager (aviso), QuestManager (desbloqueo de lore y objetivos) y LiveOpsManager (XP de temporada).
- WeatherManager modifica el alcance efectivo de exploración visual: la niebla densa exige navegación por brújula, carretera o baliza.

#### 9.4 Objetivo de Experiencia del Jugador
El orgullo de descubrir por cuenta propia un embarcadero oculto o un refugio intacto tras seguir un cable eléctrico caído.

#### 9.5 Limitaciones Técnicas y Multiplataforma
La detección de POIs y cajas de botín utiliza partición espacial (spatial hashing) para evitar comprobaciones O(N) costosas cuando hay docenas de jugadores o entidades activas.

#### 9.6 Ejemplo Práctico
Durante un Temporal de Levante, un jugador bordea la playa oeste siguiendo gaviotas y encuentra tres contenedores arrastrados por la marea antes de que lleguen saqueadores del Cartel.

---

### 10. Movimiento y traversal (`GDB-10`) <a id="10-gdb-10"></a>

**Disciplina Responsable:** Character & Controls Design  
**Biblias Dependientes:** Technical Bible · Art Bible (Animation) · QA Bible  
**Referencias Cruzadas:** GDB-11 · GDB-18 · GDB-19 · GDB-35

#### 10.1 Intención de Diseño
Lograr un desplazamiento físico con peso realista pero respuesta inmediata, garantizando que caminar, esprintar, sortear coberturas y abordar vehículos resulte cómodo tanto con teclado/ratón como en pantalla táctil.

#### 10.2 Reglas Formales del Sistema
- Velocidades calibradas: Marcha táctica base (155 u/s equivalente a ~5.2 m/s), Sprint consume energía de forma continua (235 u/s), penalización progresiva al superar el 85% de carga en mochila.
- Colisión deslizante limpia: Al rozar muros, rocas o barricadas en ángulo diagonal, el personaje se desliza suavemente por el eje libre sin quedar atascado.
- Prohibición de acceso a aguas profundas a pie: Las zonas marítimas requieren embarcación; el vadeo costero somero reduce velocidad y produce ruido de chapoteo.
- Transición contextual unificada (`INTERACT`): Un único verbo contextual permite hablar, saquear, subir al vehículo o embarcar en lancha según prioridad de proximidad.

#### 10.3 Interacciones entre Sistemas
- InputManager abstrae WASD/Stick izquierdo en vectores normalizados para que el movimiento diagonal nunca sea más rápido que el ortogonal.
- PlayerManager enlaza el sprint y la distancia recorrida con el gasto metabólico de energía, hambre y sed.

#### 10.4 Objetivo de Experiencia del Jugador
Control preciso y predecible en todo momento: el jugador nunca culpa a la física del personaje de recibir un impacto o chocar contra un marco.

#### 10.5 Limitaciones Técnicas y Multiplataforma
En pantallas táctiles (tablets y móviles), los controles virtuales utilizan zona muerta adaptativa y botón de sprint enclavable (toggle) para evitar fatiga en el pulgar izquierdo.

#### 10.6 Ejemplo Práctico
Un jugador en móvil persigue una caja de suministros bajo fuego: al deslizar el joystick virtual hasta el borde exterior activa sprint automáticamente y, al rozar una esquina de las Ruinas, el movimiento se desliza hacia la puerta sin frenar en seco.

---

## Parte III: Supervivencia, RPG, Economía y Construcción

### 11. Supervivencia (`GDB-11`) <a id="11-gdb-11"></a>

**Disciplina Responsable:** Systems Design  
**Biblias Dependientes:** Technical Bible · QA Bible · Audio Specs  
**Referencias Cruzadas:** GDB-13 · GDB-16 · GDB-20 · GDB-41

#### 11.1 Intención de Diseño
Convertir el cuerpo del operador en un sistema táctico que exige preparación previa, evitando tanto el micromanagement tedioso cada minuto como la irrelevancia total del hambre o la sed.

#### 11.2 Reglas Formales del Sistema
- Cinco constantes vitales maestras: Salud (0–100+ por nivel), Energía/Stamina (0–100, regeneración activa en reposo), Hambre (0–100), Sed (0–100) y Exposición Infecciosa (0–100).
- Degradación calibrada por actividad: La sed desciende más rápido que el hambre (~1.5x bajo sprint); permanecer bien hidratado (> 65%) y nutrido (> 65%) habilita regeneración lenta pasiva de energía.
- Riesgo biológico acumulativo: Impactos de infectados y permanecer en niebla densa nocturna sin antiviral elevan la Exposición Infecciosa; al alcanzar 100%, reduce salud máxima efectiva hasta aplicar Antiviral o Botiquín.
- Sin muerte instantánea injusta: Cuando hambre o sed llegan a 0, drenan salud de forma progresiva y muestran señales audiovisuales claras, dando ventana amplia de reacción.

#### 11.3 Interacciones entre Sistemas
- PlayerManager actualiza metabolismo en cada tick y emite `player:vitals_changed` hacia UIManager/HUD sin acoplar el renderizado.
- BuildingManager (Fogata) acelera recuperación junto al fuego y permite purificar agua y cocinar carne de caza obtenida vía AIManager.

#### 11.4 Objetivo de Experiencia del Jugador
La satisfacción táctica de preparar agua, vendas y comida antes de una expedición larga, sintiendo alivio tangible al encender una fogata bajo la lluvia.

#### 11.5 Limitaciones Técnicas y Multiplataforma
Todos los deltas metabólicos se escalan por `deltaTime` autoritativo en servidor/anfitrión para que un PC a 144 FPS y un móvil a 30 FPS consuman exactamente los mismos recursos por minuto real.

#### 11.6 Ejemplo Práctico
Tras ser arañado por un Corredor en las Ruinas del Centro, la infección sube al 38%. El jugador prioriza gastar su último Antiviral antes de abordar el regreso a Pueblo Pesquero en lugar de seguir saqueando cajas.

---

### 12. Sistema RPG (`GDB-12`) <a id="12-gdb-12"></a>

**Disciplina Responsable:** Systems & Progression Design  
**Biblias Dependientes:** Technical Bible · Balance Sheets · QA Bible  
**Referencias Cruzadas:** GDB-11 · GDB-36 · GDB-41

#### 12.1 Intención de Diseño
Premiar la supervivencia continuada y la especialización práctica sin crear abismos matemáticos invencibles entre un veterano de 300 horas y un recién llegado competente.

#### 12.2 Reglas Formales del Sistema
- Progresión orgánica por XP sistémica: Se gana experiencia explorando sectores, eliminando amenazas, completando contratos, crafteando y ayudando a aliados.
- Crecimiento acotado (Bounded Power Curve): Subir de nivel otorga incrementos moderados de salud máxima (+10 HP por nivel hasta tope de campaña) y desbloqueo de planos avanzados, manteniendo el daño base de las armas constante.
- Habilidad del jugador por encima del nivel: Un jugador de nivel 3 con buena puntería, cobertura y escopeta bien posicionada puede abatir o ahuyentar a un jugador nivel 15 descuidado.
- Especializaciones no bloqueantes: Ramas de Supervivencia, Ingeniería de Refugios, Balística y Logística permiten optimizar eficiencia (menor coste de materiales o recarga ligeramente más limpia) sin crear clases rígidas.

#### 12.3 Interacciones entre Sistemas
- QuestManager, CombatManager y WorldManager alimentan XP hacia PlayerManager.
- El progreso RPG permanece 100% separado de LiveOpsManager (prohibido vender multiplicadores permanentes de daño o salud).

#### 12.4 Objetivo de Experiencia del Jugador
Sentir que tu personaje se vuelve más resistente, conocedor del terreno y versátil con las semanas, mientras el mundo sigue exigiendo respeto táctico.

#### 12.5 Limitaciones Técnicas y Multiplataforma
Toda fórmula de escalado RPG debe ejecutarse en servidor/Host durante sesiones multijugador para impedir alteración de atributos en clientes locales.

#### 12.6 Ejemplo Práctico
Un operador que prioriza la rama de Ingeniería reduce de 5 a 4 unidades la chatarra necesaria para levantar barricadas en campo abierto, convirtiéndose en el constructor clave de su escuadrón durante Operación Gibraltar.

---

### 13. Inventario (`GDB-13`) <a id="13-gdb-13"></a>

**Disciplina Responsable:** Systems & UX Design  
**Biblias Dependientes:** Technical Bible · UI/UX Specs · Business Bible  
**Referencias Cruzadas:** GDB-10 · GDB-16 · GDB-18 · GDB-34

#### 13.1 Intención de Diseño
Convertir qué llevas en la mochila en la decisión táctica más importante antes de abandonar un refugio, combinando límite de ranuras con peso real en kilogramos.

#### 13.2 Reglas Formales del Sistema
- Doble restricción realista: 24 ranuras apilables y capacidad máxima estándar de 28.0 kg para todos los jugadores por igual.
- Categorización funcional estricta: `weapon`, `ammo`, `medical`, `food`, `resource`, `fuel`. Cada categoría tiene apilado máximo propio (ej. munición 40, vendas 10, chatarra 25, bidones 2).
- Peso con consecuencia física: Cargar un rifle pesado, munición de escopeta y 2 bidones de gasolina obliga a dejar chatarra atrás o depender de un vehículo cercano.
- Paridad estética total: Las mochilas cosméticas de tienda o Pase del Estrecho mantienen exactamente las 24 ranuras y los 28.0 kg sin excepciones.

#### 13.3 Interacciones entre Sistemas
- InventoryManager implementa `ISaveable` y emite `inventory:updated` tras añadir, consumir o equipar objetos.
- VehicleManager y BuildingManager (`storage`) extenderán la logística permitiendo trasladar carga pesada del inventario personal a maleteros y arcones de base.

#### 13.4 Objetivo de Experiencia del Jugador
El dilema constante y emocionante ante un alijo lleno: "¿Dejo los cartuchos de escopeta o abandono esta madera para construir?".

#### 13.5 Limitaciones Técnicas y Multiplataforma
El intercambio rápido en pantalla táctil requiere acciones de un solo toque ("Usar", "Equipar", "Soltar 1/Todo") sin depender de drag-and-drop milimétrico.

#### 13.6 Ejemplo Práctico
Al encontrar un bidón de combustible (4.5 kg) en el Desguace Este con la mochila a 26.2/28.0 kg, el jugador decide consumir una ración de agua y combinar su chatarra para fabricar munición ligera y hacer sitio.

---

### 14. Economía (`GDB-14`) <a id="14-gdb-14"></a>

**Disciplina Responsable:** Economy & LiveOps Design  
**Biblias Dependientes:** Business Bible · Technical Bible · Live Ops Plan v1.2.5  
**Referencias Cruzadas:** GDB-15 · GDB-38 · GDB-41 · GDB-42

#### 14.1 Intención de Diseño
Garantizar una economía cerrada y saludable a 5 años vista donde el esfuerzo jugable tenga valor sostenido y la moneda premium nunca corrompa el mercado de recursos.

#### 14.2 Reglas Formales del Sistema
- Separación absoluta de monedas: Créditos del Estrecho (CR) es la única moneda válida para munición, víveres, planos, reparaciones y subastas; Faros (FL) es exclusivamente cosmética y opcional.
- Prohibición de conversión FL -> CR: Nunca podrá comprarse dinero funcional del juego con moneda premium ni dinero real.
- Sumideros (Currency Sinks) equilibrados: Tasa del 5% en Mercado Global, compra de combustible y munición especial en facciones, reparaciones de estructuras y peajes de convoy.
- Economía dinámica regional: Las variables climáticas (`WeatherManager`) y eventos mundiales alteran oferta y demanda real (ej. lluvia/sequía cambia demanda de agua; Temporal de Levante dispara demanda de chatarra y reparaciones).

#### 14.3 Interacciones entre Sistemas
- FactionEconomyManager controla precios de compra/venta por reputación y registra transacciones en CR.
- LiveOpsManager gestiona saldos FL (incluyendo los FL ganados gratis en el Pase del Estrecho y Fidelización) con separación estricta.

#### 14.4 Objetivo de Experiencia del Jugador
Un jugador atento a las rutas del Estrecho puede enriquecerse honestamente transportando medicina desde las Ruinas hasta el Puerto sin necesidad de pagar dinero real.

#### 14.5 Limitaciones Técnicas y Multiplataforma
Todas las transacciones de Mercado Global y P2P se validan atómicamente en servidor autoritativo para evitar duplicación de ítems (duping) ante desconexiones.

#### 14.6 Ejemplo Práctico
Durante el evento de Agosto (Sequía del Estrecho), los precios de agua purificada en puestos del interior suben un 25% en CR; los jugadores con acceso a pozos del Pueblo Pesquero organizan convoyes comerciales rentables.

---

### 15. Comercio (`GDB-15`) <a id="15-gdb-15"></a>

**Disciplina Responsable:** Economy & Social Systems Design  
**Biblias Dependientes:** Technical Bible · UI/UX Specs · QA Bible  
**Referencias Cruzadas:** GDB-14 · GDB-23 · GDB-25 · GDB-30

#### 15.1 Intención de Diseño
Convertir el intercambio entre jugadores y con mercaderes de facción en un pilar social que fomente la confianza, las alianzas y la especialización de roles.

#### 15.2 Reglas Formales del Sistema
- Comercio con Mercaderes de Facción: Cada NPC comerciante posee inventario rotativo propio, afinidad de facción y precios escalados por la reputación del jugador (`[-100, +100]`).
- Trueque Directo P2P en Refugios: Ventana de intercambio seguro entre jugadores cercanos con doble confirmación obligatoria y bloqueo de 3 segundos cada vez que cualquiera modifica su oferta.
- Mercado Global Regional: Tablón de órdenes de compra/venta en asentamientos seguros, sujeto a bandas de precio reguladas en consumibles médicos para evitar acaparamiento especulativo.
- Comercio cooperativo sin fuego amigo: Los puestos comerciales cuentan con radio de tregua para garantizar intercambios pacíficos.

#### 15.3 Interacciones entre Sistemas
- UIManager gestiona los paneles `dialogue` y `trade` invocando operaciones atómicas de FactionEconomyManager.
- QuestManager escucha transacciones para completar misiones de suministro y contratos semanales del Pase del Estrecho.

#### 15.4 Objetivo de Experiencia del Jugador
Negociar cara a cara en el muelle del Pueblo Pesquero con otro jugador o lograr un descuento valioso tras ganarte la confianza de Kael y la Hermandad.

#### 15.5 Limitaciones Técnicas y Multiplataforma
En dispositivos móviles, la interfaz de comercio usa listados de doble columna colapsables con botones de confirmación grandes (>= 44px) para impedir compras accidentales al hacer scroll.

#### 15.6 Ejemplo Práctico
Con reputación +45 ante la Hermandad, un jugador compra cartuchos 12G un 18% más baratos en Pueblo Pesquero y los intercambia en mano con un constructor a cambio de combustible para su 4x4.

---

### 16. Crafteo (`GDB-16`) <a id="16-gdb-16"></a>

**Disciplina Responsable:** Systems Design  
**Biblias Dependientes:** Technical Bible · Balance Sheets · Narrative Bible  
**Referencias Cruzadas:** GDB-11 · GDB-13 · GDB-17 · GDB-22

#### 16.1 Intención de Diseño
Dar utilidad inmediata a cada pieza de chatarra, tela, madera o carne recolectada, cerrando el vínculo entre exploración, combate y supervivencia.

#### 16.2 Reglas Formales del Sistema
- Recetas de Campo vs Recetas de Estación: Las recetas básicas (vendas improvisadas, barricadas simples) pueden ejecutarse desde la mochila; la cocina higiénica, munición reciclada y antivirales avanzados requieren estar junto a una Fogata o Banco de Trabajo.
- Claridad instantánea de ingredientes: El panel muestra en verde/rojo qué falta y de dónde proviene sin obligar a memorizar tablas externas.
- Reciclaje estratégico: El equipo sobrante puede desmantelarse en chatarra y tela comunes para aliviar peso durante incursiones largas.
- Cero temporizadores de pago: Fabricar objetos en campaña lleva tiempos de animación cortos o instantáneos; nunca se cobrará dinero real por "acelerar" crafteos.

#### 16.3 Interacciones entre Sistemas
- BuildingManager verifica proximidad a estructuras `campfire` para habilitar recetas térmicas en UI.
- FactionEconomyManager valida y consume materiales de InventoryManager emitiendo `crafting:completed` hacia AudioManager y QuestManager.

#### 16.4 Objetivo de Experiencia del Jugador
La satisfacción artesanal de transformar tres trozos de chatarra y dos de madera recogidos bajo lluvia en el antiviral o la munición que salva tu regreso al refugio.

#### 16.5 Limitaciones Técnicas y Multiplataforma
Las recetas se leen desde la tabla inmutable `recipes` de DataManager, permitiendo añadir docenas de nuevas recetas en parches Live Ops sin tocar lógica del cliente.

#### 16.6 Ejemplo Práctico
Tras cazar un ciervo con el rifle cerca de la costa, el jugador despliega una Fogata de Campaña, cocina Carne Asada (restaura +45 hambre y +12 salud) y fabrica 4 vendas antes de continuar al Puente.

---

### 17. Construcción (`GDB-17`) <a id="17-gdb-17"></a>

**Disciplina Responsable:** Systems & World Design  
**Biblias Dependientes:** Technical Bible · Art Bible · QA Bible  
**Referencias Cruzadas:** GDB-05 · GDB-16 · GDB-24 · GDB-30

#### 17.1 Intención de Diseño
Permitir al jugador transformar territorio hostil en puestos avanzados tácticos o refugios cooperativos persistentes mediante estructuras con función mecánica clara.

#### 17.2 Reglas Formales del Sistema
- Catálogo táctico modular: Fogata de Campaña (curación/cocina/luz), Barricada de Chatarra (cobertura física), Muro Reforzado (bloqueo completo), Baliza Luminosa (despeja oscuridad y niebla cercana) y Torreta Centinela (defensa automática contra infectados/hostiles).
- Reglas de colocación limpia: Vista previa en tiempo real con validación de terreno (prohibido construir en aguas profundas, carreteras troncales críticas o dentro de puntos de aparición NPC).
- Integridad física y mantenimiento: Todas las estructuras tienen salud destructible por Colosos, explosivos o ataques del Cartel, requiriendo reparación con chatarra común.
- Decoración de vivienda cosmética: Los refugios personales aceptan mobiliario y música de la Tienda Oficial sin añadir blindaje adicional frente a asaltos.

#### 17.3 Interacciones entre Sistemas
- BuildingManager registra estructuras en SaveManager y bloquea navegación de jugadores/IA mediante `blocksMovement` y radio de colisión.
- Las torretas consultan AIManager para adquirir blancos hostiles cercanos y emiten audio/proyectiles mediante CombatManager y AudioManager.

#### 17.4 Objetivo de Experiencia del Jugador
Ver cómo una aldea en ruinas pasa a ser un bastión iluminado por balizas y fogatas defendido por tu escuadrón durante una noche de tormenta.

#### 17.5 Limitaciones Técnicas y Multiplataforma
Cada sector impone un presupuesto de entidades construidas por radio (lod-grouped meshes) para mantener el rendimiento estable en tablets y teléfonos cuando varios jugadores construyen cerca.

#### 17.6 Ejemplo Práctico
Al prepararse para un asalto nocturno cerca del Búnker Norte, un equipo coloca dos muros de chatarra en el cuello de botella, una baliza central para anular la penumbra y una torreta automática cubriendo el flanco derecho.

---

## Parte IV: Vehículos, Embarcaciones, Clima y Ciclo Solar

### 18. Vehículos terrestres (`GDB-18`) <a id="18-gdb-18"></a>

**Disciplina Responsable:** Vehicle & Gameplay Design  
**Biblias Dependientes:** Technical Bible · Audio Specs · Live Ops Plan v1.2.5  
**Referencias Cruzadas:** GDB-10 · GDB-19 · GDB-21 · GDB-41

#### 18.1 Intención de Diseño
Proporcionar vehículos escasos, valiosos y físicos que multipliquen la capacidad logística sin trivializar el peligro del mundo ni convertir el mapa en un circuito de carreras.

#### 18.2 Reglas Formales del Sistema
- Arquetipos de lanzamiento: Todoterreno 4x4 (velocidad punta equilibrada, mejor agarre fuera de pista) y Camioneta de Suministros (mayor resistencia de chasis y maletero ampliado en multijugador).
- Logística de combustible y ruido: Conducir consume combustible continuo proporcional a la aceleración, emite ruido que atrae hordas y requiere bidones (`res_fuel`) para repostar.
- Iluminación táctica: Los faros delanteros perforan la oscuridad y la niebla nocturna, pero delatan la posición del vehículo a larga distancia frente a saqueadores y jugadores PvP.
- Paridad absoluta en Vehículos Especiales (v1.2.5): Los vehículos estéticos premium tienen diseño, pintura y sonido personalizados, pero exactamente la misma velocidad máxima, aceleración, capacidad de tanque y resistencia que los obtenibles jugando.

#### 18.3 Interacciones entre Sistemas
- VehicleManager controla física direccional, colisiones con obstáculos/agua y daño por atropello calculado por velocidad.
- GameManager delega el input de conducción cuando `player.activeVehicleId !== null` y actualiza la cámara para ampliar horizonte.

#### 18.4 Objetivo de Experiencia del Jugador
El respeto por mantener un vehículo operativo: aparcarlo con faros apagados, vigilar la reserva de gasolina y sentir el rugido del motor cuando logras romper un cerco nocturno.

#### 18.5 Limitaciones Técnicas y Multiplataforma
La física vehicular se simplifica a un modelo de bicicleta/cuatro puntos determinista en servidor para evitar desincronizaciones (rubber-banding) entre PC y móviles con latencia variable.

#### 18.6 Ejemplo Práctico
Un jugador cruza el Desguace Este con 18% de combustible, evita usar el turbo para ahorrar gasolina, apaga los faros al acercarse al Puente y reposta rápidamente con un bidón mientras su compañero cubre la entrada.

---

### 19. Embarcaciones (`GDB-19`) <a id="19-gdb-19"></a>

**Disciplina Responsable:** Vehicle & Maritime Design  
**Biblias Dependientes:** Technical Bible · Art Bible · Audio Specs  
**Referencias Cruzadas:** GDB-07 · GDB-18 · GDB-20 · GDB-40

#### 19.1 Intención de Diseño
Hacer del agua del Estrecho una autopista estratégica viva y peligrosa, diferenciando PROJECT ESTRECHO de otros juegos de supervivencia puramente terrestres.

#### 19.2 Reglas Formales del Sistema
- Tipología marítima: Lancha Neumática Zodiac (ágil, silenciosa, poca capacidad), Pesquero Costero (estable en marejada, plataforma cooperativa de pesca y carga) y Patrullera Ligera (alta autonomía entre costas).
- Navegación condicionada por el clima: El estado `CLEAR` permite travesías rápidas; el `Temporal de Levante` genera oleaje lateral, deriva y menor visibilidad, convirtiendo la navegación en un desafío técnico real.
- Atraque en muelles y playas someras: Embarcar/desembarcar es seguro en playas arenosas y muelles (Pueblo Pesquero, Cabo Negro), pero imposible contra acantilados rocosos.
- Apariencias de barcos sin Pay-to-Win: Toda librea adquirida en la tienda oficial o Pase del Estrecho modifica exclusivamente casco, pintura y banderines con física marítima idéntica.

#### 19.3 Interacciones entre Sistemas
- WorldManager define la línea de costa navegable y futuros sectores insulares (Expansión III: Islas del Estrecho).
- WeatherManager transmite intensidad de viento y tormenta para modular la estabilidad y velocidad de deriva de las embarcaciones.

#### 19.4 Objetivo de Experiencia del Jugador
La libertad de bordear el mapa entero bajo las estrellas con el motor al ralentí para eludir un bloqueo terrestre del Cartel en el Puente del Estrecho.

#### 19.5 Limitaciones Técnicas y Multiplataforma
Simulación de flotabilidad mediante muestreo ligero de altura de ola (Gerstner analítico de 3 octavas) sin costosas simulaciones de fluidos completos en GPU móvil.

#### 19.6 Ejemplo Práctico
Durante una emboscada en el Puente, dos supervivientes corren playa abajo hasta su pesquero amarrado, zarpan en medio de la niebla hacia Cabo Negro y transportan sus cajas de medicinas sin librar una batalla perdida.

---

### 20. Clima dinámico (`GDB-20`) <a id="20-gdb-20"></a>

**Disciplina Responsable:** Environment & Systems Design  
**Biblias Dependientes:** Technical Bible · Art Bible · Audio Specs  
**Referencias Cruzadas:** GDB-21 · GDB-24 · GDB-29 · GDB-33

#### 20.1 Intención de Diseño
Transformar el clima de mero adorno visual en un árbitro sistémico que cambia el sonido, el alcance de visión, las rutas seguras y la economía regional.

#### 20.2 Reglas Formales del Sistema
- Cinco estados atmosféricos fundamentales: `CLEAR` (despejado), `OVERCAST` (nublado), `FOG` (niebla densa del Estrecho), `RAIN` (lluvia continua) y `STORM` (tormenta eléctrica / Temporal de Levante).
- Impacto táctico de la Niebla (`FOG`): Reduce drásticamente la detección visual tanto de jugadores como de patrullas/francotiradores IA, favoreciendo infiltración y combate cercano.
- Impacto acústico de la Lluvia/Tormenta (`RAIN`/`STORM`): El estruendo del agua y el viento enmascara el sonido de pisadas y disparos ligeros, aunque exige abrigo o fogata más frecuente.
- Autoridad compartida y Eventos Mundiales: En sesiones multijugador, el clima es dictado por el servidor/Host (`IReplicable`) y puede ser sobrescrito temporalmente por Eventos Mundiales (`LiveOpsManager`).

#### 20.3 Interacciones entre Sistemas
- WeatherManager interpola suavemente intensidad (`0.0–1.0`) y emite `weather:changed`.
- AIManager ajusta radios de percepción visual/auditiva según estado climático; GameWorldCanvas renderiza niebla, gotas de lluvia y relámpagos proporcionales a la intensidad.

#### 20.4 Objetivo de Experiencia del Jugador
Adaptar planes sobre la marcha porque la bruma vespertina se cerró de golpe sobre el puerto, sintiendo el mundo vivo y ajeno a la comodidad del jugador.

#### 20.5 Limitaciones Técnicas y Multiplataforma
En dispositivos móviles se desactivan partículas de lluvia en pantalla lejana y reflejos SSR costosos, conservando exactamente la misma densidad de niebla funcional para mantener equidad PvP/PvE en cross-play.

#### 20.6 Ejemplo Práctico
Un francotirador planeaba limpiar el Desguace Este a larga distancia, pero la entrada repentina de `FOG` le obliga a cambiar a su escopeta y confiar en el oído para localizar a los Caminantes entre los contenedores.

---

### 21. Ciclo día/noche (`GDB-21`) <a id="21-gdb-21"></a>

**Disciplina Responsable:** Environment & Systems Design  
**Biblias Dependientes:** Art Bible · Technical Bible · QA Bible  
**Referencias Cruzadas:** GDB-20 · GDB-24 · GDB-34 · GDB-35

#### 21.1 Intención de Diseño
Establecer dos ritmos de juego claramente diferenciados: la logística, comercio y exploración expansiva durante el día frente a la tensión atmosférica, sigilo y supervivencia defensiva nocturna.

#### 21.2 Reglas Formales del Sistema
- Cuatro fases solares sobre reloj continuo de 24 horas: `DAWN` (05:30–07:30), `DAY` (07:30–18:30), `DUSK` (18:30–20:30) y `NIGHT` (20:30–05:30).
- Escalada nocturna justa: Durante la noche se multiplican las patrullas de Corredores y el riesgo de exposición en niebla, pero las cajas de alto valor y las misiones nocturnas ofrecen mejores recompensas en CR y XP.
- Economía de la luz: Linternas personales, fogatas, balizas construidas y faros de vehículos crean conos de luz auténticos; iluminar te permite apuntar con precisión, pero revela tu posición.
- Duración calibrada para sesiones reales: Un día completo dura aproximadamente 36 minutos reales (24 min de luz, 12 min de noche/crepúsculo) para que en sesiones cortas se perciba la transición sin frustrar por oscuridad eterna.

#### 21.3 Interacciones entre Sistemas
- DayNightManager implementa `ISaveable` e `IReplicable`, emitiendo `time:phase_changed` al cruzar cada umbral horario.
- BuildingManager (Balizas y Fogatas) y PlayerManager (Linterna `F`) dibujan máscaras de luz sobre la capa de oscuridad nocturna.

#### 21.4 Objetivo de Experiencia del Jugador
Mirar el reloj al caer el crepúsculo y decidir con adrenalina si apuras un último edificio en las Ruinas o regresas a toda velocidad hacia la luz de Cabo Negro.

#### 21.5 Limitaciones Técnicas y Multiplataforma
La curva de gamma y contraste mínimo nocturno está calibrada bajo normas de accesibilidad (GDB-35) para evitar "pantallas negras injugables" en pantallas móviles bajo luz solar ambiental.

#### 21.6 Ejemplo Práctico
A las 19:45 (`DUSK`), el cielo vira a cobalto oscuro; el jugador activa la linterna solo durante 3 segundos para orientarse hacia la carretera del Pueblo Pesquero y la apaga en cuanto escucha pasos de saqueadores.

---

## Parte V: Ecosistema Vivo, IA y Facciones

### 22. Fauna (`GDB-22`) <a id="22-gdb-22"></a>

**Disciplina Responsable:** AI & World Ecosystem Design  
**Biblias Dependientes:** Art Bible · Audio Specs · Technical Bible  
**Referencias Cruzadas:** GDB-11 · GDB-16 · GDB-24

#### 22.1 Intención de Diseño
Poblar los bosques y litorales del Estrecho con vida animal creíble que proporcione alimento, señales de alerta ambiental y peligro natural independiente de los infectados.

#### 22.2 Reglas Formales del Sistema
- Fauna pasiva / huidiza (`Deer` - Ciervo del Estrecho): Detecta movimiento y disparos a gran distancia, huye en manada y proporciona Carne Cruda (`food_meat`) y cuero/tela tras ser cazado.
- Fauna depredadora territorial (`Wolf` - Lobo Gris): Caza en parejas o pequeños grupos en bosques interiores, acecha al jugador aislado y también puede distraerse o enfrentarse con infectados aislados.
- Avifauna y fauna costera ambiental: Gaviotas sobre barcos y contenedores a la deriva que actúan como pistas visuales diegéticas de botín o tormenta próxima.
- Equilibrio anti-granja: La caza aporta nutrición vital de emergencia, pero con tasas de reaparición reguladas por sector para impedir granjas estáticas infinitas.

#### 22.3 Interacciones entre Sistemas
- AIManager simula estados de huida, patrulla y ataque de fauna dentro del presupuesto compartido de entidades.
- Los disparos contra fauna alertan a amenazas humanas e infectadas cercanas (`noiseRadius`), convirtiendo la caza con rifle en un cálculo de riesgo.

#### 22.4 Objetivo de Experiencia del Jugador
Sentir que el bosque tiene vida propia: escuchar el aullido de lobos en la penumbra o ver huir a tres ciervos te avisa de que algo —animal, infectado o jugador— se acerca por el flanco.

#### 22.5 Limitaciones Técnicas y Multiplataforma
Las entidades de fauna fuera del radio de interés cercano pasan a simulación estadística simplificada para ahorrar ciclos de CPU en tablets y teléfonos.

#### 22.6 Ejemplo Práctico
Con hambre al 18%, un jugador rastrea un ciervo al este del Faro y decide abatirlo con cuchillo o pistola silenciosa para evitar atraer a una patrulla del Cartel cercana.

---

### 23. NPC (`GDB-23`) <a id="23-gdb-23"></a>

**Disciplina Responsable:** Narrative & World Design  
**Biblias Dependientes:** Narrative Bible · Art Bible · UI/UX Specs  
**Referencias Cruzadas:** GDB-15 · GDB-25 · GDB-26 · GDB-27

#### 23.1 Intención de Diseño
Crear personajes no jugables memorables, útiles y anclados en el mundo físico que representen la vida civil y militar de las distintas facciones.

#### 23.2 Reglas Formales del Sistema
- Arquetipos de NPC amigables/neutrales: Líderes de refugio (Elena en Pueblo Pesquero), Mercaderes itinerantes o estacionarios (Kael), Comandantes tácticos (Comandante Varga en Búnker Norte).
- Interacción contextual limpia: Acercarse ofrece diálogo ramificado con información práctica del mundo, contexto narrativo y acceso directo al panel de comercio cuando corresponda.
- Protección contra griefing en zonas seguras: Los NPCs clave de facción residen en perímetros protegidos donde no pueden ser asesinados ni bloqueados de forma permanente por troles.
- Evolución por estado del mundo: Sus líneas de diálogo y existencias comerciales reflejan progreso de campaña, reputación del jugador y Eventos Mundiales activos.

#### 23.3 Interacciones entre Sistemas
- WorldManager ubica y persiste referencias de NPCs; UIManager abre `dialogue` y `trade` al interactuar (`INTERACT`).
- FactionEconomyManager vincula el inventario comercial y precios del NPC a su facción de origen.

#### 23.4 Objetivo de Experiencia del Jugador
Tratar a Elena, Kael o Varga como referentes humanos reales del territorio en los que apoyarte cuando vuelves herido de una incursión.

#### 23.5 Limitaciones Técnicas y Multiplataforma
Los diálogos se diseñan con brevedad editorial clara (máximo 3 líneas por intervención) para una lectura cómoda tanto en monitores 4K como en pantallas de móvil.

#### 23.6 Ejemplo Práctico
Tras despejar el Puente del Estrecho, el jugador vuelve al Búnker Norte y el Comandante Varga actualiza su diálogo reconociendo la ruta abierta y habilitando el contrato hacia el arsenal pesado.

---

### 24. IA (`GDB-24`) <a id="24-gdb-24"></a>

**Disciplina Responsable:** AI & Combat Systems Design  
**Biblias Dependientes:** Technical Bible · QA Bible · Audio Specs  
**Referencias Cruzadas:** GDB-17 · GDB-20 · GDB-22 · GDB-25

#### 24.1 Intención de Diseño
Implementar comportamientos diferenciados, legibles y tácticamente explotables para infectados, fauna y facciones armadas bajo la supervisión de un Director de IA.

#### 24.2 Reglas Formales del Sistema
- Taxonomía de Infectados: Caminante (lento, peligroso en masa), Corredor (rápido, agresivo en distancias cortas y noche) y Coloso (tanque blindado pesado que destruye barricadas y exige munición de alto calibre o fuego coordinado).
- IA Humana Armada: Patrullas de la Guardia del Estrecho (aliadas salvo hostilidad) y Saqueadores del Cartel (disparan con fusil/pistola, guardan distancia de combate y responden a facciones rivales).
- Percepción dual realista: Conos de visión acortados por niebla/noche y audición por `noiseRadius` emitido al disparar armas, conducir vehículos o talar.
- AI Director adaptativo: Ajusta densidad de población y oleadas dinámicas según hora del día, ruido acumulado y número de jugadores en el sector sin generar apariciones injustas justo detrás de la espalda del jugador.

#### 24.3 Interacciones entre Sistemas
- AIManager consulta obstáculos y estructuras de BuildingManager, reacciona a `combat:weapon_fired` y notifica bajas (`combat:entity_killed`) a PlayerManager, QuestManager y LiveOpsManager.
- Combate triangular emergente: Patrullas del Cartel, Guardia e Infectados pueden enfrentarse entre sí si coinciden en carretera.

#### 24.4 Objetivo de Experiencia del Jugador
Poder leer la intención de cada enemigo por su silueta y sonido, premiando el uso inteligente de señuelos sonoros, barricadas y posicionamiento.

#### 24.5 Limitaciones Técnicas y Multiplataforma
Presupuesto estricto del bucle IA (< 2.5 ms por tick en móviles) mediante actualización escalonada (time-sliced ticks) para agentes lejanos.

#### 24.6 Ejemplo Práctico
Un jugador en inferioridad numérica dispara un tiro de pistola al aire junto a un campamento del Cartel durante la noche y se retira en silencio; los Corredores acuden al ruido y desgastan a los saqueadores antes de que el jugador intervenga.

---

### 25. Facciones (`GDB-25`) <a id="25-gdb-25"></a>

**Disciplina Responsable:** World & Systems Design  
**Biblias Dependientes:** Narrative Bible · Technical Bible · Business Bible  
**Referencias Cruzadas:** GDB-15 · GDB-23 · GDB-26 · GDB-31

#### 25.1 Intención de Diseño
Estructurar el conflicto político-económico del Estrecho mediante tres facciones con ideologías claras cuyas relaciones cambian dinámicamente según los actos del jugador.

#### 25.2 Reglas Formales del Sistema
- Hermandad del Faro (Reconstrucción Civil y Medicina): Prioriza el refugio del Pueblo Pesquero, rutas sanitarias, conservación de energía y comercio justo.
- Guardia del Estrecho (Orden Militar y Contención): Controla el Búnker Norte, realiza patrullas armadas, organiza Operación Gibraltar y exige disciplina.
- Cartel de la Bruma (Contrabando y Control Viario): Domina el Puente del Estrecho, cobra peajes violentos y trafica con armamento y suministros robados.
- Escala de Reputación continua `[-100, +100]`: Ayudar a una facción mejora descuentos comerciales y apoyo de patrullas; atacar a sus miembros hunde el trato comercial y convierte sus patrullas en hostiles.

#### 25.3 Interacciones entre Sistemas
- FactionEconomyManager persiste reputación (`ISaveable`) y emite `faction:reputation_changed`.
- AIManager y QuestManager consultan reputación para definir si una patrulla de la Guardia te defiende o te abre fuego, y qué ramas de misión permanecen accesibles.

#### 25.4 Objetivo de Experiencia del Jugador
Sentir que tus decisiones diplomáticas y tus disparos tienen peso político real: ganar acceso al arsenal del Búnker Norte se siente ganado, no regalado.

#### 25.5 Limitaciones Técnicas y Multiplataforma
La reputación se vincula al perfil persistente de sesión/servidor con reglas anti-explotación que evitan subir reputación infinita repitiendo el mismo trueque trivial.

#### 25.6 Ejemplo Práctico
Al eliminar a 4 saqueadores del Cartel en el Puente durante la misión principal, la reputación con la Guardia sube +25 (desbloqueando precios militares), mientras la del Cartel cae a -55 haciendo peligrosas sus zonas.

---

## Parte VI: Misiones, Eventos y Multijugador

### 26. Misiones principales (`GDB-26`) <a id="26-gdb-26"></a>

**Disciplina Responsable:** Narrative & Quest Design  
**Biblias Dependientes:** Narrative Bible · Technical Bible · QA Bible  
**Referencias Cruzadas:** GDB-09 · GDB-23 · GDB-27 · GDB-40

#### 26.1 Intención de Diseño
Ofrecer una columna vertebral narrativa apasionante sobre el origen del colapso en el Estrecho sin jamás coartar la libertad sandbox del jugador.

#### 26.2 Reglas Formales del Sistema
- Estructura episódica escalable: Campaña base de 4 grandes capítulos ("Primeros Auxilios en el Estrecho", "Limpieza en la Niebla", "La Ruta del Puente", "Bastión del Faro"), ampliada gratuitamente y mediante las 4 expansiones.
- Seguimiento automático sistémico: Los objetivos se completan de forma orgánica jugando (explorar POIs, abastecerse, eliminar amenazas o construir balizas) sin scripts rígidos frágiles.
- Integración de Lore desbloqueable: Cada capítulo descifra registros narrativos (`story_lore`) que revelan las decisiones militares, médicas y civiles previas a la cuarentena.
- Cero bloqueo coercitivo: El jugador puede ignorar la misión principal durante días para comerciar o construir y retomarla exactamente donde la dejó.

#### 26.3 Interacciones entre Sistemas
- QuestManager escucha eventos globales del EventBus (`world:poi_discovered`, `combat:entity_killed`, `building:placed`) para actualizar objetivos desacoplados.
- Al completarse, acredita XP en PlayerManager, CR en economía y reputación en FactionEconomyManager.

#### 26.4 Objetivo de Experiencia del Jugador
Descubrir la verdad detrás del bloqueo del Estrecho al ritmo propio, sintiendo que cada capítulo culmina en un hito físico memorable sobre el mapa.

#### 26.5 Limitaciones Técnicas y Multiplataforma
En modo cooperativo, el progreso compartido de misión respeta la instancia del líder de escuadrón mientras replica recompensas equivalentes a los acompañantes.

#### 26.6 Ejemplo Práctico
El jugador sigue la señal hacia Cabo Negro (Capítulo 4), coloca una Baliza Luminosa real con el sistema de construcción para reactivar el faro y observa cómo la zona queda iluminada permanentemente de noche.

---

### 27. Misiones secundarias (`GDB-27`) <a id="27-gdb-27"></a>

**Disciplina Responsable:** Quest & Narrative Design  
**Biblias Dependientes:** Narrative Bible · Balance Sheets  
**Referencias Cruzadas:** GDB-23 · GDB-25 · GDB-26 · GDB-37

#### 27.1 Intención de Diseño
Enriquecer el tejido humano y cotidiano del Estrecho mediante contratos opcionales y pequeñas historias que conectan regiones, facciones y sistemas de supervivencia.

#### 27.2 Reglas Formales del Sistema
- Tres categorías de misiones secundarias: Historias de Personaje (arcos íntimos de habitantes), Contratos de Facción (logística, escolta, recuperación de suministros) y Encargos Técnicos (reparación de generadores o balizas).
- Resoluciones múltiples: Siempre que tenga sentido narrativo, ofrecer solución de combate, solución comercial/material o solución diplomática.
- Recompensas tangibles útiles: Planos raros de crafteo, alijos médicos, reputación de facción, Créditos CR y experiencia del Pase del Estrecho.
- Rechazo y rotación natural: Los contratos de facción rotan sin castigar al jugador por dejar pasar uno.

#### 27.3 Interacciones entre Sistemas
- Se integran en el mismo `QuestManager` bajo bandera de rama secundaria/contrato y alimentan igualmente `story_lore` o economía regional.

#### 27.4 Objetivo de Experiencia del Jugador
Sentir que ayudar al Pueblo Pesquero con un envío de medicinas desde las Ruinas tiene sentido humano y repercute en cómo te tratan sus habitantes.

#### 27.5 Limitaciones Técnicas y Multiplataforma
Plantillas parametrizadas de contratos en `DataManager` para generar variedad sostenible sin inflar el tamaño de descarga en móviles.

#### 27.6 Ejemplo Práctico
Un médico de la Hermandad pide 3 Antivirales; el jugador puede buscarlos en la farmacia de las Ruinas del Centro o comprarlos con su propio beneficio comercial en el mercado para acelerar la entrega.

---

### 28. Eventos dinámicos (`GDB-28`) <a id="28-gdb-28"></a>

**Disciplina Responsable:** World & AI Director Design  
**Biblias Dependientes:** Technical Bible · AI Specs · QA Bible  
**Referencias Cruzadas:** GDB-09 · GDB-24 · GDB-29 · GDB-30

#### 28.1 Intención de Diseño
Romper la previsibilidad de los trayectos repetidos generando situaciones emergentes localizadas en tiempo real mientras los jugadores atraviesan carreteras y costas.

#### 28.2 Reglas Formales del Sistema
- Ejemplos canónicos: Convoy de la Hermandad atascado bajo ataque de lobos; caja de suministros lanzada/varada en la playa; patrulla del Cartel montando control temporal en carretera; bengala de auxilio nocturna.
- Espontaneidad justa: Aparecen a distancia media de visión/radio (180–350 m) para que el jugador elija acercarse o rodearlos, jamás encima del jugador.
- Ventana temporal real: Si nadie interviene tras unos minutos, el evento se resuelve orgánicamente (los saqueadores se marchan con el botín o la marea retira la caja).
- Sin penalización por ignorarlos: Son oportunidades adicionales de riesgo/recompensa, nunca obligaciones.

#### 28.3 Interacciones entre Sistemas
- AIManager y WorldManager coordinan el spawn temporal de entidades/cajas; AudioManager dispara pistas sonoras direccionales (sirenas lejanas, bengalas, disparos).

#### 28.4 Objetivo de Experiencia del Jugador
La sensación inolvidable de ir camino al Desguace a por chatarra y toparse con una columna de humo y un tiroteo real que cambia tu plan para los siguientes diez minutos.

#### 28.5 Limitaciones Técnicas y Multiplataforma
Máximo 2 eventos dinámicos activos simultáneamente por cuadrante de jugador para mantener memoria y tráfico de red bajo control en móviles.

#### 28.6 Ejemplo Práctico
Al recorrer la carretera sur al anochecer, el jugador divisa una bengala roja cerca del Puente: al acudir descubre a dos guardias repeliendo Corredores, los ayuda y recibe munición 9mm y +10 de reputación.

---

### 29. Eventos mundiales (`GDB-29`) <a id="29-gdb-29"></a>

**Disciplina Responsable:** Live Operations & Creative Direction  
**Biblias Dependientes:** Live Ops Plan v1.2.5 · Art Bible · Business Bible  
**Referencias Cruzadas:** GDB-20 · GDB-38 · GDB-39 · GDB-40

#### 29.1 Intención de Diseño
Mantener el mundo entero conectado a un calendario vivo durante los 12 meses del año mediante macro-eventos estacionales que transforman clima, economía, estética y cooperación comunitaria.

#### 29.2 Reglas Formales del Sistema
- Los 8 Eventos Mundiales Oficiales (Plan Maestro v1.2.5): Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween (Noche de Esporas), Navidad en el Estrecho, Año Nuevo y Aniversario del Juego.
- Impacto físico temporal en el mundo: Cada evento altera el estado atmosférico (`WeatherManager`), iluminación festiva/sombría, aparición de cofres/hordas temáticas y descuentos o contratos de facción.
- Acceso universal 100% gratuito: Ningún Evento Mundial está bloqueado tras pagos ni requiere comprar el Pase Premium para participar o ganar su recompensa principal.
- Recompensas conmemorativas equilibradas: Ropa estacional, libreas de barco, casetes musicales, decoración de refugio y armas conmemorativas con potencia exacta al arsenal estándar.

#### 29.3 Interacciones entre Sistemas
- LiveOpsManager activa el evento mundial vigente, sincroniza automáticamente `WeatherManager`, publica notificaciones en `UIManager` y registra metas comunitarias.

#### 29.4 Objetivo de Experiencia del Jugador
Sentir que el Estrecho tiene calendario, memoria y fiestas propias compartidas por toda la comunidad, desde tormentas épicas de invierno hasta farolillos en verano.

#### 29.5 Limitaciones Técnicas y Multiplataforma
Los recursos visuales de eventos temporales (pancartas, luces, casetes) se descargan bajo demanda vía Unity Addressables para no saturar el almacenamiento de teléfonos móviles fuera de temporada.

#### 29.6 Ejemplo Práctico
Durante `Temporal de Levante`, el sistema fuerza clima `STORM` de alta intensidad en la costa, la marea arroja contenedores comunes extra en las playas y los jugadores completan desafíos para desbloquear gratis el chubasquero amarillo costero.

---

### 30. Cooperativo (`GDB-30`) <a id="30-gdb-30"></a>

**Disciplina Responsable:** Multiplayer & Social Systems Design  
**Biblias Dependientes:** Technical Bible · QA Bible · Live Ops Plan v1.2.5  
**Referencias Cruzadas:** GDB-15 · GDB-17 · GDB-31 · GDB-32

#### 30.1 Intención de Diseño
Hacer que colaborar en escuadrón o ayudar a desconocidos sea orgánicamente más divertido, seguro y rentable que la hostilidad gratuita.

#### 30.2 Reglas Formales del Sistema
- Escuadrones flexibles (2–4 jugadores) entre PC, Tablets y Teléfonos móviles con marcadores tácticos discretos, estado vital compartido de grupo y chat de proximidad/radio.
- Sinergia natural de roles: Mientras un operador conduce o dispara desde la torreta/cubierta, otro repara, cura con botiquín a aliados caídos o construye barricadas rápidas.
- Botín individual instanciado en cajas + botín físico compartido en vehículos/refugios: Elimina peleas tóxicas por quién abrió antes un cofre.
- Recompensas de Fidelización por cooperación: Reanimar compañeros, escoltar caravanas y compartir comida en fogatas otorga puntos de Mentor, gestos y Faros gratuitos.

#### 30.3 Interacciones entre Sistemas
- NetworkAuthorityMode (`HOST`/`CLIENT` o Servidor Dedicado) sincroniza estado de escuadrón, construcción cooperativa y vehículos compartidos.
- LiveOpsManager premia acciones solidarias dentro de los pilares de Fidelización.

#### 30.4 Objetivo de Experiencia del Jugador
La camaradería genuina de sobrevivir juntos a una emboscada nocturna: "Tú mantén el faro encendido y la torreta cargada, yo corro a reanimar al compañero".

#### 30.5 Limitaciones Técnicas y Multiplataforma
Asistencia de apuntado calibrada y límites de ancho de banda por entidad para garantizar fluidez cooperativa incluso en conexiones móviles 4G/5G con 80–120 ms de latencia.

#### 30.6 Ejemplo Práctico
En Pueblo Pesquero, un escuadrón de tres jugadores coordina una incursión al Búnker Norte: uno aporta el 4x4, otro aporta 2 torretas y munición de escopeta, y el tercero lleva medicinas para reanimar en combate.

---

### 31. PvP (`GDB-31`) <a id="31-gdb-31"></a>

**Disciplina Responsable:** Combat & Multiplayer Design  
**Biblias Dependientes:** Technical Bible · QA Bible · Balance Sheets  
**Referencias Cruzadas:** GDB-25 · GDB-30 · GDB-32 · GDB-42

#### 31.1 Intención de Diseño
Incorporar la tensión del conflicto humano en zonas disputadas sin permitir el acoso abusivo (griefing) contra jugadores novatos, solitarios en zona segura o usuarios de dispositivos táctiles.

#### 31.2 Reglas Formales del Sistema
- Zonificación clara de riesgo: Asentamientos principales (Cabo Negro, Pueblo Pesquero) son Santuarios con PvP desactivado; carreteras interiores tienen PvP de facción/opcional; zonas de alto botín (Puente del Estrecho, convoys del Cartel) son Zonas Disputadas.
- Time-to-Kill (TTK) táctico y legible: Suficientemente letal para respetar coberturas, pero nunca tan instantáneo como para impedir reaccionar, lanzar humo o cubrirse.
- Sistema de Reputación y Consecuencias: Matar injustificadamente a jugadores pacíficos o aliados de tu propia facción penaliza reputación y marca temporalmente al agresor en alertas regionales de la Guardia.
- Prohibición absoluta de Pay-to-Win en PvP: Cero ventajas comprables de daño, armadura, visibilidad o munición especial.

#### 31.3 Interacciones entre Sistemas
- CombatManager valida autoritativamente línea de tiro, daño y reglas de zona antes de aplicar baja.
- FactionEconomyManager penaliza al infractor si ataca miembros de facciones con las que mantiene tratado.

#### 31.4 Objetivo de Experiencia del Jugador
Adrenalina auténtica al cruzar el Puente del Estrecho sabiendo que otro escuadrón podría vigilar el peaje, junto con tranquilidad absoluta al regresar al Pueblo Pesquero.

#### 31.5 Limitaciones Técnicas y Multiplataforma
Validación autoritativa de impactos con compensación acotada de latencia (lag compensation <= 150 ms) y opción de emparejamiento preferente por dispositivo o libre en escuadrón mixto.

#### 31.6 Ejemplo Práctico
Dos grupos rivales se cruzan en el Puente durante la niebla; el sonido de recarga alerta a ambos y se libra un intercambio de coberturas corto donde uno logra huir en camioneta dejando una caja señuelo.

---

### 32. Chat de proximidad (`GDB-32`) <a id="32-gdb-32"></a>

**Disciplina Responsable:** Audio & Social UX Design  
**Biblias Dependientes:** Audio Specs · Technical Bible · Studio Manual (Moderation)  
**Referencias Cruzadas:** GDB-15 · GDB-30 · GDB-33 · GDB-35

#### 32.1 Intención de Diseño
Convertir la voz y comunicación espacial en una herramienta de rol, negociación tensa y coordinación espontánea en el mundo abierto.

#### 32.2 Reglas Formales del Sistema
- Atenuación acústica realista 3D: La voz de proximidad se escucha clara a 0–10 m, cae gradualmente hasta los 32 m y se atenúa tras muros gruesos o durante tormentas (`STORM`).
- Canal de Escuadrón / Radio separado: Los compañeros de grupo disponen de canal de radio privado cifrado con sutil filtro analógico opcional, independiente de la proximidad.
- Transmisión audible para terceros: Hablar en canal abierto de proximidad puede ser oído por jugadores enemigos cercanos (y generar alerta menor en IA humana próxima si se grita).
- Seguridad, silencio instantáneo y accesibilidad: Botón rápido de "Silenciar jugador", "Solo escuadrón", "Desactivar voz" y transcripción/rueda de frases rápidas tácticas para quienes juegan sin micrófono o en transporte público móvil.

#### 32.3 Interacciones entre Sistemas
- AudioManager aplica filtros espaciales HRTF/oclusión coherentes con WeatherManager y obstáculos de WorldManager.
- AccessibilitySettings permite activar subtítulos espaciales o rueda de comandos silenciosos.

#### 32.4 Objetivo de Experiencia del Jugador
Escuchar a otro superviviente al otro lado de una pared en las Ruinas preguntando "¿Eres de la Hermandad o del Cartel?" antes de decidir si salir con el arma baja o abrir fuego.

#### 32.5 Limitaciones Técnicas y Multiplataforma
Códec Opus de baja tasa de bits (< 24 kbps), Push-to-Talk o detección de voz calibrada y permiso explícito del sistema operativo en iOS/Android/PC respetando privacidad.

#### 32.6 Ejemplo Práctico
Un jugador en tablet sin micrófono utiliza la rueda rápida ("Alto / Comerciamos") con señal de linterna y escucha por chat de proximidad al conductor del 4x4 indicándole que suba antes de que lleguen los lobos.

---

## Parte VII: Audio, UI/UX y Accesibilidad

### 33. Audio desde el punto de vista del diseño (`GDB-33`) <a id="33-gdb-33"></a>

**Disciplina Responsable:** Audio & Systems Design  
**Biblias Dependientes:** Art Bible (Audio) · Technical Bible · QA Bible  
**Referencias Cruzadas:** GDB-20 · GDB-24 · GDB-32 · GDB-35

#### 33.1 Intención de Diseño
Utilizar el sonido como canal primario de información táctica y emocional —no solo ambiente decorativo—, permitiendo al jugador anticipar peligros, navegar con poca visibilidad y sentir el impacto físico de cada acción.

#### 33.2 Reglas Formales del Sistema
- Jerarquía estricta de mezcla (Priority Ducking): 1) Señales letales/combate y pasos hostiles cercanos, 2) Chat de proximidad/radio y voces clave, 3) Interacciones UI y crafteo, 4) Clima y ambiente, 5) Música de refugio o tensión.
- Identidad acústica de armas y amenazas: El jugador debe distinguir por el oído un disparo de pistola 9mm de una escopeta 12G o un fusil del Cartel, así como el gruñido rápido de un Corredor frente al paso pesado de un Coloso.
- Propagación física real: Los disparos emiten `noiseRadius` táctico consumido por la IA; bajo lluvia o tormenta eléctrica, la atenuación permite acercamientos sigilosos reales.
- Música diegética de refugio (`shelter_music`): En campo abierto domina el paisaje sonoro natural del Estrecho; la música melódica aparece mediante radios, guitarras y casetes coleccionables en refugios seguros.

#### 33.3 Interacciones entre Sistemas
- AudioManager gestiona 5 buses independientes (`master`, `music`, `sfx`, `voice`, `ambient`) + modo `spatialAudio` HRTF desde SettingsManager.
- CombatManager y VehicleManager envían eventos de disparo, recarga, impacto y motor.

#### 33.4 Objetivo de Experiencia del Jugador
Poder jugar con auriculares en la niebla nocturna orientándose por el oleaje de la costa oeste, los truenos lejanos y los crujidos de pasos antes de ver una sola silueta.

#### 33.5 Limitaciones Técnicas y Multiplataforma
En teléfonos móviles sin auriculares (altavoces pequeños), el perfil de mezcla comprime dinámicamente las frecuencias subgraves y añade indicadores direccionales visuales opcionales.

#### 33.6 Ejemplo Práctico
En medio de `FOG`, el jugador escucha primero el zumbido de una torreta aliada abriendo fuego al norte y el chasquido metálico de una recarga de escopeta, permitiéndole flanquear sin ver aún al enemigo.

---

### 34. UI/UX desde el punto de vista del diseño (`GDB-34`) <a id="34-gdb-34"></a>

**Disciplina Responsable:** UI/UX Design  
**Biblias Dependientes:** Art Bible (UI) · Technical Bible · QA Bible  
**Referencias Cruzadas:** GDB-04 · GDB-13 · GDB-35

#### 34.1 Intención de Diseño
Mantener el mundo abierto como protagonista visual absoluto, presentando datos tácticos críticos sin saturar la pantalla ni provocar fatiga cognitiva entre PC, Tablet y Teléfono móvil.

#### 34.2 Reglas Formales del Sistema
- HUD Perimetral Minimalista: Esquina inferior izquierda para vitales (Salud, Energía, Hambre, Sed, Infección); inferior derecha para arma/cargador o vehículo/combustible; franja superior discreta para hora solar, clima, evento mundial y objetivo activo.
- Arquitectura Modular de Paneles: 9 módulos independientes (`inventory`, `quests`, `map`, `player_status`, `notifications`, `dialogue`, `trade`, `building`, `liveops`) accesibles por atajos en PC o barra táctil inferior.
- Regla de cero ruido decorativo: Prohibidos los indicadores falsos de telemetría, etiquetas mecánicas tipo código o cápsulas repetitivas que compitan con las alertas reales.
- Responsividad nativa PC / Tablet / Móvil: Botones táctiles >= 44×44 px en pantallas pequeñas, acciones de 1 toque en inventario y tipografía escalable (`hudScale`) con numerales tabulares (`tabular-nums`).

#### 34.3 Interacciones entre Sistemas
- UIManager centraliza apertura/cierre exclusivo de paneles, notificaciones acumuladas y contexto de entrada (`GAMEPLAY` <-> `UI_PANEL`) en InputManager.
- SettingsManager propaga escala de HUD, idioma (`ES`/`EN`) y filtros visuales instantáneamente.

#### 34.4 Objetivo de Experiencia del Jugador
Entender de un vistazo cuántas balas quedan en el cargador y si puedes correr hasta el coche, sin apartar los ojos de la acción.

#### 34.5 Limitaciones Técnicas y Multiplataforma
En móviles con muesca (notch/Dynamic Island) y relación 20:9, todos los elementos interactivos respetan áreas seguras (`SafeArea`) y mantienen el centro del lienzo libre de controles superpuestos.

#### 34.6 Ejemplo Práctico
Al acercarse a Elena en Pueblo Pesquero aparece un único botón contextual (`E` en PC / botón táctil grande en móvil) para abrir Diálogo -> Comercio en dos clics fluidos.

---

### 35. Accesibilidad (`GDB-35`) <a id="35-gdb-35"></a>

**Disciplina Responsable:** UX & Accessibility Lead  
**Biblias Dependientes:** UI/UX Specs · QA Bible · Studio Manual  
**Referencias Cruzadas:** GDB-04 · GDB-21 · GDB-33 · GDB-34

#### 35.1 Intención de Diseño
Garantizar que cualquier persona, independientemente de sus capacidades visuales, auditivas o motoras, pueda disfrutar la experiencia completa de PROJECT ESTRECHO en igualdad de condiciones.

#### 35.2 Reglas Formales del Sistema
- Cinco pilares integrados desde v0.1 en SettingsManager: Escala de HUD (`small`, `normal`, `large`), Modo Alto Contraste, Reducción de Animaciones/Movimiento (`reducedMotion`), Subtítulos/Transcripciones completas y Filtros para Daltonismo (`protanopia`, `deuteranopia`, `tritanopia`).
- Prohibido comunicar estados únicamente por color: Toda barra crítica, estado de misión, precio o peligro combina color + etiqueta textual clara o icono funcional.
- Reasignación total de entradas (`REBINDING`): Toda acción en teclado/ratón/mando es reasignable e incluye opción de mantener vs alternar (toggle) para sprint y apuntado.
- Radar visual de audio opcional: Subtítulos direccionales discretos para disparos cercanos, pasos de Corredores o motores en beneficio de jugadores sordos o en modo silencioso móvil.

#### 35.3 Interacciones entre Sistemas
- SettingsManager persiste el perfil completo de accesibilidad y emite `settings:updated` aplicándose a nivel raíz en CSS/Canvas/Audio sin reiniciar partida.

#### 35.4 Objetivo de Experiencia del Jugador
Configurar el juego en treinta segundos para jugar con comodidad visual y ergonómica sin sentir que se usa una versión recortada.

#### 35.5 Limitaciones Técnicas y Multiplataforma
Todo texto de interfaz cumple contraste mínimo WCAG AA (4.5:1 cuerpo, 3:1 títulos grandes), incluso superpuesto al mundo abierto mediante velos/scrims calibrados.

#### 35.6 Ejemplo Práctico
Un jugador con deuteranopía activa el filtro correspondiente y escala de HUD `large` desde el menú; instantáneamente los marcadores de facción, barras vitales y alertas se vuelven inequívocos.

---

## Parte VIII: Progresión, Live Ops, Equilibrio, KPIs y Glosario

### 36. Progresión (`GDB-36`) <a id="36-gdb-36"></a>

**Disciplina Responsable:** Progression & Systems Design  
**Biblias Dependientes:** Balance Sheets · Live Ops Plan v1.2.5 · Business Bible  
**Referencias Cruzadas:** GDB-12 · GDB-37 · GDB-39 · GDB-40

#### 36.1 Intención de Diseño
Ofrecer tres vectores paralelos de progreso significativo —supervivencia/RPG, infraestructura/facciones y temporada/colección— sin provocar obsolescencia punitiva entre parches.

#### 36.2 Reglas Formales del Sistema
- Vector 1 — Progresión de Superviviente: Nivel RPG, mejora paulatina de resistencia, dominio de recetas de crafteo y acceso a armamento de facción.
- Vector 2 — Progresión Territorial y Política: Reputación con Hermandad/Guardia/Cartel, red de balizas/refugios construidos y vehículos mantenidos.
- Vector 3 — Progresión Estacional (Pase del Estrecho): 100 niveles por temporada con recompensas cosméticas y Faros gratuitos sin caducidad punitiva del progreso básico del jugador.
- Progresión horizontal en el endgame: Las nuevas expansiones y temporadas introducen entornos, recetas térmicas, navegación y retos cooperativos en lugar de inflar infinitamente el daño de las armas.

#### 36.3 Interacciones entre Sistemas
- PlayerManager, FactionEconomyManager, BuildingManager, QuestManager y LiveOpsManager mantienen historiales persistentes en `SaveManager`.

#### 36.4 Objetivo de Experiencia del Jugador
Volver tras dos meses de descanso y comprobar que tu equipo y tus refugios siguen siendo competitivos y útiles frente a los nuevos desafíos.

#### 36.5 Limitaciones Técnicas y Multiplataforma
Las curvas de XP (`level * 120` en campaña base; `250 XP` lineales por nivel en Pase del Estrecho) evitan picos artificiosos en los últimos niveles diseñados para vender saltos de nivel.

#### 36.6 Ejemplo Práctico
Al alcanzar el nivel 10 y completar el Capítulo 4, el jugador no queda "sin nada que hacer": optimiza puestos avanzados en el Puente, sube reputación con la Guardia y completa misiones semanales del Pase hacia el nivel 100.

---

### 37. Rejugabilidad (`GDB-37`) <a id="37-gdb-37"></a>

**Disciplina Responsable:** Lead Game Designer  
**Biblias Dependientes:** Narrative Bible · Technical Bible · Production Bible  
**Referencias Cruzadas:** GDB-07 · GDB-25 · GDB-28 · GDB-29

#### 37.1 Intención de Diseño
Asegurar que la segunda, quinta o vigésima expedición por el Estrecho ofrezca rutas, decisiones y desenlaces distintos.

#### 37.2 Reglas Formales del Sistema
- Variabilidad por semilla del mundo (`worldSeed`): Cambia distribución de cajas, rutas de saqueadores y micro-recursos en cada nueva partida o instancia privada.
- Alineamiento de facción flexible: Jugar aliado con la Hermandad y la Guardia produce una campaña radicalmente distinta a pactar contrabando en las sombras con el Cartel.
- Estilos de juego viables alternativos: Recorrer el juego como médico nómada en zodiac, constructor fortificador de aldeas o tirador táctico en 4x4.
- Eventos Dinámicos + Eventos Mundiales + Temporadas: Garantizan que el mismo cruce de carreteras se sienta distinto en Julio (Festival del Puerto) que en Noviembre (Temporal de Otoño).

#### 37.3 Interacciones entre Sistemas
- WorldManager inicializa instancias deterministas por semilla; FactionEconomyManager y LiveOpsManager alteran variables macro del mundo.

#### 37.4 Objetivo de Experiencia del Jugador
Terminar una campaña o temporada y sentir ganas genuinas de empezar una nueva ruta con otra facción o en cooperativo con amigos.

#### 37.5 Limitaciones Técnicas y Multiplataforma
El soporte multi-ranura de `SaveManager` permite mantener simultáneamente una partida en solitario exploratoria y otra cooperativa con amigos.

#### 37.6 Ejemplo Práctico
Un jugador que completó la historia aliado a la Guardia inicia una segunda partida en ranura nueva con semilla aleatoria priorizando sigilo nocturno, lancha costera y rutas de comercio en la niebla.

---

### 38. Live Operations (`GDB-38`) <a id="38-gdb-38"></a>

**Disciplina Responsable:** Live Operations Director  
**Biblias Dependientes:** Business Bible · Live Ops Plan v1.2.5 · Production Bible  
**Referencias Cruzadas:** GDB-14 · GDB-29 · GDB-39 · GDB-40

#### 38.1 Intención de Diseño
Convertir PROJECT ESTRECHO en un mundo vivo operado durante 5+ años mediante un calendario continuo de 12 meses, fidelización ética y contenido cosmético no intrusivo (Plan Maestro v1.2.5).

#### 38.2 Reglas Formales del Sistema
- Calendario anual ininterrumpido (Enero–Diciembre): Todos los meses combinan un Evento Mundial o campaña comunitaria con actividades secundarias para que el mundo nunca se sienta vacío.
- Tienda Oficial transparente en 10 categorías exactas: Cosméticos, Ropa, Mochilas, Apariencias de armas, Apariencias de barcos, Decoración de viviendas, Decoración de vehículos, Gestos y animaciones, Mascotas de refugio y Música para refugios.
- Packs Premium con Paridad Total: Pack Médico y Pack de Recursos (100% obtenibles jugando), Vehículos Especiales (misma velocidad/resistencia) y Armas Conmemorativas (misma potencia, distinta historia, FX e inspección).
- Sistema de Fidelización de 4 pilares: Juego diario (racha con Faros cada 7º día), completar eventos mundiales, ayudar a otros jugadores y participación en pruebas PTR.

#### 38.3 Interacciones entre Sistemas
- LiveOpsManager coordina eventos mundiales, balance de Faros/Créditos, racha diaria y tablas inmutables de DataManager (`annual_calendar`, `store_items`, `premium_packs`).

#### 38.4 Objetivo de Experiencia del Jugador
Un servicio respetuoso que recompensa el tiempo invertido y la camaradería, sin pop-ups agresivos al entrar ni ansiedad por gastar dinero.

#### 38.5 Limitaciones Técnicas y Multiplataforma
Todas las configuraciones estacionales residen en tablas versionadas desacopladas (`DataManager`) para activar o ajustar rotaciones sin necesidad de aprobar nuevos binarios largos en tiendas móviles.

#### 38.6 Ejemplo Práctico
En mayo el calendario activa Operación Gibraltar: el servidor publica objetivos comunitarios de escolta, los jugadores ganan puntos de fidelización ayudando en convoyes y desbloquean pintura conmemorativa gratuita.

---

### 39. Temporadas (`GDB-39`) <a id="39-gdb-39"></a>

**Disciplina Responsable:** Live Operations & Economy Design  
**Biblias Dependientes:** Business Bible · Live Ops Plan v1.2.5 · QA Bible  
**Referencias Cruzadas:** GDB-29 · GDB-36 · GDB-38 · GDB-41

#### 39.1 Intención de Diseño
Estructurar el año en cuatro grandes Temporadas trimestrales de 100 niveles cada una mediante el Pase del Estrecho, manteniendo ritmo constante de metas sin prácticas predatorias.

#### 39.2 Reglas Formales del Sistema
- Pase del Estrecho de 100 Niveles: Progresión lineal clara (250 XP por nivel) alimentada por jugar normalmente (combate, exploración, misiones) y por Misiones Exclusivas Semanales del Pase.
- Doble Rama Justa: La rama gratuita entrega Créditos CR, planos de refugio, gestos, vehículos estándar y hasta 400 Faros (FL) gratuitos; la rama premium entrega cosméticos, música, mascotas de refugio y arma conmemorativa nivel 100 con stats idénticas.
- Progresión multiplataforma unificada: Un nivel subido jugando 15 minutos en teléfono avanza exactamente igual en tu cuenta de PC.
- Cero FOMO tóxico en mecánicas: Ninguna arma funcional ni plano de supervivencia útil queda jamás atrapado en un pase caducado.

#### 39.3 Interacciones entre Sistemas
- LiveOpsManager escucha eventos de `CombatManager`, `QuestManager` y `WorldManager` para otorgar XP del Pase sin código acoplado en esos gestores.

#### 39.4 Objetivo de Experiencia del Jugador
Cada partida deja un avance visible hacia la siguiente recompensa del Pase del Estrecho, incluso si solo pudiste jugar veinte minutos.

#### 39.5 Limitaciones Técnicas y Multiplataforma
Sincronización idempotente de recompensas desbloqueadas para impedir duplicaciones si se reclama una recompensa al mismo tiempo desde móvil y PC.

#### 39.6 Ejemplo Práctico
Al explorar el Búnker Norte y completar la misión semanal "Resistencia al Levante", el jugador sube del nivel 49 al 50 del Pase y desbloquea tanto el Farol de Latón (gratis) como la pintura "Patrulla del Cabo" (premium, misma velocidad).

---

### 40. Diseño de expansiones (`GDB-40`) <a id="40-gdb-40"></a>

**Disciplina Responsable:** Creative Director & World Design  
**Biblias Dependientes:** Production Bible · Narrative Bible · Art Bible · Business Bible  
**Referencias Cruzadas:** GDB-03 · GDB-07 · GDB-19 · GDB-38

#### 40.1 Intención de Diseño
Ampliar el mundo y la profundidad mecánica año tras año mediante cuatro grandes expansiones geográficas sin dividir a la comunidad ni romper el equilibrio previo.

#### 40.2 Reglas Formales del Sistema
- Expansión I — Gibraltar (Año 1 Q4): El Peñón fortificado, túneles navales subterráneos, generadores eléctricos y origen de la cuarentena.
- Expansión II — Aeropuerto (Año 2 Q3): Pista internacional en la niebla, hangares de carga, torre de control, defensa de radar y vehículos utilitarios.
- Expansión III — Islas del Estrecho (Año 3 Q3): Archipiélago costero, navegación marítima con oleaje avanzado, refugios flotantes y buceo somero.
- Expansión IV — La Sierra (Año 4 Q3): Cordillera boscosa norte, embalses hidroeléctricos, supervivencia térmica ante frío extremo y fauna alpina.
- Regla anti-fragmentación: Los objetos cosméticos, mejoras técnicas del motor y cambios climáticos base se comparten globalmente; las expansiones añaden regiones físicas, campañas y mecánicas propias de su bioma.

#### 40.3 Interacciones entre Sistemas
- Cada expansión se registra como módulo adicional en `WorldManager`, `DataManager` y `QuestManager`, heredando el mismo `SaveManager` y economía CR.

#### 40.4 Objetivo de Experiencia del Jugador
Sentir el mismo asombro de descubrimiento al cruzar por primera vez hacia Gibraltar o zarpar rumbo a las Islas que en el primer día de lanzamiento.

#### 40.5 Limitaciones Técnicas y Multiplataforma
Las expansiones se empaquetan como módulos descargables opcionales en dispositivos móviles para que quien no la posea o tenga poco almacenamiento no sufra descargas innecesarias de texturas pesadas.

#### 40.6 Ejemplo Práctico
Un jugador con la Edición Estándar puede jugar cooperativamente en el Pueblo Pesquero junto a un amigo con la Edición Coleccionista que luce el fusil conmemorativo de Gibraltar sin barreras de compatibilidad.

---

### 41. Equilibrio del juego (`GDB-41`) <a id="41-gdb-41"></a>

**Disciplina Responsable:** Principal Systems & Balance Designer  
**Biblias Dependientes:** Balance Sheets · QA Bible · Technical Bible  
**Referencias Cruzadas:** GDB-02 · GDB-12 · GDB-14 · GDB-31 · GDB-43

#### 41.1 Intención de Diseño
Mantener una matriz matemática rigurosa donde todas las armas, fuentes de ingresos, peligros ambientales y dispositivos multiplataforma coexistan sin estrategias dominantes rotas ni Pay-to-Win.

#### 41.2 Reglas Formales del Sistema
- Matriz Balística de Roles (sin armas obsoletas): Cuchillo (0 ruido, emergencia/sigilo), Pistola 9mm (28 daño, movilidad y respaldo fiable), Escopeta 12G (5 perdigones × 18 daño, letal a corta distancia y alto ruido), Fusil de Asalto (38 daño, versatilidad media), Rifle de Precisión (92 daño, alto alcance, cadencia lenta).
- Auditoría Anti-Pay-to-Win (Las 5 Prohibiciones de v1.2.5): Prohibido comprar ventaja competitiva, poder exclusivo, armas superiores, vehículos con mejores estadísticas o bloquear contenido esencial tras pagos.
- Equilibrio Cross-Platform PC vs Móvil: La diferencia de precisión entre ratón y pantalla táctil se compensa con TTK legible, coberturas generosas, importancia de posicionamiento/sonido y una asistencia táctil sutil que nunca iguala un aimbot.
- Paridad Económica: Un jugador gratuito debe poder sostener munición, reparaciones y comercio completo en CR con margen positivo jugando misiones o saqueo inteligente.

#### 41.3 Interacciones entre Sistemas
- DataManager centraliza todas las constantes numéricas en tablas auditables (`weapons`, `items`, `vehicles`, `recipes`, `monetization_rules`).

#### 41.4 Objetivo de Experiencia del Jugador
No existe "el único arma buena del juego": llevar escopeta en las Ruinas o rifle en el Desguace son decisiones tácticas genuinas.

#### 41.5 Limitaciones Técnicas y Multiplataforma
Telemetría agregada anónima (tasas de victoria por arma, duración de combates, inflación de CR) revisada semanalmente antes de ajustar parámetros en DataManager.

#### 41.6 Ejemplo Práctico
Si la telemetría muestra que el Fusil de Asalto supera el 70% de uso frente a la Escopeta en interiores, el equipo ajusta ligeramente su dispersión en movimiento o el coste de munición 5.56 en mercaderes sin nerfear su identidad.

---

### 42. Riesgos de diseño y estrategias de mitigación (`GDB-42`) <a id="42-gdb-42"></a>

**Disciplina Responsable:** Creative Director & Principal Designer  
**Biblias Dependientes:** QA Bible · Technical Bible · Production Bible · Studio Manual  
**Referencias Cruzadas:** GDB-03 · GDB-14 · GDB-31 · GDB-41

#### 42.1 Intención de Diseño
Identificar proactivamente los puntos críticos donde un proyecto de mundo abierto persistente multiplataforma suele fracasar y establecer contramedidas estructurales antes de que ocurran.

#### 42.2 Reglas Formales del Sistema
- Riesgo 1 — Desigualdad PC vs Móvil en PvP: Mitigado mediante zonas santuario seguras, foco cooperativo mayoritario, TTK legible y emparejamiento opcional por tipo de control.
- Riesgo 2 — Inflación económica o duplicación de objetos: Mitigado con sumideros del 5% en Mercado Global, transacciones atómicas en servidor y ausencia de conversión de dinero real en CR.
- Riesgo 3 — Griefing y toxicidad en mundo persistente: Mitigado con áreas seguras en asentamientos, penalización de reputación ante fuego amigo, botón instantáneo de silencio en chat de proximidad y botín instanciado.
- Riesgo 4 — Fatiga de contenido entre expansiones: Mitigado con el calendario de 12 meses, rotación de los 8 Eventos Mundiales, eventos dinámicos en carretera y misiones semanales del Pase.
- Riesgo 5 — Corrupción de partidas guardadas al escalar años: Mitigado mediante contratos `ISaveable` versionados con migración segura y validación anti-NaN.

#### 42.3 Interacciones entre Sistemas
- SaveManager, PlayerManager y LiveOpsManager implementan saneamiento defensivo automático al cargar ranuras de versiones anteriores.

#### 42.4 Objetivo de Experiencia del Jugador
Un servicio fiable donde ni tramposos, ni desequilibrios de plataforma ni parches defectuosos arruinan el progreso acumulado del jugador.

#### 42.5 Limitaciones Técnicas y Multiplataforma
Todas las validaciones críticas de combate, comercio y guardado se diseñan asumiendo cliente no confiable ("Never trust the client") para el modo multijugador.

#### 42.6 Ejemplo Práctico
Al migrar una partida antigua de v0.1 hacia v1.2.5 donde faltaban campos nuevos de vehículos o LiveOps, `PlayerManager` y `LiveOpsManager` restauran valores iniciales seguros sin lanzar errores de renderizado.

---

### 43. KPIs de diseño para evaluar la experiencia del jugador (`GDB-43`) <a id="43-gdb-43"></a>

**Disciplina Responsable:** Design Analytics & Production  
**Biblias Dependientes:** Production Bible · Business Bible · QA Bible · Technical Bible  
**Referencias Cruzadas:** GDB-03 · GDB-35 · GDB-41 · GDB-42

#### 43.1 Intención de Diseño
Medir objetivamente si el diseño está cumpliendo sus promesas de diversión, justicia y estabilidad multiplataforma —no solo métricas de facturación— para guiar las decisiones de ajuste.

#### 43.2 Reglas Formales del Sistema
- Salud de Experiencia Inicial (FTUE): >= 82% de nuevos jugadores completan el primer rescate/abastecimiento en Pueblo Pesquero durante los primeros 20 minutos.
- Equilibrio de Supervivencia y Combate: Mortalidad por hambre/sed < 8% tras la primera hora (indica claridad, no castigo injusto); distribución de uso de armas < 40% en cualquier categoría única.
- Salud Social y Cooperativa: Tasa de interacción cooperativa (trueque, reanimación o escuadrón) >= 45% en sesiones multijugador de más de 30 minutos; tasa de reportes de toxicidad < 0.5%.
- Equidad Económica y Anti-P2W: Diferencia de tasa de supervivencia y ratio K/D entre jugadores gratuitos y compradores de tienda/pase = 0% estadísticamente significativo.
- Estabilidad Técnica Multiplataforma: >= 58 FPS medios en perfil PC recomendado y >= 30 FPS estables en gama móvil objetivo con latencia de evento < 120 ms.

#### 43.3 Interacciones entre Sistemas
- EventBus provee puntos de instrumentación limpia (`combat:entity_killed`, `quest:updated`, `save:completed`, `liveops:state_updated`) hacia futuros recolectores analíticos anónimos en la Technical Bible.

#### 43.4 Objetivo de Experiencia del Jugador
Cada parche mejora el juego escuchando tanto el feedback cualitativo de la comunidad (PTR) como datos reales de experiencia sin perder la visión creativa.

#### 43.5 Limitaciones Técnicas y Multiplataforma
La telemetría debe ser estrictamente agregada y respetuosa con GDPR/privacidad móvil, sin mostrar contadores falsos ni distraer al jugador en interfaz.

#### 43.6 Ejemplo Práctico
Si los datos de KPI detectan que el 35% de jugadores móviles abandona antes de entender cómo repostar combustible en el 4x4, UX rediseña el botón contextual de repostaje en lugar de subir la capacidad del tanque.

---

### 44. Apéndices y glosario (`GDB-44`) <a id="44-gdb-44"></a>

**Disciplina Responsable:** Creative Direction & All Leads  
**Biblias Dependientes:** Technical Bible · Art Bible · Narrative Bible · Business Bible · QA Bible · Production Bible · Studio Manual  
**Referencias Cruzadas:** Todos los capítulos GDB-01 a GDB-43 · Plan Maestro v1.2.5

#### 44.1 Intención de Diseño
Consolidar la matriz oficial de gobierno documental hacia las siete Biblias dependientes del estudio y unificar la terminología exacta utilizada por todos los equipos.

#### 44.2 Reglas Formales del Sistema
- Jerarquía documental absoluta: Ante cualquier ambigüedad entre documentos, prevalece la Game Design Bible 1.0 (`PE-GDB-1.0`).
- Mantenimiento continuo: Ningún sistema nuevo entra en producción sin actualizar su capítulo correspondiente, su entrada de tabla en `DataManager` y su trazabilidad de pruebas en la `QA Bible`.
- Sincronización bilingüe: Todo término maestro definido en el glosario posee equivalente oficial verificado en Español e Inglés.

#### 44.3 Interacciones entre Sistemas
- La tabla `game_design_bible` registrada en `DataManager` y el lector integrado en la aplicación mantienen esta referencia siempre accesible para el equipo y evaluadores.

#### 44.4 Objetivo de Experiencia del Jugador
Cohesión total del producto final: que la narrativa, el arte, el sonido, las mecánicas y la monetización parezcan nacidos de una sola mente creativa.

#### 44.5 Limitaciones Técnicas y Multiplataforma
Control de versiones estricto siguiendo esquema semántico (`Major.Minor.Patch`) ligado a hitos del proyecto (`v0.1` -> `v1.1` -> `v1.2.5` -> `GDB 1.0`).

#### 44.6 Ejemplo Práctico
Cuando Art Bible diseña el Uniforme de la Guardia o Technical Bible implementa la replicación de torretas, ambos consultan `GDB-17`, `GDB-25` y `GDB-41` para respetar colores, radios de alcance y paridad de blindaje.

---

## Matriz de Gobernanza hacia Biblias Dependientes

| Documento Dependiente | Alcance | Contratos Heredados de GDB 1.0 | Capítulos Primarios |
| :--- | :--- | :--- | :--- |
| **Technical Bible** | Implementación en Unity 6 LTS, arquitectura modular `ISystem`/`EventBus`/`ISaveable`/`IReplicable`, netcode HOST/CLIENT y optimización de memoria PC/Móvil. | Todos los sistemas deben respetar las reglas de latencia, persistencia segura sin NaN y separación estricta entre estado jugable y cosméticos. | GDB-01, GDB-02, GDB-03, GDB-07, GDB-10, GDB-17, GDB-18, GDB-24, GDB-30, GDB-31, GDB-42 |
| **Art Bible** | Dirección de arte realista costera del Estrecho, siluetas de facciones/infectados, iluminación día/noche, clima visual y cosméticos de 10 categorías. | Respetar legibilidad de siluetas en niebla, contraste mínimo WCAG AA en UI/entorno y cero distorsión de hitboxes en skins de armas o vehículos. | GDB-01, GDB-07, GDB-08, GDB-19, GDB-20, GDB-21, GDB-29, GDB-34, GDB-38 |
| **Narrative Bible** | Canon del colapso biológico en el Estrecho, arcos de las 3 facciones, biografías de Elena/Kael/Varga, misiones, lore encriptado e historias de armas conmemorativas. | Coherencia tonal realista, brevedad en diálogos en pantalla móvil y convergencia entre capítulos principales y expansiones. | GDB-01, GDB-08, GDB-23, GDB-25, GDB-26, GDB-27, GDB-40 |
| **Business Bible** | Ediciones Estándar/Deluxe/Coleccionista, economía CR/FL, Tienda Oficial de 10 categorías, Pase del Estrecho, packs justos y proyecciones a 5 años. | Cumplimiento estricto de las 5 Prohibiciones Anti-Pay-to-Win y ausencia total de cajas aleatorias de pago. | GDB-02, GDB-03, GDB-14, GDB-15, GDB-38, GDB-39, GDB-40, GDB-41 |
| **QA Bible** | Matrices de pruebas de combate, migración de guardados antiguos, validación anti-explotación P2P, pruebas táctiles/PC y auditoría de paridad estadística. | Cada parche valida cero regresiones de FPS en móvil, integridad de `ISaveable` y paridad exacta entre objetos estándar y conmemorativos. | GDB-11, GDB-13, GDB-15, GDB-24, GDB-31, GDB-35, GDB-41, GDB-42, GDB-43 |
| **Production Bible** | Hitos trimestrales, calendario anual de 12 meses de Live Ops, pipeline de expansiones Gibraltar/Aeropuerto/Islas/Sierra y asignación por disciplinas. | Priorizar estabilidad arquitectónica antes que volumen superficial y cumplir ventanas de pruebas PTR previas a cada gran actualización. | GDB-03, GDB-06, GDB-38, GDB-39, GDB-40, GDB-43 |
| **Studio Manual** | Procesos de revisión creativa, gobernanza de cambios sobre la Game Design Bible, políticas de moderación en chat de proximidad y estándares de accesibilidad. | Ninguna modificación de diseño entra al repositorio sin trazabilidad cruzada hacia este documento maestro. | GDB-02, GDB-32, GDB-35, GDB-42, GDB-44 |

## Glosario Maestro del Estudio

- **EventBus** (Arquitectura): Bus central de eventos tipados (síncronos y en cola diferida) que permite a los gestores comunicarse sin acoplamiento directo ni dependencias circulares. _(Capítulos: 2, 3, 26)_
- **ISystem / ISaveable / IReplicable** (Arquitectura): Contratos fundamentales del motor para inicialización por fases (0–3), persistencia multi-ranura versionada y replicación de red autoritativa. _(Capítulos: 2, 3, 30, 42)_
- **Créditos del Estrecho (CR)** (Economía): Moneda gratuita obtenida exclusivamente jugando (misiones, botín, comercio). Única moneda admitida para armas, munición, medicinas y mercado funcional. _(Capítulos: 14, 15, 38, 41)_
- **Faros (FL)** (Economía): Moneda premium opcional destinada únicamente a cosméticos de las 10 categorías de tienda, Pase del Estrecho estético y packs de ahorro sin ventaja. Obtenible también gratis en el Pase y Fidelización. _(Capítulos: 14, 38, 39)_
- **Pase del Estrecho** (Live Ops): Pase de temporada de 100 niveles con rama gratuita y rama premium estrictamente cosmética, acompañado de misiones semanales temáticas. _(Capítulos: 36, 38, 39)_
- **Paridad Estadística (Anti-P2W)** (Equilibrio): Garantía técnica por la cual cualquier arma conmemorativa, vehículo especial, ropa o mochila de pago conserva exactamente el mismo daño, velocidad, resistencia y carga que su equivalente gratuito. _(Capítulos: 2, 13, 18, 19, 38, 41)_
- **Temporal de Levante** (Mundo y Clima): Evento mundial periódico de clima tormentoso intenso que altera visibilidad, oleaje marítimo y aparición de chatarra arrastrada a la costa. _(Capítulos: 19, 20, 29, 38)_
- **POI (Punto de Interés)** (Mundo Abierto): Sector geográfico con identidad táctica, narrativa y económica propia (ej. Cabo Negro, Pueblo Pesquero, Puente del Estrecho, Búnker Norte). _(Capítulos: 7, 8, 9)_
- **AI Director** (IA y Simulación): Módulo supervisor de `AIManager` que regula presión de hordas, patrullas y eventos dinámicos según ciclo solar, clima y ruido acústico. _(Capítulos: 21, 24, 28)_
- **TTK (Time-to-Kill)** (Combate y PvP): Tiempo medio necesario para abatir a un oponente; calibrado en PROJECT ESTRECHO para premiar cobertura y táctica en lugar de eliminaciones instantáneas sin margen de reacción. _(Capítulos: 31, 41, 43)_
- **PTR (Servidor de Pruebas Públicas)** (Fidelización y QA): Entorno experimental previo a grandes parches donde la comunidad valida equilibrio y expansiones a cambio de recompensas de Fidelización. _(Capítulos: 38, 42, 43)_
- **FTUE (First Time User Experience)** (UX y KPIs): Los primeros 15–20 minutos de partida desde la aparición en Cabo Negro hasta completar las bases de supervivencia, comercio y combate en Pueblo Pesquero. _(Capítulos: 6, 34, 43)_
