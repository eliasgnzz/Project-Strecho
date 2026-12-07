# PROJECT ESTRECHO — Art Bible Oficial (Documento Maestro de Dirección Artística)

> **Identidad Visual Mediterránea Contemporánea · Supervivencia Táctica en el Estrecho**

## Portada Oficial y Control del Documento

- **Documento ID:** `PE-AB-1.0`
- **Versión:** `1.0.0`
- **Estado del Documento:** APROBADO POR COMITÉ DE REVISIÓN DE BIBLIAS · ESTÁNDAR VISUAL OBLIGATORIO
- **Fecha de Aprobación:** `2026-12-04`
- **Autoridad:** Dirección Artística & Comité de Revisión de Biblias de PROJECT ESTRECHO
- **Referencias Maestras Vinculantes:** Game Design Bible 1.0 (PE-GDB-1.0) · Technical Bible 1.0 (PE-TB-1.0) · Live Operations & Monetization Master Plan v1.2.5
- **Motor Objetivo:** Unity 6 LTS (URP Forward+ · PBR Metallic/Roughness · Addressables · Quality Tiers)
- **Plataformas Objetivo:** PC (Windows / Linux · 60–144 FPS) · Tablets (iPadOS / Android · 60 FPS) · Teléfonos Móviles (iOS / Android · 30–60 FPS)
- **Roles Responsables:** Art Director · Creative Director · Technical Art Director · Environment Art Director · Character Art Director · UI Art Director · Principal Concept Artist

---

## Comité de Revisión de Biblias (Normativa Vinculante)

- REGLA 01 (No Contradicción): Ninguna Biblia se considera aprobada hasta demostrar formalmente en sesión del Comité de Revisión de Biblias que no contradice ninguna regla normativa de la Game Design Bible 1.0 (PE-GDB-1.0) ni restricción de ingeniería de la Technical Bible 1.0 (PE-TB-1.0).
- REGLA 02 (Trazabilidad Obligatoria): Todo capítulo de cada nueva Biblia debe declarar explícitamente sus dependencias exactas hacia códigos GDB-XX y TB-XX en la Matriz de Trazabilidad Bidireccional.
- REGLA 03 (Registro de Afectación): Cualquier modificación futura de alcance, material, escala, paleta funcional o presupuesto de renderizado debe registrar qué otras Biblias hermanas (GDB, TB, Narrative, Business, QA, Production, Studio Manual) quedan afectadas y disparar revisión cruzada.
- REGLA 04 (Paridad Multiplataforma y Anti-P2W): Ningún recurso cosmético o variación visual de Tienda Oficial / Pase del Estrecho puede romper la legibilidad táctica (camuflaje injusto) ni exceder el presupuesto técnico de Unity 6 LTS en dispositivos móviles.

### Normas para Mantener la Coherencia Visual

- Autenticidad mediterránea-atlántica contemporánea sin turismo postal ni copia literal: arquitectura inspirada en el Estrecho con pátina realista, cal erosionada, hormigón marino y hierro salino.
- Calibración PBR estricta: prohibido valores albedo absolutos (#000000 o #FFFFFF). Los blancos encalados oscilan en sRGB #DCD7CE – #EAE5DC y las sombras oscuras mantienen información en #1A1F26.
- Jerarquía de lectura táctica 60-30-10: el entorno ocupa tonos minerales/costeros contenidos (60-30) para que siluetas de jugadores, amenazas, señalética y objetos interactivos destaquen inmediatamente (10%).
- Cada asset producido pasa por tres puertas de validación: Look-Dev/Color Gate -> Silhouette & Gameplay Readability Gate -> Technical Art LOD/Shader/Memory Gate.

### Flujo de Aprobación de Assets

```text
[Concept Art + Referencias + Trazabilidad GDB/TB]
                     |
                     v
   [Gate 1: Revisión Art Director (Identidad & Silueta)]
                     |
                     v
   [Greybox / Blockout In-Engine + Validación Gameplay (GDB)]
                     |
                     v
   [Gate 2: Look-Dev PBR (Bajo Sol 12:00 / Niebla / Noche)]
                     |
                     v
   [Gate 3: Technical Art Audit (LOD, ASTC, SRP Batcher, TB-27..30)]
                     |
                     v
   [Aprobación Comité & Merge en Addressables Main]
```

---

## Control de Versiones y Registro de Cambios

| Versión | Fecha | Autoría | Resumen | Biblias Afectadas |
| --- | --- | --- | --- | --- |
| 0.1 | 2026-Q1 | Art Director & Concept Lead | Primeros pilares cromáticos del Estrecho, moodboards de costa atlántico-mediterránea y lenguaje de UI táctica. | PE-GDB-1.0, PE-TB-1.0 |
| 0.8 – 1.1 | 2026-Q3 | Environment & Technical Art Leads | Validación de legibilidad en tiempo real sobre mapa 3200×3200m, sombreado día/noche, clima dinámico, vehículos y construcciones. | PE-GDB-1.0, PE-TB-1.0, QA Bible |
| 1.2.5 | 2026-Q4 | Art Director & Live Ops Art Lead | Estándares cosméticos sin Pay-to-Win para Tienda Oficial (10 categorías), Pase del Estrecho (100 niveles) y 8 Eventos Mundiales atmosféricos. | Live Ops v1.2.5, Business Bible, PE-TB-1.0 |
| 1.0.0 (AB) | 2026-12-04 | Art Director / Technical Art Director / Creative Director | Consolidación integral de la Art Bible 1.0 (50 capítulos, ADRs artísticos, paletas PBR, nomenclatura Unity, Comité de Revisión y Matriz de Trazabilidad). | PE-GDB-1.0, PE-TB-1.0, Narrative Bible, QA Bible, Business Bible |

---

## Índice Jerárquico Completo (50 Capítulos)

### Parte I — Visión, Filosofía, Identidad y Lenguaje (Capítulos 1–6)

- **1. Visión artística** (`AB-01`) — *Art Director & Creative Director*
- **2. Filosofía visual** (`AB-02`) — *Art Director*
- **3. Objetivos estéticos** (`AB-03`) — *Art Director & Creative Director*
- **4. Identidad visual de PROJECT ESTRECHO** (`AB-04`) — *Art Director & Principal Concept Artist*
- **5. Influencias y referencias** (`AB-05`) — *Art Director & Principal Concept Artist*
- **6. Lenguaje artístico** (`AB-06`) — *Art Director & Technical Art Director*

### Parte II — Color, Psicología, Paletas, Materiales y Superficies (Capítulos 7–11)

- **7. Dirección de color** (`AB-07`) — *Art Director & Lighting Lead*
- **8. Psicología del color** (`AB-08`) — *Art Director & UI Art Director*
- **9. Paletas cromáticas** (`AB-09`) — *Art Director & Environment Art Director*
- **10. Materiales principales** (`AB-10`) — *Technical Art Director & Material Lead*
- **11. Tratamiento de superficies** (`AB-11`) — *Material Lead & Environment Art Director*

### Parte III — Arquitectura Regional, Biomas y Geología (Capítulos 12–21)

- **12. Arquitectura general** (`AB-12`) — *Environment Art Director*
- **13. Arquitectura de Nueva Ceuta** (`AB-13`) — *Environment Art Director*
- **14. Arquitectura de Puerto Bahía** (`AB-14`) — *Environment Art Director*
- **15. Arquitectura de Gibraltar** (`AB-15`) — *Environment Art Director & Expansion Art Lead*
- **16. Zonas industriales** (`AB-16`) — *Environment Art Director*
- **17. Costa y playas** (`AB-17`) — *Environment Art Director & Terrain Lead*
- **18. Puertos** (`AB-18`) — *Environment Art Director*
- **19. Mar y agua** (`AB-19`) — *Technical Art Director & VFX Lead*
- **20. Vegetación** (`AB-20`) — *Environment Art Director & Foliage Artist*
- **21. Rocas y geología** (`AB-21`) — *Environment Art Director*

### Parte IV — Clima Visual, Ciclo Solar, Iluminación y Niebla (Capítulos 22–25)

- **22. Climatología visual** (`AB-22`) — *Lighting Lead & VFX Lead*
- **23. Ciclo día/noche** (`AB-23`) — *Lighting Lead & Technical Art Director*
- **24. Iluminación global** (`AB-24`) — *Lighting Lead & Technical Art Director*
- **25. Niebla y atmósfera** (`AB-25`) — *Lighting Lead & Technical Art Director*

### Parte V — Personajes, NPCs, Facciones y Vestimenta (Capítulos 26–29)

- **26. Personajes principales** (`AB-26`) — *Character Art Director*
- **27. NPC civiles** (`AB-27`) — *Character Art Director*
- **28. Facciones** (`AB-28`) — *Character Art Director & Principal Concept Artist*
- **29. Vestimenta** (`AB-29`) — *Character Art Director & Live Ops Art Lead*

### Parte VI — Armas, Vehículos, Embarcaciones, Interiores y Señalética (Capítulos 30–36)

- **30. Armas** (`AB-30`) — *Hard Surface Weapon Lead & VFX Lead*
- **31. Vehículos terrestres** (`AB-31`) — *Vehicle Art Lead & Technical Artist*
- **32. Embarcaciones** (`AB-32`) — *Vehicle Art Lead & Environment Art Director*
- **33. Objetos interactivos** (`AB-33`) — *Principal Concept Artist & UI Art Director*
- **34. Interiores** (`AB-34`) — *Environment Art Director & Lighting Lead*
- **35. Props** (`AB-35`) — *Environment & Props Lead*
- **36. Señalética** (`AB-36`) — *UI Art Director & Environment Art Director*

### Parte VII — UI Visual, Iconografía, Tipografía, Animación, VFX y Postprocesado (Capítulos 37–43)

- **37. UI visual** (`AB-37`) — *UI Art Director*
- **38. Iconografía** (`AB-38`) — *UI Art Director & Icon Artist*
- **39. Tipografía** (`AB-39`) — *UI Art Director*
- **40. Animaciones desde la perspectiva artística** (`AB-40`) — *Animation Director & Character Art Director*
- **41. VFX** (`AB-41`) — *VFX Art Director & Technical Art Director*
- **42. Partículas** (`AB-42`) — *VFX Lead & Technical Artist*
- **43. Postprocesado** (`AB-43`) — *Lighting Lead & Technical Art Director*

### Parte VIII — Renderizado Artístico, LOD, Optimización y Accesibilidad (Capítulos 44–47)

- **44. Renderizado artístico** (`AB-44`) — *Technical Art Director & Rendering Engineer*
- **45. LOD artístico** (`AB-45`) — *Technical Art Director & Environment Lead*
- **46. Optimización gráfica** (`AB-46`) — *Technical Art Director*
- **47. Accesibilidad visual** (`AB-47`) — *UI Art Director & Art Director*

### Parte IX — Riesgos Artísticos, Evolución 5 Años y Apéndices (Capítulos 48–50)

- **48. Riesgos artísticos** (`AB-48`) — *Art Director & Technical Art Director*
- **49. Evolución visual durante cinco años de Live Operations** (`AB-49`) — *Art Director & Creative Director*
- **50. Apéndices, glosario y referencias cruzadas** (`AB-50`) — *Art Director & Technical Art Director*

- **Apéndice A:** Matriz de Trazabilidad Bidireccional Completa (`AB-01..50` -> `GDB-XX` & `TB-XX`)
- **Apéndice B:** Matriz Maestra de Color y Calibración PBR (`60-30-10`)
- **Apéndice C:** Registro de Decisiones Artísticas (`ADR-ART-001` – `ADR-ART-008`)
- **Apéndice D:** Convenciones de Nomenclatura de Assets en Unity 6 LTS
- **Apéndice E:** Glosario Artístico Unificado

---

# Parte I: Visión, Filosofía, Identidad y Lenguaje

## 1. Visión artística (`AB-01`)

**Responsable:** Art Director & Creative Director · **Trazabilidad GDB:** GDB-01, GDB-02, GDB-07, GDB-08 · **Trazabilidad TB:** TB-01, TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, Narrative Bible · **Referencias Cruzadas:** AB-02, AB-03, AB-04, AB-06

### 1.1 Intención Artística
Definir el alma visual de PROJECT ESTRECHO: un mundo mediterráneo-atlántico contemporáneo azotado por la sal, el sol rasante y una crisis biológica silenciosa, donde la belleza natural de una costa viva convive con infraestructuras portuarias erosionadas y refugios improvisados.

### 1.2 Objetivos Visuales y Lenguaje Estético
- Lograr que cualquier fotograma del juego sea reconocible al instante como PROJECT ESTRECHO gracias a su luz blanca-dorada meridional, su arquitectura portuaria encalada e industrial y la presencia constante del mar y la bruma.
- Equilibrar crudeza realista y claridad lúdica para que la tensión de supervivencia nunca sacrifique la lectura rápida en PC, Tablet ni Teléfono móvil.
- Sustentar visualmente las 4 regiones iniciales y las 4 expansiones futuras (Gibraltar, Aeropuerto, Islas, Sierra) bajo un mismo ADN visual escalable.

**Lenguaje y principios estéticos:** Realismo estilizado contenido ("Grounded Stylized Realism"): proporciones anatómicas y arquitectónicas reales con simplificación intencionada de micro-ruido de alta frecuencia en texturas y siluetas limpias optimizadas para lectura a larga distancia y pantallas pequeñas.

```text
                  [SOL MERIDIONAL + MAR DEL ESTRECHO]
                                   |
      +----------------------------+----------------------------+
      v                            v                            v
[Naturaleza Mineral]       [Arquitectura Híbrida]      [Huella Humana]
(Caliza, pino, viento)    (Encalado + Hierro Portuario) (Refugios, faros, sal)
```

### 1.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido convertir el Estrecho en un páramo gris postapocalíptico genérico o en un escenario cyberpunk saturado de neones.
- **[OBLIGATORIO]** Toda localización debe narrar visualmente su historia anterior al colapso y cómo los supervivientes la han reutilizado después.
- **[OBLIGATORIO]** Toda decisión visual debe ser compatible con el escalado URP Forward+ de la Technical Bible (`TB-27`–`TB-30`).
- **[ESTÁNDAR]** Claridad de primer vistazo: a 50 metros en pantalla móvil de 6 pulgadas deben distinguirse inequívocamente cubierta usable, vehículo, puerta y amenaza.
- **[ESTÁNDAR]** Coherencia física PBR verificada bajo HDRI neutro antes de integrarse en escena.

### 1.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Un muelle de Puerto Bahía combina grúas pórtico oxidadas pintadas originalmente en amarillo industrial con barricadas de sacos de arena, redes de pesca tendidas y balizas ámbar de la Hermandad.
- **[EVITAR]** Sobre-saturar ruinas o ensuciar todo con manchas marrones uniformes destruyendo la luminosidad mediterránea característica.
- **[EVITAR]** Copiar literalmente monumentos reales con carteles identificativos reales en lugar de reinterpretar tipologías locales.

### 1.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** La visibilidad del horizonte marino y las líneas arquitectónicas sirven como orientación natural sin depender constantemente de flechas artificiales en pantalla (`GDB-09`).
- **Relación con Narrativa:** Refleja un mundo donde la civilización no ha desaparecido en cenizas, sino que resiste entre puertos fracturados y rutas estratégicas (`GDB-01`, `GDB-26`).
- **Limitaciones e Impacto Técnico (TB):** Todas las geometrías y materiales deben operar dentro de un único pipeline URP Forward+ compartido entre PC, Tablet y Móvil (`TB-01`, `TB-27`).

### 1.6 Criterios de Aprobación
- Validación de moodboard y vertical slice por Art Director y Creative Director.
- Comprobación de paridad visual en PC 1440p, iPad Pro y smartphone gama media.

---

## 2. Filosofía visual (`AB-02`)

**Responsable:** Art Director · **Trazabilidad GDB:** GDB-02, GDB-06, GDB-35 · **Trazabilidad TB:** TB-02, TB-27, TB-48 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-01, AB-06, AB-11, AB-47

### 2.1 Intención Artística
Establecer los diez mandamientos estéticos que resuelven cualquier dilema de producción artística: Credibilidad, Cohesión visual, Realismo estilizado, Legibilidad, Escalabilidad, Optimización, Consistencia, Identidad propia, Inmersión y Accesibilidad visual.

### 2.2 Objetivos Visuales y Lenguaje Estético
- Evitar la trampa del fotorrealismo ruidoso que colapsa en compresión móvil o impide distinguir enemigos.
- Garantizar que 40 artistas y 5 años de Live Operations produzcan piezas que parezcan esculpidas por una sola mente creativa.

**Lenguaje y principios estéticos:** Jerarquía visual por frecuencias: formas primarias grandes y contundentes (silueta), formas secundarias estructurales (volumen arquitectónico o equipamiento) y descanso visual en superficies limpias reservando el micro-detalle para bordes y puntos de desgaste.

### 2.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** La Legibilidad y el Gameplay vencen siempre al adorno superfluo: ningún efecto artístico ni sombra dramática puede ocultar un peligro letal o una ruta principal.
- **[OBLIGATORIO]** Cero estética "plástica" de tienda de assets: cada asset comercial o subcontratado debe repintarse y re-texturizarse bajo el shader y paleta de PROJECT ESTRECHO.
- **[OBLIGATORIO]** Accesibilidad visual nativa: nunca comunicar estados críticos solo por matiz de color (`AB-47`, `GDB-35`).
- **[ESTÁNDAR]** Regla 70/30 de detalle: al menos el 30% de cada asset o fachada funciona como área de descanso visual libre de ruido de normal map.
- **[ESTÁNDAR]** Proporción de contraste valor-luminancia mínimo 3:1 entre silueta interactiva y fondo arquitectónico medio.

### 2.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En una carretera costera, el asfalto tiene micro-textura suavizada mientras los grietas, bordes salinos y parches de reparación se concentran en los márgenes para no fatigar la vista al conducir.
- **[EVITAR]** Añadir suciedad grunge aleatoria a toda la textura al 100% de intensidad provocando vibración de píxeles (shimmering) en tablets y móviles.

### 2.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Reduce la fatiga visual en sesiones largas de exploración y combate, permitiendo detectar movimiento de IA entre cobertura con rapidez (`GDB-06`, `GDB-24`).
- **Relación con Narrativa:** La contención realista da peso emocional a los pequeños rastros de humanidad: una persiana subida a medias, un bote amarrado con mimo, un muro con marcas de tiza.
- **Limitaciones e Impacto Técnico (TB):** Alineado con `TB-02` y `TB-27`: materiales modulares compartidos (`SRP Batcher`) y presupuesto estricto de draw calls e instrucciones de shader.

### 2.6 Criterios de Aprobación
- Prueba de "escala de grises": si una escena o personaje sigue leyéndose con claridad tras quitar todo el color, cumple la filosofía visual.

---

## 3. Objetivos estéticos (`AB-03`)

**Responsable:** Art Director & Creative Director · **Trazabilidad GDB:** GDB-03, GDB-08, GDB-09, GDB-38 · **Trazabilidad TB:** TB-03, TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, Business Bible · **Referencias Cruzadas:** AB-01, AB-12, AB-23, AB-46

### 3.1 Intención Artística
Traducir la filosofía visual en metas artísticas verificables para el lanzamiento, las regiones base y el soporte multiplataforma durante 5 años.

### 3.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar a simple vista las 4 identidades geográficas principales (Puerto Bahía, Nueva Ceuta, Desguace/Industria y Cabo Negro/Costa) mediante siluetas de horizonte, temperatura lumínica y materiales dominantes.
- Hacer que el clima dinámico (`WeatherManager`) y el ciclo solar (`DayNightManager`) transformen radicalmente la atmósfera de una misma localización sin romper orientación.
- Mantener una transición visual armoniosa al escalar de PC Ultra a Móvil Base sin cambios abruptos de color ni desaparición de referencias geográficas.

**Lenguaje y principios estéticos:** Contraste estructurado entre luz atlántica fría en bruma matinal, sol cenital mediterráneo cálido-mineral y nocturnidad azul acero puntuada por faros, hogueras y balizas.

### 3.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cada sector POI (`world_sectors`) debe contar con al menos un hito vertical (Landmark) visible desde 800m+ para navegación orgánica.
- **[OBLIGATORIO]** Los objetivos estéticos de cosméticos premium (`Live Ops v1.2.5`) nunca pueden superar o distorsionar la estética contemporánea del mundo (prohibidas alas brillantes, auras mágicas o trajes futuristas).
- **[ESTÁNDAR]** Reconocimiento de POI en 2 segundos en capturas sin HUD.
- **[ESTÁNDAR]** Consistencia de exposición lumínica entre calidades Low/Medium/High dentro de +/- 10% de luminancia percibida.

### 3.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** El Faro de Cabo Negro proyecta un haz volumétrico en PC/Tablet y un cono aditivo ligero en Móvil, conservando exactamente el mismo ritmo visual de orientación desde cualquier playa.
- **[EVITAR]** Diseñar zonas interiores tan oscuras que obliguen a subir el brillo del monitor o rompan la visibilidad en pantallas móviles bajo luz exterior.

### 3.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Los landmarks orientan rutas de saqueo y extracción (`GDB-09`), mientras la diferenciación visual de zonas prepara psicológicamente al jugador para su nivel de riesgo (`GDB-08`).
- **Relación con Narrativa:** Cada objetivo estético refuerza la historia territorial de las tres facciones y la tensión fronteriza del Estrecho (`GDB-25`).
- **Limitaciones e Impacto Técnico (TB):** Cumplir simultáneamente budgets de `TB-28` (PC 60–144 FPS), `TB-29` (Tablet 60 FPS) y `TB-30` (Móvil 30–60 FPS).

### 3.6 Criterios de Aprobación
- Revisión en vivo del Vertical Slice comparando los tres Quality Tiers lado a lado.

---

## 4. Identidad visual de PROJECT ESTRECHO (`AB-04`)

**Responsable:** Art Director & Principal Concept Artist · **Trazabilidad GDB:** GDB-01, GDB-07, GDB-08 · **Trazabilidad TB:** TB-12, TB-13, TB-27 · **Afecta ante cambios:** Narrative Bible, Business Bible, PE-GDB-1.0 · **Referencias Cruzadas:** AB-05, AB-12, AB-13, AB-14, AB-15

### 4.1 Intención Artística
Cristalizar los elementos visuales únicos que diferencian PROJECT ESTRECHO de cualquier otro juego de supervivencia o mundo abierto en el mercado.

### 4.2 Objetivos Visuales y Lenguaje Estético
- Establecer el motivo visual rector: "Sal, Cal, Hierro y Faro" — superficies minerales blancas desgastadas por viento marino, acero portuario oxidado, agua profunda en movimiento y señales luminosas de ámbar.
- Crear una estética mediterránea contemporánea creíble: arquitectura en terrazas escalonadas, persianas metálicas o de madera turquesa/verde desvaído, azoteas con depósitos de agua, antenas y pérgolas improvisadas.

**Lenguaje y principios estéticos:** Síntesis entre arquitectura vernácula del sur mediterráneo, ingeniería marítima portuaria y estética táctica pragmática de supervivencia sin ornamentación exagerada.

### 4.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Evitar copiar rótulos reales, escudos oficiales ni edificios protegidos identificables de ciudades reales de España, Gibraltar o Marruecos.
- **[OBLIGATORIO]** Todo diseño inédito debe mantener proporciones creíbles de la década 2010–2026 adaptadas con soluciones artesanales de supervivencia.
- **[ESTÁNDAR]** Paleta de marca cohesionada con el UI (`#0B0D10` pizarra profunda + `#D97706` ámbar faro + `#E4DFD5` cal salina).
- **[ESTÁNDAR]** Presencia mínima de dos de los cuatro elementos identitarios ("Sal, Cal, Hierro, Faro") en toda escena exterior clave.

### 4.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En Nueva Ceuta, un edificio residencial encalado con balcones de hierro negro muestra un toldo beige rasgado por el Levante, placas solares desconectadas y una cuerda con ropa o lonas azules de refuerzo.
- **[EVITAR]** Introducir arquitectura centroeuropea (tejados empinados de pizarra, abetos nevados) o rascacielos americanos en la línea costera del Estrecho.

### 4.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Las azoteas planas transitables y balcones definen verticalidad táctica en tiroteos y rutas de parkour contenido (`GDB-10`).
- **Relación con Narrativa:** Construye una identidad geopolítica ficticia pero inmediatamente familiar para el jugador sin ofender ni imitar documentalmente (`GDB-08`).
- **Limitaciones e Impacto Técnico (TB):** Los módulos arquitectónicos identitarios deben ser reutilizables mediante sistemas de kits modulares y Trim Sheets (`TB-12`, `TB-13`).

### 4.6 Criterios de Aprobación
- Test de reconocimiento de marca ("Brand Blind Test") positivo por Dirección Creativa.

---

## 5. Influencias y referencias (`AB-05`)

**Responsable:** Art Director & Principal Concept Artist · **Trazabilidad GDB:** GDB-01, GDB-04, GDB-20 · **Trazabilidad TB:** TB-27, TB-46 · **Afecta ante cambios:** Narrative Bible, Art Bible Apéndices · **Referencias Cruzadas:** AB-01, AB-04, AB-07, AB-22

### 5.1 Intención Artística
Curar el marco de referencias visuales, cinematográficas, fotográficas y videolúdicas que inspiran la dirección artística sin caer en el plagio ni en mezclas incoherentes.

### 5.2 Objetivos Visuales y Lenguaje Estético
- Tomar de la fotografía documental mediterránea la dureza solar, las sombras azuladas frescas y la textura mineral de piedra y sal.
- Tomar de referentes AAA la legibilidad narrativa de escenarios reutilizados (Naughty Dog / The Division), la escala costera y clima atmosférico (Guerrilla / Ubisoft) y la limpieza táctil de UI (Remedy / Tarkov contenido).

**Lenguaje y principios estéticos:** Cinematografía naturalista con lentes anamórficas sutiles o esféricas nítidas (35mm–50mm), grano mínimo, contraste atmosférico real y ausencia de filtros estilizados extremos.

### 5.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Toda carpeta de referencia en concepto debe separar claramente: Referencia Real (material/arquitectura), Referencia Lumínica (hora/clima) y Referencia de Lectura Gameplay.
- **[OBLIGATORIO]** Prohibido usar conceptos generados por terceros o arte promocional de otros estudios dentro de materiales finales o builds internas.
- **[ESTÁNDAR]** Cada bioma y cada facción dispone de un Moodboard oficial de 1 hoja aprobado y versionado en el repositorio de arte.

### 5.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Para la luz de Temporal de Levante se referencia fotografía real de bruma marina sobre acantilados calizos combinada con la dispersión volumétrica de niebla de litoral.
- **[EVITAR]** Mezclar referencias de estética militar hiperoscura con playas caribeñas turquesas saturadas creando disonancia tonal.

### 5.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Unifica expectativas visuales entre diseñadores de niveles y artistas cuando discuten visibilidad y ritmo de escenario.
- **Relación con Narrativa:** Conecta el tono adulto, verosímil y tenso de las misiones principales y archivos de historia (`story_lore`).
- **Limitaciones e Impacto Técnico (TB):** Las referencias de postprocesado deben traducirse a operaciones ligeras compatibles con URP móvil (`TB-27`, `TB-30`, `AB-43`).

### 5.6 Criterios de Aprobación
- Aprobación de tablero de referencias al inicio de preproducción de cada región o expansión.

---

## 6. Lenguaje artístico (`AB-06`)

**Responsable:** Art Director & Technical Art Director · **Trazabilidad GDB:** GDB-05, GDB-10, GDB-17 · **Trazabilidad TB:** TB-16, TB-25, TB-27, TB-39 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-02, AB-11, AB-12, AB-35

### 6.1 Intención Artística
Definir la gramática formal (formas, proporciones, biseles, densidad de detalle y ritmo visual) que garantiza coherencia entre personajes, edificios, vehículos, props e interfaz.

### 6.2 Objetivos Visuales y Lenguaje Estético
- Aplicar una proporción estilizada sutil ("Heroic-Grounded Scale"): puertas 10–15% más anchas que en arquitectura real para facilitar fluidez de movimiento, cámara en tercera/primera persona y navegación de IA.
- Implementar el principio de bordes suavizados (bevels legibles) en props y arquitectura para capturar reflejos especulares naturales sin aliasing.

**Lenguaje y principios estéticos:** Geometría sólida con biseles consistentes (1.5–3 cm en props, 5–8 cm en hormigón arquitectónico), formas primarias robustas y transiciones claras entre materiales duros (metal/roca) y orgánicos (lona/madera/vegetación).

### 6.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todas las aberturas transitables (puertas, pasillos, portones) deben cumplir las métricas métricas de colisión definidas en `GDB-10` y `TB-16` (NavMesh agente humano estándar).
- **[OBLIGATORIO]** Prohibido usar aristas de 90 grados perfectamente afiladas en modelos hero o medios; todo borde exterior necesita bisel o normal baked.
- **[ESTÁNDAR]** Densidad uniforme de texels (Texel Density): 512 px/m para props cercanos/armas, 256 px/m para arquitectura estándar, 128 px/m para macro-terreno y rocas lejanas.

### 6.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Un contenedor marítimo estándar mantiene su proporción industrial reconocible pero sus nervaduras y cerraduras se modelan con profundidad ligeramente acentuada para captar la luz oblicua del amanecer en dispositivos móviles.
- **[EVITAR]** Mezclar assets con 1024 px/m junto a paredes de 64 px/m generando choque visual evidente en el mismo encuadre.

### 6.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Puertas ligeramente ampliadas y coberturas de altura estandarizada (1.1m media, 2.0m completa) garantizan combate predecible (`GDB-05`, `GDB-10`).
- **Relación con Narrativa:** Aporta tactilidad y credibilidad al mundo físico, evitando que el jugador perciba costuras artificiales de videojuego.
- **Limitaciones e Impacto Técnico (TB):** La densidad de texel y escala de biseles evita aliasing especular (specular fireflies) en resoluciones sub-HD de teléfonos móviles (`TB-30`).

### 6.6 Criterios de Aprobación
- Verificación automática mediante herramienta checkerboard de Texel Density y métrica de cápsula de jugador en greybox (`TB-39`).

---

# Parte II: Color, Psicología, Paletas, Materiales y Superficies

## 7. Dirección de color (`AB-07`)

**Responsable:** Art Director & Lighting Lead · **Trazabilidad GDB:** GDB-06, GDB-25, GDB-34, GDB-35 · **Trazabilidad TB:** TB-27, TB-30 · **Afecta ante cambios:** UI Art, PE-GDB-1.0, PE-TB-1.0 · **Referencias Cruzadas:** AB-08, AB-09, AB-24, AB-47

### 7.1 Intención Artística
Establecer el sistema jerárquico de color y valor (luminancia) del mundo de PROJECT ESTRECHO aplicando estrictamente la regla 60-30-10 para dirigir la atención del jugador sin ruido visual.

### 7.2 Objetivos Visuales y Lenguaje Estético
- Separar cromáticamente fondo/terreno (desaturado y estable), arquitectura/coberturas (saturación baja-media) y puntos de interacción/combate (saturación controlada y alto contraste de valor).
- Mantener estabilidad de color bajo diferentes condiciones climáticas (despejado, niebla, lluvia, temporal de Levante) y horas del día.

**Lenguaje y principios estéticos:** Gráfica tonal anclada en valores medios (Value 25%–78% en entorno) con reservas extremas de valor exclusivamente para fuentes de luz, espuma marina, faros e indicadores tácticos.

```text
[DISTRIBUCIÓN CROMÁTICA 60 - 30 - 10]
60% Dominante Mineral/Marino -> Piedra caliza, cal desvaída, azul Estrecho, arena seca
30% Estructural Portuario   -> Asfalto salino, hierro oxidado, madera lavada, verde olivo
10% Acento Táctico & Guía   -> Ámbar Faro, Azul Guardia, Rojo Alerta/Cartel, Botín usable
```

### 7.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Ningún material de arquitectura o suelo puede superar 45% de saturación HSV en su textura albedo base.
- **[OBLIGATORIO]** Los colores semánticos de facción (`#D97706` Hermandad, `#2563EB` Guardia, `#DC2626` Cartel/Hostil) se reservan para marcas identificables, brazaletes, faros, señalética y UI.
- **[ESTÁNDAR]** Calibración en espacio lineal (Linear Color Space) obligatorio en Unity 6 LTS (`TB-27`).
- **[ESTÁNDAR]** Comprobación periódica de histograma in-game evitando aplastamiento de negros (< 10 sRGB) o quemado de blancos (> 235 sRGB).

### 7.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En Puerto Bahía, los contenedores marítimos están decolorados por el sol y la sal (saturación 25-35%) para que el chaleco reflectante ámbar de un técnico o una caja de suministros médicos destaque al instante.
- **[EVITAR]** Pintar toda la vegetación y vehículos en colores saturados al 80–90% convirtiendo el mundo en una mezcla confusa donde el jugador no distingue amenazas ni botín.

### 7.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Mejora directamente el tiempo de reacción en combate PvP y Co-op al acelerar el escaneo visual de siluetas (`GDB-30`, `GDB-31`, `GDB-35`).
- **Relación con Narrativa:** La progresión de color acompaña el estado del territorio: zonas seguras de la Hermandad poseen tonos cálidos limpios; zonas del Cartel o infecciosas giran hacia fríos aceitosos y ocres apagados.
- **Limitaciones e Impacto Técnico (TB):** Las texturas comprimidas ASTC 6x6/8x8 en móviles sufren banding si los degradados suaves exceden ciertos saltos tonales; el dithering sutil o micro-grano controlado mitiga este defecto (`TB-30`).

### 7.6 Criterios de Aprobación
- Revisión con LUT neutro y comprobación de histograma por Lighting Artist y Art Director.

---

## 8. Psicología del color (`AB-08`)

**Responsable:** Art Director & UI Art Director · **Trazabilidad GDB:** GDB-06, GDB-11, GDB-25, GDB-35 · **Trazabilidad TB:** TB-27, TB-30 · **Afecta ante cambios:** Narrative Bible, UI/UX Design, PE-GDB-1.0 · **Referencias Cruzadas:** AB-07, AB-09, AB-28, AB-37, AB-47

### 8.1 Intención Artística
Utilizar el significado emocional y fisiológico del color para modular la tensión, la esperanza, la hostilidad y la orientación espacial del jugador sin necesidad de textos explicativos constantes.

### 8.2 Objetivos Visuales y Lenguaje Estético
- Asociar el Ámbar Cálido (`#D97706`) con refugio, fuego, comercio justo, Hermandad del Faro y orientación segura.
- Asociar el Azul Acero/Cobalto (`#2563EB` / `#16384B`) con autoridad fría, inmensidad del mar, noche y patrullas disciplinadas.
- Asociar el Verde Turbio contenido (`#4D7C4F`) con infección orgánica, humedad estancada y zonas de riesgo biológico.
- Asociar el Carmín/Terracota oscuro (`#DC2626`) con agresión, territorios del Cartel, advertencia y daño.

**Lenguaje y principios estéticos:** Codificación emocional coherente entre iluminación ambiental, vestimenta de facciones, VFX climáticos e iconografía del HUD.

### 8.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Nunca usar el mismo tono exacto para dos significados opuestos (ej. prohibido usar luces verdes brillantes en puertas seguras porque el verde turbio indica amenaza de esporas).
- **[OBLIGATORIO]** Toda señal psicológica de color debe ir acompañada de forma o icono distintivo para accesibilidad de daltonismo (`AB-47`).
- **[ESTÁNDAR]** Verificación de separación de matrices bajo simuladores de protanopía, deuteranopía y tritanopía.

### 8.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al entrar de noche en la playa bajo niebla azulada fría y divisar a 200 metros el resplandor cálido ámbar de una fogata o baliza de jugador, el jugador siente alivio inmediato antes de leer ningún marcador de mapa.
- **[EVITAR]** Usar luces rojas decorativas en zonas amigables generando falsa sensación de combate o alarma.

### 8.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Comunica peligro ambiental (esporas/infección `GDB-11`), territorios de facción (`GDB-25`) y puntos de descanso de forma intuitiva.
- **Relación con Narrativa:** Refuerza el arco emocional del jugador: del desamparo costero inicial a la calidez comunitaria de los enclaves reconstruidos.
- **Limitaciones e Impacto Técnico (TB):** Las luces de color semántico en móviles usan preferentemente emisivos horneados/shader ligero antes que luces puntuales en tiempo real costosas (`TB-30`).

### 8.6 Criterios de Aprobación
- Validación de intención emocional en playtest ciego preguntando a testers qué zona perciben como segura u hostil.

---

## 9. Paletas cromáticas (`AB-09`)

**Responsable:** Art Director & Environment Art Director · **Trazabilidad GDB:** GDB-08, GDB-25, GDB-38, GDB-40 · **Trazabilidad TB:** TB-15, TB-27, TB-40 · **Afecta ante cambios:** Business Bible, Live Ops v1.2.5, PE-TB-1.0 · **Referencias Cruzadas:** AB-07, AB-08, AB-13, AB-14, AB-15

### 9.1 Intención Artística
Documentar las paletas maestras calibradas por región, facción, clima e interfaz para impedir derivas cromáticas entre equipos internos y colaboradores externos.

### 9.2 Objetivos Visuales y Lenguaje Estético
- Proveer swatches cerrados para las regiones base (Nueva Ceuta, Puerto Bahía, Desguace Este, Cabo Negro) y directrices para expansiones (Gibraltar, Aeropuerto, Islas, Sierra).
- Garantizar armonía cromática global mediante temperaturas base compartidas.

**Lenguaje y principios estéticos:** Paletas de triada acotada por bioma: 2 tonos dominantes neutros-minerales + 1 acento regional moderado + 1 acento táctico compartido.

### 9.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todos los artistas de entorno deben muestrear colores base únicamente desde el Atlas de Paleta Oficial en Substance/Unity.
- **[OBLIGATORIO]** Prohibido introducir nuevos colores acento en cosméticos de tienda que entren en conflicto con alertas tácticas de combate.
- **[ESTÁNDAR]** Conformidad 100% con los rangos Albedo PBR definidos en la Matriz Oficial de Color (`ART_COLOR_MATRICES`).

### 9.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Paleta Nueva Ceuta: Cal Salina `#E4DFD5` (dominante) + Terracota tejado `#A05A3C` (estructural) + Carpintería Azul Lavado `#4E748A` + Baliza Ámbar `#D97706`.
- **[EJEMPLO]** Paleta Puerto Bahía: Hormigón Salitre `#7A8086` + Asfalto `#2B313A` + Óxido Ferroso `#8D492C` + Grúa Ocre Desgastado `#B48232`.
- **[EVITAR]** Usar valores sRGB copiados de fotografías reales sin corregir la exposición lumínica, haciendo que los blancos quemen el bloom en el motor.

### 9.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** El jugador reconoce en qué región del mapa se encuentra por la paleta dominante sin abrir el mapa (`GDB-08`, `GDB-09`).
- **Relación con Narrativa:** Expresa la historia económica y social de cada zona (civil residencial vs logística industrial vs enclave militar).
- **Limitaciones e Impacto Técnico (TB):** Paletas diseñadas para comprimir limpiamente en texturas BC7 (PC) y ASTC (iOS/Android) sin artefactos cromáticos severos (`TB-28`–`TB-30`).

### 9.6 Criterios de Aprobación
- Auditoría trimestral de escenas en motor mediante herramienta Color Checker.

---

## 10. Materiales principales (`AB-10`)

**Responsable:** Technical Art Director & Material Lead · **Trazabilidad GDB:** GDB-05, GDB-20 · **Trazabilidad TB:** TB-25, TB-27, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-11, AB-12, AB-22, AB-44, AB-46

### 10.1 Intención Artística
Definir la biblioteca PBR de materiales fundamentales del Estrecho (cal, caliza, hormigón marino, acero pintado/oxidado, madera salinizada, asfalto, vidrio sucio, lona y tejido táctico) con respuesta física consistente ante sol, lluvia y noche.

### 10.2 Objetivos Visuales y Lenguaje Estético
- Construir una librería de materiales maestros modulares en Substance Designer y Unity URP Shader Graph reutilizable en el 85% del mundo.
- Asegurar contraste material nítido entre dieléctricos mates (cal, tela, piedra) y metálicos/semihúmedos (cascos de barco, barandillas, asfalto bajo lluvia).

**Lenguaje y principios estéticos:** Fidelidad física calibrada: valores Metallic binarios (0 para dieléctricos, 1 para metales limpios) y Roughness rico en historia (huella de humedad, sal seca en parte inferior, pulido por roce en cantos).

### 10.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todo material arquitectónico debe soportar el parámetro global `_Wetness` y `_WindDust` controlado por `WeatherManager` (`TB-27`, `AB-22`).
- **[OBLIGATORIO]** Prohibido usar shaders pesados con teselación hardware o múltiples capas de refracción costosa en materiales estándar que deban correr en móviles (`TB-30`).
- **[ESTÁNDAR]** Empaquetado estricto de mapas ORM/MAS (AO / Roughness / Metallic / Height o Detail) en un único texture sample para minimizar ancho de banda GPU en móviles.
- **[ESTÁNDAR]** Albedo dentro de rango físico seguro: dieléctricos entre sRGB 35 y 225; metales reflectantes calibrados según tabla real.

### 10.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** El material maestro `M_Wall_Stucco_Coast` mezcla cal blanca arriba con un gradiente de humedad salina y musgo/salitre en el primer metro desde el suelo mediante vertex color RGBA.
- **[EVITAR]** Hacer el hormigón o la ropa con Metallic > 0.2 generando aspecto plástico grasiento bajo el sol del Estrecho.

### 10.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** La lectura física permite anticipar acústica e impacto de materiales: chapa metálica frente a muro de hormigón o madera penetrable (`GDB-05`, `TB-25`).
- **Relación con Narrativa:** El deterioro material comunica cuánto tiempo lleva abandonada una zona o si ha sido mantenida recientemente por una facción.
- **Limitaciones e Impacto Técnico (TB):** Límite de 3–4 texture samplers en shader estándar móvil para respetar presupuestos de relleno de píxeles (`Fillrate`) definidos en `TB-29` y `TB-30`.

### 10.6 Criterios de Aprobación
- Prueba en escena estándar de Look-Dev ("Material Calibration Ball + Wall Kit") en 3 horas del día y lluvia.

---

## 11. Tratamiento de superficies (`AB-11`)

**Responsable:** Material Lead & Environment Art Director · **Trazabilidad GDB:** GDB-09, GDB-10, GDB-17 · **Trazabilidad TB:** TB-27, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, Narrative Bible · **Referencias Cruzadas:** AB-06, AB-10, AB-12, AB-35

### 11.1 Intención Artística
Establecer las reglas de envejecimiento, erosión marina, suciedad direccional y variación superficial que evitan que el mundo abierto luzca repetitivo o sintético.

### 11.2 Objetivos Visuales y Lenguaje Estético
- Implementar la narrativa de superficie en capas: Base de fabricación -> Exposición solar/UV -> Corrosión salina/viento de Levante -> Uso humano o abandono biológico.
- Eliminar el tiling evidente en grandes muros, carreteras y acantilados mediante Trim Sheets, Decals proyectados y Vertex Blending.

**Lenguaje y principios estéticos:** Desgaste motivado y direccional: el óxido nace en tornillos, juntas y bordes inferiores; la pintura se descascarilla en caras expuestas al mar (Este/Sur); las huellas de manos y barro aparecen a altura humana (0.8–1.5m).

### 11.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cero desgaste aleatorio uniforme tipo "nube de ruido": toda mancha o rozadura debe responder a gravedad, agua de lluvia, viento o contacto.
- **[OBLIGATORIO]** En móviles y tablets, el micro-detalle de superficie se hornea inteligentemente en el normal/roughness del Trim Sheet evitando Detail Maps costosos en objetos lejanos.
- **[ESTÁNDAR]** Cualquier muro continuo de más de 8 metros debe romper repetición con mínimo 2 variaciones de vertex blend o decals integrados.

### 11.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Una farola portuaria muestra pintura azul lavada en su cara expuesta al mar, una junta oxidada en la base atornillada y pegatinas descoloridas o marca de facción a 1.6m del suelo.
- **[EVITAR]** Colocar grietas y manchas de sangre o suciedad flotando en el centro de paneles limpios sin relación estructural.

### 11.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Los rastros de roce en cornisas, escaleras y barro en pistas sirven como pistas sutiles de traversal y rutas transitadas por jugadores o IA (`GDB-09`, `GDB-10`).
- **Relación con Narrativa:** Las superficies narran eventos pasados sin texto: marcas de impacto en aduanas, hollín de incendios antiguos, reparaciones recientes con chapa remachada.
- **Limitaciones e Impacto Técnico (TB):** Uso controlado de Decals URP con fade por distancia agresivo en dispositivos móviles para no disparar el overdraw (`TB-30`).

### 11.6 Criterios de Aprobación
- Inspección en plano cercano (1m) y medio (15m) sin patrón visible de repetición ni ruido parpadeante.

---

# Parte III: Arquitectura Regional, Biomas y Geología

## 12. Arquitectura general (`AB-12`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-07, GDB-08, GDB-10, GDB-17 · **Trazabilidad TB:** TB-12, TB-16, TB-25, TB-27 · **Afecta ante cambios:** PE-TB-1.0, Level Design (GDB-08) · **Referencias Cruzadas:** AB-06, AB-13, AB-14, AB-15, AB-34

### 12.1 Intención Artística
Establecer el sistema modular arquitectónico de PROJECT ESTRECHO que permite construir barrios enteros, puertos, puestos avanzados y ruinas manteniendo coherencia estructural real, verticalidad jugable y bajo consumo de memoria Addressables.

### 12.2 Objetivos Visuales y Lenguaje Estético
- Unificar un kit arquitectónico sobre rejilla métrica de 4.0m × 4.0m × 3.2m de altura de planta compatible con navegación de cámara en interior y combate táctico.
- Integrar estética civil mediterránea, herencia militar costera e infraestructura industrial pesada mediante transiciones arquitectónicas lógicas.

**Lenguaje y principios estéticos:** Masas rectangulares encaladas o de hormigón armado sobre zócalos de piedra o mampostería, rematadas con cornisas simples, balcones metálicos ligeros, azoteas planas funcionales y celosías contra el sol.

```text
[Métrica Modular Arquitectura Estrecho]
Ancho módulo: 4.0m | Alto planta: 3.2m | Puerta: 1.4m × 2.3m | Cobertura: 1.1m / 2.0m
   +-------------------+  <-- Azotea plana con peto 1.1m (Cobertura + Vista Estrecho)
   |  Ventana 1.4x1.4  |  <-- Planta 1 (+3.2m) · Celosía / Balcón
   +-------------------+  <-- Zócalo piedra/salitre 0.9m + Puerta 1.4m
```

### 12.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todo edificio enterable debe usar paredes exteriores de grosor mínimo 0.30m para impedir clipping de cámara o armas en tercera persona.
- **[OBLIGATORIO]** Las azoteas transitables requieren petos de 1.05–1.15m que sirvan exactamente como cobertura media según `GDB-10`.
- **[OBLIGATORIO]** Prohibido crear edificios únicos monolíticos cuando puedan ensamblarse desde kits modulares + piezas hero puntuales.
- **[ESTÁNDAR]** Uso obligatorio de Trim Sheets arquitectónicos de 2048px para marcos, cornisas, persianas y bajantes.
- **[ESTÁNDAR]** Cada edificio terminado debe incluir su proxy HLOD pregenerado para streaming lejano (`TB-12`).

### 12.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Un bloque de tres plantas de pescadores combina 6 módulos repetidos de fachada con variación de persianas abiertas/cerradas, toldos instanciados y un rótulo de ferretería marítima.
- **[EVITAR]** Construir techos de 2.2m que hacen chocar la cámara de tercera persona o escaleras de 0.8m donde dos jugadores o NPCs quedan atascados.

### 12.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Las alturas homogéneas permiten calcular rápidamente granadas, líneas de tiro, escalada de cornisas y colocación de construcciones de jugador (`GDB-10`, `GDB-17`).
- **Relación con Narrativa:** La arquitectura narra capas históricas del Estrecho: baluartes de piedra antiguos absorbidos por puertos modernos y remendados tras la crisis.
- **Limitaciones e Impacto Técnico (TB):** Instancing GPU (`SRP Batcher`) y partición estricta en chunks 400×400m (`TB-12`, `TB-27`).

### 12.6 Criterios de Aprobación
- Walkthrough con cápsula de jugador y cámara en PC y Móvil comprobando líneas de visión y escaleras.

---

## 13. Arquitectura de Nueva Ceuta (`AB-13`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-08, GDB-25, GDB-29, GDB-38 · **Trazabilidad TB:** TB-12, TB-13, TB-29, TB-30, TB-38 · **Afecta ante cambios:** Live Ops v1.2.5, Narrative Bible, PE-TB-1.0 · **Referencias Cruzadas:** AB-04, AB-09, AB-12, AB-34, AB-36

### 13.1 Intención Artística
Dar a Nueva Ceuta una identidad visual de ciudad-puerto fronteriza del sur: densa, escalonada sobre la ladera hacia el mar, luminosa en sus calles encaladas y tensa por sus controles de aduana y barricadas de supervivencia.

### 13.2 Objetivos Visuales y Lenguaje Estético
- Lograr un contraste visual rico entre plazas soleadas abiertas, callejuelas sombreadas frescas con arcos y paseos marítimos fortificados.
- Evitar cualquier copia literal de edificios reales manteniendo la sensación auténtica de puerto norteafricano-mediterráneo moderno.

**Lenguaje y principios estéticos:** Fachadas escalonadas en cal cálida (`#E4DFD5`), carpintería turquesa/azul lavado y terracota desvaída, zócalos de piedra o azulejo geométrico erosionado, tendederos elevados y mercados callejeros reutilizados bajo lonas.

### 13.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Conservar corredores visuales hacia el agua o un faro guía en las avenidas principales para impedir desorientación dentro de la trama densa.
- **[OBLIGATORIO]** Durante eventos como el Carnaval de Nueva Ceuta (`Live Ops v1.2.5`), la arquitectura base debe exponer anclajes (`Sockets`) estandarizados para banderines, guirnaldas y farolillos sin modificar la geometría de colisión.
- **[ESTÁNDAR]** Diferenciación clara de tres sub-barrios: Frente Marítimo Comercial, Casco Antiguo Escalonado y Perímetro Aduanero.

### 13.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Una plaza interior de Nueva Ceuta presenta una fuente seca llena de sacos terreros, balcones con macetas marchitas, persianas metálicas medio grafiteadas con marcas de la Hermandad y toldos tensados que proyectan patrones nítidos de sombra.
- **[EVITAR]** Convertir Nueva Ceuta en una kasbah medieval fantasiosa ignorando la infraestructura contemporánea (aire acondicionado, cableado aéreo, vehículos modernos, aluminio).

### 13.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Callejones estrechos favorecen combate cercano (escopetas/subfusiles) y emboscadas tácticas mientras azoteas conectadas premian la exploración vertical (`GDB-08`, `GDB-09`).
- **Relación con Narrativa:** Nueva Ceuta representa el corazón civil, comercial y cultural superviviente del Estrecho.
- **Limitaciones e Impacto Técnico (TB):** La alta densidad urbana exige occlusion culling estricto (`Umbra`/Portals) y desactivación agresiva de props interiores a > 35m en móviles (`TB-12`, `TB-30`).

### 13.6 Criterios de Aprobación
- Prueba de framerate mínimo estable (30 FPS móvil / 60 FPS tablet-PC) recorriendo la plaza central con 12 NPCs y lluvia.

---

## 14. Arquitectura de Puerto Bahía (`AB-14`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-08, GDB-15, GDB-19, GDB-25, GDB-29 · **Trazabilidad TB:** TB-12, TB-24, TB-27, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, Live Ops v1.2.5 · **Referencias Cruzadas:** AB-12, AB-16, AB-18, AB-32, AB-36

### 14.1 Intención Artística
Transmitir la escala monumental, funcional y áspera del gran nodo logístico marítimo de PROJECT ESTRECHO, donde la ingeniería de carga pesada, los diques de hormigón y los muelles mercantes sirven ahora como centro neurálgico del comercio y de la Guardia del Estrecho.

### 14.2 Objetivos Visuales y Lenguaje Estético
- Dominar el horizonte con grúas pórtico de celosía roja/amarilla descolorida, hileras estratégicas de contenedores y naves portuarias de gran luz.
- Convertir Puerto Bahía en un punto focal inequívoco tanto desde tierra como navegando en embarcación (`GDB-19`).

**Lenguaje y principios estéticos:** Geometría ortogonal masiva, hormigón armado marcado por encofrado y mareas, acero estructural remachado, bolardos pesados, torres de control acristaladas con persianas blindadas y focos industriales.

### 14.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los contenedores marítimos respetan medidas reales estandarizadas (6.05m x 2.44m x 2.59m) y solo pueden tener interiores accesibles si usan variantes explícitas de puerta abierta sin z-fighting.
- **[OBLIGATORIO]** Las grúas de más de 25 metros forman parte de los Landmarks globales visibles desde el chunk vecino (`AB-03`).
- **[ESTÁNDAR]** Jerarquía visual de muelles numerados (`M-01` a `M-06`) legible a 80m mediante supergrafía pintada sobre hormigón (`AB-36`).

### 14.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** La Aduana Central de Puerto Bahía combina un edificio terminal acristalado de la década de 2010 reforzado con planchas soldadas de la Guardia, pasarelas metálicas exteriores y zonas seguras iluminadas en azul frío y ámbar comercial.
- **[EVITAR]** Colocar contenedores apilados en laberintos idénticos sin marcas numéricas, pasillos claros ni hitos altos que permitan orientarse.

### 14.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Centro neurálgico del comercio dinámico (`GDB-14`, `GDB-15`), atraque de embarcaciones (`GDB-19`) y Festival del Puerto (`GDB-29`).
- **Relación con Narrativa:** Simboliza la lucha por mantener abiertas las rutas de suministro entre ambas orillas del Estrecho.
- **Limitaciones e Impacto Técnico (TB):** Contenedores y vigas de grúas instanciados por GPU con un único Material + Palette LUT por vértice/UV para reducir 100 contenedores a 2–3 draw calls (`TB-27`, `TB-30`).

### 14.6 Criterios de Aprobación
- Validación de rutas de atraque naval, navegación de vehículos de carga y legibilidad nocturna de muelles.

---

## 15. Arquitectura de Gibraltar (`AB-15`)

**Responsable:** Environment Art Director & Expansion Art Lead · **Trazabilidad GDB:** GDB-08, GDB-29, GDB-40 · **Trazabilidad TB:** TB-11, TB-12, TB-46, TB-49 · **Afecta ante cambios:** Narrative Bible, Live Ops v1.2.5, PE-TB-1.0 · **Referencias Cruzadas:** AB-04, AB-12, AB-21, AB-49

### 15.1 Intención Artística
Definir la estética distintiva de la gran región/expansión del Peñón (`Live Ops v1.2.5`, `GDB-40`, `TB-46`): un promontorio calizo vertical único que combina fortificaciones históricas de piedra, red de túneles excavados en roca viva, enclave británico-mediterráneo de calles estrechas y zona de alta seguridad fronteriza.

### 15.2 Objetivos Visuales y Lenguaje Estético
- Crear una silueta natural e infraestructural inconfundible dominando el sector nordeste del mapa sin reproducir literalmente edificios o bases militares reales clasificadas.
- Diferenciar drásticamente tres estratos visuales: Base portuaria-fronteriza, Casco urbano en pendiente con cabinas/buzones reinterpretados y Red de Túneles y Baterías en la cumbre.

**Lenguaje y principios estéticos:** Dualidad entre piedra caliza monolítica horadada por el hombre, ladrillo/piedra militar decimonónica, arquitectura civil anglo-mediterránea compacta (balcones de madera oscura, toldos verdes/burdeos) y acero militar contemporáneo en compuertas de túnel.

### 15.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido copiar literalmente nombres reales de calles, regimientos o instalaciones militares sensibles reales.
- **[OBLIGATORIO]** Los túneles internos del Peñón deben compartir exactamente el sistema modular de streaming subterráneo especificado en `TB-46` y `TB-49`.
- **[ESTÁNDAR]** Transición lumínica controlada en bocas de túnel (Auto-Exposure calibrada para no cegar al salir al sol calizo).

### 15.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En una galería defensiva dentro de la roca, los arcos de mampostería antigua sostienen tuberías modernas de ventilación, focos de obra colgantes y blindajes improvisados con chatarra de radar.
- **[EVITAR]** Hacer los túneles largos, oscuros y monocromos sin variaciones geológicas ni puntos de referencia luminosos.

### 15.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Alberga la Operación Gibraltar (`GDB-29`), rutas de infiltración subterránea y combates verticales de largo alcance (`GDB-40`).
- **Relación con Narrativa:** Representa la llave geoestratégica disputada del Estrecho y guarda secretos del origen de la crisis.
- **Limitaciones e Impacto Técnico (TB):** Carga separada en cuadrantes Addressables independientes para no impactar memoria del juego base cuando el jugador no está en la zona (`TB-12`, `TB-46`).

### 15.6 Criterios de Aprobación
- Revisión conjunta Art Director + Narrative Lead + Expansion Technical Lead sobre silueta lejana y flujo interior-exterior.

---

## 16. Zonas industriales (`AB-16`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-08, GDB-16, GDB-24, GDB-25 · **Trazabilidad TB:** TB-16, TB-25, TB-27 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0 · **Referencias Cruzadas:** AB-10, AB-14, AB-33, AB-35

### 16.1 Intención Artística
Diseñar los enclaves productivos, refinerías menores, astilleros de reparación y el Desguace Este como espacios tensos ricos en siluetas mecánicas, chatarra recolectable legible y rutas asimétricas de sigilo o tiroteo.

### 16.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar visualmente las zonas industriales activas (mantenidas por facciones con generadores y luz fría) de las abandonadas (invadidas por herrumbre, charcos aceitosos y focos de esporas).
- Facilitar el reconocimiento inmediato de recursos crafteables (`chatarra`, `combustible`, `electrónica`) mediante composición visual.

**Lenguaje y principios estéticos:** Chapa ondulada oxidada, depósitos cilíndricos verticales con pasarelas perimetrales, tuberías codificadas por color industrial desvaído, pilas de neumáticos, carretillas varadas y manchas iridiscentes de aceite en hormigón agrietado.

### 16.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Las escaleras de servicio y pasarelas elevadas deben tener barandillas nítidas o huecos claramente señalizados si están rotas (`GDB-10`).
- **[OBLIGATORIO]** Todos los barriles explosivos o inflamables comparten inequívocamente el código visual de peligro naranja/carmín con bandas desgastadas (`AB-33`).
- **[ESTÁNDAR]** Siluetas recortadas contra el cielo evitando masas amorfas de chatarra donde la IA quede visualmente camuflada por completo.

### 16.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En el Desguace Este, montones escalonados de carrocerías prensadas forman cañones de cobertura táctica bajo una grúa magnética inmóvil, mientras una caseta iluminada marca la zona de saqueo de alto valor.
- **[EVITAR]** Llenar el suelo de cables sueltos y trozos de metal con colisión física que traban el movimiento del jugador o de los vehículos.

### 16.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Fuente primaria de materiales de construcción y crafteo (`GDB-16`, `GDB-17`) y terreno clásico de emboscadas del Cartel de la Bruma (`GDB-25`).
- **Relación con Narrativa:** Refleja el colapso de la cadena industrial y el reciclaje desesperado de maquinaria para sobrevivir.
- **Limitaciones e Impacto Técnico (TB):** Pilas de chatarra modeladas como bloques optimizados con colliders simplificados en caja (`TB-25`, `TB-45`).

### 16.6 Criterios de Aprobación
- Auditoría de colisiones de vehículos/jugador y contraste silueta-fondo contra infectados y saqueadores.

---

## 17. Costa y playas (`AB-17`)

**Responsable:** Environment Art Director & Terrain Lead · **Trazabilidad GDB:** GDB-07, GDB-09, GDB-18, GDB-19 · **Trazabilidad TB:** TB-12, TB-24, TB-27, TB-30 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-18, AB-19, AB-21, AB-32

### 17.1 Intención Artística
Convertir la transición entre tierra firme y el Estrecho en un ecosistema vivo de gran belleza y valor táctico: calas rocosas batidas por espuma, playas de arena tostada con dunas bajas, paseos deteriorados y restos arrastrados por la marea.

### 17.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar los tramos costeros: Playa de Tarifa/Oeste (amplia, ventosa, dunas y pasto marino), Calas de Cabo Negro (roca abrupta y escolleras) y Muelle/Varadero urbano.
- Hacer visualmente obvio dónde puede desembarcar una lancha y dónde existen escollos peligrosos para la navegación (`GDB-19`, `TB-24`).

**Lenguaje y principios estéticos:** Arena dorada-grisácea seca en zona alta transicionando por gradiente húmedo oscuro en la línea de rompiente, bandas de algas secas, cantos rodados, restos de madera blanqueada por la sal y hormigón de espigones cubierto de verdín en su base.

### 17.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** La línea de agua requiere banda húmeda dinámica con roughness reducido (0.12–0.22) que responda al vaivén de la marea y al clima.
- **[OBLIGATORIO]** Las rocas sumergidas o semi-sumergidas que dañen cascos de embarcaciones deben ser visibles bajo el agua clara somera o rodeadas de espuma de rompiente.
- **[ESTÁNDAR]** Transición suave terreno-roca mediante Triplanar/Height Blending sin cortes geométricos duros en la arena.

### 17.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al acercarse al varadero de Cabo Negro, la arena húmeda refleja el cielo crepuscular naranja mientras un bote semihundido, un farolillo atado a un poste y huellas de neumáticos 4x4 guían hacia tierra firme.
- **[EVITAR]** Arena de color amarillo chillón homogéneo o unión plana en línea recta entre terreno y plano de agua sin humedad ni espuma.

### 17.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Define zonas seguras de desembarco marítimo, visibilidad descubierta bajo fuego enemigo y rutas costeras de patrulla y fauna (`GDB-09`, `GDB-19`, `GDB-22`).
- **Relación con Narrativa:** La playa es frontera, punto de llegada y testigo constante de naufragios y contrabando nocturno.
- **Limitaciones e Impacto Técnico (TB):** Shader de costa con blending de 3–4 capas máximo en terreno móvil para mantener bajo coste de fragment shader (`TB-29`, `TB-30`).

### 17.6 Criterios de Aprobación
- Inspección de línea costera desde tierra, playa rasante y cámara de embarcación a 3 ángulos solares distintos.

---

## 18. Puertos (`AB-18`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-10, GDB-15, GDB-19, GDB-29 · **Trazabilidad TB:** TB-24, TB-25, TB-27 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0 · **Referencias Cruzadas:** AB-14, AB-17, AB-19, AB-32, AB-36

### 18.1 Intención Artística
Articular los puertos comerciales, pesqueros y deportivos del mapa como ecosistemas funcionales coherentes donde arquitectura, agua, embarcaciones, iluminación nocturna y vida social NPC confluyen.

### 18.2 Objetivos Visuales y Lenguaje Estético
- Distinguir claramente la tipología de cada puerto: Puerto pesquero artesanal (barcas pequeñas, redes, lonjas encaladas), Puerto comercial (grúas, muelles altos de hormigón) y Embarcadero clandestino (palafitos de madera y focos bajos).
- Garantizar señalización clara de atraque, surtidores de combustible naval y zonas de mercaderes.

**Lenguaje y principios estéticos:** Defensas de caucho negro colgadas de cantiles, norays de hierro con cabos trenzados, escalerillas metálicas oxidadas para subir desde el agua, cajas isotermas de plástico azul/blanco desgastado y luminarias altas con halo de humedad salina.

### 18.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todos los cantiles de muelle accesibles desde el agua deben incorporar escaleras visibles con marca amarilla/ámbar cada 30–40 metros para evitar jugadores atrapados nadando (`GDB-10`, `GDB-19`).
- **[OBLIGATORIO]** Las superficies de madera mojada de pantalanes deben diferenciarse cromática y especularmente del hormigón seco.
- **[ESTÁNDAR]** Animación sutil sincronizada de cabos, boyas y neumáticos flotantes en muelles activos (`TB-24`).

### 18.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En el Muelle Pesquero Sur, dos barcos amarrados oscilan suavemente junto a una lonja abierta donde un mercader de la Hermandad ilumina su mesa con una lámpara portátil colgante.
- **[EVITAR]** Poner muelles de hormigón de 4 metros de altura sin escalerillas de salida del agua ni defensas contra embarcaciones.

### 18.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Son puntos clave de repostaje, reparación de barcos, comercio y eventos mundiales (`GDB-15`, `GDB-19`, `GDB-29`).
- **Relación con Narrativa:** Constituyen los últimos vestigios de civilización organizada conectados por el agua.
- **Limitaciones e Impacto Técnico (TB):** Props repetitivos portuarios (norays, neumáticos, cajas, farolas) agrupados mediante Atlas compartido e instancing (`TB-27`, `TB-30`).

### 18.6 Criterios de Aprobación
- Prueba práctica de salto al agua y salida rápida por escalera más test de atraque con los dos tipos principales de embarcación.

---

## 19. Mar y agua (`AB-19`)

**Responsable:** Technical Art Director & VFX Lead · **Trazabilidad GDB:** GDB-19, GDB-20, GDB-29 · **Trazabilidad TB:** TB-24, TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-17, AB-22, AB-32, AB-41, AB-44

### 19.1 Intención Artística
Convertir el mar del Estrecho en un protagonista visual vivo y creíble que comunique inmediatamente fuerza del viento, profundidad, corrientes y hora del día en todas las plataformas.

### 19.2 Objetivos Visuales y Lenguaje Estético
- Lograr lectura inmediata de profundidad mediante absorción cromática: turquesa mineral somero en orilla -> azul verdoso medio -> azul Atlántico profundo (`#16384B`).
- Sincronizar visualmente altura de ola, crestas de espuma y reflectividad exactamente con `WeatherManager` y la simulación de flotabilidad de `VehicleManager` (`TB-24`).

**Lenguaje y principios estéticos:** Superficie marina realista con olas Gerstner estilizadas/direccionales, espuma blanca nacarada en crestas durante Temporal de Levante, destellos especulares solares nítidos (sun glitter) y estelas persistentes tras las quillas.

### 19.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Las alturas visuales de las olas en el Vertex Shader deben compartir exactamente la misma función matemática o tabla de fases que la física de flotación en `VehicleManager` (`TB-24`), evitando barcos flotando en el aire.
- **[OBLIGATORIO]** Prohibido usar aguas opacas planas tipo "espejo azul sólido" en ningún Tier; incluso Móvil Low conserva variación normal dual y espuma costera.
- **[ESTÁNDAR]** PC/Tablet High: refracción de fondo somero + reflejos planares/SSR + espuma dinámica y cáusticas someras. Móvil: fresnel calibrado + lookup de profundidad precalculado + espuma de contacto por vértice/profundidad.

### 19.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Cuando se activa el Evento Mundial `Temporal de Levante`, el mar oscurece hacia gris-azul pizarra, duplica la frecuencia de olas desde el Este y genera espuma arrastrada que salpica el parabrisas de la cámara en embarcación.
- **[EVITAR]** Agua tropical cristalina de piscina en medio de un temporal del Estrecho o estelas rectangulares opacas sin transparencia suave.

### 19.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Permite al navegante leer la dirección y severidad del oleaje antes de zarpar y detectar bancos de arena poco profundos a simple vista (`GDB-19`, `GDB-20`).
- **Relación con Narrativa:** El Estrecho es la fuerza indomable que separa y une las facciones; su estado visual marca el pulso dramático de cada travesía.
- **Limitaciones e Impacto Técnico (TB):** Presupuesto estricto de shader de agua móvil sin pases extra de cámara (`GrabPass` prohibido en móviles; usar mapa de profundidad ligera o gradiente pre-horneado `TB-30`).

### 19.6 Criterios de Aprobación
- Sincronización visual-física probada con lancha navegando a máxima velocidad en calma y en tormenta sobre PC y smartphone.

---

## 20. Vegetación (`AB-20`)

**Responsable:** Environment Art Director & Foliage Artist · **Trazabilidad GDB:** GDB-07, GDB-11, GDB-20, GDB-22 · **Trazabilidad TB:** TB-12, TB-27, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-09, AB-21, AB-22, AB-45, AB-46

### 20.1 Intención Artística
Representar fielmente la flora resiliente del Estrecho (pinos piñoneros inclinados por el viento, acebuches/olivos silvestres, palmitos, adelfas, juncos costeros y matorral bajo mediterráneo) aportando cobertura táctica orgánica y vida al paisaje.

### 20.2 Objetivos Visuales y Lenguaje Estético
- Reproducir el crecimiento inclinado característico de los árboles expuestos al viento de Levante en cabos y playas.
- Mantener una paleta verde-olivo y grisácea natural (`#5E6B4D`) con hojas secas doradas que armonice con la caliza y la arena.

**Lenguaje y principios estéticos:** Copas abiertas con espacios negativos de cielo visible entre ramas (siluetas aireadas de pino mediterráneo), troncos retorcidos de corteza estriada y matorrales densos bajos de altura táctica consistente.

### 20.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los arbustos de ocultación táctica deben tener densidad suficiente para ocultar a un jugador agachado sin bloquear completamente su propia visión hacia fuera en primera/tercera persona (`GDB-05`, `GDB-24`).
- **[OBLIGATORIO]** Toda vegetación dinámica reacciona al vector y fuerza de viento global de `WeatherManager` mediante Vertex Wind Animation ligero.
- **[ESTÁNDAR]** Overdraw controlado: cortar alfa (Alpha Clip) con geometría ajustada a la silueta de las ramas (evitar grandes planos rectangulares con 80% de píxeles transparentes).
- **[ESTÁNDAR]** Billboards o impostores octaedrales obligatorios en LOD3+ para bosques lejanos de La Sierra y Cabo Negro (`AB-45`).

### 20.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En las colinas sobre Cabo Negro, grupos de pinos inclinados hacia el Oeste dejan pasar haces de sol dorado sobre matorrales de romero y jaras secas donde merodean ciervos y lobos.
- **[EVITAR]** Plantar robles centroeuropeos de copa verde neón o palmeras tropicales de resort en zonas rurales mediterráneas.

### 20.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Define zonas de sigilo natural, fuentes de madera recolectable y camuflaje de fauna salvaje (`GDB-11`, `GDB-22`, `GDB-24`).
- **Relación con Narrativa:** La naturaleza tenaz reclamando bordes de carreteras y descampados simboliza la resiliencia del mundo más allá del conflicto humano.
- **Limitaciones e Impacto Técnico (TB):** Cero transparencias alpha-blended en follaje; usar únicamente Alpha Cutout en PC/Tablet y geometría simplificada sin cutout excesivo en Móvil Low (`TB-29`, `TB-30`).

### 20.6 Criterios de Aprobación
- Validación de GPU Overdraw View en Unity y prueba de sigilo frente a IA/jugadores en arbustos estándar.

---

## 21. Rocas y geología (`AB-21`)

**Responsable:** Environment Art Director · **Trazabilidad GDB:** GDB-07, GDB-09, GDB-10, GDB-40 · **Trazabilidad TB:** TB-16, TB-25, TB-27, TB-30 · **Afecta ante cambios:** PE-TB-1.0, Level Design · **Referencias Cruzadas:** AB-11, AB-15, AB-17, AB-20

### 21.1 Intención Artística
Establecer la estructura geológica creíble de acantilados calizos estratificados, bloques de escollera y afloramientos rocosos que moldean el relieve, sirven de cobertura dura en combate y delimitan las fronteras naturales del mundo.

### 21.2 Objetivos Visuales y Lenguaje Estético
- Representar estratos calizos claros fracturados, pizarras oscuras húmedas en zona intermareal y granito/caliza rugosa de sierra.
- Permitir rotación y escalado inteligente de un kit compacto de rocas manteniendo densidad de detalle constante mediante proyección triplanar o shader world-space.

**Lenguaje y principios estéticos:** Planos fracturados angulares con líneas de sedimentación horizontales o inclinadas (estratos del Estrecho), cavidades erosionadas por viento/sal y transiciones verdes/oscuras en zonas de sombra o marea.

### 21.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Las rocas usadas como cobertura de combate deben coincidir con precisión razonable con su malla de colisión para evitar balas bloqueadas por aire invisible (`TB-25`).
- **[OBLIGATORIO]** Toda pendiente rocosa no escalable (> 48°) debe mostrar visualmente inclinación escarpada inequívoca para no frustrar al jugador intentando subir (`GDB-10`).
- **[ESTÁNDAR]** Kit maestro de 8–12 formaciones base (Macro Cliff, Medium Boulder, Coastal Shelf, Scatter Rocks) cubriendo el 90% de necesidades geológicas.

### 21.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Los acantilados de Cabo Negro muestran bandas de caliza gris-ocre horizontal coronadas por matorral seco arriba y una franja basal negra mojada batida por las olas.
- **[EVITAR]** Escalar una roca pequeña 10 veces creando píxeles borrosos gigantes y colisiones poligonales gigantescas sin detalle.

### 21.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Crea puntos elevados de francotirador, cobertura indestructible en playas abiertas y barreras naturales legibles (`GDB-09`, `GDB-10`).
- **Relación con Narrativa:** Ancla el Estrecho en una historia tectónica real, especialmente crítica en el Peñón de Gibraltar y La Sierra.
- **Limitaciones e Impacto Técnico (TB):** World-aligned detail normal opcional en PC/Tablet; baking limpio en Trim/Unique atlas en Móvil para evitar triple muestreo triplanar por píxel (`TB-30`).

### 21.6 Criterios de Aprobación
- Comprobación de pendientes transitables vs no transitables con overlay de NavMesh y test de cobertura de disparo.

---

# Parte IV: Clima Visual, Ciclo Solar, Iluminación y Niebla

## 22. Climatología visual (`AB-22`)

**Responsable:** Lighting Lead & VFX Lead · **Trazabilidad GDB:** GDB-11, GDB-20, GDB-29 · **Trazabilidad TB:** TB-10, TB-27, TB-29, TB-30, TB-38 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, Audio Design · **Referencias Cruzadas:** AB-10, AB-19, AB-23, AB-25, AB-41

### 22.1 Intención Artística
Traducir visualmente los estados climáticos de `WeatherManager` (`CLEAR`, `OVERCAST`, `FOG`, `RAIN`, `STORM` y `Temporal de Levante`) en transformaciones atmosféricas tangibles que alteran luz, materiales, agua, sonido percibido y estrategia del jugador.

### 22.2 Objetivos Visuales y Lenguaje Estético
- Asegurar transiciones suaves y creíbles entre estados climáticos sin saltos bruscos de iluminación o aparición repentina de gotas.
- Mantener legibilidad mínima jugable incluso en el punto álgido de niebla o tormenta nocturna.

**Lenguaje y principios estéticos:** Cada clima posee su firma visual integral: `CLEAR` (sombras nítidas, brisa suave), `FOG` (corte atmosférico suave, halos en luces), `RAIN` (superficies brillantes `_Wetness`, cortinas de lluvia y ondas en charcos), `STORM/Levante` (cielo plomizo dinámico, viento racheado en árboles, aerosol salino y relámpagos breves).

```text
[WeatherManager (weather:changed)] --> [AtmosphereController]
   |-- Skybox & Cloud Density      |-- Material _Wetness & Puddles
   |-- Directional Wind Vector     |-- Fog Distance & Scattering
   |-- Rain/Spray Particle Emitter |-- Post-Process Exposure & LUT
```

### 22.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Durante `FOG` o `STORM`, los faros, fogatas, linternas y ojos/indicadores de amenazas deben ajustar su emisión para conservar distancia justa de reacción según `GDB-20`.
- **[OBLIGATORIO]** En móviles (`TB-30`), los charcos dinámicos usan mapas de rugosidad pre-empaquetados y reflejos cubemap locales en vez de SSR en tiempo real.
- **[ESTÁNDAR]** Interpolación continua de parámetros durante 15–45 segundos reales sin pops de sombras ni cambios bruscos de color del cielo.

### 22.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al comenzar la lluvia sobre Puerto Bahía, primero se oscurecen las nubes, luego las losas del muelle ganan brillo especular gradualmente en 12 segundos y finalmente aparecen salpicaduras en superficies horizontales expuestas al cielo (excluidas bajo tejados).
- **[EVITAR]** Hacer llover dentro de edificios cerrados por no comprobar máscaras de oclusión o zonas de techo.

### 22.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** El clima modifica sigilo, visibilidad, enfriamiento térmico (`GDB-11`, `GDB-20`) y señaliza visualmente Eventos Mundiales (`GDB-29`, `TB-38`).
- **Relación con Narrativa:** El viento de Levante y las tormentas refuerzan la sensación de aislamiento marítimo y lucha contra los elementos.
- **Limitaciones e Impacto Técnico (TB):** Máscara de lluvia superior (Top-Down Rain Occlusion Map o volúmenes interiores) obligatoria y barata en CPU/GPU (`TB-27`, `TB-30`).

### 22.6 Criterios de Aprobación
- Grabación de transición completa 4 estados en ciclo acelerado verificada en PC y smartphone sin caídas > 2ms.

---

## 23. Ciclo día/noche (`AB-23`)

**Responsable:** Lighting Lead & Technical Art Director · **Trazabilidad GDB:** GDB-21, GDB-24, GDB-35 · **Trazabilidad TB:** TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-07, AB-22, AB-24, AB-25, AB-43

### 23.1 Intención Artística
Coreografiar visualmente las 24 horas del ciclo de `DayNightManager` (`DAWN`, `DAY`, `DUSK`, `NIGHT`) para que cada tramo horario ofrezca belleza propia, variedad atmosférica y consecuencias tácticas reales.

### 23.2 Objetivos Visuales y Lenguaje Estético
- Evitar noches completamente negras injugables: la noche mediterránea costera mantiene una luminancia azulada lunar/estelar legible (Moonlight Rig) contrastada con zonas de sombra profunda y puntos cálidos artificiales.
- Aprovechar Amanecer y Atardecer sobre el Estrecho como los momentos de máxima firma artística del juego (oro rasante vs horizonte violáceo-azul).

**Lenguaje y principios estéticos:** Curvas de iluminación horarias basadas en ángulos solares reales de latitud ~36°N: Amanecer rosado-ámbar limpio, Mediodía claro de contraste alto, Atardecer cobrizo largo sobre el mar y Noche azul marino plateada.

### 23.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** La visibilidad mínima nocturna sin linterna en exterior abierto debe permitir distinguir la silueta de un muro o acantilado a 25 metros en pantalla móvil con brillo al 60%.
- **[OBLIGATORIO]** Toda luminaria urbana, faro, ventana de edificio activo o faro de vehículo se enciende escalonadamente en `DUSK` con ligera aleatoriedad temporal (no todas en el mismo milisegundo).
- **[ESTÁNDAR]** Calibración horaria mediante keyframes cada 2 horas de reloj de juego (12 estados interpolados suavemente sin saltos de sombras).

### 23.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** A las 19:40 (`DUSK`), el sol cae detrás de los montes del oeste bañando en naranja las fachadas blancas de Nueva Ceuta mientras el faro de Cabo Negro comienza a girar y las balizas portuarias se encienden progresivamente.
- **[EVITAR]** Dejar la luz direccional del sol proyectando sombras invertidas desde debajo del horizonte durante la noche o cortar el ciclo en negro absoluto en interiores.

### 23.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** La noche transforma la relación riesgo-recompensa: obliga a elegir entre sigilo oscuro o delatar posición con linternas/fogatas (`GDB-21`, `GDB-24`).
- **Relación con Narrativa:** Marca el ritmo cotidiano de patrullas de la Guardia, relevos en puertos y activación nocturna de infectados.
- **Limitaciones e Impacto Técnico (TB):** En `TB-27`/`TB-30`, solo existe 1 luz direccional activa con sombras a la vez (Sol de día, Luna de noche), evitando el cruce simultáneo de dos shadow maps costosos.

### 23.6 Criterios de Aprobación
- Inspección completa de las 12 franjas horarias en PC, Tablet OLED y Móvil LCD.

---

## 24. Iluminación global (`AB-24`)

**Responsable:** Lighting Lead & Technical Art Director · **Trazabilidad GDB:** GDB-06, GDB-21, GDB-35 · **Trazabilidad TB:** TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-22, AB-23, AB-25, AB-34, AB-44

### 24.1 Intención Artística
Combinar luz directa solar/lunar con rebote indirecto cálido realista en fachadas e interiores para que las sombras nunca parezcan manchas negras muertas y el mundo respire profundidad espacial.

### 24.2 Objetivos Visuales y Lenguaje Estético
- Lograr que la luz del sol rebotada en piedra caliza y arena ilumine suavemente los techos de soportales y habitaciones cercanas a ventanas.
- Mantener una transición fluida entre iluminación exterior abierta e interiores semioscuros sin flicker.

**Lenguaje y principios estéticos:** Iluminación directa de contraste limpio combinada con luz ambiental de rebote rica en color: sombras exteriores tintadas de azul cielo, sombras interiores tintadas de ocre cálido o polvo iluminado.

### 24.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Como PROJECT ESTRECHO tiene ciclo día/noche continuo, la iluminación estática horneada pura no debe congelar sombras solares falsas; usar Adaptive Probe Volumes (APV) en Unity 6 LTS para GI indirecta dinámica o Sky/Ground Ambient Probes ligeras en Móvil.
- **[OBLIGATORIO]** Límite estricto de luces puntuales activas proyectando sombras en tiempo real simultáneamente: máx. 4 en PC High, 2 en Tablet, 0–1 (solo linterna/evento hero) en Móvil (`TB-28`–`TB-30`).
- **[ESTÁNDAR]** Relación Albedo + Lightmap/Probe sin costuras oscuras entre objetos estáticos y personajes dinámicos.

### 24.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En un almacén con portón entreabierto al mediodía, un haz de luz entra por el umbral e ilumina el suelo de hormigón cuyo rebote cálido baña suavemente la parte inferior de las estanterías interiores permitiendo leer cajas sin encender linterna.
- **[EVITAR]** Colocar 25 luces puntuales reales sin límite de rango dentro de un campamento derribando los FPS a 12 en tablets.

### 24.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** La lectura correcta de claroscuros en portales y ventanas evita muertes injustas por enemigos invisibles en umbrales (`GDB-06`, `GDB-35`).
- **Relación con Narrativa:** La calidez de una estancia iluminada por velas o bombillas conectadas a batería crea intimidad frente a la vastedad hostil del exterior.
- **Limitaciones e Impacto Técnico (TB):** URP Forward+ (`TB-27`, `ADR-001`) agrupa eficientemente luces no sombreadas (clusters), mientras que `Adaptive Probe Volumes` se escalan según `QualityTier` (`TB-28`–`TB-30`).

### 24.6 Criterios de Aprobación
- Revisión con vista Lighting Only y Overdraw/Light Count en escenas críticas (Puerto Bahía y Nueva Ceuta).

---

## 25. Niebla y atmósfera (`AB-25`)

**Responsable:** Lighting Lead & Technical Art Director · **Trazabilidad GDB:** GDB-07, GDB-09, GDB-20, GDB-25 · **Trazabilidad TB:** TB-12, TB-27, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-19, AB-22, AB-23, AB-24, AB-43

### 25.1 Intención Artística
Utilizar la dispersión atmosférica y la niebla marina estratificada como herramientas esenciales de escala, profundidad espacial, separación de planos y ocultación elegante de límites de streaming.

### 25.2 Objetivos Visuales y Lenguaje Estético
- Establecer 3 planos de profundidad claros: Primer plano nítido (0–40m), Plano medio con bruma salina sutil (40–250m) y Horizonte atmosférico azulado (> 250m) que suaviza los HLODs.
- Crear bancos locales de niebla baja en muelles, marismas y amaneceres sobre el mar.

**Lenguaje y principios estéticos:** Perspectiva aérea naturalista ("Aerial Perspective"): conforme los objetos se alejan pierden contraste de sombra y adquieren suavemente el tono del horizonte sin desaparecer de golpe tras una cortina gris.

### 25.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Usar Height Fog (niebla exponencial combinada con altura sobre el nivel del mar) para que las cumbres y el Peñón asomen sobre la bruma baja marina.
- **[OBLIGATORIO]** Durante clima `FOG`, nunca reducir la visibilidad táctica por debajo de 18 metros para no impedir el combate cuerpo a cuerpo o la conducción básica (`GDB-18`, `GDB-20`).
- **[ESTÁNDAR]** En PC/Tablet High: soporte opcional de Volumetric Fog para haces de faros, linternas y luz entrando en almacenes. En Móvil: Height Fog analítico en shader + planos de bruma suave pre-atenuados.

### 25.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al amanecer en la carretera costera, una lengua de niebla marina blanca cubre los primeros 2 metros sobre el mar y los muelles mientras la luz dorada del sol recorta limpiamente la silueta de las grúas de Puerto Bahía por encima.
- **[EVITAR]** Configurar una niebla lineal tan densa y plana que aplana toda la escena convirtiendo el mar y el cielo en un mismo color uniforme.

### 25.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Modifica el rango efectivo de detección y francotiradores de forma justa e inmersiva (`GDB-20`, `GDB-24`, `GDB-31`).
- **Relación con Narrativa:** La "bruma del Estrecho" da nombre a una de las tres facciones y simboliza el misterio e incertidumbre fronteriza.
- **Limitaciones e Impacto Técnico (TB):** La niebla atmosférica debe enmascarar suavemente la distancia de recorte de chunks HLOD en móviles (`TB-12`, `TB-30`) sin crear una línea de corte visible.

### 25.6 Criterios de Aprobación
- Prueba de visibilidad de cámara en vuelo rasante y altura de faro durante estados Clear, Fog y Storm.

---

# Parte V: Personajes, NPCs, Facciones y Vestimenta

## 26. Personajes principales (`AB-26`)

**Responsable:** Character Art Director · **Trazabilidad GDB:** GDB-11, GDB-12, GDB-13, GDB-30, GDB-31 · **Trazabilidad TB:** TB-19, TB-25, TB-26, TB-30 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0, Business Bible (Cosméticos) · **Referencias Cruzadas:** AB-27, AB-28, AB-29, AB-40

### 26.1 Intención Artística
Diseñar a los avatares de jugadores y protagonistas clave de la historia con proporciones verosímiles, rostros expresivos y siluetas tácticas adaptables que reflejen su equipo real en el mundo (`InventoryManager`) sin perder coherencia identitaria.

### 26.2 Objetivos Visuales y Lenguaje Estético
- Garantizar que mochila equipada, chaleco, arma primaria en espalda/manos y herida/estado metabólico se perciban orgánicamente sobre el modelo del personaje.
- Mantener una silueta humana ágil y reconocible a 80m frente a la silueta encorvada de infectados y NPCs civiles.

**Lenguaje y principios estéticos:** Anatomía realista de complexión funcional (1.76m promedio), rasgos faciales mediterráneos-atlánticos variados sin idealización plástica ni exageración caricaturesca, piel con micro-detalle de sol/sal y textiles con peso real.

### 26.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todos los personajes jugables y cosméticos (`Live Ops v1.2.5`) comparten exactamente el mismo esqueleto humanoide (`Humanoid Rig`) y volumen de hitbox de `TB-25`/`TB-26` para impedir ventajas competitivas por tamaño.
- **[OBLIGATORIO]** Prohibido añadir capas largas sueltas con física pesada que atraviesen vehículos o tapen la silueta del arma en tercera persona.
- **[ESTÁNDAR]** Presupuesto poligonal PC/Tablet: 35k–55k triángulos (LOD0 completo) incluyendo equipo; Móvil: 18k–25k triángulos (LOD1 como máximo detalle local).
- **[ESTÁNDAR]** Rig facial blendshapes estándar (mínimo 24 poses clave) para diálogos y chat de proximidad (movimiento de boca sincronizado al nivel de voz `AB-40`).

### 26.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Cuando el jugador equipa la Mochila Expedición, su perfil dorsal cambia claramente respecto al operador ligero sin mochila, pero su hitbox de torso en servidor permanece invariable según `ADR-003`.
- **[EVITAR]** Ojos demasiado oscuros sin reflejo corneal o piel uniforme cérea por ausencia de mapa de Subsurface Scattering (SSS).

### 26.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Permite identificar rápidamente qué equipamiento lleva otro jugador en PvP/Co-op antes de entablar contacto (`GDB-12`, `GDB-13`, `GDB-30`, `GDB-31`).
- **Relación con Narrativa:** Los rasgos marcados por el sol del Estrecho, cicatrices discretas y equipo reutilizado comunican veteranía y supervivencia.
- **Limitaciones e Impacto Técnico (TB):** Máximo 4 huesos influyendo por vértice (`4-Bone Skinning`) para compatibilidad de GPU Skinning en móviles y límite de 3–4 materiales por personaje ensamblado mediante Texture Atlasing (`TB-26`, `TB-30`).

### 26.6 Criterios de Aprobación
- Test de cámara en hombro (tercera persona), primera persona (brazos/manos) y retrato de inventario sin clipping en poses extremas.

---

## 27. NPC civiles (`AB-27`)

**Responsable:** Character Art Director · **Trazabilidad GDB:** GDB-15, GDB-23, GDB-26, GDB-27 · **Trazabilidad TB:** TB-17, TB-26, TB-30 · **Afecta ante cambios:** Narrative Bible, PE-TB-1.0 · **Referencias Cruzadas:** AB-26, AB-28, AB-29, AB-40

### 27.1 Intención Artística
Poblar puertos, mercados y refugios con civiles, pescadores, mecánicos, médicos y refugiados creíbles, con gran variedad modular combinatoria que evite clones evidentes en plazas concurridas.

### 27.2 Objetivos Visuales y Lenguaje Estético
- Representar oficios identificables de inmediato: chubasqueros amarillos/azules de pescador, batas manchadas de médico de campo, monos de mecánico portuario y ropas cotidianas adaptadas.
- Mantener siluetas claramente no combatientes (postura erguida relajada, ausencia de cascos tácticos pesados o armas largas desenfundadas) para distinguirlos al instante de amenazas.

**Lenguaje y principios estéticos:** Sistema modular de partes intercambiables (Cabeza/Pelo + Torso + Pantalón + Complemento de oficio como delantal, gorra o bolsa lateral) con variaciones de tono por Shader Tint.

### 27.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los NPCs mercaderes e importantes de misiones (`QuestManager`) incorporan un detalle visual único (chaleco con insignias, sombrero característico, portapapeles o lámpara de mesa propia) para facilitar su localización sin icono gigante.
- **[OBLIGATORIO]** Nunca reutilizar exactamente la misma combinación de cara + ropa + color en un radio menor a 20 metros.
- **[ESTÁNDAR]** Presupuesto optimizado: 12k–18k triángulos en LOD0; fusión de malla (Mesh Merging) en runtime cuando hay > 8 NPCs en pantalla en Móvil.

### 27.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** El mercader del Muelle Pesquero viste jersey azul marino deshilachado, gorra portuaria gris y chaleco multibolsillos con balanza metálica colgando en el cinturón.
- **[EVITAR]** Clonar al mismo NPC barbudo con camisa roja cinco veces en el mismo mercado rompiendo la inmersión.

### 27.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Facilita diferenciar objetivos protegibles, proveedores de comercio/misiones y amenazas hostiles en fracciones de segundo (`GDB-15`, `GDB-23`).
- **Relación con Narrativa:** Da rostro humano a quienes reconstruyen la vida civil en Nueva Ceuta y Puerto Bahía.
- **Limitaciones e Impacto Técnico (TB):** Atlases compartidos de ropa civil (`2048px`) y GPU Instancing de animación (`VAT` o LOD de esqueleto simplificado a > 35m `TB-17`, `TB-30`).

### 27.6 Criterios de Aprobación
- Captura grupal de 15 NPCs generados por sistema modular comprobando variedad visual y presupuesto < 4 draw calls por NPC.

---

## 28. Facciones (`AB-28`)

**Responsable:** Character Art Director & Principal Concept Artist · **Trazabilidad GDB:** GDB-22, GDB-24, GDB-25, GDB-31 · **Trazabilidad TB:** TB-16, TB-17, TB-26 · **Afecta ante cambios:** Narrative Bible, PE-GDB-1.0, Live Ops v1.2.5 · **Referencias Cruzadas:** AB-08, AB-26, AB-29, AB-36, AB-40

### 28.1 Intención Artística
Definir identidades visuales inconfundibles para las tres facciones centrales (`Hermandad del Faro`, `Guardia del Estrecho` y `Cartel de la Bruma`) y las tipologías de Infectados (`Caminantes`, `Corredores`, `Coloso`), asegurando reconocimiento a primera vista incluso con clima adverso.

### 28.2 Objetivos Visuales y Lenguaje Estético
- Codificar cada grupo por trinomio exclusivo: Silueta + Paleta/Acento + Emblema/Motivo gráfico.
- Evitar armaduras medievales o futuristas fuera de lugar; todas las facciones visten equipo moderno verosímil de su contexto.

**Lenguaje y principios estéticos:** Hermandad del Faro: tonos marfil, arena y ámbar (`#D97706`), ponchos impermeables, linternas de hombro, símbolo de faro geométrico en tela. Guardia del Estrecho: azul naval oscuro (`#2563EB`) y gris pizarra, chalecos balísticos reglamentarios, cascos ligeros y emblema de escudo anclado. Cartel de la Bruma: negro carbón, verde oliva sucio y pañuelos/marcas carmín (`#DC2626`), máscaras de filtro asimétricas, placas improvisadas. Infectados: piel pálida salina con crecimientos de esporas contenido (`#4D7C4F`), postura quebrada asimétrica.

```text
[MATRIZ DE LECTURA INSTANTÁNEA DE FACCIONES Y AMENAZAS]
Hermandad del Faro   | Silueta: Capucha/Poncho + Faro  | Color: Arena + Ámbar #D97706
Guardia del Estrecho | Silueta: Casco + Chaleco      | Color: Pizarra + Azul #2563EB
Cartel de la Bruma   | Silueta: Máscara + Asimetría  | Color: Carbón + Carmín #DC2626
Infectados / Coloso  | Silueta: Encorvada / Masiva   | Color: Pálido + Espora #4D7C4F
```

### 28.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Las siluetas de Infectados (especialmente `Corredor` ágil y `Coloso` acorazado de 2.4m) nunca pueden confundirse con jugadores humanos ni en niebla ni de espaldas.
- **[OBLIGATORIO]** Los emblemas de facción deben poder imprimirse a 1–2 tintas como estarcido en contenedores, brazaletes, vehículos y estandartes (`AB-36`).
- **[ESTÁNDAR]** Prueba de silueta negra a 60m: un observador distingue Coloso vs Guardia vs Hermandad sin color ni texto.

### 28.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En la penumbra del Desguace Este, una patrulla del Cartel se reconoce inmediatamente por la combinación de máscara antigás de un solo filtro, hombrera metálica asimétrica y pañuelo carmín anudado en brazo izquierdo.
- **[EVITAR]** Vender skins de tienda que replican los colores/uniformes exactos de otra facción hostil engañando visualmente en PvP/Facciones.

### 28.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Permite al jugador anticipar reglas de enfrentamiento, hostilidad (`FactionEconomyManager`) y nivel de peligro antes de disparar (`GDB-24`, `GDB-25`).
- **Relación con Narrativa:** Cada facción expresa visualmente su ideología: protección comunitaria (Faro), disciplina estatal superviviente (Guardia) y saqueo pragmático (Cartel).
- **Limitaciones e Impacto Técnico (TB):** Los acentos de facción en personajes usan canales de máscara tintable en un único material compartido (`TB-26`, `TB-30`).

### 28.6 Criterios de Aprobación
- Aprobación de hojas de personaje (Character Turnarounds) + test de lectura en mapa nocturno con niebla.

---

## 29. Vestimenta (`AB-29`)

**Responsable:** Character Art Director & Live Ops Art Lead · **Trazabilidad GDB:** GDB-13, GDB-31, GDB-36, GDB-38 · **Trazabilidad TB:** TB-19, TB-26, TB-30, TB-38 · **Afecta ante cambios:** Business Bible, Live Ops v1.2.5, PE-TB-1.0 · **Referencias Cruzadas:** AB-10, AB-26, AB-28, AB-49

### 29.1 Intención Artística
Diseñar el vestuario modular funcional y los cosméticos del Pase del Estrecho y Tienda Oficial (`Live Ops v1.2.5`) asegurando fidelidad textil, realismo táctico contemporáneo y estricta paridad competitiva sin Pay-to-Win.

### 29.2 Objetivos Visuales y Lenguaje Estético
- Crear capas coherentes (camiseta/térmica -> chaqueta/impermeable -> chaleco táctico -> mochila) sin intersecciones geométricas.
- Ofrecer cosméticos altamente deseables (impermeables costeros de época, chaquetas portuarias vintage, ropa técnica alpina de La Sierra, trajes conmemorativos de evento) manteniendo credibilidad del mundo.

**Lenguaje y principios estéticos:** Textiles funcionales realistas: lonas enceradas, ripstop militar, neopreno costero, punto grueso marinero y cuero curtido con costuras reforzadas, velcros y cremalleras legibles.

### 29.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Regla Anti-P2W Visual (`Live Ops v1.2.5`, `ADR-003`): prohibido diseñar trajes de pago completamente invisibles en vegetación (ghillie suits hiper-camuflados de tienda) o conjuntos completamente negro puro que desaparezcan en sombras nocturnas.
- **[OBLIGATORIO]** Toda prenda de pago o gratuita en categoría `Ropa` y `Mochilas` mantiene contraste mínimo PBR Albedo (>= sRGB 35) y acentos/hebillas sutilmente reflectantes.
- **[ESTÁNDAR]** Normal maps y maps de tejido (micro-weave) escalados físicamente según distancia para evitar patrón moiré en pantallas pequeñas.

### 29.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** El "Impermeable Faro Nocturno" del Pase del Estrecho combina tejido encerado azul pizarra con cuello forrado en pana cálida, costuras selladas y ribete discreto ámbar fiel a la estética marítima.
- **[EVITAR]** Añadir hebillas flotantes o ropa acartonada que parece moldeada en arcilla sin pliegues de tensión en codos, hombros y rodillas.

### 29.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Garantiza justicia en PvP (`GDB-31`) y recompensa progresión estética sin alterar peso ni defensa (`GDB-36`, `GDB-38`).
- **Relación con Narrativa:** Las prendas cuentan el clima del Estrecho (capuchas cortavientos contra el Levante, calzado impermeable de muelle).
- **Limitaciones e Impacto Técnico (TB):** Sistema de ocultación de sub-mallas internas (Body Culling Mask) al equipar chaquetas para no renderizar torso desnudo oculto debajo ni desperdiciar triángulos (`TB-26`, `TB-30`).

### 29.6 Criterios de Aprobación
- Revisión Anti-P2W (test de visibilidad en bosque nocturno) + test de deformación en animaciones de agachado/sprint.

---

# Parte VI: Armas, Vehículos, Embarcaciones, Interiores y Señalética

## 30. Armas (`AB-30`)

**Responsable:** Hard Surface Weapon Lead & VFX Lead · **Trazabilidad GDB:** GDB-05, GDB-16, GDB-31, GDB-38 · **Trazabilidad TB:** TB-25, TB-26, TB-27, TB-38 · **Afecta ante cambios:** Live Ops v1.2.5, PE-GDB-1.0, PE-TB-1.0 · **Referencias Cruzadas:** AB-10, AB-26, AB-40, AB-41

### 30.1 Intención Artística
Modelar y texturizar el arsenal de PROJECT ESTRECHO (Cuchillo Táctico, Pistola 9mm, Escopeta 12G, Rifle de Asalto, Subfusil táctico y futuras variantes) así como sus Apariencias de Tienda y Armas Conmemorativas (`Live Ops v1.2.5`) con tactilidad mecánica de primer nivel.

### 30.2 Objetivos Visuales y Lenguaje Estético
- Priorizar la vista en primera persona (Hero Viewmodel) con biseles cuidados, grabados nítidos, desgaste de pavonado en aristas y partes móviles funcionalmente exactas (corredera, cerrojo, guardamanos).
- Hacer que las Armas Conmemorativas brillen por historia grabada, materiales nobles desgastados y animaciones de inspección sin alterar jamás silueta ni miras competitivas.

**Lenguaje y principios estéticos:** Ingeniería armera contemporánea verosímil (polímero mate, aluminio anodizado, acero pavonado, madera aceitada en escopetas clásicas y sujeciones improvisadas con cinta aislante o paracord en variantes de campo).

### 30.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Ninguna apariencia de arma o Arma Conmemorativa (`Live Ops v1.2.5`) puede modificar las miras de hierro/ópticas aumentando campo de visión o transparencia respecto al arma base (cero Pay-to-Win visual).
- **[OBLIGATORIO]** Las texturas de Viewmodel en 1ª persona se aíslan en presupuesto dedicado (`2048px`) y se sustituyen por modelo optimizado de mundo (`512px`, ~2.5k tris) cuando las porta otro jugador a distancia (`TB-30`, `AB-45`).
- **[ESTÁNDAR]** Rig limpio de partes móviles (`Trigger`, `Slide`, `Magazine`, `Bolt`, `Safety`) para sincronía exacta con `AudioManager` y `CombatManager`.

### 30.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** La "Escopeta 12G Centinela del Faro" conmemorativa sustituye el plástico negro por nogal salino oscurecido, receptor de latón envejecido con coordenadas del Cabo grabadas y bocacha de acero cepillado manteniendo exactamente la misma longitud y mira de punto frontal.
- **[EVITAR]** Skins de armas cubiertas de oro brillante espejo o partículas flotantes de fantasía que rompen la atmósfera contenida del Estrecho.

### 30.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** El tamaño y forma distintiva de cada arma permite identificar desde 30m si un rival lleva escopeta o rifle (`GDB-05`, `GDB-31`).
- **Relación con Narrativa:** Las armas conmemorativas documentan historias de defensa portuaria y figuras legendarias del Estrecho.
- **Limitaciones e Impacto Técnico (TB):** Separación de capa de renderizado o Near Clip calibrado en Viewmodel para impedir que el cañón atraviese paredes al acercarse (`TB-27`).

### 30.6 Criterios de Aprobación
- Validación de alineación de mira ADS (Aim Down Sights), recarga sin clipping y comparativa de silueta frente a versión estándar.

---

## 31. Vehículos terrestres (`AB-31`)

**Responsable:** Vehicle Art Lead & Technical Artist · **Trazabilidad GDB:** GDB-18, GDB-30, GDB-38 · **Trazabilidad TB:** TB-23, TB-25, TB-27, TB-38 · **Afecta ante cambios:** Live Ops v1.2.5, PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-10, AB-32, AB-35, AB-45

### 31.1 Intención Artística
Diseñar los vehículos conducibles (`Todoterreno 4x4`, `Camioneta de Suministros` y futuros transportes terrestres) y pecios estáticos de carreteras como máquinas robustas, utilitarias y profundamente ligadas a la vida logística del Estrecho.

### 31.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar instantáneamente un vehículo funcional utilizable (neumáticos inflados, cristales íntegros o ligeramente sucios, faros limpios, pintura de carrocería legible) de una carcasa decorativa quemada o sin ruedas.
- Integrar la categoría de `Decoración de vehículos` y `Vehículos Especiales` (`Live Ops v1.2.5`) manteniendo exactamente las mismas dimensiones físicas, alturas de ventanilla y puntos de montaje.

**Lenguaje y principios estéticos:** Carrocerías utilitarias europeas/mediterráneas años 2000–2024 modificadas ligeramente con defensas tubulares, bacas de techo, bidones de combustible visibles y capas dinámicas de barro seco en pasos de rueda.

### 31.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los Vehículos Especiales de tienda (`ADR-003`) jamás alteran tamaño de ventanillas (protección balística), altura de chasis ni ancho de colisión respecto al modelo estándar de `VehicleManager`.
- **[OBLIGATORIO]** Todos los vehículos conducibles deben tener faros delanteros, luces de freno e indicador visual claro en el tapón/indicador cuando están sin combustible (`GDB-18`).
- **[ESTÁNDAR]** Suspensión y giro de ruedas vinculados a huesos físicos reales (`WheelColliders` / `TB-23`), cristales con transparencia controlada para ver si hay ocupantes dentro.
- **[ESTÁNDAR]** Presupuesto PC: 40k–60k tris; Móvil LOD1: 18k–25k tris.

### 31.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** La "Camioneta de Suministros" incluye caja trasera abierta donde se visualizan bidones o cajas según carga, mientras la edición especial "Correo del Faro" luce pintura blanca/ámbar desgastada, sirena apagada clásica y matrícula histórica manteniendo potencia y blindaje idénticos.
- **[EVITAR]** Usar coches deportivos brillantes recién encerados que parecen sacados de un concesionario en mitad de un desguace costero.

### 31.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Lectura inmediata de disponibilidad de vehículo, número de pasajeros visibles y cobertura dinámica en tiroteos (`GDB-18`, `GDB-31`).
- **Relación con Narrativa:** Refleja el parque móvil real del sur costero y el ingenio mecánico de supervivencia.
- **Limitaciones e Impacto Técnico (TB):** Los vehículos decorativos destruidos en carretera comparten 2–3 modelos comprimidos sin huesos móviles ni materiales transparentes para ahorrar memoria (`TB-23`, `TB-30`).

### 31.6 Criterios de Aprobación
- Prueba de entrada/salida de conductor y pasajero sin clipping, prueba de faros nocturnos y contraste en niebla.

---

## 32. Embarcaciones (`AB-32`)

**Responsable:** Vehicle Art Lead & Environment Art Director · **Trazabilidad GDB:** GDB-19, GDB-20, GDB-29, GDB-38 · **Trazabilidad TB:** TB-24, TB-25, TB-27, TB-30 · **Afecta ante cambios:** PE-TB-1.0, Live Ops v1.2.5, PE-GDB-1.0 · **Referencias Cruzadas:** AB-18, AB-19, AB-31, AB-41

### 32.1 Intención Artística
Dar a la navegación marítima su propia personalidad visual icónica dentro de PROJECT ESTRECHO: lanchas semirrígidas (RHIB), barcas pesqueras adaptadas de madera/fibra, patrulleras de la Guardia y variantes cosméticas navales.

### 32.2 Objetivos Visuales y Lenguaje Estético
- Asegurar que cada embarcación parezca diseñada para soportar el fuerte oleaje real del Estrecho (francobordo creíble, defensas laterales, bitas de amarre, consola con parabrisas salpicado).
- Hacer destacar las embarcaciones sobre el azul oscuro del agua mediante flotadores grises/naranjas desaturados, cascos blancos salinos o bandas identificativas de puerto.

**Lenguaje y principios estéticos:** Ingeniería naval mediterránea: fibra de vidrio con línea de flotación teñida de verde algas/óxido, motores fueraborda detallados que giran físicamente al timonear, luces de navegación babor (rojo) y estribor (verde) sutiles.

### 32.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cada embarcación incorpora un plano oculto de "Water Mask" en su casco interior para impedir que el mesh del agua atraviese visualmente la bañera o suelo del bote (`TB-24`, `AB-19`).
- **[OBLIGATORIO]** Las `Apariencias de barcos` de Tienda (`Live Ops v1.2.5`) solo alteran librea, nombre pintado en amura y acabado de materiales manteniendo geometría de flotabilidad idéntica.
- **[ESTÁNDAR]** Animación de hélice + inclinación física del motor fueraborda + espuma de proa y estela de popa vinculadas a velocidad en nudos (`AB-41`).

### 32.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** La lancha patrullera ligera de la Guardia combina flotadores gris grafito, puente con foco orientable, matrícula naval estarcida y banda azul cobalto reglamentaria.
- **[EVITAR]** Ver olas traspasando visualmente el suelo donde están de pie los pasajeros por olvidar el volumen de recorte del agua.

### 32.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Facilita distinguir a distancia el tipo y facción de un barco acercándose por el Estrecho y asegura buena visibilidad para el piloto en temporal (`GDB-19`, `GDB-29`).
- **Relación con Narrativa:** Los barcos representan libertad, comercio entre orillas y peligro de patrullas o contrabandistas en aguas abiertas.
- **Limitaciones e Impacto Técnico (TB):** Masking de agua en embarcaciones implementado con Stencil Buffer ligero en PC/Tablet y corte por vértice o máscara barata en Móvil (`TB-24`, `TB-30`).

### 32.6 Criterios de Aprobación
- Test de navegación en oleaje máximo (`Temporal de Levante`) comprobando cero agua atravesando la cubierta interior y estelas limpias.

---

## 33. Objetos interactivos (`AB-33`)

**Responsable:** Principal Concept Artist & UI Art Director · **Trazabilidad GDB:** GDB-11, GDB-13, GDB-16, GDB-17, GDB-35 · **Trazabilidad TB:** TB-19, TB-22, TB-27, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, UI/UX, QA Bible · **Referencias Cruzadas:** AB-08, AB-16, AB-35, AB-38, AB-47

### 33.1 Intención Artística
Establecer un lenguaje visual diegético inequívoco para todo objeto recogible, abrible, reparable, crafteable o peligroso (botiquines, cajas de suministro, generadores, mesas de trabajo, bidones explosivos y construcciones del jugador) sin abusar de brillos arcade artificiales.

### 33.2 Objetivos Visuales y Lenguaje Estético
- Hacer que el jugador detecte un botiquín o caja de munición en una habitación desordenada en menos de 1 segundo por su contraste de forma, color y luz suave.
- Integrar visualmente las 5 construcciones del jugador (`Fogata`, `Barricada`, `Muro de chatarra`, `Baliza de luz`, `Torreta centinela`) con estética artesanal coherente.

**Lenguaje y principios estéticos:** Siluetas limpias + etiqueta cromática naturalista (cajas médicas blancas con cruz/banda carmín limpia; munición verde militar con marca amarilla; electrónica azul técnico; combustible rojo óxido) y sutil contorno o reflejo limpio al estar al alcance de interacción.

### 33.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido colocar columnas de luz neón verticales gigantes o halos giratorios tipo arcade sobre ítems tirados en el suelo; usar resaltado sutil en borde al enfocar y contraste físico natural.
- **[OBLIGATORIO]** El fantasma de previsualización al construir (`BuildingManager`) usa dos estados altamente contrastados y accesibles: cian/ámbar translúcido con patrón diagonal cuando es colocable, carmín con tramado rayado cuando hay colisión (`AB-47`, `TB-22`).
- **[ESTÁNDAR]** Escala hero ligeramente superior (+10–15%) únicamente en ítems pequeños críticos sobre el suelo (vendas, cargadores, analgésicos) para legibilidad en pantallas móviles.

### 33.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Una Torreta Centinela colocada por el jugador muestra un trípode de tubería soldada, batería de camión sujeta con cinchas, cámara óptica ámbar que parpadea sutilmente al rastrear y cargador lateral legible.
- **[EVITAR]** Modelar vendas o cajas de antibióticos de tamaño 100% microscópico que desaparecen entre la hierba del suelo en un smartphone.

### 33.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Acelera el loot bajo presión de combate y reduce errores al construir defensas en plena oleada (`GDB-11`, `GDB-13`, `GDB-17`).
- **Relación con Narrativa:** Las etiquetas impresas, logotipos de farmacia del Estrecho y acabados artesanales enriquecen el mundo.
- **Limitaciones e Impacto Técnico (TB):** El resaltado de interacción al mirar un objeto usa una pasada de Fresnel ligera o cambio suave de emisión en material, evitando efectos de Outline de postprocesado full-screen caros en móviles (`TB-30`).

### 33.6 Criterios de Aprobación
- Test de detección de 10 objetos distintos esparcidos en una estancia en sombra sobre pantalla móvil de 6 pulgadas.

---

## 34. Interiores (`AB-34`)

**Responsable:** Environment Art Director & Lighting Lead · **Trazabilidad GDB:** GDB-08, GDB-17, GDB-34, GDB-38 · **Trazabilidad TB:** TB-12, TB-16, TB-22, TB-27 · **Afecta ante cambios:** Live Ops v1.2.5, PE-TB-1.0, Narrative Bible · **Referencias Cruzadas:** AB-12, AB-13, AB-24, AB-35, AB-36

### 34.1 Intención Artística
Construir interiores habitables, tiendas, almacenes, clínicas de campaña y refugios personalizables de jugadores (`Decoración de viviendas` en `Live Ops v1.2.5`) que ofrezcan intimidad atmosférica, rutas claras de saqueo y transición lumínica fluida con el exterior.

### 34.2 Objetivos Visuales y Lenguaje Estético
- Asegurar que cada interior tenga identidad funcional instantánea (vivienda abandonada, ferretería marítima, dispensario médico, puesto aduanero) mediante mobiliario ancla y composición.
- Soportar la personalización de refugios (`Decoración de viviendas` y `Mascotas de refugio` y `Música para refugios`) con puntos de anclaje ordenados (`Sockets`) sin romper rutas de navegación.

**Lenguaje y principios estéticos:** Paredes interiores de yeso encalado o pintura pastel envejecida (verde menta lavado, crema cálido), baldosas hidráulicas o terrazo típico mediterráneo, persianas filtrando tiras de sol y polvo flotante en habitaciones cerradas.

### 34.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cada habitación enterable debe contar con al menos 2 salidas o 1 puerta + ventana franqueable en combate para impedir encerronas injustas en PvP (`GDB-08`, `GDB-31`).
- **[OBLIGATORIO]** En refugios personalizables, los ítems decorativos de Tienda se colocan en zonas seguras designadas que jamás bloquean cofres, bancos de crafteo ni camas de guardado.
- **[ESTÁNDAR]** Control estricto de exposición ocular entre exterior brillante y habitaciones interiores mediante volúmenes de transición suaves (`AB-24`, `AB-43`).

### 34.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En un refugio de jugador en Nueva Ceuta, las losetas hidráulicas reflejan suavemente la luz cálida de una lámpara de mesa mientras una mascota de refugio descansa junto a la estantería de suministros y un viejo receptor reproduce la música desbloqueada en tienda.
- **[EVITAR]** Llenar pasillos estrechos con sillas físicas que bloquean al personaje al retroceder disparando.

### 34.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** El diseño claro de habitaciones facilita el CQB (combate cercano), el loot eficiente y la satisfacción emocional del hogar propio (`GDB-08`, `GDB-17`, `GDB-38`).
- **Relación con Narrativa:** Los interiores cuentan las historias íntimas de evacuaciones apresuradas, cartas dejadas en mesas y resistencia cotidiana.
- **Limitaciones e Impacto Técnico (TB):** Portales de oclusión en puertas y ventanas que ocultan props interiores al estar fuera a más de 30m (`TB-12`, `TB-30`).

### 34.6 Criterios de Aprobación
- Test de navegación en 1ª/3ª persona + prueba de colocación de 5 decoraciones de refugio + test de transición lumínica entrada/salida.

---

## 35. Props (`AB-35`)

**Responsable:** Environment & Props Lead · **Trazabilidad GDB:** GDB-07, GDB-08, GDB-09 · **Trazabilidad TB:** TB-13, TB-25, TB-27, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-06, AB-11, AB-33, AB-34, AB-45

### 35.1 Intención Artística
Estandarizar la biblioteca masiva de objetos de ambientación (mobiliario urbano, equipamiento portuario, enseres domésticos, restos de campamento y chatarra) bajo criterios de reutilización inteligente, coherencia cronológica y optimización.

### 35.2 Objetivos Visuales y Lenguaje Estético
- Clasificar los props en 4 categorías de importancia visual y presupuesto: Hero Props (únicos/clave), Medium Props (coberturas/mobiliario), Small Props (ambientación mesa/suelo) y Micro Dressing (basura/hojas/piedras sin colisión).
- Evitar props anacrónicos o absurdos para el contexto contemporáneo del Estrecho.

**Lenguaje y principios estéticos:** Objetos tangibles del sur europeo-mediterráneo: sillas de plástico apilables blancas/verdes, bombonas de butano naranjas oxidadas (distintas de bidones explosivos de combate), cajas de fruta de plástico calado, palets de madera grisácea, postes eléctricos de hormigón con transformadores.

### 35.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los Small Props y Micro Dressing sobre mesas o suelo jamás deben tener colliders complejos que afecten el movimiento del jugador o el rendimiento de `Physics` (`TB-25`).
- **[OBLIGATORIO]** Prohibido usar bombonas domésticas con color idéntico al de barriles explosivos interactivos salvo si realmente pueden detonar en gameplay (`AB-33`).
- **[ESTÁNDAR]** Empaquetado en Atlas maestros (Props Atlas Urban / Port / Domestic) de máximo 2048px compartidos entre decenas de objetos para maximizar `SRP Batcher`.

### 35.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Una terraza abandonada frente al puerto combina 3 sillas de plástico volcadas (sin colisión propia individual), una mesa metálica (collider caja simple), una radio portátil rota y tazas cerámicas fusionadas en un único prefab de conjunto.
- **[EVITAR]** Cada taza, botella y lata del escenario siendo un GameObject separado con Rigidbody activo consumiendo CPU.

### 35.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Aporta credibilidad y cobertura sin entorpecer desplazamientos tácticos ni saturar al jugador buscando objetos realmente interactivos.
- **Relación con Narrativa:** Pequeñas viñetas de props (maletas junto a un muelle, velas junto a fotos) transmiten drama humano sin una sola línea de diálogo.
- **Limitaciones e Impacto Técnico (TB):** Fusionar agrupaciones estáticas de props pequeños (`Static Batching` / `Prefab Merge`) y aplicar Culling agresivo por tamaño en pantalla (`Screen Relative Height < 2%` oculto en móviles `TB-30`, `AB-45`).

### 35.6 Criterios de Aprobación
- Revisión de lista de materiales por prefab (< 2 materiales por prop) y comprobación de capa de colisión correcta.

---

## 36. Señalética (`AB-36`)

**Responsable:** UI Art Director & Environment Art Director · **Trazabilidad GDB:** GDB-06, GDB-09, GDB-25, GDB-34 · **Trazabilidad TB:** TB-27, TB-30 · **Afecta ante cambios:** Narrative Bible, Level Design, UI Design · **Referencias Cruzadas:** AB-13, AB-14, AB-28, AB-38, AB-39

### 36.1 Intención Artística
Integrar un sistema diegético de orientación en el mundo (carteles viales del Estrecho, numeración portuaria, pintadas estarcidas de facciones, señales de peligro biológico y rótulos comerciales) que permita jugar y orientarse con mínima dependencia del minimapa.

### 36.2 Objetivos Visuales y Lenguaje Estético
- Unificar un diseño gráfico ficticio propio para señales de tráfico costeras, placas de calles de Nueva Ceuta y rotulación industrial de Puerto Bahía.
- Permitir que símbolos y flechas pintadas por supervivientes guíen hacia agua potable, refugios de la Hermandad o adviertan de zonas infectadas.

**Lenguaje y principios estéticos:** Tipografía geométrica limpia de señalización vial europea desgastada por el sol + pintura en espray/plantilla cruda aplicada por facciones sobre hormigón y chapa.

### 36.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todas las indicaciones críticas de dirección entre POIs (`Puerto Bahía`, `Nueva Ceuta`, `Cabo Negro`, `Desguace Este`) deben ser legibles a 25–30 metros sin zoom en resolución 1080p/tablet.
- **[OBLIGATORIO]** Mantener coherencia bilingüe/ficticia regional realista en cartelería pública sin copiar placas de organismos gubernamentales reales.
- **[ESTÁNDAR]** Uso de un único Atlas de Señalética + Decals nítidos con Mipmap Bias ajustado para evitar texto borroso en ángulo oblicuo (Anisotropic Filtering).

### 36.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En un cruce de carretera costera, una señal metálica doblada indica `PUERTO BAHÍA -> 1.2 km` y `CABO NEGRO <-`, mientras debajo una plantilla amarilla de la Hermandad señala un faro hacia un sendero seguro.
- **[EVITAR]** Carteles con texto tan minúsculo o comprimido en mipmaps que parecen manchas ilegibles incluso pegado a ellos.

### 36.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Hace viable jugar con HUD reducido/inmersivo (`GDB-06`, `GDB-09`, `GDB-34`) y comunica control territorial de facciones (`GDB-25`).
- **Relación con Narrativa:** La superposición de cartelería institucional previa sobre pintadas urgentes post-crisis cuenta la transformación del poder en el Estrecho.
- **Limitaciones e Impacto Técnico (TB):** Texturas de señalética marcadas como `ASTC 4x4` de alta calidad en móviles para preservar nitidez tipográfica (`TB-30`, `AB-39`).

### 36.6 Criterios de Aprobación
- Prueba de lectura desde vehículo en movimiento a velocidad media en PC y smartphone.

---

# Parte VII: UI Visual, Iconografía, Tipografía, Animación, VFX y Postprocesado

## 37. UI visual (`AB-37`)

**Responsable:** UI Art Director · **Trazabilidad GDB:** GDB-06, GDB-34, GDB-35, GDB-38 · **Trazabilidad TB:** TB-28, TB-29, TB-30, TB-39 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-07, AB-08, AB-38, AB-39, AB-47

### 37.1 Intención Artística
Establecer el lenguaje gráfico de menús, HUD táctico, inventario, mapa, tienda oficial y Pase del Estrecho: elegante, editorial, legible bajo luz solar o nocturna y perfectamente adaptado a ratón/teclado, mando y pantallas táctiles.

### 37.2 Objetivos Visuales y Lenguaje Estético
- Alinear la estética del UI con la identidad del Estrecho: pizarra marina oscura (`#0B0D10` / `#11151B`), divisores capilares sutiles (`#242B35`) y acento único Ámbar Faro (`#D97706`) reservado a acciones activas y focos.
- Eliminar ruido ornamental ("AI slop"): cero cápsulas decorativas innecesarias, cero puntos parpadeantes falsos, cero telemetría artificial en el HUD.

**Lenguaje y principios estéticos:** Minimalismo táctico editorial ("Maritime Tactical Editorial"): superficies planas limpias con separación espacial y líneas de 1px, ausencia total de bordes gruesos laterales decorativos (`border-l-4` prohibido), jerarquía tipográfica nítida y numeración tabular alineada.

```text
[ARQUITECTURA VISUAL DE INTERFAZ PE-AB-1.0]
Lienzo Base (60%): #0B0D10 Pizarra Oscura | Superficie (30%): #11151B + Borde 1px #242B35
Acento CTA (10%): #D97706 Ámbar Faro      | Texto Primario: #F5F7FA / Secundario: #9AA4B2
Estados: Salud #16A34A | Alerta/Infección #D97706 | Crítico #DC2626 (siempre con etiqueta/icono)
```

### 37.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** HUD limpio en exploración: barras vitales, brújula/radar discreto, arma equipada y notificaciones efímeras ocupan menos del 12% del área de pantalla en PC y respetan zonas seguras de pulgar y notch en móviles/tablets (`GDB-34`, `AB-47`).
- **[OBLIGATORIO]** Toda pantalla UI debe escalar limpiamente a través de los perfiles PC, Tablet y Teléfono Móvil con áreas táctiles >= 44px en controles móviles.
- **[OBLIGATORIO]** Prohibido usar texto en mayúsculas sostenidas con tracking exagerado o prefijos pseudo-código (`//`, `>_`) en etiquetas de UI.
- **[ESTÁNDAR]** Contraste WCAG AA garantizado (>= 4.5:1 texto normal, >= 3:1 componentes) sobre cualquier fondo del juego mediante scrims oscuros calibrados.
- **[ESTÁNDAR]** Transiciones de paneles en <= 180ms usando curvas suaves sin bloquear entrada inmediata del jugador.

### 37.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** El menú principal y la pantalla de Tienda Oficial muestran paneles limpios de pizarra oscura sobre ilustraciones nítidas del Estrecho, destacando exclusivamente la acción primaria en Ámbar Faro con cifras de CR/FL en fuente monoespaciada tabular.
- **[EVITAR]** Llenar tarjetas de inventario de bordes luminosos de neón, degradados púrpuras, píldoras de etiquetas apiladas y textos ilegibles sobre fondo fotográfico sin scrim.

### 37.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Permite gestionar inventario, crafteo y comercio rápidamente en mitad de zonas tensas sin confusión ni errores de clic/toque (`GDB-13`, `GDB-34`, `GDB-35`).
- **Relación con Narrativa:** Mantiene el tono maduro, serio y operativo del universo sin romper la inmersión atmosférica.
- **Limitaciones e Impacto Técnico (TB):** Construido en Unity UI Toolkit (UXML/USS) con Atlas UI unificado y renderizado sin sombras Gaussianas pesadas por cuadro en móviles (`TB-27`, `TB-30`).

### 37.6 Criterios de Aprobación
- Auditoría visual en 1440p PC, iPad Pro y teléfono 6.1" con comprobación de contraste WCAG AA y ergonomía táctil.

---

## 38. Iconografía (`AB-38`)

**Responsable:** UI Art Director & Icon Artist · **Trazabilidad GDB:** GDB-11, GDB-13, GDB-34, GDB-35 · **Trazabilidad TB:** TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-GDB-1.0, Business Bible · **Referencias Cruzadas:** AB-33, AB-36, AB-37, AB-39, AB-47

### 38.1 Intención Artística
Crear un sistema de iconografía coherente, instantáneamente legible a 16px en HUD móvil y a 128px en inventario/tienda, que unifique ítems, armas, estados metabólicos, construcciones, clima y navegación.

### 38.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar limpiamente dos familias icónicas: Iconos funcionales de interfaz (trazo geométrico limpio 1.5px–2px estilo técnico naval) e Iconos de ítems/recompensas (siluetas de render/ilustración limpia con alto contraste sobre fondo oscuro).
- Eliminar toda dependencia cultural ambigua o lenguaje icónico inconsistente entre plataformas.

**Lenguaje y principios estéticos:** Trazos geométricos consistentes en rejilla de 24×24px con esquinas ligeramente biseladas coherentes con el lenguaje formal (`AB-06`), sin rellenos abigarrados.

### 38.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cada estado negativo (`Hambre`, `Sed`, `Infección`, `Frío/Tormenta`, `Combustible bajo`) posee un pictograma exclusivo inequívoco además de su color, garantizando lectura daltónica (`AB-47`, `GDB-35`).
- **[OBLIGATORIO]** Prohibido usar iconos genéricos decorativos junto a títulos o tablas; cada icono cumple función clara de navegación o reconocimiento rápido.
- **[ESTÁNDAR]** Test de silueta en 16×16px: todo icono de HUD debe seguir siendo identificable a ese tamaño sin emborronarse.

### 38.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** La moneda gratuita `CR` (Créditos del Estrecho) usa un icono octogonal metálico con trazo interior limpio de puente/estrecho, mientras `FL` (Faros) usa el perfil geométrico de un haz de faro distintivo para nunca confundirse al comprar.
- **[EVITAR]** Mezclar iconos de trazo fino vectorial en una pestaña con iconos sólidos pixelados o ilustraciones detalladas en la pestaña contigua.

### 38.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Acelera la lectura periférica de estados críticos de supervivencia y selección rápida de armas/botiquines (`GDB-11`, `GDB-13`, `GDB-34`).
- **Relación con Narrativa:** Los símbolos de facciones, eventos y rangos del Pase del Estrecho refuerzan el imaginario marítimo y territorial.
- **Limitaciones e Impacto Técnico (TB):** Iconos de HUD exportados como SVG vectoriales o MSDF (Multi-channel Signed Distance Field) para nitidez perfecta en cualquier DPI de PC, Tablet y Móvil (`TB-28`–`TB-30`).

### 38.6 Criterios de Aprobación
- Validación en matriz de tamaños (16px, 24px, 48px, 96px) y revisión de ambigüedad con usuarios nuevos.

---

## 39. Tipografía (`AB-39`)

**Responsable:** UI Art Director · **Trazabilidad GDB:** GDB-26, GDB-34, GDB-35 · **Trazabilidad TB:** TB-28, TB-29, TB-30 · **Afecta ante cambios:** Localization, PE-GDB-1.0 · **Referencias Cruzadas:** AB-36, AB-37, AB-38, AB-47

### 39.1 Intención Artística
Definir la jerarquía tipográfica oficial (regla 2+1 familias) tanto en el juego como en sus herramientas y documentación, combinando carácter editorial autoritativo con legibilidad cristalina en pantallas móviles y tablas económicas.

### 39.2 Objetivos Visuales y Lenguaje Estético
- Combinar una familia Display condensada/robusta con personalidad táctica-editorial (`Rajdhani` / `Barlow Condensed` o equivalente con licencia) para títulos principales, sectores y cabeceras de capítulo.
- Emplear una familia Sans limpia y humanista de alta legibilidad (`IBM Plex Sans` / `Plus Jakarta Sans`) para descripciones, diálogos, misiones y UI.
- Usar estrictamente una familia Monoespaciada Tabular (`JetBrains Mono` / `IBM Plex Mono`) para coordenadas, munición, pesos, precios CR/FL, tiempos y matrices técnicas.

**Lenguaje y principios estéticos:** Jerarquía clara mediante contraste de escala y peso (solo Regular 400 y SemiBold/Bold 600–700 activos), interlineado generoso (1.45–1.65) y compensación óptica sutil en texto claro sobre oscuro.

### 39.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido usar fuentes por defecto genéricas o cansinas (`Arial`, `Roboto` cruda, `Inter` como fuente única) y prohibido exceder 2 familias principales + 1 monoespaciada.
- **[OBLIGATORIO]** Todos los números dinámicos (vida, balas, distancia, cronómetros, mercado CR/FL) deben usar `tabular-nums` para evitar vibración horizontal del texto cuando cambian cada segundo.
- **[OBLIGATORIO]** Tamaño mínimo de cuerpo en móvil legible equivalente a 13–14px escalables hasta >= 18px mediante ajustes de accesibilidad (`GDB-35`, `AB-47`).
- **[ESTÁNDAR]** Renderizado obligatorio mediante TextMeshPro SDF (Signed Distance Field) con ligero contorno/sombra sutil únicamente cuando se superpone sobre mundo 3D luminoso.

### 39.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En el marcador de un sector: título "PUERTO BAHÍA" en Display Bold con ancho contenido, subtítulo descriptivo en Sans Regular y distancia `142 m` en Mono Tabular.
- **[EVITAR]** Usar fuentes display muy estrechas y ornamentadas para párrafos largos de lore o diálogos cansando la vista en 30 segundos.

### 39.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Garantiza comprensión rápida de misiones, costes de mercado y advertencias vitales sin detener el ritmo de juego (`GDB-34`, `GDB-35`).
- **Relación con Narrativa:** Los archivos `story_lore` y diálogos mantienen una cadencia editorial agradable que invita a leer la historia del Estrecho.
- **Limitaciones e Impacto Técnico (TB):** Fallbacks completos de glifos incluidos para localización multilingüe (`ES`, `EN` y futuros idiomas) empaquetados en Atlas SDF dinámicos eficientes (`TB-30`).

### 39.6 Criterios de Aprobación
- Test de lectura a 1 metro en PC, distancia normal en Tablet y brazo extendido en smartphone de gama media.

---

## 40. Animaciones desde la perspectiva artística (`AB-40`)

**Responsable:** Animation Director & Character Art Director · **Trazabilidad GDB:** GDB-05, GDB-10, GDB-22, GDB-24, GDB-38 · **Trazabilidad TB:** TB-25, TB-26, TB-30 · **Afecta ante cambios:** PE-TB-1.0, PE-GDB-1.0, Live Ops v1.2.5 · **Referencias Cruzadas:** AB-26, AB-28, AB-30, AB-41

### 40.1 Intención Artística
Dotar a cada movimiento humano, criatura y máquina de peso físico real, intención emocional y lectura táctica instantánea, logrando que el jugador perciba agotamiento, peligro, retroceso de arma y peso de inventario solo observando las poses.

### 40.2 Objetivos Visuales y Lenguaje Estético
- Contrastar claramente la locomoción táctica equilibrada del jugador/Guardia, la postura alerta encorvada del Cartel y los espasmos asimétricos de Infectados (`Caminante` lento, `Corredor` agresivo, `Coloso` sísmico).
- Crear `Gestos y animaciones` e `Inspecciones de Armas Conmemorativas` (`Live Ops v1.2.5`) llenas de carácter sin caer en bailes ridículos que rompan el tono del Estrecho.

**Lenguaje y principios estéticos:** Principios clásicos aplicados al realismo táctico: anticipación breve y legible (sin retrasar respuesta de input), peso de centro de gravedad en giros (banking/leaning), seguimiento secundario en mochilas/correas y poses clave nítidas.

### 40.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Los `Gestos y animaciones` de Tienda (`Live Ops v1.2.5`) deben poder cancelarse instantáneamente al disparar o moverse y jamás alterar la altura de cabeza para esquivar disparos (cero Pay-to-Win).
- **[OBLIGATORIO]** Toda arma en 1ª y 3ª persona debe reflejar visualmente su cadencia y retroceso con coherencia exacta frente a `CombatManager` (`TB-26`, `GDB-05`).
- **[ESTÁNDAR]** Inverse Kinematics (IK) obligatorio en pies sobre pendientes y rocas + IK de manos en volantes de vehículos, timones de lanchas y guardamanos de armas (`TB-26`).

### 40.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Durante la animación de inspección de una Arma Conmemorativa, el personaje inclina el receptor hacia la luz del Estrecho, comprueba suavemente la recámara con el pulgar y pasa la mano por la culata grabada antes de recuperar la guardia.
- **[EVITAR]** Deslizamiento de pies ("ice skating") al girar 180 grados o animaciones de recarga flotantes donde la mano no toca el cargador.

### 40.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Telegrafía ataques de Colosos y Lobos (`GDB-22`, `GDB-24`) y permite anticipar cuándo un enemigo está recargando o curándose (`GDB-31`).
- **Relación con Narrativa:** Las poses inactivas (idle) de NPCs civiles (mirar el horizonte, secar redes, revisar listas) construyen vida cotidiana sin diálogos.
- **Limitaciones e Impacto Técnico (TB):** Compresión de curvas de animación y reducción de huesos secundarios (dinámica de ropa/mochila desactivada > 20m en Móvil `TB-26`, `TB-30`).

### 40.6 Criterios de Aprobación
- Revisión en cámara lenta (0.25x) y tiempo real (1.0x) en tres terrenos inclinados comprobando contacto plantar e IK.

---

## 41. VFX (`AB-41`)

**Responsable:** VFX Art Director & Technical Art Director · **Trazabilidad GDB:** GDB-05, GDB-17, GDB-19, GDB-38 · **Trazabilidad TB:** TB-13, TB-27, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, Live Ops v1.2.5, QA Bible · **Referencias Cruzadas:** AB-19, AB-22, AB-30, AB-32, AB-42

### 41.1 Intención Artística
Diseñar los efectos visuales en tiempo real (fogonazos balísticos, impactos por material, humo de señales, chispas eléctricas de torretas, aerosol marino y esporas) priorizando claridad física inmediata, impacto táctil y cero obstrucción visual injusta.

### 41.2 Objetivos Visuales y Lenguaje Estético
- Diferenciar visualmente al instante sobre qué material impacta un disparo (polvo calizo blanco en muro, chispas naranjas en chapa, salpicadura vertical en agua, astillas en madera).
- Dar personalidad visual especial sutil a los disparos/efectos de `Armas Conmemorativas` (`Live Ops v1.2.5`) sin deslumbrar ni ocultar al enemigo.

**Lenguaje y principios estéticos:** VFX naturalistas de respuesta rápida: fogonazos en estrella asimétrica realistas de 2–3 frames, trazadores sutiles de aire comprimido y humo fino que se disipa según el vector de viento global.

### 41.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Ningún efecto VFX cosmético de tienda puede cegar menos al usuario ni oscurecer más al rival respecto al efecto estándar (`ADR-003`).
- **[OBLIGATORIO]** Toda señal VFX vinculada a peligro biológico (`esporas`) o fuego (`fogata` / `barril`) mantiene visibilidad consistente bajo niebla y noche (`AB-08`, `AB-22`).
- **[ESTÁNDAR]** Transparencia controlada con Alpha Eroding/Soft Particles en PC/Tablet para evitar líneas duras cortando suelos o muros.

### 41.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al activar la `Torreta Centinela` construida por el jugador, un pulso breve de luz ámbar recorre el visor óptico, seguido de ráfagas cortas con chispas secas y una ligera columna de vapor térmico tras fuego sostenido.
- **[EVITAR]** Generar nubes gigantes de humo opaco blanco en cada bala que impiden ver a quien disparas tras tres tiros en móviles.

### 41.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Confirma visualmente alcance, acierto y tipo de cobertura (`GDB-05`) y refuerza respuesta háptica/sonora (`GDB-33`).
- **Relación con Narrativa:** Bengalas de rescate, humo en horizontes portuarios y estelas navales comunican actividad humana a kilómetros.
- **Limitaciones e Impacto Técnico (TB):** Uso obligatorio de Object Pooling para todos los prefabs de impacto y fogonazo (`ADR-006`, `TB-13`); prohibido `Instantiate`/`Destroy` en combate.

### 41.6 Criterios de Aprobación
- Prueba de estrés con 4 jugadores disparando simultáneamente en interior comprobando Overdraw GPU y lectura de silueta enemiga.

---

## 42. Partículas (`AB-42`)

**Responsable:** VFX Lead & Technical Artist · **Trazabilidad GDB:** GDB-11, GDB-18, GDB-20 · **Trazabilidad TB:** TB-13, TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-22, AB-41, AB-45, AB-46

### 42.1 Intención Artística
Controlar estrictamente la economía de sistemas de partículas (polvo en suspensión, lluvia, salpicaduras, cenizas de fogata, bandadas lejanas, esporas y casquillos) para maximizar atmósfera sin saturar el presupuesto de relleno gráfico (Fillrate) en móviles y tablets.

### 42.2 Objetivos Visuales y Lenguaje Estético
- Establecer presupuestos explícitos de emisores y partículas activas por Tier (`PC`, `Tablet`, `Móvil`).
- Emplear Flipbooks (Texture Sheets) compactos y GPU Particles donde sea soportado para reducir trabajo de CPU.

**Lenguaje y principios estéticos:** Partículas sutiles y orgánicas: polvo dorado bailando en haces de luz interior, pavesas ascendentes sobre hogueras nocturnas y rociones finos de agua en proa de lanchas.

```text
[PRESUPUESTO MÁXIMO DE PARTÍCULAS EN PANTALLA POR PLATAFORMA]
PC High/Ultra : <= 2.500 partículas activas | Soft Particles ON  | Lit Smoke
Tablet 60 FPS : <=   900 partículas activas | Soft Particles Sel | Unlit/Half-Lit
Móvil Base    : <=   350 partículas activas | Soft Particles OFF | Atlas 1-Pass
```

### 42.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Toda partícula de lluvia o tormenta se emite en una caja local pequeña (12x12m) anclada delante de la cámara del jugador, jamás cubriendo 3200x3200m del mapa (`TB-30`).
- **[OBLIGATORIO]** Prohibido apilar más de 4 capas transparentes de partículas superpuestas en pantalla para evitar colapso de ancho de banda de memoria móvil.
- **[ESTÁNDAR]** Todos los flipbooks de humo/agua/fuego empacados en Atlas de 1024px/2048px compartidos entre emisores.

### 42.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al derrapar con el Todoterreno 4x4 por una pista de tierra seca, un emisor ligado a la velocidad de rueda proyecta polvo cálido rasante en 12–18 partículas grandes bien recortadas en móvil frente a 60 partículas finas en PC.
- **[EVITAR]** Dejar sistemas de partículas con `Looping: true` emitiendo a 800 metros fuera de cámara por no configurar Culling Mode.

### 42.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Comunica dirección del viento, actividad de campamentos a distancia y zonas contaminadas de esporas sin HUD invasivo (`GDB-11`, `GDB-20`).
- **Relación con Narrativa:** Las partículas dan aire respirable al mundo: salitre, polen seco mediterráneo y ceniza viva.
- **Limitaciones e Impacto Técnico (TB):** `ParticleSystem.CullingMode = PauseAndCatchup` o `Pause` obligatorio para partículas ambientales fuera del frustum (`TB-29`, `TB-30`).

### 42.6 Criterios de Aprobación
- Auditoría en Shader Overdraw View manteniendo áreas rojas/blancas bajo 15% de pantalla durante temporal.

---

## 43. Postprocesado (`AB-43`)

**Responsable:** Lighting Lead & Technical Art Director · **Trazabilidad GDB:** GDB-06, GDB-11, GDB-21, GDB-35 · **Trazabilidad TB:** TB-27, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-07, AB-23, AB-24, AB-44, AB-47

### 43.1 Intención Artística
Aplicar una capa cinematográfica sutil y calibrada (ACES Tonemapping, Color Grading coherente por clima/hora, Bloom contenido y Auto-Exposure controlada) que cohesione la imagen sin artificialidad ni sobrecoste móvil.

### 43.2 Objetivos Visuales y Lenguaje Estético
- Usar ACES Filmic Tonemapping unificado para evitar quemados digitales duros en blancos encalados y reflejos del mar.
- Mantener una estética nítida y cristalina: prohibido emborronar el juego con aberración cromática agresiva, viñeteados extremos permanentes ni Depth of Field invasivo durante el combate.

**Lenguaje y principios estéticos:** Gradación cinematográfica limpia con contraste natural en medios tonos, altas luces doradas cálidas y sombras frías contenidas; estados de salud crítica o infección usan desaturación y pulso periférico leve accesible (`AB-47`).

### 43.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido usar Motion Blur en disparos rápidos competitivos por defecto (debe ser opcional y desactivado en Móvil/Tablet).
- **[OBLIGATORIO]** En Móvil (`TB-30`), el stack de postprocesado en tiempo real se limita a LUT/Tonemapping rápido en 1 pase (`Fast ACES` + `Bloom` de umbral alto opcional), combinándose con la pasada final.
- **[ESTÁNDAR]** Calibración de Bloom con `Threshold >= 1.15` para que solo brillen fuentes de luz reales, sol en agua y faros, jamás las paredes blancas encaladas.

### 43.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al pasar de un callejón en sombra en Nueva Ceuta hacia el muelle soleado al mediodía, la Auto-Exposición compensa suavemente en 0.6 segundos sin dejar al jugador ciego durante 3 segundos en un tiroteo.
- **[EVITAR]** Poner Bloom con umbral 0.7 haciendo brillar todas las camisas blancas, carteles y espuma de playa como si fueran radioactivos.

### 43.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Preserva nitidez de blancos lejanos y evita ceguera artificial al entrar o salir de refugios en PvP (`GDB-06`, `GDB-31`, `GDB-35`).
- **Relación con Narrativa:** Acompaña discretamente estados fisiológicos extremos (`PlayerManager`: deshidratación, infección alta, heridas) y transiciones de eventos mundiales.
- **Limitaciones e Impacto Técnico (TB):** Prohibido Depth of Field Bokeh multi-pass o Screen Space Ambient Occlusion completo en teléfonos de gama media; usar SSAO ligero en PC/Tablet High y AO horneado en vértice/textura en Móvil (`TB-28`–`TB-30`).

### 43.6 Criterios de Aprobación
- Comparativa A/B con y sin stack de postprocesado asegurando mejora tonal sin pérdida de legibilidad a distancia.

---

# Parte VIII: Renderizado Artístico, LOD, Optimización y Accesibilidad

## 44. Renderizado artístico (`AB-44`)

**Responsable:** Technical Art Director & Rendering Engineer · **Trazabilidad GDB:** GDB-03, GDB-06 · **Trazabilidad TB:** TB-27, TB-28, TB-29, TB-30, TB-40 · **Afecta ante cambios:** PE-TB-1.0, Build Pipeline · **Referencias Cruzadas:** AB-10, AB-19, AB-43, AB-45, AB-46

### 44.1 Intención Artística
Unificar el estilo visual sobre Unity 6 LTS URP Forward+ asegurando que shaders, iluminación, reflejos, escalado dinámico y antialiasing trabajen juntos para ofrecer una imagen nítida, libre de aliasing molesto y visualmente homogénea entre dispositivos.

### 44.2 Objetivos Visuales y Lenguaje Estético
- Garantizar soporte nativo de `SRP Batcher` en el 100% de shaders personalizados creados en Shader Graph o HLSL.
- Mantener fidelidad material entre PC (DLSS/FSR/TAA + Sombras Cascada 4 niveles), Tablet (MSAA 2x/TAA + 2 Cascadas) y Móvil (Dynamic Resolution + FXAA/SMAA ligero + 1–2 Cascadas).

**Lenguaje y principios estéticos:** Imagen estable y nítida sin "hormigueo" en verjas, cables ni espuma marina; sombras suaves definidas en primer plano con decaimiento limpio hacia distancia.

### 44.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Cualquier shader personalizado que rompa compatibilidad con `SRP Batcher` será rechazado automáticamente en la puerta de Technical Art (`TB-27`, `ADR-001`).
- **[OBLIGATORIO]** Prohibido depender de características gráficas exclusivas de DirectX 12 / Vulkan Desktop (ej. Compute Shaders complejos sin fallback) para elementos visuales esenciales de gameplay.
- **[ESTÁNDAR]** Cero errores de compilación de variantes de shader en OpenGL ES 3.2 / Vulkan Mobile / Metal / DX11-DX12.

### 44.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Las vallas metálicas de zonas industriales usan alfa con Mipmap Alpha Coverage o distancia de fade gradual para evitar parpadeo pixelado al caminar frente a ellas en iPad y Android.
- **[EVITAR]** Crear 30 variantes innecesarias de Shader Graph independientes por pequeño cambio de textura en vez de usar un único Shader Maestro con Material Instances.

### 44.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Frametime estable sin micro-congelaciones al apuntar rápido o entrar en zonas nuevas (`GDB-06`, `TB-28`–`TB-30`).
- **Relación con Narrativa:** Mantiene intacta la atmósfera cinematográfica independientemente de en qué dispositivo juegue cada miembro de la escuadra.
- **Limitaciones e Impacto Técnico (TB):** Límite estricto de Shader Variants recopiladas y precalentadas (`ShaderVariantCollection`) en Build Pipeline (`TB-40`) para eliminar stutters de compilación de shaders en partida.

### 44.6 Criterios de Aprobación
- Verificación en RenderDoc / Unity Frame Debugger: número de pases, compatibilidad SRP Batcher y ausencia de fallbacks rotos.

---

## 45. LOD artístico (`AB-45`)

**Responsable:** Technical Art Director & Environment Lead · **Trazabilidad GDB:** GDB-07, GDB-09, GDB-31 · **Trazabilidad TB:** TB-12, TB-13, TB-28, TB-29, TB-30 · **Afecta ante cambios:** PE-TB-1.0, QA Bible · **Referencias Cruzadas:** AB-20, AB-25, AB-31, AB-44, AB-46

### 45.1 Intención Artística
Diseñar cadenas de Nivel de Detalle (LOD0 -> LOD1 -> LOD2 -> LOD3/Impostor/HLOD) que preserven la silueta exterior y la lectura cromática sin saltos visibles ("popping") mientras reducen drásticamente vértices y materiales a media y larga distancia.

### 45.2 Objetivos Visuales y Lenguaje Estético
- Preservar el contorno reconocible de edificios, árboles, vehículos y personajes a través de cada transición de LOD.
- Integrar los HLODs de cuadrante (`TB-12`) con los horizontes del Estrecho para ver Puerto Bahía desde Cabo Negro sin coste prohibitivo.

**Lenguaje y principios estéticos:** Degradación inteligente: primero desaparecen tornillos, manillas y micro-biseles (LOD1); luego se simplifican cornisas y se fusionan sub-materiales (LOD2); finalmente permanece una silueta limpia en un único material (LOD3/HLOD).

```text
[CADENA ESTÁNDAR DE LOD ARTISTICO EN PROJECT ESTRECHO]
LOD0 (100% tris, 2-3 mats) : 0m – 18m  (PC/Tablet Hero) | En Móvil se salta en props menores
LOD1 ( 50% tris, 1-2 mats) : 18m – 45m | Punto de entrada estándar en Móvil
LOD2 ( 20% tris, 1 mat   ) : 45m – 110m| Sombras simplificadas / Sin normal map detalle
LOD3 / HLOD (Proxy bloque) : 110m – 1km| Fusión de manzana/edificio en 1 draw call
```

### 45.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Ningún asset hero, vehículo, edificio o árbol entra en repositorio sin su cadena completa de LODs + Lightmap/HLOD UV2 válidos.
- **[OBLIGATORIO]** Prohibido usar decimación automática ciega que destruya la curvatura de ruedas, cúpulas de faros o bordes de ventanas.
- **[ESTÁNDAR]** Transición suave mediante `LOD Crossfade` (Dithered) en PC/Tablet o ajuste calibrado de distancia en Móvil oculto tras perspectiva atmosférica (`AB-25`).

### 45.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Una grúa portuaria de 45.000 tris en LOD0 baja a 14.000 tris en LOD1, convierte celosías finas en planos alpha-cutout en LOD2 (3.000 tris) y forma parte de un proxy HLOD de 450 tris visto a 900m desde Nueva Ceuta.
- **[EVITAR]** Desplazar el centro de pivote o cambiar bruscamente el color promedio del material entre LOD1 y LOD2 provocando un parpadeo evidente al caminar.

### 45.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Permite detectar vehículos y siluetas de jugadores a distancias largas de francotirador sin que desaparezcan detrás de árboles que aún cargaron (`GDB-09`, `GDB-31`).
- **Relación con Narrativa:** Mantiene visible la escala monumental de puertos, faros y del Peñón desde cualquier punto de la costa.
- **Limitaciones e Impacto Técnico (TB):** En dispositivos móviles (`TB-30`), el parámetro global `LOD Bias` arranca en `0.6–0.75` descartando LOD0 en props distantes y cargando directamente LOD1 para ahorrar RAM y ancho de banda.

### 45.6 Criterios de Aprobación
- Vuelo lineal de cámara de 0m a 300m inspeccionando cada escalón LOD y medidor de popping visual.

---

## 46. Optimización gráfica (`AB-46`)

**Responsable:** Technical Art Director · **Trazabilidad GDB:** GDB-03, GDB-06, GDB-07 · **Trazabilidad TB:** TB-13, TB-28, TB-29, TB-30, TB-43 · **Afecta ante cambios:** PE-TB-1.0, QA Bible, Production Bible · **Referencias Cruzadas:** AB-10, AB-35, AB-42, AB-44, AB-45

### 46.1 Intención Artística
Garantizar que la belleza artística de PROJECT ESTRECHO funcione dentro de los presupuestos reales de GPU, RAM, VRAM y disipación térmica de PC, Tablets y Teléfonos móviles definidos en `TB-28`, `TB-29` y `TB-30`.

### 46.2 Objetivos Visuales y Lenguaje Estético
- Mantener una única fuente artística maestra ("Author High, Scale Clean") con exportaciones automatizadas de texturas y mallas para cada Tier sin degradar la intención visual.
- Eliminar cuellos de botella clásicos en móviles: overdraw transparente, ancho de banda de texturas sin comprimir, exceso de materiales por objeto y shadow casters innecesarios.

**Lenguaje y principios estéticos:** Economía visual inteligente: concentrar resolución de textura y detalle geométrico en la línea de vista del jugador (altura 0.5–3.0m, zonas de combate e interacción) y simplificar tejados altos inaccesibles y fondos lejanos.

```text
[PRESUPUESTO ARTÍSTICO OBJETIVO POR FRAME]
PC High (1440p 60+ FPS)   : <= 1.8M tris | <= 1.400 Draw Calls | Tex Max 2048px (BC7)
Tablet (60 FPS estables)  : <= 750k tris | <=   550 Draw Calls | Tex Max 1024px (ASTC 6x6)
Móvil (30–60 FPS estables): <= 350k tris | <=   250 Draw Calls | Tex Max 512/1024 (ASTC 8x8)
```

### 46.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todos los small props decorativos deben marcar `Cast Shadows = Off` (proyectan sombra solo edificio, árbol grande, vehículo y personaje `TB-30`).
- **[OBLIGATORIO]** Prohibido usar texturas de 4096×4096 en runtime salvo Atlas maestros de terreno/cielo en PC Ultra.
- **[OBLIGATORIO]** Todo nuevo asset o paquete cosmético debe pasar el validador automático de presupuesto antes de entrar en `main` (`TB-39`, `TB-43`).
- **[ESTÁNDAR]** Uso obligatorio de Texture Streaming (`Mipmap Streaming`) en Unity 6 LTS para evitar picos de VRAM en cambios rápidos de cámara o viajes en vehículo.

### 46.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** En Puerto Bahía, 80 cajas de pescado, barriles y palets dispersos por un muelle se combinan en mallas estáticas por sector usando 1 solo Atlas ORM, bajando de 240 draw calls a 6 sin cambio visual perceptible.
- **[EVITAR]** Poner un candado metálico de 5 centímetros con textura 2048×2048 y 4.000 polígonos sobre una puerta en la playa.

### 46.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Asegura respuesta precisa de puntería y conducción en sesiones de 45+ minutos en móvil sin caída térmica brusca de FPS (`GDB-03`, `GDB-06`).
- **Relación con Narrativa:** Protege la inmersión evitando parpadeos, texturas borrosas tardías o tirones en cinemáticas y diálogos.
- **Limitaciones e Impacto Técnico (TB):** Alineado 100% con `TB-13` (Memoria), `TB-28` (PC), `TB-29` (Tablet) y `TB-30` (Móvil / Thermal Throttling).

### 46.6 Criterios de Aprobación
- Validación automática nocturna en granja de dispositivos reales (`TB-43`) dentro de presupuestos por Tier.

---

## 47. Accesibilidad visual (`AB-47`)

**Responsable:** UI Art Director & Art Director · **Trazabilidad GDB:** GDB-04, GDB-34, GDB-35 · **Trazabilidad TB:** TB-27, TB-43 · **Afecta ante cambios:** PE-GDB-1.0, QA Bible, UI/UX · **Referencias Cruzadas:** AB-08, AB-33, AB-37, AB-38, AB-39

### 47.1 Intención Artística
Cumplir rigurosamente el principio de Accesibilidad (`GDB-35`) desde el plano artístico: hacer que personas con daltonismo, baja visión, sensibilidad a destellos o pantallas bajo luz solar directa puedan disfrutar PROJECT ESTRECHO con igualdad de oportunidades.

### 47.2 Objetivos Visuales y Lenguaje Estético
- Garantizar que ninguna mecánica dependa únicamente de diferenciar rojo vs verde o azul vs amarillo.
- Ofrecer modos visuales dedicados en Ajustes (`SettingsManager`) para daltonismo (Protanopía, Deuteranopía, Tritanopía), Alto Contraste de UI/Retícula, Escalado Tipográfico (85%–135%) y Reducción de Destellos/Movimiento de Cámara.

**Lenguaje y principios estéticos:** Redundancia semántica universal: Color + Forma Geométrica Única + Etiqueta/Patrón (ej. estado crítico = rojo + triángulo/pulso + texto; construcciones válidas vs inválidas = ámbar/cian limpio vs rojo con trama rayada diagonal).

### 47.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Prohibido usar flashes estroboscópicos intensos (> 3 Hz a pantalla completa) en relámpagos de tormenta, fogonazos o daños críticos para prevenir riesgos fotosensibles (`GDB-35`).
- **[OBLIGATORIO]** Toda retícula de puntería, marcador de facción y alerta de daño debe permitir personalización de color y grosor desde el menú de Accesibilidad.
- **[ESTÁNDAR]** Contraste mínimo de texto en UI y subtítulos >= 4.5:1 (recomendado 7:1 en subtítulos con caja opaca opcional configurada por el jugador).

### 47.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al colocar una Barricada en modo construcción con daltonismo activo, el jugador no depende de distinguir verde vs rojo: la vista previa válida muestra contorno continuo suave y patrón limpio, mientras la inválida muestra contorno discontinuo con trama de cruces.
- **[EVITAR]** Aplicar un filtro de daltonismo barato sobre toda la imagen 3D deformando el arte del mundo en vez de adaptar únicamente los canales de información de UI, marcadores, VFX de equipo y señales tácticas.

### 47.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Amplía la base real de jugadores competitivos y cooperativos permitiendo lectura clara en cualquier entorno (`GDB-04`, `GDB-35`).
- **Relación con Narrativa:** Subtítulos claros con identificación nominal de hablante permiten seguir la narrativa y radio sin audio alto.
- **Limitaciones e Impacto Técnico (TB):** Paletas accesibles gestionadas mediante Theme Tokens en UI Toolkit y parámetros globales de material para marcadores/construcción (`TB-27`, `SettingsManager`).

### 47.6 Criterios de Aprobación
- Pruebas sistemáticas con simuladores de ceguera cromática + checklist de accesibilidad AAA (Xbox Accessibility Guidelines / WCAG AA).

---

# Parte IX: Riesgos Artísticos, Evolución 5 Años y Apéndices

## 48. Riesgos artísticos (`AB-48`)

**Responsable:** Art Director & Technical Art Director · **Trazabilidad GDB:** GDB-01, GDB-29, GDB-38, GDB-42 · **Trazabilidad TB:** TB-38, TB-43, TB-48 · **Afecta ante cambios:** Business Bible, Live Ops v1.2.5, PE-TB-1.0, PE-GDB-1.0 · **Referencias Cruzadas:** AB-01, AB-04, AB-29, AB-46, AB-49

### 48.1 Intención Artística
Anticipar las amenazas creativas, de producción y técnicas que podrían fragmentar la identidad visual de PROJECT ESTRECHO durante desarrollo y años de servicio en vivo, asignando protocolos preventivos concretos.

### 48.2 Objetivos Visuales y Lenguaje Estético
- Identificar los 6 mayores riesgos artísticos: 1) Deriva estilística por subcontratación externa (outsourcing); 2) Ruptura tonal por cosméticos Live Ops estridentes ("Fortnite-ización"); 3) Inconsistencia visual entre PC Ultra y Móvil Base; 4) Saturación de ruido/tiling en mundo abierto de 3200×3200m+; 5) Problemas legales/sensibles por similitud excesiva con enclaves reales; 6) Desbordamiento de VRAM/Fillrate en eventos masivos (Carnaval, Temporal).

**Lenguaje y principios estéticos:** Gobernanza proactiva mediante guías visuales cerradas, Look-Dev kits obligatorios y auditorías semanales de dirección artística ("Art Review Dailies").

### 48.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Todo proveedor externo o nuevo artista recibe el paquete "Estrecho Visual Starter Kit" (paleta bloqueada, ball de calibración, props escala métrica y ejemplos de rechazo).
- **[OBLIGATORIO]** Cualquier cosmético estacional (Halloween, Navidad, Carnaval `Live Ops v1.2.5`) debe pasar el "Test de Mundo Realista": si parece un disfraz plástico moderno imposible en el Estrecho, se reinterpreta con materiales artesanales reales (ej. máscaras de carnaval pintadas a mano sobre tela y cartón piedra en Nueva Ceuta).
- **[ESTÁNDAR]** Revisión quincenal de capturas aleatorias del mapa completo comparándolas contra el Moodboard maestro.

### 48.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Para Halloween, en lugar de calabazas luminosas de neón y esqueletos fluorescentes, el Festival de Otoño Costero usa faroles de papel pergamino cálido, velas en tarros de cristal, telones oscuros con salitre y pinturas faciales artesanales.
- **[EVITAR]** Aprobar cosméticos excéntricos a última hora por presión comercial destruyendo la credibilidad inmersiva del mundo en seis meses.

### 48.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Protege la claridad táctica, la paridad visual competitiva y el rendimiento estable a largo plazo.
- **Relación con Narrativa:** Garantiza que las expansiones y eventos futuros se sientan parte orgánica de la misma historia del Estrecho.
- **Limitaciones e Impacto Técnico (TB):** Todo riesgo técnico de rendimiento derivado de arte dispara alertas en los gates automáticos de `TB-43` y `TB-48`.

### 48.6 Criterios de Aprobación
- Acta de revisión del Comité de Revisión de Biblias verificando cumplimiento de mitigación antes de cada hito mayor.

---

## 49. Evolución visual durante cinco años de Live Operations (`AB-49`)

**Responsable:** Art Director & Creative Director · **Trazabilidad GDB:** GDB-37, GDB-38, GDB-39, GDB-40 · **Trazabilidad TB:** TB-38, TB-46, TB-49 · **Afecta ante cambios:** PE-GDB-1.0, PE-TB-1.0, Business Bible, Narrative Bible · **Referencias Cruzadas:** AB-03, AB-09, AB-15, AB-48, AB-50

### 49.1 Intención Artística
Trazar la progresión estética ordenada de PROJECT ESTRECHO a lo largo de los 5 años del Roadmap v1.2.5 (`LiveOpsManager`), asegurando que cada expansión anual y temporada refresque el mundo visualmente sin perder su identidad fundacional.

### 49.2 Objetivos Visuales y Lenguaje Estético
- Año 1 (Estrecho Base + Expansión Gibraltar): Consolidar el contraste luz mediterránea vs galerías subterráneas de piedra caliza y fortificaciones militares del Peñón (`AB-15`).
- Año 2 (Expansión Aeropuerto): Introducir arquitectura civil contemporánea de gran escala acristalada, pistas de aterrizaje abiertas batidas por viento, torres de control e iluminación nocturna de pista.
- Año 3 (Expansión Islas del Estrecho): Potenciar la estética marítima abierta, faros aislados antiguos, arrecifes turquesa-profundo, cabañas de pescadores, oleaje avanzado (`TB-49`) y convoyes navales.
- Año 4 (Expansión La Sierra): Elevar el mapa hacia altitud orográfica, bosques densos de pinsapos/encinas, niebla de montaña fría, presas hidráulicas y clima invernal de altitud.
- Año 5+ (Consolidación & Mejora Visual Generacional): Actualización gradual de shaders de agua/atmósfera en hardware nuevo manteniendo 100% compatibilidad de activos y lectura original.

**Lenguaje y principios estéticos:** Expansión armónica de la paleta maestra: cada nueva expansión añade un sub-tono regional distintivo conectado mediante la misma iluminación solar, cal, óxido y acento Ámbar Faro.

### 49.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Ninguna actualización gráfica anual puede obligar a desechar o romper el estilo de zonas del Año 1; los mejoras de iluminación y materiales maestros se aplican progresivamente manteniendo el equilibrio cromático previo.
- **[OBLIGATORIO]** Cada temporada del Pase del Estrecho (100 niveles) cuenta con una temática visual documentada 6 meses antes en consenso con Narrativa y Diseño.
- **[ESTÁNDAR]** Libro de estilo suplementario de 10 páginas ("Expansion Art Addendum") aprobado por el Comité de Revisión de Biblias antes de iniciar producción de cada año.

### 49.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Al llegar la expansión `La Sierra` en Año 4, los pinares mediterráneos costeros transicionan gradualmente en altitud hacia roca gris alpina, niebla fría y arquitectura de piedra pizarra serrana conservando exactamente el mismo sistema modular y shader PBR.
- **[EVITAR]** Dejar las zonas originales del Año 1 visualmente desatendidas mientras las expansiones del Año 4 usan otra iluminación o escala incompatible.

### 49.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Mantiene viva la emoción de descubrimiento visual y rejugabilidad durante años (`GDB-37`, `GDB-38`, `GDB-40`).
- **Relación con Narrativa:** Refleja visualmente el paso del tiempo en el Estrecho: nuevas rutas reabiertas, refugios prósperos y amenazas que mutan en nuevas geografías.
- **Limitaciones e Impacto Técnico (TB):** Sincronizado con `TB-46` (Compatibilidad con futuras expansiones) y `TB-49` (Plan de evolución tecnológica a 5 años).

### 49.6 Criterios de Aprobación
- Revisión anual del Comité de Revisión de Biblias comparando capturas lado a lado Año N vs Año 1.

---

## 50. Apéndices, glosario y referencias cruzadas (`AB-50`)

**Responsable:** Art Director & Technical Art Director · **Trazabilidad GDB:** GDB-01, GDB-02, GDB-44 · **Trazabilidad TB:** TB-06, TB-07, TB-39, TB-50 · **Afecta ante cambios:** Todas las Biblias del Estudio (Comité de Revisión) · **Referencias Cruzadas:** AB-01, AB-02, AB-48, AB-49

### 50.1 Intención Artística
Centralizar las herramientas operativas de gobernanza visual: normas del Comité de Revisión de Biblias, matriz completa de trazabilidad hacia `PE-GDB-1.0` y `PE-TB-1.0`, convenciones oficiales de nomenclatura de assets en Unity 6 LTS, flujo de aprobación y glosario artístico unificado.

### 50.2 Objetivos Visuales y Lenguaje Estético
- Servir como punto único de verificación para leads de arte, concept artists, modeladores, technical artists y productores.
- Asegurar que cualquier modificación futura registre qué Biblias quedan impactadas antes de recibir aprobación.

**Lenguaje y principios estéticos:** Documentación viva versionada e indexada directamente junto a las tablas inmutables de `DataManager` (`art_bible`) y el documento maestro `/ART_BIBLE.md`.

### 50.3 Reglas Obligatorias y Estándares de Calidad
- **[OBLIGATORIO]** Comité de Revisión de Biblias: Ninguna Biblia nueva ni adenda de expansión se aprueba sin auditar trazabilidad hacia `PE-GDB-1.0` y `PE-TB-1.0`.
- **[OBLIGATORIO]** Toda nomenclatura de mallas, materiales, texturas, prefabs y UI en Unity debe obedecer la tabla oficial (`SM_`, `SK_`, `M_`, `MI_`, `T_`, `FX_`, `UI_`, `PFB_`) descrita en `AB-50` y verificada por `TB-07` / `TB-39`.
- **[ESTÁNDAR]** Cobertura 100% de trazabilidad: ninguno de los 50 capítulos de esta Art Bible queda huérfano sin relación explícita con GDB y TB.

### 50.4 Ejemplos Prácticos y Errores Frecuentes
- **[EJEMPLO]** Antes de introducir un nuevo barco patrullero en Año 3, el Vehicle Art Lead verifica `AB-32`, comprueba las cotas físicas en `TB-24` y `GDB-19`, registra la afectación en `Live Ops` y nombra el recurso `SK_Boat_PatrolGuard_LOD0`.
- **[EVITAR]** Subir texturas como `final_v2_buena_DEF.png` rompiendo convenciones del Build Pipeline y generando duplicados ocultos en memoria.

### 50.5 Impacto Gameplay, Narrativa y Limitaciones Técnicas
- **Impacto sobre Gameplay (GDB):** Elimina fricciones entre diseño, arte e ingeniería manteniendo entregas limpias y consistentes.
- **Relación con Narrativa:** Preserva el canon visual y tonal del mundo de PROJECT ESTRECHO durante toda su vida útil.
- **Limitaciones e Impacto Técnico (TB):** Validadores automáticos en `Estrecho.Tools` (`TB-39`) comprueban prefijos de archivo y ubicación de carpeta antes de permitir commit.

### 50.6 Criterios de Aprobación
- Firma oficial del Comité de Revisión de Biblias (Creative Director, CTO, Art Director, QA Lead).

---

# Apéndice A: Matriz de Trazabilidad Bidireccional Completa

| Capítulo Art | Responsable | Dependencias GDB | Dependencias TB | Biblias Afectadas ante Cambios |
| --- | --- | --- | --- | --- |
| AB-01 · Visión artística | Art Director & Creative Director | GDB-01, GDB-02, GDB-07, GDB-08 | TB-01, TB-27, TB-28, TB-29, TB-30 | PE-GDB-1.0, PE-TB-1.0, Narrative Bible |
| AB-02 · Filosofía visual | Art Director | GDB-02, GDB-06, GDB-35 | TB-02, TB-27, TB-48 | PE-GDB-1.0, PE-TB-1.0, QA Bible |
| AB-03 · Objetivos estéticos | Art Director & Creative Director | GDB-03, GDB-08, GDB-09, GDB-38 | TB-03, TB-27, TB-28, TB-29, TB-30 | PE-GDB-1.0, PE-TB-1.0, Business Bible |
| AB-04 · Identidad visual de PROJECT ESTRECHO | Art Director & Principal Concept Artist | GDB-01, GDB-07, GDB-08 | TB-12, TB-13, TB-27 | Narrative Bible, Business Bible, PE-GDB-1.0 |
| AB-05 · Influencias y referencias | Art Director & Principal Concept Artist | GDB-01, GDB-04, GDB-20 | TB-27, TB-46 | Narrative Bible, Art Bible Apéndices |
| AB-06 · Lenguaje artístico | Art Director & Technical Art Director | GDB-05, GDB-10, GDB-17 | TB-16, TB-25, TB-27, TB-39 | PE-TB-1.0, PE-GDB-1.0 |
| AB-07 · Dirección de color | Art Director & Lighting Lead | GDB-06, GDB-25, GDB-34, GDB-35 | TB-27, TB-30 | UI Art, PE-GDB-1.0, PE-TB-1.0 |
| AB-08 · Psicología del color | Art Director & UI Art Director | GDB-06, GDB-11, GDB-25, GDB-35 | TB-27, TB-30 | Narrative Bible, UI/UX Design, PE-GDB-1.0 |
| AB-09 · Paletas cromáticas | Art Director & Environment Art Director | GDB-08, GDB-25, GDB-38, GDB-40 | TB-15, TB-27, TB-40 | Business Bible, Live Ops v1.2.5, PE-TB-1.0 |
| AB-10 · Materiales principales | Technical Art Director & Material Lead | GDB-05, GDB-20 | TB-25, TB-27, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-11 · Tratamiento de superficies | Material Lead & Environment Art Director | GDB-09, GDB-10, GDB-17 | TB-27, TB-29, TB-30 | PE-TB-1.0, Narrative Bible |
| AB-12 · Arquitectura general | Environment Art Director | GDB-07, GDB-08, GDB-10, GDB-17 | TB-12, TB-16, TB-25, TB-27 | PE-TB-1.0, Level Design (GDB-08) |
| AB-13 · Arquitectura de Nueva Ceuta | Environment Art Director | GDB-08, GDB-25, GDB-29, GDB-38 | TB-12, TB-13, TB-29, TB-30, TB-38 | Live Ops v1.2.5, Narrative Bible, PE-TB-1.0 |
| AB-14 · Arquitectura de Puerto Bahía | Environment Art Director | GDB-08, GDB-15, GDB-19, GDB-25, GDB-29 | TB-12, TB-24, TB-27, TB-30 | PE-GDB-1.0, PE-TB-1.0, Live Ops v1.2.5 |
| AB-15 · Arquitectura de Gibraltar | Environment Art Director & Expansion Art Lead | GDB-08, GDB-29, GDB-40 | TB-11, TB-12, TB-46, TB-49 | Narrative Bible, Live Ops v1.2.5, PE-TB-1.0 |
| AB-16 · Zonas industriales | Environment Art Director | GDB-08, GDB-16, GDB-24, GDB-25 | TB-16, TB-25, TB-27 | PE-GDB-1.0, PE-TB-1.0 |
| AB-17 · Costa y playas | Environment Art Director & Terrain Lead | GDB-07, GDB-09, GDB-18, GDB-19 | TB-12, TB-24, TB-27, TB-30 | PE-TB-1.0, PE-GDB-1.0 |
| AB-18 · Puertos | Environment Art Director | GDB-10, GDB-15, GDB-19, GDB-29 | TB-24, TB-25, TB-27 | PE-GDB-1.0, PE-TB-1.0 |
| AB-19 · Mar y agua | Technical Art Director & VFX Lead | GDB-19, GDB-20, GDB-29 | TB-24, TB-27, TB-28, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-20 · Vegetación | Environment Art Director & Foliage Artist | GDB-07, GDB-11, GDB-20, GDB-22 | TB-12, TB-27, TB-29, TB-30 | PE-TB-1.0, PE-GDB-1.0 |
| AB-21 · Rocas y geología | Environment Art Director | GDB-07, GDB-09, GDB-10, GDB-40 | TB-16, TB-25, TB-27, TB-30 | PE-TB-1.0, Level Design |
| AB-22 · Climatología visual | Lighting Lead & VFX Lead | GDB-11, GDB-20, GDB-29 | TB-10, TB-27, TB-29, TB-30, TB-38 | PE-GDB-1.0, PE-TB-1.0, Audio Design |
| AB-23 · Ciclo día/noche | Lighting Lead & Technical Art Director | GDB-21, GDB-24, GDB-35 | TB-27, TB-28, TB-29, TB-30 | PE-GDB-1.0, PE-TB-1.0, QA Bible |
| AB-24 · Iluminación global | Lighting Lead & Technical Art Director | GDB-06, GDB-21, GDB-35 | TB-27, TB-28, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-25 · Niebla y atmósfera | Lighting Lead & Technical Art Director | GDB-07, GDB-09, GDB-20, GDB-25 | TB-12, TB-27, TB-29, TB-30 | PE-TB-1.0, PE-GDB-1.0 |
| AB-26 · Personajes principales | Character Art Director | GDB-11, GDB-12, GDB-13, GDB-30, GDB-31 | TB-19, TB-25, TB-26, TB-30 | PE-TB-1.0, PE-GDB-1.0, Business Bible (Cosméticos) |
| AB-27 · NPC civiles | Character Art Director | GDB-15, GDB-23, GDB-26, GDB-27 | TB-17, TB-26, TB-30 | Narrative Bible, PE-TB-1.0 |
| AB-28 · Facciones | Character Art Director & Principal Concept Artist | GDB-22, GDB-24, GDB-25, GDB-31 | TB-16, TB-17, TB-26 | Narrative Bible, PE-GDB-1.0, Live Ops v1.2.5 |
| AB-29 · Vestimenta | Character Art Director & Live Ops Art Lead | GDB-13, GDB-31, GDB-36, GDB-38 | TB-19, TB-26, TB-30, TB-38 | Business Bible, Live Ops v1.2.5, PE-TB-1.0 |
| AB-30 · Armas | Hard Surface Weapon Lead & VFX Lead | GDB-05, GDB-16, GDB-31, GDB-38 | TB-25, TB-26, TB-27, TB-38 | Live Ops v1.2.5, PE-GDB-1.0, PE-TB-1.0 |
| AB-31 · Vehículos terrestres | Vehicle Art Lead & Technical Artist | GDB-18, GDB-30, GDB-38 | TB-23, TB-25, TB-27, TB-38 | Live Ops v1.2.5, PE-TB-1.0, PE-GDB-1.0 |
| AB-32 · Embarcaciones | Vehicle Art Lead & Environment Art Director | GDB-19, GDB-20, GDB-29, GDB-38 | TB-24, TB-25, TB-27, TB-30 | PE-TB-1.0, Live Ops v1.2.5, PE-GDB-1.0 |
| AB-33 · Objetos interactivos | Principal Concept Artist & UI Art Director | GDB-11, GDB-13, GDB-16, GDB-17, GDB-35 | TB-19, TB-22, TB-27, TB-30 | PE-GDB-1.0, UI/UX, QA Bible |
| AB-34 · Interiores | Environment Art Director & Lighting Lead | GDB-08, GDB-17, GDB-34, GDB-38 | TB-12, TB-16, TB-22, TB-27 | Live Ops v1.2.5, PE-TB-1.0, Narrative Bible |
| AB-35 · Props | Environment & Props Lead | GDB-07, GDB-08, GDB-09 | TB-13, TB-25, TB-27, TB-30 | PE-TB-1.0, QA Bible |
| AB-36 · Señalética | UI Art Director & Environment Art Director | GDB-06, GDB-09, GDB-25, GDB-34 | TB-27, TB-30 | Narrative Bible, Level Design, UI Design |
| AB-37 · UI visual | UI Art Director | GDB-06, GDB-34, GDB-35, GDB-38 | TB-28, TB-29, TB-30, TB-39 | PE-GDB-1.0, PE-TB-1.0, QA Bible |
| AB-38 · Iconografía | UI Art Director & Icon Artist | GDB-11, GDB-13, GDB-34, GDB-35 | TB-28, TB-29, TB-30 | PE-GDB-1.0, Business Bible |
| AB-39 · Tipografía | UI Art Director | GDB-26, GDB-34, GDB-35 | TB-28, TB-29, TB-30 | Localization, PE-GDB-1.0 |
| AB-40 · Animaciones desde la perspectiva artística | Animation Director & Character Art Director | GDB-05, GDB-10, GDB-22, GDB-24, GDB-38 | TB-25, TB-26, TB-30 | PE-TB-1.0, PE-GDB-1.0, Live Ops v1.2.5 |
| AB-41 · VFX | VFX Art Director & Technical Art Director | GDB-05, GDB-17, GDB-19, GDB-38 | TB-13, TB-27, TB-29, TB-30 | PE-TB-1.0, Live Ops v1.2.5, QA Bible |
| AB-42 · Partículas | VFX Lead & Technical Artist | GDB-11, GDB-18, GDB-20 | TB-13, TB-27, TB-28, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-43 · Postprocesado | Lighting Lead & Technical Art Director | GDB-06, GDB-11, GDB-21, GDB-35 | TB-27, TB-28, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-44 · Renderizado artístico | Technical Art Director & Rendering Engineer | GDB-03, GDB-06 | TB-27, TB-28, TB-29, TB-30, TB-40 | PE-TB-1.0, Build Pipeline |
| AB-45 · LOD artístico | Technical Art Director & Environment Lead | GDB-07, GDB-09, GDB-31 | TB-12, TB-13, TB-28, TB-29, TB-30 | PE-TB-1.0, QA Bible |
| AB-46 · Optimización gráfica | Technical Art Director | GDB-03, GDB-06, GDB-07 | TB-13, TB-28, TB-29, TB-30, TB-43 | PE-TB-1.0, QA Bible, Production Bible |
| AB-47 · Accesibilidad visual | UI Art Director & Art Director | GDB-04, GDB-34, GDB-35 | TB-27, TB-43 | PE-GDB-1.0, QA Bible, UI/UX |
| AB-48 · Riesgos artísticos | Art Director & Technical Art Director | GDB-01, GDB-29, GDB-38, GDB-42 | TB-38, TB-43, TB-48 | Business Bible, Live Ops v1.2.5, PE-TB-1.0, PE-GDB-1.0 |
| AB-49 · Evolución visual durante cinco años de Live Operations | Art Director & Creative Director | GDB-37, GDB-38, GDB-39, GDB-40 | TB-38, TB-46, TB-49 | PE-GDB-1.0, PE-TB-1.0, Business Bible, Narrative Bible |
| AB-50 · Apéndices, glosario y referencias cruzadas | Art Director & Technical Art Director | GDB-01, GDB-02, GDB-44 | TB-06, TB-07, TB-39, TB-50 | Todas las Biblias del Estudio (Comité de Revisión) |

# Apéndice B: Matriz Maestra de Color y Calibración PBR

| Color | Hex | Rango PBR | Rol 60-30-10 | Uso Regional / Facción | Efecto Psicológico |
| --- | --- | --- | --- | --- | --- |
| Cal Salina de Fachada | `#E4DFD5` | sRGB 228,223,213 (Albedo <= 0.85) | 60% Dominante | Nueva Ceuta, pueblos blancos costeros, muretes de puerto | Luminosidad limpia del sur, contraste nítido para siluetas oscuras en exterior |
| Caliza del Peñón | `#8C877C` | sRGB 140,135,124 (Roughness 0.78–0.92) | 60% Dominante | Acantilados, Sierra, fortificaciones de Gibraltar, escolleras | Solidez geológica, antigüedad tectónica y anclaje realista del horizonte |
| Asfalto Salitre | `#2B313A` | sRGB 43,49,58 (Min safe dark) | 30% Estructural | Carreteras costeras, pistas portuarias, patios industriales | Tensión contenida y legibilidad de marcas viales y vehículos |
| Azul Estrecho Profundo | `#16384B` | Volumen agua absorción profunda | 60% Dominante | Aguas abiertas del Estrecho, canales profundos de navegación | Profundidad, respeto marítimo y separación visual costa vs mar |
| Óxido Ferroso Portuario | `#8D492C` | sRGB 141,73,44 (Matte 0.82) | 30% Estructural | Contenedores, grúas de Puerto Bahía, cascos varados, Desguace Este | Desgaste histórico, huella del viento de Levante y memoria industrial |
| Monte Bajo Mediterráneo | `#5E6B4D` | sRGB 94,107,77 (Foliage subsurface) | 30% Estructural | Acebuches, pinos piñoneros, matorral costero, laderas de sierra | Aridez viva resiliente; evita verdes tropicales o sintéticos irreales |
| Ámbar Baliza del Faro | `#D97706` | UI CTA + Emissive moderado | 10% Acento | Hermandad del Faro, balizas seguras, foco activo UI, señales de refugio | Guía esperanzadora en la niebla, calor humano y prioridad de lectura |
| Azul Naval Guardia | `#2563EB` | sRGB 37,99,235 (Desaturado en tela) | 10% Acento | Guardia del Estrecho, patrulleras, aduanas y controles de carretera | Autoridad disciplinada, orden institucional y rápida identificación amigo/patrulla |
| Ocre Bruma / Carmín Peligro | `#DC2626` | sRGB 220,38,38 (En señalética/combate) | 10% Acento | Cartel de la Bruma (pañuelos/marcas), alerta biológica, daño crítico | Urgencia táctica inmediata, hostilidad y peligro ambiental |
| Verde Espora Contenido | `#4D7C4F` | Matte orgánico con rim tenue nocturno | 10% Acento | Núcleos infecciosos, zonas contaminadas, indicadores de infección | Amenaza biológica creíble sin caer en neón radioactivo de ciencia ficción |

# Apéndice C: Registro de Decisiones Artísticas (`ADR-ART`)

## ADR-ART-001: Estética Mediterránea Contemporánea de Realismo Estilizado Contenido (OBLIGATORIA)
- **Contexto:** El fotorrealismo extremo lleno de micro-ruido colapsa visualmente en pantallas móviles comprimidas y dificulta la lectura de combate; el cartoon estilizado rompería el tono maduro de supervivencia.
- **Decisión:** Adoptar Grounded Stylized Realism: arquitectura y proporciones verosímiles inspiradas en el Estrecho sin copiar enclaves reales, con áreas limpias de descanso visual (regla 70/30) y biseles legibles.
- **Consecuencias visuales:** Identidad visual única reconocible instantáneamente y lectura clara en pantallas desde 6 pulgadas hasta monitores 4K.
- **Alineación GDB / TB:** GDB-01, GDB-04, GDB-06 · TB-01, TB-27, TB-30
- **Capítulos relacionados:** AB-01, AB-02, AB-04, AB-06

## ADR-ART-002: Calibración PBR Estricta y Regla Cromática 60-30-10 (OBLIGATORIA)
- **Contexto:** Las fachadas blancas mediterráneas pueden quemarse con el bloom o cegar al jugador bajo sol cenital si se pintan con valores albedo irreales.
- **Decisión:** Limitar albedo blanco máximo a sRGB #E4DFD5 (<= 0.85 lineal), reservar el 90% del entorno a tonos minerales/portuarios contenidos y concentrar el 10% de acento cromático en facciones, peligros y UI.
- **Consecuencias visuales:** Alto contraste natural entre entorno y siluetas tácticas sin necesidad de ayudas visuales arcade intrusivas.
- **Alineación GDB / TB:** GDB-06, GDB-34, GDB-35 · TB-27, TB-43
- **Capítulos relacionados:** AB-07, AB-08, AB-09, AB-10, AB-43

## ADR-ART-003: Paridad Visual Anti-Pay-to-Win en Tienda, Packs y Pase del Estrecho (OBLIGATORIA)
- **Contexto:** La monetización ética v1.2.5 exige que ningún cosmético otorgue camuflaje extremo, miras superiores ni reducción de perfil.
- **Decisión:** Prohibir trajes monocromos negros puros, trajes tipo ghillie de tienda, miras ópticas alteradas o skins que imiten el uniforme identificable de facciones rivales.
- **Consecuencias visuales:** Cosméticos deseables basados en materiales nobles, desgaste histórico, heráldica de puertos y estilo marítimo sin comprometer la justicia del juego.
- **Alineación GDB / TB:** GDB-02, GDB-31, GDB-38 · TB-15, TB-38, TB-39 (ADR-003)
- **Capítulos relacionados:** AB-28, AB-29, AB-30, AB-31, AB-32, AB-48

## ADR-ART-004: Iluminación Dinámica Unificada (1 Directional Light + Adaptive Probe Volumes) (APROBADA)
- **Contexto:** El ciclo día/noche de 24h impide depender de lightmaps estáticos fijos, pero la iluminación global en tiempo real tradicional es inviable en móviles.
- **Decisión:** Usar 1 única luz direccional activa con sombras (Sol o Luna según franja horaria), Adaptive Probe Volumes en PC/Tablet y Sky/Ground ambient probes ligeras en Móvil sobre URP Forward+.
- **Consecuencias visuales:** Amaneceres y atardeceres dorados con interiores creíbles y noches azuladas navegables sin negros muertos.
- **Alineación GDB / TB:** GDB-21, GDB-35 · TB-27, TB-28, TB-29, TB-30 (ADR-001)
- **Capítulos relacionados:** AB-22, AB-23, AB-24, AB-25, AB-44

## ADR-ART-005: Sincronización Visual-Física del Mar del Estrecho y Embarcaciones (OBLIGATORIA)
- **Contexto:** Si el shader visual del océano difiere de las fuerzas de flotación, las lanchas flotan en el aire o se hunden bajo las olas, rompiendo la inmersión y puntería naval.
- **Decisión:** Compartir exactamente la misma curva de oleaje Gerstner/parámetros de `WeatherManager` entre el shader de agua y la física de `VehicleManager`, añadiendo máscara de agua interior en cada casco.
- **Consecuencias visuales:** Navegación táctil y espectacular en temporales con cero agua traspasando las cubiertas de barcos.
- **Alineación GDB / TB:** GDB-19, GDB-20, GDB-29 · TB-24, TB-25, TB-27
- **Capítulos relacionados:** AB-17, AB-19, AB-22, AB-32

## ADR-ART-006: Estética UI Editorial Marítima (Pizarra Oscura, Ámbar Faro, Cero Slop) (OBLIGATORIA)
- **Contexto:** Los menús deben sentirse serios, legibles tanto en escritorio 1440p como táctiles en móvil, evitando ruido de paneles brillantes genéricos.
- **Decisión:** Establecer lienzos planos `#0B0D10`/`#11151B` con bordes finos de 1px `#242B35`, acento único Ámbar Faro `#D97706`, tipografía 2+1 con numeración tabular y eliminación total de píldoras ornamentales o barras laterales gruesas.
- **Consecuencias visuales:** Interfaz madura, instantánea, accesible WCAG AA y coherente entre menús, inventario, tienda y documentación.
- **Alineación GDB / TB:** GDB-34, GDB-35 · TB-28, TB-29, TB-30
- **Capítulos relacionados:** AB-37, AB-38, AB-39, AB-47

## ADR-ART-007: Author High, Scale Clean — Cadena Única de LODs y Presupuestos Móviles (OBLIGATORIA)
- **Contexto:** Mantener dos juegos artísticos separados (uno PC y otro Móvil) multiplicaría costes e introduciría discrepancias en coberturas y colisiones.
- **Decisión:** Producir una única fuente de geometría modular con cadenas obligatorias LOD0–LOD3/HLOD, donde Móvil entra directamente en LOD1 para props no hero, usa Atlases ORM y desactiva sombras en micro-props.
- **Consecuencias visuales:** Paridad completa de coberturas y composición espacial entre plataformas con rendimiento térmico sostenido en teléfonos.
- **Alineación GDB / TB:** GDB-03, GDB-07 · TB-12, TB-13, TB-28, TB-29, TB-30 (ADR-005)
- **Capítulos relacionados:** AB-12, AB-35, AB-44, AB-45, AB-46

## ADR-ART-008: Gobernanza por Comité de Revisión de Biblias y Trazabilidad Obligatoria (OBLIGATORIA)
- **Contexto:** En proyectos de 5+ años de servicio en vivo, las decisiones de Arte, Diseño e Ingeniería divergen si no existe verificación cruzada vinculante.
- **Decisión:** Instituir el Comité de Revisión de Biblias: cada capítulo exige trazabilidad explícita a `GDB-XX` y `TB-XX`, y todo cambio futuro registra qué Biblias hermanas resultan afectadas.
- **Consecuencias visuales:** Coherencia documental y práctica garantizada entre todas las disciplinas durante producción y expansiones anuales.
- **Alineación GDB / TB:** GDB-44 · TB-46, TB-47, TB-50
- **Capítulos relacionados:** AB-48, AB-49, AB-50

# Apéndice D: Convenciones de Nomenclatura Oficial (Unity 6 LTS)

| Prefijo | Tipo de Recurso | Patrón | Ejemplo | Ruta |
| --- | --- | --- | --- | --- |
| `SM_` | Static Mesh (Arquitectura / Props / Rocas) | `SM_<RegionOCategoria>_<Nombre>_<Variante>` | `SM_Port_Container20ft_RustA` | `Assets/Estrecho/Art/Environment/Meshes/` |
| `SK_` | Skeletal Mesh (Personajes / Armas / Vehículos) | `SK_<Dominio>_<Nombre>_<Variante>` | `SK_Faction_GuardPatrol_VestA` | `Assets/Estrecho/Art/Characters/` |
| `M_ / MI_` | Master Material / Material Instance | `M_<Familia> | MI_<Region>_<Objeto>` | `M_Coast_StuccoMaster / MI_NCeuta_WallCream` | `Assets/Estrecho/Art/Materials/` |
| `T_` | Textura 2D (D=Albedo, N=Normal, ORM=AO/Rough/Metal, E=Emissive) | `T_<Asset>_<Canal>` | `T_Port_CraneYellow_ORM` | `Assets/Estrecho/Art/Textures/` |
| `FX_` | VFX / Sistema de Partículas / Decal | `FX_<Categoria>_<Evento>` | `FX_Water_BowSprayLevante` | `Assets/Estrecho/Art/VFX/` |
| `UI_` | Sprite UI / Icono / Atlas Tipográfico | `UI_<Contexto>_<Elemento>` | `UI_Currency_FaroIcon_MSDF` | `Assets/Estrecho/Art/UI/` |
| `PFB_` | Prefab Ensamblado Listo para Mundo / Streaming | `PFB_<SistemaORegion>_<Nombre>` | `PFB_Building_SentryTurret_Lv1` | `Assets/Estrecho/Prefabs/` |
| `HLOD_` | Malla Proxy Combinada de Cuadrante (400×400m) | `HLOD_<ChunkCoord>_<Grupo>` | `HLOD_S04E02_PuertoBahiaCranes` | `Assets/Estrecho/World/HLOD/` |

# Apéndice E: Glosario Artístico Unificado

| Término | Disciplina | Definición | Capítulos |
| --- | --- | --- | --- |
| **Grounded Stylized Realism** | Dirección Artística | Estilo rector de PROJECT ESTRECHO que combina proporciones y física verosímiles del Estrecho contemporáneo con limpieza formal de siluetas y reducción de micro-ruido para lectura óptima en PC, Tablet y Móvil. | AB-01, AB-02, AB-06 |
| **Regla Cromática 60-30-10** | Color & Lighting | Distribución estricta donde 60% del campo visual lo ocupan tonos minerales/marinos dominantes, 30% superficies portuarias/estructurales y 10% acentos de facción, alerta, botín e interfaz. | AB-07, AB-08, AB-09, AB-37 |
| **Calibración Albedo PBR Segura** | Materiales | Norma física que impide negros absolutos o blancos quemados en texturas difusas (cal máxima en sRGB #E4DFD5 / Albedo <= 0.85) para preservar respuesta correcta ante sol, lluvia y tonemapping ACES. | AB-10, AB-11, AB-43 |
| **Texel Density (Densidad de Téxeles)** | Modelado & UVs | Resolución espacial uniforme de píxeles de textura por metro del mundo (512 px/m en props hero/armas, 256 px/m en arquitectura, 128 px/m en macro-terreno). | AB-06, AB-12, AB-30, AB-35 |
| **Trim Sheet & ORM Packing** | Technical Art | Textura modular continua en franjas arquitectónicas combinada con empaquetado de Ambient Occlusion (R), Roughness (G) y Metallic (B) en un único mapa para ahorrar samplers de GPU móvil. | AB-10, AB-11, AB-12, AB-46 |
| **Adaptive Probe Volumes (APV)** | Iluminación | Sistema de Unity 6 LTS empleado para iluminar indirectamente interiores y fachadas dinámicas a lo largo del ciclo día/noche de 24 horas. | AB-23, AB-24, AB-44 |
| **Water Mask (Stencil / Casco)** | Vehículos Navales & Agua | Volumen oculto dentro del casco de embarcaciones que recorta visualmente el plano del mar evitando que las olas atraviesen el suelo de la cabina en temporales. | AB-19, AB-32 |
| **Regla Anti-P2W Visual** | Personajes & Live Ops | Prohibición normativa de diseñar cosméticos que otorguen camuflaje extremo injusto, reduzcan siluetas de hitbox, amplíen miras de armas o imiten uniformes de otra facción. | AB-26, AB-28, AB-29, AB-30, AB-31, AB-48 |
| **HLOD (Hierarchical Level of Detail)** | Streaming & Optimización | Mallas proxy fusionadas que representan edificios completos o manzanas portuarias en 1–2 draw calls cuando el jugador observa el Estrecho desde > 110 metros. | AB-12, AB-14, AB-45, AB-46 |
| **MSDF Iconography & SDF Fonts** | UI Art | Renderizado vectorial por campos de distancia multi-canal que garantiza nitidez cristalina en iconos y tipografía a cualquier escala DPI desde smartphones hasta monitores 4K. | AB-37, AB-38, AB-39 |
| **Redundancia Semántica Accesible** | Accesibilidad Visual | Principio obligatorio por el cual todo estado de juego o amenaza se expresa simultáneamente mediante color, forma geométrica distinta y texto/patrón para jugadores con daltonismo. | AB-08, AB-33, AB-38, AB-47 |
| **Comité de Revisión de Biblias** | Gobernanza de Estudio | Regla vinculante de aprobación documental que exige no contradecir Biblias previas, mantener matriz de trazabilidad hacia GDB y TB y registrar qué otras Biblias resultan afectadas ante cualquier cambio futuro. | AB-48, AB-49, AB-50 |
