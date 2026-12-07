# PROJECT ESTRECHO — MASTER DEVELOPMENT PLAN 1.0

**Código:** `PE-MDP-1.0` · **Clasificación:** Plan Maestro Ejecutivo de Desarrollo (No Biblia · Puente de Ejecución) · **Versión:** `1.0` · **Estado:** APROBADO · EJECUCIÓN ACTIVA · **Fecha:** 2026-12-07

> Documento Ejecutivo de Ejecución Estratégica: Puente Oficial entre las Biblias Aprobadas y la Producción Comercial Multiplataforma

**Naturaleza del Documento:** Este documento NO es una Biblia ni reescribe diseño, ingeniería, arte, narrativa, audio, marca sonora, producción ni reglas humanas. Convierte los 10 documentos fundacionales aprobados (Precedencia #1–#8 y Live Ops v1.2.5) en épicas, dependencias, arquitectura de repositorio, puertas de hitos verificables, métricas y cadencia de ejecución sin duplicar su contenido.

**Regla Canon Inviolable:** *Las Biblias deben cambiar solo cuando sea realmente necesario.*

## Filosofía de Ejecución (10 Principios Rectores)
1. Construir primero los cimientos.
2. Reducir riesgos antes de aumentar complejidad.
3. Validar antes de escalar.
4. Priorizar sistemas reutilizables.
5. Mantener una única fuente oficial de información.
6. Garantizar trazabilidad completa entre planificación y ejecución.
7. Mantener coherencia con todas las Biblias aprobadas.
8. Favorecer iteraciones pequeñas, medibles y verificables.
9. La calidad tiene prioridad sobre la velocidad.
10. Ningún hito se considera completado sin cumplir sus criterios de aceptación.

## Sistema Oficial de Gobernanza del Desarrollo
- Cero ejecución fuera de catálogo: toda épica e historia del backlog debe enlazar a una Biblia o ADR aprobado en PE-MI-1.0.
- Congelación de alcance de Biblias: cualquier necesidad de alterar diseño, arquitectura o canon durante desarrollo se tramita vía RFC ante el Comité de Revisión de Biblias.
- Validación empírica obligatoria: un sistema no pasa de fase por porcentaje estimado de código, sino por build multiplataforma estable (PC/Tablet/Móvil) validada por QA.
- Reutilización sobre bespoke: todo módulo construido para el Vertical Slice debe parametrizarse en DataManager para escalar a los 8 sectores y 50 misiones.

## Documentos Oficiales Aprobados Alineados
- MASTER INDEX 1.0 (PE-MI-1.0)
- Game Design Bible 1.0 (PE-GDB-1.0 · Precedencia #1)
- Technical Bible 1.0 (PE-TB-1.0 · Precedencia #2)
- Art Bible 1.0 (PE-AB-1.0 · Precedencia #3)
- Narrative Bible 1.0 (PE-NB-1.0 · Precedencia #4)
- Audio Bible 1.0 (PE-AU-1.0 · Precedencia #5)
- Sonic Identity Manual 1.0 (PE-SIM-1.0 · Marca Sonora)
- Production Bible 1.0 (PE-PR-1.0 · Precedencia #6)
- QA & Live Operations Bible 1.0 (PE-QA-1.0 · Precedencia #7)
- Studio Manual 1.0 (PE-SM-1.0 · Precedencia #8)
- Live Operations & Monetization Master Plan v1.2.5 (PE-LO-1.2.5)

## Fases del Desarrollo Completo (Fase 1 a Fase 7)

### Fase 1 · Cimientos Técnicos, Repo y Core Kernel (Meses 1–3 (Q1))
- **Responsables:** CTO, Technical Director, Release Engineer
- **Objetivos:** Establecer monorepo Git/LFS, proyecto Unity 6 LTS multiplataforma y CI automatizado verde. | Implementar los 4 sistemas de Fase 0 (EventManager, DataManager, SettingsManager, GameManager) y red autoritativa base.
- **Entregables:** Repositorio Git con hooks, branch protection y build headless diaria PC/iOS/Android. | Vertical kernel jugable en mapa gris 500x500m con telemetría básica y guardado versionado.
- **Dependencias:** PE-TB-1.0 (TB-01..TB-18), PE-PR-1.0 (Gate CI/CD), PE-SM-1.0 (Onboarding)
- **Criterios de Entrada:** Biblias Fundacionales Rangos 1–8 en estado APROBADA. | Infraestructura de build farm y cuentas developer configuradas.
- **Criterios de Salida:** Zero compiler warnings en núcleo C# y ciclo CI green < 18 min. | Validación de paridad EventBus + DataManager con las 29 tablas oficiales.
- **Métricas de Éxito:** CI Pass Rate >= 98% | Boot-to-Graybox < 8s PC / < 14s Móvil | 0 errores de serialización SaveManager
- **Riesgos:** Retrasos en sincronización de LFS, deriva de paquetes Unity 6 LTS o incompatibilidad shader en móviles de gama media.
- **Relación con Biblias:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

### Fase 2 · Vertical Slice (Costa Brava Norte / Puerto del Faro) (Meses 4–6 (Q2))
- **Responsables:** Creative Director, Development Director, Principal Gameplay Lead
- **Objetivos:** Demostrar en un sector completo de 800x800m la calidad final AAA de diseño, arte, narrativa, audio y rendimiento 60/30 FPS. | Validar los 20 sistemas del núcleo conectados de extremo a extremo sin mocks.
- **Entregables:** Build jugable de 45–60 min con ciclo día/noche, clima Levante, 2 misiones completas, combate, vehículo y refugio básico. | Informe de perfilado en PC, iPad Pro y smartphone estándar 6 GB RAM.
- **Dependencias:** Fase 1 cerrada, PE-GDB-1.0, PE-AB-1.0, PE-NB-1.0 (Acto I), PE-AU-1.0, PE-SIM-1.0
- **Criterios de Entrada:** Core Kernel estable | Paletas PBR y kit modular Puerto aprobados por Art Director
- **Criterios de Salida:** Aprobación unánime del Comité de Hito (Creative, CTO, QA, Exec Producer). | Cumplimiento estricto de budgets térmicos y memoria de PE-TB-1.0 sin trucos temporales.
- **Métricas de Éxito:** Frame-time p95 <= 16.6ms PC / <= 33.3ms Móvil | Zero Sev-0 en sesión de 2h | Score interno playtest >= 8.2/10
- **Riesgos:** Sobreinversión en arte único no reutilizable o cuello de botella en memoria GPU móvil por niebla volumétrica y streaming.
- **Relación con Biblias:** PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0

### Fase 3 · Producción Alpha (Feature Complete · 8 Sectores) (Meses 7–14 (Q3–Q4+))
- **Responsables:** Head of Production, Game Director, CTO
- **Objetivos:** Escalar la arquitectura validada del Vertical Slice a todo el mapa de 3200x3200m (8 sectores) y las 7 facciones. | Implementar el 100 % de sistemas de juego, 50 misiones en estado jugable (whitebox/bloqueo final) y LiveOpsManager.
- **Entregables:** Feature Complete Build con los 20 gestores activos, 8 eventos mundiales cableados y red autoritativa 32 jugadores. | Suite automatizada de soak test 24h sin fugas de memoria.
- **Dependencias:** Aprobación Formal Gate VS, Contratación de pods de mundo y narrativa conforme a PE-PR-1.0
- **Criterios de Entrada:** Vertical Slice firmado | Pipelines de Blender/Unity/Wwise automatizados en CI
- **Criterios de Salida:** Feature Freeze declarado: 100 % mecánicas y UI funcionales sin placeholders bloqueantes. | Validación anti-P2W ejecutada por QA Security sobre tienda y crafteo.
- **Métricas de Éxito:** 100% épicas de sistemas cerradas | Soak test 24h sin crash OOM | Deuda técnica crítica = 0
- **Riesgos:** Desincronización entre producción paralela de 8 biomas y cambios tardíos de diseño en economía o facciones.
- **Relación con Biblias:** PE-GDB-1.0, PE-TB-1.0, PE-NB-1.0, PE-PR-1.0, PE-LO-1.2.5

### Fase 4 · Producción Beta y Pruebas Públicas PTR (Meses 15–19)
- **Responsables:** Executive QA Director, Live Operations Director, Art & Audio Directors
- **Objetivos:** Cerrar el 100 % de arte final, iluminación baked/dinámica, doblaje VO, mezcla 3D de 10 buses y localización completa. | Someter servidores autoritativos, economía P2P y telemetría a estrés real mediante PTR cerrado y abierto.
- **Entregables:** Content Complete Build con 50 misiones finales, 5 emisoras de radio 144.8 MHz y Pase del Estrecho Temporada 1. | Reportes de balanceo estadístico de economía CR/FL y latencia multijugador.
- **Dependencias:** Feature Freeze Alpha, Sesiones de grabación VO completadas (PE-AU-1.0)
- **Criterios de Entrada:** Content Lock parcial de biomas | Infraestructura PTR aislada operativa
- **Criterios de Salida:** Content Freeze absoluto; 0 bugs Sev-0 y <= umbral Sev-1 definido en PE-QA-1.0. | Simulacro exitoso de DRP y Kill Switches en entorno staging.
- **Métricas de Éxito:** Crash-free session >= 99.3% en PTR | Latencia autoritativa < 65ms p95 regional | 100% textos localizados verificados
- **Riesgos:** Picos de bugs Sev-1 en misiones cruzadas por flags narrativos o saturación de base de datos en picos de login.
- **Relación con Biblias:** PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-QA-1.0, PE-LO-1.2.5

### Fase 5 · Release Candidate (RC) y Certificación Multiplataforma (Meses 20–22)
- **Responsables:** Release Manager, Executive QA Director, CTO
- **Objetivos:** Estabilizar binarios finales mediante Code Freeze estricto (solo fixes de Sev-0/Sev-1 revisados por War Room). | Superar certificación técnica y normativa en Steam, Apple App Store y Google Play simultáneamente.
- **Entregables:** Candidatos RC-1..RC-N firmados, matrices TRC/Checklist cumplidas al 100 % y cumplimiento GDPR/COPPA. | Plan de Day-One Patch verificado sin romper saves previos de PTR.
- **Dependencias:** Beta Exit Gate aprobado por QA, Compliance legal y clasificación por edades PEGI/ESRB
- **Criterios de Entrada:** Code Freeze activo | Cero defectos Sev-0 abiertos por > 24h
- **Criterios de Salida:** Aprobación formal de los tres stores (Steam, App Store, Google Play). | Sign-off escrito de Release Manager, CTO, QA Director y Executive Producer.
- **Métricas de Éxito:** 0 Sev-0 en los últimos 14 días | 100% test cases de certificación en verde | Build reproducible SHA-256 verificada
- **Riesgos:** Rechazo de certificación por cambios de SDK de iOS/Android o regresiones inducidas por fixes tardíos.
- **Relación con Biblias:** PE-QA-1.0, PE-TB-1.0, PE-PR-1.0

### Fase 6 · Gold Master y Lanzamiento Mundial (Meses 23–24)
- **Responsables:** Executive Producer, Live Operations Director, Release Manager
- **Objetivos:** Emitir el Gold Master inmutable, pre-aprovisionar infraestructura global autoescalable y ejecutar despliegue Ring 0–3. | Sostener las primeras 72 horas post-lanzamiento con War Room 24/7 y respuesta rápida Canary.
- **Entregables:** Master Build v1.0 etiquetada e inmutable + Day-One Patch en CDN global. | Dashboard operativo Live 24/7, comunicación transparente con comunidad y protocolos de soporte.
- **Dependencias:** Certificación aprobada en 3 plataformas, Ensayo general de lanzamiento (GameDay)
- **Criterios de Entrada:** Gold Master firmado | Guardias On-Call 24/7 asignadas conforme a PE-SM-1.0 y PE-QA-1.0
- **Criterios de Salida:** Estabilidad post-lanzamiento D+14 alcanzada con SLA < 15 min respuesta Sev-0. | Transición formal del proyecto al equipo de Live Operations.
- **Métricas de Éxito:** Uptime servicios >= 99.9% | Crash-free rate >= 99.6% | 0 incidentes de economía anti-P2W
- **Riesgos:** Avalancha de tráfico en autenticación/inventario durante las primeras 6 horas o exploits de comercio P2P.
- **Relación con Biblias:** PE-QA-1.0, PE-PR-1.0, PE-SM-1.0, PE-LO-1.2.5

### Fase 7 · Live Operations, Temporadas y Expansiones (Año 1–5+) (Post-Launch · Años 1 a 5+)
- **Responsables:** Live Operations Director, Expansion Game Director, Studio Director
- **Objetivos:** Operar el calendario anual continuo de 12 meses (8 eventos mundiales + Pase del Estrecho) mediante arquitectura Pista A / Pista B. | Desarrollar y lanzar las 4 expansiones oficiales (Gibraltar, Aeropuerto, Islas del Estrecho, La Sierra) sin degradar rendimiento ni canon.
- **Entregables:** Cadencia trimestral de Temporadas (100 niveles cosméticos) + 4 expansiones mayores de pago justo / contenido gratuito central. | Actualizaciones tecnológicas anuales (Año 1–5) manteniendo retrocompatibilidad de saves.
- **Dependencias:** Estabilización Lanzamiento Mundial, Comité de Revisión de Biblias para expansiones de lore/sistemas
- **Criterios de Entrada:** Handover Producción → Live Ops completado | Pipeline Canary Ring 0–3 automatizado
- **Criterios de Salida:** Ciclo de retrospectiva y auditoría post-temporada completado antes de cada nueva Temporada. | Renovación bianual del estudio alineada al horizonte de 10 años de PE-SM-1.0.
- **Métricas de Éxito:** Retención D30/D90 saludable | Zero rollback no recuperado < 5 min | 100% cumplimiento ética anti-P2W
- **Riesgos:** Fatiga del equipo Live Ops, acumulación de deuda técnica en eventos temporales o ruptura inadvertida de paridad anti-P2W.
- **Relación con Biblias:** PE-LO-1.2.5, PE-NB-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

## Cronograma / Diagrama de Gantt Conceptual (M1 a M7)
| Hito | Nombre | Pista / Fase | Ventana | Gate Owner | Artefactos Clave | Dependencias Bloqueantes |
|---|---|---|---|---|---|---|
| `M1 · KERNEL` | Cimientos Repo, CI & Core Kernel | Fase 1 · Fundaciones | Mes 1 → Mes 3 | CTO & Release/Build Lead | Monorepo Git/LFS + Unity 6 LTS + 4 gestores Fase 0 + Graybox 500x500m | Biblias 1–8 Aprobadas + Infraestructura Build Farm |
| `M2 · VS` | Vertical Slice (Sector 01 Costa Brava / Faro) | Fase 2 · Validación | Mes 4 → Mes 6 | Creative Director & Exec QA Director | Build 45–60m AAA en PC/Tablet/Móvil + 20 ISystem + Levante + 144.8 MHz | M1 Kernel + Paletas PBR PE-AB-1.0 + Presupuestos Móvil PE-TB-1.0 |
| `M3 · ALPHA` | Producción Alpha (Feature Complete) | Fase 3 · Escalado Sistemas y Mundo | Mes 7 → Mes 14 | Head of Production & Development Director | Mapa 3200x3200m (8 sectores) + 50 Misiones completables + Red 32p + LiveOpsManager | Sign-off M2 VS + Escalado Pods Internos/Externos |
| `M4 · BETA` | Producción Beta & PTR Público | Fase 4 · Content Complete y Estrés | Mes 15 → Mes 19 | Art/Audio/Narrative Directors & QA Director | Arte/VO final + Localización + 5 Emisoras + Pase T1 + Pruebas PTR abiertas | Feature Freeze M3 + Sesiones VO completadas |
| `M5 · RC` | Release Candidate & Certificación 3 Stores | Fase 5 · Estabilización y Compliance | Mes 20 → Mes 22 | Release Manager & Executive QA Director | Candidatos RC-1..N + Certificación Steam/Apple/Google + GDPR/COPPA | Content Freeze M4 + Bake Time 72h sin Sev-0 |
| `M6 · GOLD` | Gold Master v1.0 & Lanzamiento Mundial | Fase 6 · Salida Comercial | Mes 23 → Mes 24 | Executive Producer & Live Operations Director | Master Build SHA-256 WORM + Day-One Patch + Canary Rings 0–3 + War Room | Certificación 3 tiendas aprobada + GameDay DRP verificado |
| `M7 · LIVE 5Y+` | Live Ops (12M), Temporadas y 4 Expansiones | Fase 7 · Servicio Largo Plazo | Año 1 → Año 5+ | Live Operations Director & Expansion Game Director | 8 Eventos Mundiales + Pase del Estrecho + Gibraltar/Aeropuerto/Islas/La Sierra | Handover M6 estable + Tubería Pista A/B operativa |

## Matriz RACI Ejecutiva del Desarrollo
| Corriente de Trabajo | Exec Prod | Studio Dir | CTO / Tech | Creative / Game | Art / Narr / Audio | Head of Prod | QA & Release | Live Ops |
|---|---|---|---|---|---|---|---|---|
| Gobierno del Backlog Maestro & Priorización de Épicas | A | I | C | C | C | R | I | C |
| Arquitectura Repo, GitFlow, Unity 6 LTS & CI/CD | I | I | A | I | C | C | R | C |
| Vertical Slice · Validación Creativa y Técnica | A | C | R | R | R | R | C | I |
| Producción Alpha (Feature Complete) & Beta (Content Lock) | A | I | C | C | R | R | C | C |
| Release Candidate, Certificación Stores & Gold Master | A | I | R | I | I | C | R | C |
| Lanzamiento Mundial & Canary Ring 0–3 | A | I | C | I | I | C | R | R |
| Temporadas, Eventos Mundiales & 4 Expansiones (Año 1–5) | C | A | C | C | R | R | C | R |
| Escalado de Talento, Proveedores Externos & Auditorías | C | A | C | I | C | R | C | I |

## Índice Jerárquico y Capítulos Oficiales (MDP-01 a MDP-50)

### Parte I — Visión Ejecutiva, Alcance, Principios y Gobierno (MDP-01 a MDP-08)

#### MDP-01. Visión ejecutiva del desarrollo
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Transformar el cuerpo normativo completo de PROJECT ESTRECHO (Rangos 1–8 aprobados) en una máquina de ejecución predecible, medible y multiplataforma.
- Alinear a dirección general, ingeniería, arte, narrativa, audio, QA y Live Ops bajo una sola hoja de ruta comercial desde el Día 1 de producción hasta el Año 5+.

**Metodología:**
- Gestión ejecutiva por puertas de validación empírica (Stage-Gate) combinada con sprints iterativos quincenales orientados a build jugable.
- Separación estricta entre autoridad de diseño/canon (Biblias) y autoridad de secuencia/riesgo/capacidad (MDP).

**Procesos:**
- Inicio formal de desarrollo tras la aprobación de PE-SM-1.0 en PE-MI-1.0 (cierre de fase de definición).
- Revisión ejecutiva mensual del Health Check (alcance, burn-down de riesgos, calidad técnica, bienestar de equipo y presupuesto).

**Entregables:**
- Carta ejecutiva de lanzamiento de producción (Production Kickoff Charter) firmada por los 6 directores.
- Tablero maestro de control ejecutivo conectado al backlog real y pipeline CI.

**Responsables:** Executive Producer (A), Studio Director (R), Creative Director (C), CTO (C)

**Criterios de Aceptación:**
- 100 % de los líderes de disciplina confirman disponibilidad de recursos y comprensión de las fronteras entre Biblias y MDP.
- Cero ambigüedad sobre la plataforma target (PC, Tablet, Móvil) y la economía ética anti-P2W desde la primera build.

**Riesgos:** Desalineación temprana entre ambición creativa AAA y velocidad real de producción si los departamentos ejecutan en silos.

**Mitigaciones:** Ritual semanal de sincronización de directores (Creative + Tech + Prod + QA) usando únicamente métricas de build real y no diapositivas teóricas.

**Métricas:**
- 100% cobertura de áreas con objetivos trimestrales trazados
- Desviación de visión creativa frente a PE-GDB-1.0 = 0

**Dependencias:** Aprobación total de PE-MI-1.0 Rangos 1–8, Disponibilidad presupuestaria de fase Preprod/VS

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-GDB-1.0, PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-02, MDP-05, MDP-06, MDP-13

```text
[BIBLIAS APROBADAS PE-MI-1.0 (1..8)]
                │  (Qué, Cómo técnico, Estética, Canon, Sonido, Reglas)
                ▼
     [MASTER DEVELOPMENT PLAN PE-MDP-1.0]
                │  (Secuencia, Épicas, CI/CD, Gates, Métricas, Escalado)
                ▼
  [VS → ALPHA → BETA → RC → GOLD MASTER → LIVE 5Y+]
```

#### MDP-02. Objetivos del Master Development Plan
**Responsable:** Executive Producer & Head of Production

**Objetivos:**
- Traducir cada requisito aprobado en unidades de trabajo ejecutables con fecha, propietario, criterio de aceptación y relación de dependencia.
- Eliminar la improvisación durante el escalado garantizando predictibilidad financiera, estabilidad de memoria móvil y sostenibilidad humana.

**Metodología:**
- Descomposición jerárquica Top-Down: Pilar de Biblia → Épica Ejecutiva → Capacidad de Sistema → Historia de Usuario verificable.
- Validación por hitos cerrados con presupuestos explícitos de deuda técnica máxima tolerada.

**Procesos:**
- Mapeo semestral del estado de cumplimiento de las 10 Biblias dentro del registro operativo del MDP.
- Revisión obligatoria de objetivos del MDP antes de abrir cualquier nueva fase o contratar proveedores externos.

**Entregables:**
- Matriz viva de objetivos cuantificables por fase (Fase 1 a Fase 7).
- Contrato operativo de SLAs internos entre departamentos productores y consumidores.

**Responsables:** Head of Production (R), Executive Producer (A), Development Director (R)

**Criterios de Aceptación:**
- Todo objetivo del MDP posee una métrica booleana o numérica verificable de salida.
- Cero objetivos que contradigan o dupliquen definiciones de PE-PR-1.0 o PE-QA-1.0.

**Riesgos:** Convertir el MDP en un documento estático decorativo desconectado de Jira/Linear y del repositorio real.

**Mitigaciones:** Vincular cada ID de épica e hito del MDP a los queries automáticos del tracker de producción y reportes semanales.

**Métricas:**
- 100% de épicas activas vinculadas a objetivo MDP
- Desviación de hito < 10% sin alerta temprana

**Dependencias:** MDP-01, Herramienta única de seguimiento de proyecto

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-01, MDP-03, MDP-09, MDP-40

#### MDP-03. Alcance del desarrollo
**Responsable:** Creative Director & Head of Production

**Objetivos:**
- Delimitación exacta de qué entra en Lanzamiento 1.0 (v1.0), qué corresponde a Temporadas/Eventos Año 1 y qué queda reservado para las 4 Expansiones.
- Blindar al equipo contra el scope creep protegiendo la calidad sobre la cantidad de contenido.

**Metodología:**
- Matriz In-Scope / Deferred / Out-of-Scope vinculada directamente al catálogo de DataManager (29 tablas actuales + catálogos de contenido).
- Regla de intercambio equivalente: ninguna feature nueva entra a v1.0 sin retirar otra de esfuerzo igual o mayor aprobada por Comité.

**Procesos:**
- Control semanal de alcance en Comité Táctico de Producción (Development Director + Game Director + Tech Director).
- Congelación progresiva de alcance en Feature Freeze (Alpha) y Content Freeze (Beta).

**Entregables:**
- Baseline Scope Sheet v1.0: 8 sectores (3200x3200m), 20 gestores núcleo, 7 facciones, 50 misiones principales, 3 plataformas, 5 emisoras radio, 10 categorías cosméticas anti-P2W.
- Lista oficial de diferidos post-lanzamiento (Expansiones Gibraltar, Aeropuerto, Islas del Estrecho y La Sierra).

**Responsables:** Head of Production (R), Creative Director (A), Executive Producer (A)

**Criterios de Aceptación:**
- Todos los entregables de v1.0 tienen asignado un presupuesto de persona-mes y una ventana de integración.
- Cero mecánicas pay-to-win o loot boxes opacas en ninguna tabla de alcance.

**Riesgos:** Inflación silenciosa de misiones secundarias o variantes de armas que rompan el calendario hacia Gold Master.

**Mitigaciones:** Aplicar corte disciplinado en Fase Alpha priorizando profundidad de los 8 biomas y solidez del combate/supervivencia.

**Métricas:**
- Variación de alcance post-VS <= 5%
- 100% cumplimiento de lista anti-P2W de PE-LO-1.2.5

**Dependencias:** PE-GDB-1.0, PE-NB-1.0 (M-01..M-50), PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-NB-1.0, PE-LO-1.2.5, PE-PR-1.0

**Referencias Cruzadas:** MDP-04, MDP-12, MDP-26, MDP-32

#### MDP-04. Supuestos y restricciones
**Responsable:** CTO & Executive Producer

**Objetivos:**
- Hacer explícitas las restricciones tecnológicas, económicas, legales y humanas bajo las cuales se ejecuta PROJECT ESTRECHO.
- Convertir los límites multiplataforma (PC, Tablets, Móviles de gama media) en restricciones duras de diseño desde el primer sprint.

**Metodología:**
- Gestión basada en presupuestos fijos (Hard Budgets): memoria RAM/VRAM, tamaño de descarga inicial, ancho de banda de red y horas laborales sin crunch.
- Validación temprana de supuestos de riesgo alto mediante picos técnicos (Spikes) previos al Vertical Slice.

**Procesos:**
- Auditoría trimestral de supuestos críticos (coste de servidores cloud, licencias de terceros, disponibilidad de dispositivos de prueba).
- Activación automática de contingencia si un supuesto (ej. rendimiento WebGL/iOS shader) falla en laboratorio.

**Entregables:**
- Registro de Restricciones Duras Multiplataforma (remitido a PE-TB-1.0 para especificaciones de bytes y FPS).
- Supuestos financieros y de capacidad operativa anual sin horas extra estructurales (alineado a PE-PR-1.0 y PE-SM-1.0).

**Responsables:** CTO (R), Executive Producer (A), Studio Director (C)

**Criterios de Aceptación:**
- Todas las decisiones de arquitectura de backlog respetan las restricciones de hardware mínimo móvil sin requerir downgrades destructivos tardíos.
- Cero supuestos ocultos respecto a localización, certificación o hosting autoritativo.

**Riesgos:** Asumir que la optimización para tablet y móvil puede resolverse al final de Beta, provocando rehacer shaders e UI entera.

**Mitigaciones:** Ejecutar builds de dispositivo móvil real desde Fase 1 en cada pull request crítico de renderizado o UI.

**Métricas:**
- 0 violaciones de presupuesto móvil en Alpha
- 100% supuestos críticos revisados por trimestre

**Dependencias:** PE-TB-1.0, PE-AB-1.0, PE-PR-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-AB-1.0, PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-03, MDP-16, MDP-23, MDP-46

#### MDP-05. Principios de ejecución
**Responsable:** Development Director & CTO

**Objetivos:**
- Institucionalizar los 10 principios operativos del MDP en cada ceremonia diaria, revisión de código y aprobación de entregables.
- Impedir atajos técnicos o de contenido ("deuda basura") que pongan en peligro los 5+ años de operación en vivo.

**Metodología:**
- Iteraciones cortas de 2 semanas con incremento verificable en main y prueba automatizada obligatoria.
- Principio "Validar antes de escalar": ningún flujo de 8 regiones se produce en masa hasta validar 1 región completa en Vertical Slice.

**Procesos:**
- Revisión de Definition of Done (DoD) en cada entrega verificando pruebas unitarias, perfilado, trazabilidad documental y cero regresiones.
- Post-mortems sin culpa cuando una iteración incumple criterios de calidad para corregir el proceso.

**Entregables:**
- Checklist operativo de los 10 Principios integrado en plantillas de Pull Request y Jira/Linear.
- Política de tolerancia cero a entregas sin criterios de aceptación verificables.

**Responsables:** Development Director (R), CTO (R), Executive QA Director (C)

**Criterios de Aceptación:**
- Cada épica cerrada presenta evidencia objetiva de verificación antes de escalar al siguiente bloque.
- Ningún hito se marca como completo con excepciones informales verbales.

**Riesgos:** Presión de calendario que empuje a equipos a aceptar workarounds temporales bajo la promesa de "arreglarlo en Beta".

**Mitigaciones:** Autoridad de bloqueo técnico otorgada a CTO, Development Director y QA Lead (Precedencia #2 y #7) frente a entregas incompletas.

**Métricas:**
- % de PRs que cumplen DoD a la primera >= 92%
- Rework rate por fase <= 8%

**Dependencias:** PE-SM-1.0 (Cultura de revisión), PE-QA-1.0

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-TB-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-01, MDP-06, MDP-21, MDP-41

#### MDP-06. Gobierno del desarrollo
**Responsable:** Executive Producer & Studio Director

**Objetivos:**
- Establecer la estructura ejecutiva de toma de decisiones durante producción respetando la jerarquía de Rangos 1–8 del Master Index.
- Definir foros claros, quórum, tiempos máximos de resolución de conflictos y escalado ejecutivo.

**Metodología:**
- Gobernanza en tres niveles: Táctico Diario (Pods/Leads), Operativo Semanal (Core Directors) y Estratégico Mensual / Comité de Revisión.
- Trazabilidad obligatoria mediante ADRs ejecutivos (ADR-MDP) cuando se adoptan compromisos de ejecución mayores.

**Procesos:**
- Sesión Semanal de Desbloqueo Ejecutivo (Triage de dependencias y riesgos críticos < 45 min).
- Escalamiento formal al Comité de Revisión de Biblias si una necesidad técnica o de gameplay exige modificar una Biblia aprobada.

**Entregables:**
- Estatuto del Comité Ejecutivo de Desarrollo con calendario de juntas y matriz de autoridad (RACI).
- Flujo formal de solicitudes de cambio (RFC) conectado a PE-MI-1.0.

**Responsables:** Executive Producer (A), Studio Director (R), Head of Production (R)

**Criterios de Aceptación:**
- Cualquier bloqueo entre dos departamentos se resuelve o escala en <= 48 horas hábiles.
- 100 % de cambios sobre canon cuentan con acta previa del Comité de Revisión de Biblias.

**Riesgos:** Cuellos de botella decisorios en dirección superior o decisiones contradictorias tomadas en pasillos sin registro.

**Mitigaciones:** Delegación clara de decisiones locales a los Tech/Art/Design Leads dentro de los límites de las Biblias y registro escrito obligatorio de acuerdos.

**Métricas:**
- Tiempo medio de resolución de escalados <= 36h
- 100% decisiones mayores registradas en ADR-MDP

**Dependencias:** PE-MI-1.0 (Sección 7), PE-SM-1.0 (Gobernanza)

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-07, MDP-43, MDP-44, MDP-48

#### MDP-07. Organización del proyecto
**Responsable:** Studio Director & Head of Production

**Objetivos:**
- Conectar la estructura corporativa de PE-SM-1.0 con la organización operativa concreta requerida para construir PROJECT ESTRECHO.
- Definir interfases limpias entre Dirección Ejecutiva, Equipos Centrales (Core Tech/Tools), Pods de Contenido y Live Operations.

**Metodología:**
- Topología matricial equilibrada: Disciplinas (calidad y estándares técnicos) × Feature/Content Pods (entrega de valor jugable end-to-end).
- Alineación estricta con las responsabilidades RACI de PE-PR-1.0 y PE-QA-1.0.

**Procesos:**
- Asignación trimestral de capacidad por corriente de valor (Core Engine, Gameplay, Mundo/Arte, Narrativa/Audio, Live Ops/Infra).
- Revisión de carga cognitiva y span of control para evitar sobrecarga de los Leads.

**Entregables:**
- Organigrama de Producción v1.0 con líneas de reporte técnico y de entrega.
- Directorio oficial de propietarios de los 20 ISystem y los 8 sectores del mapa.

**Responsables:** Studio Director (A), Head of Production (R), Executive Producer (C)

**Criterios de Aceptación:**
- Cada uno de los 20 gestores y cada sector del mundo tiene un único Lead Accountable nombrado.
- Cero solapamientos ambiguos entre Ingeniería de Juego y Core Engine/Platform.

**Riesgos:** Doble cadena de mando conflictiva entre Lead de Disciplina y Producer del Pod.

**Mitigaciones:** Regla clara: Disciplina decide el "cómo técnico/estético" y Producción decide el "cuándo y prioridad"; conflictos resueltos en 24h por Development Director.

**Métricas:**
- Ratio Lead:Especialistas entre 1:5 y 1:8
- 0 sistemas huérfanos sin propietario

**Dependencias:** PE-PR-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-06, MDP-08, MDP-35, MDP-50

```text
               [EXECUTIVE PRODUCER & STUDIO DIRECTOR]
         ┌──────────────┼───────────────────────┬──────────────┐
         ▼              ▼                       ▼              ▼
   [CORE TECH &    [CREATIVE &             [CONTENT PODS   [QA, RELEASE &
    PLATFORM]       GAMEPLAY CORE]          WORLD/NAR/AU]  LIVE OPS]
   · Engine/Net    · Combat/Surv/AI        · 8 Sectores    · Cert/Cloud
   · Tools/CI      · Economy/Build         · 50 Misiones   · Canary/24x7
```

#### MDP-08. Estructura de equipos
**Responsable:** Head of Production & Development Director

**Objetivos:**
- Diseñar células multidisciplinares (Pods) autosuficientes capaces de llevar una feature desde diseño técnico hasta verificación QA sin rebotes interminables.
- Definir el tamaño óptimo (6–9 personas), roles clave y protocolos de comunicación de cada Pod.

**Metodología:**
- Pod Architecture orientada a dominio: Pod Núcleo/Red, Pod Combate y Supervivencia, Pod Mundo y Biomas, Pod Narrativa/Misiones/Audio, Pod Economía/LiveOps, Pod QA Automation/Release.
- Embedded QA y Producer asignado dentro de cada Pod desde Pre-Producción.

**Procesos:**
- Ceremonias ágiles ligeras por Pod (Stand-up 15m, Sprint Planning con DoD explícito, Sprint Review sobre build real en dispositivos).
- Sincronización Cross-Pod semanal ("Scrum of Scrums") enfocada exclusivamente en contratos EventBus y dependencias compartidas.

**Entregables:**
- Charter de los 6 Pods Operativos con sus contratos de entrada/salida y calendario de entregas.
- Guía operativa de traspaso de trabajo entre Pods y equipo de Plataforma/Tools.

**Responsables:** Head of Production (R), Development Director (R), Studio Director (A)

**Criterios de Aceptación:**
- Cada Pod puede compilar, probar y validar sus cambios localmente y en CI sin depender de aprobaciones manuales de otro Pod.
- Embedded QA participa en el refinamiento antes de que comience el desarrollo de código.

**Riesgos:** Pods convertidos en mini-estudios aislados que divergen en estándares de UI, nomenclatura o arquitectura EventBus.

**Mitigaciones:** Revisiones de arquitectura cruzada por Core Tech/Art Directors y linters automáticos en CI que validan convenciones únicas.

**Métricas:**
- Tiempo de ciclo Historia -> QA < 5 días
- Dependencias bloqueantes entre Pods < 10% del sprint

**Dependencias:** MDP-07, PE-PR-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-07, MDP-10, MDP-15, MDP-35

### Parte II — Backlog Maestro, Épicas, Roadmap y Riesgos (MDP-09 a MDP-16)

#### MDP-09. Gestión del backlog maestro
**Responsable:** Head of Production & Lead Producers

**Objetivos:**
- Mantener una única fuente de verdad ejecutable (Single Source of Truth) para todo el trabajo pendiente desde Pre-Producción hasta Live Operations.
- Asegurar trazabilidad 100 % bidireccional entre el Backlog Maestro y los capítulos de las Biblias aprobadas.

**Metodología:**
- Taxonomía estricta de cuatro niveles: Iniciativa Estratégica (Fase) → Épica (Capacidad/Sistema) → Historia de Usuario (Incremento jugable) → Subtarea Técnica/Artística.
- Higiene continua (Backlog Grooming semanal) purgando duplicados o ítems huérfanos cada trimestre.

**Procesos:**
- Creación de ítems únicamente mediante plantillas vinculadas a código de Biblia (`[PE-GDB-XX]`, `[PE-TB-XX]`, etc.).
- Congelación y auditoría del Backlog Maestro antes de cada Gate (VS, Alpha, Beta, RC).

**Entregables:**
- Instancia configurada del Backlog Maestro con campos obligatorios de trazabilidad, plataforma afectada y riesgo.
- Política de limpieza y archivado de backlog.

**Responsables:** Head of Production (A), Pod Producers (R), Development Director (C)

**Criterios de Aceptación:**
- 0 % de tareas en sprint activo sin vínculo a Épica y Biblia fuente.
- Estado en tiempo real exportable hacia dashboards de dirección sin edición manual en hojas de cálculo.

**Riesgos:** Backlog inflado con miles de deseos no priorizados ("backlog graveyard") que oculta la ruta crítica real.

**Mitigaciones:** Límite estricto de horizonte detallado (máximo 2 sprints listos en estado Ready) y archivo automático de ítems no aprobados en scope.

**Métricas:**
- Backlog Readiness >= 2 sprints por delante
- Tasa de ítems huérfanos = 0%

**Dependencias:** MDP-03, PE-MI-1.0

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-10, MDP-11, MDP-12, MDP-42

#### MDP-10. Gestión de épicas
**Responsable:** Development Director & Game Director

**Objetivos:**
- Estructurar grandes capacidades jugables y técnicas (ej. Sistema de Vehículos y Barcos, Red Autoritativa, Bioma Puerto del Faro) con dueño único y criterios de salida cerrados.
- Evitar épicas eternas que nunca cierran mediante partición vertical en entregas demostrables.

**Metodología:**
- Diseño de épicas bajo patrón "Vertical Increment" (punta a punta incluyendo datos en DataManager, UI, audio Wwise, guardado ISaveable y test automatizado).
- Capacidad máxima por épica: <= 6–8 semanas; si excede, se divide en Épica v1 (Núcleo) y Épica v2 (Escalado).

**Procesos:**
- Kickoff formal de Épica (Epic Brief de 1 página validando alineación con Biblias y presupuestos de memoria/CPU).
- Cierre de Épica mediante demostración en vivo (Playable Review) en las tres plataformas objetivo.

**Entregables:**
- Catálogo Maestro de Épicas v1.0 cubriendo los 20 gestores, 8 regiones, 50 misiones y servicios Live Ops.
- Plantilla de Epic Brief y Epic Sign-Off.

**Responsables:** Development Director (A), Pod Leads (R), Game Director (C), QA Lead (C)

**Criterios de Aceptación:**
- Ninguna épica se declara completa sin incluir su cobertura en DataManager, guardado/carga y verificación en móvil.
- 100 % de épicas tienen dependencias entrantes y salientes mapeadas.

**Riesgos:** Épicas "casi terminadas al 90 %" que ocultan la integración multijugador o la optimización móvil para el final.

**Mitigaciones:** Prohibir el concepto de porcentaje subjetivo; una épica solo pasa de estado tras ejecutar la batería de pruebas definida en su Epic Brief.

**Métricas:**
- Duración media de Épica <= 6 semanas
- % de Épicas cerradas en fecha planificada >= 85%

**Dependencias:** MDP-09, PE-TB-1.0 (Contratos de ISystem)

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-09, MDP-11, MDP-14, MDP-15

#### MDP-11. Gestión de historias de usuario
**Responsable:** Pod Producers & Design/Tech Leads

**Objetivos:**
- Asegurar que cada historia ejecutada en sprint aporta valor comprobable al jugador, al desarrollador o a la infraestructura del juego.
- Eliminar tareas técnicas opacas sin criterio verificable de validación QA.

**Metodología:**
- Criterios INVEST adaptados a videojuegos AAA + formato Given/When/Then para comportamiento esperado en diseño, red y UI.
- Refinamiento obligatorio a tres bandas (Diseño/Arte + Ingeniería + QA) antes de entrar a Sprint.

**Procesos:**
- Definición de DoR (Definition of Ready): referencias de Biblia enlazadas, assets preliminares o placeholders definidos, presupuestos de rendimiento indicados.
- Validación de DoD (Definition of Done): código revisado, tests automáticos verdes, sin regresiones FPS/RAM y validado en build CI por QA.

**Entregables:**
- Estándar oficial de Historias de Usuario de Gameplay, Ingeniería, Arte/Mundo y Live Ops.
- Flujo de estados en tracker (Draft → Ready → In Progress → Code/Asset Review → QA Verify → Done).

**Responsables:** Pod Producers (R), QA Lead (C), Development Director (A)

**Criterios de Aceptación:**
- Ninguna historia entra a sprint sin Criterios de Aceptación explícitos y estimación de complejidad consensuada.
- El rechazo en QA Verify devuelve la historia al mismo sprint para corrección inmediata sin acumular cola.

**Riesgos:** Historias demasiado grandes (> 5 días) que arrastran varios sprints sin integrarse ni poder probarse.

**Mitigaciones:** Regla de corte obligatorio: toda historia estimada > 3 días debe dividirse en sub-incrementos integrables mediante feature flags.

**Métricas:**
- Sprint Completion Rate >= 85%
- Tasa de rechazo QA en primera pasada <= 12%

**Dependencias:** MDP-10, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-09, MDP-10, MDP-21, MDP-42

#### MDP-12. Priorización de funcionalidades
**Responsable:** Executive Producer, Game Director & CTO

**Objetivos:**
- Ordenar la secuencia de construcción maximizando reducción temprana de riesgo y desbloqueo de dependencias críticas.
- Evitar construir contenido cosmético o sistemas secundarios sobre cimientos inestables.

**Metodología:**
- Modelo ponderado PE-WSJF (Risk Reduction + Unblocking Value + Player Core Loop Impact + Architectural Reuse / Effort).
- Regla de Oro de Secuencia: Fase 0/1 Fundación → Vertical Slice Loop Core → Multijugador Autoritativo → Escalado Biomas/Misiones → Live Ops/Tienda Cosmética.

**Procesos:**
- Revisión quincenal de prioridades del Backlog Maestro con participación obligatoria de CTO y Creative Director.
- Bloqueo automático de features cosméticas o eventos estacionales si los sistemas de base (combate, inventario, guardado, red) tienen defectos Sev-1 abiertos.

**Entregables:**
- Fórmula de scoring PE-WSJF calibrada y aplicada al 100 % de las épicas.
- Cola priorizada congelada por ventana de Hito (VS, Alpha, Beta).

**Responsables:** Executive Producer (A), Game Director (R), CTO (R)

**Criterios de Aceptación:**
- Los 4 gestores de Fase 0 y el bucle central de supervivencia/combate tienen prioridad P0 absoluta antes de escalar contenido.
- Toda excepción de prioridad lleva justificación escrita y análisis de impacto en ruta crítica.

**Riesgos:** Priorizar elementos visualmente llamativos para demos internas ("shiny object syndrome") dejando infraestructura de red y guardado para tarde.

**Mitigaciones:** Demos de hito enfocadas en jugabilidad real, estrés multiplataforma y estabilidad técnica, no trailers pre-renderizados.

**Métricas:**
- 100% épicas P0 cerradas antes de iniciar P2
- Cero retrasos en ruta crítica por trabajo P2 no esencial

**Dependencias:** MDP-03, MDP-05, PE-GDB-1.0, PE-TB-1.0

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-TB-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-05, MDP-13, MDP-15, MDP-23

#### MDP-13. Roadmap maestro
**Responsable:** Executive Producer & Head of Production

**Objetivos:**
- Proveer una línea temporal unificada de largo alcance que sincronice las 7 fases de desarrollo desde Mes 1 hasta Año 5+ de Live Operations.
- Alinear los flujos paralelos de Ingeniería, Mundo/Arte, Narrativa, Audio, QA, Certificación y Marketing/Lanzamiento.

**Metodología:**
- Roadmap Dual: Pista de Entrega Base (Preprod → VS → Alpha → Beta → RC → GM → Launch) acoplada con Pista A/B de Live Ops (PE-PR-1.0) desde Beta.
- Búferes explícitos de estabilización (Hardening Sprints) entre cada puerta mayor.

**Procesos:**
- Actualización mensual de proyección probabilística (Monte Carlo sobre velocidad real de sprints) para detectar derivas con >= 8 semanas de antelación.
- Sincronización con calendario comercial y ventanas de certificación de Steam, Apple y Google.

**Entregables:**
- Master Roadmap Visual (Hitos 1–7 + Temporadas Año 1 + 4 Expansiones).
- Proyección trimestral de hitos críticos y buffers de contingencia.

**Responsables:** Executive Producer (A), Head of Production (R), Studio Director (C)

**Criterios de Aceptación:**
- El Roadmap incluye al menos un 15 % de buffer explícito para estabilización y certificación pre-lanzamiento.
- Coincide al 100 % con las ventanas de PE-LO-1.2.5 y PE-PR-1.0.

**Riesgos:** Planificación optimista sin holguras que convierte cualquier fallo de certificación en crunch prohibido.

**Mitigaciones:** Proteger los buffers de estabilización como innegociables; si un módulo se atrasa, se recorta contenido secundario o se ajusta ventana antes de quemar al equipo.

**Métricas:**
- Predictibilidad de hitos >= 90%
- Uso de buffer de estabilización controlado sin afectar Gold Master

**Dependencias:** MDP-03, MDP-12, PE-PR-1.0, PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-LO-1.2.5, PE-SM-1.0

**Referencias Cruzadas:** MDP-14, MDP-23, MDP-31, MDP-50

```text
MES 1-3       MES 4-6       MES 7-14       MES 15-19      MES 20-22     MES 23-24     AÑO 1–5+
[CIMIENTOS] ──▶ [VERT. SLICE] ──▶ [ALPHA] ──▶ [BETA + PTR] ──▶ [RC + CERT] ──▶ [GM + LAUNCH] ──▶ [LIVE + 4 EXP]
   Gate 1          Gate 2         Gate 3         Gate 4           Gate 5          Gate 6          Pista A/B
```

#### MDP-14. Planificación por hitos
**Responsable:** Head of Production & Release Manager

**Objetivos:**
- Definir los contratos formales de entrada, verificación y salida para cada hito mayor del desarrollo.
- Garantizar el principio de que ningún hito se declara cerrado por calendario sino por evidencia objetiva.

**Metodología:**
- Revisión Go/No-Go dirigida por datos (QA Pass Rate, Profiler Metrics, Memory Telemetry, Playtest Feedback) con 5 días de congelación previa al juicio del hito.
- Alineación exacta con los 9 Gates establecidos en PE-PR-1.0.

**Procesos:**
- Emisión del Paquete de Hito (Build etiquetada en 3 plataformas + Reporte QA + Reporte Rendimiento + Lista de Excepciones).
- Votación formal del Comité de Hito: Aprobado / Aprobado Condicional con Plan de Cierre 7d / Rechazado.

**Entregables:**
- Fichas de Hito detalladas para Kernell, VS, Alpha, Beta, RC, Gold Master y cada Temporada/Expansión.
- Actas auditables de cierre de hito.

**Responsables:** Head of Production (R), Executive QA Director (R), Executive Producer (A)

**Criterios de Aceptación:**
- Cero avances a fase siguiente cuando queden criterios bloqueantes de salida sin resolver o sin plan mitigado firmado.
- Todas las builds de hito quedan archivadas de forma inmutable para comparación histórica.

**Riesgos:** Aprobar hitos "en papel" bajo la presión de mostrar progreso a dirección o socios externos.

**Mitigaciones:** Veto explícito del Executive QA Director y CTO ante cualquier criterio técnico o Sev-0 abierto.

**Métricas:**
- 100% hitos con paquete de evidencia archivado
- 0 regresiones no detectadas entre hitos consecutivos

**Dependencias:** MDP-13, PE-PR-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-13, MDP-25, MDP-26, MDP-29

#### MDP-15. Gestión de dependencias
**Responsable:** Development Director & Technical Producers

**Objetivos:**
- Identificar, desacoplar y monitorear todas las dependencias técnicas, artísticas, narrativas y de proveedores que puedan detener la ruta crítica.
- Convertir acoplamientos rígidos en contratos explícitos (EventBus, DataManager, Interfaces C# y Asset Specs).

**Metodología:**
- Matriz viva de dependencias inter-equipos revisada semanalmente en el Scrum of Scrums.
- Uso de interfaces stub y datos mock validados para permitir que UI, Audio y Misiones avancen en paralelo al backend/simulación.

**Procesos:**
- Detección automática de cadenas de bloqueo > 3 días en el tracker de backlog con alerta inmediata al Development Director.
- Revisión previa de dependencias antes de comprometer sprints de cualquier Pod.

**Entregables:**
- Grafo de Ruta Crítica y Dependencias entre los 20 gestores y los Pods de Contenido.
- Protocolo de Stubs y Contratos Anticipados para desbloqueo paralelo.

**Responsables:** Development Director (A), Technical Producers (R), CTO (C)

**Criterios de Aceptación:**
- Todo equipo consumidor dispone de contrato de interfaz congelado >= 2 semanas antes de iniciar su integración.
- Cero bloqueos sorpresivos por falta de herramientas o assets de soporte en sprint activo.

**Riesgos:** Bloqueos en cascada donde Narrativa, Audio y QA quedan parados esperando que Ingeniería termine un sistema base.

**Mitigaciones:** Construir el Vertical Kernel y los schemas de DataManager en Fase 1 de forma prioritaria con validadores de datos independientes.

**Métricas:**
- Tiempo medio de bloqueo por dependencia externa < 48h
- % de sprint perdido por bloqueos < 4%

**Dependencias:** MDP-08, MDP-10, PE-TB-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-08, MDP-10, MDP-19, MDP-43

#### MDP-16. Gestión de riesgos
**Responsable:** Executive Producer, CTO & Head of Production

**Objetivos:**
- Anticipar, cuantificar y mitigar proactivamente los riesgos de ingeniería, rendimiento multiplataforma, seguridad, producción y mercado antes de que se materialicen.
- Integrar el Risk Register operativo con las alertas tempranas de QA, Telemetría y Finanzas.

**Metodología:**
- Matriz Probabilidad × Impacto (1–25) con umbral de intervención obligatoria en score >= 12 y plan B ejecutable pre-acordado.
- Prototipado temprano ("Risk Burn-Down") atacando los 5 riesgos técnicos más altos en Fase 1 y Fase 2.

**Procesos:**
- Revisión quincenal del Top-10 Riesgos Activos asignando un dueño individual y fecha límite de mitigación a cada riesgo.
- Activación automática de Planes de Contingencia ante disparo de indicadores tempranos (KRI).

**Entregables:**
- Registro Ejecutivo de Riesgos v1.0 cubriendo: red autoritativa, memoria móvil 6 GB, streaming 3200x3200m, certificación 3 stores, economía anti-exploit y escalado de equipo.
- Playbooks de activación de contingencias.

**Responsables:** Executive Producer (A), Head of Production (R), CTO (R), QA Director (C)

**Criterios de Aceptación:**
- Ningún riesgo con puntuación >= 15 permanece sin plan de mitigación activo ni propietario nominal.
- Los riesgos de arquitectura mayor se validan empíricamente antes de cerrar el Vertical Slice.

**Riesgos:** Subestimar riesgos compuestos (ej. combinar baja memoria móvil + red multijugador + tormenta Levante simultánea).

**Mitigaciones:** Pruebas combinadas de peor caso ("Worst-Case Stress Scene") ejecutadas automáticamente cada noche en la granja de dispositivos.

**Métricas:**
- Reducción mensual neta de exposición al riesgo >= 10% pre-Beta
- 0 crisis sin plan de contingencia previo

**Dependencias:** MDP-04, PE-MI-1.0 (Risk Register Plan)

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-GDB-1.0 (GDB-42), PE-TB-1.0 (TB-48), PE-AB-1.0 (AB-48), PE-NB-1.0 (NB-46), PE-QA-1.0

**Referencias Cruzadas:** MDP-04, MDP-23, MDP-43, MDP-45

### Parte III — Repositorio, Proyecto Unity, Git, CI/CD y Automatización (MDP-17 a MDP-22)

#### MDP-17. Arquitectura del repositorio
**Responsable:** CTO & Release/Build Engineering Lead

**Objetivos:**
- Organizar el monorepo de PROJECT ESTRECHO para garantizar atomicidad entre código, configuración, schemas, documentación y pipelines sin degradar tiempos de clonado ni build.
- Separar estrictamente fuentes maestras (DCC/Raw Assets) de assets listos para compilación Unity.

**Metodología:**
- Monorepo unificado para código de cliente/servidor compartido, catálogos DataManager, scripts de infraestructura y Biblias Markdown + Git LFS / Artifact Store para binarios pesados.
- Aislamiento de módulos mediante límites claros de carpetas y Assembly Definitions (.asmdef).

**Procesos:**
- Validación automática pre-commit y server-side hooks bloqueando binarios no declarados en `.gitattributes`, secretos o archivos > límite sin LFS.
- Sincronización periódica de repositorios espejo de fuente DCC (.blend/.psd/.wav) en almacenamiento versionado para artistas.

**Entregables:**
- Topología oficial del repositorio (`/Client`, `/Server`, `/Shared`, `/Docs`, `/Tools`, `/Infra`, `/ArtSource_Ref`).
- Política de retención y limpieza de LFS para evitar hinchazón innecesaria.

**Responsables:** CTO (A), Release/Build Lead (R), Technical Art Lead (C)

**Criterios de Aceptación:**
- Un desarrollador nuevo puede clonar, compilar y ejecutar las pruebas unitarias en <= 25 minutos siguiendo el script automatizado de arranque.
- Cero archivos temporales, builds locales o credenciales dentro del historial Git.

**Riesgos:** Corrupción de repo por commits masivos de assets pesados sin LFS o mezcla de dependencias circulares entre cliente y servidor.

**Mitigaciones:** Hooks obligatorios en servidor Git + separación en módulos compartidos estrictamente sin dependencias de UnityEngine en `/Shared`.

**Métricas:**
- Tiempo de clone limpio + checkout <= 15 min
- 0 incidencias de secretos o binarios huérfanos en main

**Dependencias:** PE-TB-1.0, PE-SM-1.0 (Seguridad IP)

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-18, MDP-19, MDP-20, MDP-37

```text
/project-estrecho-monorepo
 ├── /Shared        (Lógica pura C# determinista, contratos EventBus, DataManager Schemas)
 ├── /ClientUnity   (Unity 6 LTS: Presentation, Input, Audio, VFX, Platform Adapters)
 ├── /ServerAuth    (Headless Simulation Authority, Anti-Cheat Validation, Matchmaking)
 ├── /Tools         (Validadores DataManager, Asset Auditors, Build & Upload CLIs)
 ├── /Docs          (PE-MI-1.0, Biblias 1–8 y PE-MDP-1.0 en Markdown sincronizado)
 └── /Infra         (IaC Terraform/Helm, CI Pipelines, Canary Rings Config)
```

#### MDP-18. Arquitectura del proyecto Unity
**Responsable:** CTO & Technical Director

**Objetivos:**
- Traducir la arquitectura desacoplada de PE-TB-1.0 en la estructura concreta de ensamblados (.asmdef), escenas aditivas Addressables y prefabs en Unity 6 LTS.
- Mantener tiempos de recompilación de dominio inferiores a 6 segundos y separación limpia entre lógica de dominio y vista.

**Metodología:**
- Aislamiento estricto por Assembly Definitions reflejando las 4 fases de inicialización (`Foundation`, `Platform`, `Simulation`, `Domain`) y capa `Presentation`.
- Escenas divididas por funcionalidad: `Boot_Persistent`, `UI_Shell`, `World_StreamSector_01..08` bajo carga asíncrona por Addressables.

**Procesos:**
- Prohibición de referencias cruzadas no autorizadas detectada automáticamente mediante analizador Roslyn y chequeo de `.asmdef`.
- Regla de escena limpia: ningún desarrollador trabaja directamente sobre la escena maestra bloqueando a otros; todo cambio ocurre en sub-prefabs y sub-escenas aditivas.

**Entregables:**
- Esqueleto Unity 6 LTS configurado con URP profiles para PC High, Tablet Balanced y Mobile Perf.
- Guía de ensamblado y carga aditiva conectada a `ServiceRegistry` y `EventManager`.

**Responsables:** Technical Director (A), CTO (R), Lead Client Engineer (R)

**Criterios de Aceptación:**
- 100 % de los 20 gestores viven en módulos testables en EditMode sin requerir Play Mode para lógica pura.
- Cero errores de duplicación de assets entre bundles de Addressables.

**Riesgos:** Monolito de escena o árbol de dependencias circular que dispare tiempos de compilación y conflictos de merge en `.unity`.

**Mitigaciones:** Inyección por contratos, uso exclusivo de Prefab Variants y partición geográfica por cuadrantes de 400x400m.

**Métricas:**
- Recompilación incremental C# <= 6s
- Tiempo de entrada a Play Mode <= 3s en Editor

**Dependencias:** MDP-17, PE-TB-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-AB-1.0, PE-AU-1.0

**Referencias Cruzadas:** MDP-17, MDP-19, MDP-22, MDP-37

#### MDP-19. Pipeline de integración
**Responsable:** Technical Art Lead & Pipeline Engineer

**Objetivos:**
- Automatizar el flujo desde herramienta origen (Blender, Substance, Wwise, Ink/JSON narrativo, DataManager) hasta el paquete ejecutable sin intervención manual propensa a error.
- Rechazar en origen cualquier activo que viole límites de polígonos, textura, loudness LUFS o esquema de datos.

**Metodología:**
- AssetPostprocessor estricto en Unity + validadores CLI ejecutados tanto en estación local como en servidor CI.
- Separación entre zona `Staging/Raw` y zona `Production/Verified`.

**Procesos:**
- Validación automática al importar: LODs generados, compresión ASTC/BC7 por plataforma, normalización de loudness Wwise y validación de IDs en DataManager.
- Promoción diaria del puente narrativo/localización verificando cero claves faltantes o etiquetas rotas.

**Entregables:**
- Suite de Asset Auditors (`PE_AssetValidator`) para mallas, materiales, audio, UI y tablas JSON.
- Canal automatizado de ingestión desde DCC hacia Unity Addressables.

**Responsables:** Technical Art Lead (R), Pipeline Engineer (R), CTO (A)

**Criterios de Aceptación:**
- Cero texturas sin mipmaps o formatos sin comprimir en builds de Android/iOS.
- 100 % de cambios en tablas de catálogo pasan validación referencial antes de fusionarse a `develop`.

**Riesgos:** Activos pesados o mal configurados introducidos directamente en escenas que disparan el tamaño del APK/IPA o causan OOM.

**Mitigaciones:** Budget Gate automático que falla el check de Pull Request si un bundle excede su cuota de tamaño o memoria.

**Métricas:**
- 0 assets no conformes en rama main
- Reducción > 75% de errores manuales de importación

**Dependencias:** MDP-17, MDP-18, PE-AB-1.0, PE-AU-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-AB-1.0, PE-AU-1.0, PE-NB-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-18, MDP-21, MDP-22, MDP-37

#### MDP-20. Estrategia de ramas (Git)
**Responsable:** Release/Build Lead & CTO

**Objetivos:**
- Garantizar que `main` sea siempre desplegable y estable, permitiendo trabajo paralelo de 6 Pods sin regresiones ni bloqueos de merge.
- Mantener trazabilidad exacta entre cada build entregada, su etiqueta semántica y su commit SHA.

**Metodología:**
- Modelo Trunk-Aligned Short-Lived Branches: `main` (siempre verde / release-ready), `develop` (integración continua diaria), `feature/*` (< 5 días detrás de feature flags), `release/X.Y` (estabilización RC/Hotfix) y `hotfix/*`.
- Política estricta de squash/rebase limpio y prohibición de commits directos a `main` o `release/*`.

**Procesos:**
- Pull Request obligatorio con >= 2 revisores (Peer de Disciplina + Propietario del módulo o Tech Lead) + checks CI verdes.
- Cherry-pick disciplinado de fixes críticos desde `release/*` de vuelta a `develop`/`main` para no perder parches.

**Entregables:**
- Política de Ramas Git y Reglas de Protección configuradas en el servidor Git.
- Esquema de etiquetas `vMAJOR.MINOR.PATCH-build.N`.

**Responsables:** Release/Build Lead (R), CTO (A), Pod Tech Leads (C)

**Criterios de Aceptación:**
- Vida media de ramas `feature/*` <= 5 días hábiles.
- 100 % de builds de certificación salen exclusivamente desde ramas `release/*` etiquetadas y firmadas.

**Riesgos:** Ramas de larga duración ("long-lived branches") que acumulan conflictos imposibles al fusionar para hitos.

**Mitigaciones:** Uso obligatorio de `FeatureFlags` en código para integrar trabajo parcial seguro diariamente sin exponerlo al jugador.

**Métricas:**
- Vida media de PR < 24h
- Frecuencia de conflictos destructivos de merge < 1 por mes

**Dependencias:** MDP-17, PE-PR-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-17, MDP-21, MDP-28, MDP-29

```text
feature/* (<= 5d, Feature Flag) ──PR + CI──▶ develop (Nightly Multiplataforma)
                                                  │
                                           Promotion Gate
                                                  ▼
hotfix/* ──PR Urgente──▶ release/vX.Y ──Tag──▶ main (SIEMPRE VERDE · Gold/Live)
```

#### MDP-21. Integración continua
**Responsable:** DevOps / Build Engineering Lead & QA Engineering Lead

**Objetivos:**
- Detectar cualquier rotura de compilación, lógica, red, contrato DataManager o presupuesto móvil en minutos tras cada cambio.
- Producir instaladores verificados diariamente para PC, iOS, Android y Servidor Autoritativo sin intervención manual.

**Metodología:**
- Pipeline CI escalonado en 3 anillos: Anillo PR Rápido (< 15 min: lint, unit tests, schema check), Anillo Merge Horario (< 45 min: player build smoke + server auth test) y Anillo Nocturno (Full IL2CPP Android/iOS + Soak + Device Farm Profiling).
- Regla "Red Build Stop-The-Line": reparar `develop` roto tiene prioridad P0 sobre cualquier nueva feature.

**Procesos:**
- Ejecución automática en granja física de dispositivos reales (PC Mid, iPad, Android Mid 6GB) capturando FPS, pico RAM y temperatura.
- Notificación instantánea al autor del commit responsable ante cualquier fallo de build o regresión > 5% en frame-time.

**Entregables:**
- Workflows declarativos de CI/CD versionados en `/Infra`.
- Repositorio de artefactos con retención de los últimos 30 días de builds nocturnas y archivo perpetuo de builds de hito.

**Responsables:** DevOps/Build Lead (R), QA Engineering Lead (R), CTO (A)

**Criterios de Aceptación:**
- Tasa de éxito de build diaria >= 95 % en ventana activa de desarrollo.
- Tiempo de feedback de PR <= 15 minutos en el 95 % de ejecuciones.

**Riesgos:** Cola de builds saturada en cierres de sprint o pruebas inestables ("flaky tests") ignoradas por el equipo.

**Mitigaciones:** Cache distribuida de Unity Library/ShaderCache, ejecución paralela en nodos dedicados y cuarentena inmediata de tests flaky (< 24h fix).

**Métricas:**
- Green Build Rate >= 95%
- PR CI Feedback p95 <= 15m
- Flaky test rate < 1%

**Dependencias:** MDP-17, MDP-20, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-19, MDP-20, MDP-22, MDP-41

#### MDP-22. Automatización del desarrollo
**Responsable:** Tools Lead & QA Engineering Lead

**Objetivos:**
- Multiplicar la productividad de diseño, arte, narrativa y QA eliminando tareas repetitivas propensas a error humano.
- Construir herramientas internas que validen automáticamente la coherencia contra las Biblias aprobadas.

**Metodología:**
- Inversión continua del 10–12 % de la capacidad de ingeniería en Tools & Automation desde Mes 1.
- Bots de juego automatizados (Headless Bot Farm) capaces de recorrer el mapa de 3200x3200m probando colisiones, economía y misiones cada noche.

**Procesos:**
- Generación automatizada de compilados de localización, tablas de balanceo verificadas y capturas de regresión visual por bioma.
- Simuladores headless de comercio P2P y combate para validar paridad anti-P2W y detectar exploits en segundos.

**Entregables:**
- Unity Editor Toolset (`EstrechoStudioTools`): Inspector de EventBus, Validador de Misiones M-01..M-50, Perfilador de Streaming por cuadrante.
- Bot Farm de pruebas nocturnas y generador automático de notas de build.

**Responsables:** Tools Lead (R), QA Engineering Lead (R), CTO (A)

**Criterios de Aceptación:**
- 100 % de los validadores de esquema y economía corren tanto con un clic en el editor como en CI.
- La cobertura de smoke test automatizado cubre boot, guardado, inventario, combate, vehículo y servidor autoritativo en cada build.

**Riesgos:** Desperdiciar horas de ingenieros sénior en tareas manuales de empaquetado, inspección visual repetitiva o caza de null-refs.

**Mitigaciones:** Backlog dedicado de productividad interna priorizado mensualmente junto a los Leads de Arte, Narrativa y Diseño.

**Métricas:**
- Horas semanales ahorradas por automatización medidas trimestralmente
- Cobertura smoke automatizada = 100% sistemas core

**Dependencias:** MDP-18, MDP-19, PE-TB-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-19, MDP-21, MDP-38, MDP-41

### Parte IV — Vertical Slice, Alpha, Beta, RC, Gold Master y Lanzamiento (MDP-23 a MDP-30)

#### MDP-23. Definición del Vertical Slice
**Responsable:** Creative Director, Development Director & CTO

**Objetivos:**
- Establecer el alcance exacto de la porción representativa de PROJECT ESTRECHO que demuestra calidad comercial final en todos sus pilares antes de escalar al mundo entero.
- Probar que el juego resulta divertido, estable, reconocible al oído y visualmente fiel a PE-AB-1.0 en PC, Tablet y Móvil.

**Metodología:**
- Selección geográfica estratégica: Sector 01 — Costa Brava Norte y Puerto del Faro (800x800m contiguos con costa, puerto, ruinas urbanas y camino rural).
- Construcción con calidad de producción definitiva y sistemas 100 % parametrizados para reutilización inmediata en Alpha.

**Procesos:**
- Integración progresiva en 3 sub-hitos internos (VS-1 Mecánicas Grises, VS-2 Arte/Audio/Narrativa Integrados, VS-3 Pulido y Perfilado Multiplataforma).
- Prohibición de "código desechable de demo": cualquier hack temporal queda bloqueado en PR.

**Entregables:**
- Build Vertical Slice de 45–60 minutos de sesión continua con 1 misión de historia Acto I, 1 encuentro de facción, ciclo día/noche, clima Levante, 1 vehículo, refugio base y emisora 144.8 MHz.
- Kit modular reutilizable de arquitectura mediterránea y vegetación costera.

**Responsables:** Creative Director (A), Development Director (R), CTO (R)

**Criterios de Aceptación:**
- La experiencia en Sector 01 refleja fielmente la identidad visual, sonora y jugable definitiva aprobada en las Biblias.
- Todo módulo desarrollado en VS se reutiliza directamente sin reescritura para los Sectores 02–08.

**Riesgos:** Convertir el Vertical Slice en un escaparate falso lleno de scripts manuales irrepetibles que luego obligan a empezar de cero en Alpha.

**Mitigaciones:** Auditoría arquitectónica al cierre de VS exigiendo que toda lógica use EventBus y tablas reales de DataManager.

**Métricas:**
- Reutilización de código y pipelines del VS en Alpha >= 90%
- Duración de sesión estable sin reinicios >= 60 min

**Dependencias:** Fase 1 cerrada, PE-GDB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0

**Referencias Cruzadas:** MDP-24, MDP-25, MDP-26, MDP-49

#### MDP-24. Objetivos del Vertical Slice
**Responsable:** Creative Director & CTO

**Objetivos:**
- Validar de forma conjunta los cuatro grandes ejes de riesgo del proyecto antes de escalar el equipo: diversión del loop central, identidad mediterránea/sonora, viabilidad técnica móvil y velocidad real de producción.
- Calibrar con datos reales el coste en persona-mes necesario para producir los 7 sectores restantes.

**Metodología:**
- Medición objetiva de flujo de producción durante el VS (horas reales por km², por misión y por vehículo) para recalibrar el cronograma de Alpha.
- Pruebas ciegas de usabilidad y audio ("test de los 5 minutos sin pantalla" de PE-SIM-1.0) con jugadores internos y externos bajo NDA.

**Procesos:**
- Sesiones semanales de Playtest Instrumentado recogiendo mapas de calor, mortalidad, claridad de objetivos HUD y comprensión narrativa.
- Análisis de telemetría de rendimiento térmico tras 45 min continuos en smartphone y tablet.

**Entregables:**
- Informe de Validación de Pilares (Gameplay, Arte, Audio, Red, Coste de Producción).
- Modelo calibrado de capacidad de producción para Alpha.

**Responsables:** Creative Director (R), CTO (R), Head of Production (R), Executive Producer (A)

**Criterios de Aceptación:**
- El núcleo de combate, supervivencia y exploración alcanza >= 80 % de valoración positiva en claridad y sensación de control.
- Las métricas de coste de producción validan que Alpha/Beta son realizables sin crunch.

**Riesgos:** Pasar por alto fallos de sensación de juego ("game feel") asumiendo que añadir más contenido los resolverá.

**Mitigaciones:** Si el loop de 45 min del VS no engancha ni cumple estándares, no se abre Alpha; se itera el VS hasta alcanzar la barra AAA.

**Métricas:**
- Time-to-First-Fun <= 4 minutos desde inicio
- Throttling térmico en móvil 45m = 0 caídas bajo 28 FPS

**Dependencias:** MDP-23, PE-GDB-1.0, PE-SIM-1.0

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-SIM-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-23, MDP-25, MDP-13, MDP-35

#### MDP-25. Criterios de aceptación del Vertical Slice
**Responsable:** Executive QA Director & Comité de Hito

**Objetivos:**
- Definir la puerta binaria Go/No-Go que separa la validación inicial del escalado masivo de producción en Alpha.
- Impedir avances prematuros con problemas arquitectónicos o de rendimiento ocultos.

**Metodología:**
- Checklist contractual de 25 puntos verificados en PC, iPad y Móvil Android/iOS sobre build limpia salida de CI.
- Revisión presencial de 90 minutos jugando en vivo (sin videos editados) frente a los 6 directores ejecutivos.

**Procesos:**
- Auditoría previa de QA 5 días antes de la revisión ejecutiva cerrando la rama candidato del VS.
- Emisión de veredicto formal por escrito: Paso limpio / Iteración de ajuste 2 semanas / Pivote técnico.

**Entregables:**
- Vertical Slice Acceptance Scorecard firmado por Executive Producer, CTO, Creative Director y Executive QA Director.
- Snapshot inmutable del repositorio y artefactos del VS como referencia de calidad.

**Responsables:** Executive QA Director (R), CTO (R), Executive Producer (A)

**Criterios de Aceptación:**
- 0 bugs Sev-0; rendimiento p95 >= 60 FPS PC / >= 30 FPS Móvil; consumo RAM dentro del techo de PE-TB-1.0.
- Guardado/carga intacto entre sesiones, ciclo climático Levante funcional, mezcla sonora de 10 buses operativa y cero placeholders feos en la zona VS.

**Riesgos:** Flexibilizar los criterios de aceptación para "cumplir el trimestre" arrastrando deuda al escalado de 8 sectores.

**Mitigaciones:** Derecho de veto explícito del CTO y QA Director reconocido en PE-MI-1.0 (Precedencia #2 y #7).

**Métricas:**
- 100% ítems obligatorios del Scorecard en verde
- 0 Sev-0 en sesión continua de 2h en 3 plataformas

**Dependencias:** MDP-23, MDP-24, PE-TB-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-AB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-14, MDP-23, MDP-24, MDP-26

#### MDP-26. Plan de producción Alpha
**Responsable:** Head of Production & Development Director

**Objetivos:**
- Alcanzar el estado Feature Complete implementando el 100 % de los 20 gestores del núcleo, el mapa completo de 3200x3200m (8 sectores) en calidad Blockout/Greybox-Plus y todas las mecánicas jugables.
- Conectar las 50 misiones principales (`M-01`..`M-50`), las 7 facciones y los 8 eventos mundiales de extremo a extremo.

**Metodología:**
- Producción paralela en trenes de contenido (World Pods × Mission Pods × System Engineering) tras habilitar la línea de montaje validada en VS.
- Entregas quincenales con integración obligatoria del mundo completo en el servidor autoritativo.

**Procesos:**
- Tres sub-puertas de Alpha: Alpha-1 (8 Sectores Streamables + 20 Sistemas), Alpha-2 (50 Misiones jugables de principio a fin), Alpha-3 (Feature Freeze + Red 32 jugadores + LiveOpsManager cableado).
- Congelación formal de nuevas mecánicas al cierre de Alpha (Feature Freeze).

**Entregables:**
- Alpha Feature Complete Build jugable de inicio a fin de campaña y bucle libre en PC, Tablet y Móvil.
- Validación completa de flujo de economía CR/FL, Mercado Global 5% y tienda anti-P2W.

**Responsables:** Head of Production (R), Development Director (R), Executive Producer (A)

**Criterios de Aceptación:**
- 100 % de las mecánicas de PE-GDB-1.0 implementadas e integradas; cero sistemas principales pendientes para Beta.
- Todas las misiones completables de `M-01` a `M-50` aunque usen arte provisional de bloqueo o voces TTS/scratch.

**Riesgos:** Entrar en Beta con mecánicas sin terminar o con regiones del mapa inconexas que rompan la progresión y el balanceo.

**Mitigaciones:** Feature Freeze estricto al cierre de Alpha: cualquier mecánica incompleta se recorta o se pospone a Temporada post-lanzamiento.

**Métricas:**
- 100% cobertura de los 20 ISystem y 50 misiones completables
- Soak test multijugador 12h estable

**Dependencias:** Gate Vertical Slice firmado, PE-GDB-1.0, PE-NB-1.0, PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-TB-1.0, PE-NB-1.0, PE-PR-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-25, MDP-27, MDP-35, MDP-36

#### MDP-27. Plan de producción Beta
**Responsable:** Art Director, Audio Director, QA Director & Head of Production

**Objetivos:**
- Cerrar el estado Content Complete: sustituir el 100 % de placeholders por arte final mediterráneo PBR, iluminación optimizada, VFX climáticos, doblaje VO definitivo, 5 emisoras de radio y localización completa.
- Ejecutar Pruebas Públicas PTR (Public Test Realm) para validar servidores autoritativos, latencia real y economía sin P2W.

**Metodología:**
- Lock progresivo por sector y capítulo narrativo (Sector Content Lock) evitando reabrir zonas ya pulidas salvo defectos Sev-0/Sev-1.
- Ciclos rápidos de optimización con foco en GPU, draw calls, memoria móvil, subtítulos y accesibilidad.

**Procesos:**
- Cierre secuencial: Beta-1 (100 % Arte + Iluminación + Audio), Beta-2 (Localización + Accesibilidad + Pase Temporada 1), Beta-3 (PTR Abierto + Balanceo + Content Freeze).
- Ejecución diaria del Playthrough Completo (End-to-End Campaign Run) por el equipo de QA.

**Entregables:**
- Beta Content Complete Build sin assets temporales, lista para estabilización RC.
- Informe estadístico PTR (retención, balance de recetas/créditos, mapas de fallos y estabilidad de servidor).

**Responsables:** Head of Production (R), Art/Audio/Narrative Directors (R), Executive QA Director (C)

**Criterios de Aceptación:**
- Content Freeze cumplido: 0 % placeholders visuales, sonoros o de texto en cualquier plataforma.
- 0 bugs Sev-0 y curva descendente consolidada de bugs Sev-1 durante 3 semanas consecutivas.

**Riesgos:** Llegar a Beta realizando cambios continuos de guion o geometría que invalidan sesiones de doblaje VO y pases de iluminación.

**Mitigaciones:** Congelación firme de diálogos y layout geométrico antes de grabar VO final; toda alteración posterior requiere autorización del Comité.

**Métricas:**
- Crash-free rate en PTR >= 99.3%
- 100% textos verificados sin truncamiento en móvil/tablet

**Dependencias:** Alpha Feature Freeze aprobado, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-26, MDP-28, MDP-41, MDP-46

#### MDP-28. Plan Release Candidate
**Responsable:** Release Manager & Executive QA Director

**Objetivos:**
- Estabilizar el código final bajo Code Freeze absoluto preparando las builds candidatas que se presentarán a certificación de tiendas.
- Eliminar todos los defectos bloqueantes y validar la integridad de actualización, seguridad anti-cheat y privacidad.

**Metodología:**
- Gestión estricta de War Room / Bug Triage Diario: solo entran cambios quirúrgicos para Sev-0 o Sev-1 con revisión obligatoria de dos ingenieros sénior y test de regresión dirigido.
- Aislamiento de la rama `release/1.0` protegida contra merges rutinarios.

**Procesos:**
- Generación de candidatos `RC-1`, `RC-2`... con regresión completa multiplataforma de 72 horas por candidato.
- Validación de compatibilidad de datos guardados (Save Migration & Integrity) entre versiones PTR/RC y v1.0.

**Entregables:**
- Candidatos Release Candidate firmados criptográficamente y listos para envío a certificación Steam, App Store y Google Play.
- Paquete de Evidencia de Estabilidad (Zero-Blocker Sign-Off Sheet).

**Responsables:** Release Manager (R), Executive QA Director (R), CTO (A)

**Criterios de Aceptación:**
- 0 bugs Sev-0 abiertos y 0 regresiones conocidas en flujo crítico de partida, comercio P2P, tienda cosmética o multijugador.
- 100 % de pruebas de cumplimiento de tiendas superadas en pre-certificación interna.

**Riesgos:** Síndrome del "último arreglo inocente" que introduce un bug crítico horas antes de enviar a certificación.

**Mitigaciones:** Periodo mínimo obligatorio de 72 horas de "Bake Time" sin commits tras el último fix antes de declarar el candidato apto para certificación.

**Métricas:**
- Reapertura de bugs fijados < 2%
- Bake Time sin Sev-0 >= 72h antes de envío

**Dependencias:** Beta Content Freeze, PE-QA-1.0 (Matrices PC/Tablet/Móvil y Certificación)

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-27, MDP-29, MDP-46, MDP-20

#### MDP-29. Plan Gold Master
**Responsable:** Executive Producer, CTO & Release Manager

**Objetivos:**
- Declarar, firmar y preservar el artefacto binario oficial Gold Master v1.0 aprobado por las tres plataformas sin alteración posterior.
- Preparar limpiamente el Day-One Patch de ajuste fino y transferir el control operativo al equipo de Lanzamiento Mundial.

**Metodología:**
- Inmutabilidad criptográfica: el build Gold Master se sella con hashes SHA-256 en almacenamiento WORM (Write-Once-Read-Many) junto a símbolos de depuración (PDB/dSYM).
- Separación neta entre el disco/paquete maestro Gold Master y el paquete incremental Day-One (v1.0.1) gestionado bajo las mismas reglas de RC.

**Procesos:**
- Ceremonia formal de Firma de Gold Master tras recibir el visto bueno de certificación de Steam, Apple y Google.
- Verificación de reproducibilidad del build de símbolos para garantizar análisis de crash dumps reales tras lanzamiento.

**Entregables:**
- Master Build v1.0 archivada + símbolos de depuración indexados + paquete Day-One verificado.
- Certificado interno de cierre de producción base y activación de transición a Live Ops.

**Responsables:** Release Manager (R), CTO (R), Executive Producer (A)

**Criterios de Aceptación:**
- Aprobación oficial emitida en las 3 tiendas objetivo sin exenciones pendientes.
- Descanso compensatorio programado para todo el equipo de desarrollo antes de la ventana de lanzamiento (política anti-burnout de PE-SM-1.0).

**Riesgos:** Pérdida de símbolos de compilación (impidiendo diagnosticar crashes en producción) o desalineación de versiones entre servidor y cliente.

**Mitigaciones:** Verificación automática en CI de subida de símbolos al servidor de crash-reporting antes de aprobar la etiqueta Gold Master.

**Métricas:**
- 100% cobertura de símbolos verificada
- Paridad cliente-servidor comprobada en staging

**Dependencias:** MDP-28, Certificación aprobada (MDP-46)

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-28, MDP-30, MDP-46, MDP-47

#### MDP-30. Preparación del lanzamiento mundial
**Responsable:** Executive Producer, Live Operations Director & Release Manager

**Objetivos:**
- Coordinar el despliegue simultáneo global PC/Tablet/Móvil mediante estrategia Canary Rings (0–3), infraestructura escalable y soporte 24/7.
- Garantizar estabilidad absoluta de autenticación, servidores autoritativos, tienda justa y canales comunitarios durante la semana de lanzamiento.

**Metodología:**
- Ensayos generales previos (GameDays) simulando picos de tráfico ×3 del escenario esperado, fallos de región cloud y activación de Kill Switches.
- Despliegue escalonado por anillos geográficos/poblacionales definido en PE-QA-1.0.

**Procesos:**
- Checklist T-30d, T-7d, T-24h y T+0 ejecutado minuto a minuto por el Centro de Operaciones de Lanzamiento.
- Turnos escalonados On-Call (War Room 72h) cumpliendo rotaciones saludables sin agotamiento.

**Entregables:**
- Runbook Maestro de Lanzamiento Mundial T-30 → T+14.
- Infraestructura cloud pre-calentada, CDN poblado con Day-One Patch y sistema de colas de login probado.

**Responsables:** Live Operations Director (R), Release Manager (R), Executive Producer (A)

**Criterios de Aceptación:**
- GameDay completo superado incluyendo simulacro de rollback < 5 minutos y conmutación DRP.
- Todos los canales de Customer Support y notas de lanzamiento traducidos y sincronizados.

**Riesgos:** Colapso en cascada de base de datos de cuentas o mercado global en la hora 0 por avalancha simultánea de jugadores.

**Mitigaciones:** Pre-escalado al 150 % de capacidad pico estimada, rate-limiting elegante con cola transparente y circuitos de degradación segura.

**Métricas:**
- Tiempo de rollback verificado < 5 min
- Uptime Día 1–7 >= 99.9%
- Crash-free D1 >= 99.5%

**Dependencias:** MDP-29, PE-QA-1.0 (SOPs y Canary Rings), PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-QA-1.0, PE-PR-1.0, PE-SM-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-29, MDP-31, MDP-43, MDP-46

### Parte V — Live Ops, Expansiones, Talento, Proveedores y Conocimiento (MDP-31 a MDP-39)

#### MDP-31. Estrategia de Live Operations
**Responsable:** Live Operations Director & Head of Production

**Objetivos:**
- Ejecutar el modelo de servicio continuo a 5+ años definido en PE-LO-1.2.5 sin romper la estabilidad técnica, el canon narrativo ni la promesa ética anti-P2W.
- Mantener el mundo vivo los 12 meses del año mediante operación predictiva Pista A / Pista B.

**Metodología:**
- Arquitectura operativa de dos pistas de PE-PR-1.0: Pista A (Mantenimiento, Hotfixes, Balanceo y Eventos Mensuales) y Pista B (Temporadas futuras y Expansiones mayores).
- Activación remota de eventos y catálogos mediante configuración firmada sin requerir actualización binaria para rotaciones estándar.

**Procesos:**
- Comité Semanal de Salud Live Ops revisando telemetría económica (inflación CR/Mercado Global), estabilidad de servidores y sentimiento de comunidad.
- Handover formal del equipo core de lanzamiento al equipo dedicado de Live Operations en T+30 días.

**Entregables:**
- Operación estable del calendario de 12 meses y el flujo de entrega continua post-lanzamiento.
- Pipeline automatizado de validación anti-P2W previo a cada rotación de tienda o Pase.

**Responsables:** Live Operations Director (A), Head of Production (R), Executive QA Director (C)

**Criterios de Aceptación:**
- 100 % de eventos y rotaciones cumplen las 12 reglas de monetización justa de PE-LO-1.2.5.
- El equipo Live Ops opera de forma autónoma sin secuestrar al equipo que desarrolla las expansiones.

**Riesgos:** Degradación progresiva del rendimiento por acumulación de objetos cosméticos o eventos mal limpiados temporada tras temporada.

**Mitigaciones:** Presupuesto fijo de memoria cosmética por temporada y limpieza obligatoria de estados temporales en QA antes de cerrar cada ciclo.

**Métricas:**
- Cadencia 100% cumplida sin retrasos críticos
- 0 regresiones de economía P2W

**Dependencias:** MDP-30, PE-LO-1.2.5, PE-QA-1.0, PE-PR-1.0

**Relación con Biblias Oficiales:** PE-LO-1.2.5, PE-GDB-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-30, MDP-32, MDP-33, MDP-34

#### MDP-32. Desarrollo de expansiones
**Responsable:** Expansion Game Director & Executive Producer

**Objetivos:**
- Planificar y construir secuencialmente las 4 expansiones mayores aprobadas (Gibraltar, Aeropuerto, Islas del Estrecho y La Sierra) como extensiones orgánicas del mundo y la narrativa.
- Asegurar que cada expansión pasa por un mini-ciclo riguroso (Preprod → VS de Expansión → Alpha → Beta/PTR → Certificación) sin degradar el juego base.

**Metodología:**
- Celda dedicada de Expansiones operando en Pista B con cadencia de 1 expansión mayor cada ~12–15 meses, apoyada en herramientas maduras del núcleo.
- Descarga modular por Addressables permitiendo que el contenido jugable central sea accesible conforme a PE-LO-1.2.5.

**Procesos:**
- Aprobación previa ante el Comité de Revisión de Biblias para nuevas sub-regiones, facciones derivadas, voces y temas musicales (PE-NB-1.0 y PE-SIM-1.0).
- Prueba obligatoria de impacto en memoria móvil de gama media antes de aprobar el arte final de la expansión.

**Entregables:**
- Roadmap escalonado de las 4 Expansiones oficiales con fechas de arranque de preproducción T-9 meses antes de su ventana.
- Paquetes modulares Addressables y arcos narrativos integrados al canon.

**Responsables:** Expansion Game Director (R), Head of Production (R), Executive Producer (A)

**Criterios de Aceptación:**
- Cada expansión mantiene compatibilidad 100 % con partidas guardadas previas y paridad de rendimiento móvil.
- Alineación auditada con PE-AB-1.0, PE-NB-1.0 y PE-SIM-1.0 antes de iniciar producción masiva.

**Riesgos:** Romper el equilibrio económico o superar la huella máxima de almacenamiento en dispositivos móviles tras 3–4 expansiones.

**Mitigaciones:** Descarga bajo demanda (On-Demand DLC Bundles) en móviles y auditoría económica cruzada con LiveOpsManager.

**Métricas:**
- 0 corrupciones de save heredado en lanzamientos de expansión
- Huella base móvil controlada dentro de cuota

**Dependencias:** MDP-31, PE-LO-1.2.5, PE-NB-1.0 (NB-47), PE-SIM-1.0

**Relación con Biblias Oficiales:** PE-LO-1.2.5, PE-GDB-1.0, PE-AB-1.0, PE-NB-1.0, PE-SIM-1.0, PE-TB-1.0

**Referencias Cruzadas:** MDP-31, MDP-33, MDP-34, MDP-47

#### MDP-33. Gestión de temporadas
**Responsable:** Live Operations Producer & Narrative/Art Leads

**Objetivos:**
- Industrializar el ciclo de producción trimestral del Pase del Estrecho (100 niveles, rama gratuita y premium justa), misiones semanales y los 8 eventos mundiales.
- Trabajar con al menos 2 temporadas de colchón en tubería (Temporada N en vivo, N+1 en QA/PTR, N+2 en producción).

**Metodología:**
- Pipeline tipo fábrica con plantillas estandarizadas de temporada y presupuesto fijo de ítems por categoría de tienda.
- Validación temática estacional conectando clima, emisora 144.8 MHz, eventos mundiales y recompensas estéticas.

**Procesos:**
- Calendario de 12 semanas por temporada: Sem 1–6 Producción Assets/Misiones → Sem 7–9 Integración & PTR → Sem 10–11 Certificación/QA → Sem 12 Rollout Canary.
- Retrospectiva cuantitativa y cualitativa de cada temporada a las 2 semanas de cierre.

**Entregables:**
- Tren de Temporadas sincronizado con los 8 eventos mundiales (Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween, Navidad, Año Nuevo y Aniversario).
- Auditoría automática de progresión justa del Pase de 100 niveles.

**Responsables:** Live Operations Producer (R), Live Operations Director (A), QA Lead (C)

**Criterios de Aceptación:**
- El Pase del Estrecho es 100 % completable en tiempo razonable sin compras forzadas y sin ventaja estadística.
- Ningún evento mundial queda huérfano ni altera de forma permanente la economía CR/FL.

**Riesgos:** Entrar en "cinta de correr" semanal produciendo cosméticos de relleno sin calidad o forzando horas extra al equipo artístico.

**Mitigaciones:** Trabajar siempre N+2 adelantado y mantener volumen disciplinado bajo Regla 5 del Master Index (Calidad sobre volumen).

**Métricas:**
- Cumplimiento puntual del inicio de temporada = 100%
- Tasa de defectos Sev-0/1 en rollout estacional = 0

**Dependencias:** MDP-31, PE-LO-1.2.5, PE-PR-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-LO-1.2.5, PE-AB-1.0, PE-AU-1.0, PE-PR-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-31, MDP-32, MDP-34, MDP-40

#### MDP-34. Gestión de contenido posterior al lanzamiento
**Responsable:** Live Operations Director & Creative Director

**Objetivos:**
- Regular la cadencia de parches de calidad de vida (QoL), balanceo dinámico de sistemas, fidelización comunitaria y mantenimiento narrativo entre expansiones.
- Asegurar que cada actualización post-lanzamiento enriquece el mundo sin fragmentar a la base de jugadores.

**Metodología:**
- Clasificación en tres carriles: Hotfix de emergencia, Parche Quincenal/Mensual de Balance/QoL y Drop Narrativo/Evento Mundial.
- Uso obligatorio del PTR para cualquier cambio de balance de combate, recetas o economía antes de llegar a producción.

**Procesos:**
- Recogida estructurada de feedback de jugadores y telemetría filtrada por Diseño antes de tocar parámetros en `DataManager`.
- Publicación transparente de Patch Notes explicando la intención de cada ajuste de balanceo.

**Entregables:**
- Cadencia oficial de parches QoL y programa de recompensas de fidelización (juego diario, cooperación, PTR).
- Registro vivo de cambios de balanceo alineado con el futuro Design Decision Log (PE-DDL-PLAN).

**Responsables:** Live Operations Director (R), Creative Director (C), QA Lead (C)

**Criterios de Aceptación:**
- Todo ajuste económico o de combate pasa simulación automática + prueba PTR cuando modifica reglas de bucle central.
- Cero contenido esencial o narrativo bloqueado tras muros de pago.

**Riesgos:** Reacciones impulsivas a quejas vocales de corto plazo que rompen el diseño meticuloso de PE-GDB-1.0.

**Mitigaciones:** Decisiones de balanceo basadas en cruce de telemetría de al menos 14 días + análisis del Game Director.

**Métricas:**
- Satisfacción post-parche y estabilidad de métricas de economía
- 0 regresiones introducidas por parches QoL

**Dependencias:** MDP-31, MDP-33, PE-MI-1.0 (PE-DDL-PLAN), PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-GDB-1.0, PE-LO-1.2.5, PE-MI-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-31, MDP-32, MDP-33, MDP-47

#### MDP-35. Plan de contratación y escalado del equipo
**Responsable:** Studio Director & People/HR Director

**Objetivos:**
- Acompañar el crecimiento controlado de plantilla desde el núcleo fundacional de Fase 1 hasta la capacidad máxima de Alpha/Beta y la transición estable a Live Ops.
- Evitar el "Mito del Mes-Hombre" asegurando que cada incorporación llega tras validar arquitectura y con mentores disponibles.

**Metodología:**
- Escalado en oleadas condicionadas por Hito (Gate-Gated Hiring): Ola 1 Núcleo Core/VS (~35%), Ola 2 Escalado Mundo/Misiones post-VS (100%), Ola 3 Rebalanceo interno hacia Pista A/B en Beta.
- Programa obligatorio de Onboarding de 4 semanas alineado con PE-SM-1.0 antes de asignar carga crítica de sprint.

**Procesos:**
- Apertura de vacantes 90 días antes de la fecha de necesidad real en el Pod correspondiente.
- Entrevistas técnicas y culturales con evaluación explícita de respeto interdepartamental y calidad.

**Entregables:**
- Curva oficial de Headcount por disciplina y trimestre (Mes 1 → Año 5).
- Presupuesto de tiempo de mentores sénior descontado explícitamente de la velocidad de sprint.

**Responsables:** Studio Director (A), People/HR Director (R), Head of Production (C)

**Criterios de Aceptación:**
- Ningún Pod crece > 2 personas nuevas en un mismo mes sin mentor dedicado.
- 100 % de nuevas incorporaciones completan lectura certificada de Biblias relevantes y setup de entorno en semana 1.

**Riesgos:** Contratar en masa antes de validar el Vertical Slice o destruir la productividad de los arquitectos sénior por exceso de onboarding simultáneo.

**Mitigaciones:** Congelar contrataciones de contenido masivo hasta firmar MS-2 (VS) y limitar la dilución sénior reservando horas de mentoría.

**Métricas:**
- Time-to-First-Merged-PR <= 7 días
- Retención anual de talento >= 92%

**Dependencias:** MDP-07, MDP-25, PE-SM-1.0 (Onboarding y Bienestar)

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-07, MDP-08, MDP-36, MDP-39

#### MDP-36. Gestión de proveedores externos
**Responsable:** Head of Production & Art/Audio Directors

**Objetivos:**
- Aprovechar estudios externos especializados para multiplicar producción de props, kits arquitectónicos, animación secundaria, localización y QA de compatibilidad sin diluir la identidad ni exponer la IP.
- Garantizar que todo entregable externo cumple las mismas métricas de PBR, LOD, audio e IP que el estudio interno.

**Metodología:**
- Regla de Frontera de Outsourcing: nunca se subcontrata arquitectura core, sistemas de juego, guion principal ni dirección creativa; techo operativo <= 30 % de carga total.
- Paquetes de trabajo cerrados ("Art/QA Packs") acompañados de Brief técnico exacto y Golden Asset de ejemplo.

**Procesos:**
- Evaluación de seguridad e IP previa a firma (NDA, acceso segmentado de mínimo privilegio descrito en PE-SM-1.0).
- Pipeline de recepción en dos etapas: Verificación automática por `PE_AssetValidator` → Revisión estética de Art/Audio Lead.

**Entregables:**
- Catálogo de Proveedores Homologados y Kits de Especificación Externa (`EXT-*`).
- Acuerdos de Nivel de Calidad (SLA de rechazo/corrección <= 5 días).

**Responsables:** Head of Production (R), Art/Audio Directors (C), Legal/Security (C)

**Criterios de Aceptación:**
- Tasa de aceptación al primer envío de proveedores >= 85 % tras lote piloto.
- Cero accesos externos directos a ramas principales de servidor o claves de producción.

**Riesgos:** Invertir más horas internas corrigiendo assets externos defectuosos de lo que habría costado producirlos dentro.

**Mitigaciones:** Lote piloto obligatorio pequeño antes de cualquier contrato grande + validación automática CLI entregada al propio proveedor.

**Métricas:**
- First-Pass Yield externo >= 85%
- Coste de retrabajo interno <= 8%

**Dependencias:** MDP-19, PE-AB-1.0, PE-PR-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-AB-1.0, PE-AU-1.0, PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-19, MDP-35, MDP-37, MDP-45

#### MDP-37. Gestión de activos
**Responsable:** Technical Art Lead & Release/Asset Custodian

**Objetivos:**
- Mantener trazabilidad, nomenclatura única, reutilización y control estricto de huella de disco/RAM sobre miles de modelos, texturas, clips de audio, animaciones y tablas.
- Evitar duplicados huérfanos que inflen el tamaño de descarga en iOS/Android/Steam.

**Metodología:**
- Librería Maestra Modular en `/Production/SharedKits` promoviendo instanciación GPU y variantes de material antes que assets únicos.
- Auditoría automática semanal de dependencias no referenciadas y tamaño por Addressable Group.

**Procesos:**
- Prefijos obligatorios de PE-AB-1.0 y PE-AU-1.0 verificados en commit.
- Purga programada al cierre de cada hito (VS, Alpha, Beta) eliminando archivos experimentales o reemplazados.

**Entregables:**
- Inventario Automatizado de Activos y Presupuestos por Sector (Sector 01..08).
- Tablero de peso de paquetes descargables por plataforma.

**Responsables:** Technical Art Lead (R), CTO (A), Audio Technical Lead (C)

**Criterios de Aceptación:**
- 0 activos duplicados con distinto nombre dentro de builds Alpha/Beta/RC.
- Tamaño total de instalación base respetado dentro de los techos de tienda móvil.

**Riesgos:** Crecimiento descontrolado del peso del cliente por duplicación de texturas 4K y bancos de audio sin referencia.

**Mitigaciones:** Analizador automático de dependencias en CI que marca cualquier archivo sin uso durante > 14 días y bloquea texturas > límite por perfil.

**Métricas:**
- 0% assets huérfanos en builds RC/GM
- Tasa de reutilización modular en mundo >= 65%

**Dependencias:** MDP-17, MDP-19, PE-AB-1.0, PE-AU-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-AB-1.0, PE-AU-1.0, PE-TB-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-17, MDP-19, MDP-36, MDP-45

#### MDP-38. Gestión documental durante el desarrollo
**Responsable:** Development Director & Governance Lead

**Objetivos:**
- Preservar la sincronización absoluta entre el código/juego en evolución y la base documental oficial registrada en MASTER INDEX 1.0.
- Evitar que aparezcan "wikis paralelas" no oficiales con reglas contradictorias.

**Metodología:**
- Docs-as-Code en `/Docs` dentro del mismo monorepo con revisión por Pull Request igual que el código.
- Cumplimiento estricto de la regla: las Biblias cambian solo cuando es estrictamente necesario y siempre bajo protocolo de 5 pasos de PE-MI-1.0.

**Procesos:**
- Toda historia de usuario que altere un contrato público de sistema enlaza su commit al PR documental correspondiente si aplica.
- Revisión trimestral de obsolescencia para garantizar que no existan notas externas desfasadas.

**Entregables:**
- Repositorio vivo de documentos oficiales sincronizado con `DataManager` y la UI documental in-app.
- Bitácora auditable de solicitudes de aclaración frente a cambios de canon.

**Responsables:** Development Director (R), Studio Director (A), Todos los Leads (C)

**Criterios de Aceptación:**
- 100 % de decisiones estructurales reflejadas en su registro ADR antes de cerrar el sprint.
- Cero contradicciones detectadas entre `DataManager`, código y Markdown oficial.

**Riesgos:** Que el equipo deje de consultar o actualizar la documentación durante momentos de presión, volviendo a transmisión oral.

**Mitigaciones:** Incluir verificación de impacto documental dentro del checklist de Definition of Done de épicas mayores.

**Métricas:**
- 0 discrepancias entre DataManager y Biblias en auditorías de hito
- SLA actualización pos-Comité <= 48h

**Dependencias:** PE-MI-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-SM-1.0, Todas las Biblias 1–8

**Referencias Cruzadas:** MDP-06, MDP-39, MDP-44, MDP-48

#### MDP-39. Gestión del conocimiento
**Responsable:** Studio Director & Technical/Art/Design Leads

**Objetivos:**
- Asegurar que el saber práctico adquirido al resolver problemas de Unity 6 LTS, red, IA o streaming no quede atrapado en la cabeza de un único especialista ("Bus Factor = 1").
- Acelerar la curva de autonomía de nuevos miembros y la transición hacia Live Ops.

**Metodología:**
- Base de Conocimiento Operativa (`KBA-*` de PE-SM-1.0): guías prácticas de debugging, arquitectura de shaders, runbooks y post-mortems.
- Rotación programada de Code Reviews y Pair Programming entre especialistas sénior y mid/junior.

**Procesos:**
- Sesiones quincenales internas ("Estrecho Tech & Craft Talks" de 30m) grabadas e indexadas.
- Shadowing obligatorio de 2 semanas cuando un sistema cambia de manos entre Núcleo y Live Ops.

**Entregables:**
- Mapa de Bus Factor por sistema crítico exigiendo >= 2 ingenieros/especialistas competentes por dominio.
- Biblioteca indexada de Post-Mortems y Guías Prácticas.

**Responsables:** Studio Director (A), Discipline Leads (R), People/HR (C)

**Criterios de Aceptación:**
- Ningún sistema de los 20 gestores o infraestructura cloud tiene Bus Factor = 1 al entrar en Beta.
- Todo post-mortem concluye con acciones concretas incorporadas a checklists o automatización.

**Riesgos:** Pérdida de conocimiento crítico ante rotación natural de personal o cambio de fase hacia expansiones.

**Mitigaciones:** Revisiones cruzadas continuas y auditoría semestral del Mapa de Bus Factor por Dirección Técnica y RRHH.

**Métricas:**
- Bus Factor >= 2 en el 100% de sistemas P0/P1
- Índice de utilidad de onboarding >= 4.5/5

**Dependencias:** MDP-35, MDP-38, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-SM-1.0, PE-TB-1.0, PE-PR-1.0

**Referencias Cruzadas:** MDP-35, MDP-38, MDP-47

### Parte VI — KPIs, Control, Cambios, Certificación, ADRs y Anexos (MDP-40 a MDP-50)

#### MDP-40. KPIs del desarrollo
**Responsable:** Head of Production & Executive Producer

**Objetivos:**
- Medir objetivamente la salud, predictibilidad y sostenibilidad del desarrollo sin incentivar métricas tóxicas de vanidad (como líneas de código o horas sentado).
- Proporcionar visibilidad transparente a Dirección Ejecutiva y Pods sobre el ritmo real frente al Roadmap Maestro.

**Metodología:**
- Cuadro de Mando Equilibrado en 4 cuadrantes: Flujo de Entrega (Throughput/Lead Time), Estabilidad Técnica (Build Health/Debt), Salud de Alcance (Burn-up vs Burn-down) y Bienestar Humano (Horas Extra / Rotación).
- Recolección 100 % automática desde Git, CI, Jira/Linear y Farm de Pruebas.

**Procesos:**
- Publicación automática del Dashboard Semanal de Producción cada lunes antes de la junta ejecutiva.
- Calibración trimestral de métricas para detectar efectos perversos o manipulación.

**Entregables:**
- Definición formal de los 12 KPIs ejecutivos de desarrollo con sus umbrales Verde / Ámbar / Rojo.
- Tablero automatizado accesible a todo el liderazgo.

**Responsables:** Head of Production (R), Executive Producer (A), CTO (C)

**Criterios de Aceptación:**
- Cero horas de trabajo manual de Producers recopilando cifras para informes semanales.
- Todo KPI en zona Ámbar o Roja dispara una acción correctiva asignada en <= 72 horas.

**Riesgos:** Usar KPIs individuales para castigar equipos, provocando fragmentación artificial de tareas y ocultamiento de problemas.

**Mitigaciones:** KPIs evaluados exclusivamente a nivel de sistema/Pod/flujo; prohibición explícita de rankings individuales por velocity o commits.

**Métricas:**
- Predictibilidad Sprint 85–95%
- Lead Time Épica estabilizado
- Tasa de horas extra estructurales = 0%

**Dependencias:** MDP-09, MDP-21, PE-PR-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-41, MDP-42, MDP-43, MDP-45

#### MDP-41. Indicadores de calidad
**Responsable:** Executive QA Director & CTO

**Objetivos:**
- Cuantificar de forma continua la calidad técnica, experiencial y multiplataforma del juego durante todo el desarrollo, evitando descubrir la calidad real en los últimos 3 meses.
- Unificar el lenguaje de umbrales de calidad entre Ingeniería, Arte, Audio y QA.

**Metodología:**
- Indicadores en tiempo real ligados a los criterios de PE-QA-1.0 y PE-TB-1.0: Crash-Free Rate, Bug Arrival vs Fix Rate, Severidad Ponderada Abierta, Frame-Time p95/p99, Consumo RAM Móvil y Deuda Técnica.
- Gatekeepers automatizados en cada nightly build.

**Procesos:**
- Seguimiento diario de la Curva de Convergencia de Bugs a partir de Alpha-3.
- Bloqueo automático de promoción de build si el índice Sev-0/Sev-1 abierto supera el techo permitido de la fase.

**Entregables:**
- Quality Pulse Dashboard conectado a dispositivos reales y crash telemetry.
- Informe semanal de Tendencia de Rendimiento y Memoria por bioma.

**Responsables:** Executive QA Director (R), CTO (R), Creative Director (C)

**Criterios de Aceptación:**
- La tasa de resolución semanal supera a la tasa de llegada de bugs al menos 8 semanas antes del lanzamiento RC.
- 100 % de regresiones de rendimiento detectadas en <= 24h desde el commit causante.

**Riesgos:** Enmascarar problemas graves degradando la prioridad de los bugs ("bajar Sev-1 a Sev-2 para pasar el Gate").

**Mitigaciones:** Reglas objetivas e inmutables de clasificación de severidad auditadas por QA independiente (PE-QA-1.0).

**Métricas:**
- Crash-free >= 99.3% Beta / >= 99.6% Live
- Reopen Rate <= 3%
- 0 regresiones de budget móvil sin fix > 48h

**Dependencias:** MDP-21, PE-TB-1.0, PE-QA-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-QA-1.0

**Referencias Cruzadas:** MDP-21, MDP-28, MDP-40, MDP-46

#### MDP-42. Seguimiento del progreso
**Responsable:** Head of Production & Pod Producers

**Objetivos:**
- Visualizar el avance real hacia cada hito combinando completitud de backlog con demostrabilidad real en el ejecutable.
- Detectar desviaciones tempranas ("watermelons": proyectos verdes por fuera y rojos por dentro) semanas antes de que afecten el hito.

**Metodología:**
- Principio del Ejecutable Demostrable: el progreso real se mide por funcionalidades integradas en `develop` y verificadas por QA, nunca por estimaciones de código en local.
- Gráficos de Burn-Up de Hito mostrando simultáneamente trabajo completado y cambios de alcance.

**Procesos:**
- Revisión Quincenal de Build (Milestone Demo Day interno) jugando en vivo lo construido en los últimos 10 días hábiles.
- Proyección de tendencia (Earned Schedule / Forecast Range) comparando velocidad real de últimos 3 sprints contra remanente hasta Gate.

**Entregables:**
- Reporte Ejecutivo Quincenal de Progreso con semáforo basado en evidencia empírica.
- Grabaciones archivadas de cada Sprint Review para auditar evolución visual y jugable.

**Responsables:** Head of Production (R), Pod Producers (R), Executive Producer (A)

**Criterios de Aceptación:**
- Toda desviación proyectada >= 10 días respecto a un Gate dispara plan de reequilibrio antes de acumular retraso.
- Ningún informe marca verde una épica que aún no ha pasado integración en CI multiplataforma.

**Riesgos:** Reportes optimistas basados en autocomplacencia que explotan repentinamente a dos semanas del hito.

**Mitigaciones:** Cultura de transparencia radical (PE-SM-1.0): señalar un retraso temprano se premia; ocultarlo hasta el cierre de fase es falta grave.

**Métricas:**
- Precisión de forecast de cierre de hito +/- 5 días hábiles
- 100% demos quincenales sobre build real

**Dependencias:** MDP-09, MDP-14, MDP-40

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-14, MDP-40, MDP-43

#### MDP-43. Gestión de bloqueos
**Responsable:** Development Director & Executive Producer

**Objetivos:**
- Establecer un mecanismo quirúrgico y veloz para eliminar cualquier impedimento técnico, creativo, de aprobación o de herramientas antes de que paralice equipos.
- Diferenciar fricciones rutinarias resolubles en Pod de bloqueos estructurales que exigen intervención ejecutiva.

**Metodología:**
- Escalado cronometrado por SLA: Pod Level (< 24h) → Scrum of Scrums (< 48h) → Comité Ejecutivo de Desbloqueo (< 72h máx).
- Etiqueta prioritaria `BLOCKER` visible en la parte superior del tablero global hasta resolverse.

**Procesos:**
- Registro inmediato de todo bloqueo con dueño de desbloqueo asignado (no el bloqueado, sino quien tiene autoridad para resolverlo).
- Análisis mensual de causas raíz de bloqueos recurrentes para corregir fallos de proceso o tooling.

**Entregables:**
- Protocolo SLA de Escalado de Bloqueos.
- Registro histórico de resolución y tiempo medio de desbloqueo.

**Responsables:** Development Director (R), Executive Producer (A), Pod Leads (C)

**Criterios de Aceptación:**
- 100 % de bloqueos críticos reciben propietario de resolución en <= 4 horas hábiles.
- Ningún Pod permanece detenido > 24h sin trabajo alternativo de valor o desbloqueo activo.

**Riesgos:** Normalizar que equipos enteros esperen semanas por decisiones de diseño, accesos IT o assets sin escalar formalmente.

**Mitigaciones:** Monitoreo automático de tickets estancados > 48h y autoridad del Producer para convocar resolución en vivo.

**Métricas:**
- MTTR de bloqueos críticos <= 32h hábiles
- % tiempo productivo perdido por bloqueos < 3%

**Dependencias:** MDP-06, MDP-15, PE-SM-1.0 (Soporte TI)

**Relación con Biblias Oficiales:** PE-PR-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-06, MDP-15, MDP-42, MDP-44

#### MDP-44. Gestión de cambios aprobados
**Responsable:** Executive Producer & Comité de Revisión de Biblias

**Objetivos:**
- Controlar estrictamente cualquier solicitud de cambio de alcance, presupuesto, arquitectura o canon durante la ejecución respetando la estabilidad de las Biblias.
- Aplicar el principio innegociable: "Las Biblias deben cambiar solo cuando sea realmente necesario."

**Metodología:**
- Proceso formal RFC (`RFC-*`) con evaluación obligatoria en 5 ejes: Impacto Jugable (`GDB`), Impacto Técnico/Rendimiento (`TB`), Impacto Visual/Audio (`AB/AU/SIM`), Impacto Narrativo (`NB`) y Coste de Cronograma/QA (`PR/QA`).
- Presupuesto de Cambio Cero Post-Alpha: toda adición exige intercambio de alcance equivalente.

**Procesos:**
- Filtro preliminar semanal para rechazar cambios cosméticos o caprichos sin justificación empírica.
- Elevación al Comité de Revisión de Biblias (PE-MI-1.0) si el cambio toca cualquier documento Rank 1–8; actualización sincronizada de `MASTER_CHANGE_LOG` tras aprobación.

**Entregables:**
- Flujo y plantilla oficial de Change Request / RFC enlazado con PE-MI-1.0.
- Historial auditable de cambios aprobados y rechazados durante desarrollo.

**Responsables:** Executive Producer (A), Head of Production (R), Comité de Revisión de Biblias (A)

**Criterios de Aceptación:**
- 0 % de cambios sobre sistemas o lore ejecutados en código antes de recibir aprobación formal en RFC.
- 100 % de cambios aprobados reflejan impacto exacto en los gates del Roadmap Maestro.

**Riesgos:** Cambios tardíos de "solo una cosita más" en Beta que invalidan certificación, VO o presupuesto móvil.

**Mitigaciones:** Barrera exponencial de aprobación según fase (fácil en Preprod, exigente en VS/Alpha, solo Sev-0/legal en Beta/RC).

**Métricas:**
- Scope Churn post-Alpha < 2%
- 100% RFCs evaluados con análisis de impacto 5-Biblias

**Dependencias:** MDP-03, MDP-06, PE-MI-1.0 (Sección 7 y 11)

**Relación con Biblias Oficiales:** PE-MI-1.0, Todas las Biblias 1–8

**Referencias Cruzadas:** MDP-03, MDP-06, MDP-38, MDP-48

#### MDP-45. Auditorías internas
**Responsable:** Studio Director, CTO & Executive QA Director

**Objetivos:**
- Verificar periódicamente mediante inspección independiente que lo que se está construyendo cumple fielmente las Biblias, la seguridad de IP, la ética de IA/anti-P2W y los estándares de código.
- Detectar desviaciones silenciosas antes de llegar a los hitos de certificación.

**Metodología:**
- Auditorías Trimestrales Cruzadas en 4 dominios: Arquitectura & Seguridad IP, Arte & Rendimiento PBR, Narrativa/Audio & Marca Sonora, Ética Anti-P2W & Privacidad GDPR/COPPA.
- Evaluadores cruzados de otro Pod o disciplina para evitar ceguera de autor.

**Procesos:**
- Muestreo sobre build real y repositorio seguido de informe corto de hallazgos categorizados (Crítico / Mayor / Recomendación).
- Cierre obligatorio de hallazgos Críticos dentro de los siguientes 10 días hábiles.

**Entregables:**
- Calendario Anual de Auditorías (`AUD-*` de PE-SM-1.0 aplicado a ejecución MDP).
- Actas de Conformidad y Planes de Remediación verificados.

**Responsables:** Studio Director (A), CTO (R), Executive QA Director (R)

**Criterios de Aceptación:**
- 100 % de auditorías programadas ejecutadas en fecha con seguimiento de cierre de hallazgos.
- 0 violaciones críticas de seguridad, licencias open-source o paridad anti-P2W pendientes antes de cualquier envío externo.

**Riesgos:** Convertir auditorías en burocracia punitiva o posponer indefinidamente los hallazgos por falta de tiempo.

**Mitigaciones:** Reservar capacidad fija en sprints posteriores a cada auditoría para remediación técnica y artística.

**Métricas:**
- Tasa de cierre de hallazgos críticos <= 10 días = 100%
- 4 auditorías temáticas por año cumplidas

**Dependencias:** PE-SM-1.0 (Auditorías internas), PE-QA-1.0

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-AB-1.0, PE-SIM-1.0, PE-QA-1.0, PE-SM-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-16, MDP-36, MDP-38, MDP-46

#### MDP-46. Preparación para certificación
**Responsable:** Release Manager & Executive QA Director

**Objetivos:**
- Asegurar la aprobación a la primera (First-Time Submission Pass) en Steam, Apple App Store y Google Play cumpliendo todos sus requisitos técnicos, legales y de tienda.
- Eliminar sorpresas de última hora relacionadas con SDKs móviles, privacidad, accesibilidad o compras in-app justas.

**Metodología:**
- Certificación Continua ("Shift-Left Certification"): pruebas de requisitos TRC/Checklist ejecutadas desde el cierre de Alpha, no en la última semana de RC.
- Pre-auditoría formal 6 semanas antes del envío oficial simulando la inspección de Apple, Google y Valve.

**Procesos:**
- Validación de flujos obligatorios: restauración de compras cosméticas FL, control parental/edad, privacidad GDPR/COPPA, reconexión ante pérdida de red móvil y soporte de mandos/táctil.
- Preparación anticipada de metadatos, capturas, clasificaciones PEGI/ESRB y notas para revisores.

**Entregables:**
- Matriz Unificada de Cumplimiento Steam + Apple App Store + Google Play al 100 % verde.
- Paquete de Evidencia de Pre-Certificación firmado por Release Manager y Legal.

**Responsables:** Release Manager (R), Executive QA Director (R), Legal/Compliance (C), Executive Producer (A)

**Criterios de Aceptación:**
- 100 % de casos de certificación interna aprobados durante al menos 2 candidatos RC consecutivos.
- Cero discrepancias entre los precios/descripciones cosméticas del juego y las fichas de tienda.

**Riesgos:** Rechazo de certificación por actualización obligatoria de SDK de Apple/Google o fallo en flujo de pago/privacidad.

**Mitigaciones:** Monitorización trimestral de cambios de normativa de tiendas desde Fase 3 y reserva de 3 semanas de colchón en Fase 5.

**Métricas:**
- First-Time Pass Rate objetivo = 100%
- Tiempo de resolución ante observación de tienda < 48h

**Dependencias:** MDP-28, PE-QA-1.0 (Certificación y Matrices), PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-QA-1.0, PE-TB-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-28, MDP-29, MDP-30, MDP-41

#### MDP-47. Estrategia de mantenimiento a largo plazo
**Responsable:** CTO, Live Operations Director & Studio Director

**Objetivos:**
- Garantizar que PROJECT ESTRECHO pueda operarse, actualizarse y mantenerse saludable durante 5 a 10 años sin colapsar bajo deuda técnica o obsolescencia tecnológica.
- Planificar actualizaciones anuales controladas del motor Unity 6 LTS, servidores cloud, SDKs de plataforma y herramientas internas.

**Metodología:**
- Regla del 20 % Sostenible en Pista A: al menos una quinta parte de cada trimestre post-lanzamiento se destina a refactoring, actualización de dependencias, seguridad y limpieza de deuda.
- Ventanas anuales planificadas de Upgrade de Motor/SDK ejecutadas siempre entre expansiones mayores, nunca junto a un lanzamiento estacional crítico.

**Procesos:**
- Pruebas automáticas de migración de partidas guardadas antiguas (v1.0 → v2.x → v5.x) garantizando que ningún jugador pierda progreso.
- Plan de preservación y archivo de servidores/herramientas para continuidad operacional a 10 años.

**Entregables:**
- Roadmap Técnico Plurianual (Año 1 → Año 5+) alineado con la evolución organizativa de 10 años de PE-SM-1.0.
- Política de obsolescencia segura y parches de seguridad críticos (< 24h).

**Responsables:** CTO (A), Live Operations Director (R), Studio Director (C)

**Criterios de Aceptación:**
- 100 % retrocompatibilidad de saves demostrada en CI antes de cada parche mayor.
- Deuda técnica crítica acotada por debajo del umbral sostenible sin frenar entregas de temporadas ni expansiones.

**Riesgos:** Abandonar el mantenimiento de infraestructura tras el lanzamiento acumulando SDKs obsoletos y vulnerabilidades imposibles de parchear rápidamente.

**Mitigaciones:** Presupuesto protegido de ingeniería de plataforma dentro del OPEX anual de Live Operations.

**Métricas:**
- 0 incidentes de pérdida de guardado en migraciones
- Tiempo medio de parche de seguridad <= 24h

**Dependencias:** MDP-31, MDP-32, PE-TB-1.0, PE-QA-1.0 (DRP), PE-SM-1.0 (10 Años)

**Relación con Biblias Oficiales:** PE-TB-1.0, PE-QA-1.0, PE-SM-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-31, MDP-32, MDP-34, MDP-39

#### MDP-48. Registro de decisiones ejecutivas (ADR), matriz de trazabilidad y relación con todas las Biblias
**Responsable:** Executive Producer, CTO & Dirección de Gobernanza

**Objetivos:**
- Consolidar los 8 Registros de Decisión Ejecutiva (`ADR-MDP-001`..`008`) que fundamentan cómo se ejecuta este Plan Maestro sin contradecir ninguna Biblia.
- Proveer trazabilidad completa bidireccional entre los 50 capítulos del MDP y los 10 documentos fundacionales aprobados.

**Metodología:**
- Toda decisión estructural del MDP exige contexto, alternativa elegida, impacto en ejecución y alineación explícita contra PE-MI-1.0.
- La tabla de trazabilidad enlaza cada capítulo `MDP-01`..`MDP-50` con sus Biblias regentes y criterios de aceptación.

**Procesos:**
- Revisión obligatoria de `ADR-MDP` antes de alterar estrategia de ramas, proveedores, Pista A/B o puertas de hito.
- Validación automatizada de integridad referencial entre `masterDevPlan` y `masterIndex` en CI.

**Entregables:**
- Catálogo completo `ADR-MDP-001` a `ADR-MDP-008` y Matriz de Trazabilidad 50/50.
- Mapa de subordinación frente al Orden de Precedencia 1–8.

**Responsables:** CTO (R), Executive Producer (A), Governance Lead (R)

**Criterios de Aceptación:**
- 100 % de capítulos del MDP mantienen vínculo explícito al menos hacia una Biblia aprobada.
- Cero ADR-MDP contradice una regla o ADR previo de TB/AB/NB/AU/SIM/PR/QA/SM.

**Riesgos:** Desconexión progresiva entre decisiones tácticas ejecutivas y las restricciones arquitectónicas o creativas fundacionales.

**Mitigaciones:** Inspección obligatoria de este registro en cada Comité Ejecutivo de Hito y auditoría trimestral.

**Métricas:**
- Cobertura de trazabilidad = 50/50 capítulos (100%)
- 0 conflictos normativos no resueltos

**Dependencias:** PE-MI-1.0, Todas las Biblias 1–8

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-01, MDP-06, MDP-44, MDP-50

#### MDP-49. Glosario ejecutivo
**Responsable:** Head of Production & Studio Director

**Objetivos:**
- Unificar el vocabulario operativo de ejecución entre productores, ingenieros, artistas, QA, Live Ops y dirección ejecutiva.
- Evitar malentendidos terminológicos sobre puertas de hito, congelaciones, flujos Git y métricas de entrega.

**Metodología:**
- Definiciones operativas concisas agrupadas en 4 dominios (Gobierno y Backlog; Ingeniería, Git y CI; Hitos VS → Gold Master; Live Ops, KPIs y Certificación).
- Sin duplicar términos creativos, sonoros o corporativos ya definidos en los glosarios de GDB, NB, AU, PR, QA y SM.

**Procesos:**
- Inclusión obligatoria de lectura del Glosario Ejecutivo durante el onboarding de Producers y Leads.
- Actualización solo mediante aprobación de Comité al incorporar nuevos procesos en futuras versiones `MINOR`.

**Entregables:**
- Glosario Oficial de 14 Términos Ejecutivos del MDP enlazados a capítulos `MDP-01`..`MDP-50`.

**Responsables:** Head of Production (R), Studio Director (A)

**Criterios de Aceptación:**
- Cero duplicidades literales con glosarios de PE-PR-1.0, PE-QA-1.0 o PE-SM-1.0.
- Cada término enlaza a los capítulos donde se ejecuta operativamente.

**Riesgos:** Uso ambiguo de conceptos críticos como "Feature Complete" vs "Vertical Slice" provocando falsas expectativas entre departamentos.

**Mitigaciones:** Definiciones contractuales vinculantes usadas literalmente en las actas de Go/No-Go.

**Métricas:**
- 100% uso consistente de términos en actas de Gate
- 0 ambigüedades reportadas en onboarding

**Dependencias:** PE-MI-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0

**Referencias Cruzadas:** MDP-14, MDP-23, MDP-28, MDP-50

#### MDP-50. Apéndices, cronogramas, matrices RACI, diagramas de Gantt conceptuales, roadmap visual y referencias cruzadas
**Responsable:** Executive Producer, Head of Production & Development Director

**Objetivos:**
- Consolidar los artefactos maestros de consulta rápida del Plan Ejecutivo: Cronograma/Gantt de las 7 Fases (`M1`–`M7`), Matriz RACI Ejecutiva, Convenciones Oficiales de Identificadores y Mapa Maestro de Referencias Cruzadas.
- Servir como cabina operativa unificada para el arranque inmediato del desarrollo comercial de PROJECT ESTRECHO.

**Metodología:**
- Integración tabular y esquemática de Gantt conceptual, flujo Pista A / Pista B, RACI de 8 corrientes de trabajo y trazabilidad completa en DataManager.
- Sincronización permanente con el visor in-app `MasterDevPlanView` y el documento exportado `/MASTER_DEVELOPMENT_PLAN.md`.

**Procesos:**
- Revisión mensual del Gantt Maestro y tabla de hitos comparando fechas base contra proyecciones reales.
- Verificación automática en compilación de integridad de las 7 fases, 8 filas RACI, 8 ADR-MDP y 50 capítulos.

**Entregables:**
- Cronograma Gantt Conceptual M1 → M7 (Mes 1 → Año 5+).
- Matriz RACI Ejecutiva de 8 Corrientes × 8 Direcciones + Tabla de 9 Prefijos Oficiales + Bitácora de Versiones.

**Responsables:** Executive Producer (A), Head of Production (R), CTO (C), Studio Director (C)

**Criterios de Aceptación:**
- 100 % coherencia numérica y temporal entre Fases 1–7, Gantt `M1..M7`, RACI y Roadmap 5 Años de PE-LO-1.2.5.
- Documento aprobado y listo para dirigir la apertura formal de Fase 1 en el estudio.

**Riesgos:** Desfase entre el cronograma conceptual inicial y los cambios aprobados en futuras temporadas si no se mantiene en el repositorio único.

**Mitigaciones:** Actualización exclusiva vía versión controlada (`1.0 → 1.1`) tras cada revisión trimestral de portafolio.

**Métricas:**
- 100% hitos M1..M7 sincronizados entre MDP, Master Index y UI
- 0 discrepancias temporales entre Biblias y MDP

**Dependencias:** MDP-01 a MDP-49, PE-MI-1.0, PE-LO-1.2.5

**Relación con Biblias Oficiales:** PE-MI-1.0, PE-PR-1.0, PE-QA-1.0, PE-SM-1.0, PE-LO-1.2.5

**Referencias Cruzadas:** MDP-01, MDP-13, MDP-14, MDP-48, MDP-49

```text
FASES Y GANTT MAESTRO DE PROJECT ESTRECHO (PE-MDP-1.0)
M1–M3   [██████░░░░░░░░░░░░░░░░░░░░░] M1 Core Kernel, Monorepo & CI
M4–M6   [░░░░░░█████░░░░░░░░░░░░░░░░] M2 Vertical Slice (Sector 01 Puerto del Faro)
M7–M14  [░░░░░░░░░░░████████████░░░░] M3 Alpha Feature Complete (8 Sectores + 50 Misiones)
M15–M19 [░░░░░░░░░░░░░░░░░░░░░░░████] M4 Beta Content Lock + Doblaje VO + PTR Público
M20–M22 [······················█████] M5 Release Candidate + Certificación 3 Tiendas
M23–M24 [··························█] M6 Gold Master v1.0 + Lanzamiento Mundial Ring 0–3
AÑO 1–5+[════ Pista A: Temporadas N+2 / 8 Eventos ════][══ Pista B: 4 Expansiones ══]
```

## Registros de Decisión Ejecutiva (ADR-MDP-001 a ADR-MDP-008)

### ADR-MDP-001 — Separación estricta entre Biblias (Canon) y Master Development Plan (Ejecución) [OBLIGATORIA]
- **Contexto:** Duplicar mecánicas, presupuestos técnicos o lore dentro del plan de desarrollo genera divergencias documentales rápidas durante producción.
- **Decisión:** El MDP no redefine ni copia ninguna regla de PE-GDB/TB/AB/NB/AU/SIM/PR/QA/SM; enlaza por código exacto y gobierna exclusivamente secuencia, épicas, pipeline, hitos y métricas.
- **Impacto en Ejecución:** Cualquier disputa de diseño o ingeniería vuelve a su Biblia soberana en Orden 1–8 sin editar dos documentos.
- **Alineación Inter-Biblias:** PE-MI-1.0 (Principio de Fuente Única y Regla 3)
- **Capítulos Relacionados:** MDP-01, MDP-02, MDP-06, MDP-38, MDP-48

### ADR-MDP-002 — Monorepo unificado con Git LFS y separación física en módulos Shared/Client/Server [OBLIGATORIA]
- **Contexto:** Repositorios separados entre servidor autoritativo, cliente Unity y esquemas DataManager provocan desincronizaciones frecuentes de contrato.
- **Decisión:** Se adopta un único monorepo con `/Shared` puro en C# compilado tanto en Unity 6 LTS como en el servidor autoritativo headless, respaldado por Git LFS y hooks de tamaño.
- **Impacto en Ejecución:** Cambios atómicos de contrato en un solo PR garantizando cero deriva cliente-servidor.
- **Alineación Inter-Biblias:** PE-TB-1.0 (Red Autoritativa & EventBus) y PE-SM-1.0 (Custodia IP)
- **Capítulos Relacionados:** MDP-17, MDP-18, MDP-20, MDP-21

### ADR-MDP-003 — Prohibición de código desechable de demo en el Vertical Slice [OBLIGATORIA]
- **Contexto:** Construir un Vertical Slice rápido con scripts hardcodeados obliga a tirar meses de trabajo al arrancar Alpha.
- **Decisión:** Todo sistema del Vertical Slice (Sector 01 Puerto del Faro) debe usar EventManager, DataManager real, ISaveable y pasar el perfilado móvil antes del Gate VS.
- **Impacto en Ejecución:** >= 90 % de reutilización directa del VS como cimiento de producción para los Sectores 02–08.
- **Alineación Inter-Biblias:** PE-TB-1.0, PE-GDB-1.0 y PE-PR-1.0
- **Capítulos Relacionados:** MDP-05, MDP-23, MDP-24, MDP-25

### ADR-MDP-004 — Flujo Trunk-Aligned con Feature Flags y límite de 5 días por rama feature [APROBADA]
- **Contexto:** Ramas largas bloquean integraciones entre Pods y disparan el riesgo antes de los hitos Alpha y Beta.
- **Decisión:** Toda feature incompleta se integra diariamente tras `FeatureFlags` hacia `develop` con CI rápido < 15m; `main` permanece siempre verde y certificable.
- **Impacto en Ejecución:** Integración continua fluida de 6 Pods paralelos sin "merge hell".
- **Alineación Inter-Biblias:** PE-PR-1.0 (CI/CD) y PE-QA-1.0 (Quality Gates)
- **Capítulos Relacionados:** MDP-19, MDP-20, MDP-21, MDP-22

### ADR-MDP-005 — Paridad multiplataforma PC / Tablet / Móvil evaluada en dispositivo real desde Fase 1 [OBLIGATORIA]
- **Contexto:** Posponer las pruebas en hardware móvil de 6 GB RAM hasta Beta causa rediseños traumáticos de UI, LODs y shaders.
- **Decisión:** La granja física CI ejecuta perfilado térmico y de memoria en Android/iOS cada noche desde Mes 2 y bloquea PRs que excedan los límites.
- **Impacto en Ejecución:** Eliminación temprana del mayor riesgo técnico multiplataforma de PROJECT ESTRECHO.
- **Alineación Inter-Biblias:** PE-TB-1.0, PE-AB-1.0 y PE-QA-1.0 (Matrices Hardware)
- **Capítulos Relacionados:** MDP-04, MDP-21, MDP-25, MDP-27, MDP-46

### ADR-MDP-006 — Escalado gradual post-Vertical Slice y límite externo <= 30 % sin subcontratar Core [APROBADA]
- **Contexto:** Contratar masivamente antes de probar el loop jugable multiplica el burn rate y la confusión arquitectónica.
- **Decisión:** La plantilla se mantiene compacta (~35% núcleo) hasta firmar el Gate VS; los proveedores externos solo ejecutan kits/props con especificación bloqueada y nunca arquitectura ni diseño core.
- **Impacto en Ejecución:** Protege la calidad AAA, la cultura de PE-SM-1.0 y la salud financiera.
- **Alineación Inter-Biblias:** PE-PR-1.0 (Proveedores) y PE-SM-1.0 (Crecimiento e Onboarding)
- **Capítulos Relacionados:** MDP-07, MDP-08, MDP-35, MDP-36

### ADR-MDP-007 — Arquitectura operativa Pista A / Pista B para Live Ops y las 4 Expansiones [OBLIGATORIA]
- **Contexto:** Atender parches en vivo con el mismo equipo que construye una expansión mayor paraliza ambos objetivos y provoca crunch.
- **Decisión:** Desde Beta se segrega la capacidad futura en Pista A (Live/Temporadas N+2) y Pista B (Expansiones Gibraltar, Aeropuerto, Islas, La Sierra) con budgets separados.
- **Impacto en Ejecución:** Sostenibilidad real del roadmap de 5+ años cumpliendo las 12 reglas éticas de PE-LO-1.2.5.
- **Alineación Inter-Biblias:** PE-PR-1.0, PE-LO-1.2.5 y PE-SM-1.0 (Anti-Burnout)
- **Capítulos Relacionados:** MDP-31, MDP-32, MDP-33, MDP-34, MDP-47

### ADR-MDP-008 — Inmutabilidad de Gold Master WORM, Bake Time de 72h y rollback automático < 5 min [OBLIGATORIA]
- **Contexto:** Arreglos apresurados antes de certificación o lanzamientos sin plan de vuelta atrás multiplican crisis Sev-0.
- **Decisión:** Todo candidato RC exige 72h de Bake Time sin commits críticos; Gold Master se sella WORM con símbolos; Live despliega únicamente por Canary Rings 0–3 reversibles < 5 min.
- **Impacto en Ejecución:** Seguridad de lanzamiento comercial simultáneo en Steam, Apple App Store y Google Play.
- **Alineación Inter-Biblias:** PE-QA-1.0 (Certificación, Canary Rings, DRP y SOPs)
- **Capítulos Relacionados:** MDP-28, MDP-29, MDP-30, MDP-46

## Convenciones Oficiales de Identificadores
| Prefijo | Dominio | Patrón | Ejemplo | Propietario |
|---|---|---|---|---|
| `MDP-XX` | Capítulos del Plan Maestro | `MDP-01 .. MDP-50` | `MDP-23 (Vertical Slice)` | Executive Producer |
| `EP-` | Épicas Maestras de Backlog | `EP-<AREA>-<NNN>` | `EP-NET-004 (Red Autoritativa 32p)` | Head of Production |
| `MS-` | Puertas de Hito (Milestones) | `MS-<N>-<STAGE>` | `MS-2-VS / MS-5-RC` | Release Manager |
| `RSK-` | Riesgos Ejecutivos Activos | `RSK-<AREA>-<NNN>` | `RSK-MOB-002 (Throttling 6GB)` | CTO & Prod |
| `DEP-` | Contratos de Dependencia | `DEP-<SRC>-<DST>-<NN>` | `DEP-TB-NB-03 (Flags Misiones)` | Development Director |
| `BLD-` | Artefactos Inmutables CI | `BLD-<BRANCH>-<YYYYMMDD>.<N>` | `BLD-RC-20270914.3` | Build Lead |
| `EXT-` | Paquetes de Outsourcing | `EXT-<VENDOR>-<BATCH>` | `EXT-ENV-PORTKIT-02` | Art/Tech Prod |
| `EXP-` | Iniciativas de Expansión | `EXP-01..04-<NOMBRE>` | `EXP-01-GIBRALTAR` | Expansion Director |
| `ADR-MDP-` | Decisiones Ejecutivas MDP | `ADR-MDP-<NNN>` | `ADR-MDP-005` | Comité MDP |

## Glosario Ejecutivo
- **Puente de Ejecución (MDP vs Biblia)** *(Gobierno y Backlog)*: Rol exclusivo de PE-MDP-1.0: no crea reglas creativas ni arquitectónicas nuevas, sino que secuencia, presupuesta, asigna y verifica la construcción de lo ya aprobado en las Biblias. *(Caps.: MDP-01, MDP-02, MDP-06, MDP-38)*
- **PE-WSJF Prioritization Score** *(Gobierno y Backlog)*: Fórmula de priorización ponderada por reducción temprana de riesgo, desbloqueo de ruta crítica, impacto en core loop y reutilización arquitectónica dividida entre esfuerzo. *(Caps.: MDP-12, MDP-15, MDP-42)*
- **Vertical Increment** *(Gobierno y Backlog)*: Forma obligatoria de diseñar épicas e historias integrando lógica, tabla DataManager, interfaz, audio, guardado ISaveable y test automatizado de extremo a extremo. *(Caps.: MDP-10, MDP-11, MDP-23)*
- **Feature Flag Gate** *(Ingeniería, Git y CI)*: Interruptor configurable de tiempo de ejecución/compilación que permite fusionar código incompleto a develop cada día sin afectar a las pruebas ni activar funcionalidades no listas. *(Caps.: MDP-20, MDP-21, MDP-31)*
- **Red Build Stop-The-Line** *(Ingeniería, Git y CI)*: Regla P0 por la cual una rotura de compilación o test smoke en develop paraliza nuevos merges de features hasta restaurar el estado verde. *(Caps.: MDP-21, MDP-41, MDP-43)*
- **Asset Budget Gate** *(Ingeniería, Git y CI)*: Comprobación automatizada en CI que impide integrar modelos, texturas o bancos de audio cuyo peso o coste viole los límites de PE-AB-1.0, PE-AU-1.0 y PE-TB-1.0. *(Caps.: MDP-19, MDP-37, MDP-41)*
- **Vertical Slice (VS)** *(Hitos VS → Gold Master)*: Muestra jugable representativa de calidad comercial final (Sector 01 Costa Brava / Puerto del Faro, 45–60 min) usada para validar diversión, estética, audio y rendimiento móvil antes de Alpha. *(Caps.: MDP-23, MDP-24, MDP-25)*
- **Feature Freeze / Content Freeze / Code Freeze** *(Hitos VS → Gold Master)*: Secuencia progresiva de congelación: fin de nuevas mecánicas al cerrar Alpha, fin de nuevos assets/textos al cerrar Beta y bloqueo de código salvo Sev-0/1 en Release Candidate. *(Caps.: MDP-26, MDP-27, MDP-28)*
- **Bake Time (72h)** *(Hitos VS → Gold Master)*: Ventana mínima de observación continua en granja de pruebas y QA sin introducir nuevos commits antes de elevar un candidato RC a certificación de tiendas. *(Caps.: MDP-28, MDP-29, MDP-46)*
- **Inmutabilidad WORM de Gold Master** *(Hitos VS → Gold Master)*: Sellado de solo lectura con verificación SHA-256 del binario final v1.0 y sus símbolos de depuración tras la aprobación en Steam, Apple App Store y Google Play. *(Caps.: MDP-29, MDP-46)*
- **Pista A / Pista B Live Ops** *(Live Ops, KPIs y Certificación)*: Separación de equipos post-lanzamiento: Pista A atiende operación diaria, eventos mensuales y parches; Pista B construye temporadas futuras N+2 y las 4 expansiones. *(Caps.: MDP-31, MDP-32, MDP-33, MDP-47)*
- **Tubería N+2 de Temporadas** *(Live Ops, KPIs y Certificación)*: Colchón productivo donde conviven la temporada N en vivo, la N+1 en certificación/PTR y la N+2 en producción eliminando prisas y crunch. *(Caps.: MDP-33, MDP-35)*
- **GameDay de Lanzamiento** *(Live Ops, KPIs y Certificación)*: Simulacro integral previo a salida mundial probando picos ×3 de tráfico, saturación de colas, Kill Switches y conmutación DRP bajo cronómetro. *(Caps.: MDP-30, MDP-46)*
- **Anti-P2W Compliance Gate** *(Live Ops, KPIs y Certificación)*: Auditoría automatizada y humana obligatoria en Alpha, Beta, RC y cada rotación Live verificando que ningún ítem pago otorga ventaja estadística o bloquea contenido jugable. *(Caps.: MDP-03, MDP-26, MDP-31, MDP-45)*

## Historial de Versiones y Registro de Cambios
- **2026-10-18 · v0.5 · Head of Production & CTO** — Primera estructura de fases 1–7, estimación de pods y arquitectura monorepo Shared/Client/Server. *(BORRADOR REVISADO)*
- **2026-12-06 · v0.9 · Executive Producer & Development Director** — Sincronización de 9 Gates de PE-PR-1.0, Canary Rings de PE-QA-1.0 y presupuestos móviles multiplataforma. *(APROBADO PARA REVISIÓN CRUZADA)*
- **2026-12-07 · v1.0 · Dirección Ejecutiva Conjunta (CEO / CTO / Creative / Production)** — Promulgación oficial de PE-MDP-1.0 (50 capítulos, 7 fases detalladas, RACI, Gantt, 8 ADR-MDP, trazabilidad completa y glosario) completando el puente ejecutivo tras cerrar Rangos 1–8. *(APROBADO POR COMITÉ · VIGENTE)*
