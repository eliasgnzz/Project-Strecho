# PROJECT ESTRECHO — WORLD MASTER PLAN REVIEW 1.0

**Código:** `PE-WMPR-1.0` · **Versión:** `1.0` · **Fecha:** 2026-12-07
**Clasificación:** Dictamen Oficial del Comité de Revisión del Mundo (No Biblia)
**Dictamen Final:** **APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES**
**Comité:** World Director · Lead Level Designer · Lead Environment Artist · Technical World Architect · Open World Director · Principal Gameplay Designer · Production Director
**Plano Oficial Auditado:** `/assets/aistudio/7CDB7520-E603-4B1B-AE08-C93BF5C55BA9_a9965409.png`

> Revisión exhaustiva en 50 apartados y 19 análisis especializados sobre el plano oficial del Estrecho de Gibraltar, verificando compatibilidad absoluta con el corpus fundacional (MI 1.0, Rangos 1–8, Live Ops v1.2.5, MDP 1.0, AI 1.0 y Sprint 0 Kernel 400×400 m).

**Compromiso de Canon:** Esta revisión respeta íntegramente la geografía, identidad territorial, toponimia macro y estructura del plano aprobado. No modifica ni contradice ninguna Biblia oficial; cualquier refinamiento se ejecuta en capa táctica UI, anclajes de sub-nivel o presupuesto de cuadrantes.

## Resumen Cuantitativo de los 50 Apartados
- Excelente: **20**
- Muy bueno: **23**
- Bueno: **4**
- Mejorable: **3**
- Crítico: **0**

## Revisión Detallada (WMPR-01 a WMPR-50)

### Parte I — Geografía, Escala, Regiones, Biomas e Infraestructura Viaria (WMPR-01 a WMPR-17)

#### 1. Coherencia geográfica (`WMPR-01`)
- **Estado:** Excelente · **Prioridad:** Baja · **Modifica mapa:** No
- **Justificación técnica:** El plano reproduce con fidelidad estilizada la fisiografía real del Estrecho: macizo septentrional (Sierra de los Alcornocales), arco de la bahía (Puerto Bahía / Puerto Industrial), promontorio rocoso del Peñón (Gibraltar), frente occidental ventoso (Tarifa Norte / Valle Verde / Campos del Sur), canal marítimo central salpicado de tres islas y península suroriental dominada por Nueva Ceuta y Monte Hacho.
- **Impacto sobre el desarrollo:** Acelera la dirección de arte y geografía de terreno al poder aprovechar datos topográficos reales transformados a escala jugable sin invenciones inverosímiles.
- **Riesgo:** Riesgo mínimo de anacronismo si en sub-niveles se mezclaran arquitecturas desérticas genéricas fuera de `PE-AB-1.0`.
- **Recomendación:** Mantener el trazado macro intacto y anclar la tabla de coordenadas de `WorldManager` (`GDB-07`) directamente a esta distribución norte-sur/este-oeste.
- **Alcance sobre el plano:** No requiere modificar el plano; únicamente alinear en documentación técnica las referencias cardinales tempranas (`GDB-07`) con esta orientación real.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07) · PE-AB-1.0 (AB-03, AB-13..21) · PE-NB-1.0 (NB-11, NB-12)

#### 2. Escala del mundo (`WMPR-02`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** La densidad de nodos sobre el plano (2 urbes mayores, 1 enclave especial, 1 aeropuerto, 3 islas, valle agrícola, sierra y promontorio oriental) encaja con una escala comprimida AAA de alta densidad equivalente a cuadrícula modular 400×400m (`3200×3200 m` por teatro operativo o malla expandida `4800×3600 m` para el conjunto completo tras expansiones).
- **Impacto sobre el desarrollo:** Evita los recorridos vacíos de decenas de kilómetros imposibles de sostener en dispositivos móviles de 6 GB RAM (`S0-25`, `TB-30`).
- **Riesgo:** Riesgo medio de sensación de "maqueta encogida" entre Puerto Bahía y el Aeropuerto si los taludes y vegetación no bloquean adecuadamente las vistas directas.
- **Recomendación:** Aplicar la regla de líneas de visión rotas (`AB-03`) usando taludes de la `A-7`, arboledas de `Campos del Sur` y calima salina para estirar psicológicamente las distancias.
- **Alcance sobre el plano:** La proporción en el plano es correcta; el ajuste se resuelve en altura de relieve y niebla atmosférica del motor 3D.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07) · PE-TB-1.0 (TB-12, TB-30) · PE-S0-1.0 (S0-25)

#### 3. Distribución de regiones (`WMPR-03`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Las cuatro macrozonas de las tarjetas inferiores (`Algeciras / Campo de Gibraltar`, `Gibraltar`, `El Estrecho`, `Ceuta`) y las subregiones internas (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`, `Sierra de los Alcornocales`, `Costa de Levante`) forman un arco completo tierra-mar-tierra con funciones de gameplay complementarias.
- **Impacto sobre el desarrollo:** Permite desbloquear progresivamente sectores base y expansiones anuales (`Gibraltar`, `Aeropuerto`, `Islas`, `Sierra`) sin romper la continuidad geográfica.
- **Riesgo:** Riesgo bajo de desajuste nominal entre regiones tempranas abstractas (`Cabo Negro / Desguace Este`) y la toponimia ilustrada.
- **Recomendación:** Consolidar en la capa de datos del cliente el mapeo explícito: zonas base del Estrecho + subsectores nombrados en `WMP-1.0` como parte de un mismo canon geográfico.
- **Alcance sobre el plano:** No exige alterar regiones ni topónimos del plano aprobado; solo enlazar sus IDs en `DataManager` (`world_sectors`).
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08, GDB-40) · PE-NB-1.0 (NB-11) · Live Ops v1.2.5

#### 4. Distribución de ciudades (`WMPR-04`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Existe una polaridad urbana muy equilibrada: `Puerto Bahía` domina la orilla noroeste como metrópoli portuaria industrial, `Nueva Ceuta` articula la península sureste como plaza fuerte cívica amurallada, y `Valle Verde` + `Frontera Sur` actúan como asentamientos satélite con escala diferenciada.
- **Impacto sobre el desarrollo:** Evita concentrar toda la geometría urbana pesada en un único clúster de cuadrantes 400×400m, distribuyendo los polígonos y draw calls a ambos lados del canal.
- **Riesgo:** Riesgo medio si `Puerto Bahía` y `Nueva Ceuta` intentan simular demasiados interiores simultáneos en móviles.
- **Recomendación:** Mantener la distinción estricta `AB-13`/`AB-14`: 25–30 % de edificios enterables clave por distrito y el resto con fachadas modulares HLOD.
- **Alcance sobre el plano:** La separación espacial entre ciudades en extremos opuestos de la bahía y del Estrecho es óptima para streaming.
- **Relación con Biblias:** PE-AB-1.0 (AB-12, AB-13, AB-14) · PE-TB-1.0 (TB-12, TB-27)

#### 5. Ubicación de Nueva Ceuta (`WMPR-05`)
- **Estado:** Excelente · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** Situada en la península sureste en forma de abanico hacia `Monte Hacho` y protegida por `Frontera Sur` y `Costa de Levante`. Su geometría semicircular ofrece tres accesos naturales: dársena norte, istmo/carretera sur y senderos costeros orientales.
- **Impacto sobre el desarrollo:** Convierte a `Nueva Ceuta` en un teatro autosuficiente ideal para albergar eventos cívicos (`Carnaval de Nueva Ceuta`), comercio de la Cofradía y defensa perimetral.
- **Riesgo:** La tarjeta marca "Peligro: Alto", lo que podría abrumar al jugador nuevo si spawnea en la ciudad sin zona neutral interna.
- **Recomendación:** Designar en la capa táctica una microzona segura (`Zona Segura` verde) alrededor de la plaza/lonja central protegida por la Cofradía y la Hermandad, conservando el entorno exterior en riesgo medio/alto.
- **Alcance sobre el plano:** Ajuste menor de capa UI/overlay (sin alterar geografía): superponer un marcador de microzona segura verde en el núcleo cívico/puerto protegido para alinear la Leyenda con `NB-08` y el flujo inicial.
- **Relación con Biblias:** PE-AB-1.0 (AB-13) · PE-NB-1.0 (NB-08) · PE-SIM-1.0 (Cap. 22)

#### 6. Ubicación de Puerto Bahía (`WMPR-06`)
- **Estado:** Excelente · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Anclada en el arco interno de la bahía occidental, entre el nudo autopista `A-7`, la vía hacia `A-369`, el ferrocarril entrante y los espigones de `Puerto Industrial`. Es el punto de articulación logística perfecto entre tierra, rail y mar.
- **Impacto sobre el desarrollo:** Soporta de forma natural todas las mecánicas de aduana de la Guardia, comercio dinámico, embarcaderos rápidos hacia las islas/Ceuta y el evento `Festival del Puerto`.
- **Riesgo:** Alta concentración adyacente de malla urbana + grúas + contenedores + enlace ferroviario dentro de 4 cuadrantes contiguos (800×800m).
- **Recomendación:** Aplicar GPU Instancing obligatorio (`AB-14`) en contenedores/grúas de `Puerto Industrial` y limitar la carga simultánea en móvil (`1 chunk/turno`) al aproximarse desde la `A-7`.
- **Alcance sobre el plano:** Ubicación inmejorable; no mover ni redibujar. El control de densidad se gestiona mediante HLOD y presupuestos de `Sprint 0`.
- **Relación con Biblias:** PE-AB-1.0 (AB-14) · PE-NB-1.0 (NB-09) · PE-S0-1.0 (S0-25)

#### 7. Ubicación de Gibraltar (`WMPR-07`)
- **Estado:** Muy bueno · **Prioridad:** Crítica · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** Ubicado en el promontorio vertical norte-central proyectándose hacia el centro del canal marítimo. Visualmente actúa como el hito geológico más reconocible del Estrecho desde casi cualquier costa y cumple su rol de enclave de altísimo riesgo (`Peligro: Muy Alto`).
- **Impacto sobre el desarrollo:** Al quedar en un istmo peninsular delimitado, resulta ideal para sellarse narrativamente en lanzamiento y desbloquearse como `Expansión I: Gibraltar` y escenario de `Operación Gibraltar` mediante streaming modular (`TB-46`).
- **Riesgo:** Dos riesgos detectados: (1) el cuello del istmo es un embudo único terrestre vulnerable a camping; (2) el icono de bandera británica actual choca con la restricción de `NB-10` sobre símbolos nacionales vigentes.
- **Recomendación:** Añadir acceso secundario por bote hacia su dársena oeste y paso subterráneo (`Túnel`); en la UI jugable sustituir la bandera nacional por el emblema ficticio de `Vigilantes del Peñón` cumpliendo `NB-10`.
- **Alcance sobre el plano:** Ajuste menor obligatorio en capa simbólica/UI y conectividad: reemplazar la bandera real por insignia de facción ficticia (`NB-10`) y habilitar pin de túnel/embarcadero secundario en su base sin alterar el Peñón.
- **Relación con Biblias:** PE-NB-1.0 (NB-10) · PE-AB-1.0 (AB-15) · Live Ops v1.2.5

#### 8. Ubicación del Aeropuerto (`WMPR-08`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Emplazado al sur de `Puerto Bahía` y al este de `Campos del Sur`, sobre una plataforma costera despejada orientada al Estrecho. A diferencia de la pista real estrecha del istmo, esta ubicación en el Campo de Gibraltar ofrece espacio realista para pista larga, hangares, torre de control y perímetro táctico sin saturar el istmo de Gibraltar.
- **Impacto sobre el desarrollo:** Permite desarrollar la `Expansión II: Aeropuerto` (`Consorcio Técnico`) con combates en campo abierto, coberturas de fuselajes/hangares y misiones de radar sin solapar memoria con `Puerto Bahía`.
- **Riesgo:** La cercanía inmediata al borde sur de `Puerto Bahía` exige separación por muralla perimetral/vía elevada y una transición climática/audio limpia.
- **Recomendación:** Delimitar claramente la valla perimetral aeroportuaria y canal de desagüe como frontera de cuadrante 400×400m para cargar sus interiores solo al cruzar los controles.
- **Alcance sobre el plano:** Excelente decisión espacial de gameplay sobre la llanura sur; no requiere reubicación.
- **Relación con Biblias:** PE-NB-1.0 (NB-11) · PE-GDB-1.0 (GDB-40) · Live Ops v1.2.5

#### 9. Ubicación de las islas (`WMPR-09`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Tres islas escalonadas diagonalmente a través del `Estrecho de Gibraltar` (`Isla del Faro` al suroeste, `Isla de las Palomas` en el centro, `Isla de Tiranos` al sur-sureste). Actúan como "piedras de paso" visuales y tácticas que fragmentan el cruce marítimo en tramos cortos con refugio, oteo y puntos de emboscada.
- **Impacto sobre el desarrollo:** Habilita de manera orgánica la `Expansión III: Islas del Estrecho` y proporciona hitos intermedios clave para navegación con lancha cuando la niebla de Levante reduce la visibilidad (`GDB-20`).
- **Riesgo:** Si no cuentan con embarcaderos señalizados desde baja altura, las lanchas pueden embarrancar en escollos perimetrales.
- **Recomendación:** Dotar a cada isla de al menos un varadero iluminado de acceso seguro + 2 calas rocosas de desembarco furtivo, manteniendo distancias compatibles con cuadrantes `OceanNode` ligeros.
- **Alcance sobre el plano:** Su posición triangular en el centro-sur del canal está calibrada de forma ejemplar; sin cambios geométricos.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-19, GDB-40) · PE-NB-1.0 (NB-11, NB-12) · PE-AB-1.0 (AB-17)

#### 10. Costas (`WMPR-10`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** El perímetro costero combina bahía abrigada industrial (`Puerto Bahía`), litoral atlántico-mediterráneo recortado (`Tarifa Norte` / `Campo de Gibraltar`), tómbolo rocoso vertical (`Gibraltar`), perímetro insular escarpado y costa abrupta de `Monte Hacho` / `Costa de Levante`.
- **Impacto sobre el desarrollo:** Garantiza variedad visual inmediata y dicta mecánicamente dónde anclar botes, dónde buscar pecios arrastrados y dónde el oleaje bloquea el paso a pie (`GDB-10`).
- **Riesgo:** El coste de shader de espuma y línea húmeda triplanar en todo el perímetro costero debe escalarse por distancia en perfil móvil.
- **Recomendación:** Estandarizar los tramos costeros en 3 presets de inclinación (`Playa suave`, `Roca media`, `Muelles hormigón`) para reutilizar colliders marinos en `WorldManager`.
- **Alcance sobre el plano:** El recorte costero del plano es rico y orgánico; no necesita redibujado.
- **Relación con Biblias:** PE-AB-1.0 (AB-17, AB-19) · PE-TB-1.0 (TB-24) · PE-GDB-1.0 (GDB-10, GDB-19)

#### 11. Acantilados (`WMPR-11`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Claramente presentes en `Tarifa Norte` ("Costa y acantilados"), vertiente oriental de `Gibraltar`, perímetro noreste de `Monte Hacho` y `Costa de Levante` ("Playas y acantilados"). Generan barreras naturales creíbles sin muros invisibles artificiales.
- **Impacto sobre el desarrollo:** Delimitan naturalmente los bordes jugables del mundo y crean nidos elevados de francotirador/observación con riesgo de caída.
- **Riesgo:** Riesgo de que los bordes de corte marítimo parezcan inabordables si un jugador cae al agua desde un acantilado sin escalerilla o sendero de retorno cercano.
- **Recomendación:** Asegurar al menos cada 250–300 metros de acantilado costero una cala accesible o cuerda/escalera oxidada para rescatar jugadores que caigan al mar.
- **Alcance sobre el plano:** Ajuste a nivel de geometría de colisión y diseño de nivel 3D, sin cambios al plano maestro.
- **Relación con Biblias:** PE-AB-1.0 (AB-15, AB-17) · PE-GDB-1.0 (GDB-10)

#### 12. Montañas (`WMPR-12`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Dos ejes orográficos contundentes encuadran la composición: al norte `Sierra de los Alcornocales` (frontera natural continental y futuro escenario de `Expansión IV: La Sierra`) y al sureste `Monte Hacho` y el macizo calizo de `Gibraltar`.
- **Impacto sobre el desarrollo:** Proporcionan oclusión natural de horizonte (Culling/HLOD) que reduce drásticamente el número de sectores visibles simultáneamente desde los valles.
- **Riesgo:** La `Sierra de los Alcornocales` en el borde norte debe gestionar bien el límite del mundo para no dar sensación de muro plano de skybox.
- **Recomendación:** Usar pasos serranos cortados por derrumbes/controles en `A-369` como puertas limpias hacia la futura `Expansión IV: La Sierra`.
- **Alcance sobre el plano:** Orographía bien resuelta; únicamente planificar las puertas de expansión en los desfiladeros norte.
- **Relación con Biblias:** PE-AB-1.0 (AB-21) · PE-NB-1.0 (NB-11) · Live Ops v1.2.5

#### 13. Bosques (`WMPR-13`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Las masas forestales se distribuyen lógicamente en las estribaciones de `Sierra de los Alcornocales`, laderas occidentales de `Valle Verde`, manchas entre `Tarifa Norte` y `Campos del Sur` y las lomas orientales de `Monte Hacho` y las islas.
- **Impacto sobre el desarrollo:** Sostienen la obtención de madera para construcción base (`GDB-17`), fauna salvaje (`ciervos, lobos`) y coberturas blandas para infiltración fuera de carretera.
- **Riesgo:** Exceso de vegetación transparente alpha-clipped puede disparar el overdraw en GPUs móviles (`< 550` draw calls y fillrate móvil).
- **Recomendación:** Usar densidad adaptativa de arbustos/alcornoques en móviles según `TB-30` y mantener los bosques como corredores orgánicos entre carreteras en lugar de muros impenetrables.
- **Alcance sobre el plano:** Distribución correcta; control exclusivo de densidad de instancias en `Sprint 0 / Art Pipeline`.
- **Relación con Biblias:** PE-AB-1.0 (AB-20) · PE-TB-1.0 (TB-30) · PE-GDB-1.0 (GDB-17)

#### 14. Playas (`WMPR-14`)
- **Estado:** Bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Identificadas en `Tarifa Norte`, tramo sur de `Campo de Gibraltar` junto al aeropuerto y explícitamente en `Costa de Levante` ("Playas y acantilados"), además de calas menores en las tres islas.
- **Impacto sobre el desarrollo:** Aportan zonas llanas perfectas para desembarco de embarcaciones (`GDB-19`), recolección de restos de naufragio tras temporales y combates despejados con visibilidad amplia.
- **Riesgo:** Riesgo de que los tramos de playa sur (bajo `Campo de Gibraltar`) queden subutilizados si carecen de micro-POIs (chiringuitos abandonados, embarcaderos, balizas de marea).
- **Recomendación:** Sembrar 3–4 micro-enclaves costeros en las playas sur y `Costa de Levante` para recompensar la exploración anfibia y eventos `Temporal de Levante`.
- **Alcance sobre el plano:** La geografía de playas existe en el plano; basta con poblar su capa de micro-POIs en diseño de nivel.
- **Relación con Biblias:** PE-AB-1.0 (AB-17) · PE-GDB-1.0 (GDB-09, GDB-19, GDB-20)

#### 15. Carreteras (`WMPR-15`)
- **Estado:** Excelente · **Prioridad:** Baja · **Modifica mapa:** No
- **Justificación técnica:** Red muy clara en dos niveles de carretera amarilla (principal) y blanca (secundaria). La principal cierra un anillo funcional en `Nueva Ceuta` – `Frontera Sur` – `Monte Hacho` – `Costa de Levante`, y al norte conecta `Tarifa Norte`, `Campos del Sur`, `Puerto Bahía` y `A-369`. Las secundarias penetran granjas de `Valle Verde`, acantilados y laderas.
- **Impacto sobre el desarrollo:** Garantiza navegación vehicular sin frustración y sirve como guía diegética primaria incluso con HUD oculto (`GDB-07`, `GDB-09`).
- **Riesgo:** Las carreteras secundarias en `Valle Verde` y `Sierra` terminan en pequeños ramales rurales que deben tener zonas de giro para camiones/4x4.
- **Recomendación:** Asegurar un ancho mínimo transitable de 5.5 m en secundarias y rotondas/plazoletas de maniobra en granjas terminales.
- **Alcance sobre el plano:** El trazado viario del plano presenta bucles sólidos y bifurcaciones lógicas.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07, GDB-18) · PE-NB-1.0 (NB-36)

#### 16. Autopistas (`WMPR-16`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** La arteria naranja `A-7` atraviesa diagonalmente de oeste a este el sector `Campo de Gibraltar` / `Puerto Bahía` con rumbo al arco de la bahía y acceso hacia `Gibraltar`; en `Nueva Ceuta` aparece una vía rápida urbana que enlaza puerto y `Frontera Sur`. También figura `A-369` como eje norte hacia la Sierra.
- **Impacto sobre el desarrollo:** Define la autopista como columna vertebral rápida para convoyes, patrullas motorizadas, barricadas del Cartel y persecuciones vehiculares.
- **Riesgo:** Vehículos a alta velocidad sobre la `A-7` multiplican la tasa de cruce entre cuadrantes de 400×400m, tensionando el streaming secuencial de móviles (`1 carga/turno`).
- **Recomendación:** Combinar la lógica de preload direccional por vector de velocidad (`TB-23`, `S0-31`) con puntos naturales de retención táctica (peajes derruidos o chicanes de contenedores en la `A-7`).
- **Alcance sobre el plano:** La traza naranja de autopista está bien situada; la velocidad efectiva de streaming se controla con barricadas jugables y prefetch direccional.
- **Relación con Biblias:** PE-TB-1.0 (TB-12, TB-23) · PE-GDB-1.0 (GDB-18) · PE-S0-1.0 (S0-31)

#### 17. Ferrocarril (`WMPR-17`)
- **Estado:** Bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Línea discontinua blanca entrando desde el norte hacia `Puerto Bahía` y terminando en los muelles de `Puerto Industrial`. Es completamente coherente con la realidad logística al existir ferrocarril en el arco continental y no en las islas ni en Nueva Ceuta.
- **Impacto sobre el desarrollo:** Crea un corredor industrial único ideal para emboscadas entre vagones varados, transporte a pie sigiloso desde `Sierra`/`A-369` hacia `Puerto Industrial` y eventos de convoy ferroviario.
- **Riesgo:** Su trazado termina abruptamente en la dársena portuaria y puede quedar infrautilizado si solo es un raíl plano decorativo.
- **Recomendación:** Poblar la línea férrea con 2 apartaderos con vagones de mercancía saqueables, un puente ferroviario sobre vaguada y uso como ruta alternativa de infiltración hacia `Puerto Industrial`.
- **Alcance sobre el plano:** Traza correcta en continente norte; su potencial se maximiza poblando la vía en diseño de nivel.
- **Relación con Biblias:** PE-AB-1.0 (AB-14, AB-16) · PE-NB-1.0 (NB-09)


### Parte II — Nodos Tácticos, Rutas, Combate Espacial y Flujo de Exploración (WMPR-18 a WMPR-35)

#### 18. Puertos (`WMPR-18`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** El plano consolida un sistema portuario asimétrico muy sólido: `Puerto Industrial` al este de `Puerto Bahía` con cuatro espigones profundos para carga pesada/contenedores, dársena urbana integrada en `Puerto Bahía`, muelle civil de acceso en la cara norte de `Nueva Ceuta` y embarcaderos secundarios en `Gibraltar`.
- **Impacto sobre el desarrollo:** Soporta economía marítima (`GDB-15`), atraque multi-embarcación (`GDB-19`), puntos de viaje rápido pagados con CR y eventos como `Festival del Puerto`.
- **Riesgo:** Falta el icono explícito de ancla (`Puerto`) en las dársenas de `Nueva Ceuta` y `Gibraltar` dentro de la capa simbólica superior, aunque los muelles están dibujados.
- **Recomendación:** Activar iconos de ancla de sub-nivel sobre los muelles de `Nueva Ceuta` y `Gibraltar` en el mapa táctico del jugador sin alterar la traza física portuaria.
- **Alcance sobre el plano:** Ajuste menor de iconografía en capa UI sobre el plano: añadir marcador de ancla secundario en los muelles visibles de Nueva Ceuta y Gibraltar para que coincida con la Leyenda.
- **Relación con Biblias:** PE-AB-1.0 (AB-14, AB-18) · PE-GDB-1.0 (GDB-15, GDB-19) · PE-SIM-1.0

#### 19. Faros (`WMPR-19`)
- **Estado:** Excelente · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Cuatro faros estratégicamente triangulados alrededor de las aguas del Estrecho: `Tarifa Norte` (entrada oeste), `Isla del Faro` (pivote suroeste), `Isla de las Palomas` (eje central del canal) y `Costa de Levante` (extremo suroriental de Nueva Ceuta). Crean líneas de visión luminosas continuas durante niebla y noche (`AB-03`, `AB-17`, `GDB-07`).
- **Impacto sobre el desarrollo:** Refuerzan directamente la temática de la `Hermandad del Faro` y garantizan orientación sin HUD incluso durante `Temporal de Levante`.
- **Riesgo:** Sincronizar el alcance visual real del haz volumétrico con la distancia de culling de cuadrantes vecinos en perfil móvil.
- **Recomendación:** Implementar los faros como marcadores globales persistentes (`Global Landmark Anchor` fuera de carga de chunk completo) para que su haz rotatorio sea visible a 1.5–2 km con mínimo gasto CPU.
- **Alcance sobre el plano:** Triangulación lumínica perfecta sobre el plano; la solución técnica ocurre en capa de streaming global del faro.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07, GDB-09) · PE-AB-1.0 (AB-03, AB-17) · PE-AU-1.0 · PE-SIM-1.0

#### 20. Bases militares (`WMPR-20`)
- **Estado:** Mejorable · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** Aunque la Leyenda incluye el símbolo oficial `Base Militar` (estrella roja en círculo) y la narrativa de `Gibraltar`, `Puerto Bahía` y `Frontera Sur` describe guarniciones activas de la Guardia y Vigilantes, en el plano macro actual no aparece estampado ningún icono de `Base Militar`.
- **Impacto sobre el desarrollo:** Los equipos de Level Design, Encounters y AI necesitan saber exactamente dónde ubicar guarniciones, armerías militares y zonas restringidas de alto nivel.
- **Riesgo:** Ambigüedad entre la Leyenda y la lectura rápida del jugador sobre dónde esperan controles armados severos.
- **Recomendación:** Colocar en la capa de iconos tácticos 3 marcadores de `Base Militar` sin cambiar el relieve: (1) sector norte fortificado de `Puerto Bahía` / entrada `A-369`, (2) complejo interior de `Gibraltar`, y (3) guarnición de `Monte Hacho` / `Frontera Sur`.
- **Alcance sobre el plano:** Ajuste menor de marcadores (sin tocar geografía): añadir los pines de `Base Militar` ya contemplados en la Leyenda para dar uso real al símbolo.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08) · PE-NB-1.0 (NB-10, NB-19) · PE-TB-1.0 (TB-19)

#### 21. Hospitales (`WMPR-21`)
- **Estado:** Mejorable · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** La Leyenda define explícitamente el símbolo `Hospital` (cruz roja en fondo blanco), pero el plano macro no muestra ningún marcador médico ni en `Puerto Bahía` ni en `Nueva Ceuta` ni en `Valle Verde`. En un juego de supervivencia con infección y metabolismo (`GDB-11`, `GDB-12`), los nodos sanitarios son críticos.
- **Impacto sobre el desarrollo:** Obliga al equipo de Level Design a definir antes de Alpha dónde están las clínicas saqueables y puestos médicos de la Hermandad.
- **Riesgo:** Jugadores nuevos o heridos no identifican rutas médicas de emergencia si los hospitales quedan invisibles en el mapa maestro.
- **Recomendación:** Estampar en la capa táctica al menos 2 marcadores de `Hospital`: Hospital Comarcal al oeste de `Puerto Bahía` y Puesto Clínico/Hospital de `Nueva Ceuta` (y un dispensario menor en `Valle Verde`).
- **Alcance sobre el plano:** Ajuste menor de iconografía de Leyenda (sin cambiar calles ni costa): añadir 2–3 iconos de Hospital sobre el plano táctico.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08, GDB-12) · PE-NB-1.0 (NB-08, NB-18)

#### 22. Túneles (`WMPR-22`)
- **Estado:** Mejorable · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** El símbolo `Túnel` aparece en la Leyenda oficial, y `AB-15` exige galerías en roca viva para el Peñón, además de posibles pasos subterráneos en `Sierra de los Alcornocales` y `Monte Hacho`; sin embargo, en la ilustración macro actual no hay iconos de bocas de túnel visibles.
- **Impacto sobre el desarrollo:** Los túneles resuelven dos problemas críticos a la vez: sirven como rutas alternativas antibloqueo (Gibraltar / Sierra / Monte Hacho) y como transiciones oclusivas perfectas para streaming subterráneo (`TB-46`, `TB-49`).
- **Riesgo:** Si no se fijan sus bocas antes de producción de terreno, el equipo de Terrain deberá reesculpir laderas ya texturizadas.
- **Recomendación:** Fijar 3 bocas de `Túnel` en capa táctica: (1) paso interior en `Gibraltar`, (2) túnel vial de enlace en `A-369` hacia `Sierra de los Alcornocales`, y (3) galería defensiva bajo `Monte Hacho`.
- **Alcance sobre el plano:** Ajuste menor de anotación de nodos (sin rediseñar regiones): marcar los 3 portales de túnel sobre la capa técnica del plano antes de esculpir terrenos.
- **Relación con Biblias:** PE-AB-1.0 (AB-15) · PE-TB-1.0 (TB-46, TB-49)

#### 23. Puntos de interés (`WMPR-23`)
- **Estado:** Bueno · **Prioridad:** Baja · **Modifica mapa:** No
- **Justificación técnica:** Las macro-localizaciones con etiqueta tipográfica cubren muy bien la estructura mayor del mapa (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`, `Monte Hacho`, `Frontera Sur`, `Costa de Levante`, islas), mientras que la estrella amarilla `Punto de Interés` de la Leyenda solo figura de forma genérica para futuros micro-POIs.
- **Impacto sobre el desarrollo:** Permite separar visualmente los macro-sectores de orientación temprana de los POIs descubribles bajo niebla de guerra (`GDB-09`).
- **Riesgo:** Confusión si un mismo mapa mezcla todos los micro-secretos revelados desde el minuto 0.
- **Recomendación:** Reservar el icono de estrella amarilla (`Punto de Interés`) exclusivamente para revelación progresiva in-game (`world:poi_discovered`) sobre pecios, miradores, estaciones de radar y almacenes ocultos.
- **Alcance sobre el plano:** No exige modificar el plano base: mantener los macro-rótulos fijos y activar estrellas amarillas al explorar.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-09) · PE-TB-1.0 (TB-12)

#### 24. Rutas marítimas (`WMPR-24`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Las líneas punteadas navales con buques mercantes dibujados conectan lógicamente el eje oeste-este del Estrecho y bifurcan entre `Puerto Industrial`, `Gibraltar`, las tres islas y el puerto norte de `Nueva Ceuta`. Reflejan exactamente la dualidad tráfico principal vs cabotaje/contrabando.
- **Impacto sobre el desarrollo:** Define de inmediato las rutas de patrulla naval, líneas de suministro entre facciones, zonas de naufragios dinámicos y trayectos de embarcaciones de jugador (`GDB-19`).
- **Riesgo:** Tramos largos al nordeste de `Nueva Ceuta` o al oeste de `Isla del Faro` podrían percibirse demasiado planos en tiempo despejado.
- **Recomendación:** Añadir boyas cardinales sonoras, pequeños pesqueros a la deriva y manchas de corriente entre islas para dar textura espacial y referencia de velocidad sobre el agua.
- **Alcance sobre el plano:** Traza marítima brillante y fiel; el enriquecimiento se realiza con props náuticos en el océano.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-19, GDB-20) · PE-NB-1.0 (NB-12) · PE-SIM-1.0

#### 25. Rutas terrestres (`WMPR-25`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Ambas masas continentales poseen redes de conectividad redundantes: en el oeste, `Tarifa Norte` – `Campos del Sur` – `Aeropuerto` – `Puerto Bahía` – `Valle Verde` forman circuitos internos; en el este, `Nueva Ceuta` – `Monte Hacho` – `Costa de Levante` – `Frontera Sur` componen un circuito cerrado continuo.
- **Impacto sobre el desarrollo:** Evita la frustración de callejones sin salida largos al conducir y ofrece flanqueos constantes ante barricadas de facciones.
- **Riesgo:** El enlace norte `Puerto Bahía` → `Gibraltar` → `Sierra` depende demasiado del eje `A-7`/`A-369`.
- **Recomendación:** Mantener una pista forestal secundaria (`Carretera Secundaria`) en las estribaciones norte que bordeé `A-369` hacia el flanco occidental de la Sierra como alternativa off-road para vehículos 4×4.
- **Alcance sobre el plano:** Caminos ya visibles en la textura rural norte; basta con marcarlos como navmesh vehicular transitable en nivel.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07, GDB-18) · PE-AB-1.0 (AB-21)

#### 26. Rutas de exploración (`WMPR-26`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** El diseño invita a encadenar exploración por gradientes: granjas tranquilas de `Valle Verde` → acantilados de `Tarifa Norte` → ruinas costeras/pistas del `Aeropuerto` → salto en lancha por `Isla del Faro` / `Las Palomas` / `Tiranos` → exploración vertical en `Monte Hacho` y `Gibraltar`.
- **Impacto sobre el desarrollo:** Sostiene la regla de exploración sin marcadores burocráticos (`GDB-09`): faros visibles, buques varados, humos de campamento y emisoras de radio.
- **Riesgo:** El centro-norte de `Sierra de los Alcornocales` podría sentirse vacío en lanzamiento si no tiene ruinas de vigilancia forestal ni atalayas iniciales.
- **Recomendación:** Ubicar torres de vigilancia contra incendios y un repetidor de radio `144.8 MHz` accesibles en los primeros pliegues de la Sierra para recompensar la exploración hacia el norte.
- **Alcance sobre el plano:** Geografía excelente para exploración; solo poblar micro-hitos en las faldas de la Sierra.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-09) · PE-NB-1.0 (NB-11) · PE-AU-1.0

#### 27. Rutas comerciales (`WMPR-27`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** La economía asimétrica encaja como un guante en el plano: productos agrícolas y agua limpia de `Valle Verde` / `Campos del Sur` convergen por carretera hacia `Puerto Bahía`; piezas industriales y metal de `Puerto Industrial` cruzan por mar (esquivando al Cartel en las islas) hacia `Nueva Ceuta`; bienes médicos y suministros locales salen de `Nueva Ceuta`.
- **Impacto sobre el desarrollo:** Hace tangible `FactionEconomyManager` (`GDB-15`): el jugador descubre físicamente por qué sube el precio de alimentos o combustible según qué ruta sea bloqueada en un evento.
- **Riesgo:** Si todos los tráficos de la IA se concentran en una sola línea marítima central, los contrabandistas del jugador elegirán rutas idénticas en cada sesión.
- **Recomendación:** Trazar 3 corredores marítimos diferenciados (Norte vigilado por Guardia, Central vía `Las Palomas`, Sur furtivo bajo `Tiranos`) con riesgo/beneficio distinto.
- **Alcance sobre el plano:** El plano ya sugiere múltiples estelas navales; basta asignar pesos de riesgo y rutas en simulación.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-15, GDB-19) · PE-NB-1.0 (NB-11, NB-19)

#### 28. Emboscadas naturales (`WMPR-28`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Puntos obvios de emboscada orgánica existen en los desfiladeros de acceso a `Gibraltar`, en el cuello de `Frontera Sur`, en los recodos arbolados entre `Tarifa Norte` y `Campos del Sur`, en los pasillos de contenedores de `Puerto Industrial` y entre los estrechos canales de `Isla de las Palomas`.
- **Impacto sobre el desarrollo:** Maximiza el rol táctico de la IA y del `Cartel de la Bruma` sin necesidad de construir barricadas artificiales inverosímiles en medio de llanuras abiertas.
- **Riesgo:** En `Frontera Sur` y la entrada de `Gibraltar`, una emboscada de IA o PvP demasiado punitiva sin ruta alternativa frustrará al jugador solitario.
- **Recomendación:** Asegurar siempre 1 ruta de flanqueo a pie/escalada o acantilado lateral en cada paso estrecho para contrarrestar emboscadas mediante reconocimiento previo con prismáticos.
- **Alcance sobre el plano:** Se resuelve en geometría local de micro-terreno y elevaciones laterales sin alterar el mapa maestro.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-13, GDB-22, GDB-25) · PE-AB-1.0 (AB-16)

#### 29. Verticalidad (`WMPR-29`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Fuerte gradiente vertical en toda la escena: desde cota `0 m` en bahía y playas hasta azoteas medias en `Puerto Bahía` (+12–25 m), terrazas escalonadas de `Nueva Ceuta` (+10–45 m), cumbre fortificada de `Monte Hacho` (+180 m), cornisa de `Gibraltar` (+350 m) y estribaciones norte de `Sierra de los Alcornocales`.
- **Impacto sobre el desarrollo:** Aporta ventaja táctica real en combate de largo alcance, oteo con prismáticos, tirolinas/escaleras y planeo de rutas visuales (`AB-12`, `AB-15`).
- **Riesgo:** En controles táctiles móviles, apuntar verticalmente desde lo alto de `Gibraltar` o `Monte Hacho` requiere auto-asistencia equilibrada y cámara estable (`AB-12`).
- **Recomendación:** Aplicar la métrica modular estandarizada (`3.2 m/planta`, petos `1.1 m`) de `AB-12` y limitar la verticalidad jugable de `Sierra` y `Gibraltar` a plataformas claras sin laderas resbaladizas frustrantes.
- **Alcance sobre el plano:** Las cotas dibujadas en el plano transmiten claramente esta lectura vertical; sin modificaciones de mapa.
- **Relación con Biblias:** PE-AB-1.0 (AB-12, AB-13, AB-15) · PE-GDB-1.0 (GDB-10, GDB-13)

#### 30. Visibilidad (`WMPR-30`)
- **Estado:** Excelente · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Las siluetas monumentales (`Peñón de Gibraltar`, `grúas de Puerto Industrial`, `torre del Aeropuerto`, `cumbres de Monte Hacho`, `faros de Isla del Faro / Palomas / Tarifa / Levante`) crean puntos de referencia intervisibles a través de toda la cuenca del Estrecho.
- **Impacto sobre el desarrollo:** Permite orientarse intuitivamente de día y con balizas de noche, cumpliendo al 100 % la regla de landmarks de `GDB-07` y `AB-03`.
- **Riesgo:** Si no se controla la distancia de render en móviles (`< 550 draw calls`), el jugador mirando a través del canal podría cargar geometría excesiva de la otra orilla.
- **Recomendación:** Activar sistema estricto de `Impostors / HLOD` lejanos (`TB-12`, `S0-25`) para representar `Gibraltar`, `Monte Hacho` y grúas del puerto desde la orilla contraria con < 15 draw calls totales.
- **Alcance sobre el plano:** La visibilidad espacial del diseño es una de las mayores virtudes del plano; optimización puramente de rendering.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07) · PE-AB-1.0 (AB-03) · PE-TB-1.0 (TB-12, TB-27)

#### 31. Coberturas (`WMPR-31`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** El reparto entre entornos urbanos densos (`Puerto Bahía`, `Nueva Ceuta`), áreas industriales (`Puerto Industrial`, hangares del `Aeropuerto`), zonas rurales con muros de piedra y bosques (`Valle Verde`, `Sierra`) y campo despejado (`Campos del Sur`, pistas aeroportuarias) genera distintos regímenes de cobertura.
- **Impacto sobre el desarrollo:** Evita el uso de un solo arquetipo de arma dominante: subfusiles/escopetas rinden en `Nueva Ceuta` y `Puerto Industrial`; rifles tácticos en `Tarifa Norte`, `Aeropuerto` y pasos entre islas.
- **Riesgo:** Las llanuras de `Campos del Sur` y las pistas del `Aeropuerto` pueden quedar demasiado expuestas ante francotiradores sin cobertura intermedia.
- **Recomendación:** Distribuir muros de piedra rural, invernaderos semiderruidos, pacas, vehículos quemados y zanjas de drenaje cada 25–35 m en zonas abiertas sin romper su lectura abierta.
- **Alcance sobre el plano:** Micro-diseño de nivel (`AB-12`, `AB-16`); el plano general ya balancea sectores densos y despejados.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-13) · PE-AB-1.0 (AB-12, AB-16)

#### 32. Flujo del jugador (`WMPR-32`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** La lectura izquierda-centro-derecha y norte-sur ofrece una progresión espacial intuitiva: zonas rurales/costeras occidentales (`Valle Verde`, `Tarifa Norte`, `Campos del Sur`) → primer núcleo logístico (`Puerto Bahía` + `Aeropuerto`) → cruce marítimo escalonado por las tres islas → enclave cívico-fortificado (`Nueva Ceuta` / `Monte Hacho`) → desafío extremo (`Gibraltar`).
- **Impacto sobre el desarrollo:** Facilita diseñar la curva de campaña (`NB-25`..`NB-30`) siguiendo rutas naturales de desplazamiento sin saltos geográficos bruscos.
- **Riesgo:** Sin una guía inicial clara desde el punto de inserción (`Zona Segura` verde no marcada todavía en el plano), jugadores nuevos podrían adentrarse prematuramente en zonas de `Alto Riesgo`.
- **Recomendación:** Definir `Valle Verde` (sector rural oeste) y un refugio costero en `Costa de Levante` / dársena protegida como nodos `Zona Segura` iniciales que dirijan orgánicamente hacia `Tarifa Norte` y `Puerto Bahía`.
- **Alcance sobre el plano:** Ajuste menor de superposición de zonas de riesgo (colorear verde `Zona Segura` en enclave de arranque según Leyenda) sin alterar carreteras ni asentamientos.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08, GDB-26) · PE-NB-1.0 (NB-25)

#### 33. Backtracking (`WMPR-33`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Las mallas circulares de carreteras en ambos continentes, los cuatro puertos de enlace marítimo y los tres nodos insulares permiten regresar por rutas distintas a las de ida, reduciendo la monotonía.
- **Impacto sobre el desarrollo:** Encaja con la regla de `GDB-09` ("sin teletransporte gratuito abusivo", solo embarcaderos/convoyes pagados en CR entre zonas aseguradas).
- **Riesgo:** Cruzar el Estrecho repetidas veces en lancha lenta durante misiones tardías entre `Nueva Ceuta` y `Puerto Bahía` podría volverse repetitivo tras 20 horas.
- **Recomendación:** Habilitar el servicio de ferry/convoy rápido en CR entre `Puerto Bahía`, `Isla de las Palomas` y `Nueva Ceuta` una vez asegurados sus embarcaderos y tras completar el primer cruce manual.
- **Alcance sobre el plano:** Sistema económico/logístico sobre puertos ya presentes en el mapa.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-09, GDB-15, GDB-19)

#### 34. Densidad del mapa (`WMPR-34`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** Excelente ritmo de densidad alternada: picos de alta complejidad arquitectónica en `Puerto Bahía`, `Puerto Industrial`, `Nueva Ceuta` y `Gibraltar`, equilibrados con valles respirables (`Valle Verde`, `Campos del Sur`), lámina de agua abierta y bosquetes de `Sierra de los Alcornocales`.
- **Impacto sobre el desarrollo:** Evita la saturación de iconos y fatiga sensorial del jugador a la vez que da margen al motor de streaming para liberar memoria al abandonar zonas densas.
- **Riesgo:** La franja continua `Puerto Bahía` – `Puerto Industrial` – `Aeropuerto` concentra tres grandes áreas en el cuadrante centro-oeste.
- **Recomendación:** Asegurar al menos una franja de amortiguación visual/streaming (150–250 m de ribera o zona tampón industrial abierta) entre el borde sur de `Puerto Bahía` y el perímetro norte del `Aeropuerto`.
- **Alcance sobre el plano:** Espaciado ya legible en el plano; formalizar su anchura exacta como límite de chunk `400×400m` en producción.
- **Relación con Biblias:** PE-TB-1.0 (TB-12, TB-30) · PE-S0-1.0 (S0-25)

#### 35. Vacíos innecesarios (`WMPR-35`)
- **Estado:** Muy bueno · **Prioridad:** Baja · **Modifica mapa:** No
- **Justificación técnica:** El plano aprovecha prácticamente el 100 % de la superficie terrestre útil con identidad clara. En el plano marítimo, la presencia de las 3 islas evita el problema clásico de océanos muertos, quedando únicamente dos franjas amplias de agua al noreste (entre Gibraltar, Nueva Ceuta y el borde este) y al suroeste.
- **Impacto sobre el desarrollo:** Reduce el desperdicio de horas de arte en terrenos sin gameplay y concentra el esfuerzo de producción en zonas significativas.
- **Riesgo:** Las esquinas extremas de agua abierta (noreste y suroeste del canal) podrían sentirse vacías si los barcos circulan por allí sin encuentros.
- **Recomendación:** Declarar el perímetro exterior de esas franjas acuáticas como zona de corrientes fuertes/patrulla de cordón sanitario (límite suave diegético del mundo) y concentrar eventos navales/pecios en el triángulo central entre costas e islas.
- **Alcance sobre el plano:** El encuadre del mar funciona muy bien como escenario y borde natural; sin cambios necesarios.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-07, GDB-19) · PE-NB-1.0 (NB-12)


### Parte III — Sistemas de Mundo, Streaming 400×400m, Riesgos y Conclusión (WMPR-36 a WMPR-50)

#### 36. Distribución de recursos (`WMPR-36`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Correlación lógica perfecta con las 4 tarjetas inferiores y el canon económico (`GDB-08`, `GDB-15`): `Valle Verde` y `Campos del Sur` aportan alimento/agua limpia; `Puerto Industrial` y `Puerto Bahía` suministran acero, combustible e industria; `El Estrecho` e islas proveen pesca y contrabando; `Nueva Ceuta` concentra refugios y suministros civiles; `Gibraltar` concentra armamento pesado e inteligencia.
- **Impacto sobre el desarrollo:** Impulsa naturalmente el movimiento entre regiones para craftear o mantener refugios, impidiendo que un jugador acampado en un solo sector sea autosuficiente al 100 %.
- **Riesgo:** Escasez excesiva de agua o comida limpia lejos de `Valle Verde` si no existen fuentes secundarias tratables en `Nueva Ceuta` o `Sierra`.
- **Recomendación:** Incorporar aljibes purificables y colectores de lluvia en `Nueva Ceuta` y manantiales en `Sierra de los Alcornocales`, reservando la producción masiva agrícola a `Valle Verde` y `Campos del Sur`.
- **Alcance sobre el plano:** La regionalización de recursos del plano es ejemplar; calibración puramente de tablas de spawn.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08, GDB-11, GDB-15, GDB-16) · PE-NB-1.0 (NB-11)

#### 37. Distribución de loot (`WMPR-37`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** La jerarquía de peligro (`Alto` en Algeciras y Ceuta, `Muy Alto` en Gibraltar, `Variable` en El Estrecho) estructura un gradiente limpio de rareza y riesgo para contenedores civiles, médicos y militares (`WorldLootCrate`).
- **Impacto sobre el desarrollo:** Garantiza progresión justa (`anti-P2W` según `Live Ops v1.2.5`) basada en exploración espacial y riesgo táctico asumido.
- **Riesgo:** Si todo el loot militar de alto nivel aparece concentrado en `Gibraltar`, el PvP/PvE degenerará hacia un solo punto antes de equilibrar otras zonas.
- **Recomendación:** Distribuir alijos militares escalonados también en la zona aduanera restringida de `Puerto Industrial`, búnkeres de `Monte Hacho`, hangares de guardia en el `Aeropuerto` y naufragios protegidos en `Isla de Tiranos`.
- **Alcance sobre el plano:** Ajuste en `worldSeed` y tablas de `LootManager` sobre POIs ya trazados en el mapa.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-08, GDB-16) · PE-TB-1.0 (TB-16) · Live Ops v1.2.5

#### 38. Distribución de eventos (`WMPR-38`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Cada macro-área ofrece soporte nativo para los 8 Eventos Mundiales de `Live Ops v1.2.5`: `Festival del Puerto` y `Bloqueos` en `Puerto Bahía`; `Carnaval de Nueva Ceuta` y `Protestas` en las plazas de `Nueva Ceuta`; `Operación Gibraltar` y `Tensiones militares` en el Peñón; `Temporal de Levante` y `Naufragios` en el canal e islas.
- **Impacto sobre el desarrollo:** Evita forzar eventos en escenarios incompatibles; todo el calendario anual de Live Ops a 5 años encuentra un hogar geográfico coherente.
- **Riesgo:** Concentrar múltiples eventos mundiales en la misma fecha podría saturar la memoria y red de un cuadrante urbano denso.
- **Recomendación:** Mantener estrictamente la regla `GDB-29` (`máx. 2 eventos dinámicos por cuadrante`) y rotar los focos de evento mundial alternando orilla norte, canal marítimo y orilla sur.
- **Alcance sobre el plano:** Compatibilidad sobresaliente con todo el calendario estacional sin cambios de mapa.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-29) · PE-QA-1.0 (QA-28) · Live Ops v1.2.5

#### 39. Eventos dinámicos (`WMPR-39`)
- **Estado:** Muy bueno · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** La geografía fomenta emergencia sistémica real: convoyes por la `A-7`, buques a la deriva entre `Isla del Faro` e `Isla de Tiranos`, incursiones costeras en `Frontera Sur`, interceptaciones aéreas/radares en `Aeropuerto del Estrecho` y apagones de faro en `Tarifa Norte` / `Costa de Levante`.
- **Impacto sobre el desarrollo:** Proporciona rejugabilidad diaria para jugadores veteranos sin inflar el tamaño de descarga de escenarios estáticos.
- **Riesgo:** Eventos marítimos demasiado alejados del jugador a pie pasan desapercibidos o caducan antes de conseguir embarcación.
- **Recomendación:** Vincular eventos dinámicos marítimos a avisos de radio en `144.8 MHz` + bengalas visibles desde los puertos y playas cercanas (`GDB-09`, `AU-28`).
- **Alcance sobre el plano:** Se implementa vía `LiveOpsManager` + `EventBus` sobre nodos náuticos existentes.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-28, GDB-29) · PE-NB-1.0 (NB-36, NB-37) · PE-AU-1.0

#### 40. Misiones principales (`WMPR-40`)
- **Estado:** Muy bueno · **Prioridad:** Crítica · **Modifica mapa:** No
- **Justificación técnica:** El trazado espacial acompaña perfectamente la progresión en actos de `Narrative Bible 1.0` (`NB-25`..`NB-30`): supervivencia inicial en granjas/costa (`Valle Verde` / `Tarifa Norte`), crisis de suministros y faros (`Puerto Bahía` e islas), fractura social en `Nueva Ceuta` y revelación final de la cuarentena entre `Aeropuerto` y `Gibraltar`.
- **Impacto sobre el desarrollo:** Reduce el riesgo de backtracking artificial en la campaña principal: cada capítulo desplaza el centro de gravedad hacia un bioma visual y acústico distinto.
- **Riesgo:** Falta definir claramente en qué punto exacto del plano arranca la inserción del Prólogo (equivalente funcional a `Base Vigía Sur`).
- **Recomendación:** Designar una cala/faro seguro en el límite sur de `Tarifa Norte` – `Valle Verde` (o en `Costa de Levante`) como `Base Vigía Sur / Punto de Inserción M-01`, preservando intacta la narrativa de `NB-25`.
- **Alcance sobre el plano:** Anclaje de misión en micro-POI costero ya compatible con `Tarifa Norte` / `Valle Verde` sin alterar el mapa.
- **Relación con Biblias:** PE-NB-1.0 (NB-25..NB-30) · PE-GDB-1.0 (GDB-26)

#### 41. Misiones secundarias (`WMPR-41`)
- **Estado:** Excelente · **Prioridad:** Baja · **Modifica mapa:** No
- **Justificación técnica:** La variedad de sub-regiones (`Campos del Sur`, `Costa de Levante`, `Monte Hacho`, `Frontera Sur`, las 3 islas, `Sierra de los Alcornocales`) abre espacio orgánico para las misiones secundarias y contratos gremiales de `NB-31`..`NB-35` (rescate de pescadores, reparación de faros, escoltas de convoyes en `A-7` y registros secretos).
- **Impacto sobre el desarrollo:** Mantiene densidad narrativa alta sin recargar las arterias de la campaña principal.
- **Riesgo:** Subutilizar `Campos del Sur` y `Valle Verde` tras las primeras horas de juego.
- **Recomendación:** Añadir contratos de abastecimiento estacional (cosecha, reparación de molinos/bombas de agua y defensa contra fauna) que devuelvan relevancia a `Valle Verde` y `Campos del Sur` en endgame.
- **Alcance sobre el plano:** El plano ya provee los enclaves rurales adecuados.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-27) · PE-NB-1.0 (NB-31..NB-35)

#### 42. Supervivencia (`WMPR-42`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** El mapa combina exposición climática diferenciada (vientos atlánticos fuertes en `Tarifa Norte` y `El Estrecho`, zonas húmedas de esporas en dársenas cerradas de `Puerto Industrial`, refugio térmico y médico en `Valle Verde` y `Nueva Ceuta`), dando sentido sistémico al hambre, sed, temperatura, bruma e infección (`GDB-11`, `GDB-12`).
- **Impacto sobre el desarrollo:** Obliga al jugador a planificar mochilas y combustible antes de cruzar el mar o adentrarse en `Sierra` / `Gibraltar`.
- **Riesgo:** Si los puestos médicos/hospitales no están bien señalizados, un jugador infectado en alta mar o lejos de su base puede morir sin oportunidad justa de respuesta.
- **Recomendación:** Ejecutar el ajuste menor de señalización de `Hospitales` y puntos de agua potable en los puertos principales y `Costa de Levante`.
- **Alcance sobre el plano:** Vinculado al ajuste de añadir pines de `Hospital` / refugio médico en la capa táctica del mapa (`WMPR-21`).
- **Relación con Biblias:** PE-GDB-1.0 (GDB-11, GDB-12, GDB-20) · PE-TB-1.0 (TB-16)

#### 43. PvE (`WMPR-43`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** Ecosistema PvE claramente estratificado: fauna silvestre y patrullas menores en `Valle Verde` / `Sierra`; infectados densos en callejones de `Nueva Ceuta` y hangares del `Aeropuerto`; fuerzas organizadas armadas de élite y defensas en `Puerto Industrial`, `Frontera Sur` y `Gibraltar`; piratas/contrabandistas en el mar e islas.
- **Impacto sobre el desarrollo:** Permite escalar arquetipos de IA (`AI_ARCHETYPES_CATALOG`) y territorios de facción (`SEVEN_FACTIONS_LORE`) de manera espacialmente limpia.
- **Riesgo:** Posibles solapamientos agresivos de IA entre patrullas de facciones opuestas justo en la frontera `Puerto Bahía` / `Aeropuerto`.
- **Recomendación:** Definir zonas tampón de patrulla y límites de territorio (`TerritoryBounds`) en `AIManager` para que las escaramuzas entre facciones ocurran en nodos controlados sin consumir CPU de fondo.
- **Alcance sobre el plano:** Se implementa exclusivamente en lógica de spawn y patrulla de `AIManager`.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-22, GDB-24) · PE-TB-1.0 (TB-19) · PE-NB-1.0 (NB-19)

#### 44. PvP (`WMPR-44`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** El diseño de zonas de riesgo (`Alto`, `Muy Alto`, `Variable` y `Zona Segura` en Leyenda) armoniza con el PvP regulado con consecuencias de reputación (`GDB-31`): los choques de alto valor se concentran de forma natural en el `Estrecho` (contrabando), `Gibraltar`, `Puerto Industrial` y `Isla de Tiranos`, preservando zonas de tregua cívica.
- **Impacto sobre el desarrollo:** Evita el "griefing" en zonas de novatos y convierte los tres nodos insulares y los convoyes marítimos en escenarios de riesgo/recompensa memorables.
- **Riesgo:** El cuello único terrestre de `Gibraltar` y `Frontera Sur` podrían sufrir bloqueos abusivos de jugadores PvP ("bridge/gate camping").
- **Recomendación:** Asegurar al menos 3 vías de entrada en cada nodo PvP crítico (vía principal + aproximación naval por cala + túnel/sendero elevado lateral) y radio de protección anti-camping en puestos de la Guardia.
- **Alcance sobre el plano:** Refuerza el ajuste menor de `WMPR-07` y `WMPR-22` añadiendo pin de túnel y embarcadero secundario en `Gibraltar` y paso alternativo en `Frontera Sur` sin cambiar el contorno geográfico.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-30, GDB-31) · PE-QA-1.0 (QA-19)

#### 45. Streaming por cuadrantes de 400x400 metros (`WMPR-45`)
- **Estado:** Muy bueno · **Prioridad:** Crítica · **Modifica mapa:** No
- **Justificación técnica:** La separación espacial entre urbes (`Puerto Bahía`, `Nueva Ceuta`), enclave rocoso (`Gibraltar`), llanura aeroportuaria (`Aeropuerto`) y el canal de agua abierto (`Estrecho de Gibraltar`) facilita enormemente la partición en celdas `400×400 m` definidas en `Sprint 0` (`S0-25`, `SceneStreamContract.ts`). Ninguna urbe densa exige cargar la orilla opuesta en memoria activa.
- **Impacto sobre el desarrollo:** Valida directamente la viabilidad de `MOBILE_6GB` (1 carga asíncrona simultánea, techo `2400 MB`) y `PC_DESKTOP` (anillo 3×3 con 4 cargas paralelas).
- **Riesgo:** Si se proyecta todo el mapa de costa a costa en un único plano de `3200×3200 m`, los cuadrantes urbanos quedarían demasiado comprimidos (~1.5 cuadrantes por ciudad); si se extiende a malla expandida (`12×10` cuadrantes = `4800×4000 m`), exige etiquetar explícitamente los cuadrantes de mar abierto como `OceanOnly` ligeros.
- **Recomendación:** Adoptar cuadrícula base compatible con `SceneStreamContract` (`400×400 m` por sector + histéresis de `40 m`): etiquetar el canal marítimo como celdas `OceanOnly` (< 12 MB/celda), aislar `Gibraltar` y `Aeropuerto` tras puertas de expansión modulares (`TB-46`) y reservar el anillo 3×3 al teatro local activo.
- **Alcance sobre el plano:** No exige modificar la geografía ilustrada: solo proyectar sobre ella la rejilla oficial `400×400 m` y clasificar cada cuadrante (`LandDense`, `LandRural`, `CoastPort`, `IslandNode`, `OceanOnly`).
- **Relación con Biblias:** PE-TB-1.0 (TB-12, TB-46) · PE-S0-1.0 (S0-25, ADR-S0-006) · SceneStreamContract.ts

#### 46. Rendimiento esperado (`WMPR-46`)
- **Estado:** Muy bueno · **Prioridad:** Alta · **Modifica mapa:** No
- **Justificación técnica:** La topografía natural aporta oclusión geométrica gratuita: `Monte Hacho` oculta la `Costa de Levante` desde la dársena de `Nueva Ceuta`; la curva de la bahía y el `Peñón` fragmentan la línea de visión continental; el agua central actúa como separador natural de draw calls entre las dos ciudades principales.
- **Impacto sobre el desarrollo:** Permite cumplir cómodamente los techos de `Sprint 0`: PC `60 FPS / ≤ 1800 DC`, Tablet `60 FPS / ≤ 950 DC`, Móvil 6 GB `30 FPS / ≤ 550 DC` y `0 B/frame` de GC en runtime.
- **Riesgo:** Picos puntuales de draw calls en el eje `Puerto Industrial` + `Puerto Bahía` si las grúas, contenedores y barcos amarrados no se agrupan con GPU Instancing y HLOD.
- **Recomendación:** Forzar revisión obligatoria de presupuesto (`AssetBudgetGate` en `S0-40`) sobre los cuadrantes de `Puerto Bahía`, `Puerto Industrial` y plaza central de `Nueva Ceuta` desde el hito Vertical Slice.
- **Alcance sobre el plano:** Rendimiento viable con la geografía actual aplicando HLOD + GPU Instancing.
- **Relación con Biblias:** PE-TB-1.0 (TB-27, TB-30) · PE-AB-1.0 (AB-13, AB-14, AB-43) · PE-S0-1.0 (S0-27..29)

#### 47. Escalabilidad futura (`WMPR-47`)
- **Estado:** Excelente · **Prioridad:** Media · **Modifica mapa:** No
- **Justificación técnica:** El plano ya deja visualmente encajadas y geográficamente conectadas las cuatro grandes expansiones del Plan Maestro v1.2.5 (`Año 1: Gibraltar`, `Año 2: Aeropuerto del Estrecho`, `Año 3: Islas del Estrecho — Faro/Palomas/Tiranos`, `Año 4+: Sierra de los Alcornocales` al norte y expansión interior más allá de `Frontera Sur`).
- **Impacto sobre el desarrollo:** Cada expansión se acopla como un paquete Addressable aditivo sobre cuadrantes existentes o adyacentes sin romper partidas guardadas (`SaveSchemaVersion`) ni rehacer costas ni carreteras.
- **Riesgo:** La frontera norte (`Sierra de los Alcornocales`) y sur (`Frontera Sur`) necesitan puertas de cierre verosímiles en Año 0 para que su apertura futura se sienta orgánica.
- **Recomendación:** Colocar controles fronterizos sellados y derrumbes narrativos en `A-369` (norte), valla militar del `Aeropuerto`, compuertas del `Peñón` y puerto cerrado de `Isla de Tiranos` desde el lanzamiento 1.0.
- **Alcance sobre el plano:** La arquitectura del mapa está pensada a 5–10 años vista de forma ejemplar; sin alteraciones necesarias.
- **Relación con Biblias:** PE-GDB-1.0 (GDB-40) · PE-TB-1.0 (TB-46, TB-49) · PE-NB-1.0 (NB-44) · Live Ops v1.2.5

#### 48. Preparación para producción (`WMPR-48`)
- **Estado:** Muy bueno · **Prioridad:** Crítica · **Modifica mapa:** No
- **Justificación técnica:** Tras verificar geografía, redes viarias, biomas, puntos de referencia, streaming por cuadrantes y compatibilidad documental con todo el corpus (`MI 1.0`, `Rangos 1–8`, `MDP 1.0`, `AI 1.0`, `S0 1.0`), el plano posee el grado de madurez y claridad requerido para arrancar greyboxing 3D inmediatamente después del Sprint 0.
- **Impacto sobre el desarrollo:** Desbloquea el inicio del Hito `M2 Vertical Slice` enfocando los primeros cuadrantes jugables sobre la costa occidental/puerto y puente marítimo hacia una isla sin esperar rediseños de nivel.
- **Riesgo:** Empezar el terreno 3D antes de cerrar los 6 ajustes menores (pines tácticos faltantes de Leyenda, emblema ficticio en Gibraltar, Zona Segura inicial y matriz de cuadrantes 400×400m) generaría retrabajo entre Arte y UI.
- **Recomendación:** Certificar el plano como **WORLD MASTER PLAN 1.0 (`PE-WMP-1.0`)** y ejecutar los 6 ajustes menores (`AJ-WMP-01..06`) como tareas paralelas de cierre previo al bloqueo de greybox de Vertical Slice.
- **Alcance sobre el plano:** Aprobación oficial en firme; los ajustes menores no modifican la estructura ni identidad del plano.
- **Relación con Biblias:** PE-PR-1.0 (PR-16..PR-24) · PE-MDP-1.0 · PE-AI-1.0 · PE-S0-1.0

#### 49. Riesgos detectados (`WMPR-49`)
- **Estado:** Bueno · **Prioridad:** Alta · **Modifica mapa:** Sí (solo capa táctica/simbólica)
- **Justificación técnica:** Se identificaron seis riesgos acotados y perfectamente mitigables sin rediseñar el mapa: (1) discordancia menor entre los iconos de la Leyenda (`Hospital`, `Base Militar`, `Túnel`, `Zona Segura`) y la ausencia de pines sobre el plano macro; (2) presencia de bandera nacional real en `Gibraltar` y nomenclatura externa en las 4 tarjetas inferiores frente a la regla de neutralidad ficticia de `NB-10`; (3) embudo terrestre único en el acceso a `Gibraltar` y `Frontera Sur`; (4) ausencia de `Zona Segura` verde explícita para nuevos jugadores; (5) alta densidad contigua en el clúster `Puerto Bahía`–`Puerto Industrial`–`Aeropuerto` para móviles de 6 GB; (6) desajuste textual menor en `GDB-07` respecto a las posiciones cardinales reales del plano.
- **Impacto sobre el desarrollo:** Ninguno de los 6 riesgos representa un defecto estructural ni obliga a rehacer la geografía.
- **Riesgo:** Nivel agregado de riesgo de mundo: **Bajo-Medio**, 100 % absorbible antes de `Vertical Slice`.
- **Recomendación:** Ejecutar el plan `AJ-WMP-01` a `AJ-WMP-06` bajo supervisión del Comité Oficial de Revisión del Mundo antes de congelar el greybox final de Alpha.
- **Alcance sobre el plano:** Solo requiere incorporar la capa superpuesta de pines tácticos/zonas de seguridad y actualizar símbolos de UI en cliente respetando intacta la ilustración/geografía base.
- **Relación con Biblias:** PE-NB-1.0 (NB-10) · PE-TB-1.0 (TB-12, TB-30) · PE-QA-1.0 · PE-GDB-1.0 (GDB-07)

#### 50. Conclusión ejecutiva (`WMPR-50`)
- **Estado:** Excelente · **Prioridad:** Crítica · **Modifica mapa:** No
- **Justificación técnica:** El plano oficial de PROJECT ESTRECHO logra un equilibrio sobresaliente entre autenticidad geográfica del Estrecho de Gibraltar, diseño lúdico de mundo abierto condensado, claridad de navegación por tierra y mar, soporte integral para sistemas de supervivencia/PvE/PvP, viabilidad técnica de streaming en cuadrantes 400×400 m (PC/Tablet/Móvil 6 GB) y escalabilidad orgánica a 5–10 años de Live Operations.
- **Impacto sobre el desarrollo:** Establece una base única, inspiradora y verificable para todo el estudio desde Vertical Slice hasta Gold Master y temporadas futuras.
- **Riesgo:** Bajo tras aplicar los 6 ajustes menores no destructivos recomendados en este dictamen.
- **Recomendación:** Emitir dictamen **APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES** y promulgar de inmediato el documento oficial **WORLD MASTER PLAN 1.0 (`PE-WMP-1.0`)** registrado en el Master Index.
- **Alcance sobre el plano:** El mapa queda oficialmente congelado en su geografía macro y aprobado para producción AAA.
- **Relación con Biblias:** PE-MI-1.0 · PE-GDB-1.0 · PE-TB-1.0 · PE-AB-1.0 · PE-NB-1.0 · PE-S0-1.0


## Análisis Específico Independiente (19 Ejes)

### 1. Identidad visual del mundo (Excelente)
- **Diagnóstico:** Paleta mediterránea realista y reconocible de inmediato: cal cálida, roca caliza escarpada del Peñón, acero naval de Puerto Bahía, pinares/alcornocales oscuros en la sierra norte y aguas azul profundo surcadas por estelas blancas. Encarna literalmente el lema "Sal, Cal, Hierro y Faro" de `AB-04`.
- **Recomendación táctica:** Mantener estrictamente el contraste cromático entre orilla noroeste (industrial/verde rural), canal central (azul acero y niebla) y orilla sureste (cal encalada y roca de Monte Hacho).
- **Biblias relacionadas:** PE-AB-1.0 (AB-04, AB-08, AB-13..21)

### 2. Sensación de mundo abierto (Excelente)
- **Diagnóstico:** La doble costa enfrentada con el horizonte marítimo y tres islas intermedias genera una percepción inmediata de amplitud superior a su tamaño real en km², evitando los bordes cuadrados artificiales de muchos mapas terrestres.
- **Recomendación táctica:** Proteger las vistas lejanas desde `Tarifa Norte`, `Monte Hacho` y `Gibraltar` mediante impostors HLOD de bajo coste para no ocultar el canal bajo muros opacos de niebla constante.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-07) · PE-AB-1.0 (AB-03)

### 3. Personalidad de cada región (Excelente)
- **Diagnóstico:** Ninguna región se siente clónica: `Valle Verde` es agraria y serena; `Puerto Bahía` y `Puerto Industrial` son titanes portuarios de hormigón; `Tarifa Norte` es litoral ventoso de acantilados; `Aeropuerto` es horizontalidad técnica; `Gibraltar` es fortaleza vertical caliza; `Nueva Ceuta` es densidad cívica amurallada; `Monte Hacho` es atalaya defensiva y las tres islas aportan aislamiento marítimo.
- **Recomendación táctica:** Asegurar firmas sonoras y filtros sutiles LUT por bioma según `AB-08` y `PE-SIM-1.0` al cruzar de un sector a otro.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-08) · PE-NB-1.0 (NB-11) · PE-SIM-1.0

### 4. Coherencia entre biomas (Excelente)
- **Diagnóstico:** Todas las transiciones geológicas y ecológicas son continuas y naturales: bosque mediterráneo de montaña (`Sierra`) → praderas y campos (`Valle Verde`, `Campos del Sur`) → puerto hormigonado (`Puerto Bahía`) → acantilados y playas (`Tarifa Norte`, `Costa de Levante`) → afloramientos calizos abruptos (`Gibraltar`, `Monte Hacho`).
- **Recomendación táctica:** Usar bandas de transición gradual de 60–100 m con Blending Triplanar y vegetación mixta de borde entre biomas contiguos.
- **Biblias relacionadas:** PE-AB-1.0 (AB-17, AB-20, AB-21)

### 5. Coherencia narrativa (Muy bueno)
- **Diagnóstico:** Geopolítica y trama de supervivencia encajan con claridad cristalina en el territorio. La única fricción documental menor reside en la bandera real visible sobre `Gibraltar` y etiquetas genéricas de facción en las 4 cajas inferiores respecto a `NB-10` y `SEVEN_FACTIONS_LORE`.
- **Recomendación táctica:** Mantener el plano intacto y realizar la traducción simbólica y nominal en la UI in-game del jugador (`Vigilantes del Peñón`, `Guardia del Estrecho`, `Cartel de la Bruma`, `Cofradía`, `Hermandad`).
- **Biblias relacionadas:** PE-NB-1.0 (NB-10, NB-11, NB-19)

### 6. Equilibrio de exploración (Muy bueno)
- **Diagnóstico:** Excelente balance entre macro-hitos obvios visibles a distancia y zonas con relieve propicias para ocultar secretos, casetas forestales, pecios costeros y embarcaderos clandestinos.
- **Recomendación táctica:** Evitar mostrar iconos exhaustivos desde el arranque; dejar que el jugador descubra micro-POIs siguiendo faros, vías de tren, antenas de radio y líneas costeras (`GDB-09`).
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-09)

### 7. Navegación marítima (Excelente)
- **Diagnóstico:** El canal central es el gran diferenciador del juego: ofrece vías rápidas de norte a sur y oeste a este, puntos intermedios de descanso/tiroteo en las 3 islas y múltiples puntos de atraque.
- **Recomendación táctica:** Marcar claramente bajos rocosos con espuma blanca (`AB-17`) y dotar a cada isla de un embarcadero seguro + puntos de varado discretos.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-19) · PE-TB-1.0 (TB-24) · PE-NB-1.0 (NB-12)

### 8. Navegación terrestre (Excelente)
- **Diagnóstico:** Jerarquía triple (`Autopista naranja A-7` / `Carretera Principal amarilla A-369 y anillos` / `Secundarias blancas`) muy fácil de leer en un vistazo. Las rotondas, nudos y anillos evitan callejones sin salida punitivos.
- **Recomendación táctica:** Asegurar señalética diegética real en español/inglés en los enlaces de la `A-7`, desvíos a `Tarifa Norte` y accesos portuarios de `Nueva Ceuta`.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-07, GDB-18) · PE-AB-1.0 (AB-36)

### 9. Posibles cuellos de botella (Bueno)
- **Diagnóstico:** Detectados 3 cuellos críticos: (1) istmo único de entrada terrestre a `Gibraltar`; (2) garganta vial de `Frontera Sur` bajo `Nueva Ceuta`; (3) nudo vial entre `Puerto Bahía` y el borde sur hacia el `Aeropuerto`.
- **Recomendación táctica:** Añadir rutas secundarias de túnel y desembarcadero en `Gibraltar` (`AJ-WMP-04`), senderos laterales costeros en `Frontera Sur` y paso elevado/canal lateral en el enlace Aeropuerto.
- **Biblias relacionadas:** PE-AB-1.0 (AB-15) · PE-GDB-1.0 (GDB-08, GDB-31)

### 10. Zonas excesivamente vacías (Muy bueno)
- **Diagnóstico:** La superficie terrestre carece casi por completo de zonas muertas. Solo las esquinas exteriores de agua abierta (noreste y suroeste extremo del canal) y los márgenes altos de `Sierra` requieren límites diegéticos claros.
- **Recomendación táctica:** Colocar boyas de cuarentena naval en los bordes del mar abierto y pequeños puestos forestales/caminos cortados en la frontera de la `Sierra`.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-07) · PE-NB-1.0 (NB-11)

### 11. Zonas demasiado densas (Bueno)
- **Diagnóstico:** El triángulo occidental `Puerto Bahía` – `Puerto Industrial` – `Aeropuerto` agrupa un volumen considerable de malla urbana, infraestructura portuaria y tráfico dentro de una huella compacta.
- **Recomendación táctica:** Separar las sub-escenas mediante canales de descarga, muros perimetrales del aeropuerto y límites estrictos de cuadrantes `400×400 m` para evitar cargas simultáneas en móvil.
- **Biblias relacionadas:** PE-AB-1.0 (AB-14) · PE-TB-1.0 (TB-12, TB-30) · PE-S0-1.0 (S0-25)

### 12. Posibilidades para futuros DLC (Excelente)
- **Diagnóstico:** Enclaves autónomos como `Isla de Tiranos`, el entramado subterráneo profundo de `Gibraltar`, las terminales científicas del `Aeropuerto` y los barrancos interiores de `Sierra de los Alcornocales` ofrecen contenido autoconclusivo de alta calidad para DLCs narrativos.
- **Recomendación táctica:** Diseñar las entradas a galerías subterráneas y terminales cerradas con compuertas estandarizadas (`AdditiveSceneAnchor`) desde la build base.
- **Biblias relacionadas:** PE-TB-1.0 (TB-46) · Live Ops v1.2.5

### 13. Posibilidades para eventos Live Operations (Excelente)
- **Diagnóstico:** Configuración ideal para rotaciones semanales y estacionales: el Estrecho permite eventos navales comunitarios, `Puerto Bahía` y `Nueva Ceuta` soportan eventos cívicos/comerciales con sockets de decoración (`AB-13`) y el `Aeropuerto`/`Gibraltar` acogen alertas militares de alto nivel.
- **Recomendación táctica:** Mantener anclajes modulares ligeros en plazas y puertos para activar eventos estacionales sin descargar geometría pesada nueva.
- **Biblias relacionadas:** PE-AB-1.0 (AB-13) · PE-QA-1.0 (QA-28) · Live Ops v1.2.5

### 14. Potencial para expansiones (Excelente)
- **Diagnóstico:** El mapa valida visual y topológicamente las 4 grandes expansiones del roadmap a 5 años (`Gibraltar`, `Aeropuerto`, `Islas`, `Sierra`) y deja incluso márgenes naturales al sur de `Frontera Sur` y al oeste de `Tarifa` para una eventual Era II.
- **Recomendación táctica:** Registrar las fronteras de expansión en coordenadas fijas dentro de `WMP-1.0` para bloquear modificaciones accidentales durante Año 1.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-40) · PE-TB-1.0 (TB-46, TB-49) · Live Ops v1.2.5

### 15. Facilidad de producción (Muy bueno)
- **Diagnóstico:** La separación en dos masas continentales + tres islas y la división clara por distritos permite que varios pods trabajen en paralelo (`Pod Bahía`, `Pod Nueva Ceuta`, `Pod Islas/Naturaleza`) sin conflictos constantes de escena en Git.
- **Recomendación táctica:** Asignar escenas aditivas independientes por cada cuadrante `400×400 m` y trabajar sobre Prefabs modulares según `S0-04` y `AB-12`.
- **Biblias relacionadas:** PE-PR-1.0 (PR-17..PR-22) · PE-S0-1.0 (S0-04, S0-25)

### 16. Facilidad de mantenimiento (Muy bueno)
- **Diagnóstico:** Cada región y vía tiene límites nítidos, reduciendo el radio de impacto ante parches: corregir un puente o muelle en `Nueva Ceuta` no obliga a recompilar iluminación ni navmesh en `Campo de Gibraltar`.
- **Recomendación táctica:** Hornear NavMesh y Reflection Probes por celda individual (`400×400 m`) con enlaces de borde automáticos (`OffMeshLink`).
- **Biblias relacionadas:** PE-TB-1.0 (TB-12, TB-20) · PE-QA-1.0

### 17. Facilidad de streaming (Muy bueno)
- **Diagnóstico:** La separación hidráulica entre orilla norte y sur permite mantener presupuestos de memoria muy contenidos en `MOBILE_6GB` (`≤ 2.4 GB`), siempre que los cuadrantes del canal abierto sean ligeros (`OceanOnly`).
- **Recomendación táctica:** Aplicar el planificador `SceneStreamContract.ts` (histéresis `40 m`, 1 carga simultánea en móvil, 2 en tablet, 4 en PC) y validar en `Soak Test` navegando el eje `Puerto Bahía` → `Isla Palomas` → `Nueva Ceuta`.
- **Biblias relacionadas:** PE-S0-1.0 (S0-25, ADR-S0-006) · SceneStreamContract.ts

### 18. Experiencia de jugadores nuevos (Bueno)
- **Diagnóstico:** La legibilidad geográfica general es alta, pero actualmente la ausencia de una `Zona Segura` verde explícita sobre el plano y la falta de iconos de `Hospital` pueden intimidar o desorientar al jugador recién llegado.
- **Recomendación táctica:** Ejecutar los ajustes menores `AJ-WMP-01` (Hospitales/Bases) y `AJ-WMP-02` (Zona Segura inicial en el eje rural/costero oeste + enclave protegido de Nueva Ceuta).
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-08, GDB-36) · PE-AB-1.0 (AB-36)

### 19. Experiencia de jugadores veteranos (Excelente)
- **Diagnóstico:** Ofrece enorme profundidad estratégica para clanes, contrabandistas y veteranos: cálculo de rutas marítimas según viento de Levante, control de los 3 pasos insulares, incursiones de alto riesgo en `Gibraltar`, comercio entre orillas y defensa territorial en `Frontera Sur`.
- **Recomendación táctica:** Potenciar desde Año 1 la lectura de mareas, horarios de convoyes y rutas clandestinas entre islas para premiar el dominio geográfico del Estrecho.
- **Biblias relacionadas:** PE-GDB-1.0 (GDB-04, GDB-15, GDB-19, GDB-31) · PE-NB-1.0 (NB-42)


## Plan de Ajustes Menores No Destructivos (AJ-WMP-01 a AJ-WMP-06)

- **`AJ-WMP-01` · Paridad Completa de Pines entre Leyenda y Capa Táctica del Mapa** (Crítica · Lead Level Designer & UI/UX Lead · Gate: Pre-M2 Vertical Slice) — Añadir sobre la capa de iconos tácticos (sin modificar relieve ni carreteras) 2 pines de Hospital (`Puerto Bahía` y `Nueva Ceuta`), 3 de Base Militar (`Puerto Bahía N`, `Gibraltar`, `Monte Hacho`), 3 bocas de Túnel (`Gibraltar`, `A-369`, `Monte Hacho`) y anclas portuarias en `Nueva Ceuta` y `Gibraltar`.
- **`AJ-WMP-02` · Delimitación Visual de Zonas Seguras y Anillos de Riesgo (Leyenda Verde/Naranja/Roja)** (Alta · Open World Director & Principal Gameplay Designer · Gate: Pre-M2 Vertical Slice) — Renderizar en la capa interactiva del cliente los círculos cromáticos previstos en la Leyenda, garantizando al menos un refugio inicial `Zona Segura` verde en `Valle Verde` (y microzona cívica segura en `Nueva Ceuta`) para evitar que los jugadores nuevos sufran castigo inmediato.
- **`AJ-WMP-03` · Reconciliación Simbólica y Nominal de Facciones con PE-NB-1.0 (NB-10)** (Crítica · Narrative Director & UI/UX Lead · Gate: M2 Vertical Slice) — En el cliente jugable construido a partir de `WMP-1.0`, sustituir la bandera británica real sobre Gibraltar por el emblema ficticio de `Vigilantes del Peñón` cumpliendo `NB-10`, y traducir las etiquetas genéricas de las tarjetas inferiores a los nombres canónicos (`Guardia del Estrecho`, `Cartel de la Bruma`, `Cofradía`, `Hermandad`).
- **`AJ-WMP-04` · Rutas Anticuello de Botella en Istmo de Gibraltar y Frontera Sur** (Alta · Lead Level Designer · Gate: Pre-M3 Alpha) — Garantizar conectividad triple (vía principal + sendero/acantilado lateral o túnel + desembarcadero naval secundario) en la entrada de `Gibraltar` y en `Frontera Sur` para eliminar bloqueos punitivos de IA o PvP.
- **`AJ-WMP-05` · Mapeo Oficial de Rejilla 400×400 m y Etiquetas OceanOnly para Streaming Móvil** (Crítica · Technical World Architect · Gate: Cierre Sprint 0 / Inicio M2) — Superponer la rejilla matemática de cuadrantes de 400×400 m (histéresis 40 m) sobre las coordenadas del mapa oficial, etiquetando los cuadrantes centrales del mar como `OceanOnly` (< 12 MB RAM) y blindando la transición `Puerto Bahía` ↔ `Aeropuerto` para móviles de 6 GB.
- **`AJ-WMP-06` · Nota de Trazabilidad Cardinal GDB-07 -> WMP-1.0** (Media · World Director & Technical Director · Gate: Registro Master Index WMP-1.0) — Documentar en la matriz de `WorldManager` que la nota temprana de `GDB-07` sobre referencias cardinales abstractas queda vinculada formalmente a la orientación oficial aprobada en `WMP-1.0` (Sierra al Norte, Peñón Norte-Centro, Campo/Puerto/Aeropuerto al Oeste-Suroeste, Islas al Centro-Sur, Nueva Ceuta al Sureste) sin modificar el texto de `PE-GDB-1.0`.

## Dictamen Final: APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES

De los 50 apartados auditados, 47 obtienen calificación Bueno/Muy Bueno/Excelente (94 %, con 43 apartados entre Muy Bueno y Excelente) y únicamente 3 apartados de layer simbólico (`Bases militares`, `Hospitales`, `Túneles`) resultan Mejorable, con 0 hallazgos Críticos. La macro-geografía, escala, polaridad urbana (`Puerto Bahía` vs `Nueva Ceuta`), corredor aéreo (`Aeropuerto del Estrecho`), tríada insular (`Isla del Faro`, `Las Palomas`, `Tiranos`), relieve vertical (`Gibraltar`, `Monte Hacho`, `Sierra de los Alcornocales`), redes de transporte y partición compatible con cuadrantes de 400×400 m demuestran calidad AAA lista para producción.

Se autoriza el inicio inmediato del modelado y diseño de niveles del Vertical Slice bajo las condiciones no bloqueantes registradas en `AJ-WMP-01..06`, preservando íntegramente el diseño geográfico aprobado.
