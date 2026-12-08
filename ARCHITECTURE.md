# PROJECT ESTRECHO — Documento de Arquitectura Técnica y Plan Maestro (v0.1 → v1.2.5)

## 1. Evolución de Versiones Implementadas

- **v0.1 — Fundación Técnica**: 15 gestores base desacoplados, `EventBus` tipado, `ServiceRegistry`, menú principal, ajustes en 5 categorías, guardado multi-ranura versionado y contratos de interfaz modular.
- **v0.2 – v0.4 — Mundo Abierto, Supervivencia y Combate**: Mapa continuo de 3200×3200m (`WorldManager`), metabolismo de supervivencia y armas (`PlayerManager`, `InventoryManager`), y balística/cuerpo a cuerpo (`CombatManager`).
- **v0.5 – v0.7 — IA, Facciones, PNJs, Misiones e Historia**: Infectados (Caminantes, Corredores, Coloso), fauna (Ciervos, Lobos), facciones (Hermandad del Faro, Guardia del Estrecho, Cartel de la Bruma), diálogos interactivos y 4 capítulos de campaña con registros narrativos (`AIManager`, `QuestManager`, `FactionEconomyManager`).
- **v0.8 – v1.1 — Economía, Crafteo, Vehículos y Construcción**: Comercio dinámico ajustado por reputación, recetas de crafteo, vehículos conducibles con combustible (`VehicleManager`), construcción táctica sobre el terreno (`BuildingManager`), renderizado en tiempo real a 60fps y audio procedimental Web Audio.
- **v1.2.5 — Plan Maestro de Operaciones en Vivo y Monetización Justa (`LiveOpsManager`)**: Arquitectura completa de servicio a largo plazo con 12 pilares documentados y ejecutables: filosofía anti-P2W, ediciones, economía dual, tienda en 10 categorías, Pase del Estrecho de 100 niveles, 8 eventos mundiales conectados al clima, packs sin ventaja estadística, 4 expansiones, sistema de fidelización, calendario anual de 12 meses y roadmap a 5 años.
- **Game Design Bible 1.0 (`/GAME_DESIGN_BIBLE.md`)**: Documento Maestro oficial de 44 capítulos que gobierna la `Technical Bible` y todas las demás Biblias del estudio (`Art`, `Narrative`, `Business`, `QA`, `Production`, `Studio Manual`).
- **Technical Bible 1.0 (`/TECHNICAL_BIBLE.md`)**: Documento Maestro oficial de ingeniería (`PE-TB-1.0`, 50 capítulos, 8 ADRs y matriz completa de los 20 gestores) sobre Unity 6 LTS multiplataforma (PC, Tablets y Móviles).
- **Art Bible 1.0 (`/ART_BIBLE.md`)**: Documento Maestro oficial de dirección artística (`PE-AB-1.0`, 50 capítulos, paletas PBR, 8 ADRs artísticos, convenciones Unity, Matriz de Trazabilidad Bidireccional hacia GDB/TB y gobernanza del **Comité de Revisión de Biblias**).
- **Narrative Bible 1.0 (`/NARRATIVE_BIBLE.md`)**: Biblia Maestra del Universo (`PE-NB-1.0`, 50 capítulos, cronología completa, 8 regiones, 7 facciones, elenco profundo, 50 misiones principales de "Las Voces del Estrecho", radio 144.8 MHz, 8 ADRs narrativos y trazabilidad completa GDB/TB/AB).
- **Master Index 1.0 (`/MASTER_INDEX.md`)**: Documento Maestro de Índice y Gobernanza Documental (`PE-MI-1.0`, 12 secciones, orden de precedencia 1–8, matriz de responsabilidades, ciclo de vida en 7 etapas y registro de control de cambios).
- **Audio Bible 1.0 (`/AUDIO_BIBLE.md`)**: Biblia Maestra de Identidad Sonora (`PE-AU-1.0`, 50 capítulos, 6 leitmotivs, 7 identidades de facción, 8 paisajes regionales, mezcla 3D de 10 buses, radio 144.8 MHz libre de DMCA, optimización PC/Tablet/Móvil, 8 ADR-AUD y trazabilidad completa).
- **Sonic Identity Manual 1.0 (`/SONIC_IDENTITY_MANUAL.md`)**: Constitución de Marca Sonora complementaria y no redundante (`PE-SIM-1.0`, 50 capítulos, leyes de instrumentación principal/secundaria/prohibida, firma de regiones/facciones/personajes/estados emocionales, reglas del silencio vivo, protección de marca a 10 años, 8 ADR-SIM y Manifiesto final).
- **Production Bible 1.0 (`/PRODUCTION_BIBLE.md`)**: Biblia Maestra de Producción (`PE-PR-1.0`, 50 capítulos, 10 reglas anti-crunch, matriz RACI, 9 gates multiplataforma VS→GM→5 años, CI/CD, outsourcing, 8 ADR-PRD y glosario oficial).
- **QA & Live Operations Bible 1.0 (`/QA_LIVEOPS_BIBLE.md`)**: Biblia Maestra de QA, Certificación y Operación en Vivo (`PE-QA-1.0`, 50 capítulos, Sev-0..3, PC/Tablet/Móvil, Canary Rings 0–3, Kill Switches, DRP, 6 SOPs, 8 ADR-QA y glosario).
- **Studio Manual 1.0 (`/STUDIO_MANUAL.md`)**: Constitución del Estudio (`PE-SM-1.0`, 50 capítulos, 15 pilares, RACI organizativa, seguridad IP, política de IA, onboarding, PDCA, bienestar anti-burnout, evolución a 10 años, 8 ADR-SM y glosario) completando el 100 % de los Rangos 1–8 del `MASTER INDEX 1.0`.
- **Master Development Plan 1.0 (`/MASTER_DEVELOPMENT_PLAN.md`)**: Plan Ejecutivo de Desarrollo (`PE-MDP-1.0`, No Biblia · Puente de Ejecución, 50 capítulos, 7 fases desde Cimientos/Vertical Slice hasta Gold Master y Live Ops 5 años+, RACI, Gantt, Git/CI, KPIs, 8 ADR-MDP y glosario).
- **Auditoría Integral 1.0 (`/AUDITORIA_INTEGRAL.md`)**: Informe Ejecutivo Independiente de Certificación (`PE-AI-1.0`, No Biblia · 50 secciones, Cuadro de Mando de 12 documentos, RACI de auditoría, 5 observaciones factuales, 8 ADR-AI, Checklist 12/12, Glosario y Dictamen `CERTIFICADO PARA PRODUCCIÓN CON OBSERVACIONES`).
- **Sprint 0 — Foundation / Kernel (`/SPRINT_0_FOUNDATION_KERNEL.md`)**: Primer sprint técnico de ejecución (`PE-S0-1.0`, 50 apartados, Unity 6 LTS en 8 `.asmdef`, Git Flow + LFS, CI/CD, DI/EventBus/AtomicSave/Addressables/Streaming 400×400m, Perfiles PC/Tablet/Mobile 6 GB, paridad Kernel TS, DoR/DoD, Backlog y 8 ADR-S0).

---

## 2. Catálogo de los 20 Sistemas del Núcleo

- **Fase 0 (`FOUNDATION`)**: `EventManager`, `DataManager`, `SettingsManager`, `GameManager`
- **Fase 1 (`PLATFORM`)**: `InputManager`, `AudioManager`, `SaveManager`, `UIManager`
- **Fase 2 (`SIMULATION`)**: `DayNightManager`, `WeatherManager`, `WorldManager`
- **Fase 3 (`DOMAIN`)**: `InventoryManager`, `PlayerManager`, `FactionEconomyManager`, `CombatManager`, `VehicleManager`, `BuildingManager`, `QuestManager`, `AIManager`, `LiveOpsManager`

---

## 3. Documento Técnico v1.2.5 — Live Operations & Monetization Master Plan

1. **Filosofía del modelo económico**: Experiencia justa garantizada (0 pay-to-win, 0 loot boxes opacas), sostenibilidad financiera ética y límites estrictos frente a muros de pago artificiales.
2. **Modelo de negocio**: Ediciones **Estándar** (29,99 €), **Deluxe** (44,99 €) y **Coleccionista** (69,99 €). Todo el contenido jugable central, historia y eventos mundiales son gratuitos post-lanzamiento.
3. **Economía del juego**: Moneda gratuita **Créditos del Estrecho (CR)** para toda transacción funcional; moneda premium opcional **Faros (FL)** exclusivamente cosmética/ahorro no competitivo; comercio directo P2P seguro y Mercado Global con tasa anti-inflación del 5%.
4. **Tienda oficial (10 categorías)**: Cosméticos · Ropa · Mochilas · Apariencias de armas · Apariencias de barcos · Decoración de viviendas · Decoración de vehículos · Gestos y animaciones · Mascotas de refugio · Música para refugios.
5. **Pase del Estrecho**: 100 niveles completos con rama gratuita (incluyendo CR y FL gratuitos) y rama premium puramente estética + misiones semanales exclusivas.
6. **Eventos mundiales (8)**: Temporal de Levante, Festival del Puerto, Operación Gibraltar, Carnaval de Nueva Ceuta, Halloween, Navidad, Año Nuevo y Aniversario del juego; cada uno modifica clima, iluminación o encuentros temporalmente.
7. **Packs premium justos**: Pack Médico y Pack de Recursos (100% obtenibles jugando), Vehículos Especiales (diseño, pintura y sonido único con velocidad y resistencia idénticas) y Armas Conmemorativas (potencia idéntica, distinta historia, FX e inspección).
8. **Expansiones**: Gibraltar, Aeropuerto, Islas del Estrecho y La Sierra.
9. **Sistema de fidelización**: Recompensas por juego diario, completar eventos mundiales, ayudar a otros jugadores y participación en pruebas PTR.
10. **Operaciones en vivo**: Calendario anual continuo de 12 meses (Enero–Diciembre) para que el mundo nunca esté vacío.
11. **Roadmap de cinco años**: Planificación escalonada Año 1 → Año 5 en temporadas, expansiones, eventos, mecánicas y mejoras técnicas.
12. **Reglas de monetización (Prohibiciones)**: Prohibido comprar ventaja competitiva, poder exclusivo, armas superiores, vehículos con mejores estadísticas o bloquear contenido esencial tras pagos.

---

## 4. Tablas Registradas en `DataManager` (32)

`items` · `weapons` · `recipes` · `building_blueprints` · `factions` · `world_sectors` · `ai_archetypes` · `vehicles` · `story_lore` · `editions` · `store_categories` · `store_items` · `season_pass_tiers` · `world_events` · `premium_packs` · `expansions` · `annual_calendar` · `five_year_roadmap` · `monetization_rules` · `game_design_bible` · `technical_bible` · `art_bible` · `narrative_bible` · `master_index` · `audio_bible` · `sonic_identity` · `production_bible` · `qa_liveops_bible` · `studio_manual` · `master_dev_plan` · `audit_integral` · `sprint_zero_kernel`
