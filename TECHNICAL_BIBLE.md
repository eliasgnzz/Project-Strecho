# PROJECT ESTRECHO — Technical Bible Oficial (Documento Maestro de Ingeniería)

- **Documento ID:** `PE-TB-1.0`
- **Versión:** `1.0.0`
- **Estado:** APROBADO · NORMATIVA DE INGENIERÍA OBLIGATORIA
- **Referencia Maestra:** Game Design Bible 1.0 (PE-GDB-1.0) · Plan Maestro Live Ops v1.2.5
- **Motor Objetivo:** Unity 6 LTS (URP + Netcode + Addressables + Burst/Jobs)
- **Plataformas Objetivo:** PC (Windows / Linux) · Tablets (iPadOS / Android) · Teléfonos Móviles (iOS / Android)
- **Responsables:** CTO · Technical Director · Lead Software Architect · Principal Gameplay Engineer

---

## Control de Versiones y Normas de Mantenimiento

### Historial de Revisiones

| Versión | Hito | Autoría | Resumen |
| --- | --- | --- | --- |
| 0.1 | 2026-Q1 | Lead Software Architect | Definición de `ServiceRegistry`, `EventBus` tipado, `ISystem` por fases y núcleo de 15 gestores. |
| 1.1 | 2026-Q3 | Principal Gameplay Engineer | Integración jugable de mundo abierto, balística, vehículos, IA, construcción y persistencia multi-ranura. |
| 1.2.5 | 2026-Q4 | Technical Director & Backend Lead | Integración de `LiveOpsManager`, tablas inmutables de tienda/pase/eventos y validación estricta sin Pay-to-Win. |
| 1.0.0 (TB) | 2026-12-04 | CTO / Technical Director / Lead Architect | Redacción integral de la Technical Bible 1.0 (50 capítulos, ADRs, matriz de dependencias, estándares CI/CD y plan a 5 años). |

### Normas de Mantenimiento

- Cualquier PR que introduzca un nuevo módulo o altere contratos `ISystem`/`ISaveable`/`IReplicable` debe actualizar la matriz de dependencias y el capítulo TB correspondiente.
- Prohibido introducir dependencias circulares entre ensamblados (Assembly Definitions `.asmdef`); el CI/CD falla automáticamente si se rompe la dirección de dependencias.
- Ninguna modificación técnica puede violar los invariantes de la Game Design Bible 1.0 ni la paridad estadística Anti-P2W del Plan Maestro v1.2.5.
- Las decisiones estructurales irreversibles o de alto coste requieren un nuevo registro ADR numerado y revisión conjunta de Lead Architect y CTO.

---

## Índice Jerárquico Completo (50 Capítulos)

### Parte I — Visión, Filosofía y Principios de Ingeniería (Capítulos 1–4)

- **1. Visión técnica** (`TB-01`) — *CTO & Technical Director*
- **2. Filosofía de ingeniería** (`TB-02`) — *CTO & Lead Software Architect*
- **3. Objetivos técnicos** (`TB-03`) — *Technical Director*
- **4. Principios de arquitectura** (`TB-04`) — *Lead Software Architect*

### Parte II — Estructura Unity, DI, Eventos y Escenas (Capítulos 5–11)

- **5. Estructura completa del proyecto Unity** (`TB-05`) — *Lead Software Architect & Tools Lead*
- **6. Organización de carpetas** (`TB-06`) — *Technical Director & Pipeline Lead*
- **7. Convenciones de nomenclatura** (`TB-07`) — *Lead Software Architect & Art Technical Lead*
- **8. Arquitectura modular** (`TB-08`) — *Lead Software Architect*
- **9. Inyección de dependencias y localización de servicios** (`TB-09`) — *Lead Software Architect*
- **10. Sistema de eventos** (`TB-10`) — *Principal Gameplay Engineer*
- **11. Gestión de escenas** (`TB-11`) — *Principal Engine & Tools Engineer*

### Parte III — Mundo Abierto, Memoria, Persistencia y Datos (Capítulos 12–15)

- **12. Mundo abierto y streaming** (`TB-12`) — *World Streaming & Engine Architect*
- **13. Gestión de memoria** (`TB-13`) — *Performance & Engine Architect*
- **14. Sistema de guardado y persistencia** (`TB-14`) — *Persistence & Backend Architect*
- **15. Gestión de datos** (`TB-15`) — *Systems & Tools Architect*

### Parte IV — IA, Misiones, Economía, Crafteo y Construcción (Capítulos 16–22)

- **16. IA y navegación** (`TB-16`) — *Principal AI Engineer*
- **17. NPC y comportamiento** (`TB-17`) — *Gameplay & Narrative Systems Engineer*
- **18. Sistema de misiones** (`TB-18`) — *Gameplay & Quest Systems Engineer*
- **19. Inventario** (`TB-19`) — *Core Gameplay Engineer*
- **20. Economía** (`TB-20`) — *Backend & Economy Systems Architect*
- **21. Comercio** (`TB-21`) — *Multiplayer Gameplay & Backend Engineer*
- **22. Construcción** (`TB-22`) — *Systems & World Persistence Engineer*

### Parte V — Vehículos, Embarcaciones, Física y Animación (Capítulos 23–26)

- **23. Vehículos terrestres** (`TB-23`) — *Vehicle & Physics Gameplay Engineer*
- **24. Embarcaciones** (`TB-24`) — *Vehicle & Maritime Physics Engineer*
- **25. Física** (`TB-25`) — *Principal Engine & Physics Engineer*
- **26. Animación** (`TB-26`) — *Animation & Character Tech Lead*

### Parte VI — Renderizado y Optimización PC / Tablet / Móvil (Capítulos 27–30)

- **27. Renderizado** (`TB-27`) — *Graphics & Rendering Architect*
- **28. Optimización para PC** (`TB-28`) — *PC Performance & Graphics Lead*
- **29. Optimización para Tablets** (`TB-29`) — *Mobile & Tablet Platform Lead*
- **30. Optimización para Teléfonos móviles** (`TB-30`) — *Mobile Performance Architect*

### Parte VII — Audio, Red, Chat Espacial y Backend (Capítulos 31–34)

- **31. Audio técnico** (`TB-31`) — *Lead Audio Programmer*
- **32. Red y multijugador** (`TB-32`) — *Principal Network Architect*
- **33. Chat de proximidad** (`TB-33`) — *Online & Audio Systems Engineer*
- **34. Backend y servicios online** (`TB-34`) — *Backend & Cloud Infrastructure Lead*

### Parte VIII — Seguridad, Antitrampas, Telemetría y Live Ops (Capítulos 35–38)

- **35. Seguridad** (`TB-35`) — *Security Architect*
- **36. Antitrampas** (`TB-36`) — *Anti-Cheat & Online Security Lead*
- **37. Telemetría** (`TB-37`) — *Data Engineering & Analytics Lead*
- **38. Live Operations** (`TB-38`) — *Live Operations Tech Lead*

### Parte IX — Herramientas, Build, CI/CD, Testing, QA y Logs (Capítulos 39–45)

- **39. Pipeline de herramientas internas** (`TB-39`) — *Tools Engineering Lead*
- **40. Sistema de compilación y Build Pipeline** (`TB-40`) — *Build & Release Engineer*
- **41. Integración continua y despliegue continuo (CI/CD)** (`TB-41`) — *DevOps & Infrastructure Lead*
- **42. Testing automatizado** (`TB-42`) — *Principal Software Engineer & QA Automation Lead*
- **43. QA técnico** (`TB-43`) — *Technical QA Lead*
- **44. Gestión de errores y recuperación** (`TB-44`) — *Principal Reliability Engineer*
- **45. Logging y diagnóstico** (`TB-45`) — *Observability & Tools Engineer*

### Parte X — Expansiones, Versiones, Riesgos, Evolución y Glosario (Capítulos 46–50)

- **46. Compatibilidad con futuras expansiones** (`TB-46`) — *CTO & Lead Software Architect*
- **47. Gestión de versiones** (`TB-47`) — *Release Manager & Backend Lead*
- **48. Riesgos técnicos** (`TB-48`) — *CTO & Technical Director*
- **49. Plan de evolución tecnológica** (`TB-49`) — *CTO & Chief Architect*
- **50. Apéndices, glosario técnico y referencias cruzadas** (`TB-50`) — *Lead Software Architect & Documentation Lead*

- **Apéndice A:** Matriz de Dependencias entre los 20 Sistemas (`ISystem`)
- **Apéndice B:** Registro de Decisiones de Arquitectura (`ADR-001` – `ADR-008`)
- **Apéndice C:** Glosario Técnico Unificado

---

# Parte I: Visión, Filosofía y Principios de Ingeniería

## 1. Visión técnica (`TB-01`)

**Responsable:** CTO & Technical Director · **Relación GDB:** GDB-01, GDB-03, GDB-07 · **Referencias Cruzadas:** TB-02, TB-04, TB-08, TB-28, TB-30

### 1.1 Objetivo
Traducir la visión creativa de la Game Design Bible 1.0 en una plataforma técnica unificada sobre Unity 6 LTS capaz de sostener un mundo abierto persistente, multijugador y multiplataforma (PC, Tablets y Teléfonos móviles) durante más de cinco años de Live Operations.

### 1.2 Arquitectura y Responsabilidades
Arquitectura en capas hexagonales y orientadas a servicios: Núcleo Puro de Dominio (sin dependencia directa de MonoBehaviour) -> Bus de Eventos y Registro de Servicios -> Adaptadores de Motor Unity 6 LTS (URP, Addressables, Physics, Netcode) -> Capa de Presentación UI/HUD reactiva y Adaptadores de Plataforma.

```text
[Presentación / UI & Platform Input]
           |
           v (Comandos / Consultas)
[GameManager + 19 ISystem Desacoplados] <--> [EventBus Tipado]
           |
           v (Contratos IReplicable / ISaveable)
[Unity 6 LTS Runtime (URP / Netcode / Addressables / Jobs)] <--> [Backend Servicios & CDN]
```

**Responsabilidades clave:**
- Garantizar un único repositorio y una sola base de lógica de simulación compartida entre Windows/Linux, iPadOS/Android Tablet e iOS/Android Móvil.
- Mantener la separación estricta entre estado autoritativo del mundo y representación audiovisual.
- Asegurar que la arquitectura de prototipado/validación web actual comparta exactamente los mismos contratos de servicios y eventos que la compilación final en Unity 6 LTS.

### 1.3 Dependencias y Flujo de Datos
- **Dependencias:** PE-GDB-1.0 (Capítulos 1, 3, 7) · Unity 6 LTS SDKs · Backend Cloud Architecture
- **Flujo de Datos:** Input físico -> InputManager (traducción semántica) -> Sistemas de Dominio (validación autoritativa) -> EventBus -> Vista / Audio / Red / Persistencia.

### 1.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cualquier sistema nuevo de gameplay debe poder instanciarse y probarse en tests unitarios sin cargar escenas visuales de Unity.
- **[OBLIGATORIO]** La lógica de simulación crítica nunca se acopla a la tasa de refresco del renderizado (`Update`); opera sobre intervalos deterministas (`FixedUpdate` / `TickContext`).
- **[ESTÁNDAR]** C# 10+ sobre Unity 6 LTS (.NET Standard 2.1 / IL2CPP obligatorio en builds de distribución).
- **[ESTÁNDAR]** Separación estricta mediante Assembly Definitions (`.asmdef`) con grafo acíclico dirigido verificado por CI.

### 1.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Diseñar primero el contrato de interfaz (`ISystem`, `ISaveable`, `IReplicable`) antes de escribir el adaptador visual.
- **[BUENA PRÁCTICA]** Ejecutar perfiles de rendimiento simultáneamente en PC y dispositivo móvil de gama media en cada sprint.
- **[EVITAR]** Poner lógica de negocio (cálculo de daño, economía, progreso de misión) dentro de scripts `MonoBehaviour` acoplados a prefabs visuales.
- **[EVITAR]** Crear ramas de código separadas ("versión móvil" vs "versión PC") en lugar de escalar perfiles de calidad y UI adaptativa.

### 1.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Mantenimiento unificado, paridad total en cross-play y migración fluida hacia futuras expansiones.
- **Limitaciones:** Mayor disciplina inicial en diseño de interfaces y prohibición de atajos rápidos ("spaghetti singletons") en escenas.
- **Impacto en otras áreas:** Arte puede iterar prefabs sin romper código; QA puede automatizar pruebas headless de economía y combate en segundos; Producción obtiene estimaciones predecibles.
- **Criterios de mantenimiento:** Auditoría trimestral del grafo de `.asmdef` y revisión de deuda técnica antes de cada expansión anual.

### 1.7 Ejemplo Práctico
El cálculo de dispersión de la escopeta 12G y propagación de ruido (`CombatManager`) es idéntico en un PC de 144 Hz y un móvil de 30 FPS; solo cambia la densidad de partículas de casquillos y niebla en URP.

### 1.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Divergencia entre la versión móvil y PC por presión de calendario o deuda de rendimiento en dispositivos térmicamente limitados.
- **Estrategias de mitigación:** Presupuestos de CPU/GPU/RAM validados automáticamente cada noche en granjas de dispositivos y feature flags basados en hardware tier.

---

## 2. Filosofía de ingeniería (`TB-02`)

**Responsable:** CTO & Lead Software Architect · **Relación GDB:** GDB-02, GDB-42 · **Referencias Cruzadas:** TB-04, TB-08, TB-09, TB-10, TB-41

### 2.1 Objetivo
Establecer los principios culturales y de código que rigen cada línea escrita en el estudio para impedir la degradación del código a lo largo de 5+ años de servicio en vivo.

### 2.2 Arquitectura y Responsabilidades
Ingeniería basada en contratos explícitos, inmutabilidad de datos maestros, composición sobre herencia y observabilidad de primer orden.

**Responsabilidades clave:**
- Defender los 12 pilares de ingeniería: modularidad absoluta, bajo acoplamiento, alta cohesión, escalabilidad horizontal, rendimiento multiplataforma, código limpio, SOA, seguridad por diseño, automatización, observabilidad, CI/CD y extensibilidad.

### 2.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-01 · Studio Manual · CI/CD Pipeline
- **Flujo de Datos:** Código propuesto -> Revisión por pares + Análisis estático -> Suite de Tests -> Build Multiplataforma -> Telemetría Canary -> Producción.

### 2.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido usar `GameObject.Find`, reflexión en hot-paths o singletons globales implícitos accesibles fuera del `ServiceRegistry`.
- **[OBLIGATORIO]** Toda entrada proveniente de red, almacenamiento local o archivo de usuario se trata como no confiable y se valida con esquemas explícitos.
- **[OBLIGATORIO]** Prohibido duplicar lógica económica o de combate entre cliente y servidor: el núcleo compartido valida en ambos extremos con autoridad del servidor.
- **[ESTÁNDAR]** Cero warnings en compilación (`TreatWarningsAsErrors` activo en módulos Core).
- **[ESTÁNDAR]** Complejidad ciclomática máxima recomendada <= 12 por método; funciones puras en cálculos numéricos.

### 2.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Preferir structs inmutables o spans en memoria (`NativeArray`, `ReadOnlySpan`) dentro de bucles críticos de IA y física.
- **[BUENA PRÁCTICA]** Documentar el "porqué" de las restricciones técnicas no obvias directamente junto al contrato.
- **[EVITAR]** Optimización prematura en rutas frías ilegibles o, por el contrario, asignaciones de memoria `new List<>()` en `Update()` causando picos de Garbage Collector en móviles.

### 2.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Onboarding rápido de nuevos programadores senior y baja tasa de regresiones al activar eventos mundiales o expansiones.
- **Limitaciones:** Requiere revisión de código rigurosa y rechazar hacks temporales durante hitos de presión.
- **Impacto en otras áreas:** Reduce drásticamente el tiempo de depuración de QA y permite a Live Ops desplegar nuevas temporadas sin miedo a romper guardados antiguos.
- **Criterios de mantenimiento:** Reglas automatizadas de Roslyn Analyzers integradas en el IDE y en el pipeline de Pull Requests.

### 2.7 Ejemplo Práctico
Cuando `WeatherManager` cambia a `STORM` durante un Temporal de Levante, no llama directamente a `AudioManager` ni `AIManager`; emite un evento tipado que cada sistema interpreta de forma autónoma.

### 2.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Sobre-ingeniería excesiva en herramientas menores o UI transitoria, ralentizando entregas del equipo de UX.
- **Estrategias de mitigación:** Aplicar rigor arquitectónico máximo en `Core`, `Simulation`, `Persistence` y `Netcode`, manteniendo agilidad pragmática en vistas UI desacopladas.

---

## 3. Objetivos técnicos (`TB-03`)

**Responsable:** Technical Director · **Relación GDB:** GDB-03, GDB-43 · **Referencias Cruzadas:** TB-13, TB-28, TB-29, TB-30, TB-43

### 3.1 Objetivo
Fijar métricas cuantitativas no negociables de rendimiento, latencia, estabilidad y escalabilidad para todas las plataformas objetivo desde la preproducción hasta el Año 5.

### 3.2 Arquitectura y Responsabilidades
Presupuestos medibles por subsistema (Frame Budget, Memory Budget, Bandwidth Budget, Crash-Free Rate) auditados continuamente por perfiles automatizados.

**Responsabilidades clave:**
- PC (Perfil Recomendado 1080p/1440p): >= 60 FPS constantes (objetivo 120 FPS en gama media-alta), <= 6.5 GB RAM, tiempo de carga inicial < 10 s.
- Tablets (iPadOS / Android High-Tier): 60 FPS en perfil equilibrado, <= 3.2 GB RAM total de proceso, control térmico estable durante sesiones de 90 min.
- Teléfonos Móviles (iOS / Android Mid-Tier): >= 30 FPS estables (60 FPS modo rendimiento), huella de memoria <= 1.9 GB RAM activos, binario inicial <= 1.2 GB + Addressables bajo demanda.
- Estabilidad y Red: Crash-free session rate >= 99.7%, latencia autoritativa de tick servidor 20–30 Hz con ancho de banda < 35 KB/s por cliente en zonas pobladas.

### 3.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-27 · TB-28 · TB-29 · TB-30 · TB-32
- **Flujo de Datos:** Escenas de prueba automatizadas ("Benchmark Route Estrecho") -> Unity Profiler / Perfetto / Xcode Instruments -> Métricas históricas -> Bloqueo de PR si hay regresión > 5%.

### 3.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ninguna actualización pasa a producción si supera los límites de memoria móvil o provoca thermal throttling severo en 20 minutos.
- **[OBLIGATORIO]** Cero pérdidas de datos en partidas guardadas (`SaveManager` checksum + respaldo rotativo).
- **[ESTÁNDAR]** Uso obligatorio de Unity Profiler Markers en todo sistema `ISystem.Update`.
- **[ESTÁNDAR]** Presupuesto de frame time estricto por fase (`Simulation <= 4.0ms`, `AI <= 2.5ms`, `UI <= 1.2ms` en móvil).

### 3.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Ejecutar tests nocturnos de estrés con 50 IA + 16 jugadores simulados + Temporal de Levante activo.
- **[EVITAR]** Probar únicamente en el editor de Unity sobre un PC con 64 GB RAM y GPU de gama entusiasta.

### 3.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Detección temprana de cuellos de botella antes de acumular deuda imposible de perfilar en fase Beta.
- **Limitaciones:** Restringe la libertad de colocar luces dinámicas ilimitadas o materiales no agrupados en áreas urbanas densas.
- **Impacto en otras áreas:** Art Bible recibe límites exactos de triángulos/draw calls por sector; World Design recibe límites de densidad simultánea.
- **Criterios de mantenimiento:** Revisión semanal de métricas de rendimiento en dispositivos físicos reales (PC mid-spec, iPad Air, Android Snapdragon gama media).

### 3.7 Ejemplo Práctico
Si las Ruinas del Centro superan 900 draw calls en móvil al añadir un nuevo edificio, se rechaza el asset para fusionar LODs/atlases antes de fusionar a `main`.

### 3.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Aumento progresivo de memoria conforme se añaden cosméticos de 10 categorías y 4 expansiones.
- **Estrategias de mitigación:** Streaming estricto mediante Addressables con descarga por conteo de referencias (`Reference Counting`) y texturas comprimidas ASTC en móvil / BC7 en PC.

---

## 4. Principios de arquitectura (`TB-04`)

**Responsable:** Lead Software Architect · **Relación GDB:** GDB-02, GDB-42 · **Referencias Cruzadas:** TB-08, TB-09, TB-10, TB-46

### 4.1 Objetivo
Definir los patrones estructurales fundamentales que eliminan el acoplamiento en estrella y garantizan pruebas aisladas, replicación en red limpia y evolución sin refactorizaciones.

### 4.2 Arquitectura y Responsabilidades
Inversión de Dependencias (SOLID) + Bus de Eventos de Dos Velocidades (Síncrono + Cola Diferida) + Composición por Capacidades (`ISystem`, `ISaveable`, `IReplicable`, `IDisposable`).

**Responsabilidades clave:**
- Prohibir referencias circulares entre sistemas hermanos.
- Garantizar orden determinista de arranque (`SystemInitPhase`: FOUNDATION=0, PLATFORM=1, SIMULATION=2, DOMAIN=3) y apagado inverso limpio.
- Mantener estado mutable encapsulado dentro de su sistema propietario; los consumidores leen snapshots inmutables o escuchan eventos.

### 4.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-08 · TB-09 · TB-10
- **Flujo de Datos:** Bootstrap -> Ordenación topológica por fase -> `Initialize()` -> Bucle de tick -> `FlushEventQueue()` -> `Shutdown()` inverso.

### 4.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Todo módulo de UI o presentación es un observador pasivo: jamás muta directamente diccionarios internos de inventario, facciones o economía sin invocar un comando validado.
- **[OBLIGATORIO]** Todos los datos de diseño estáticos se cargan como tablas inmutables en `DataManager` (prohibido mutar definiciones base en tiempo de ejecución).
- **[ESTÁNDAR]** Interfaces pequeñas y segregadas (`ISP`).
- **[ESTÁNDAR]** Toda suscripción a `EventBus` devuelve un token `IDisposable` que debe liberarse explícitamente en `Shutdown()`.

### 4.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Separar `State` serializable (POCO limpio) de la lógica de ejecución (`Manager`).
- **[EVITAR]** Olvidar cancelar suscripciones al destruir paneles UI o reiniciar sesión, generando fugas de memoria y eventos fantasma.

### 4.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Cualquier sistema puede reemplazarse por un stub o mejorarse (ej. cambiar IA local por Director en servidor) sin alterar la UI ni el guardado.
- **Limitaciones:** Requiere definir estructuras de mensajes/eventos explícitas en lugar de llamar métodos ad-hoc entre clases.
- **Impacto en otras áreas:** Facilita pruebas A/B, telemetría limpia y portabilidad entre el runtime web de validación y Unity 6 LTS.
- **Criterios de mantenimiento:** Revisión arquitectónica obligatoria para cualquier sistema nuevo añadido a `SYSTEM_TOKENS`.

### 4.7 Ejemplo Práctico
Cuando se añadió `LiveOpsManager` en v1.2.5, se conectó escuchando `combat:entity_killed` y `quest:updated` y emitiendo cambios hacia `WeatherManager` sin tocar una sola línea de `CombatManager` ni `AIManager`.

### 4.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Cascadas de eventos síncronos difíciles de trazar si un evento A dispara B y B dispara A.
- **Estrategias de mitigación:** Uso de cola diferida de fin de fotograma (`Queue`) para efectos secundarios UI/Audio y registro de auditoría (`EventAuditRecord`) con detector de bucles.

---

# Parte II: Estructura Unity, DI, Eventos y Escenas

## 5. Estructura completa del proyecto Unity (`TB-05`)

**Responsable:** Lead Software Architect & Tools Lead · **Relación GDB:** GDB-03, GDB-38 · **Referencias Cruzadas:** TB-06, TB-08, TB-11, TB-40

### 5.1 Objetivo
Definir la topología de soluciones, ensamblados `.asmdef`, escenas raíz y paquetes UPM en Unity 6 LTS para mantener tiempos de compilación bajos (< 8 s incrementales) y aislar responsabilidades.

### 5.2 Arquitectura y Responsabilidades
Estructura modular por Assembly Definitions: `Estrecho.Core` (C# puro sin `UnityEngine` donde sea posible) -> `Estrecho.Contracts` -> `Estrecho.Simulation` -> `Estrecho.Domain` -> `Estrecho.UnityAdapters` -> `Estrecho.UI` -> `Estrecho.Tests`.

```text
Estrecho.UI -----> Estrecho.UnityAdapters -----> Estrecho.Domain
                         |                              |
                         v                              v
                 Estrecho.Simulation ----------> Estrecho.Core & Contracts
                                                        ^
                                                        |
                                            Estrecho.Tests (NUnit Headless)
```

**Responsabilidades clave:**
- Aislar el núcleo de lógica de negocio (`Core`, `Simulation`, `Domain`) del motor gráfico (`UnityAdapters`) para permitir servidores dedicados headless en Linux sin carga gráfica.
- Controlar estrictamente las versiones de paquetes Unity Package Manager (URP, Input System, Addressables, Netcode for GameObjects/Entities, Localization).

### 5.3 Dependencias y Flujo de Datos
- **Dependencias:** Unity 6 LTS (6000.x) · UPM Lockfile · CI Build Environment
- **Flujo de Datos:** Compilación incremental por ensamblado: editar un script de UI solo recompila `Estrecho.UI` (~1.5s), sin tocar `Core` ni `Domain`.

### 5.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido colocar scripts sueltos fuera de una carpeta con `.asmdef` explícito (`Assembly-CSharp` debe permanecer prácticamente vacío).
- **[OBLIGATORIO]** Las compilaciones de servidor dedicado utilizan directivas `#if SERVER_BUILD` únicamente en adaptadores de transporte/render, nunca bifurcando reglas de gameplay.
- **[ESTÁNDAR]** Archivos `.meta` siempre versionados en Git con `Asset Serialization: Force Text` y `Visible Meta Files`.
- **[ESTÁNDAR]** Prohibido usar Asset Store plugins con código cerrado sin encapsular tras interfaz propia.

### 5.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Utilizar `Boot.unity` como escena única inicializadora de `EngineBootstrap`, cargando entornos de forma aditiva.
- **[EVITAR]** Meter todos los scripts en `Assembly-CSharp` provocando compilaciones de 45 segundos tras cambiar una línea.

### 5.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Compilación rápida para los 30+ ingenieros, builds Linux headless ligeras para servidores y pruebas unitarias instantáneas.
- **Limitaciones:** Exige disciplina al mover clases entre capas para no romper referencias entre `.asmdef`.
- **Impacto en otras áreas:** Acelera drásticamente el trabajo diario de programadores, artistas técnicos y builds automáticos de CI.
- **Criterios de mantenimiento:** Limpieza mensual de paquetes UPM no usados y auditoría del tiempo de recompilación de dominio.

### 5.7 Ejemplo Práctico
El equipo de Economía ejecuta 400 simulaciones de mercado global desde `Estrecho.Tests` en 1.2 segundos sin siquiera abrir el editor de Unity.

### 5.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Actualizaciones menores de paquetes UPM que introducen regresiones en shaders móviles o Input System.
- **Estrategias de mitigación:** Versiones bloqueadas en `Packages/manifest.json` y `packages-lock.json` evaluadas en rama aislada de actualización antes de integrar.

---

## 6. Organización de carpetas (`TB-06`)

**Responsable:** Technical Director & Pipeline Lead · **Relación GDB:** GDB-29, GDB-40 · **Referencias Cruzadas:** TB-05, TB-07, TB-12, TB-39

### 6.1 Objetivo
Establecer una taxonomía de directorios inequívoca dentro de `Assets/_Project/` y fuera de ella (`Docs/`, `Tools/`, `Builds/`) para que cualquier miembro del estudio encuentre código o assets en menos de 10 segundos.

### 6.2 Arquitectura y Responsabilidades
Separación estricta entre `Assets/_Project/` (código y recursos del estudio), `Assets/ThirdParty/` (SDKs encapsulados), `Assets/AddressableData/` (chunks, eventos y expansiones) y `Packages/`.

```text
Assets/
 ├── _Project/
 │    ├── Scripts/ (Contracts, Core, Managers, Domain, Adapters, UI)
 │    ├── Scenes/ (Boot, MainMenu, WorldBase, Regions/)
 │    ├── Prefabs/ (Player, Vehicles, Boats, Buildings, AI, Props)
 │    ├── Data/ (ScriptableObjects & Catalogs)
 │    ├── Art/ (Models, Materials, Textures, VFX, Animations)
 │    └── Audio/ (Mixers, Banks, SFX, Ambience, RefugeMusic)
 ├── AddressableData/ (WorldChunks, LiveOpsEvents, Expansions/)
 └── ThirdParty/
```

**Responsabilidades clave:**
- Asegurar que los assets temporales de prototipado (`Assets/Sandbox/`) queden excluidos por `.gitignore` o bloqueados antes de incluir en Addressables de producción.
- Mantener la estructura especular entre `Technical Bible`, `Art Bible` y el árbol real del repositorio.

### 6.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-05 · TB-07 · Git LFS / Perforce Rules
- **Flujo de Datos:** Artista exporta FBX -> `Art/Models/...` -> Validator Hook verifica escala/material/LOD -> Prefab en `Prefabs/...` -> Registrado en `AddressableData` o `DataManager`.

### 6.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido almacenar archivos binarios pesados (FBX, WAV, PSD, PNG 4K) sin rastreo en Git LFS o depósito binario configurado.
- **[OBLIGATORIO]** Prohibido referenciar assets de `Sandbox/` desde cualquier escena o ScriptableObject de producción.
- **[ESTÁNDAR]** Agrupación por dominio funcional (ej. `Prefabs/Vehicles/Land/` y `Prefabs/Vehicles/Maritime/`), nunca por tipo genérico mezclado.

### 6.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Incluir scripts `AssetPostprocessor` en Editor que validan carpeta de destino, compresión y nombre al importar.
- **[EVITAR]** Guardar texturas dentro de carpetas de `Prefabs` o crear carpetas con nombres de persona (`Juan_Tests`).

### 6.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Cero activos huérfanos inflando el tamaño de descarga de iOS/Android y búsquedas limpias.
- **Limitaciones:** Mover archivos de producción exige hacerse siempre desde el Editor de Unity o herramientas VCS integradas para conservar los GUID de `.meta`.
- **Impacto en otras áreas:** Facilita empaquetado modular de DLCs/Expansiones (Gibraltar, Aeropuerto, Islas, Sierra) sin arrastrar dependencias accidentales.
- **Criterios de mantenimiento:** Script semanal automatizado de detección de assets huérfanos y dependencias cruzadas ilegales entre expansiones.

### 6.7 Ejemplo Práctico
Los recursos temporales de `Halloween — Noche de Esporas` viven únicamente bajo `AddressableData/LiveOpsEvents/Halloween/` para poder cargarse solo en octubre y descargarse del caché móvil en noviembre.

### 6.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Duplicación de shaders o texturas comunes entre paquetes Addressables inflando la app móvil.
- **Estrategias de mitigación:** Grupo compartido `SharedCommonAssets` analizado mediante `Addressables Analyze Tool` en cada CI.

---

## 7. Convenciones de nomenclatura (`TB-07`)

**Responsable:** Lead Software Architect & Art Technical Lead · **Relación GDB:** GDB-44 · **Referencias Cruzadas:** TB-06, TB-15, TB-41, TB-47

### 7.1 Objetivo
Unificar nombres de código C#, eventos, identificadores de datos, prefabs, materiales, animaciones y escenas para evitar ambigüedades entre equipos de programación, arte, datos y QA.

### 7.2 Arquitectura y Responsabilidades
Convenciones deterministas verificables por analizadores automáticos en código y validadores de proyecto en Editor.

**Responsabilidades clave:**
- Código C#: `PascalCase` para clases, structs, enums y métodos públicos (`VehicleManager`, `AcquireFairPack`); `camelCase` para variables locales y parámetros; `_camelCase` para campos privados.
- Interfaces siempre prefijadas con `I` (`ISystem`, `ISaveable`, `IReplicable`).
- Eventos del EventBus: formato `dominio:accion_en_pasado` en minúsculas snake_case (`combat:weapon_fired`, `weather:changed`, `liveops:world_event_changed`).
- IDs de Datos (`DataManager`): `categoria_subtipo_nombre` (`item_med_kit`, `wpn_rifle_assault`, `evt_temporal_levante`, `store_skin_rifle_salitre`).
- Assets Unity: Prefijos estandarizados (`PF_` Prefab, `M_` Material, `T_` Textura con sufijo `_D/_N/_ORM`, `SCN_` Escena, `SO_` ScriptableObject, `SFX_`/`MUS_` Audio).

### 7.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-05 · TB-06 · StyleCop / Roslyn Rules
- **Flujo de Datos:** Commit de código o asset -> Validación pre-merge por linter de nombres -> Aceptación o rechazo automático.

### 7.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido usar abreviaturas crípticas (`mgr`, `plr`, `wp`) en APIs públicas o IDs persistentes.
- **[OBLIGATORIO]** Todos los identificadores de código, clases y eventos se redactan en inglés técnico consistente; el contenido localizado hacia el jugador vive en tablas de idioma (`ES`/`EN`).
- **[ESTÁNDAR]** Archivo `.editorconfig` raíz sincronizado entre Rider, Visual Studio y VS Code.

### 7.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Los nombres de botones e IDs de telemetría mantienen estabilidad histórica para no romper dashboards de KPIs al renombrar etiquetas visibles.
- **[EVITAR]** Cambiar el ID interno de un ítem (`med_kit` -> `medkit_new`) en un parche rompiendo partidas guardadas antiguas de jugadores.

### 7.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Lectura inmediata del rol de cualquier archivo o registro JSON/ScriptableObject sin abrirlo.
- **Limitaciones:** Curva menor de adaptación inicial para colaboradores externos.
- **Impacto en otras áreas:** Localización, Audio, QA y Telemetría pueden cruzar errores y logs directamente por ID único sin traducir términos internos.
- **Criterios de mantenimiento:** Cero excepciones manuales sin aprobación en revisión de código.

### 7.7 Ejemplo Práctico
El arma conmemorativa del Pase del Estrecho usa el ID estable `store_skin_rifle_luz_cabo`, apunta al arma base `rifle` en `DataManager` y su prefab visual es `PF_Wpn_Rifle_LuzCabo.prefab`.

### 7.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Colisión de nombres al integrar contenido de múltiples expansiones simultáneamente.
- **Estrategias de mitigación:** Espacios de nombres en C# (`Estrecho.Expansions.Gibraltar.*`) y prefijos de región en IDs (`exp_gib_*`, `exp_air_*`).

---

## 8. Arquitectura modular (`TB-08`)

**Responsable:** Lead Software Architect · **Relación GDB:** GDB-02, GDB-03, GDB-40 · **Referencias Cruzadas:** TB-04, TB-09, TB-10, TB-46

### 8.1 Objetivo
Garantizar que cada subsistema del juego funcione como una unidad autónoma conectable, reemplazable y verificable de forma aislada, evitando sistemas monolíticos.

### 8.2 Arquitectura y Responsabilidades
Modelo de 20+ sistemas `ISystem` divididos en cuatro fases estrictas de inicialización (`FOUNDATION`, `PLATFORM`, `SIMULATION`, `DOMAIN`), orquestados por `GameManager` durante el ciclo de vida.

```text
Phase 0 (FOUNDATION) : EventManager -> DataManager -> SettingsManager -> GameManager
Phase 1 (PLATFORM)   : InputManager -> AudioManager -> SaveManager -> UIManager
Phase 2 (SIMULATION) : DayNightManager -> WeatherManager -> WorldManager
Phase 3 (DOMAIN)     : Inventory -> Player -> FactionEconomy -> Combat -> Vehicle -> Building -> Quest -> AI -> LiveOps
```

**Responsabilidades clave:**
- Encapsular estado y reglas propias dentro de cada módulo (ej. `VehicleManager` no sabe cómo se dibuja el mapa táctico; `QuestManager` no sabe qué tecla pulsa el jugador).
- Proveer ciclos limpios `Initialize()`, `Update(TickContext)` opcional y `Shutdown()` sin fugas.

### 8.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-04 · TB-09 · TB-10
- **Flujo de Datos:** `EngineBootstrap` registra cada implementación concreta en `ServiceRegistry` -> `GameManager` arranca fases 0..3 en orden -> `TickContext` distribuye `deltaTime`, `tickCount`, `authority` e `isPaused`.

### 8.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Un módulo de Fase N solo puede depender directamente de servicios de Fase <= N.
- **[OBLIGATORIO]** Comunicación hacia capas superiores o módulos hermanos del mismo nivel se realiza mediante `EventBus` o contratos segregados.
- **[ESTÁNDAR]** Cada `ISystem` declara explícitamente `systemId`, `phase`, `version` y `dependencies[]`.

### 8.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Añadir nuevas características mayores (ej. pesca en Islas o supervivencia térmica en La Sierra) como nuevos `ISystem` de Fase 3 en lugar de engordar `PlayerManager`.
- **[EVITAR]** Convertir `GameManager` en un "God Object" con miles de líneas de combate, comercio y UI.

### 8.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Escalabilidad probada: pasamos de 15 sistemas base (v0.1) a 20 sistemas completos (v1.2.5) manteniendo estabilidad total.
- **Limitaciones:** Requiere pensar cuidadosamente a qué fase pertenece cada nuevo gestor.
- **Impacto en otras áreas:** Permite desactivar temporalmente módulos no esenciales en pruebas automatizadas o compilaciones de servidor dedicado (ej. omitir `AudioManager` y vistas HUD en Linux Server).
- **Criterios de mantenimiento:** Revisión automática de dependencias circulares y tamaño por clase (< 650 líneas objetivo por gestor).

### 8.7 Ejemplo Práctico
Para la futura Expansión IV (La Sierra), bastará registrar `ThermalSurvivalManager : ISystem, ISaveable` en Fase 3 escuchando `WeatherManager` y `BuildingManager` (fogatas), sin reescribir el núcleo.

### 8.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Dependencias implícitas ocultas por orden de registro en `EngineBootstrap`.
- **Estrategias de mitigación:** Validación topológica en tiempo de arranque dentro de `ServiceRegistry` que lanza excepción clara en dev si falta una dependencia declarada.

---

## 9. Inyección de dependencias y localización de servicios (`TB-09`)

**Responsable:** Lead Software Architect · **Relación GDB:** GDB-02 · **Referencias Cruzadas:** TB-04, TB-08, TB-42

### 9.1 Objetivo
Proveer un punto único y explícito de resolución de servicios (`ServiceRegistry` + `EngineBootstrap` Composition Root) evitando el antipatrón de Service Locator descontrolado dentro de la lógica de dominio.

### 9.2 Arquitectura y Responsabilidades
Constructor Injection dentro del Composition Root (`EngineBootstrap`) respaldado por `ServiceRegistry` tipado mediante `SYSTEM_TOKENS` para el orquestador raíz (`GameManager`) y adaptadores de escena Unity.

**Responsabilidades clave:**
- Construir el grafo de dependencias en un único lugar auditable (`EngineBootstrap`).
- Evitar duplicados de registro (`Duplicate system registration` lanza error inmediato).
- Exponer contratos de interfaz en pruebas unitarias para inyectar Mocks de `AudioManager`, `SaveStorage` o `NetworkTransport`.

### 9.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-04 · TB-08
- **Flujo de Datos:** Arranque -> `ServiceRegistry.Register(token, instance)` -> Inyección explícita por constructor -> Ciclo de vida gestionado -> `Registry.Clear()` al apagar.

### 9.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido llamar `ServiceRegistry.Resolve()` dentro de bucles `Update()` de entidades individuales o proyectiles.
- **[OBLIGATORIO]** Los adaptadores de prefabs Unity reciben sus dependencias al inicializarse desde el pool/spawner correspondiente.
- **[ESTÁNDAR]** Integración compatible con VContainer / Zenject o Composition Root ligero propio sin reflexión pesada en tiempo de ejecución móvil.

### 9.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Inyectar interfaces (`IWeatherService`, `IAudioCueSink`) en lugar de clases concretas cuando existan variantes Cliente/Servidor/Test.
- **[EVITAR]** Usar `ServiceRegistry` como un cajón desastre estático global al que cualquier botón o partícula llama en cualquier instante.

### 9.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Cero magia oculta por reflexión lenta en iOS/Android (IL2CPP) y trazabilidad exacta de quién depende de quién.
- **Limitaciones:** Constructores con muchos parámetros en gestores muy integrados deben vigilarse como señal temprana para dividir responsabilidades.
- **Impacto en otras áreas:** Tests unitarios y de integración arrancan en milisegundos sin instanciar prefabs de Unity.
- **Criterios de mantenimiento:** Mantener `EngineBootstrap` como único Composition Root del cliente y `ServerBootstrap` para servidor dedicado.

### 9.7 Ejemplo Práctico
`LiveOpsManager` recibe explícitamente `eventBus`, `weatherManager`, `playerManager`, `inventoryManager` y `audioManager` en su constructor dentro de `EngineBootstrap`, haciendo explícito su radio de impacto.

### 9.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Fallo en tiempo de arranque si un módulo intenta resolver otro de fase posterior durante `Initialize()`.
- **Estrategias de mitigación:** Regla estricta: dentro de `Initialize()` solo se suscriben eventos y se leen tablas `DataManager`; la interacción inicial con otros sistemas ocurre tras completar Fase 3 o al iniciar sesión.

---

## 10. Sistema de eventos (`TB-10`)

**Responsable:** Principal Gameplay Engineer · **Relación GDB:** GDB-02, GDB-24, GDB-43 · **Referencias Cruzadas:** TB-04, TB-08, TB-37, TB-45

### 10.1 Objetivo
Permitir comunicación completamente desacoplada N-a-N entre los 20+ sistemas del motor con cero asignaciones de memoria por evento en caliente (zero-GC allocation) y trazabilidad completa para QA.

### 10.2 Arquitectura y Responsabilidades
Bus tipado central (`EventManager` / `EventBus`) con dos canales: `Emit()` síncrono con prioridades de suscriptor para reacciones inmediatas de simulación y `Queue()` + `FlushQueue()` al final del frame para UI, audio, notificaciones y analítica.

**Responsabilidades clave:**
- Mantener catálogo cerrado y fuertemente tipado (`EngineEventMap`) de todos los eventos del proyecto.
- Registrar un `EventAuditRecord` circular en memoria (últimos N eventos) para depuración de QA y panel de inspección técnica.
- Garantizar despacho seguro ante errores: si un suscriptor UI falla, se captura y reporta sin detener la simulación física.

### 10.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-04 · TB-08 · TB-45
- **Flujo de Datos:** Emisor -> `Emit(event, structPayload)` o `Queue(event, structPayload)` -> Suscriptores ordenados por prioridad -> `AuditTrail` -> Fin de tick: `FlushQueue()`.

### 10.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** En Unity 6 LTS, los payloads de eventos frecuentes (`combat:weapon_fired`, `player:vitals_changed`) deben ser `readonly struct` para evitar basura en el Heap administrado.
- **[OBLIGATORIO]** Prohibido emitir eventos por cada fotograma cuando el valor no ha superado el umbral mínimo de cambio (ej. emitir vitales solo al cambiar >= 0.5 unidades o cada 100 ms).
- **[ESTÁNDAR]** Registro de suscriptores mediante `IDisposable` devuelto y limpieza automática garantizada en `Shutdown()`.

### 10.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Usar `Queue` para actualizar UI y notificaciones de `QuestManager`/`LiveOpsManager` al término del paso físico.
- **[EVITAR]** Usar cadenas de texto libres (`"OnDamage"`) propensas a errores tipográficos en lugar de contratos tipados.
- **[EVITAR]** Disparar eventos síncronos recursivos infinitos entre dos sistemas.

### 10.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Desacoplamiento real, auditoría en vivo de todo lo que sucede en la sesión y base limpia para replicación selectiva en red.
- **Limitaciones:** El flujo de control es menos obvio al hacer "Go to Definition" en el IDE que una llamada directa; se compensa con el catálogo `EngineEventMap` centralizado.
- **Impacto en otras áreas:** Audio, UI, Telemetría, Misiones y LiveOps funcionan simplemente escuchando el bus sin contaminar combate o movimiento.
- **Criterios de mantenimiento:** Documentar cada nuevo evento en `EngineEventMap` indicando productor único y consumidores esperados.

### 10.7 Ejemplo Práctico
Cuando `CombatManager` dispara un arma, emite `combat:weapon_fired` con coordenadas y `noiseRadius`; `AudioManager` reproduce el SFX, `AIManager` atrae Corredores y `GameWorldCanvas` dibuja el fogonazo sin conocerse entre sí.

### 10.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Tormentas de eventos (event storms) durante combates masivos con torretas y múltiples jugadores causando picos en UI.
- **Estrategias de mitigación:** Tope de eventos procesados por `FlushQueue()` por frame y coalescencia (dirty flags) en componentes visuales del HUD.

---

## 11. Gestión de escenas (`TB-11`)

**Responsable:** Principal Engine & Tools Engineer · **Relación GDB:** GDB-07, GDB-08 · **Referencias Cruzadas:** TB-05, TB-12, TB-13, TB-27

### 11.1 Objetivo
Eliminar pantallas de carga disruptivas y dependencias frágiles del Editor de Unity mediante un flujo aditivo determinista gobernado por el estado del ciclo de vida (`EngineLifecycleState`).

### 11.2 Arquitectura y Responsabilidades
Escena Persistente Única (`SCN_Boot`) que nunca se descarga + Escenas Aditivas gestionadas por `SceneFlowCoordinator` (`SCN_MainMenu`, `SCN_WorldBase`, `SCN_Sector_*`, `SCN_HUD`).

```text
SCN_Boot (Permanente: EngineBootstrap + EventSystem + AudioListener)
  ├── Estado MAIN_MENU -> Carga aditiva SCN_MainMenu
  ├── Estado LOADING   -> Descarga menú + Precarga sector inicial jugador + Warmup Shaders
  └── Estado IN_GAME   -> SCN_WorldBase + Chunks Aditivos por proximidad + SCN_HUD Overlay
```

**Responsabilidades clave:**
- Asegurar transiciones asíncronas sin congelamiento del hilo principal (`AsyncOperation` con presupuesto de activación por frame).
- Ejecutar `Resources.UnloadUnusedAssets()` de forma controlada exclusivamente durante pantallas de transición, nunca en gameplay activo.

### 11.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-05 · TB-08 · TB-12 · TB-13
- **Flujo de Datos:** `GameManager` cambia `EngineLifecycleState` -> `SceneFlowCoordinator` ejecuta transición aditiva -> Precalienta shaders y pools -> Emite confirmación -> `IN_GAME`.

### 11.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido utilizar `SceneManager.LoadScene` destructivo de escena única tras `SCN_Boot`.
- **[OBLIGATORIO]** Las escenas de sectores del mundo abierto no pueden contener cámaras activas, EventSystems ni managers duplicados al arrancarse de forma aislada.
- **[ESTÁNDAR]** Escena `SCN_Boot` siempre en índice 0 de Build Settings.
- **[ESTÁNDAR]** Validación en Editor para que los diseñadores de niveles puedan pulsar Play directamente en cualquier sector mediante auto-inyección de bootstrap de desarrollo.

### 11.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mantener geometría estática, iluminación/lightmaps y colliders separados en sub-escenas limpias.
- **[EVITAR]** Dejar `AudioListener` o `MainCamera` duplicados en sub-escenas de región provocando conflictos al cargar aditivamente.

### 11.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Transición instantánea desde menú, soporte natural para streaming continuo y trabajo paralelo de múltiples artistas en distintas regiones sin conflictos de escena.
- **Limitaciones:** Exige herramientas de validación automática para impedir dependencias directas por inspector entre objetos de distintas sub-escenas.
- **Impacto en otras áreas:** Level Design puede trabajar simultáneamente en Pueblo Pesquero y Búnker Norte en escenas aditivas separadas sin bloquearse en Git.
- **Criterios de mantenimiento:** Validador automático de escenas pre-commit comprobando ausencia de cámaras/listeners duplicados.

### 11.7 Ejemplo Práctico
Al pulsar "Continuar" en el menú principal, `SCN_Boot` descarga `SCN_MainMenu`, carga los datos de `SaveManager`, carga los 4 chunks alrededor de las coordenadas guardadas del jugador y muestra el mundo en < 4 segundos.

### 11.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Hitch severo (tirones de 500 ms+) al activar un chunk pesado en dispositivos móviles.
- **Estrategias de mitigación:** Activación escalonada (`Time-Sliced Instantiation`), `ShaderVariantCollection` precalentada y uso de GPU Resident Drawer en Unity 6 LTS.

---

# Parte III: Mundo Abierto, Memoria, Persistencia y Datos

## 12. Mundo abierto y streaming (`TB-12`)

**Responsable:** World Streaming & Engine Architect · **Relación GDB:** GDB-07, GDB-08, GDB-09, GDB-40 · **Referencias Cruzadas:** TB-11, TB-13, TB-28, TB-30, TB-46

### 12.1 Objetivo
Soportar un territorio continuo de 3200 × 3200m extensible a nuevas regiones de expansión manteniendo memoria constante, 60 FPS en PC y estabilidad térmica en móviles.

### 12.2 Arquitectura y Responsabilidades
Rejilla de streaming por celdas (Chunks de 400 × 400 metros = 8×8 cuadrantes iniciales = 64 celdas) gestionada por `WorldStreamingManager` mediante anillos de carga basados en velocidad y posición del jugador (y vehículos).

```text
[Ring 0: 3x3 Chunks Activos Full Detail (Física + IA + Alta Malla)]
[Ring 1: Anillo Exterior (HLOD Visual + Agua/Carreteras sin IA activa)]
[Ring 2: Impostores Distantes & Silueta Faro/Puente]
   ---> Floating Origin Shift si coordenadas superan +/- 4000m en futuras expansiones
```

**Responsabilidades clave:**
- Cargar y descargar chunks aditivos vía Unity Addressables anticipándose al vector de velocidad (especialmente al conducir 4x4 o navegar lanchas rápido).
- Mantener consistencia física de carreteras, costa marítima e hitos visuales lejanos (Faro de Cabo Negro, Puente del Estrecho) incluso cuando el chunk detallado no está en Ring 0.
- Implementar Floating Origin (o coordenadas relativas de doble precisión en servidor) si futuras expansiones sobrepasan 8 km desde el origen.

### 12.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-06 · TB-11 · TB-13 · TB-27
- **Flujo de Datos:** Posición jugador + velocidad vehículo -> `WorldStreamingManager` calcula prioridad de celdas -> Cola asíncrona Addressables -> Activación escalonada -> Registro de colliders/navmesh en `WorldManager`.

### 12.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Presupuesto máximo por celda de 400×400m: <= 95 MB en memoria móvil (incluyendo mallas, texturas locales y NavMesh).
- **[OBLIGATORIO]** La lógica autoritativa del servidor mantiene representaciones ligeras de colisión/NAVMESH sin cargar texturas ni mallas visuales.
- **[ESTÁNDAR]** HLODs automáticos generados por herramienta de build para cada chunk.
- **[ESTÁNDAR]** Desacoplamiento total entre estado persistente del mundo (`WorldSaveState`: cajas saqueadas, edificios construidos) y la carga/descarga visual del chunk.

### 12.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Reutilizar instancing (`Graphics.RenderMeshInstanced`) para rocas, árboles costeros y contenedores repetidos.
- **[EVITAR]** Destruir el estado de enemigos, botín o construcciones del jugador cuando se descarga un chunk visualmente al alejarse.

### 12.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Permite crecer de los 3.2×3.2 km iniciales hacia Gibraltar, Aeropuerto, Islas y La Sierra sin aumentar la RAM ocupada en ningún momento.
- **Limitaciones:** Las balizas de luz y monumentos visibles a 2+ km deben vivir en una capa HLOD persistente fuera del chunk detallado.
- **Impacto en otras áreas:** Permite a World Design esculpir zonas detalladas sin ahogar el presupuesto global de memoria.
- **Criterios de mantenimiento:** Auditoría automática nocturna recorriendo una ruta de vuelo en diagonal sobre todos los chunks midiendo tiempo de frame máximo (< 20 ms spike cap) y fugas de memoria.

### 12.7 Ejemplo Práctico
Cuando el jugador conduce el 4x4 a 300 u/s hacia el norte por la carretera del Puente, el sistema pondera el vector frontal para precargar los chunks del Búnker Norte 6 segundos antes de entrar y libera los del sur de Cabo Negro.

### 12.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Popping visual abrupto de edificios o colisiones faltantes si un vehículo rápido entra en un chunk no terminado de cargar en móvil.
- **Estrategias de mitigación:** Velocidad de precarga predictiva proporcional a la velocidad vehicular + barrera de física básica siempre residente para terreno y carreteras principales.

---

## 13. Gestión de memoria (`TB-13`)

**Responsable:** Performance & Engine Architect · **Relación GDB:** GDB-03, GDB-24 · **Referencias Cruzadas:** TB-03, TB-10, TB-12, TB-30

### 13.1 Objetivo
Garantizar cero crashes por Out-Of-Memory (OOM) en iOS/Android y eliminar tirones por recolección de basura (GC Spikes) en el bucle de 60 FPS en todas las plataformas.

### 13.2 Arquitectura y Responsabilidades
Presupuestos de memoria particionados por plataforma + Object Pooling obligatorio para entidades dinámicas + Memoria Nativa (`NativeArray` / `Allocator.TempJob` / `Persistent`) en algoritmos calientes.

**Responsabilidades clave:**
- Controlar estrictamente el uso de Heap administrado (C# Managed) para evitar invocaciones de Garbage Collector durante combate o conducción.
- Gestionar conteo de referencias en Addressables para texturas, mallas de vehículos, audio e ítems de Eventos Mundiales.
- Mantener pools pre-alocados para proyectiles, partículas de impacto, casquillos, drops de botín, infectados y mensajes de red.

### 13.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-12 · TB-30
- **Flujo de Datos:** Inicio de sesión -> Reserva inicial de Pools -> Ciclo de juego (alquiler y devolución sin `new` ni `Instantiate`/`Destroy`) -> Cambio de región -> Liberación controlada.

### 13.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero asignaciones por frame (`0 bytes/frame` objetivo) dentro de `AIManager.Update`, `CombatManager.Update` y renderizado HUD.
- **[OBLIGATORIO]** Prohibido utilizar `Instantiate()` y `Destroy()` en tiempo de juego para balas, sangre, humo, audio sources o enemigos comunes.
- **[OBLIGATORIO]** Texturas UI y de entorno deben configurarse con Streaming Mipmaps activo en móviles y PC.
- **[ESTÁNDAR]** Uso de `UnityEngine.Pool.ObjectPool<T>` o `NativeList` reutilizable con capacidad reservada al arrancar.
- **[ESTÁNDAR]** Strings dinámicos de HUD (`HP`, `XP`, `CR`, coordenadas) formateados mediante `StringBuilder` reutilizado o actualización condicionada a cambio real de dígito.

### 13.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Ejecutar `GarbageCollector.GCMode = Manual` durante combates intensos o conducción rápida si el perfilado muestra pausas > 2 ms, ejecutando recolección incremental en momentos de calma.
- **[EVITAR]** Capturar variables en lambdas/delegados o usar LINQ (`.Where().ToList()`) dentro de `Update()` o `FixedUpdate()`.
- **[EVITAR]** Olvidar liberar `Addressables.Release(handle)` al descargar un evento estacional o chunk.

### 13.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Frametime plano (sin micro-stutters), sesiones largas estables en iPhones/tablets de 3–4 GB RAM y menor consumo de batería.
- **Limitaciones:** Requiere calcular tamaños iniciales de pools y diseñar resets limpios para objetos reciclados.
- **Impacto en otras áreas:** Arte debe respetar presupuestos de atlas de texturas; UI debe evitar re-maquetados costosos (`LayoutRebuilder`) cada fotograma.
- **Criterios de mantenimiento:** Snapshot semanal de `Unity Memory Profiler` comparando línea base entre versiones.

### 13.7 Ejemplo Práctico
Cuando una torreta dispara contra 12 Corredores bajo lluvia, los 120 proyectiles, fogonazos y partículas de impacto reutilizan slots pre-alocados sin generar un solo kilobyte de basura administrada.

### 13.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Fugas silenciosas por eventos no desuscritos o texturas render-target huérfanas tras abrir repetidamente el mapa táctico.
- **Estrategias de mitigación:** Tests automatizados de humo que abren/cierran todos los paneles 100 veces y entran/salen de 20 chunks verificando que la RAM regrese al umbral base.

---

## 14. Sistema de guardado y persistencia (`TB-14`)

**Responsable:** Persistence & Backend Architect · **Relación GDB:** GDB-03, GDB-37, GDB-42 · **Referencias Cruzadas:** TB-08, TB-15, TB-34, TB-44

### 14.1 Objetivo
Asegurar integridad absoluta del progreso del jugador y del estado del mundo entre sesiones, múltiples ranuras y dispositivos (PC <-> Tablet <-> Móvil) mediante contratos versionados.

### 14.2 Arquitectura y Responsabilidades
`SaveManager` agnóstico que coordina participantes `ISaveable<TState>` (`DayNight`, `Weather`, `World`, `Inventory`, `Player`, `FactionEconomy`, `Vehicle`, `Building`, `Quest`, `LiveOps`) serializando en bloques independientes versionados con checksum de integridad.

```text
[SaveManager] --captureSaveState()--> [10 Participantes ISaveable]
       |
       v (Empaquetado JSON/MessagePack + schemaVersion por bloque + SHA/CRC Checksum)
[Almacenamiento Dual]
  ├── Local (Escritura atómica .tmp -> rename + slot_backup)
  └── Cloud Sync (Resolución determinista de conflictos por timestamp + playTime)
```

**Responsabilidades clave:**
- Soportar múltiples ranuras independientes de partida en local y sincronización en nube para juego multiplataforma.
- Garantizar retrocompatibilidad migrando automáticamente ranuras antiguas (ej. v0.1 -> v1.1 -> v1.2.5) mediante `restoreSaveState(state, fromVersion)`.
- Sanear cualquier campo numérico ausente o corrupto (`NaN`, `Infinity`) durante la deserialización.

### 14.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-04 · TB-08 · TB-34
- **Flujo de Datos:** Guardado -> Recolección de bloques por `saveKey` -> Metadatos (`seed`, `dayCount`, `weather`) -> Checksum -> Escritura atómica -> Evento `save:completed`.

### 14.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido escribir directamente sobre el archivo de guardado principal: escribir siempre en archivo temporal, validar checksum y reemplazar atómicamente conservando el `.bak` previo.
- **[OBLIGATORIO]** El estado autoritativo de cuentas online/economía global reside en base de datos del backend; el guardado local offline no puede inyectar ítems o moneda al modo multijugador público.
- **[ESTÁNDAR]** Cada `ISaveable` declara `saveKey` único y `schemaVersion` entero incremental.
- **[ESTÁNDAR]** Validación defensiva obligatoria (`Number.isFinite` / `float.IsFinite`) en coordenadas, salud y combustible al restaurar.

### 14.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Guardar automáticamente en segundo plano al entrar en `ApplicationPause` en iOS/Android o tras hitos clave (misión completada, comercio, salida de refugio).
- **[EVITAR]** Serializar referencias circulares de objetos gráficos en lugar de DTOs planos (`SaveState`).
- **[EVITAR]** Romper partidas existentes al añadir un campo nuevo sin valor por defecto en `restoreSaveState`.

### 14.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Permite añadir nuevos sistemas (`LiveOpsManager`, futuras expansiones) sin invalidar millones de partidas previas.
- **Limitaciones:** El tamaño total de una ranura de mundo abierto crece con el número de edificios construidos; requiere compresión LZ4/Gzip en disco y nube.
- **Impacto en otras áreas:** QA mantiene un repositorio histórico de saves antiguos (v0.1, v1.0, v1.1) que se cargan automáticamente en CI tras cada cambio de código.
- **Criterios de mantenimiento:** Prohibido eliminar o reutilizar un `saveKey` existente sin migrador explícito.

### 14.7 Ejemplo Práctico
Cuando se cargó una ranura heredada de v0.1 sin coordenadas del jugador ni vehículos, `PlayerManager` y `VehicleManager` detectaron la ausencia de campos, aplicaron posiciones iniciales seguras y evitaron errores de `NaN` en mapa y HUD.

### 14.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desincronización entre guardado local en móvil sin cobertura y sesión previa en PC.
- **Estrategias de mitigación:** Detección de divergencia al reconectar mostrando selector claro al usuario ("Nube más reciente" vs "Local más reciente") con respaldo de seguridad de ambos.

---

## 15. Gestión de datos (`TB-15`)

**Responsable:** Systems & Tools Architect · **Relación GDB:** GDB-14, GDB-38, GDB-41, GDB-44 · **Referencias Cruzadas:** TB-07, TB-38, TB-39, TB-41

### 15.1 Objetivo
Centralizar todas las definiciones de diseño (ítems, armas, recetas, planos, facciones, sectores, arquetipos IA, vehículos, lore, ediciones, tienda, 100 niveles del pase, eventos y normativa) en un registro inmutable validado por esquema.

### 15.2 Arquitectura y Responsabilidades
`DataManager` (Fase 0 `FOUNDATION`) expone tablas de solo lectura indexadas por `id` en mapas O(1) (`DataTableDefinition<T>`), alimentadas desde ScriptableObjects / JSON compilados y firmados en build o actualizados vía Live Ops CDN.

**Responsabilidades clave:**
- Garantizar acceso O(1) inmutable desde cualquier sistema de gameplay sin mutaciones accidentales en tiempo de ejecución.
- Validar integridad referencial al arrancar o en tiempo de build (ej. toda receta referencia `itemId` existente; todo pack conmemorativo verifica `statParityGuarantee: true`).
- Soportar localización estructurada (`ES`/`EN` y futuros idiomas) separada por clave.

### 15.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-07 · TB-08 · TB-38
- **Flujo de Datos:** Fuentes de Diseño (CSV/Sheets/ScriptableObjects) -> Pipeline Validación JSON/Binary -> `DataManager.RegisterTable(id, version, entries)` -> Consultas O(1) congeladas.

### 15.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero "números mágicos" (daño, precios, costes de crafteo, XP de niveles) codificados en scripts de lógica o prefabs.
- **[OBLIGATORIO]** Todo registro en `store_items` y `premium_packs` pasa una aserción estructural automática prohibiendo campos de ventaja competitiva.
- **[ESTÁNDAR]** Tablas congeladas (`Object.freeze` / `IReadOnlyDictionary`) tras la inicialización.
- **[ESTÁNDAR]** Hash de versión de datos sincronizado entre servidor y clientes al conectar para impedir desincronizaciones de balance.

### 15.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Exportar catálogos desde una única fuente auditable por Diseñadores de Balance y validarlos en CI antes de empaquetar.
- **[EVITAR]** Modificar el daño de un arma dentro de un prefab de Unity y olvidar actualizar la hoja de datos del servidor.

### 15.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Equilibrio auditable en un solo lugar, actualizaciones rápidas de Live Ops y trazabilidad exacta entre documentación y código.
- **Limitaciones:** Requiere mantener migraciones limpias si cambia el esquema de una tabla en caliente.
- **Impacto en otras áreas:** Economía, Combate, Localización, Tienda y Documentación técnica consultan exactamente la misma fuente de datos.
- **Criterios de mantenimiento:** Test unitario automático de integridad referencial sobre las 21+ tablas de `DataManager` en cada commit.

### 15.7 Ejemplo Práctico
Al registrar `season_pass_tiers` (100 niveles) y `monetization_rules` en `DataManager`, cualquier vista del juego o herramienta de QA inspecciona exactamente los mismos registros inmutables que usa `LiveOpsManager`.

### 15.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Incompatibilidad entre tabla descargada por Live Ops OTA (Over-the-Air) y cliente con binario antiguo.
- **Estrategias de mitigación:** Negociación de `schemaVersion` de tabla; si un parche exige nueva lógica C#, el servidor marca actualización obligatoria de cliente.

---

# Parte IV: IA, Misiones, Economía, Crafteo y Construcción

## 16. IA y navegación (`TB-16`)

**Responsable:** Principal AI Engineer · **Relación GDB:** GDB-22, GDB-24, GDB-28 · **Referencias Cruzadas:** TB-10, TB-13, TB-17, TB-22, TB-30

### 16.1 Objetivo
Ejecutar decenas de agentes simultáneos (Caminantes, Corredores, Colosos, Ciervos, Lobos, Guardia y Cartel) con percepción sensorial realista, respuesta táctica y evasión de estructuras construidas por el jugador dentro de <= 2.5 ms en móvil.

### 16.2 Arquitectura y Responsabilidades
Máquinas de Estados Jerárquicas / Árboles de Comportamiento ligeros gobernados por un `AI Director`, conectados a `NavMesh` dinámico con actualización local de obstáculos (`NavMeshObstacle` / grid de navegación) y percepción sensorial ponderada por clima y ruido.

```text
[Sensores: Cono Visual * Clima + Radio Acústico (combat:weapon_fired)]
                           |
                           v
[AI Director (Presupuesto CPU + Densidad Nocturna)] -> [Time-Sliced Agent Ticks]
                           |
                           v
[Decisión (Patrulla / Acecho / Huida / Ataque / Asedio Barricada)] -> [Movimiento + Combate]
```

**Responsabilidades clave:**
- Evaluar percepción dual: visión acotada por `WeatherManager` (niebla reduce alcance) y `DayNightManager`, más audición de eventos `combat:weapon_fired` y motores.
- Permitir combate emergente entre facciones (ej. Guardia vs Cartel vs Infectados vs Lobos).
- Atacar estructuras bloqueantes (`BuildingManager`: barricadas y muros) cuando bloquean el camino hacia un objetivo.

### 16.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-10 · TB-12 · TB-13 · TB-22 · TB-25
- **Flujo de Datos:** Tick escalonado -> Lectura de posición/obstáculos -> Evaluación sensorial -> Selección de objetivo por prioridad/facción -> Steer/Pathfind -> Emisión de daño o movimiento.

### 16.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** En multijugador, toda la IA corre exclusivamente en el servidor autoritativo o `HOST`; los clientes interpolan posiciones y animaciones.
- **[OBLIGATORIO]** Cero llamadas de cálculo de ruta completo (`CalculatePath`) para todos los agentes en el mismo frame: cola con tope de N rutas por fotograma.
- **[ESTÁNDAR]** Uso de Unity `Burst` + `C# Job System` para comprobaciones vectoriales de distancia, líneas de visión en lote (`RaycastCommand`) y steering.
- **[ESTÁNDAR]** LOD de IA por distancia: < 60m tick completo; 60–160m tick reducido (5 Hz); > 160m simulación estadística.

### 16.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Separar arquetipos de IA en datos (`ai_archetypes`: velocidad, salud, radio de ataque, ruido de alerta, recompensa XP) en `DataManager`.
- **[EVITAR]** Hacer raycasts de visión individuales por cada enemigo contra cada jugador en `Update()` sin escalonar.
- **[EVITAR]** Permitir que los enemigos atraviesen barricadas construidas o aparezcan dentro del campo de visión del jugador.

### 16.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Comportamiento creíble y reactivo a tormentas y tiroteos manteniendo fluidez en teléfonos móviles.
- **Limitaciones:** Los edificios construidos en zonas de cuello de botella requieren carving asíncrono acotado del NavMesh para evitar picos de CPU.
- **Impacto en otras áreas:** Combate, Sigilo, Construcción y Audio dependen directamente de que el jugador pueda leer y engañar a la IA de forma consistente.
- **Criterios de mantenimiento:** Escena de estrés automatizada con 80 agentes activos verificando <= 2.5 ms en perfil móvil.

### 16.7 Ejemplo Práctico
Si el jugador levanta un muro de chatarra en la entrada del Pueblo Pesquero, los Caminantes detectan el bloqueo, redirigen si hay hueco o golpean el muro hasta derribarlo mientras los Colosos infligen daño masivo estructural.

### 16.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Atascos masivos de agentes contra esquinas construidas o caídas de FPS durante oleadas nocturnas.
- **Estrategias de mitigación:** Desatascador geométrico automático (stuck timer + desvío lateral / ataque a obstáculo cercano) y límite dinámico del `AI Director` según FPS/dispositivo en single-player.

---

## 17. NPC y comportamiento (`TB-17`)

**Responsable:** Gameplay & Narrative Systems Engineer · **Relación GDB:** GDB-15, GDB-23, GDB-25 · **Referencias Cruzadas:** TB-10, TB-18, TB-21, TB-32

### 17.1 Objetivo
Soportar NPCs sociales, mercaderes y comandantes con estado persistente, rutinas diurnas/nocturnas, diálogos condicionales y protección robusta frente a bloqueos o abusos multijugador.

### 17.2 Arquitectura y Responsabilidades
Controlador ligero de entidad NPC vinculado a `WorldManager` + Máquina de diálogo dirigida por datos + Integración directa con `UIManager` (`dialogue`, `trade`) y `FactionEconomyManager`.

**Responsabilidades clave:**
- Exponer avisos de interacción prioritarios por proximidad (`GameManager.GetNearestInteractionPrompt()`).
- Evaluar condiciones de diálogo y stock comercial según reputación de facción, misiones completadas y Evento Mundial activo.
- Mantener inmunidad en santuarios y colisión limpia para impedir que jugadores encierren mercaderes con vehículos o barricadas.

### 17.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-10 · TB-15 · TB-18 · TB-21
- **Flujo de Datos:** Jugador pulsa `INTERACT` -> `UIManager.OpenNpcDialogue(npcId)` -> Emite `dialogue:started` -> Carga árbol de texto localizado y botones de comercio/misión.

### 17.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Los radios alrededor de mercaderes y líderes de facción (`safeZoneRadius`) bloquean colocación de estructuras hostiles o aparcamiento prolongado de vehículos.
- **[OBLIGATORIO]** Toda respuesta de diálogo y precio comercial se valida en servidor cuando el jugador solicita comprar/vender o aceptar contrato.
- **[ESTÁNDAR]** Diálogos separados en archivos localizables por clave, jamás textos largos embebidos en prefabs.

### 17.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Prever cierre limpio de panel si un enemigo ataca al jugador mientras conversa en zonas no santuario.
- **[EVITAR]** Bloquear permanentemente el movimiento del jugador durante una conversación cuando la amenaza sigue viva alrededor.

### 17.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Interacción rápida tanto en ratón como en un toque en tablet/móvil.
- **Limitaciones:** Rutinas horarias complejas de NPCs no deben mover a un mercader fuera de zonas accesibles sin actualizar su marcador en mapa.
- **Impacto en otras áreas:** Narrativa, Comercio, Facciones y Accesibilidad (subtítulos y tamaño de fuente).
- **Criterios de mantenimiento:** Verificación de integridad de grafos de diálogo (cero nodos huérfanos o callejones sin salida).

### 17.7 Ejemplo Práctico
Al hablar con Kael en Pueblo Pesquero, el diálogo comprueba la reputación con `hermandad` y abre el panel de comercio calculando precios en vivo sin reiniciar la escena.

### 17.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Condición de carrera si dos jugadores compran el último cartucho del stock limitado de un mercader simultáneamente.
- **Estrategias de mitigación:** Stock instanciado por jugador para consumibles básicos y bloqueo optimista/transaccional en servidor para ofertas globales limitadas.

---

## 18. Sistema de misiones (`TB-18`)

**Responsable:** Gameplay & Quest Systems Engineer · **Relación GDB:** GDB-26, GDB-27, GDB-39 · **Referencias Cruzadas:** TB-10, TB-14, TB-15, TB-38

### 18.1 Objetivo
Implementar campañas principales, misiones secundarias, contratos semanales y archivos históricos mediante un motor reactivo basado en eventos que nunca dependa de triggers frágiles acoplados.

### 18.2 Arquitectura y Responsabilidades
`QuestManager : ISystem, ISaveable` mantiene estado de misiones (`LOCKED`, `ACTIVE`, `COMPLETED`) y contadores de objetivos, suscribiéndose pasivamente al `EventBus` para avanzar progreso.

**Responsabilidades clave:**
- Evaluar cumplimiento de objetivos escuchando eventos estándar (`world:poi_discovered`, `combat:entity_killed`, `building:placed`, `inventory:item_added`).
- Gestionar seguimiento activo en HUD (`trackedQuestId`) y desbloqueo de entradas de `story_lore`.
- Entregar recompensas atómicas (XP, CR, reputación, planos) sin duplicaciones al completar.

### 18.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-08 · TB-10 · TB-14 · TB-15
- **Flujo de Datos:** Evento de Dominio en Bus -> `QuestManager` evalúa objetivos activos -> Incrementa contador -> Si todos completos: estado `COMPLETED`, otorga recompensas, emite `quest:updated` -> `LiveOpsManager` & `UIManager`.

### 18.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Idempotencia estricta: completar un objetivo o misión no puede otorgar su recompensa dos veces ante recargas o reconexiones.
- **[OBLIGATORIO]** El progreso de misiones se evalúa retroactivamente para objetos clave ya poseídos en mochila al aceptar un encargo.
- **[ESTÁNDAR]** Definición declarativa de objetivos (`ObjectivePredicate`) sin lógica hardcodeada por misión siempre que sea posible.

### 18.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Emitir notificación discreta en HUD solo al completar fase o misión para no distraer durante tiroteos.
- **[EVITAR]** Usar colliders de escena invisibles para marcar misiones que dejan de funcionar si el jugador llega en vehículo o entra por otra dirección.

### 18.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Múltiples jugadores y futuras expansiones pueden añadir cientos de contratos sin romper misiones anteriores.
- **Limitaciones:** En cooperativo hay que definir explícitamente qué objetivos son compartidos por escuadrón y cuáles individuales.
- **Impacto en otras áreas:** LiveOps (misiones semanales del Pase del Estrecho), Narrativa y Tutorial inicial.
- **Criterios de mantenimiento:** Tests automatizados de máquina de estados de campaña simulando secuencias de eventos fuera de orden.

### 18.7 Ejemplo Práctico
En el Capítulo 4 ("Bastión del Faro"), cuando `BuildingManager` emite `building:placed` con `beacon` cerca de Cabo Negro, `QuestManager` detecta el evento y cierra automáticamente la misión sin scripts de escena ad-hoc.

### 18.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Soft-lock de campaña si un jugador pierde o vende un objeto único de misión.
- **Estrategias de mitigación:** Los objetos puramente narrativos no consumen peso ni pueden venderse/destruirse, o cuentan con re-obtención automática en el tablón/NPC.

---

## 19. Inventario (`TB-19`)

**Responsable:** Core Gameplay Engineer · **Relación GDB:** GDB-13, GDB-16, GDB-41 · **Referencias Cruzadas:** TB-14, TB-15, TB-20, TB-21, TB-35

### 19.1 Objetivo
Gestionar almacenamiento apilable con restricción combinada de ranuras (24) y peso real en kilogramos (28.0 kg), consumo seguro y vinculación de equipamiento sin permitir ventajas de pago.

### 19.2 Arquitectura y Responsabilidades
`InventoryManager : ISystem, ISaveable` gestiona contenedores indexados por `slotIndex` validados contra tabla inmutable `items` de `DataManager`.

**Responsabilidades clave:**
- Calcular peso total (`sum(item.weightKg * quantity)`), apilado máximo (`maxStack`) y rechazo limpio cuando excede peso o ranuras.
- Exponer operaciones atómicas `AddItem`, `RemoveItem`, `GetItemCount`, `UseItem` con notificación reactiva `inventory:updated`.
- Asegurar que los cosméticos de mochila (`store_items` categoría `backpacks`) sean puramente referencias visuales sin tocar `maxSlots` ni `maxWeightKg`.

### 19.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-10 · TB-14 · TB-15
- **Flujo de Datos:** Saqueo/Crafteo/Compra -> Validación capacidad + apilado -> Mutación atómica -> Emisión `inventory:item_added` & `inventory:updated` -> HUD / Peso.

### 19.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Toda mutación de inventario en multijugador debe validarse y confirmarse por el servidor autoritativo antes de reflejarse permanentemente.
- **[OBLIGATORIO]** Manejo de transacciones parciales seguro: si una caja tiene 5 ítems y solo caben 3, los 2 restantes permanecen en la caja sin desaparecer.
- **[ESTÁNDAR]** Separación entre definición estática inmutable (`ItemDefinition`) e instancia en ranura (`InventorySlot { slotIndex, itemId, quantity }`).

### 19.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mantener índice auxiliar O(1) de cantidades totales por `itemId` para acelerar comprobaciones frecuentes de munición y crafteo.
- **[EVITAR]** Permitir cantidades negativas o NaN tras errores de redondeo flotante en pesos.

### 19.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Serialización mínima (solo IDs y cantidades), altísima velocidad y fácil extensión hacia arcones base y maleteros.
- **Limitaciones:** Si en futuras expansiones se añaden durabilidad por ítem o accesorios modulares de arma, `InventorySlot` añadirá `instanceMetadata` opcional versionado.
- **Impacto en otras áreas:** Comercio, Crafteo, Combate (munición en reserva), Construcción y Vehículos (combustible).
- **Criterios de mantenimiento:** Pruebas unitarias de bordes: mochila llena, división de stacks, pesos límite y recuperación tras fallo.

### 19.7 Ejemplo Práctico
Al activar un `Pack Médico` o saquear una caja en la costa, `InventoryManager` apila primero sobre ranuras existentes de `med_bandage` (hasta 10) antes de ocupar una nueva ranura.

### 19.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Duplicación de ítems (duping) mediante desconexión simultánea al mover objetos entre mochila y vehículo/comercio.
- **Estrategias de mitigación:** Bloqueos transaccionales por UUID de operación única en servidor y persistencia atómica.

---

## 20. Economía (`TB-20`)

**Responsable:** Backend & Economy Systems Architect · **Relación GDB:** GDB-14, GDB-38, GDB-41, GDB-42 · **Referencias Cruzadas:** TB-15, TB-21, TB-34, TB-35, TB-38

### 20.1 Objetivo
Operar una economía dual completamente aislada entre moneda gratuita funcional (Créditos del Estrecho `CR`) y moneda cosmética (`Faros FL`), más regulación dinámica de precios sin inflación destructiva.

### 20.2 Arquitectura y Responsabilidades
Doble libro mayor (Dual-Ledger): `PlayerManager.credits` / Servidor Económico CR para juego central + `LiveOpsManager.farosBalance` en base de datos segura para cosméticos/Pase, gobernados por `FactionEconomyManager` y reglas de paridad.

**Responsabilidades clave:**
- Mantener aislamiento criptográfico y lógico entre `CR` y `FL`: cero rutas de conversión `FL -> CR`.
- Calcular multiplicadores dinámicos de precios según reputación de facción, escasez regional, clima (`WeatherManager`) y eventos mundiales.
- Aplicar tasa de sumidero del 5% en transacciones del Mercado Global para controlar la masa monetaria circulante.

### 20.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-14 · TB-15 · TB-34 · TB-35
- **Flujo de Datos:** Evento Climático/Oferta -> Recálculo de bandas de precio regionales -> Consulta de mercader/mercado -> Transacción atómica CR -> Registro en libro mayor auditable.

### 20.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Toda operación con `FL` o `CR` en entorno online utiliza enteros (`long`/`int`) —nunca punto flotante— y transacciones ACID en base de datos.
- **[OBLIGATORIO]** Ningún servicio económico puede vender o generar ventajas estadísticas prohibidas por `monetization_rules`.
- **[ESTÁNDAR]** Registro inmutable de auditoría financiera por transacción (`transactionId`, origen, destino, moneda, delta, saldo resultante).

### 20.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Simular semanalmente con agentes bot en entorno de pruebas 10,000 horas de economía para detectar bucles infinitos de ganancia de CR.
- **[EVITAR]** Dejar que el precio de venta a un NPC supere el coste de los ingredientes crafteados generando "impresoras infinitas de dinero".

### 20.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Economía resistente durante años, confianza absoluta de la comunidad en el modelo justo y cero pay-to-win.
- **Limitaciones:** Exige monitoreo continuo de precios promedio por región en Live Ops.
- **Impacto en otras áreas:** Misiones, Botín de IA, Crafteo, Comercio P2P y Mercado Global.
- **Criterios de mantenimiento:** Alertas automáticas en backend si el flujo neto de CR en algún sector supera en 3 desviaciones estándar la media histórica.

### 20.7 Ejemplo Práctico
El coste de comprar componentes en Kael para fabricar un Botiquín siempre es superior al precio al que Kael recompra ese Botiquín terminado, impidiendo arbitraje infinito en el propio mostrador.

### 20.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Botting automatizado farmeando CR o ataques de inyección contra saldos.
- **Estrategias de mitigación:** Límites de velocidad en transacciones, detección heurística de granjas automatizadas y validación 100% en servidor.

---

## 21. Comercio (`TB-21`)

**Responsable:** Multiplayer Gameplay & Backend Engineer · **Relación GDB:** GDB-15, GDB-30, GDB-42 · **Referencias Cruzadas:** TB-19, TB-20, TB-34, TB-35

### 21.1 Objetivo
Proveer tres canales de intercambio fiables, seguros y cómodos tanto en ratón como en pantalla táctil: Mercaderes de Facción, Trueque Directo P2P y Mercado Global Regional.

### 21.2 Arquitectura y Responsabilidades
Protocolo de intercambio basado en máquina de estados transaccional (`IDLE -> OFFERING -> LOCKED -> CONFIRMED -> COMMITTED`) ejecutado sobre `FactionEconomyManager` y el servicio online de subastas.

**Responsabilidades clave:**
- Comercio NPC: Consultar precios ajustados por reputación (`GetBuyPrice` / `GetSellPrice`) y actualizar stock en tiempo real.
- Trueque P2P: Bloquear ranuras ofertadas en el inventario mientras dura el trato y reiniciar el temporizador de confirmación de 3 segundos si cualquier parte altera la oferta.
- Mercado Global: Soportar publicación, búsqueda filtrada, expiración y recogida segura de órdenes asíncronas entre sesiones PC y móviles.

### 21.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-17 · TB-19 · TB-20 · TB-34
- **Flujo de Datos:** Solicitud Comercio -> Reserva atómica de ítems/CR -> Doble confirmación (P2P) o Compra Directa -> Commit ACID en servidor -> Notificación `inventory:updated` a ambas partes.

### 21.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido ejecutar intercambios P2P fuera de servidor autoritativo.
- **[OBLIGATORIO]** Si cualquier jugador se desconecta antes de `COMMITTED`, la reserva se revierte íntegramente sin pérdida ni duplicación.
- **[ESTÁNDAR]** Idempotency keys en todas las peticiones REST/RPC de Mercado Global para evitar doble compra por doble toque táctil o reintento de red móvil.

### 21.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mostrar vista previa clara del saldo final y diferencia de peso antes de confirmar.
- **[EVITAR]** Permitir intercambio de ítems que están siendo consumidos o equipados en el mismo frame (race condition).

### 21.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Cero estafas por cambio rápido de ítem de último segundo y comodidad total entre usuarios de PC y móvil.
- **Limitaciones:** El Mercado Global asíncrono introduce latencia de red de 100–300 ms en UI; requiere estados de carga claros y bloqueo de doble envío.
- **Impacto en otras áreas:** Facciones, Misiones, UI/UX y Seguridad/Anti-fraude.
- **Criterios de mantenimiento:** Tests de concurrencia simulando 50 compras simultáneas sobre una misma orden de subasta.

### 21.7 Ejemplo Práctico
Un jugador en tablet publica 20 unidades de chatarra en el Mercado Global de Pueblo Pesquero; tres horas después recibe los CR (menos el 5% de tasa sumidero) al conectarse desde su PC.

### 21.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Blanqueo de cuentas robadas o ventas RMT (Real-Money Trading) externas.
- **Estrategias de mitigación:** Bandas de precio dinámicas para evitar vender 1 venda por 50,000 CR, más análisis de grafos de comercio anómalos.

---

## 22. Construcción (`TB-22`)

**Responsable:** Systems & World Persistence Engineer · **Relación GDB:** GDB-17, GDB-21, GDB-30 · **Referencias Cruzadas:** TB-12, TB-14, TB-16, TB-25, TB-27

### 22.1 Objetivo
Soportar colocación libre de estructuras funcionales (fogatas, barricadas, muros, balizas, torretas) y futuras viviendas personalizables con validación física, persistencia eficiente y bajo impacto en FPS móviles.

### 22.2 Arquitectura y Responsabilidades
`BuildingManager : ISystem, ISaveable` gestiona estructuras colocadas (`PlacedStructure`), valida planos (`building_blueprints`) y coordina colisión, iluminación y lógica autónoma de torretas.

**Responsabilidades clave:**
- Validar ubicación mediante raycast/bounds (prohibiendo agua profunda, carreteras principales bloqueadas, santuarios NPC y solapamientos ilegales).
- Descontar costes de materiales atómicamente de `InventoryManager` y emitir `building:placed`.
- Actualizar salud estructural tras ataques de Colosos/PvP y limpiar estructuras destruidas sin fugas.

### 22.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-12 · TB-14 · TB-16 · TB-19 · TB-25
- **Flujo de Datos:** Selección de plano -> Modo Ghost Preview en cliente -> Confirmación de posición -> Validación servidor (terreno + materiales) -> Instanciación + Carving NavMesh + Persistencia.

### 22.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Presupuesto máximo de estructuras por radio de cuadrante para evitar muros infinitos de spam ("wall griefing") que ahoguen la GPU móvil.
- **[OBLIGATORIO]** Las decoraciones estéticas de vivienda (`housing_decor`) jamás modifican colisiones de combate ni añaden puntos de vida estructural.
- **[ESTÁNDAR]** Batching estático/GPU Instancing para piezas modulares repetidas (muros, barricadas).
- **[ESTÁNDAR]** Decaimiento controlado (upkeep) en servidores persistentes públicos para limpiar estructuras abandonadas semanas atrás.

### 22.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Renderizar vista previa fantasma en verde/rojo según validez geométrica y accesibilidad de terreno antes de consumir materiales.
- **[EVITAR]** Recalcular todo el NavMesh global tras colocar una sola barricada, congelando el servidor durante cientos de milisegundos.

### 22.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Defensas tácticas ágiles en segundos y base técnica sólida para bases cooperativas duraderas.
- **Limitaciones:** Las torretas automáticas requieren presupuesto estricto de adquisición de blanco (comprobación cada 250 ms, no en cada frame).
- **Impacto en otras áreas:** IA (navegación y asedio), Iluminación nocturna (balizas y fogatas), Crafteo (fogatas) y Streaming.
- **Criterios de mantenimiento:** Auditoría de tiempo de reconstrucción local de NavMesh y memoria por cada 100 estructuras activas.

### 22.7 Ejemplo Práctico
Al colocar una Baliza Luminosa en Cabo Negro, `BuildingManager` descuenta chatarra y combustible/componentes, activa una luz puntual optimizada con rango fijo en URP y registra la coordenada en `SaveManager`.

### 22.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Exploits de construcción para escalar edificios inaccesibles o encerrar puntos de spawn.
- **Estrategias de mitigación:** Volúmenes de exclusión (`NoBuildZone`) alrededor de spawns, NPCs y vías férreas/puentes críticos.

---

# Parte V: Vehículos, Embarcaciones, Física y Animación

## 23. Vehículos terrestres (`TB-23`)

**Responsable:** Vehicle & Physics Gameplay Engineer · **Relación GDB:** GDB-18, GDB-38, GDB-41 · **Referencias Cruzadas:** TB-12, TB-14, TB-24, TB-25, TB-32

### 23.1 Objetivo
Simular vehículos conducibles (`Todoterreno 4x4`, `Camioneta`, y variantes estéticas especiales) con sensación física sólida, combustible real, faros y sincronización fiable en red sin desventajas móviles ni Pay-to-Win.

### 23.2 Arquitectura y Responsabilidades
`VehicleManager : ISystem, ISaveable` impulsa un modelo cinemático-físico determinista adaptado tanto a cámara cenital/tercera persona en Unity 6 LTS, con integración de combustible desde `InventoryManager` y paridad de catálogo.

**Responsabilidades clave:**
- Gestionar entrada/salida contextual de vehículo, aceleración, dirección con curva de velocidad, fricción y colisión contra agua/obstáculos.
- Simular consumo de combustible, repostaje con `res_fuel`, faros delanteros en ciclo nocturno y daño por impacto proporcional a velocidad.
- Garantizar que cualquier `Vehículo Especial` adquirido vía `LiveOpsManager` utilice exactamente la misma tabla física base (`maxSpeed`, `fuelCapacity`, `armor`).

### 23.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-12 · TB-14 · TB-19 · TB-25 · TB-32
- **Flujo de Datos:** Input Conductor -> Predicción local en cliente + Envío de inputs al Servidor -> Simulación física fija (`FixedUpdate`) -> Replicación de estado (`pos`, `rot`, `speed`, `fuel`) -> Interpolación suave en remotos.

### 23.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Un vehículo abandonado conserva su posición exacta, orientación y combustible remanente al guardar o cambiar de sector.
- **[OBLIGATORIO]** Impactar contra agua profunda detiene el vehículo en el borde costero sin hundimientos irrecuperables fuera del alcance de rescate.
- **[ESTÁNDAR]** Modelos con LODs agresivos y máximo 4 colliders simples por vehículo para física ligera en móviles.
- **[ESTÁNDAR]** Suspensión simulada mediante raycasts por rueda (4 WheelRays) en Unity 6 LTS para evitar inestabilidades clásicas de `WheelCollider` bajo lag.

### 23.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Anticipar streaming de chunks (`TB-12`) en dirección al vector de velocidad del vehículo.
- **[EVITAR]** Confiar la posición del vehículo al cliente conductor sin límite de velocidad en servidor (habilita speed-hacks triviales).

### 23.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Conducción responsiva incluso a 100 ms de latencia y comportamiento idéntico en PC y móviles.
- **Limitaciones:** Física simplificada respecto a simuladores de rally dedicados para priorizar predictibilidad en red y rendimiento móvil.
- **Impacto en otras áreas:** Audio (motor dinámico por RPM), Mundo (streaming), IA (atropellos y detección sonora) y Tienda (decoración y pinturas).
- **Criterios de mantenimiento:** Pruebas de regresión de colisión contra todos los prefabs de barricada, puente y acantilado.

### 23.7 Ejemplo Práctico
Al equipar la pintura "4x4 Faro Dorado" de `LiveOpsManager`, se intercambia únicamente el material/prefab visual y el banco de sonido V6 en `AudioManager`, manteniendo `maxSpeed = 300` exacto.

### 23.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Teletransportaciones violentas (rubber-banding) entre pasajero en móvil y conductor en PC.
- **Estrategias de mitigación:** Reconciliación suave basada en buffer de interpolación de 100 ms y sincronización de pasajeros anclados al transform del chasis.

---

## 24. Embarcaciones (`TB-24`)

**Responsable:** Vehicle & Maritime Physics Engineer · **Relación GDB:** GDB-19, GDB-20, GDB-35, GDB-40 · **Referencias Cruzadas:** TB-23, TB-25, TB-27, TB-46

### 24.1 Objetivo
Implementar navegación costera y entre islas fluida sobre las aguas del Estrecho mediante flotabilidad ligera compatible con móviles, afectada por el clima dinámico y con paridad estadística total en skins.

### 24.2 Arquitectura y Responsabilidades
Subsistema marítimo acoplado a `VehicleManager` y `WeatherManager`: muestreo analítico de superficie marina (`OceanWaveSampler` compartible entre CPU física y Shader URP de agua) + puntos de flotación discretos (proa, popa, babor, estribor).

**Responsabilidades clave:**
- Mantener la misma función matemática de altura de ola en cliente (shader) y servidor (física) para que los barcos floten exactamente sobre la ola visualizada.
- Aplicar deriva e intensidad de cabeceo proporcional al estado climático (`CLEAR` vs `Temporal de Levante` en `STORM`).
- Gestionar atraque seguro en playas y muelles y bloquear entrada en tierra firme.

### 24.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-12 · TB-23 · TB-25 · TB-27
- **Flujo de Datos:** Tiempo global sincronizado + Intensidad `WeatherManager` -> `OceanWaveSampler(x, z, t)` -> Fuerzas de flotabilidad y timón -> Replicación de transform -> Shader URP de espuma y agua.

### 24.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero simulaciones de fluidos por partículas en tiempo real en dispositivos móviles.
- **[OBLIGATORIO]** Las apariencias de barco (`boat_skins`) jamás incrementan velocidad máxima ni resistencia al oleaje.
- **[ESTÁNDAR]** Suma de 3 ondas de Gerstner ligeras evaluables mediante Burst Jobs en CPU.

### 24.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Incluir zona de amortiguación cercana a muelles para facilitar el atraque cómodo con controles táctiles.
- **[EVITAR]** Desincronizar el tiempo de olas entre clientes provocando que un jugador vea la lancha flotando y otro la vea hundida.

### 24.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Experiencia marítima auténtica en PC y móvil preparando el terreno para la Expansión III (Islas del Estrecho).
- **Limitaciones:** Las olas son globales/regionales sin interacción dinámica de estela destructiva entre docenas de barcos.
- **Impacto en otras áreas:** Renderizado de agua URP, Audio (chapoteo y motor fuera borda), Clima y Expansión Islas.
- **Criterios de mantenimiento:** Validar paridad exacta entre el shader HLSL de olas y el evaluador C# tras cualquier ajuste artístico del océano.

### 24.7 Ejemplo Práctico
Al activarse `Temporal de Levante` (`evt_temporal_levante`), `WeatherManager` eleva la intensidad a `0.94`; tanto el shader de agua como los 4 puntos de flotación del pesquero aumentan la amplitud de ola sin código extra.

### 24.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Mareo visual (motion sickness) por balanceo excesivo de cámara en pantallas pequeñas.
- **Estrategias de mitigación:** Estabilización de horizonte en cámara marítima + atenuación automática de cabeceo de cámara cuando `AccessibilitySettings.reducedMotion` está activo.

---

## 25. Física (`TB-25`)

**Responsable:** Principal Engine & Physics Engineer · **Relación GDB:** GDB-10, GDB-18, GDB-24, GDB-31 · **Referencias Cruzadas:** TB-13, TB-16, TB-23, TB-24, TB-30

### 25.1 Objetivo
Configurar el motor físico (Unity Physics / PhysX determinista en paso fijo) para balística fiable, colisiones de locomoción suaves, vehículos y estructuras sin desperdiciar ciclos de CPU ni generar túneles (tunneling).

### 25.2 Arquitectura y Responsabilidades
Matriz estricta de Capas de Colisión (Layer Collision Matrix) + Raycasting balístico continuo (`SegmentCast` entre frame previo y actual para proyectiles rápidos) + Paso fijo calibrado (`FixedDeltaTime = 0.02s` en PC / adaptativo seguro en simulación).

**Responsabilidades clave:**
- Separar capas físicas (`Player`, `AI`, `Projectile`, `Vehicle`, `Building`, `Terrain`, `TriggerInteract`, `Water`) minimizando pares de colisión innecesarios.
- Resolver impactos balísticos de escopeta (múltiples perdigones) y rifle sin atravesar paredes finas ni barricadas.
- Proveer consultas espaciales ligeras para sigilo, visión IA y colocación de edificios.

### 25.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-13 · TB-16 · TB-23
- **Flujo de Datos:** Step fijo -> Movimiento proyectiles/entidades -> `BatchRaycast` / Detección de contacto -> Emisión de daño/partículas -> Sincronización con transform visual.

### 25.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido usar `MeshCollider` dinámicos no convexos sobre entidades móviles, vehículos o enemigos.
- **[OBLIGATORIO]** Todos los triggers de interacción de botín/POIs residen en capa dedicada sin colisión física con balas ni vehículos.
- **[ESTÁNDAR]** Uso de primitivos compuestos (Cápsulas y Cajas) para hitboxes y entornos siempre que sea posible.

### 25.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Agrupar consultas de línea de visión IA y proyectiles con `RaycastCommand` en paralelo mediante el Job System.
- **[EVITAR]** Usar `Rigidbody` con detección continua excesiva en cientos de cajas decorativas estáticas.

### 25.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Balística nítida sin balas atravesando puertas, menor uso de CPU y física estable entre cliente y servidor.
- **Limitaciones:** La destrucción física de edificios se implementa mediante estados de daño y sustitución limpia de prefabs/VFX, no fractura Voronoi en tiempo real.
- **Impacto en otras áreas:** Combate, IA, Vehículos, Construcción y Streaming de Chunks.
- **Criterios de mantenimiento:** Auditoría trimestral de la Layer Collision Matrix y conteo de colliders por chunk.

### 25.7 Ejemplo Práctico
Un disparo de rifle de precisión (`projectileSpeed = 1200`) avanza por segmento continuo cada tick y consulta únicamente las capas `AI`, `Player`, `Building` y `Environment`, ignorando agua y zonas de botín.

### 25.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Picos de CPU ("Spiral of Death") cuando un dispositivo móvil sufre caída momentánea de FPS y ejecuta múltiples `FixedUpdate` seguidos.
- **Estrategias de mitigación:** Tope estricto `MaximumAllowedTimestep = 0.066s` y simulación ligera de partículas visuales fuera de PhysX.

---

## 26. Animación (`TB-26`)

**Responsable:** Animation & Character Tech Lead · **Relación GDB:** GDB-10, GDB-38, GDB-41 · **Referencias Cruzadas:** TB-13, TB-28, TB-30, TB-38

### 26.1 Objetivo
Lograr animaciones responsivas, legibles en combate/supervivencia y ligeras en CPU móvil, soportando intercambio modular de ropa/mochilas (10 categorías de tienda) y gestos sociales sin multiplicar esqueletos.

### 26.2 Arquitectura y Responsabilidades
Controlador modular `Animator` + Layering de Tren Superior/Inferior + GPU Skinning / LOD de Huesos + IK ligero de apuntado y pies en terreno.

**Responsabilidades clave:**
- Separar locomoción inferior (caminar, esprintar, agacharse) de acciones superiores (apuntar, recargar, curar, gestos `emotes`).
- Compartir exactamente el mismo esqueleto humanoide base entre todas las prendas de ropa (`apparel`) y skins conmemorativos para reutilizar clips al 100%.
- Desactivar IK costoso y física secundaria de tela fuera de distancia cercana (< 25 m).

### 26.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-13 · TB-28 · TB-30
- **Flujo de Datos:** Input / Estado de Red -> Parámetros normalizados (`Speed`, `AimYaw`, `ReloadTrigger`, `EmoteId`) -> Animator Layers -> Pose final + Eventos de pisada/recarga.

### 26.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero transiciones de salida lentas que retrasen el disparo o la curación (`HasExitTime = false` en interrupciones de combate).
- **[OBLIGATORIO]** Máximo 4 influencias de hueso por vértice en PC/Tablets y optimización a 2 influencias en LOD2+ móvil.
- **[ESTÁNDAR]** Uso de `AnimatorOverrideController` para las variaciones de inspección de Armas Conmemorativas sin duplicar la máquina de estados.
- **[ESTÁNDAR]** Compresión Keyframe Reduction auditada por Art Technical Lead.

### 26.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Emitir señales de audio (`Footstep`, `MagOut`, `MagIn`) desde Animation Events vinculados al bus de `AudioManager`.
- **[EVITAR]** Mantener `Always Animate` activado en decenas de NPCs o infectados fuera de cámara consumiendo milisegundos valiosos en móviles.

### 26.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Respuesta instantánea al disparar, compatibilidad total de animaciones de inspección y escalado limpio para cosméticos.
- **Limitaciones:** Las mascotas de refugio y fauna usan esqueletos dedicados ligeros sin capas complejas.
- **Impacto en otras áreas:** Arte (Rigging), Tienda (`emotes`, `apparel`, `weapon_skins` con inspección especial), Audio y Accesibilidad.
- **Criterios de mantenimiento:** Máximo 1.0 ms de tiempo `Animators.Update` en escena poblada en perfil móvil.

### 26.7 Ejemplo Práctico
Al adquirir un Arma Conmemorativa de la Tienda Oficial, un `AnimatorOverrideController` sustituye únicamente el clip `WeaponInspect` manteniendo exactamente la misma duración de recarga táctica que el fusil estándar.

### 26.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desincronización visual de recarga entre jugador local y espectadores remotos.
- **Estrategias de mitigación:** Los triggers de recarga se envían como eventos compactos en el snapshot de red y los estados de munición autoritativos residen en `PlayerManager`.

---

# Parte VI: Renderizado y Optimización PC / Tablet / Móvil

## 27. Renderizado (`TB-27`)

**Responsable:** Graphics & Rendering Architect · **Relación GDB:** GDB-20, GDB-21, GDB-35 · **Referencias Cruzadas:** TB-11, TB-28, TB-29, TB-30, TB-40

### 27.1 Objetivo
Mantener identidad visual realista atmosférica del Estrecho (niebla volumétrica/costera, ciclo solar, reflejos marinos y linternas tácticas) mediante Universal Render Pipeline (URP) en Unity 6 LTS escalable de móvil a PC 4K.

### 27.2 Arquitectura y Responsabilidades
Unity 6 URP Forward+ (en PC/Tablets con múltiples luces de balizas y fogatas) y Forward optimizado (en móviles gama media) + SRP Batcher + GPU Resident Drawer + Post-procesado escalable por tier.

```text
[DayNightManager + WeatherManager]
        |
        v (Color Solar, Densidad Niebla, Intensidad Tormenta)
[Lighting & Atmosphere Controller]
  ├── PC Tier (URP Forward+ · Sombras Cascada 4 · SSAO · Volumétrica ligera)
  ├── Tablet Tier (Sombras Cascada 2 · Bloom suave · Agua Gerstner media)
  └── Mobile Tier (1 Luz direccional con sombra + Luces adicionales por vértice/cluster limitado)
```

**Responsabilidades clave:**
- Traducir estado solar (`DAWN`, `DAY`, `DUSK`, `NIGHT`) y clima (`CLEAR`, `FOG`, `RAIN`, `STORM`) en perfiles interpolados sin saltos.
- Mantener legibilidad de siluetas de enemigos e ítems en la oscuridad nocturna respetando contraste mínimo de accesibilidad.
- Aplicar filtros opcionales de daltonismo (`protanopia`, `deuteranopia`, `tritanopia`) en el pase final de post-procesado.

### 27.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-11 · TB-12 · TB-28 · TB-29 · TB-30
- **Flujo de Datos:** `DayNightManager`/`WeatherManager` -> Interpolador de Perfil URP -> Shader Globals (`_FogDensity`, `_WindStrength`, `_ColorblindMatrix`) -> Render Frame.

### 27.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido usar shaders incompatibles con SRP Batcher en props comunes.
- **[OBLIGATORIO]** Ningún efecto gráfico de PC puede otorgar ventaja de visibilidad competitiva respecto al perfil móvil (la distancia efectiva de niebla es idéntica).
- **[ESTÁNDAR]** Compresión de texturas BC7 en PC y ASTC 6×6 / 8×8 en iOS/Android.
- **[ESTÁNDAR]** Precalentamiento de variantes de shader (`ShaderVariantCollection`) durante `LOADING` para evitar tirones en el primer disparo o tormenta.

### 27.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Combinar materiales PBR en shaders maestros con paletas e instancias por `MaterialPropertyBlock` o GPU Instancing.
- **[EVITAR]** Colocar 20 luces puntuales con sombras dinámicas en un refugio construido destruyendo el frame rate en móviles.

### 27.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Aspecto cohesivo AAA en escritorio y fluidez sorprendente en móviles sin mantener dos motores distintos.
- **Limitaciones:** Raytracing en tiempo real queda fuera de alcance obligatorio; solo reflejos SSR/planar ligeros opcionales en PC Ultra.
- **Impacto en otras áreas:** Art Bible, Clima Dinámico, Ciclo Día/Noche, Balizas de Construcción y Accesibilidad.
- **Criterios de mantenimiento:** Presupuesto de Shader Variants (< 15,000 compiladas en build) para controlar memoria y tiempos de compilación.

### 27.7 Ejemplo Práctico
En el prototipo web actual el lienzo modula niebla, iluminación nocturna y conos de linterna desde `DayNightManager` y `WeatherManager`; en Unity 6 LTS estos mismos estados alimentan los URP Volume Profiles interpolados.

### 27.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Explosión combinatoria de variantes de shader URP aumentando la RAM y tiempos de carga en Android.
- **Estrategias de mitigación:** Shader Stripping automático en el Build Pipeline eliminando keywords no usadas (ej. GI en tiempo real o características de PC en builds móviles).

---

## 28. Optimización para PC (`TB-28`)

**Responsable:** PC Performance & Graphics Lead · **Relación GDB:** GDB-03, GDB-34, GDB-43 · **Referencias Cruzadas:** TB-03, TB-27, TB-29, TB-30

### 28.1 Objetivo
Explotar el hardware de escritorio moderno (60–144+ FPS en 1080p/1440p/4K, ultra-wide y Steam Deck) manteniendo tiempos de fotograma consistentes y aprovechamiento multi-hilo.

### 28.2 Arquitectura y Responsabilidades
URP Forward+ con Occlusion Culling por hardware/GPU Occlusion, Job System multi-core para IA/Física y escalado dinámico opcional (DLSS/FSR/STP).

**Responsabilidades clave:**
- Soportar tasas de fotogramas configurables (`30`, `60`, `120`, `144`, `Ilimitado`), `resolutionScale`, `antiAliasing` (`off`, `fxaa`, `taa`) y modos de ventana (`windowed`, `borderless`, `fullscreen`).
- Escalar distancias de dibujado de vegetación, densidad de partículas de lluvia y calidad de sombras (`low`..`ultra`) desde `SettingsManager`.

### 28.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-12 · TB-27
- **Flujo de Datos:** `SettingsManager.Graphics` -> Perfil de Calidad PC -> URP Asset + Escalador dinámico -> Monitorización de GPU Time.

### 28.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Soporte completo para relaciones de aspecto 16:9, 21:9 ultrawide y 16:10 (Steam Deck) con anclaje HUD seguro.
- **[ESTÁNDAR]** Shader Warmup asíncrono DX12/Vulkan PSO cache en primer arranque tras actualización de drivers.

### 28.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Aprovechar GPU Resident Drawer de Unity 6 LTS para renderizar millares de objetos estáticos de ciudad y puerto con mínimo coste de CPU.
- **[EVITAR]** Limitar artificialmente el framerate o acoplar sensibilidad de ratón al FPS actual.

### 28.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Experiencia fluida de alto refresco con gran alcance visual hacia el Estrecho.
- **Limitaciones:** Cualquier ventaja de distancia de renderizado no puede mostrar jugadores enemigos más allá del alcance máximo autoritativo sincronizado por red.
- **Impacto en otras áreas:** Ajustes Gráficos, Equilibrio PvP y Build Pipeline Windows/Linux.
- **Criterios de mantenimiento:** Benchmark automatizado sobre hardware de referencia PC mínimo (GTX 1660 / RX 580) y recomendado.

### 28.7 Ejemplo Práctico
En Steam Deck (perfil PC Low/Medium 800p), el juego activa FSR equilibrado y sombras medias alcanzando 60 FPS estables con autonomía térmica.

### 28.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Shader compilation stutter en DX12/Vulkan durante las primeras explosiones o disparos.
- **Estrategias de mitigación:** Precompilación de caché PSO empaquetada y `GraphicsStateCollection` recolectada por QA antes de cada release.

---

## 29. Optimización para Tablets (`TB-29`)

**Responsable:** Mobile & Tablet Platform Lead · **Relación GDB:** GDB-04, GDB-10, GDB-34 · **Referencias Cruzadas:** TB-27, TB-28, TB-30

### 29.1 Objetivo
Aprovechar la mayor superficie térmica y pantallas de alta resolución (iPadOS / Android Tablets) para ofrecer 60 FPS en calidad equilibrada con soporte híbrido táctil, mando y teclado/ratón.

### 29.2 Arquitectura y Responsabilidades
Perfil URP Intermedio: Resolución interna escalada al 75–85% del panel Retina/QHD + UI adaptativa para dedos con layouts anchos de doble columna sin pérdida de legibilidad.

**Responsabilidades clave:**
- Detectar dinámicamente si el usuario de tablet juega con toque directo, mando Bluetooth o teclado/trackpad adaptando los prompts UI en tiempo real.
- Mantener estabilidad térmica en chasis delgados reduciendo costes de ancho de banda de memoria (tile-based GPU optimization en Apple Silicon / Adreno).

### 29.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-27 · TB-30
- **Flujo de Datos:** Hardware Classifier al arranque -> `TabletBalancedProfile` + Escala resolución dinámica -> Monitorización térmica OS -> Ajuste fino transparente.

### 29.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido renderizar a resolución nativa completa 2732×2048 cuando la carga GPU supera el 80% por defecto: usar `resolutionScale` inteligente (0.75–0.85) con nitidez UI nativa.
- **[ESTÁNDAR]** Renderizado del HUD en canvas nativo a resolución completa encima del framebuffer 3D escalado para texto cristalino.

### 29.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Minimizar pases de post-procesado que rompan la memoria tile-based (evitar múltiples blits innecesarios entre render targets).
- **[EVITAR]** Tratar las tablets como un teléfono estirado (botones gigantes vacíos) o como un PC de sobremesa (sin margen térmico).

### 29.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** La plataforma ideal para sesiones híbridas de gestión de bases, comercio y expediciones tácticas portátiles.
- **Limitaciones:** Requiere gestionar interrupciones del sistema (multitarea Split View / Picture-in-Picture) guardando estado y liberando recursos gráficos transitorios.
- **Impacto en otras áreas:** UI/UX, InputManager y Gestión térmica.
- **Criterios de mantenimiento:** Sesiones de prueba continua de 60 minutos en iPad Air y Samsung Galaxy Tab midiendo caída de FPS por calor (< 5%).

### 29.7 Ejemplo Práctico
Al conectar un mando inalámbrico a un iPad, `InputManager` oculta automáticamente los joysticks virtuales manteniendo el panel de inventario y mapa navegables tanto por toque como por cruceta.

### 29.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Thermal throttling tras 25 minutos a 60 FPS en exteriores con lluvia y balizas.
- **Estrategias de mitigación:** Adaptive Performance SDK ajustando escala de resolución (-10%) y distancia de sombras antes de que el sistema operativo recorte frecuencia de reloj bruscamente.

---

## 30. Optimización para Teléfonos móviles (`TB-30`)

**Responsable:** Mobile Performance Architect · **Relación GDB:** GDB-03, GDB-04, GDB-34, GDB-43 · **Referencias Cruzadas:** TB-03, TB-13, TB-27, TB-29, TB-43

### 30.1 Objetivo
Garantizar jugabilidad íntegra —mismo mundo, mismas mecánicas, mismo multijugador— en smartphones iOS y Android de gama media dentro de estrictos límites de RAM (<= 1.9 GB), batería y ancho de banda térmico.

### 30.2 Arquitectura y Responsabilidades
Pipeline Forward de un solo pase optimizado para GPUs Tile-Based (Metal / Vulkan Mobile) + ASTC texturas + Presupuesto estricto de Draw Calls (< 650–850) + Adaptive Performance.

**Responsabilidades clave:**
- Contener binario base (< 1.2 GB) descargando regiones/eventos opcionales mediante Addressables bajo Wi-Fi o consentimiento del usuario.
- Reducir overdraw agresivamente en vegetación costera, niebla y efectos alfa (partículas de humo y lluvia).
- Asegurar soporte limpio de ciclo de vida móvil (`OnApplicationPause`, pérdida de foco por llamada, cambio Wi-Fi <-> 5G sin perder sesión).

### 30.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-03 · TB-12 · TB-13 · TB-27 · TB-32
- **Flujo de Datos:** Device Tier Detection -> Perfil Low/Medium Mobile -> Culling agresivo + HLODs cercanos + Modo 30 FPS estables (o 60 FPS en buques insignia) + Guardado preventivo en pausa.

### 30.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Toda pantalla UI debe respetar `Screen.safeArea` (muescas, cámaras frontales, barras de gestos) y objetivos táctiles >= 44px.
- **[OBLIGATORIO]** Prohibido descargar paquetes Addressables grandes (> 50 MB) silenciosamente usando datos móviles sin aviso explícito.
- **[ESTÁNDAR]** Un solo `DirectionalLight` con sombra proyectada + iluminación aproximada por Spherical Harmonics / Light Probes para interiores y farolas.
- **[ESTÁNDAR]** Límite estricto de huesos animados y física desactivada fuera del radio inmediato.

### 30.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Permitir al usuario elegir modo "Ahorro de batería (30 FPS)" vs "Fluidez (60 FPS)".
- **[EVITAR]** Usar múltiples cámaras activas simultáneamente (ej. minimapa 3D en tiempo real + cámara principal) duplicando los draw calls en móvil.

### 30.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Acceso masivo global con retención diaria móvil sin sacrificar la profundidad AAA.
- **Limitaciones:** Distancia visual de hierba menor y sombras estáticas en detalles secundarios respecto a PC Ultra, conservando intacta la silueta táctica.
- **Impacto en otras áreas:** Arte (presupuesto de polígonos y atlases), Red (reconexión tras cambio de antena), UI y QA en granja de dispositivos.
- **Criterios de mantenimiento:** Pruebas nocturnas automatizadas en dispositivos físicos Android gama media (4 GB RAM) e iOS base.

### 30.7 Ejemplo Práctico
El mapa táctico en móvil renderiza vectores SVG/2D ligeros cacheados en lugar de una segunda cámara ortográfica 3D, ahorrando 4.2 ms por frame y 180 MB de VRAM.

### 30.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Cierre forzado por el OS (Jetsam/LMK) al exceder memoria durante cambios rápidos de zona o eventos mundiales.
- **Estrategias de mitigación:** Descarga agresiva de Addressables no usados al salir de región y `OnLowMemory` callback liberando cachés de audio/iconos no visibles.

---

# Parte VII: Audio, Red, Chat Espacial y Backend

## 31. Audio técnico (`TB-31`)

**Responsable:** Lead Audio Programmer · **Relación GDB:** GDB-20, GDB-32, GDB-33, GDB-35 · **Referencias Cruzadas:** TB-10, TB-13, TB-30, TB-33

### 31.1 Objetivo
Implementar un motor de audio espacial de baja latencia con mezcla por buses dinámicos, oclusión geométrica, atenuación climática y síntesis/bancos optimizados para PC y memoria móvil.

### 31.2 Arquitectura y Responsabilidades
Middleware de Audio (Wwise/FMOD o Unity Audio Mixer avanzado) envuelto tras la interfaz `AudioManager : ISystem`, alimentado por eventos del `EventBus` y perfiles de `SettingsManager`.

**Responsabilidades clave:**
- Administrar 5 buses independientes (`master`, `music`, `sfx`, `voice`, `ambient`) con persistencia inmediata y mute global.
- Aplicar Voice Limiting y Virtualización (máximo 24–32 voces reales simultáneas en móvil, priorizando disparos cercanos, pasos hostiles y voz de proximidad).
- Ejecutar raycasts de oclusión acústica simplificados entre fuente sonora y oyente para atenuar pasos o disparos detrás de edificios.

### 31.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-08 · TB-10 · TB-13 · TB-33
- **Flujo de Datos:** Evento Bus (`combat:weapon_fired`, `weather:changed`, `ui:cue`) -> `AudioManager` selecciona variación aleatoria (pitch/clip) -> Cálculo espacial HRTF/Oclusión -> Bus Mixer -> Salida.

### 31.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Todas las muestras largas (ambiente de lluvia, cintas musicales de refugio `shelter_music`) deben configurarse en modo `Streaming` o `Compressed in Memory` (Vorbis/ADPCM) para no saturar RAM móvil.
- **[OBLIGATORIO]** La síntesis/bancos soportan interruptor instantáneo cuando `AudioSettings.muted` o pérdida de foco móvil ocurre.
- **[ESTÁNDAR]** Pooling estricto de `AudioEmitter` con sistema de prioridades para impedir corte abrupto del disparo propio por sonido ambiental.

### 31.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Aplicar variación ligera de tono (`±4%`) y ganancia en disparos y pisadas repetitivas para evitar fatiga auditiva.
- **[EVITAR]** Cargar en memoria PCM sin comprimir las pistas musicales de 10 minutos para refugios, consumiendo cientos de megabytes.

### 31.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Claridad táctica superior en combate, bajo consumo de CPU/RAM y soporte perfecto de música coleccionable Live Ops.
- **Limitaciones:** La reflexión acústica por trazado de rayos completo (convolution reverb dinámico) se limita a presets por zona en móviles.
- **Impacto en otras áreas:** IA (ruido acústico coherente con lo que oye el jugador), Chat de Proximidad, Accesibilidad (subtítulos) y Tienda (`shelter_music`).
- **Criterios de mantenimiento:** Presupuesto máximo de bancos residentes en RAM móvil <= 85 MB y <= 1.2 ms CPU audio.

### 31.7 Ejemplo Práctico
Si `SettingsManager.Audio.spatialAudio` está activo, un disparo de escopeta detrás de una nave del Desguace aplica filtro paso-bajo (650 Hz) y paneo HRTF exacto hacia el ángulo de amenaza.

### 31.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Saturación/clipping digital cuando coinciden relámpagos de tormenta, torreta y escopeta.
- **Estrategias de mitigación:** Sidechain compression y limitador maestro (-1 dBFS ceiling) configurado en el bus Master.

---

## 32. Red y multijugador (`TB-32`)

**Responsable:** Principal Network Architect · **Relación GDB:** GDB-30, GDB-31, GDB-42, GDB-43 · **Referencias Cruzadas:** TB-08, TB-23, TB-33, TB-34, TB-36

### 32.1 Objetivo
Proveer sincronización autoritativa de servidor para decenas de jugadores concurrentes por instancia en cross-play PC/Tablets/Móviles con consumo mínimo de datos y resiliencia ante redes inestables.

### 32.2 Arquitectura y Responsabilidades
Modelo Cliente-Servidor Autoritativo (Dedicated Linux Headless Server basado en el mismo código Core + Netcode for GameObjects / Transport UDP confiable-no-confiable con fallback), compatible con modo `LOCAL`, `HOST` y `CLIENT` vía `IReplicable`.

```text
[Clientes PC/Tablet/Móvil] --(Inputs Secuenciados + Predicción Local)--> [Servidor Autoritativo Estrecho]
[Clientes PC/Tablet/Móvil] <--(Snapshots Delta Comprimidos + AOI 250m)--- [Servidor Autoritativo Estrecho]
```

**Responsabilidades clave:**
- Simular autoritativamente movimiento validado, combate, daño, botín, IA, vehículos, clima y economía.
- Aplicar Area of Interest (AOI) / Spatial Relevancy: cada cliente solo recibe deltas de jugadores, vehículos e IA dentro de su radio relevante (~250–350 m) más estado global compacto (hora, clima, evento mundial).
- Ejecutar reconciliación de predicción cliente para movimiento propio e interpolación de buffer (100 ms) para jugadores y vehículos remotos.

### 32.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-04 · TB-08 · TB-25 · TB-34 · TB-35
- **Flujo de Datos:** Tick Cliente (envía comandos de input con número de secuencia) -> Tick Servidor (20–30 Hz valida física/combate y aplica estado) -> Delta Snapshot cuantizado por AOI -> Cliente reconcilia/interpola.

### 32.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** El cliente jamás decide si un disparo hizo daño, cuánto botín contiene una caja ni cuál es su nuevo saldo de CR/FL.
- **[OBLIGATORIO]** Reconexión automática transparente ante cambios de red móvil (Wi-Fi <-> 4G/5G) mediante token de sesión de corta duración.
- **[ESTÁNDAR]** Cuantización de posiciones y rotaciones (`half-float` / enteros escalados) y compresión de bits en snapshots.
- **[ESTÁNDAR]** Canales separados: UDP no confiable secuenciado para posiciones; confiable ordenado para inventario, comercio, misiones y chat.

### 32.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Simular en desarrollo pérdida de paquetes del 5%, jitter de 40 ms y latencia de 180 ms antes de dar por cerrada cualquier mecánica vehicular o balística.
- **[EVITAR]** Replicar todos los enemigos e ítems de todo el mapa 3200×3200m a todos los jugadores saturando conexiones móviles.

### 32.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Inmunidad estructural frente a trampas de cliente, cross-play real y escalabilidad a futuros shards regionales.
- **Limitaciones:** Exige compensación de lag acotada (<= 150 ms) en disparos para evitar sensaciones injustas de "me mataron tras cubrirme".
- **Impacto en otras áreas:** Combate, Vehículos, Embarcaciones, IA, Seguridad y Costes de servidores cloud.
- **Criterios de mantenimiento:** Tope de ancho de banda medio <= 35 KB/s descarga y <= 12 KB/s subida por cliente en tiroteo activo.

### 32.7 Ejemplo Práctico
Cuando `DayNightManager` y `WeatherManager` implementan `IReplicable`, en modo `CLIENT` dejan de avanzar relojes propios arbitrariamente y aplican los snapshots autoritativos emitidos por el `HOST`/Servidor.

### 32.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desincronización de vehículos o saturación de servidor durante Eventos Mundiales con alta concentración de jugadores en un único puerto.
- **Estrategias de mitigación:** Instanciación dinámica por capacidad (soft cap ~32–48 jugadores por instancia de Estrecho) con prioridad de escuadrón y amigos para entrar juntos.

---

## 33. Chat de proximidad (`TB-33`)

**Responsable:** Online & Audio Systems Engineer · **Relación GDB:** GDB-32, GDB-35 · **Referencias Cruzadas:** TB-31, TB-32, TB-35

### 33.1 Objetivo
Proveer comunicación por voz espacial 3D en tiempo real, separada del canal de radio de escuadrón, con bajo consumo de ancho de banda, control parental/privacidad y herramientas inmediatas contra abuso.

### 33.2 Arquitectura y Responsabilidades
Servicio de Voz dedicado (Vivox / WebRTC SFU o Relay Opus dedicado) integrado con posiciones espaciales autoritativas y filtros de oclusión de `AudioManager`.

**Responsabilidades clave:**
- Enrutar paquetes de voz Opus (16–24 kbps) únicamente entre clientes dentro del radio audible máximo (35 m) para proximidad o entre miembros del escuadrón para radio privada.
- Aplicar curva de caída de volumen espacial y filtro de oclusión detrás de obstáculos.
- Proveer mute instantáneo por jugador, modo Push-to-Talk, modo "Solo Escuadrón" y reporte con ventana de buffer auditivo efímero para moderación.

### 33.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-31 · TB-32 · TB-35
- **Flujo de Datos:** Captura Micrófono -> VAD (Detección de Actividad Vocal) + Codificación Opus -> Servidor Relay (filtra por distancia espacial/lista bloqueados) -> Receptores -> AudioSource 3D.

### 33.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Respeto estricto de permisos de micrófono en iOS/Android/Windows: jamás activar captura sin consentimiento explícito ni indicador visual claro en pantalla.
- **[OBLIGATORIO]** Los jugadores bloqueados se filtran en el servidor/relay para que ni siquiera reciban metadatos de presencia de voz.
- **[ESTÁNDAR]** Cancelación de eco acústico hardware (AEC) obligatoria en móviles y tablets usando altavoces.

### 33.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Acompañar la voz con rueda de frases rápidas localizadas para usuarios sin micrófono o en lugares públicos.
- **[EVITAR]** Enviar audio sin comprimir o reenviar voz de jugadores a 500 metros desperdiciando datos móviles.

### 33.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Inmersión social única en encuentros casuales manteniendo control total de seguridad.
- **Limitaciones:** Algunas redes corporativas o móviles restringidas bloquean UDP directo; requiere fallback TURN/TCP transparente.
- **Impacto en otras áreas:** Accesibilidad, Moderación (`Studio Manual`), Audio y Consumo de batería móvil.
- **Criterios de mantenimiento:** Latencia boca-a-oído <= 140 ms en condiciones normales y 0 fugas de IP entre pares (todo tráfico pasa por relay, nunca P2P directo que exponga IPs).

### 33.7 Ejemplo Práctico
Al acercarse dos desconocidos en las Ruinas del Centro, el relay empieza a mezclar su audio suavemente a 30 m; si un jugador pulsa "Silenciar", la supresión es instantánea.

### 33.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Exposición de direcciones IP de jugadores (DDoS) o acoso verbal sin pruebas.
- **Estrategias de mitigación:** Topología Relay/SFU obligatoria (cero IP directa P2P) + moderación con buffer temporal cifrado únicamente adjuntado si el usuario envía un reporte.

---

## 34. Backend y servicios online (`TB-34`)

**Responsable:** Backend & Cloud Infrastructure Lead · **Relación GDB:** GDB-03, GDB-14, GDB-38, GDB-40 · **Referencias Cruzadas:** TB-14, TB-20, TB-35, TB-38

### 34.1 Objetivo
Diseñar una infraestructura cloud escalable horizontalmente (sin estado en microservicios de juego + persistencia distribuida) para autenticación cross-platform, almacenamiento en nube, Mercado Global, Live Ops y matchmaking.

### 34.2 Arquitectura y Responsabilidades
Microservicios contenerizados (Kubernetes) tras API Gateway: Auth/Identity (Cross-Platform Account Linking), Cloud Save Service, Economy & Global Market Service (ACID SQL/Postgres), LiveOps Config & Catalog CDN, Matchmaker/Fleet Orchestrator (Agones) y Telemetry Collector.

```text
[Clientes / Dedicated Servers] ---> [API Gateway + Rate Limiter + TLS 1.3]
       ├── Auth & Cross-Save (Steam / Apple / Google / Email Linking)
       ├── Economy & Global Market (ACID PostgreSQL + Redis Locks)
       ├── LiveOps Config & Store (Versioned Catalogs + Receipt Verification)
       └── Fleet Orchestrator (Auto-scaling Dedicated Instances por Región)
```

**Responsabilidades clave:**
- Proveer identidad unificada para jugar con la misma cuenta en PC, iPad y Teléfono.
- Verificar recibos oficiales de tiendas (Steam, Apple App Store, Google Play) de forma autoritativa en servidor antes de acreditar `FL` o ediciones.
- Orquestar instancias dedicadas escalando automáticamente ante picos de Eventos Mundiales (Navidad, Operación Gibraltar).

### 34.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-14 · TB-20 · TB-32 · TB-35 · TB-38
- **Flujo de Datos:** Cliente solicita login -> Token JWT corta duración + Refresh rotativo -> Matchmaker asigna servidor regional óptimo -> Servidor lee inventario/reputación desde Backend -> Persistencia asíncrona periódica.

### 34.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero credenciales o claves de API privadas dentro del binario cliente.
- **[OBLIGATORIO]** Todas las compras reales pasan por verificación server-to-server con Store APIs y deduplicación por `receiptId`.
- **[ESTÁNDAR]** Base de datos relacional transaccional para inventario online, créditos, Faros y subastas; caché distribuida para lectura rápida de catálogos Live Ops.

### 34.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Separar completamente servidores de autenticación/economía del plano de tráfico de juego en tiempo real para que un pico de jugadores no tumbe las transacciones.
- **[EVITAR]** Hacer consultas directas a SQL desde cada tick del servidor de juego en lugar de mantener estado en memoria durante la sesión con guardado por intervalos y eventos críticos.

### 34.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Disponibilidad objetivo 99.95%, tolerancia a fallos de nodo y despliegue sin cortes (zero-downtime rolling updates).
- **Limitaciones:** Requiere modos de degradación elegante (ej. si el Mercado Global está en mantenimiento, el resto del mundo abierto sigue plenamente jugable).
- **Impacto en otras áreas:** Seguridad, Economía, Live Ops, Cross-Progression y Costes Operativos.
- **Criterios de mantenimiento:** Pruebas de carga trimestrales simulando 5× el pico concurrente esperado antes de grandes expansiones.

### 34.7 Ejemplo Práctico
Un jugador compra un pack cosmético en iOS mientras va en metro; el servidor verifica el recibo con Apple, acredita los `FL` en la cuenta unificada y, al abrir el juego en PC por la noche, ya dispone del saldo y cosméticos.

### 34.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Caída regional de base de datos o saturación durante estreno de Temporada.
- **Estrategias de mitigación:** Réplicas de lectura multi-zona, colas de mensajería para telemetría/subastas no críticas y circuit breakers en API Gateway.

---

# Parte VIII: Seguridad, Antitrampas, Telemetría y Live Ops

## 35. Seguridad (`TB-35`)

**Responsable:** Security Architect · **Relación GDB:** GDB-14, GDB-31, GDB-42 · **Referencias Cruzadas:** TB-20, TB-32, TB-34, TB-36

### 35.1 Objetivo
Proteger cuentas de jugadores, comunicaciones, economía, privacidad de menores/usuarios y secretos del estudio mediante seguridad por diseño en todas las capas.

### 35.2 Arquitectura y Responsabilidades
Defensa en profundidad: Cifrado en tránsito (TLS 1.3 / DTLS en UDP) + Validación estricta de entradas en backend + Principio de mínimo privilegio (IAM) + Protección contra replay y manipulación de memoria.

**Responsabilidades clave:**
- Proteger sesiones y tokens de autenticación contra secuestro o suplantación.
- Garantizar que ningún endpoint acepte precios, cantidades de ítems ni recompensas calculadas por el cliente.
- Cumplir GDPR/CCPA y requisitos de privacidad de Apple/Google (borrado de cuenta y exportación de datos bajo petición).

### 35.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-20 · TB-32 · TB-34 · TB-36
- **Flujo de Datos:** Petición Cliente -> TLS + Firma/Token Sesión -> Rate Limiter & Schema Validator -> Lógica Autoritativa -> Auditoría Inmutable.

### 35.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido almacenar secretos, claves privadas o endpoints administrativos internos en código fuente cliente.
- **[OBLIGATORIO]** Toda entrada de texto libre (nombres de partida, chat, reportes) pasa sanitización y límites de longitud estrictos.
- **[ESTÁNDAR]** Rotación automática de claves de firma JWT cada 30 días; almacenamiento de contraseñas/tokens con algoritmos estándar modernos (Argon2id / KMS).

### 35.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Ejecutar análisis SAST/DAST y escaneo de dependencias (`Dependabot` / `Trivy`) en cada build del backend y cliente.
- **[EVITAR]** Confiar en que "ofuscar el binario IL2CPP" hace seguro mandar la recompensa desde el cliente.

### 35.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Confianza de usuarios y cumplimiento total de certificaciones de plataformas PC/iOS/Android.
- **Limitaciones:** Las capas adicionales de verificación añaden latencia marginal (< 15 ms) en llamadas económicas.
- **Impacto en otras áreas:** Backend, Comercio, Chat de Proximidad, CI/CD y Legal/Studio Manual.
- **Criterios de mantenimiento:** Auditoría externa anual (pentesting) sobre APIs públicas y servidores de juego.

### 35.7 Ejemplo Práctico
Cuando un cliente pulsa "Comprar en Tienda Oficial", envía únicamente `{ itemId, currency: "FL" }`; el servidor consulta el precio real en `DataManager` y descuenta o rechaza atómicamente.

### 35.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Ataques DDoS contra nodos de juego o robo de credenciales mediante phishing.
- **Estrategias de mitigación:** Anycast DDoS mitigation delante de flotas UDP/API + soporte nativo de autenticación federada (Steam/Apple/Google) y 2FA opcional.

---

## 36. Antitrampas (`TB-36`)

**Responsable:** Anti-Cheat & Online Security Lead · **Relación GDB:** GDB-31, GDB-42 · **Referencias Cruzadas:** TB-32, TB-34, TB-35, TB-37

### 36.1 Objetivo
Preservar la integridad competitiva y cooperativa mediante detección silenciosa, validación física en servidor y contramedidas proporcionales compatibles con Linux/Steam Deck, Windows y Móviles.

### 36.2 Arquitectura y Responsabilidades
Híbrido Multicapa: 1) Prevención por arquitectura autoritativa (imposibilidad de speed-hack, god-mode o spawn de ítems), 2) Heurística estadística en servidor (puntería anómala, visibilidad tras niebla/muros, cadencia imposible) y 3) Protección ligera de integridad de cliente compatible multiplataforma.

**Responsabilidades clave:**
- Detectar en servidor discrepancias de movimiento, teleportación, velocidad vehicular superior al techo físico, cadencia de tiro imposible y atravesar paredes.
- Registrar infracciones confirmadas con evidencia reproducible antes de aplicar sanciones escalonadas (shadow-flagging / revisión / suspensión).
- Evitar bloqueos injustos en Steam Deck/Linux o por picos legítimos de latencia móvil.

### 36.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-25 · TB-32 · TB-35 · TB-37
- **Flujo de Datos:** Inputs/Eventos del Servidor -> Validador Físico en Tiempo Real + Analizador Heurístico Asíncrono -> Puntuación de Riesgo -> Revisión / Acción Automática sobre pruebas deterministas.

### 36.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero falsos positivos por lag: las anomalías aisladas de red corrigen posición sin banear; solo patrones repetidos o acciones físicamente imposibles escalan sanción.
- **[OBLIGATORIO]** El servidor oculta entidades fuera de línea de visión lejana o detrás de niebla densa extrema cuando proceda (anti-wallhack de red).
- **[ESTÁNDAR]** Compilación IL2CPP + strip de símbolos y ofuscación básica de metadatos sensibles sin usar rootkits kernel intrusivos incompatibles con móviles o Linux.

### 36.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Aplicar olas de sanción diferidas contra cheats complejos para no revelar inmediatamente qué vector heurístico los detectó.
- **[EVITAR]** Confiar exclusivamente en soluciones anti-cheat locales del cliente mientras el servidor acepta posiciones sin validar.

### 36.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Compatible nativamente con Windows, Linux/Steam Deck, iPadOS y móviles sin fricción de drivers invasivos.
- **Limitaciones:** Los aimbots puramente visuales por captura externa de pantalla requieren análisis estadístico a lo largo de múltiples sesiones para confirmarse sin falsos positivos.
- **Impacto en otras áreas:** PvP, Economía (anti-bot), Telemetría y Atención al Jugador.
- **Criterios de mantenimiento:** Actualización continua de reglas heurísticas ante nuevas versiones y canal oficial de apelación revisable.

### 36.7 Ejemplo Práctico
Si un cliente alterado intenta disparar el fusil a 50 ms entre balas en lugar de los 130 ms definidos en `DataManager`, el servidor descarta los disparos excedentes al instante y marca la sesión para auditoría.

### 36.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Falsos positivos en móviles modificados por usuarios o pérdida súbita de paquetes en trenes.
- **Estrategias de mitigación:** Distinción clara entre anomalía de transporte (reconciliación suave) y violación determinista de reglas de simulación.

---

## 37. Telemetría (`TB-37`)

**Responsable:** Data Engineering & Analytics Lead · **Relación GDB:** GDB-41, GDB-43 · **Referencias Cruzadas:** TB-10, TB-34, TB-43, TB-45

### 37.1 Objetivo
Proveer observabilidad completa sobre rendimiento técnico (FPS, crashes, latencia) y KPIs reales de experiencia de diseño (GDB-43) sin penalizar el rendimiento ni invadir la interfaz del jugador.

### 37.2 Arquitectura y Responsabilidades
Pipeline asíncrono por lotes: Hooks pasivos sobre `EventBus` -> Buffer circular en memoria comprimido -> Envío periódico en segundo plano (cada 60s o fin de sesión) -> Ingesta Kafka/Queue -> Data Warehouse y Alertas.

**Responsabilidades clave:**
- Capturar métricas técnicas: frametime percentiles (P50, P95, P99), uso de RAM pico, tasa de crashes, latencia media y errores de red.
- Capturar métricas de diseño GDB-43: tasa de finalización FTUE, causas de muerte, distribución de armas, flujos CR/FL y participación en Eventos Mundiales.
- Permitir muestreo dinámico (sampling) configurable remotamente para controlar costes de ingesta.

### 37.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-10 · TB-34 · TB-35 · TB-45
- **Flujo de Datos:** Evento en Bus -> Agregador Local Anonimizado -> Lote JSON/Protobuf comprimido -> Endpoint Ingesta -> Dashboards de Ingeniería y Diseño.

### 37.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero envío de telemetría síncrono que bloquee el hilo principal o pantallas de cierre.
- **[OBLIGATORIO]** Anonimización por `playerTelemetryId` rotativo separado de datos personales PII (email, IP real).
- **[OBLIGATORIO]** Prohibido mostrar contadores internos de telemetría artificiales en el HUD comercial del jugador.
- **[ESTÁNDAR]** Esquemas de eventos de telemetría versionados (`telemetry_v1`) con validación automática en ingesta.

### 37.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Incluir correlación por `buildVersion`, `platformTier` y `activeWorldEventId` en cada métrica agregada.
- **[EVITAR]** Mandar un evento HTTP por cada bala disparada saturando la batería del móvil y el servidor de analítica.

### 37.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Decisiones de balance y optimización basadas en datos reales de miles de sesiones multiplataforma.
- **Limitaciones:** Sesiones offline no envían eventos hasta recuperar conectividad (cola local acotada a 2 MB máximo).
- **Impacto en otras áreas:** Equilibrio (`GDB-41`), KPIs (`GDB-43`), QA Técnico y Live Operations.
- **Criterios de mantenimiento:** Política de retención y limpieza de métricas crudas tras 90 días conservando agregados históricos.

### 37.7 Ejemplo Práctico
La telemetría revela un P95 de 190 ms de pico al entrar al Desguace Este en Android gama media; Ingeniería localiza un collider no combinado y corrige el frame spike en el parche siguiente.

### 37.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Consumo excesivo de datos celulares del jugador en móviles.
- **Estrategias de mitigación:** Lotes comprimidos < 15 KB cada 2 minutos y envío de volcados pesados de diagnóstico únicamente bajo Wi-Fi con consentimiento.

---

## 38. Live Operations (`TB-38`)

**Responsable:** Live Operations Tech Lead · **Relación GDB:** GDB-29, GDB-38, GDB-39, GDB-41 · **Referencias Cruzadas:** TB-14, TB-15, TB-20, TB-34, TB-46

### 38.1 Objetivo
Soportar la operación continua del Plan Maestro v1.2.5 (12 meses de eventos, 8 eventos mundiales, tienda en 10 categorías, Pase del Estrecho de 100 niveles y Fidelización) mediante configuración remota desacoplada sin exigir actualizaciones de binario constantes.

### 38.2 Arquitectura y Responsabilidades
`LiveOpsManager : ISystem, ISaveable` en cliente/servidor + Servicio remoto de Configuración Estacional + Addressables dinámicos para contenido cosmético/eventos + Validación Anti-P2W automática.

**Responsabilidades clave:**
- Activar/desactivar Eventos Mundiales programados en el calendario de 12 meses aplicando overrides en `WeatherManager` e indicadores en mundo/HUD.
- Gestionar progreso del Pase del Estrecho (100 niveles, doble rama gratuita/premium, XP por juego normal y misiones semanales).
- Ejecutar adquisiciones de Tienda Oficial (10 categorías) y Packs Justos garantizando paridad estadística absoluta.

### 38.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-14 · TB-15 · TB-19 · TB-20 · TB-34
- **Flujo de Datos:** Calendario / Config Remota CDN -> `LiveOpsManager` valida firma & paridad -> Activa evento mundial / sincroniza Pase -> Emite `liveops:world_event_changed` y `liveops:state_updated`.

### 38.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Toda rotación estacional debe poder activarse, pausarse o revertirse mediante feature flag remoto (Kill Switch) en < 5 minutos sin recompilar.
- **[OBLIGATORIO]** Aserción en build y runtime: ningún ítem entregado por `LiveOpsManager` altera daño de armas, salud o velocidad vehicular.
- **[ESTÁNDAR]** Tablas inmutables `editions`, `store_categories`, `store_items`, `season_pass_tiers`, `world_events`, `premium_packs`, `annual_calendar`, `monetization_rules` registradas en `DataManager`.

### 38.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Probar cada evento estacional en servidor Staging/PTR adelantando el reloj del sistema semanas antes de su activación pública.
- **[EVITAR]** Codificar fechas fijas (`DateTime.Month == 10`) en el código del cliente en lugar de consultar ventanas firmadas por el servidor.

### 38.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** El mundo se mantiene vivo los 12 meses del año sin fricción de aprobaciones constantes en tiendas móviles.
- **Limitaciones:** Las mecánicas radicalmente nuevas de expansiones sí requieren actualización de binario programada junto a los Addressables.
- **Impacto en otras áreas:** Clima, Economía, UI/UX, Marketing, QA y Backend.
- **Criterios de mantenimiento:** Simulación previa mensual del siguiente bloque del calendario anual sobre entorno PTR.

### 38.7 Ejemplo Práctico
Al entrar en vigor `Temporal de Levante` desde la configuración Live Ops, `LiveOpsManager` transiciona `WeatherManager` a `STORM` (0.94), habilita la obtención de chatarra costera extra y notifica al jugador sin reiniciar la sesión.

### 38.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desfase de zonas horarias o error de configuración causando recompensas duplicadas.
- **Estrategias de mitigación:** Todos los timestamps Live Ops operan estrictamente en UTC y cada recompensa de nivel/hito utiliza clave única idempotente por temporada y cuenta.

---

# Parte IX: Herramientas, Build, CI/CD, Testing, QA y Logs

## 39. Pipeline de herramientas internas (`TB-39`)

**Responsable:** Tools Engineering Lead · **Relación GDB:** GDB-02, GDB-03, GDB-38 · **Referencias Cruzadas:** TB-05, TB-15, TB-38, TB-41

### 39.1 Objetivo
Empoderar a diseñadores, artistas técnicos y guionistas con herramientas personalizadas dentro del Unity Editor y validadores web que reduzcan errores humanos, aceleren la producción de contenido de mundo abierto y garanticen integridad referencial antes de hacer commit.

### 39.2 Arquitectura y Responsabilidades
Conjunto de paquetes Editor-Only (`Estrecho.Tools.*`) aislados en `.asmdef` exclusivo para Editor: Validadores de ScriptableObjects/JSON, Editor de Sectores/POIs, Visualizador de Grafo de Misiones, Inspector de Bus de Eventos en vivo y Exportador de Catálogos Inmutables.

```text
[Autores: Diseño / Arte / Narrativa]
          |
          v
[Unity Editor Tools (Estrecho.Tools.asmdef)]
   |-- Validador de Esquemas & Anti-P2W
   |-- World Chunk Inspector & NavMesh Baker
   |-- Dialogue & Quest Node Graph
          |
          v
[Assets / JSON Tablas Inmutables] --> [Pre-Commit Hook & CI]
```

**Responsabilidades clave:**
- Proveer editores visuales para tablas de ítems, armas, recetas, misiones, facciones y catálogos Live Ops con validación instantánea en vivo.
- Ejecutar escaneos automáticos de prefabs para detectar colliders faltantes, materiales sin instancing, texturas sin compresión ASTC o referencias rotas.
- Incluir el "Audit Trail Explorer" en tiempo de ejecución para inspeccionar en vivo los eventos del `EventBus` y el estado de `ServiceRegistry`.

### 39.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-05 · TB-06 · TB-15 · TB-41
- **Flujo de Datos:** Autor edita recurso en Editor -> Validador local comprueba reglas en < 200ms -> Exporta JSON/Asset determinista -> Git Hook verifica integridad antes de push.

### 39.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ningún código perteneciente a `Estrecho.Tools` puede incluirse en compilaciones Runtime; todo ensamblado de herramientas debe marcar `includePlatforms: ["Editor"]`.
- **[OBLIGATORIO]** Toda herramienta de creación de contenido debe ser idempotente y producir salidas ordenadas determinísticamente para evitar conflictos absurdos en Git.
- **[ESTÁNDAR]** UI de herramientas construida con UI Toolkit de Unity 6 (UXML/USS) y tablas de diagnóstico ordenables.
- **[ESTÁNDAR]** Validadores registrados mediante atributo `[AssetValidator]` ejecutados tanto manualmente en menú como en batchmode durante CI.

### 39.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Invertir tiempo en UX de herramientas: un mensaje de error debe señalar el objeto exacto (`SelectObject`) y ofrecer botón "Auto-Fix" cuando sea seguro.
- **[BUENA PRÁCTICA]** Compartir las reglas de validación de esquemas entre Editor y servidor backend.
- **[EVITAR]** Dejar que artistas ajusten cientos de valores a mano en el Inspector estándar sin límites ni rangos seguros.
- **[EVITAR]** Usar formatos binarios propietarios imposibles de revisar en diffs de Pull Request para configuraciones de juego.

### 39.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Multiplica la velocidad de iteración del equipo y atrapa el 80% de errores de datos antes de abrir el juego.
- **Limitaciones:** Requiere mantenimiento continuo de las herramientas cuando evolucionan los esquemas en `DataManager`.
- **Impacto en otras áreas:** Diseño, Arte, Narrativa, QA y Producción reducen drásticamente cuellos de botella en integración.
- **Criterios de mantenimiento:** Encuesta interna bimestral al equipo de contenido para detectar fricciones y priorizar mejoras de pipeline.

### 39.7 Ejemplo Práctico
Un diseñador añade un cosmético nuevo a la Tienda Oficial y por error asigna `+5% velocidad`; el validador de `Estrecho.Tools` bloquea el guardado inmediatamente mostrando la infracción Anti-P2W del Plan Maestro v1.2.5.

### 39.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Herramientas lentas que congelan el Editor de Unity al abrir escenas del mundo abierto.
- **Estrategias de mitigación:** Ejecutar escaneos pesados en hilos en segundo plano (`Progress.Start`) o por chunk seleccionado bajo demanda.

---

## 40. Sistema de compilación y Build Pipeline (`TB-40`)

**Responsable:** Build & Release Engineer · **Relación GDB:** GDB-03, GDB-07, GDB-38 · **Referencias Cruzadas:** TB-05, TB-12, TB-28, TB-30, TB-41

### 40.1 Objetivo
Automatizar la generación reproducible, firmada y optimizada de binarios y bundles Addressables para PC (Windows/Linux), Tablets y Teléfonos Móviles (iOS/iPadOS/Android) sin intervención manual en máquinas locales.

### 40.2 Arquitectura y Responsabilidades
Orquestación declarativa `BuildPipelineController` ejecutada por runners dedicados en Unity 6 Batchmode (`-quit -batchmode -executeMethod`) + Separación de compilación de Player (binario) vs compilación incremental de Addressables (CDN).

```text
[Tag / Commit Merge] --> [Clean Workspace + Library Cache]
      |
      +--> [Pre-Build Asset & Anti-P2W Audit]
      +--> [Compile Player IL2CPP (Win64 | Android AAB | iOS Xcode)]
      +--> [Build Addressables Content + Hash Diffing]
      +--> [Code Sign + Symbols Upload + CDN Push]
```

**Responsabilidades clave:**
- Mantener perfiles de build diferenciados: `Debug_Local`, `QA_Profiled` (con Profiler y consola oculta), `PTR_Public` y `Release_Production` (stripping máximo, IL2CPP Master).
- Generar automáticamente archivos de símbolos (`dSYM`, `PDB`, `symbols.zip`) archivados por versión para simbolizar crash dumps de jugadores.
- Aplicar `Managed Stripping Level: High` con `link.xml` curado para reducir tamaño de descarga inicial móvil.

### 40.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-05 · TB-12 · TB-28 · TB-29 · TB-30 · TB-41
- **Flujo de Datos:** Código + Assets verificados -> Inyección de metadata (`BuildNumber`, `GitSHA`, `TargetEnv`) -> Compilación IL2CPP + Shader Variant Collection -> Empaquetado firmado -> Repositorio de Artefactos.

### 40.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido publicar builds generados desde el portátil de un desarrollador; solo artefactos firmados por el servidor de compilación son válidos para QA y tiendas.
- **[OBLIGATORIO]** El binario base móvil (`APK/AAB` o `IPA`) debe mantenerse bajo límites de tienda sin descarga adicional obligatoria fuera del sistema Addressables inicial.
- **[ESTÁNDAR]** IL2CPP obligatorio en todas las plataformas de distribución; Mono permitido únicamente en iteración rápida local de PC.
- **[ESTÁNDAR]** Shader Variant Stripping programático (`IPreprocessShaders`) descartando variantes de pipelines no usados en URP.

### 40.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Usar Unity Accelerator / Cache Server en red local de alta velocidad para compartir importación de assets y compilación de shaders entre runners y desarrolladores.
- **[BUENA PRÁCTICA]** Verificar tamaño de APK/IPA y tiempo de build como métricas monitorizadas con alertas de regresión.
- **[EVITAR]** Incluir escenas de prueba o prefabs de desarrollo dentro de `Build Settings` o carpetas `Resources/` inflando el binario final.
- **[EVITAR]** Perder los símbolos de depuración de una versión publicada imposibilitando leer stack traces de crashes en producción.

### 40.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Builds deterministas, trazables hasta el commit exacto y listos para distribución en minutos.
- **Limitaciones:** La compilación completa de IL2CPP + XCode/NDK + horneado de shaders multiplataforma requiere granjas de build con hardware potente (Mac Studio M-series para iOS/iPadOS).
- **Impacto en otras áreas:** QA recibe compilaciones nocturnas fiables cada mañana; Live Ops puede publicar parches de contenido Addressables de forma ágil.
- **Criterios de mantenimiento:** Revisión mensual de tiempos de build (> 25 min dispara optimización) y limpieza de variantes de shader obsoletas.

### 40.7 Ejemplo Práctico
Al fusionarse una PR de evento estacional, el pipeline genera automáticamente los bundles delta para PC (`DX11`), Android (`ASTC`) e iOS (`ASTC`), calcula los hashes SHA-256 y los publica en el entorno Staging.

### 40.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Rotura silenciosa por stripping agresivo de código IL2CPP en tipos serializados dinámicamente.
- **Estrategias de mitigación:** Tests de humo ejecutados directamente sobre el binario compilado con IL2CPP antes de liberar a QA.

---

## 41. Integración continua y despliegue continuo (CI/CD) (`TB-41`)

**Responsable:** DevOps & Infrastructure Lead · **Relación GDB:** GDB-03, GDB-38, GDB-42 · **Referencias Cruzadas:** TB-08, TB-34, TB-38, TB-40, TB-42

### 41.1 Objetivo
Garantizar que la rama principal (`main`) sea siempre compilable, segura y desplegable mediante puertas automáticas de calidad en cada Pull Request y despliegues progresivos sin tiempo de inactividad.

### 41.2 Arquitectura y Responsabilidades
Estrategia Trunk-Based Development con ramas de vida corta -> Gates de PR (< 10 min) -> Pipeline Nocturno Completo (todas las plataformas + tests de estrés) -> Despliegue Canary en Backend/CDN con rollback automático.

**Responsabilidades clave:**
- Ejecutar en cada PR: Linter, análisis estático de `.asmdef` (cero ciclos), tests unitarios headless de los 20 sistemas, validación de esquemas `DataManager` y auditoría Anti-P2W.
- Gestionar infraestructura como código (Terraform/Helm) para servidores dedicados de mundo, API gateway y base de datos.
- Orquestar despliegues Blue/Green o Canary (5% -> 25% -> 100%) en servicios online y migraciones de esquema sin caída.

### 41.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-34 · TB-39 · TB-40 · TB-42
- **Flujo de Datos:** Push a rama -> Webhook CI -> Jobs paralelos (Lint + Unit Tests + Schema Check) -> Merge -> Nightly Build -> Deploy Staging/PTR -> Promoción a Producción.

### 41.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ninguna PR puede fusionarse si falla cualquier test automatizado, si introduce warnings nuevos o si rompe compatibilidad hacia atrás con guardados recientes.
- **[OBLIGATORIO]** Toda migración de base de datos en producción debe ser compatible con la versión N-1 de los servidores durante la ventana de despliegue progresivo.
- **[ESTÁNDAR]** Versionado de contenedores inmutables por SHA; prohibido parchear servidores en producción por SSH manual.
- **[ESTÁNDAR]** Secretos gestionados vía KMS / Secret Manager con rotación automática; cero credenciales en el repositorio.

### 41.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mantener el feedback de PR por debajo de 10 minutos paralelizando suites de pruebas y cacheando dependencias.
- **[BUENA PRÁCTICA]** Automatizar notas de parche y etiquetado semántico al promocionar a PTR o Producción.
- **[EVITAR]** Acumular ramas de características gigantes durante semanas generando conflictos masivos de escenas y código al integrar.
- **[EVITAR]** Saltarse el entorno PTR para cambios rápidos de economía o eventos.

### 41.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Cadencia de entregas predecible, detección temprana de regresiones y despliegues seguros durante los 5 años de Live Ops.
- **Limitaciones:** Requiere disciplina con Feature Flags cuando una mecánica grande tarda varios sprints en completarse sobre `main`.
- **Impacto en otras áreas:** Todo el equipo de Ingeniería, Live Ops, Backend y Producción depende de la salud del CI.
- **Criterios de mantenimiento:** Monitorizar tasa de éxito de `main` (> 98% verde) y tiempo medio de restauración de pipeline (< 30 min).

### 41.7 Ejemplo Práctico
Al intentar subir una modificación donde `FactionEconomyManager` importa directamente a `UIManager`, el gate de arquitectura del CI rechaza la PR en 90 segundos citando violación de `TB-08`.

### 41.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Tests inestables ("flaky tests") que provocan que el equipo ignore alertas reales del CI.
- **Estrategias de mitigación:** Cuarentena inmediata y prioridad P0 para reparar o eliminar cualquier test no determinista en < 24 horas.

---

## 42. Testing automatizado (`TB-42`)

**Responsable:** Principal Software Engineer & QA Automation Lead · **Relación GDB:** GDB-03, GDB-41, GDB-42 · **Referencias Cruzadas:** TB-08, TB-14, TB-41, TB-43

### 42.1 Objetivo
Validar de forma continua y determinista la lógica del juego, la estabilidad de memoria, el equilibrio de economía, los contratos de guardado y la replicación multijugador mediante una pirámide de pruebas automatizadas.

### 42.2 Arquitectura y Responsabilidades
Pirámide en 4 niveles: 1) Unit Tests puros (sin motor, < 5s) -> 2) Integration Tests de `ServiceRegistry` + `EventBus` -> 3) PlayMode & Soak Tests automatizados con bots -> 4) Tests de contrato Red/Backend.

**Responsabilidades clave:**
- Cubrir al >= 85% los módulos críticos: `SaveManager` (migración y round-trip), `InventoryManager`, `FactionEconomyManager`, `CombatManager`, `QuestManager` y `LiveOpsManager`.
- Ejecutar pruebas Soak nocturnas de 4 horas simulando bots recorriendo el Estrecho en vehículo y barco para detectar memory leaks y fugas de pools.
- Validar invariantes de datos (ningún ítem de tienda viola Anti-P2W, todas las recetas tienen ingredientes válidos, todas las referencias de capítulos/misiones existen).

### 42.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-08 · TB-10 · TB-14 · TB-15 · TB-41
- **Flujo de Datos:** Runner CI -> Instancia núcleo desacoplado con reloj simulado (`dt` determinista) -> Ejecuta escenarios -> Verifica aserciones + memoria final -> Reporte JUnit/Allure.

### 42.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cada bug crítico resuelto en producción o QA debe ir acompañado de un test de regresión automatizado que reproduzca el fallo original.
- **[OBLIGATORIO]** Los tests unitarios deben ser 100% deterministas (semillas RNG fijas, reloj inyectado, cero dependencia de red externa real).
- **[ESTÁNDAR]** Unity Test Framework (EditMode & PlayMode) + NUnit para C#; Vitest/TSX para el entorno de validación arquitectónica web.
- **[ESTÁNDAR]** Fuzzing periódico sobre deserialización de partidas guardadas y paquetes de red malformados.

### 42.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Usar reloj simulado que avanza minutos de juego en milisegundos reales para probar ciclos completos de día/noche y eventos en < 1 segundo.
- **[EVITAR]** Escribir pruebas frágiles acopladas a posiciones exactas de píxeles en UI en lugar de probar contratos de estado y eventos.

### 42.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Permite refactorizar sistemas internos con confianza absoluta sin romper la economía ni los guardados de millones de jugadores.
- **Limitaciones:** No sustituye el playtesting humano para sensaciones subjetivas de game feel, cámara o legibilidad artística.
- **Impacto en otras áreas:** QA humano deja de perder tiempo en regresiones repetitivas y se enfoca en casos límite complejos y diversión.
- **Criterios de mantenimiento:** Revisión semanal de cobertura y tiempo de ejecución total de la suite EditMode (< 3 minutos).

### 42.7 Ejemplo Práctico
Un test automatizado de `SaveManager` carga un payload corrupto con valores `NaN` en coordenadas y salud, verificando que la sanitización de carga recupera al jugador en el punto seguro más cercano sin lanzar excepciones React/Unity.

### 42.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Aumento de deuda en mantenimiento de tests si se diseñan con exceso de mocks artificiales.
- **Estrategias de mitigación:** Probar contra implementaciones reales en memoria de `EventBus` y `DataManager` evitando mocks salvo en frontera de red/disco.

---

## 43. QA técnico (`TB-43`)

**Responsable:** Technical QA Lead · **Relación GDB:** GDB-07, GDB-33, GDB-42 · **Referencias Cruzadas:** TB-28, TB-29, TB-30, TB-37, TB-42

### 43.1 Objetivo
Auditar sistemáticamente rendimiento, estabilidad térmica, uso de memoria, compatibilidad multiplataforma, latencia de red y cumplimiento de certificaciones de tiendas (Apple App Store, Google Play, Steam) antes de cada hito.

### 43.2 Arquitectura y Responsabilidades
Laboratorio de Dispositivos Reales (PC Min/Rec/Ultra, iPad Air/Pro, Tablets Android, iPhone SE/15, Android Snapdragon 6xx/8xx) + Telemetría de Profiling Automático + Entorno PTR Comunitario.

**Responsabilidades clave:**
- Ejecutar recorridos automatizados por los 6 POIs + costa en cada dispositivo objetivo midiendo P95 frametime, temperatura tras 30 minutos de sesión y picos de memoria nativa.
- Verificar matriz completa de compatibilidad de controles: Ratón+Teclado, Mando Xbox/DualSense y Táctil con transición en caliente.
- Validar checklists de cumplimiento (TCR/TRC/App Review): suspensión de app móvil, pérdida de foco, reconexión tras cambio Wi-Fi <-> 5G y compras interrumpidas.

### 43.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-28 · TB-29 · TB-30 · TB-37 · TB-40
- **Flujo de Datos:** Build Nightly -> Despliegue a Granja de Dispositivos -> Autotest de Estrés 30 min -> Captura de Frame Times / Thermal / Memory Snapshots -> Triage automático con tickets Jira/Linear.

### 43.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ninguna build candidata a lanzamiento (`RC`) se aprueba si supera el presupuesto de memoria del dispositivo mínimo objetivo o presenta 1+ crash conocido en flujo principal/tienda.
- **[OBLIGATORIO]** Todo test de red debe incluir simulación de condiciones hostiles: 180ms RTT, 4% packet loss y micro-cortes de 3 segundos.
- **[ESTÁNDAR]** Unity Memory Profiler Snapshots comparados automáticamente entre versión base y candidata (`Diff Threshold <= +3%`).
- **[ESTÁNDAR]** Registro reproducible obligatorio en cada bug técnico: Build SHA, dispositivo, semilla mundo, coordenadas XYZ y últimos 20 eventos de `EventBus`.

### 43.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Incluir el "Modo Test de Estrés en Caliente" en PTR invitando a jugadores de fidelización (`TB-38`) a saturar servidores de puerto y mercado.
- **[EVITAR]** Probar únicamente en PCs de desarrollo de 64 GB RAM con fibra óptica simétrica, ocultando stutters severos en tablets o redes 4G.

### 43.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Lanzamientos y parches limpios con tasa de crashes < 0.2% por sesión y altas valoraciones técnicas en tiendas.
- **Limitaciones:** La fragmentación extrema de drivers GPU Android exige actualizar periódicamente el catálogo de dispositivos físicos del laboratorio.
- **Impacto en otras áreas:** Optimización de plataformas, Networking, Live Ops y Satisfacción del jugador.
- **Criterios de mantenimiento:** Actualización anual del parque de dispositivos mínimo/recomendado acorde a métricas de telemetría real.

### 43.7 Ejemplo Práctico
QA Técnico detecta mediante Memory Profiler que entrar y salir 20 veces de embarcaciones deja retenidos `RenderTexture` de reflejos en iPad; se añade liberación explícita en `VehicleManager.shutdown/unmount` antes del RC.

### 43.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Rechazo en certificación de Apple/Google por fallos en flujo de compra restaurada o gestión de permisos de micrófono para chat espacial.
- **Estrategias de mitigación:** Suite dedicada de verificación de permisos OS y sandbox IAP ejecutada obligatoriamente en cada candidata a tienda.

---

## 44. Gestión de errores y recuperación (`TB-44`)

**Responsable:** Principal Reliability Engineer · **Relación GDB:** GDB-03, GDB-42 · **Referencias Cruzadas:** TB-10, TB-14, TB-34, TB-45

### 44.1 Objetivo
Asegurar que ante fallos inevitables de hardware, red, disco o datos corruptos, PROJECT ESTRECHO nunca pierda progreso del jugador ni colapse en cadena, degradándose con elegancia y recuperándose automáticamente.

### 44.2 Arquitectura y Responsabilidades
Aislamiento por fronteras de fallo (Fault Isolation Boundaries): Error Boundary en UI + Watchdog de Tick en Simulación + Transacciones Atómicas en Guardado/Economía + Circuit Breakers en Red.

**Responsabilidades clave:**
- Prevenir propagación de valores no numéricos (`NaN`, `Infinity`) en coordenadas, física, atributos vitales o UI SVG/Canvas mediante validadores `MathUtils.sanitizeFinite`.
- Implementar Circuit Breakers y reintentos con Exponential Backoff + Jitter frente a caídas temporales de servicios online.
- Mantener copias de respaldo automáticas (`slot_bak`) ante corrupción parcial de disco en `SaveManager`.

### 44.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-09 · TB-10 · TB-14 · TB-34 · TB-45
- **Flujo de Datos:** Excepción o anomalía detectada -> Captura en frontera de sistema -> Log estructurado + Degradación segura / Fallback -> Recuperación automática o diálogo claro de reconexión.

### 44.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Prohibido silenciar excepciones con `catch {}` vacíos; toda captura debe registrar contexto, degradar a estado seguro y notificar al gestor de recuperación.
- **[OBLIGATORIO]** Ningún componente de presentación (HUD/React/UI Toolkit) debe recibir `NaN` sin sanitización previa en geometría, barras o indicadores SVG.
- **[OBLIGATORIO]** Si falla un sistema no esencial durante un evento (ej. telemetría o chat de voz), el núcleo de gameplay y guardado debe continuar intacto.
- **[ESTÁNDAR]** Guardias numéricas obligatorias (`Number.isFinite` / `float.IsFinite`) en entradas de física, cámara y serialización.
- **[ESTÁNDAR]** Idempotencia obligatoria en toda transacción de inventario, comercio y tienda mediante `transactionId` único.

### 44.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Practicar "Chaos Engineering" en staging matando pods de chat o mercado a mitad de partida para verificar la reconexión limpia.
- **[EVITAR]** Dejar que una excepción en un suscriptor del `EventBus` aborte la entrega del evento al resto de gestores críticos.

### 44.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Resiliencia AAA frente a micro-cortes móviles, cierres forzados de app y corrupción de datos.
- **Limitaciones:** Requiere disciplina estricta en validación defensiva de fronteras sin ocultar bugs reales durante desarrollo (en dev fallan ruidosamente con asserts).
- **Impacto en otras áreas:** Retención de jugadores, integridad económica, QA y soporte técnico.
- **Criterios de mantenimiento:** Revisión semanal de los Top 10 errores no fatales capturados en producción.

### 44.7 Ejemplo Práctico
Si una entidad entra en colisión extrema produciendo velocidad `NaN` en un vehículo, el watchdog de `VehicleManager` anula el tick físico anómalo, restaura la última posición finita válida y emite aviso en log técnico sin romper el renderizado ni el HUD.

### 44.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Enmascarar errores graves en desarrollo por exceso de recuperación silenciosa.
- **Estrategias de mitigación:** Distinción estricta: en compilaciones `Debug/QA` los invariantes rotos disparan aserciones visibles inmediatas; en `Release` ejecutan recuperación segura + reporte al backend.

---

## 45. Logging y diagnóstico (`TB-45`)

**Responsable:** Observability & Tools Engineer · **Relación GDB:** GDB-03, GDB-42 · **Referencias Cruzadas:** TB-35, TB-37, TB-43, TB-44

### 45.1 Objetivo
Dotar al equipo de ingeniería y soporte de visibilidad completa y estructurada sobre lo ocurrido antes, durante y después de un incidente técnico sin penalizar el rendimiento ni exponer información sensible o ruido visual al jugador.

### 45.2 Arquitectura y Responsabilidades
Sistema `DiagnosticLogger` por canales (`Core`, `World`, `Net`, `Save`, `AI`, `LiveOps`, `Perf`) con niveles dinámicos (`TRACE`..`FATAL`), Ring Buffer en memoria para volcados post-mortem y correlación por `SessionId` + `TraceId`.

**Responsabilidades clave:**
- Registrar logs estructurados JSON en servidor y buffer circular comprimido en cliente (últimos 2.000 eventos en RAM sin tocar disco en cada frame).
- Volcar automáticamente el Ring Buffer + últimos 50 eventos de `EventBus` únicamente cuando ocurre un crash, error crítico o reporte voluntario del jugador.
- Mantener la consola visual y herramientas de diagnóstico estrictamente ocultas del flujo comercial del jugador.

### 45.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-10 · TB-35 · TB-37 · TB-44
- **Flujo de Datos:** Canal de Sistema -> Filtro de nivel compilado/remoto -> Ring Buffer zero-allocation -> (Si Error/Crash) Volcado firmado a almacenamiento local / Upload diagnóstico.

### 45.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Cero llamadas a `Debug.Log` con concatenación de strings en `Update` o bucles calientes en builds de producción (`[Conditional("ENABLE_DIAGNOSTICS")]`).
- **[OBLIGATORIO]** Prohibido registrar tokens OAuth, contraseñas, IPs privadas completas o PII en cualquier archivo de log.
- **[ESTÁNDAR]** Formato estructurado compatible con OpenTelemetry / Grafana Loki en servicios backend.
- **[ESTÁNDAR]** Identificador de correlación distribuido `traceId` propagado desde petición de cliente hasta microservicio de economía/mercado.

### 45.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Activar niveles de log elevados de forma remota únicamente para una cuenta de soporte o servidor específico durante investigación de incidentes.
- **[EVITAR]** Inundar el archivo de log con miles de mensajes repetidos por segundo hasta agotar almacenamiento flash en teléfonos móviles.

### 45.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Diagnóstico preciso en minutos incluso de bugs complejos ocurridos en dispositivos de usuarios remotos.
- **Limitaciones:** Los logs de detalle extremo (`TRACE`) solo se habilitan en sesiones de depuración o bajo flag remoto temporal.
- **Impacto en otras áreas:** Backend, QA Técnico, Soporte al Jugador y Seguridad.
- **Criterios de mantenimiento:** Rotación automática de archivos locales (máx. 3 archivos / 5 MB en cliente) y retención regulada en servidor.

### 45.7 Ejemplo Práctico
Un jugador reporta que no recibió la recompensa de un Contrato en Tarifa; soporte consulta el `traceId` de su sesión y ve en Grafana exactamente en qué milisegundo expiró el timeout de inventario y cómo el sistema idempotente reencoló la entrega.

### 45.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Degradación grave de FPS en móviles por E/S síncrona a disco al escribir logs.
- **Estrategias de mitigación:** Escritura únicamente en memoria mediante Ring Buffer preasignado y volcado asíncrono en hilo auxiliar.

---

# Parte X: Expansiones, Versiones, Riesgos, Evolución y Glosario

## 46. Compatibilidad con futuras expansiones (`TB-46`)

**Responsable:** CTO & Lead Software Architect · **Relación GDB:** GDB-01, GDB-18, GDB-38 · **Referencias Cruzadas:** TB-08, TB-12, TB-14, TB-15, TB-38

### 46.1 Objetivo
Garantizar que las cuatro grandes expansiones planificadas (`Gibraltar`, `Aeropuerto`, `Islas del Estrecho` y `La Sierra`) y nuevas mecánicas futuras (como ecosistemas aéreos, misiones dinámicas o clanes) se conecten mediante extensión pura sin refactorizar el núcleo del juego.

### 46.2 Arquitectura y Responsabilidades
Extensión por composición y registro dinámico (Open-Closed Principle): Tablas registradas en `DataManager` por ID de expansión + Nuevos chunks adjuntos en la rejilla global `WorldManager` + Nuevos `ISystem` enchufables en fase `DOMAIN` + Flags de entitlement independientes.

```text
[Núcleo Inmutable: EventBus + ServiceRegistry + 20 ISystem]
          ^                    ^                    ^
          | (Extensión)        | (Addressables)     | (Migración)
[Exp. 1: Gibraltar]  [Exp. 2: Aeropuerto]  [Exp. 3-4: Islas / Sierra]
```

**Responsabilidades clave:**
- Asegurar que el sistema de coordenadas y streaming (`WorldManager`) permita anexar nuevos cuadrantes o sub-zonas instanciadas (`Peñón subterráneo`, `Islas`) sin recalcular IDs existentes.
- Permitir que las expansiones añadan nuevas tablas o fusionen registros en `DataManager` usando prefijos de namespace (`exp_gibraltar:*`).
- Desacoplar la visibilidad de mapa, misiones y facciones por contenido poseído manteniendo acceso conjunto multijugador donde corresponda según `GDB-38` y `Live Ops v1.2.5`.

### 46.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-08 · TB-12 · TB-14 · TB-15 · TB-38
- **Flujo de Datos:** DLC / Expansión instalada -> Addressables monta catálogo adicional -> `DataManager` fusiona tablas validadas -> `WorldManager` registra nuevos chunks y POIs -> `QuestManager` activa arcos narrativos.

### 46.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ningún código del juego base (`Core`) puede contener condicionales tipo `if (expansion == Gibraltar)` quemados; debe consultar capacidades registradas por datos.
- **[OBLIGATORIO]** La ausencia de una expansión en un jugador cooperativo nunca debe impedirle jugar en el mapa base junto a amigos que sí tengan cosméticos o contenido de expansión (compatibilidad de red unificada).
- **[ESTÁNDAR]** Identificadores de catálogo con espacio de nombres (`exp1_gibraltar_*`, `exp2_airport_*`).
- **[ESTÁNDAR]** Migradores declarativos en `SaveManager` para añadir campos opcionales de expansión con valores por defecto seguros.

### 46.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Diseñar las interfaces de vehículos terrestres y embarcaciones (`IVehiclePhysics`) de modo que futuros vehículos aéreos/anfibios implementen el mismo contrato de montaje e inventario.
- **[EVITAR]** Asumir arrays de tamaño fijo (ej. `Sector[6]`, `Faction[3]`) en lugar de colecciones indexadas por `string` ID.

### 46.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Ciclo de vida comercial de 5+ años con riesgo mínimo de regresión sobre el contenido base.
- **Limitaciones:** Exige disciplina constante para no acoplar scripts nuevos a casos específicos de una zona existente.
- **Impacto en otras áreas:** Diseño de Niveles, Narrativa, Economía, Live Ops y Modelo de Negocio.
- **Criterios de mantenimiento:** Antes de iniciar la preproducción de cada expansión, se realiza una revisión de arquitectura para confirmar cero refactorizaciones invasivas.

### 46.7 Ejemplo Práctico
Para lanzar la expansión `Islas del Estrecho`, Arte crea 9 chunks insulares Addressables, Narrativa registra nuevas entradas en `story_lore` y `quests`, y `VehicleManager` aprovecha la física marina ya estandarizada en `TB-24` sin tocar el motor base.

### 46.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Incompatibilidad entre jugadores con distintas versiones de datos o expansiones compartiendo servidor.
- **Estrategias de mitigación:** Todos los clientes descargan las definiciones compartidas mínimas (metadatos y apariencias visuales) vía Addressables; el servidor autoritativo controla el acceso a las zonas/misiones de expansión.

---

## 47. Gestión de versiones (`TB-47`)

**Responsable:** Release Manager & Backend Lead · **Relación GDB:** GDB-03, GDB-38 · **Referencias Cruzadas:** TB-14, TB-15, TB-32, TB-40, TB-41

### 47.1 Objetivo
Estandarizar el versionado de código, protocolos de red, esquemas de guardado, catálogos Addressables y documentación viva para permitir actualizaciones fluidas y diagnósticos inequívocos.

### 47.2 Arquitectura y Responsabilidades
Versionado Semántico Dual: `GameVersion (MAJOR.MINOR.PATCH+Build)` para cliente/comunicación pública + `ProtocolVersion` / `SaveSchemaVersion` / `DataTableSchemaVersion` independientes para compatibilidad técnica.

**Responsabilidades clave:**
- Controlar compatibilidad cliente-servidor durante parches: impedir que clientes desactualizados entren en partidas incompatibles mostrando mensaje limpio de actualización.
- Mantener trazabilidad exacta entre versión de juego, versión de GDB/TB, versión de tablas `DataManager` y hash de bundles Addressables.
- Gestionar políticas de deprecación escalonada de versiones antiguas en tiendas móviles (Forced Update vs Soft Prompt).

### 47.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-14 · TB-15 · TB-32 · TB-40 · TB-41
- **Flujo de Datos:** Handshake cliente (`gameVer`, `protocolVer`, `dataHash`) -> Gateway Online valida matriz de compatibilidad -> Acepta sesión / Actualiza catálogo delta / Solicita actualización de binario.

### 47.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Todo cambio que rompa el formato binario/JSON de red debe incrementar `ProtocolVersion` en la misma PR.
- **[OBLIGATORIO]** Hotfixes de emergencia (`PATCH`) no pueden alterar esquemas de guardado (`SaveSchemaVersion`) salvo emergencia crítica con migrador probado.
- **[ESTÁNDAR]** Política estricta `SemVer` interno + código numérico incremental (`versionCode` / `CFBundleVersion`) exigido por Google Play y App Store.

### 47.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mantener ventana de soporte de 24 horas para clientes `MINOR` compatibles tras un parche sin downtime cuando solo cambian assets o reglas de servidor.
- **[EVITAR]** Usar una sola cadena de versión de texto para todo, forzando descargas de binario completo por un simple ajuste de configuración Live Ops.

### 47.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Control total sobre compatibilidad cross-play y migraciones seguras a lo largo de decenas de parches anuales.
- **Limitaciones:** Requiere mantener actualizada la tabla de compatibilidad en el servidor de configuración inicial (`Bootstrap Config`).
- **Impacto en otras áreas:** DevOps, Backend, QA, Soporte y Live Operations.
- **Criterios de mantenimiento:** Auditoría previa a cada lanzamiento de versión `MINOR` (mensual) y `MAJOR` (expansión anual).

### 47.7 Ejemplo Práctico
Durante un parche de balanceo en v1.3.2, el protocolo de red (`ProtocolVersion=14`) no cambia; los jugadores en móvil solo descargan 4 MB de catálogo delta sin pasar por revisión de tienda.

### 47.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desincronización entre tienda Apple y Google Play durante el despliegue simultáneo de una actualización obligatoria.
- **Estrategias de mitigación:** Liberar binarios con 48h de antelación en modo manual en ambas tiendas antes de activar el switch de versión mínima requerida en el Gateway.

---

## 48. Riesgos técnicos (`TB-48`)

**Responsable:** CTO & Technical Director · **Relación GDB:** GDB-42, GDB-43 · **Referencias Cruzadas:** TB-13, TB-30, TB-32, TB-36, TB-43

### 48.1 Objetivo
Identificar proactivamente los riesgos de ingeniería de mayor impacto sobre el cronograma, el presupuesto de rendimiento multiplataforma, la seguridad y la operabilidad a largo plazo, asignando responsables y disparadores de mitigación.

### 48.2 Arquitectura y Responsabilidades
Registro Vivo de Riesgos Técnicos (`Risk Register`) revisado quincenalmente con matriz Probabilidad x Impacto y pruebas de concepto (Spikes) tempranas para validar incógnitas antes de producción masiva.

**Responsabilidades clave:**
- Monitorizar los 6 riesgos críticos de PROJECT ESTRECHO: 1) Presión térmica/RAM en móviles de gama media; 2) Desincronización física marítima/vehicular en cross-play; 3) Escalado de costes cloud en lanzamientos y eventos; 4) Trampas/bots sobre economía P2P y Mercado Global; 5) Deuda técnica en migraciones de Unity LTS; 6) Corrupción de guardados o duplicación de ítems.
- Definir métricas umbral de alerta temprana (KRI) para activar planes de contingencia antes de que afecten al jugador.

### 48.3 Dependencias y Flujo de Datos
- **Dependencias:** TB-01 · TB-12 · TB-30 · TB-32 · TB-35 · TB-36
- **Flujo de Datos:** Telemetría / Benchmarks CI / Auditoría Seguridad -> Evaluación en Comité Técnico quincenal -> Actualización de matriz -> Asignación de tareas preventivas o Kill Switches.

### 48.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ningún sistema nuevo de alto riesgo pasa a producción sin un Spike técnico validado en los tres factores de forma (PC, Tablet, Móvil).
- **[OBLIGATORIO]** Todo riesgo clasificado como Crítico debe contar con un Plan B técnico documentado y ejecutable en menos de 1 sprint.
- **[ESTÁNDAR]** Matriz estándar `Probabilidad (1-5) x Impacto (1-5)` con propietario nominal y fecha de revisión.

### 48.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Atacar el riesgo más difícil primero (Vertical Slice multiplataforma con red + streaming + temporal marino) en lugar de posponerlo a fase Beta.
- **[EVITAR]** Asumir que "luego lo optimizamos en el último mes" para un mundo abierto multiplataforma con física marina y vehículos.

### 48.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Previene retrasos catastróficos de lanzamiento y sorpresas presupuestarias en infraestructura.
- **Limitaciones:** Exige honestidad técnica radical y tiempo reservado (~15% de capacidad de sprint) para mitigación preventiva.
- **Impacto en otras áreas:** Producción, Dirección Financiera, Diseño, Seguridad y Operaciones en Vivo.
- **Criterios de mantenimiento:** Revisión obligatoria al cierre de cada hito de producción y antes de cada actualización de Unity.

### 48.7 Ejemplo Práctico
Ante el riesgo de saturación de memoria en Android 4 GB RAM durante el Carnaval de Nueva Ceuta (alta densidad de NPCs y luces), se implementa con 6 meses de margen el presupuesto dinámico de cosméticos LOD y pooling estricto de avatares.

### 48.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Ceguera organizativa frente a degradaciones acumulativas pequeñas en cada sprint.
- **Estrategias de mitigación:** Budgets automáticos bloqueantes en CI (`Memory Budget Gate` y `FrameTime Gate`).

---

## 49. Plan de evolución tecnológica (`TB-49`)

**Responsable:** CTO & Chief Architect · **Relación GDB:** GDB-01, GDB-03, GDB-38 · **Referencias Cruzadas:** TB-01, TB-24, TB-27, TB-46, TB-48

### 49.1 Objetivo
Trazar la hoja de ruta tecnológica a 5 años para alinear las mejoras internas del motor, red, renderizado y automatización con las expansiones y el crecimiento de la comunidad de PROJECT ESTRECHO.

### 49.2 Arquitectura y Responsabilidades
Evolución por olas anuales sincronizadas con el Roadmap Live Ops v1.2.5 (Año 1 Estabilización -> Año 2 Escalado -> Año 3 Profundización Física/IA -> Año 4 Herramientas UGC/Clanes -> Año 5 Next-Gen & Preservación).

**Responsabilidades clave:**
- Año 1 (Estrecho Base + Gibraltar): Estabilización multiplataforma, HDR/DLSS/FSR3 en PC, optimización de batería móvil y arquitectura PTR.
- Año 2 (Aeropuerto): Mejora de streaming vertical/subterráneo, audio oclusivo avanzado y escalado de regiones del Mercado Global.
- Año 3 (Islas del Estrecho): Simulación oceánica y de corrientes mejorada (Compute Shaders / FFT opcional en PC-Tablet), convoyes marítimos sincronizados y Director de IA distribuido.
- Año 4 (La Sierra): Clima orográfico (nieve/ventisca y tracción dinámica), infraestructuras de clan persistentes y herramientas avanzadas de eventos comunitarios.
- Año 5+ (Consolidación & Nueva Generación): Evaluación controlada de siguiente Unity LTS, trazado de rayos opcional en gama alta y modo de preservación offline/privado a largo plazo.

### 49.3 Dependencias y Flujo de Datos
- **Dependencias:** PE-GDB-1.0 · Plan Maestro v1.2.5 (Roadmap 5 Años) · TB-46 · TB-48
- **Flujo de Datos:** Métricas Año N + Feedback de jugadores + Avances de hardware -> RFC de Arquitectura -> Validación en rama experimental -> Integración en ciclo anual de expansión.

### 49.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** Ninguna mejora visual o física de Año 2–5 puede aumentar los requisitos mínimos que dejen fuera a dispositivos soportados en el año vigente sin aviso con 12 meses de antelación.
- **[OBLIGATORIO]** Las actualizaciones de versión mayor de Unity se realizan únicamente entre grandes expansiones tras pasar batería completa de QA Técnico.
- **[ESTÁNDAR]** Cada mejora mayor del plan requiere un documento RFC/ADR aprobado antes de iniciar implementación.

### 49.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Mantener aislamiento por interfaces (`IRenderFeature`, `IAIPlanner`, `IWaterSimulation`) para poder reemplazar subsistemas internos en Año 3 sin tocar scripts de gameplay.
- **[EVITAR]** Actualizar la versión del motor Unity a mitad de una temporada en vivo introduciendo regresiones imprevistas en shaders móviles.

### 49.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** El juego envejece con excelencia técnica, manteniéndose competitivo y moderno 5+ años después del estreno.
- **Limitaciones:** Depende de la evolución del soporte de drivers móviles y ciclos LTS oficiales de Unity Technologies.
- **Impacto en otras áreas:** Arte (nuevas capacidades visuales), Diseño (nuevas mecánicas), Marketing y Retención a largo plazo.
- **Criterios de mantenimiento:** Actualización anual del plan tras el aniversario del juego alineada con los presupuestos de estudio.

### 49.7 Ejemplo Práctico
Gracias al contrato desacoplado de `WorldManager` y `VehicleManager`, en el Año 3 se sustituye la onda sinusoidal simple del Estrecho por simulación Gerstner/FFT sincronizada determinísticamente en servidor sin modificar las misiones navales de Año 1.

### 49.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Fragmentación excesiva si se acumulan demasiadas rutas paralelas entre hardware antiguo y nuevo.
- **Estrategias de mitigación:** Deprecación ordenada mediante escalado estándar de 3 Quality Tiers y limpieza anual de código legado tras retirar soporte de SO obsoletos.

---

## 50. Apéndices, glosario técnico y referencias cruzadas (`TB-50`)

**Responsable:** Lead Software Architect & Documentation Lead · **Relación GDB:** GDB-01, GDB-44 · **Referencias Cruzadas:** TB-01, TB-08, TB-10, TB-46, TB-47

### 50.1 Objetivo
Consolidar las tablas maestras de referencia rápida (Matriz de Dependencias entre los 20 `ISystem`, Registro de Decisiones de Arquitectura ADR, Glosario Técnico Unificado y Trazabilidad Bidireccional con la Game Design Bible 1.0) para consulta diaria de todo el departamento de ingeniería.

### 50.2 Arquitectura y Responsabilidades
Índice maestro sincronizado directamente con el código fuente: cada capítulo TB enlaza bidireccionalmente con sus equivalentes `GDB-XX`, los 20 gestores reales en ejecución y las entradas inmutables de `DataManager`.

**Responsabilidades clave:**
- Mantener actualizada la Matriz de Dependencias de los 20 gestores del núcleo (Fase 0 a Fase 3, eventos publicados/suscritos y presupuesto de hilo/memoria).
- Preservar el historial completo de ADRs (`ADR-001` en adelante) explicando por qué se eligió cada solución técnica y qué alternativas se descartaron.
- Asegurar terminología unificada entre programación, QA, backend, arte técnico y diseño.

### 50.3 Dependencias y Flujo de Datos
- **Dependencias:** Todos los capítulos TB-01 a TB-49 · PE-GDB-1.0 (Capítulo 44)
- **Flujo de Datos:** Cambios aprobados en arquitectura / PRs de contrato -> Actualización automática de tabla `technical_bible` en `DataManager` y documento `/TECHNICAL_BIBLE.md` -> Visor interactivo del estudio.

### 50.4 Reglas Obligatorias y Estándares de Implementación
- **[OBLIGATORIO]** La documentación técnica vive junto al código y forma parte de la definición de "Done" de cualquier sistema nuevo.
- **[OBLIGATORIO]** Ante discrepancia entre una interpretación oral y `PE-TB-1.0`, prevalece la normativa de este documento hasta ser enmendada formalmente.
- **[ESTÁNDAR]** Exportación única desde fuentes TypeScript/JSON tipadas hacia Markdown y UI del estudio garantizando cero desincronización.

### 50.5 Buenas Prácticas y Errores Comunes a Evitar
- **[BUENA PRÁCTICA]** Usar este capítulo como guía de incorporación (onboarding) durante la primera semana de cada ingeniero que se une al proyecto.
- **[EVITAR]** Mantener wikis externas desconectadas del repositorio que quedan obsoletas a los tres meses.

### 50.6 Trade-offs, Impacto y Criterios de Mantenimiento
- **Ventajas:** Fuente única de verdad de ingeniería consultable tanto en repositorio Git como dentro de la propia aplicación.
- **Limitaciones:** Exige rigor en revisiones de código para exigir actualización documental cuando cambian contratos públicos.
- **Impacto en otras áreas:** Onboarding, auditorías técnicas externas, coordinación entre equipos multidisciplinares y gobernanza del estudio.
- **Criterios de mantenimiento:** Verificación de integridad en cada release tag y auditoría trimestral de ADRs.

### 50.7 Ejemplo Práctico
Un ingeniero de red recién incorporado consulta en la pestaña "Matriz de Dependencias" qué eventos publica `CombatManager` y cuáles consume `AIManager` antes de escribir el componente de replicación de oleadas.

### 50.8 Riesgos Técnicos y Estrategias de Mitigación
- **Riesgos técnicos:** Desactualización gradual de la documentación frente a la evolución rápida en Live Ops.
- **Estrategias de mitigación:** Misma fuente de datos registrada en `DataManager` (`technical_bible`) y validada en compilación junto al código del motor.

---

# Apéndice A: Matriz de Dependencias entre Sistemas (`ISystem`)

| Sistema | Fase | Dependencias Directas | Eventos Publicados | Eventos Suscritos | Presupuesto Hilo/RAM |
| --- | --- | --- | --- | --- | --- |
| EventManager | 0 · FOUNDATION | Ninguna (Raíz) | Canal global tipado (`emit` / `queue`), Auditoría (`subscribeAudit`) | Todos (Enrutador) | Main Thread · < 2 MB (Ring Buffer 120 registros) |
| DataManager | 0 · FOUNDATION | EventManager | Catálogo inicializado en boot | Ninguno | Main Thread · Read-Only Inmutable (21 Tablas) |
| SettingsManager | 0 · FOUNDATION | EventManager | settings:changed | Ninguno | Main Thread · < 256 KB |
| GameManager | 0 · FOUNDATION | EventManager, SettingsManager | game:state_changed, game:boot_completed, game:notification | input:action | Main Thread · Orquestador de ciclo de vida |
| InputManager | 1 · PLATFORM | EventManager, SettingsManager | input:action, input:device_changed | settings:changed | Main Thread · Zero-GC Buffer de acciones |
| AudioManager | 1 · PLATFORM | EventManager, SettingsManager | Ninguno | settings:changed, combat:weapon_fired, weather:changed, game:state_changed | Audio DSP Thread + Pool de 32 voces (Móvil) / 64 (PC) |
| SaveManager | 1 · PLATFORM | EventManager | save:completed, save:loaded, save:deleted | game:state_changed | Worker Async I/O · Escritura atómica + backup |
| UIManager | 1 · PLATFORM | EventManager, SettingsManager | ui:screen_changed | game:state_changed, game:notification, settings:changed | Main Thread · Presentación reactiva desacoplada |
| DayNightManager | 2 · SIMULATION | EventManager | time:tick, time:phase_changed | game:state_changed | Main/Sim Tick · < 64 KB |
| WeatherManager | 2 · SIMULATION | EventManager, DayNightManager | weather:changed | time:phase_changed, liveops:world_event_changed | Main/Sim Tick · Transición interpolada |
| WorldManager | 2 · SIMULATION | EventManager, DataManager, WeatherManager | world:sector_discovered, world:poi_entered | player:moved | Background Streaming + Jobs · 400x400m chunks |
| InventoryManager | 3 · DOMAIN | EventManager, DataManager | inventory:changed, inventory:item_added, inventory:item_removed | quest:reward_granted, trade:completed | Main/Server Authority · Slots + Peso acotado |
| PlayerManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, WeatherManager, DayNightManager | player:moved, player:vitals_changed, player:died, player:xp_gained | combat:player_hit, weather:changed, time:tick | FixedTick Sim · Sanitización finita obligatoria |
| FactionEconomyManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, PlayerManager | faction:reputation_changed, trade:completed, craft:completed | quest:completed, ai:entity_killed | Server Authority · Transacciones idempotentes |
| CombatManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, PlayerManager, WorldManager | combat:weapon_fired, combat:noise_emitted, combat:player_hit | input:action, ai:attack_triggered | FixedTick + Pool Proyectiles · Lag Compensation |
| VehicleManager | 3 · DOMAIN | EventManager, DataManager, WorldManager, PlayerManager, InventoryManager | vehicle:mounted, vehicle:unmounted, vehicle:fuel_changed | input:action, weather:changed | Physics FixedUpdate · Terrestre + Naval |
| BuildingManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, WorldManager, PlayerManager | building:placed, building:damaged, building:destroyed | input:action, combat:weapon_fired | Spatial Grid Hash + Tick Torretas |
| QuestManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, PlayerManager, FactionEconomyManager | quest:started, quest:updated, quest:completed, lore:unlocked | world:poi_entered, ai:entity_killed, craft:completed, building:placed, trade:completed | Event-driven · Sin polling en Update |
| AIManager | 3 · DOMAIN | EventManager, DataManager, WorldManager, PlayerManager, DayNightManager, WeatherManager | ai:entity_killed, ai:alert_changed, ai:attack_triggered | combat:noise_emitted, combat:weapon_fired, time:phase_changed, weather:changed | LOD Tiers (Burst/Jobs) · Pool de agentes |
| LiveOpsManager | 3 · DOMAIN | EventManager, DataManager, InventoryManager, PlayerManager, WeatherManager | liveops:world_event_changed, liveops:pass_tier_unlocked, liveops:state_updated | player:xp_gained, quest:completed, weather:changed | Async CDN Sync + Validación Anti-P2W |

# Apéndice B: Registro de Decisiones de Arquitectura (ADRs)

## ADR-001: Motor Unity 6 LTS con Universal Render Pipeline (URP) Forward+ (OBLIGATORIA)
- **Contexto:** PROJECT ESTRECHO debe correr con paridad visual y de sistemas en PC (Windows/Linux), Tablets y Teléfonos Móviles desde el mismo código base.
- **Decisión:** Adoptar Unity 6 LTS sobre URP en modo Forward+ como único pipeline gráfico soportado, descartando HDRP (inviable en móviles/tablets) y Built-in RP (legado).
- **Consecuencias:** Permite escalar limpiamente de móviles 30fps a PC 144Hz ajustando Quality Tiers y densidad sin mantener dos juegos ni duplicar shaders.
- **Capítulos relacionados:** TB-01, TB-05, TB-27, TB-28, TB-29, TB-30

## ADR-002: Núcleo desacoplado en 4 Fases (ISystem) + ServiceRegistry + EventBus tipado (OBLIGATORIA)
- **Contexto:** Los juegos de mundo abierto suelen colapsar tras 12–24 meses por dependencias circulares y MonoBehaviours monolíticos imposibles de testear.
- **Decisión:** Separar la lógica en gestores puros `ISystem` inicializados por fases deterministas (`FOUNDATION -> PLATFORM -> SIMULATION -> DOMAIN`), comunicados por `EventBus` (`emit`/`queue`) y localizados mediante `ServiceRegistry`.
- **Consecuencias:** Cero ciclos entre módulos, tests unitarios headless instantáneos y fácil adición de nuevos sistemas (como `LiveOpsManager` en v1.2.5) sin romper los previos.
- **Capítulos relacionados:** TB-04, TB-08, TB-09, TB-10, TB-42, TB-46

## ADR-003: Inmutabilidad de datos maestros e invariante Anti-Pay-to-Win en DataManager (OBLIGATORIA)
- **Contexto:** La Game Design Bible y el Plan Maestro v1.2.5 prohíben estrictamente cualquier ventaja estadística comprable en tienda, packs o Pase del Estrecho.
- **Decisión:** Centralizar definiciones estáticas en tablas inmutables (`Object.freeze` / ReadOnly ScriptableObjects) validadas en carga y CI para impedir modificadores de daño, salud o velocidad en ítems premium.
- **Consecuencias:** Garantía técnica verificable de juego justo; ninguna actualización Live Ops puede introducir Pay-to-Win accidental o silenciosamente.
- **Capítulos relacionados:** TB-15, TB-20, TB-38, TB-39, TB-42

## ADR-004: Arquitectura multijugador Server-Authoritative con AOI y Lag Compensation (ACEPTADA)
- **Contexto:** Al soportar PvP, comercio P2P, Mercado Global y cross-play PC/Móvil, la autoridad en cliente abriría brechas irreparables de trampas y duplicación.
- **Decisión:** Toda simulación crítica (balística hit-verify, economía, botín, vehículos) es autoritativa en servidor dedicado/instancia con replicación filtrada por Área de Interés (AOI) y rebobinado de hitboxes para compensar latencia.
- **Consecuencias:** Mayor complejidad inicial en predicción de cliente para vehículos/barcos, pero inmunidad estructural frente a speedhacks, godmode y dupes económicos.
- **Capítulos relacionados:** TB-23, TB-24, TB-32, TB-35, TB-36

## ADR-005: Streaming de Mundo Abierto en cuadrícula Addressables de 400×400m + HLOD (ACEPTADA)
- **Contexto:** El mapa base de 3200×3200m (y futuras expansiones Gibraltar/Aeropuerto/Islas/Sierra) no cabe en la RAM de dispositivos móviles de 4 GB.
- **Decisión:** Dividir el mundo en cuadrantes de 400×400m cargados de forma asíncrona mediante Addressables en un anillo dinámico 3x3 alrededor del jugador, sustituyendo chunks lejanos por mallas HLOD ligeras.
- **Consecuencias:** Mantiene el consumo de RAM por debajo de presupuestos móviles y permite añadir expansiones anexando nuevos cuadrantes sin recompilar escenas maestras.
- **Capítulos relacionados:** TB-11, TB-12, TB-13, TB-30, TB-46

## ADR-006: Hot-paths libres de GC (Object Pooling + NativeArray + Burst/Jobs) (OBLIGATORIA)
- **Contexto:** Las asignaciones de memoria en bucle principal causan tirones de Garbage Collector inaceptables en combate y navegación móvil.
- **Decisión:** Prohibir asignaciones gestionadas en `Update`/`FixedUpdate` de IA, proyectiles, partículas, audio espacial y física; reutilizar pools precalentados y delegar cálculos densos a Jobs/Burst.
- **Consecuencias:** Estabilidad de frametime P99 y reducción significativa del consumo energético y calentamiento en tablets y móviles.
- **Capítulos relacionados:** TB-13, TB-16, TB-25, TB-29, TB-30

## ADR-007: Persistencia atómica versionada (ISaveable) con respaldo automático y sanitización (OBLIGATORIA)
- **Contexto:** Los cierres forzados móviles, actualizaciones durante 5 años y posibles valores anómalos de física pueden corromper partidas si se sobrescribe en crudo.
- **Decisión:** Todo estado persistente implementa `ISaveable` con `schemaVersion`, escritura atómica a archivo temporal + backup rotativo, checksum y sanitización numérica estricta al cargar.
- **Consecuencias:** Cero pérdida silenciosa de partidas y evolución segura de esquemas entre parches sin romper guardados heredados.
- **Capítulos relacionados:** TB-14, TB-44, TB-47

## ADR-008: Chat de proximidad espacial por Relay SFU independiente del servidor de simulación (ACEPTADA)
- **Contexto:** Enviar paquetes de audio Opus a través del mismo hilo/canal de simulación comprometería los ticks de combate y física bajo carga.
- **Decisión:** Desacoplar la voz en un cluster SFU dedicado que recibe coordenadas y estados de radio desde el servidor de juego para enrutar voz 3D con atenuación física y controles de privacidad.
- **Consecuencias:** Aísla caídas de voz del gameplay, soporta decenas de jugadores en puertos sin saturar el tickrate del mundo y facilita moderación.
- **Capítulos relacionados:** TB-31, TB-33, TB-34, TB-35

# Apéndice C: Glosario Técnico Unificado

| Término | Dominio | Definición | Capítulos |
| --- | --- | --- | --- |
| **Assembly Definition (.asmdef)** | Arquitectura Unity | Archivo de metadatos de Unity que compila una carpeta de scripts como ensamblado .NET aislado, permitiendo imponer fronteras estrictas de dependencia y tiempos de compilación incrementales. | TB-05, TB-06, TB-08 |
| **ServiceRegistry** | Núcleo / DI | Contenedor explícito de servicios que registra los 20 gestores `ISystem` por contrato e impide acoplamientos ocultos con singletons globales. | TB-08, TB-09 |
| **EventBus (emit / queue)** | Comunicación | Bus tipado de publicación/suscripción. `emit` despacha síncronamente para respuestas inmediatas; `queue` difiere la entrega al cierre del fotograma para evitar reentrancias recursivas. | TB-10, TB-18, TB-44 |
| **Addressables + HLOD** | Streaming de Mundo | Sistema de gestión asíncrona de activos por dirección lógica y mallas jerárquicas de nivel de detalle (HLOD) para renderizar horizontes del Estrecho manteniendo baja memoria en móviles. | TB-12, TB-13, TB-27, TB-30 |
| **Floating Origin (Origen Flotante)** | Física / Mundo Abierto | Desplazamiento periódico del marco de referencia de coordenadas locales respecto al mundo para evitar errores de precisión de coma flotante (jitter) lejos del origen. | TB-12, TB-25 |
| **ISaveable & Atomic Save** | Persistencia | Contrato modular mediante el cual cada sistema serializa su estado con versión de esquema (`schemaVersion`) y se escribe en archivo temporal validado antes de reemplazar el guardado activo. | TB-14, TB-44, TB-47 |
| **Zero-GC Hot Path** | Rendimiento / Memoria | Rutas críticas ejecutadas cada fotograma o tick fijo libres de asignaciones en heap gestionado mediante Object Pooling, estructuras valor y `NativeArray`. | TB-13, TB-25, TB-29, TB-30 |
| **URP Forward+ & SRP Batcher** | Renderizado | Pipeline gráfico de Unity 6 LTS seleccionado para PROJECT ESTRECHO que permite decenas de luces dinámicas locales (faros, fogatas, bengalas) reduciendo drásticamente llamadas de CPU por material. | TB-27, TB-28, TB-29, TB-30 |
| **Authoritative Server & AOI** | Red / Multijugador | Modelo donde el servidor posee la verdad única sobre impactos, posición válida y economía, enviando a cada cliente únicamente entidades dentro de su Área de Interés (AOI). | TB-32, TB-35, TB-36 |
| **Lag Compensation (Rewind)** | Red / Combate | Técnica del servidor para reconstruir temporalmente la posición de hitboxes según el RTT del tirador al validar disparos balísticos, garantizando registro justo sin dar autoridad al cliente. | TB-25, TB-32 |
| **SFU (Selective Forwarding Unit)** | Chat de Proximidad | Servidor multimedia especializado que reenvía flujos de audio Opus únicamente a los jugadores dentro del radio audible o canal de radio correspondiente. | TB-33, TB-34 |
| **Circuit Breaker & Idempotency Key** | Backend / Fiabilidad | Patrones de tolerancia a fallos que evitan reintentos en cascada cuando cae un servicio y garantizan que una compra o intercambio comercial nunca se ejecute dos veces ante reenvíos de red. | TB-20, TB-21, TB-34, TB-44 |
| **Anti-P2W Schema Gate** | Live Ops / Seguridad | Validación automática en herramientas Editor, CI y `LiveOpsManager` que bloquea cualquier ítem premium o de pase que modifique daño, armadura, velocidad o supervivencia competitiva. | TB-15, TB-38, TB-39, TB-41 |
| **Thermal Throttling Mitigation** | Móviles / Tablets | Ajuste dinámico de escala de resolución (Dynamic Resolution), tasas de actualización de sombras y framerate objetivo para sostener sesiones largas sin sobrecalentar el SoC móvil. | TB-29, TB-30, TB-43 |
