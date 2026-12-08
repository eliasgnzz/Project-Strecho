# PROJECT ESTRECHO — MASTER INDEX 1.0

**Código:** `PE-MI-1.0` · **Clasificación:** Documento Maestro de Índice y Gobernanza Documental · **Estado:** APROBADO · **Versión:** `1.0`
**Propietario:** Dirección del Proyecto · **Ámbito:** Global · **Fecha:** 2026-12-04

> “La excelencia no surge de añadir más sistemas, sino de mantener cada decisión alineada con una visión común.”

## 1. Propósito
El Master Index constituye el índice maestro de toda la documentación oficial de PROJECT ESTRECHO y la puerta de entrada única para todos los departamentos del estudio.
- Centralizar la estructura documental.
- Definir el estado de cada documento.
- Mantener la trazabilidad entre Biblias.
- Evitar duplicidades.
- Garantizar la coherencia del proyecto.
- Facilitar la incorporación de nuevos miembros al equipo.
- Servir como referencia única durante todo el ciclo de vida del proyecto.

## 2. Principios de Gobierno Documental
- Una única fuente oficial para cada tema.
- No duplicar información entre Biblias.
- Cada documento debe existir porque resuelve un problema concreto; si solo repite información de otra Biblia, no debe crearse.
- Referenciar siempre el documento correspondiente.
- Mantener consistencia entre departamentos.
- Registrar todas las decisiones importantes.
- Preservar el historial de cambios.

## 3. Reglas Fundamentales
- **Regla 1 — Estabilidad del Canon:** Las Biblias deben cambiar solo cuando sea realmente necesario. *(Prohibidas las alteraciones cosméticas o improvisadas sobre capítulos `APROBADOS`; toda propuesta requiere justificación técnica, económica o creativa verificable.)*
- **Regla 2 — Respeto de Precedencia:** Toda nueva funcionalidad deberá respetar las Biblias previamente aprobadas. *(Cualquier feature de Live Ops, expansión anual o parche debe probar alineación explícita con `PE-GDB-1.0`, `PE-TB-1.0`, `PE-AB-1.0` y `PE-NB-1.0` antes de su sprint.)*
- **Regla 3 — No Contradicción:** Ningún documento podrá contradecir otro documento aprobado. *(Ante choque normativo entre textos, prevalece estrictamente el Orden de Precedencia (1 → 8) hasta resolverse en comité.)*
- **Regla 4 — Control de Comité:** Toda modificación deberá pasar por el Comité de Revisión de Biblias. *(Cero commits de esquema, lore o diseño maestro publicados sin las cinco firmas de revisión cruzada y actualización del changelog.)*
- **Regla 5 — Calidad Sobre Volumen:** La calidad tendrá prioridad sobre la cantidad de contenido. *(Se rechaza contenido de relleno en misiones, sistemas redundantes o assets sin intención artística/narrativa clara.)*
- **Regla 6 — Puertas de Calidad por Sprint (Gates A–D · S3+ Gates A–E):** Ningún sprint puede declararse cerrado únicamente por porcentaje completado sin superar simultáneamente sus Puertas de Calidad (A–D en S0–S2; **A Funcional · B Arquitectura · C Rendimiento · D QA · E Integración** desde Sprint 3). *(Verificación automática obligatoria antes de habilitar el sprint siguiente.)*
- **Regla 7 — Regla Permanente de Reutilización (Sprint 3+):** Ningún sistema podrá implementarse de forma aislada. Todo componente deberá diseñarse pensando en su reutilización por el jugador, NPCs, IA, herramientas internas y futuras expansiones. *(Auditado en Gate B Arquitectura.)*

## 4. Estructura Documental Oficial
| Código | Documento | Versión | Estado | Categoría | Archivo | Alcance |
|---|---|---|---|---|---|---|
| `PE-MI-1.0` | **Master Index 1.0** | 1.0 | Aprobada · Gobernanza Central | Documentos Fundacionales | /MASTER_INDEX.md | 12 secciones rectoras |
| `PE-GDB-1.0` | **Game Design Bible 1.0** | 1.0 | Aprobada | Documentos Fundacionales | /GAME_DESIGN_BIBLE.md | 44 capítulos |
| `PE-TB-1.0` | **Technical Bible 1.0** | 1.0 | Aprobada | Documentos Fundacionales | /TECHNICAL_BIBLE.md | 50 capítulos · 8 ADRs |
| `PE-AB-1.0` | **Art Bible 1.0** | 1.0 | Aprobada | Documentos Fundacionales | /ART_BIBLE.md | 50 capítulos · 8 ADR-ART |
| `PE-NB-1.0` | **Narrative Bible 1.0** | 1.0 | Aprobada | Documentos Fundacionales | /NARRATIVE_BIBLE.md | 50 capítulos · 50 misiones · 8 ADR-NAR |
| `PE-LO-1.2.5` | **Live Operations & Monetization Master Plan v1.2.5** | 1.2 | Aprobada · Especificación v1.2.5 | Documentos Fundacionales | /ARCHITECTURE.md | 12 pilares operativos |
| `PE-AU-1.0` | **Audio Bible 1.0** | 1.0 | Aprobada | Documentos Fundacionales | /AUDIO_BIBLE.md | 50 capítulos · 8 ADR-AUD |
| `PE-SIM-1.0` | **Sonic Identity Manual 1.0** | 1.0 | Aprobada · Marca Sonora | Documentos Fundacionales | /SONIC_IDENTITY_MANUAL.md | 50 capítulos · 8 ADR-SIM |
| `PE-PR-1.0` | **Production Bible 1.0** | 1.0 | Aprobada · Ejecución | Documentos Fundacionales | /PRODUCTION_BIBLE.md | 50 capítulos · 8 ADR-PRD · RACI |
| `PE-QA-1.0` | **QA & Live Operations Bible 1.0** | 1.0 | Aprobada · Certificación y Live | Documentos Fundacionales | /QA_LIVEOPS_BIBLE.md | 50 capítulos · 8 ADR-QA · 6 SOP |
| `PE-SM-1.0` | **Studio Manual 1.0** | 1.0 | Aprobada · Constitución | Documentos Fundacionales | /STUDIO_MANUAL.md | 50 capítulos · 8 ADR-SM · RACI |
| `PE-MDP-1.0` | **Master Development Plan 1.0** | 1.0 | Aprobada · Puente de Ejecución | Documentos Fundacionales | /MASTER_DEVELOPMENT_PLAN.md | 50 capítulos · 7 Fases · 8 ADR-MDP · RACI |
| `PE-AI-1.0` | **Auditoría Integral 1.0** | 1.0 | Aprobada · Dictamen Certificado c/ Obs. | Documentos Fundacionales | /AUDITORIA_INTEGRAL.md | 50 secciones · Cuadro 12 Docs · 8 ADR-AI · RACI |
| `PE-S0-1.0` | **Sprint 0 — Foundation / Kernel** | 1.0 | Aprobada · Ejecución Kernel M1 | Documentos Fundacionales | /SPRINT_0_FOUNDATION_KERNEL.md | 50 apartados · 8 .asmdef · 12 Backlog · 8 ADR-S0 |
| `PE-WMPR-1.0` | **World Master Plan Review 1.0** | 1.0 | Aprobada · Ajustes Menores | Documentos Fundacionales | /WORLD_MASTER_PLAN_REVIEW.md | 50 apartados · 19 análisis · 16 nodos · 6 Ajustes |
| `PE-WMP-1.0` | **World Master Plan 1.0 (Mapa Oficial)** | 1.0 | Oficial · World Design | Documentos Fundacionales | /WORLD_MASTER_PLAN_1_0.md | 5 cláusulas · Plano Oficial · Rejilla 400×400m |
| `PE-S1-1.0` | **Sprint 1 — Core Gameplay Framework** | 1.0 | Completado · Primer Loop Jugable M1+ | Documentos Fundacionales | /SPRINT_1_CORE_GAMEPLAY.md | 50 apartados · 5 .asmdef · 6 Backlogs · 8 ADR-S1 · Loop Vivo |
| `PE-S2-1.0` | **Sprint 2 — World Streaming Foundation** | 1.0 | Completado · Streaming Mundo Abierto M2 | Documentos Fundacionales | /SPRINT_2_WORLD_STREAMING.md | 50 capítulos · 5 .asmdef · 5 Backlogs · 8 ADR-S2 · Motor Vivo |
| `PE-S3-1.0` | **Sprint 3 — Character Framework** | 1.0 | Completado · Character Framework M3 (Gates A–E) | Documentos Fundacionales | /SPRINT_3_CHARACTER_FRAMEWORK.md | 50 capítulos (16 campos) · 5 .asmdef · 7 Backlogs · 8 ADR-S3 · 15 Componentes |
| `PE-S4-1.0` | **Sprint 4 — Survival Framework** | 1.0 | Completado · Survival Framework M4 (Gates A–E) | Documentos Fundacionales | /SPRINT_4_SURVIVAL_FRAMEWORK.md | 50 capítulos (16 campos) · 5 .asmdef · 6 Backlogs · 8 ADR-S4 · #23 ISystem |
| `PE-CORP-PLAN` | **Corporate Documentation** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado |
| `PE-VS-PLAN` | **Vision Statement** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado |
| `PE-DDL-PLAN` | **Design Decision Log** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado (Complemento de ADRs) |
| `PE-RR-PLAN` | **Risk Register** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado (Consolida GDB-42, TB-48, AB-48, NB-46) |
| `PE-FR-PLAN` | **Franchise Roadmap** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado |
| `PE-MRD-PLAN` | **Master Release Documentation** | 0.0 | Documento Futuro | Documentos Futuros | Por crear | Planificado (Pre-Lanzamiento) |

## 5. Matriz de Responsabilidades
| Documento | Responsable Principal | Departamentos Implicados | Cadencia de Revisión |
|---|---|---|---|
| **Game Design Bible** | Game Director | Diseño, Programación, Arte | Por Hito Mayor / Pre-Temporada |
| **Technical Bible** | Technical Director | Ingeniería, QA | Por Arquitectura / Upgrade Engine |
| **Art Bible** | Art Director | Arte, UI, VFX | Por Bioma / Renovación Shader |
| **Narrative Bible** | Narrative Director | Guion, Diseño | Por Acto / Expansión / Evento |
| **Audio Bible** | Audio Director | Audio, Narrativa | Por Sesiones VO / Banco Sonoro |
| **Production Bible** | Production Director | Producción | Quincenal / Cierre de Sprint |
| **QA & LiveOps Bible** | QA Lead | QA, Backend | Continuo / Pre-Despliegue PTR |
| **Studio Manual** | Studio Director | Todo el estudio | Trimestral / Nuevas Incorporaciones |

## 6. Orden de Precedencia Oficial (1 → 8)
1. **Game Design Bible (`PE-GDB-1.0`)** — Soberanía sobre qué es el juego, mecánicas centrales, experiencia de jugador, economía anti-P2W y loops. *Regla:* Ninguna decisión técnica, visual o argumental puede invalidar la jugabilidad ni la filosofía justa definidas aquí.
2. **Technical Bible (`PE-TB-1.0`)** — Soberanía sobre arquitectura Unity 6 LTS, red autoritativa, memoria móvil/tablet, EventBus y persistencia. *Regla:* Si una ambición artística o narrativa rompe el frame-time (30/60fps) o memoria móvil, prevalecen las restricciones de TB.
3. **Art Bible (`PE-AB-1.0`)** — Soberanía sobre lenguaje visual, 60-30-10, PBR mediterráneo, legibilidad UI y contención estética anti-slop. *Regla:* Toda localización, personaje o prop narrativo debe ajustarse al tono realista y paletas aprobadas en AB.
4. **Narrative Bible (`PE-NB-1.0`)** — Soberanía sobre cronología, lore, facciones, 50 misiones, psicología de personajes y dirección actoral. *Regla:* Las voces, eventos y diseño sonoro deben respetar los hechos y registros del canon fijados en NB.
5. **Audio Bible 1.0 (`PE-AU-1.0`)** — Soberanía sobre mezcla espacial, música adaptativa, diseño acústico, prioridad de canales y estándares de locución. *Regla:* Subordinada a legibilidad de combate (GDB), presupuesto CPU audio (TB) y tono dramático/subtítulos (NB/AB).
6. **Production Bible 1.0 (`PE-PR-1.0`)** — Soberanía sobre organización, RACI, hitos, gates multiplataforma, pipelines, CI/CD, proveedores y cadencia de 5 años. *Regla:* Organiza el quién, cuándo y con qué capacidad ejecutar el canon sin alterar la calidad aprobada en 1–5.
7. **QA & Live Operations Bible 1.0 (`PE-QA-1.0`)** — Soberanía sobre criterios de validación, puertas de certificación, despliegues Canary, Rollback, Kill Switches, DRP y playbooks de crisis. *Regla:* Ejerce poder de veto técnico para bloquear una salida o parche que incumpla umbrales de calidad o seguridad definidos en 1–6.
8. **Studio Manual 1.0 (`PE-SM-1.0`)** — Soberanía sobre cultura organizativa, procesos humanos, onboarding, ética de IA, seguridad de IP, anti-burnout, mejora continua PDCA y evolución corporativa a 10 años. *Regla:* Cimenta cómo funciona el estudio respetando íntegramente las jerarquías creativas, técnicas, productivas y de calidad de 1–7.

## 7. Comité de Revisión de Biblias
1. **Justificación:** Exponer el problema real o necesidad de evolución que exige revisar un documento aprobado.
2. **Análisis de impacto:** Listar sistemas, capítulos cruzados, costes de memoria/rendimiento, UI y localización afectados.
3. **Revisión cruzada:** Inspección simultánea por los responsables de cada Biblia dependiente conforme a la Matriz de Responsabilidades.
4. **Validación:** Verificación en prototipo, tabla de `DataManager` o revisión editorial sin regresiones ni contradicciones.
5. **Actualización del historial de cambios:** Registro inmutable de fecha, versión `MAJOR.MINOR`, responsable, motivo y resultado en la Gestión de Cambios.

## 8. Matriz de Trazabilidad Maestra
| Código | Documento | Dependencias | Capítulos Relacionados | Impacto Potencial | Estado |
|---|---|---|---|---|---|
| `PE-GDB-1.0` | **Game Design Bible 1.0** | Ninguna (Precedencia #1) | GDB-01 a GDB-44 (44 capítulos) | Cualquier ajuste aquí impacta potencialmente a TB, AB, NB, Audio, Production y QA. | Aprobado |
| `PE-TB-1.0` | **Technical Bible 1.0** | PE-GDB-1.0 | TB-01 a TB-50 · ADR-001..008 · Matriz 20 Sistemas | Cambios en streaming, red o DataManager exigen revisar límites de AB (LODs), NB (flags) y QA. | Aprobado |
| `PE-AB-1.0` | **Art Bible 1.0** | PE-GDB-1.0, PE-TB-1.0 | AB-01 a AB-50 · Paletas 60-30-10 · ADR-ART-001..008 | Cambios de bioma, facción o HUD obligan a verificar coherencia estética de NB y límites de rendimiento de TB. | Aprobado |
| `PE-NB-1.0` | **Narrative Bible 1.0** | PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, Live Ops v1.2.5 | NB-01 a NB-50 · Misiones M-01..50 · ADR-NAR-001..008 | Alteraciones de facciones, muertes de personajes o cronología afectan Audio (VO), Live Ops y QA. | Aprobado |
| `PE-LO-1.2.5` | **Plan Maestro Live Ops v1.2.5** | PE-GDB-1.0, PE-TB-1.0 | 12 Pilares · Calendario 12M · Roadmap 5 Años | Ajustes de eventos o expansiones requieren validación anti-P2W (GDB), tono (AB) y arcos (NB). | Aprobado |
| `PE-AU-1.0` | **Audio Bible 1.0** | PE-GDB-1.0 (GDB-33), PE-TB-1.0 (TB-31), PE-AB-1.0, PE-NB-1.0 (NB-29, NB-30, NB-43), Live Ops v1.2.5 | AU-01 a AU-50 · 6 Leitmotivs · 7 Facciones · 8 Regiones · 10 Buses · 5 Emisoras · ADR-AUD-001..008 | Presupuestos de canales afectan móviles (TB), paridad anti-P2W (GDB/Live Ops) y subtítulos/accesibilidad (AB/NB). | Aprobado |
| `PE-SIM-1.0` | **Sonic Identity Manual 1.0** | PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0 | SIM-01 a SIM-50 · 17 Leyes de Instrumentación · 8 Personajes · 9 Estados Emocionales · ADR-SIM-001..008 | Gobierna la identidad estética y emocional de música, biomas, facciones, silencio y eventos a 10 años sin repetir tablas técnicas. | Aprobado |
| `PE-PR-1.0` | **Production Bible 1.0** | PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0 | PR-01 a PR-50 · Matriz RACI · 9 Gates · Cadencia 5 Años · 8 ADR-PRD · Glosario | Gobierna hitos VS→GM, congelaciones Feature/Content/Code, CI/CD y cadencia Pista A/B de 5 años sin contradecir 1–5. | Aprobado |
| `PE-QA-1.0` | **QA & Live Operations Bible 1.0** | PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-PR-1.0, Live Ops v1.2.5 | QA-01 a QA-50 · RACI · Sev-0..3 · PC/Tablet/Móvil · Canary Rings · Playbooks · 6 SOPs · 8 ADR-QA | Criterios bloqueantes y poder de veto regulan cada Gate, Build, certificación Steam/iOS/Android, despliegues Ring 0–3 y operación 24/7. | Aprobado |
| `PE-SM-1.0` | **Studio Manual 1.0** | PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-SIM-1.0, PE-PR-1.0, PE-QA-1.0 | SM-01 a SM-50 · 15 Pilares · RACI · PDCA · Evolución 10 Años · 8 ADR-SM · Glosario | Gobierna el funcionamiento humano, ético, legal, de seguridad y de mejora continua de todo el estudio sin contradecir 1–7. | Aprobado |
| `PE-MDP-1.0` | **Master Development Plan 1.0 (Puente Ejecutivo)** | PE-MI-1.0, PE-GDB-1.0..PE-SM-1.0, Live Ops v1.2.5 | MDP-01 a MDP-50 · 7 Fases · Gantt M1..M7 · RACI · 8 ADR-MDP · Glosario | Transforma los documentos fundacionales aprobados en ejecución diaria sin duplicar ni contradecir las Biblias 1–8. | Aprobado |
| `PE-AI-1.0` | **Auditoría Integral 1.0 (Certificación Ejecutiva)** | PE-MI-1.0..PE-MDP-1.0, Live Ops v1.2.5 | AI-01 a AI-50 · Cuadro 12 Docs · Hallazgos/Obs./Rec. · 8 ADR-AI · Dictamen Final | Certifica madurez y preparación para producción (96.4 % · 0 Sev-0) sin modificar ninguna Biblia aprobada. | Aprobado |
| `PE-S0-1.0` | **Sprint 0 — Foundation / Kernel** | PE-MI-1.0, PE-TB-1.0, PE-PR-1.0, PE-QA-1.0, PE-MDP-1.0, PE-AI-1.0 | S0-01 a S0-50 · 8 .asmdef · Git/CI · Kernel Core · Perfiles PC/Tablet/Móvil 6 GB · DoR/DoD · 8 ADR-S0 | Construye el núcleo técnico oficial y atiende OBS-03/REC-01..02 para habilitar Vertical Slice (M2). | Aprobado |
| `PE-WMPR-1.0` | **World Master Plan Review 1.0** | PE-MI-1.0, PE-GDB-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-S0-1.0 | WMPR-01 a WMPR-50 · 19 Análisis · AJ-WMP-01..06 | Audita y aprueba con ajustes menores el plano oficial sin modificar Biblias ni geografía. | Aprobado |
| `PE-WMP-1.0` | **World Master Plan 1.0 (Mapa Oficial)** | PE-WMPR-1.0, PE-MI-1.0, PE-S0-1.0 | 5 Cláusulas · 16 Nodos · Compatibilidad 400×400m | Fija el plano oficial para World Design y todo el ciclo VS → Live Ops. | Aprobado |
| `PE-S1-1.0` | **Sprint 1 — Core Gameplay Framework** | PE-MI-1.0, PE-S0-1.0, PE-WMP-1.0, PE-GDB-1.0, PE-TB-1.0 | S1-01 a S1-50 · 5 .asmdef · UML + 4 Mermaid · 6 Backlogs · 8 ADR-S1 | Primer framework jugable real multiplataforma sobre Kernel Sprint 0 y Base Vigía Sur (S_1_5). | Aprobado |
| `PE-S2-1.0` | **Sprint 2 — World Streaming Foundation** | PE-MI-1.0, PE-S0-1.0, PE-WMP-1.0, PE-S1-1.0, PE-TB-1.0, PE-AB-1.0, PE-AU-1.0, PE-QA-1.0 | S2-01 a S2-50 · 5 .asmdef · UML + 3 Mermaid · Presupuestos PC/Tablet/Mobile · 5 Backlogs · 8 ADR-S2 | Habilita mundo abierto continuo sin pantallas de carga sobre cuadrantes 400×400 m (>100 km²) manteniendo intacto el canon. | Aprobado |
| `PE-S3-1.0` | **Sprint 3 — Character Framework** | PE-MI-1.0, PE-S0-1.0, PE-S1-1.0, PE-S2-1.0, PE-WMP-1.0, PE-TB-1.0, PE-AB-1.0, PE-NB-1.0, PE-AU-1.0, PE-QA-1.0 | S3-01 a S3-50 · 15 Componentes · 10 Categorías · 5 .asmdef · 7 Backlogs · Gates A–E · 8 ADR-S3 | Consolida el Framework Universal de Personajes y la Regla Permanente de Reutilización para habilitar Sprint 4 sin alterar canon ni geografía. | Aprobado |
| `PE-S4-1.0` | **Sprint 4 — Survival Framework** | PE-MI-1.0, PE-S0-1.0, PE-S1-1.0, PE-S2-1.0, PE-S3-1.0, PE-WMP-1.0, PE-GDB-1.0, PE-TB-1.0, PE-QA-1.0 | S4-01 a S4-50 · 8 Estados Alterados · 5 .asmdef · 6 Backlogs · Gates A–E · 8 ADR-S4 | Implementa supervivencia universal reutilizable (Jugador/NPC/Fauna), curvas progresivas no punitivas y balance por datos habilitando Sprint 5 sin modificar Biblias ni WMP. | Aprobado |

## 9. Ciclo de Vida Documental
1. **Borrador** *(Autor / Lead del Documento)*: Redacción completa siguiendo plantilla oficial de capítulos, sin placeholders ni contradicciones obvias.
2. **Revisión Técnica** *(Technical Director & Leads Especialistas)*: Verificación de viabilidad en Unity 6 LTS, memoria multiplataforma, EventBus y contratos de DataManager.
3. **Revisión Cruzada** *(Departamentos Implicados (Matriz Sección 5))*: Comprobación bidireccional frente a las Biblias de orden superior y actualización de Matrices de Trazabilidad.
4. **Aprobación** *(Comité de Revisión de Biblias)*: Dictamen formal sin objeciones tras cumplir los 5 pasos (Justificación, Impacto, Revisión, Validación, Historial).
5. **Publicación** *(Dirección del Proyecto / Build Pipeline)*: Publicación sincronizada en repositorio Markdown, tabla DataManager y visor in-app bajo etiqueta `MAJOR.MINOR`.
6. **Mantenimiento** *(Propietario Principal del Documento)*: Auditorías periódicas ante parches, temporadas y expansiones asegurando cero deriva silenciosa del canon.
7. **Archivado (si procede)** *(Dirección del Proyecto)*: Preservación histórica de versiones sustituidas con marca explícita de obsolescencia sin borrar trazabilidad.

## 10. Control de Versiones
Formato `MAJOR.MINOR` (1.0, 1.1, 2.0).
- **MINOR:** Incrementos MINOR (ej. 1.0 → 1.1) se reservan para ampliaciones compatibles hacia atrás: añadir misiones de temporada, nuevas tablas cosméticas anti-P2W o clarificaciones que no rompen contratos previos.
- **MAJOR:** Las versiones MAJOR (ej. 1.0 → 2.0) solo se utilizarán cuando existan cambios estructurales significativos en arquitectura base, reglas centrales del juego o reorganización completa de sistemas.

## 11. Gestión de Cambios
- **2026-Q1 · v0.1 · Technical Director** — Establecimiento de la arquitectura base desacoplada (EventBus, ServiceRegistry y 15 gestores iniciales). *(Afectadas: Technical Bible, Studio Architecture · Dictamen: APROBADO)*
- **2026-Q2 · v0.7 · Game Director & Narrative Director** — Implementación del bucle completo de supervivencia, IA, facciones base, Frecuencia 144.8 MHz y economía dinámica. *(Afectadas: Game Design Bible, Narrative Bible · Dictamen: APROBADO)*
- **2026-Q3 · v1.2 (v1.2.5) · Game Director & Live Ops Lead** — Formalización del Plan Maestro de Operaciones en Vivo y Monetización Justa anti-P2W a 5 años. *(Afectadas: Game Design Bible, Technical Bible, QA & LiveOps Bible · Dictamen: APROBADO)*
- **2026-Q4 · v1.0 (GDB / TB / AB) · Game, Technical & Art Directors** — Consolidación fundacional de las Biblias de Diseño (44 caps.), Ingeniería Unity 6 LTS (50 caps.) y Arte (50 caps.). *(Afectadas: Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-04 · v1.0 (NB) · Narrative Director** — Publicación de Narrative Bible 1.0 (50 capítulos, cronología 2014–Año 5, 8 regiones, 7 facciones, 50 misiones). *(Afectadas: Narrative Bible 1.0, Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-04 · v1.0 (MI) · Dirección del Proyecto** — Promulgación de MASTER INDEX 1.0 (PE-MI-1.0) como índice único, orden de precedencia 1–8 y norma de gobernanza. *(Afectadas: Todas las Biblias Fundacionales, en Desarrollo y Futuras · Dictamen: APROBADO · VIGENTE)*
- **2026-12-04 · v1.0 (AU) · Audio Director & Technical Audio Director** — Publicación oficial de Audio Bible 1.0 (PE-AU-1.0): 50 capítulos, 6 leitmotivs, 7 facciones, 8 regiones, mezcla 3D, radio 144.8 MHz, optimización PC/Tablet/Móvil y 8 ADR-AUD. *(Afectadas: Audio Bible 1.0, Master Index 1.0, Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0, Narrative Bible 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-04 · v1.0 (SIM) · Audio Director, Music Director & Brand Audio Director** — Publicación de Sonic Identity Manual 1.0 (PE-SIM-1.0) y formalización de la regla de existencia no redundante en documentos complementarios. *(Afectadas: Sonic Identity Manual 1.0, Audio Bible 1.0, Master Index 1.0, Art Bible 1.0, Narrative Bible 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-07 · v1.0 (PR) · Executive Producer, Studio Director & Development Director** — Promulgación de PRODUCTION BIBLE 1.0 (PE-PR-1.0): 50 capítulos, RACI del estudio, 9 puertas de entrega (Preprod → Launch → Live 5Y), CI/CD, proveedores externos, 8 ADR-PRD y glosario. *(Afectadas: Production Bible 1.0, Master Index 1.0, Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0, Narrative Bible 1.0, Audio Bible 1.0, Sonic Identity Manual 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-07 · v1.0 (QA) · Executive QA Director, Live Operations Director & Release Manager** — Promulgación de QA & LIVE OPERATIONS BIBLE 1.0 (PE-QA-1.0): 50 capítulos, RACI operativo, matriz Sev-0..Sev-3, compatibilidad PC/Tablet/Móvil, Canary Rings, playbooks de crisis, DRP, 6 SOPs, 8 ADR-QA y glosario. *(Afectadas: QA & Live Operations Bible 1.0, Master Index 1.0, Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0, Narrative Bible 1.0, Audio Bible 1.0, Sonic Identity Manual 1.0, Production Bible 1.0 · Dictamen: APROBADO POR COMITÉ)*
- **2026-12-07 · v1.0 (SM) · CEO, Studio Director, Executive Producer & Dirección de Gobernanza** — Promulgación de STUDIO MANUAL 1.0 (PE-SM-1.0): Constitución del Estudio en 50 capítulos, 15 Pilares, RACI organizativa, ética de IA y seguridad de IP, bienestar anti-burnout, mejora continua PDCA, evolución a 10 años, 8 ADR-SM y glosario. *(Afectadas: Studio Manual 1.0, Master Index 1.0, Game Design Bible 1.0, Technical Bible 1.0, Art Bible 1.0, Narrative Bible 1.0, Audio Bible 1.0, Sonic Identity Manual 1.0, Production Bible 1.0, QA & Live Operations Bible 1.0 · Dictamen: APROBADO POR COMITÉ · RANGOS 1–8 COMPLETOS)*
- **2026-12-07 · v1.0 (MDP) · Executive Producer, Studio Director, CTO, Creative Director & Head of Production** — Promulgación de MASTER DEVELOPMENT PLAN 1.0 (PE-MDP-1.0): documento ejecutivo puente (No Biblia) con 50 capítulos, 7 fases (Cimientos → VS → Alpha → Beta → RC → GM → Live 5Y+), RACI, Gantt, arquitectura Git/CI, 8 ADR-MDP, trazabilidad y glosario. *(Afectadas: Master Development Plan 1.0, Master Index 1.0, Todas las Biblias Aprobadas 1–8, Live Ops v1.2.5 · Dictamen: APROBADO POR COMITÉ · EJECUCIÓN ACTIVA)*
- **2026-12-07 · v1.0 (AI) · Comité Ejecutivo de Auditoría (12 Direcciones)** — Emisión de AUDITORÍA INTEGRAL 1.0 (PE-AI-1.0): informe independiente (No Biblia) de 50 secciones sobre los 12 documentos aprobados, 494 capítulos, 72 ADRs y arquitectura de workspace. *(Afectadas: Auditoría Integral 1.0, Corpus Completo PROJECT ESTRECHO · Dictamen: CERTIFICADO PARA PRODUCCIÓN CON OBSERVACIONES)*
- **2026-12-07 · v1.0 (S0) · CTO, Lead Software Architect, Technical Director, DevOps Lead & Principal Unity Engineer** — Ejecución de SPRINT 0 — FOUNDATION / KERNEL (PE-S0-1.0): 50 apartados técnicos, árbol Unity 6 LTS + 8 `.asmdef`, Git Flow/LFS, CI/CD, Bootstrap/DI/EventBus/AtomicSave/Streaming 400×400m, Perfiles PC/Tablet/Móvil 6 GB, DoR/DoD, Backlog y 8 ADR-S0. *(Afectadas: Sprint 0 Kernel (PE-S0-1.0), Master Development Plan 1.0 · Dictamen: APROBADO · KERNEL M1 EN EJECUCIÓN)*
- **2026-12-07 · v1.0 (WMPR / WMP) · Comité Oficial de Revisión del Mundo** — Emisión de WORLD MASTER PLAN REVIEW 1.0 (PE-WMPR-1.0) en 50 apartados + 19 análisis y promulgación oficial del WORLD MASTER PLAN 1.0 (PE-WMP-1.0) como mapa definitivo de producción compatible con streaming 400×400 m. *(Afectadas: World Master Plan 1.0 (PE-WMP-1.0), World Master Plan Review 1.0 (PE-WMPR-1.0), Master Index 1.0 · Dictamen: APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES)*
- **2026-12-07 · v1.0 (S1) · Lead Gameplay, CTO, Gameplay/UX/Network Directors & Executive Producer** — Cierre e implementación de SPRINT 1 — CORE GAMEPLAY FRAMEWORK (PE-S1-1.0): 50 apartados técnicos, 5 `.asmdef` leaf, FSM 9 estados, locomoción/crouch/jump/vault, cámara/retícula dinámica, `IInteractable`/loot, inventario 24 slots/45kg, hotbar 0–5, HUD, Pausa, Opciones, Save/Load v2 y paridad táctil PC/Tablet/Móvil. *(Afectadas: Sprint 1 Core Gameplay Framework (PE-S1-1.0), Master Index 1.0 · Dictamen: COMPLETADO AL 100 % · LISTO SPRINT 2)*
- **2026-12-08 · v1.0 (S2) · Principal Engine Programmer, CTO, Technical/Performance/Streaming Directors & Executive Producer** — Cierre e implementación de SPRINT 2 — WORLD STREAMING FOUNDATION (PE-S2-1.0): 50 capítulos completos, `WorldStreamingManager` (#21 `ISystem` + `ISaveable` + `IReplicable`), 5 `.asmdef`, predicción vectorial, histéresis 40 m, Addressables, Spawners/Pooling, LOD/Occlusion/Frustum, presupuestos 10 KPIs PC/Tablet/Mobile 6 GB, 5 Backlogs y 8 ADR-S2. *(Afectadas: Sprint 2 World Streaming Foundation (PE-S2-1.0), Master Index 1.0 · Dictamen: COMPLETADO AL 100 % · LISTO SPRINT 3)*
- **2026-12-08 · v1.0 (PE-QGF-1.0) · CTO, QA Director, Performance Director & Executive Producer** — Promulgación de la Política Oficial de Puertas de Calidad por Sprint (**Gate A Funcional · Gate B Rendimiento · Gate C QA 0 Sev-0/1 · Gate D Integración**) vinculada al motor en vivo y `DataManager`. *(Afectadas: Master Index 1.0, Sprint 0, Sprint 1, Sprint 2 · Dictamen: VIGENTE · 4/4 GATES CERTIFICADOS)*
- **2026-12-08 · v1.0 (S3) · Character, Gameplay, Animation, AI, Technical, CTO & Executive Producer** — Cierre e implementación de **SPRINT 3 — CHARACTER FRAMEWORK (PE-S3-1.0)**: 50 capítulos (16 campos), `CharacterFrameworkManager` (#22 `ISystem` + `ISaveable` + `IReplicable`), 15 componentes reutilizables para 10 categorías, 5 `.asmdef`, Animator Override/IK/Root Motion, 7 Backlogs, 8 ADR-S3, Regla Permanente de Reutilización (#7) y 5 Puertas A–E. *(Afectadas: Sprint 3 (PE-S3-1.0), Master Index 1.0, Política Gates A–E · Dictamen: COMPLETADO AL 100 % · 5/5 GATES PASS · LISTO SPRINT 4)*
- **2026-12-08 · v1.0 (S4) · Survival, Systems/Medical, UX, Network, Technical Directors, CTO & Executive Producer** — Cierre e implementación de **SPRINT 4 — SURVIVAL FRAMEWORK (PE-S4-1.0)**: 50 capítulos (16 campos), `SurvivalManager` (#23 `ISystem` + `ISaveable` + `IReplicable`), `SurvivalComponent` reutilizable en Jugador/NPC/Fauna, digestión simplificada, trauma/lesiones/sangrado/dolor, patologías, termorregulación climática, refugios, carga progresiva, balance 100 % por datos, 6 Backlogs, 8 ADR-S4 y 5 Puertas A–E. *(Afectadas: Sprint 4 (PE-S4-1.0), Master Index 1.0, Política Gates A–E · Dictamen: COMPLETADO AL 100 % · 5/5 GATES PASS · LISTO SPRINT 5)*

## 12. Objetivo Final
El Master Index es la puerta de entrada a toda la documentación oficial de PROJECT ESTRECHO. Su misión es garantizar que todas las áreas del proyecto trabajen sobre una única base documental, manteniendo coherencia, trazabilidad y estabilidad durante el desarrollo, lanzamiento y evolución del juego.