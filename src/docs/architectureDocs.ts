import { LanguageCode, SystemInitPhase } from '../engine/types';

export interface SystemDocEntry {
  readonly id: string;
  readonly phase: SystemInitPhase;
  readonly interfaces: readonly string[];
  readonly summary: Record<LanguageCode, string>;
  readonly futureExpansion: Record<LanguageCode, string>;
}

export const SYSTEM_ARCHITECTURE_DOCS: readonly SystemDocEntry[] = [
  {
    id: 'GameManager',
    phase: SystemInitPhase.FOUNDATION,
    interfaces: ['ISystem'],
    summary: {
      es: 'Orquestador principal del ciclo de vida (FSM: BOOTING, MAIN_MENU, LOADING, IN_GAME, PAUSED, GAME_OVER, EXIT_STANDBY), locomoción WASD y bucle de simulación a 60fps.',
      en: 'Master lifecycle orchestrator (FSM: BOOTING, MAIN_MENU, LOADING, IN_GAME, PAUSED, GAME_OVER, EXIT_STANDBY), WASD locomotion, and 60fps simulation loop.',
    },
    futureExpansion: {
      es: 'Añadir sub-estados de emparejamiento multijugador y sincronización de sesión remota.',
      en: 'Add multiplayer matchmaking sub-states and remote session handshake.',
    },
  },
  {
    id: 'EventManager',
    phase: SystemInitPhase.FOUNDATION,
    interfaces: ['ISystem'],
    summary: {
      es: 'Bus de eventos tipado con suscripción por prioridad (`emit`) y cola diferida de fin de fotograma (`queue` + `flushQueue`) para desacoplar los 23 sistemas.',
      en: 'Typed event bus with priority subscription (`emit`) and deferred end-of-frame queuing (`queue` + `flushQueue`) decoupling all 23 systems.',
    },
    futureExpansion: {
      es: 'Replicar selectivamente eventos críticos por WebSocket/WebRTC hacia clientes conectados.',
      en: 'Selectively replicate critical domain events over WebSocket/WebRTC to connected clients.',
    },
  },
  {
    id: 'DataManager',
    phase: SystemInitPhase.FOUNDATION,
    interfaces: ['ISystem'],
    summary: {
      es: 'Registro inmutable de catálogos v2.2 (51 tablas: juego, Live Ops, Biblias, MI, MDP, AI, S0, WMPR, WMP 1.0, S1, S2, Gates, S3 Characters y S4 Survival).',
      en: 'Immutable registry for v2.2 static catalogs (51 tables: game, Live Ops, Bibles, MI, MDP, AI, S0, WMPR, WMP 1.0, S1, S2, Gates, S3 Characters, and S4 Survival).',
    },
    futureExpansion: {
      es: 'Soportar carga dinámica de paquetes de contenido o mods JSON validados por esquema.',
      en: 'Support dynamic loading of schema-validated JSON content packs or mods.',
    },
  },
  {
    id: 'SettingsManager',
    phase: SystemInitPhase.FOUNDATION,
    interfaces: ['ISystem'],
    summary: {
      es: 'Gestiona Gráficos, Sonido, Controles, Idioma y Accesibilidad con persistencia inmediata y emisión reactiva vía EventBus.',
      en: 'Manages Graphics, Audio, Controls, Language, and Accessibility with immediate persistence and EventBus broadcast.',
    },
    futureExpansion: {
      es: 'Añadir perfiles de usuario sincronizados en la nube.',
      en: 'Add cloud-synced user profiles.',
    },
  },
  {
    id: 'InputManager',
    phase: SystemInitPhase.PLATFORM,
    interfaces: ['ISystem'],
    summary: {
      es: 'Traduce entradas físicas a `InputAction` semánticas por contexto (`MENU`, `GAMEPLAY`, `UI_PANEL`, `REBINDING`) y seguimiento continuo de teclas pulsadas.',
      en: 'Translates raw inputs into context-filtered `InputAction` events (`MENU`, `GAMEPLAY`, `UI_PANEL`, `REBINDING`) and continuous held-key state.',
    },
    futureExpansion: {
      es: 'Integrar Gamepad API y buffer de entrada para predicción en red.',
      en: 'Integrate Gamepad API and input buffering for client-side prediction.',
    },
  },
  {
    id: 'AudioManager',
    phase: SystemInitPhase.PLATFORM,
    interfaces: ['ISystem'],
    summary: {
      es: 'Mezclador lógico por buses y síntesis Web Audio en tiempo real para UI, disparos (pistola, escopeta, fusil, francotirador), recargas, impactos, construcción y misiones.',
      en: 'Logical bus mixer and real-time Web Audio synthesis for UI, firearms, reloads, impacts, building, and quests.',
    },
    futureExpansion: {
      es: 'Conectar atenuación espacial HRTF por distancia al jugador y bandas musicales dinámicas.',
      en: 'Attach distance-based HRTF spatial attenuation and dynamic music stems.',
    },
  },
  {
    id: 'SaveManager',
    phase: SystemInitPhase.PLATFORM,
    interfaces: ['ISystem'],
    summary: {
      es: 'Persistencia multi-ranura versionada que serializa Mundo, Inventario, Jugador, Facciones, Vehículos, Construcciones, Clima, Ciclo Solar y Misiones.',
      en: 'Versioned multi-slot persistence serializing World, Inventory, Player, Factions, Vehicles, Buildings, Weather, Solar Clock, and Quests.',
    },
    futureExpansion: {
      es: 'Implementar `CloudStorageAdapter` para partidas guardadas remotas.',
      en: 'Implement `CloudStorageAdapter` for remote cloud saves.',
    },
  },
  {
    id: 'UIManager',
    phase: SystemInitPhase.PLATFORM,
    interfaces: ['ISystem'],
    summary: {
      es: 'Orquesta los 8 paneles RPG interactivos (`inventory`, `quests`, `map`, `player_status`, `notifications`, `dialogue`, `trade`, `building`) y la cola de avisos.',
      en: 'Orchestrates all 8 interactive RPG panels and the EventBus-fed notification queue.',
    },
    futureExpansion: {
      es: 'Añadir marcadores personalizados sobre el mapa táctico e historial de chat cooperativo.',
      en: 'Add custom map pins and cooperative chat log.',
    },
  },
  {
    id: 'DayNightManager',
    phase: SystemInitPhase.SIMULATION,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Reloj solar de 24h (`DAWN`, `DAY`, `DUSK`, `NIGHT`) que modula la iluminación atmosférica del mundo abierto y respeta la autoridad de red.',
      en: '24h solar clock (`DAWN`, `DAY`, `DUSK`, `NIGHT`) modulating open-world lighting and respecting network authority.',
    },
    futureExpansion: {
      es: 'Enlazar ciclos térmicos nocturnos y mutaciones de agresividad de hordas.',
      en: 'Bind nocturnal thermal drops and horde aggression modifiers.',
    },
  },
  {
    id: 'WeatherManager',
    phase: SystemInitPhase.SIMULATION,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Estados climáticos (`FOG`, `OVERCAST`, `CLEAR`, `RAIN`, `STORM`) renderizados en el lienzo abierto con interpolación y sincronización.',
      en: 'Atmospheric states (`FOG`, `OVERCAST`, `CLEAR`, `RAIN`, `STORM`) rendered over the open-world canvas with sync support.',
    },
    futureExpansion: {
      es: 'Añadir atenuación acústica bajo tormenta y recolección de agua de lluvia.',
      en: 'Add storm acoustic occlusion and rainwater collection.',
    },
  },
  {
    id: 'WorldManager',
    phase: SystemInitPhase.SIMULATION,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Genera el mundo abierto costero de 3200×3200m por semilla: línea de costa, carreteras, 6 POIs, obstáculos, cajas de botín y PNJs de facción.',
      en: 'Generates the seeded 3200×3200m coastal strait open world: shoreline, roads, 6 POIs, obstacles, loot crates, and faction NPCs.',
    },
    futureExpansion: {
      es: 'Dividir en chunks dinámicos bajo demanda para mapas aún mayores.',
      en: 'Partition into on-demand streaming chunks for larger worlds.',
    },
  },
  {
    id: 'WorldStreamingManager',
    phase: SystemInitPhase.SIMULATION,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Orquestador de streaming abierto 400×400 m (PE-S2-1.0): anillo 3×3, predicción vectorial de movimiento, histéresis 40 m, presupuestos RAM/VRAM PC/Tablet/Mobile, atmósfera regional y frustum culling.',
      en: '400x400m open-world streaming orchestrator (PE-S2-1.0): 3x3 ring, velocity-vector lookahead, 40m hysteresis, PC/Tablet/Mobile RAM/VRAM budgets, regional atmosphere, and frustum culling.',
    },
    futureExpansion: {
      es: 'Escalar la malla determinista más allá de 100 km² integrando escenas aditivas de expansiones Live Ops.',
      en: 'Scale deterministic grid beyond 100 km2 integrating additive Live Ops expansion sectors.',
    },
  },
  {
    id: 'PlayerManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Gestiona salud, energía, hambre, sed, exposición infecciosa, nivel RPG, créditos, equipo de armas, cargadores y linterna táctica.',
      en: 'Manages health, stamina, hunger, thirst, infection exposure, RPG level, credits, weapon loadout, magazines, and tactical flashlight.',
    },
    futureExpansion: {
      es: 'Añadir árbol de habilidades pasivas y ranuras de armadura.',
      en: 'Add passive perk tree and armor equipment slots.',
    },
  },
  {
    id: 'InventoryManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Mochila apilable con peso en kilogramos, consumo médico/alimentario, equipamiento de armas y persistencia por ranuras.',
      en: 'Weight-tracked stackable backpack supporting medical/food consumption, weapon equipping, and slot persistence.',
    },
    futureExpansion: {
      es: 'Añadir contenedores de almacenamiento base y transferencia de carga en vehículos.',
      en: 'Add base storage chests and vehicle trunk cargo transfer.',
    },
  },
  {
    id: 'CombatManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem'],
    summary: {
      es: 'Balística en tiempo real, dispersión de escopeta, arco cuerpo a cuerpo, partículas de impacto, fogonazo y emisión de ruido acústico.',
      en: 'Real-time ballistics, shotgun pellet spread, melee arcs, muzzle flashes, impact particles, and acoustic noise emission.',
    },
    futureExpansion: {
      es: 'Incorporar granadas fragmentarias y penetración balística por material.',
      en: 'Incorporate fragmentation grenades and material-based ballistic penetration.',
    },
  },
  {
    id: 'VehicleManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Simula vehículos conducibles (`Todoterreno 4x4`, `Camioneta`) con física de dirección, consumo de combustible, repostaje, faros y atropello.',
      en: 'Simulates drivable vehicles (`4x4 Off-Roader`, `Supply Pickup`) with steering physics, fuel burn, refueling, headlights, and ramming.',
    },
    futureExpansion: {
      es: 'Añadir reparación con chatarra y maletero de inventario compartido.',
      en: 'Add scrap repairs and shared vehicle trunk inventory.',
    },
  },
  {
    id: 'BuildingManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Construcción libre sobre el terreno (Fogata curativa/cocina, Barricadas, Muros, Balizas de luz y Torretas centinelas automáticas).',
      en: 'Free-form terrain building (Campfire healing/cooking, Barricades, Scrap Walls, Light Beacons, and automated Sentry Turrets).',
    },
    futureExpansion: {
      es: 'Permitir desmantelamiento con recuperación parcial de materiales y reparación.',
      en: 'Allow dismantling with partial material recovery and structure repairs.',
    },
  },
  {
    id: 'FactionEconomyManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Reputación entre facciones (`Hermandad`, `Guardia`, `Cartel`), precios dinámicos de compra/venta con mercaderes y sistema completo de crafteo.',
      en: 'Faction standing (`Brotherhood`, `Guard`, `Cartel`), dynamic vendor barter pricing, and complete crafting recipe execution.',
    },
    futureExpansion: {
      es: 'Añadir patrullas de facción dinámicas según nivel de reputación.',
      en: 'Spawn dynamic faction patrols scaling with player reputation.',
    },
  },
  {
    id: 'QuestManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Campaña narrativa de 4 misiones principales, seguimiento automático por EventBus, recompensas RPG y archivos de historia desbloqueables.',
      en: '4-chapter narrative campaign, EventBus-driven objective tracking, RPG rewards, and unlockable Story Lore records.',
    },
    futureExpansion: {
      es: 'Añadir misiones secundarias generadas dinámicamente por facción.',
      en: 'Add procedurally generated faction side contracts.',
    },
  },
  {
    id: 'AIManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem'],
    summary: {
      es: 'Simula Infectados (Caminantes, Corredores, Coloso), Fauna (Ciervos huidizos, Lobos), Saqueadores del Cartel y Patrullas de la Guardia.',
      en: 'Simulates Infected (Walkers, Runners, Colossus), Wildlife (fleeing Deer, Wolves), Cartel Raiders, and Guard Patrols.',
    },
    futureExpansion: {
      es: 'Incorporar oleadas nocturnas coordinadas por el Director de IA.',
      en: 'Add AI Director coordinated nocturnal horde waves.',
    },
  },
  {
    id: 'LiveOpsManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable'],
    summary: {
      es: 'Plan Maestro v1.2.5: gestiona los 8 Eventos Mundiales con impacto climático, Pase del Estrecho (100 niveles), Tienda Oficial en 10 categorías, Fidelización y Packs no Pay-to-Win.',
      en: 'v1.2.5 Master Plan: manages 8 weather-linked World Events, 100-tier Strait Pass, 10-category Official Store, Loyalty streaks, and zero-P2W Fair Packs.',
    },
    futureExpansion: {
      es: 'Conectar con backend de temporadas, mercado global entre jugadores y telemetría de pruebas PTR.',
      en: 'Connect to live seasonal backend, cross-player Global Market, and PTR test telemetry.',
    },
  },
  {
    id: 'CharacterFrameworkManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Orquestador Universal de Personajes (#22 ISystem · PE-S3-1.0) por composición de 15 componentes modulares compartidos por Jugador, NPCs civiles, Comerciantes, Policías, Militares, 7 Facciones, Infectados, Fauna, Personajes Especiales y Entidades Futuras.',
      en: 'Universal Character Framework Orchestrator (#22 ISystem · PE-S3-1.0) composing 15 modular components shared across Player, Civilian NPCs, Merchants, Police, Military, 7 Factions, Infected, Wildlife, Special VIPs, and Future Entities.',
    },
    futureExpansion: {
      es: 'Escalar nuevas entidades Y1–Y5 (drones anfibios, escuadrones especiales, jefes regionales) componiendo perfiles sin tocar la raíz EntityBase -> CharacterBase.',
      en: 'Scale Y1–Y5 entities (amphibious drones, special squads, regional bosses) by composing profiles without altering EntityBase -> CharacterBase.',
    },
  },
  {
    id: 'SurvivalManager',
    phase: SystemInitPhase.DOMAIN,
    interfaces: ['ISystem', 'ISaveable', 'IReplicable'],
    summary: {
      es: 'Orquestador Universal de Supervivencia (#23 ISystem · PE-S4-1.0 · Intermedio con Profundidad): evalúa SurvivalComponent reutilizable para Jugador, NPCs y Fauna con metabolismo, digestión simplificada, trauma/lesiones/sangrado/dolor, patologías, termorregulación climática, refugios, peso/carga progresivo y balance 100 % por datos.',
      en: 'Universal Survival Framework Orchestrator (#23 ISystem · PE-S4-1.0 · Survival with Purpose): evaluates shared SurvivalComponent across Player, NPCs, and Wildlife including metabolism, simplified digestion, trauma/bleeding/pain, pathologies, climate thermoregulation, shelters, progressive carry penalties, and data-driven balance.',
    },
    futureExpansion: {
      es: 'Añadir nuevas recetas térmicas, eventos climáticos extremos Live Ops y fármacos de expansión mediante SurvivalBalanceConfigSO sin recompilar código.',
      en: 'Add new thermal recipes, Live Ops extreme weather events, and expansion medications via SurvivalBalanceConfigSO without code recompilation.',
    },
  },
];

export interface VersionReleaseNote {
  readonly version: string;
  readonly codename: Record<LanguageCode, string>;
  readonly summary: Record<LanguageCode, string>;
  readonly systemsAddedOrUpdated: readonly string[];
}

export const VERSION_HISTORY_ROADMAP: readonly VersionReleaseNote[] = [
  {
    version: 'v0.1',
    codename: { es: 'Fundación Técnica', en: 'Technical Foundation' },
    summary: {
      es: 'Núcleo desacoplado de 15 gestores, EventBus tipado, ServiceRegistry, menú principal, ajustes en 5 categorías, sistema multi-ranura y 8 módulos de interfaz vacíos.',
      en: 'Decoupled 15-manager core, typed EventBus, ServiceRegistry, main menu, 5-category settings, multi-slot saves, and 8 empty UI module shells.',
    },
    systemsAddedOrUpdated: ['GameManager', 'EventManager', 'DataManager', 'SettingsManager', 'InputManager', 'AudioManager', 'SaveManager', 'UIManager'],
  },
  {
    version: 'v0.2 – v0.4',
    codename: { es: 'Mundo Abierto, Supervivencia y Balística', en: 'Open World, Survival & Ballistics' },
    summary: {
      es: 'Mapa 3200×3200m con costa, carreteras y 6 POIs, inventario con peso, metabolismo de hambre/sed/infección, 5 armas y combate con proyectiles y cuerpo a cuerpo.',
      en: '3200×3200m coastal map with roads and 6 POIs, weight-based inventory, hunger/thirst/infection survival, 5 weapons, and projectile/melee combat.',
    },
    systemsAddedOrUpdated: ['WorldManager', 'InventoryManager', 'PlayerManager', 'CombatManager'],
  },
  {
    version: 'v0.5 – v0.7',
    codename: { es: 'IA, Facciones, PNJs, Misiones e Historia', en: 'AI, Factions, NPCs, Quests & Story' },
    summary: {
      es: 'Infectados (Caminantes, Corredores, Coloso), fauna (ciervos y lobos), Guardia del Estrecho y Cartel de la Bruma, diálogos ramificados, campaña de 4 misiones y archivos narrativos.',
      en: 'Infected (Walkers, Runners, Colossus), wildlife (deer, wolves), Guard & Cartel factions, branching dialogues, 4-chapter questline, and story lore.',
    },
    systemsAddedOrUpdated: ['AIManager', 'QuestManager', 'FactionEconomyManager'],
  },
  {
    version: 'v0.8 – v1.1',
    codename: { es: 'Economía, Crafteo, Vehículos y Construcción', en: 'Economy, Crafting, Vehicles & Building' },
    summary: {
      es: 'Comercio dinámico por reputación, mesa de crafteo, 2 vehículos conducibles con combustible, colocación de fogatas/barricadas/torretas, lienzo a 60fps y audio Web Audio procedimental.',
      en: 'Reputation-scaled barter economy, crafting recipes, 2 drivable vehicles with fuel, free-form campfires/barricades/turrets, 60fps canvas renderer, and procedural Web Audio SFX.',
    },
    systemsAddedOrUpdated: ['VehicleManager', 'BuildingManager', 'AudioManager', 'SaveManager'],
  },
  {
    version: 'v1.2.5',
    codename: {
      es: 'Operaciones en Vivo y Monetización Justa',
      en: 'Live Operations & Fair Monetization Master Plan',
    },
    summary: {
      es: 'Plan Maestro integral de 12 pilares: modelo económico anti-P2W, ediciones Estándar/Deluxe/Coleccionista, economía dual (CR/FL), tienda de 10 categorías, Pase del Estrecho de 100 niveles, 8 eventos mundiales, packs conmemorativos sin ventaja, 4 expansiones, fidelización, calendario de 12 meses y roadmap a 5 años.',
      en: 'Comprehensive 12-section Master Plan: zero-P2W philosophy, Standard/Deluxe/Collector editions, dual currency (CR/FL), 10-category store, 100-tier Strait Pass, 8 world events, stat-parity packs, 4 expansions, loyalty system, 12-month live calendar, and 5-year roadmap.',
    },
    systemsAddedOrUpdated: ['LiveOpsManager', 'DataManager', 'WeatherManager', 'SaveManager'],
  },
  {
    version: 'GDB 1.0',
    codename: {
      es: 'Game Design Bible Oficial (44 Capítulos)',
      en: 'Official Game Design Bible (44 Chapters)',
    },
    summary: {
      es: 'Documento maestro definitivo del estudio para Unity 6 LTS multiplataforma (PC, Tablets, Móviles): visión, filosofía, mundo abierto, supervivencia, RPG, economía, crafteo, vehículos/embarcaciones, clima, IA, facciones, misiones, eventos, Co-op/PvP, chat espacial, accesibilidad, Live Ops, equilibrio, riesgos, KPIs y matriz hacia las 7 Biblias dependientes.',
      en: 'Official studio master manual for cross-platform Unity 6 LTS (PC, Tablets, Mobiles): 44 hierarchical chapters covering vision, open world, survival, economy, vehicles/boats, dynamic weather, AI, factions, quests, multiplayer, accessibility, Live Ops, balance, risks, KPIs, and sibling Bible matrix.',
    },
    systemsAddedOrUpdated: ['DataManager', 'GameDesignBibleView', 'All 20 Core Systems'],
  },
  {
    version: 'TB 1.0',
    codename: {
      es: 'Technical Bible Oficial (50 Capítulos)',
      en: 'Official Technical Bible (50 Chapters)',
    },
    summary: {
      es: 'Documento maestro de ingeniería de PROJECT ESTRECHO (PE-TB-1.0) alineado con PE-GDB-1.0: arquitectura Unity 6 LTS, carpetas y .asmdef, ServiceRegistry y EventBus, streaming 400×400m, persistencia atómica, IA/NavMesh, vehículos y física naval, optimización PC/Tablet/Móvil, red autoritativa, chat SFU, seguridad/antitrampas, CI/CD, QA técnico, 8 ADRs, matriz de dependencias de los 20 gestores y evolución a 5 años.',
      en: 'Official PROJECT ESTRECHO engineering master manual (PE-TB-1.0) aligned with PE-GDB-1.0: Unity 6 LTS architecture, .asmdef boundaries, ServiceRegistry & EventBus, 400x400m streaming, atomic saves, AI/NavMesh, vehicle/boat physics, PC/Tablet/Mobile optimization, authoritative netcode, SFU voice, security/anti-cheat, CI/CD, technical QA, 8 ADRs, 20-system dependency matrix, and 5-year tech roadmap.',
    },
    systemsAddedOrUpdated: ['DataManager', 'TechnicalBibleView', 'EventBus', 'ServiceRegistry', 'All 20 Core Systems'],
  },
  {
    version: 'AB 1.0',
    codename: {
      es: 'Art Bible Oficial (50 Capítulos + Comité de Biblias)',
      en: 'Official Art Bible (50 Chapters + Review Committee)',
    },
    summary: {
      es: 'Documento maestro de dirección artística (PE-AB-1.0) de identidad mediterránea contemporánea del Estrecho: visión, lenguaje formal, color 60-30-10 y paletas PBR, arquitectura regional (Nueva Ceuta, Puerto Bahía, Gibraltar), mar/costa/vegetación/geología, clima e iluminación dinámica, personajes y facciones, armas/vehículos/embarcaciones anti-P2W, UI/iconografía/tipografía, VFX/postprocesado/LOD, accesibilidad, evolución a 5 años, ADRs artísticos, nomenclatura Unity y Matriz de Trazabilidad del Comité de Revisión de Biblias.',
      en: 'Official Art Direction master manual (PE-AB-1.0) defining contemporary Mediterranean Strait visual identity: 50 chapters covering color 60-30-10, PBR materials, regional architecture, coastal biomes, dynamic lighting, factions/characters, zero-P2W cosmetics, UI/typography, VFX/LODs, accessibility, 5-year evolution, Art ADRs, Unity naming, and Bible Review Committee traceability matrix.',
    },
    systemsAddedOrUpdated: ['DataManager', 'ArtBibleView', 'WeatherManager', 'WorldManager', 'UIManager'],
  },
  {
    version: 'NB 1.0',
    codename: {
      es: 'Narrative Bible Oficial (50 Capítulos + 50 Misiones + Canon)',
      en: 'Official Narrative Bible (50 Chapters + 50 Missions + Canon)',
    },
    summary: {
      es: 'Biblia Maestra del Universo (PE-NB-1.0) alineada con GDB 1.0, TB 1.0, AB 1.0, Live Ops v1.2.5 y el Comité de Revisión de Biblias: cronología 2014–Año 5, 8 regiones, 7 facciones, elenco completo, campaña "Las Voces del Estrecho" con 50 misiones principales, narrativa emergente, radio 144.8 MHz, reputación moral, dirección cinematográfica/actoral, evolución a 5 años, 8 ADRs narrativos y trazabilidad total.',
      en: 'Official Universe Master Manual (PE-NB-1.0) aligned with GDB 1.0, TB 1.0, AB 1.0, Live Ops v1.2.5, and the Bible Review Committee: 2014–Year 5 timeline, 8 regions, 7 factions, full cast dossiers, 50-mission campaign "Las Voces del Estrecho", emergent storytelling, 144.8 MHz radio, moral reputation, cinematic/voice direction, 5-year narrative roadmap, 8 Narrative ADRs, and full cross-Bible traceability.',
    },
    systemsAddedOrUpdated: ['DataManager', 'NarrativeBibleView', 'QuestManager', 'FactionEconomyManager', 'LiveOpsManager'],
  },
  {
    version: 'MI 1.0',
    codename: {
      es: 'Master Index 1.0 — Gobernanza Documental Única (PE-MI-1.0)',
      en: 'Master Index 1.0 — Unified Document Governance (PE-MI-1.0)',
    },
    summary: {
      es: 'Puerta de entrada maestra del estudio (PE-MI-1.0): 12 pilares de gobernanza, 5 reglas inviolables, inventario completo de Documentos Fundacionales/En Desarrollo/Futuros, Matriz de Responsabilidades, Orden de Precedencia 1–8, Comité de Revisión de Biblias, ciclo de vida en 7 fases, versionado MAJOR.MINOR y Gestión de Cambios auditable.',
      en: 'Studio master gateway (PE-MI-1.0): 12 governance sections, 5 core rules, full catalog of Foundational/In-Development/Future documents, Responsibility Matrix, Precedence Order 1–8, Bible Review Committee, 7-stage lifecycle, MAJOR.MINOR versioning, and auditable Change Management log.',
    },
    systemsAddedOrUpdated: ['DataManager', 'MasterIndexView', 'ArchitectureDocsView'],
  },
  {
    version: 'AU 1.0',
    codename: {
      es: 'Audio Bible Oficial (50 Capítulos + Paisajes, Música, Radio & 3D)',
      en: 'Official Audio Bible (50 Chapters + Soundscapes, Adaptive Score, Radio & 3D Mix)',
    },
    summary: {
      es: 'Biblia Maestra de Identidad Sonora (PE-AU-1.0) alineada con GDB 1.0, TB 1.0, AB 1.0, NB 1.0, MI 1.0 y Live Ops v1.2.5: 9 principios sonoros, 6 leitmotivs, 7 identidades de facción, 8 paisajes regionales, foley y balística anti-P2W, 10 buses dinámicos, chat espacial SFU, 5 emisoras de radio original, doblaje/accesibilidad, optimización PC/Tablet/Móvil, pipeline Unity 6 LTS, 8 ADR-AUD y glosario técnico-musical.',
      en: 'Official Sonic Identity Master Manual (PE-AU-1.0) aligned with GDB 1.0, TB 1.0, AB 1.0, NB 1.0, MI 1.0, and Live Ops v1.2.5: 9 core principles, 6 leitmotifs, 7 faction sonic signatures, 8 regional soundscapes, anti-P2W foley/weapons, 10 dynamic mix buses, SFU proximity voice, 5 original radio stations, VO/accessibility, PC/Tablet/Mobile optimization, Unity 6 LTS pipeline, 8 ADR-AUD decisions, and technical-musical glossary.',
    },
    systemsAddedOrUpdated: ['DataManager', 'AudioBibleView', 'AudioManager', 'WeatherManager', 'LiveOpsManager'],
  },
  {
    version: 'SIM 1.0',
    codename: {
      es: 'Sonic Identity Manual 1.0 (50 Capítulos + Identidad a 10 Años)',
      en: 'Sonic Identity Manual 1.0 (50 Chapters + 10-Year Sonic Brand)',
    },
    summary: {
      es: 'Constitución de Marca Sonora (PE-SIM-1.0) complementaria y no redundante respecto a PE-AU-1.0: Trinidad Sonora del Estrecho, 17 leyes de instrumentación (Principal/Secundaria/Prohibida), firma de 8 regiones, 7 facciones, 8 personajes, eventos, estaciones, clima, mar/viento/espacios, vehículos/barcos, emociones, reglas del silencio vivo, protección de marca a 5–10 años, 8 ADR-SIM y Manifiesto final.',
      en: 'Official Sonic Brand Constitution (PE-SIM-1.0) complementary and non-redundant to PE-AU-1.0: Strait Sonic Trinity, 17 instrumentation laws, sonic signatures for 8 regions, 7 factions, 8 cast members, events, seasons, weather, environments, vehicles/boats, emotions, rules of living silence, 5–10 year brand protection, 8 ADR-SIMs, and final Manifesto.',
    },
    systemsAddedOrUpdated: ['DataManager', 'SonicIdentityView', 'MasterIndexView', 'AudioManager'],
  },
  {
    version: 'PR 1.0',
    codename: {
      es: 'Production Bible 1.0 (50 Capítulos + RACI + CI/CD + 5 Años)',
      en: 'Production Bible 1.0 (50 Chapters + RACI + CI/CD + 5-Year Ops)',
    },
    summary: {
      es: 'Biblia Oficial de Producción (PE-PR-1.0): 50 capítulos en 7 partes, 10 reglas de producción sin crunch estructural, organigrama y matriz RACI de 8 departamentos, 9 puertas bloqueantes multiplataforma (Preprod → VS → Alpha → Beta → PTR → RC → Gold Master → Launch → Live 5Y), pipeline interdepartamental, CI/CD, proveedores externos, 8 ADR-PRD y glosario maestro.',
      en: 'Official Production Bible (PE-PR-1.0): 50 chapters in 7 parts, 10 zero-crunch production pillars, 8-department RACI matrix, 9 cross-platform milestone gates (Preprod through Gold Master & 5-Year Live Ops), cross-team pipelines, CI/CD, outsourcing governance, 8 ADR-PRDs, and studio glossary.',
    },
    systemsAddedOrUpdated: ['DataManager', 'ProductionBibleView', 'MasterIndexView', 'All Studio Departments'],
  },
  {
    version: 'QA 1.0',
    codename: {
      es: 'QA & Live Operations Bible 1.0 (50 Capítulos + SOPs + Canary + DRP)',
      en: 'QA & Live Operations Bible 1.0 (50 Chapters + SOPs + Canary + DRP)',
    },
    summary: {
      es: 'Biblia Oficial de QA y Operaciones en Vivo (PE-QA-1.0): 50 capítulos en 6 partes, 9 leyes de calidad, matriz Sev-0..Sev-3, RACI operativo, compatibilidad PC/Tablet/Móvil, seguridad anti-P2W, certificación Steam/iOS/Android, automatización/CI, Canary Rings 0–3, rollback Blue/Green, telemetría/KPIs, playbooks de crisis, DRP (RPO ≤ 5m / RTO ≤ 120m), 6 SOPs y 8 ADR-QA.',
      en: 'Official QA & Live Operations Bible (PE-QA-1.0): 50 chapters across 6 parts, 9 quality laws, Sev-0..Sev-3 matrix, operational RACI, PC/Tablet/Mobile compatibility, anti-P2W security, Steam/iOS/Android cert, CI test automation, Canary Rings 0–3, Blue/Green rollback, telemetry/KPIs, crisis playbooks, DRP, 6 SOPs, and 8 ADR-QAs.',
    },
    systemsAddedOrUpdated: ['DataManager', 'QaLiveOpsBibleView', 'MasterIndexView', 'SaveManager', 'LiveOpsManager'],
  },
  {
    version: 'SM 1.0',
    codename: {
      es: 'Studio Manual 1.0 (Constitución del Estudio · 50 Capítulos)',
      en: 'Studio Manual 1.0 (Studio Constitution · 50 Chapters)',
    },
    summary: {
      es: 'Constitución Operativa del Estudio (PE-SM-1.0) que completa los Rangos 1–8 del Master Index: 15 Pilares, organigrama y RACI corporativa, ética profesional, seguridad de IP, uso responsable de IA, onboarding, mejora continua PDCA, bienestar anti-burnout, crisis corporativa, evolución a 10 años, 8 ADR-SM y glosario.',
      en: 'Official Studio Constitution (PE-SM-1.0) completing Ranks 1–8 of the Master Index: 15 Pillars, corporate org & RACI, work ethics, IP security, responsible AI policy, onboarding, PDCA continuous improvement, anti-burnout wellbeing, corporate crisis management, 10-year evolution, 8 ADR-SMs, and glossary.',
    },
    systemsAddedOrUpdated: ['DataManager', 'StudioManualView', 'MasterIndexView', 'Studio Governance'],
  },
  {
    version: 'MDP 1.0',
    codename: {
      es: 'Master Development Plan 1.0 (Puente Ejecutivo · 50 Capítulos)',
      en: 'Master Development Plan 1.0 (Executive Bridge · 50 Chapters)',
    },
    summary: {
      es: 'Plan Maestro Ejecutivo de Desarrollo (PE-MDP-1.0) que convierte las Biblias 1–8 aprobadas en ejecución real: 10 principios, 7 fases (Cimientos → VS → Alpha → Beta/PTR → RC → Gold Master → Live 5Y+), backlog/épicas, monorepo/Unity/Git/CI, escalado, KPIs, auditorías, 8 ADR-MDP, RACI, Gantt y glosario.',
      en: 'Executive Master Development Plan (PE-MDP-1.0) turning approved Bibles 1–8 into commercial execution: 10 execution principles, 7 phases (Foundations → VS → Alpha → Beta/PTR → RC → Gold Master → Live 5Y+), backlog/epics, monorepo/Unity/Git/CI, scaling, KPIs, audits, 8 ADR-MDPs, RACI, Gantt, and glossary.',
    },
    systemsAddedOrUpdated: ['DataManager', 'MasterDevPlanView', 'MasterIndexView', 'All Production Pods'],
  },
  {
    version: 'AI 1.0',
    codename: {
      es: 'Auditoría Integral 1.0 — Certificado para Producción con Observaciones',
      en: 'Integral Audit 1.0 — Certified for Production with Observations',
    },
    summary: {
      es: 'Informe Ejecutivo Independiente del Comité de Auditoría (PE-AI-1.0, No Biblia): evalúa las 12 piezas aprobadas (494 capítulos, 72 ADRs y workspace), registra 96.4 % de cumplimiento global, madurez Definido, riesgo Bajo, 0 Sev-0, 5 observaciones no bloqueantes, 8 ADR-AI, RACI, checklist y glosario.',
      en: 'Independent Executive Audit Committee Report (PE-AI-1.0, Non-Bible): inspects all 12 approved documents (494 chapters, 72 ADRs, and workspace telemetry), scoring 96.4% compliance, Defined maturity, Low risk, 0 Sev-0 contradictions, 5 non-blocking observations, 8 ADR-AIs, RACI, checklist, and glossary.',
    },
    systemsAddedOrUpdated: ['DataManager', 'AuditIntegralView', 'MasterIndexView', 'ArchitectureDocsView'],
  },
  {
    version: 'S0 1.0',
    codename: {
      es: 'Sprint 0 — Foundation / Kernel (Unity 6 LTS & Kernel TS)',
      en: 'Sprint 0 — Foundation / Kernel (Unity 6 LTS & TS Kernel)',
    },
    summary: {
      es: 'Plan técnico y ejecución fundacional del Sprint 0 (PE-S0-1.0, 50 apartados): arquitectura Unity 6 LTS en 8 .asmdef acíclicos, Git Flow + LFS, CI/CD multiplataforma, Bootstrap, DI AOT-safe, EventBus Zero-GC, AtomicSaveSystem, SceneLoader + Addressables + Streaming 400×400m, Perfiles PC/Tablet/Mobile 6 GB, DoR/DoD, Backlog y 8 ADR-S0.',
      en: 'Sprint 0 Kernel technical specification & execution plan (PE-S0-1.0, 50 sections): Unity 6 LTS 8-assembly acyclic architecture, Git Flow + LFS, multiplatform CI/CD, Bootstrap, AOT-safe DI, Zero-GC EventBus, AtomicSaveSystem, Addressable SceneLoader + 400x400m Streaming, PC/Tablet/Mobile 6 GB Profiles, DoR/DoD, Backlog, and 8 ADR-S0 records.',
    },
    systemsAddedOrUpdated: ['DataManager', 'PlatformProfile', 'SceneStreamContract', 'SprintZeroView', 'MasterIndexView'],
  },
  {
    version: 'WMP 1.0',
    codename: {
      es: 'World Master Plan Review 1.0 & World Master Plan 1.0 (Mapa Oficial)',
      en: 'World Master Plan Review 1.0 & World Master Plan 1.0 (Official Map)',
    },
    summary: {
      es: 'Auditoría oficial del plano del mundo en 50 apartados y 19 análisis especializados (PE-WMPR-1.0), aprobada con 6 ajustes menores en capa táctica y promulgación del World Master Plan 1.0 (PE-WMP-1.0) certificado con rejilla 400×400 m para Vertical Slice → Gold Master → Live Ops.',
      en: 'Official 50-item, 19-axis open-world audit (PE-WMPR-1.0) approved with 6 non-destructive tactical layer adjustments, promulgating World Master Plan 1.0 (PE-WMP-1.0) certified with 400x400m streaming grid for Vertical Slice through Gold Master and Live Ops.',
    },
    systemsAddedOrUpdated: ['DataManager', 'WorldMasterPlanReviewView', 'MasterIndexView', 'SceneStreamContract'],
  },
  {
    version: 'S1 1.0',
    codename: {
      es: 'Sprint 1 — Core Gameplay Framework (Primer Loop Jugable Oficial)',
      en: 'Sprint 1 — Core Gameplay Framework (First Official Playable Loop)',
    },
    summary: {
      es: 'Implementación y documentación técnica oficial de PE-S1-1.0 (50 apartados, 5 .asmdef leaf, UML + 4 diagramas Mermaid, 6 backlogs, DoR/DoD, 8 ADR-S1): locomoción completa (Sprint/Crouch/Jump/Vault), FSM 9 estados, apuntado y retícula dinámica, interacción IInteractable, loot, inventario 24 slots/45kg, hotbar 0–5, HUD, Pausa, Opciones, Save/Load v2 y entrada unificada PC/Tablet/Móvil.',
      en: 'Official implementation and spec for PE-S1-1.0 (50 sections, 5 leaf .asmdefs, UML + 4 Mermaid diagrams, 6 backlogs, DoR/DoD, 8 ADR-S1): full locomotion (Sprint/Crouch/Jump/Vault), 9-state FSM, free aim & dynamic reticle, IInteractable loot/NPC/vehicle interaction, 24-slot/45kg inventory, 0–5 hotbar, HUD, Pause, Settings, Save/Load v2, and unified PC/Tablet/Mobile input.',
    },
    systemsAddedOrUpdated: ['PlayerManager', 'InputManager', 'GameManager', 'GameWorldCanvas', 'InGameShell', 'SprintOneView'],
  },
  {
    version: 'S2 1.0',
    codename: {
      es: 'Sprint 2 — World Streaming Foundation (Mundo Abierto 400×400 m)',
      en: 'Sprint 2 — World Streaming Foundation (400x400m Open World)',
    },
    summary: {
      es: 'Infraestructura tecnológica completa PE-S2-1.0 (50 capítulos, 5 .asmdef, UML + 3 Mermaid, presupuestos 10 KPIs PC/Tablet/Mobile, 5 Backlogs, DoR/DoD, 8 ADR-S2): WorldStreamingManager (#21 ISystem + ISaveable + IReplicable), anillo 3×3, predicción vectorial, histéresis 40 m, Addressables, Spawners/Pooling, LOD/Occlusion/Frustum, atmósfera regional y Monitor 8×8.',
      en: 'Complete PE-S2-1.0 open-world streaming foundation (50 chapters, 5 .asmdefs, UML + 3 Mermaid, 10-KPI PC/Tablet/Mobile budgets, 5 Backlogs, DoR/DoD, 8 ADR-S2): WorldStreamingManager (#21 ISystem + ISaveable + IReplicable), 3x3 ring, velocity lookahead, 40m hysteresis, Addressables, Spawners/Pooling, LOD/Occlusion/Frustum, regional atmosphere, and 8x8 Live Monitor.',
    },
    systemsAddedOrUpdated: ['WorldStreamingManager', 'EngineBootstrap', 'GameWorldCanvas', 'InGameShell', 'DataManager', 'SprintTwoView'],
  },
  {
    version: 'S3 1.0',
    codename: {
      es: 'Sprint 3 — Character Framework (Composición 15 Componentes + Gates A–E)',
      en: 'Sprint 3 — Character Framework (15-Component Composition + Gates A–E)',
    },
    summary: {
      es: 'Framework Universal de Personajes PE-S3-1.0 (50 capítulos con 16 campos, 5 .asmdef, UML/Mermaid, C#, 7 Backlogs, DoR/DoD, 8 ADR-S3): CharacterFrameworkManager (#22 ISystem + ISaveable + IReplicable), 15 componentes reutilizables para 10 categorías de entidad, Animator Override/BlendTree/4 Layers/IK/Root Motion, Regla Permanente de Reutilización y 5 Puertas de Calidad A–E.',
      en: 'Universal PE-S3-1.0 Character Framework (50 chapters x 16 fields, 5 .asmdefs, UML/Mermaid, C#, 7 Backlogs, DoR/DoD, 8 ADR-S3): CharacterFrameworkManager (#22 ISystem + ISaveable + IReplicable), 15 reusable components across 10 entity categories, Animator Override/BlendTree/4 Layers/IK/Root Motion, Permanent Reusability Rule, and 5 Quality Gates A–E.',
    },
    systemsAddedOrUpdated: ['CharacterFrameworkManager', 'CharacterRegistry', 'EngineBootstrap', 'DataManager', 'SprintQualityGates', 'SprintThreeView'],
  },
  {
    version: 'S4 1.0',
    codename: {
      es: 'Sprint 4 — Survival Framework (Intermedio con Profundidad + Gates A–E)',
      en: 'Sprint 4 — Survival Framework (Survival with Purpose + Gates A–E)',
    },
    summary: {
      es: 'Framework Universal de Supervivencia PE-S4-1.0 (50 capítulos con 16 campos, 5 .asmdef, Mermaid/C#, 6 Backlogs, DoR/DoD, 8 ADR-S4): SurvivalManager (#23 ISystem + ISaveable + IReplicable), SurvivalComponent reutilizable en Jugador/NPC/Fauna, curvas progresivas no punitivas, digestión, trauma/sangrado/dolor, termorregulación, refugios, Live Balance Studio y 5 Puertas A–E.',
      en: 'Universal PE-S4-1.0 Survival Framework (50 chapters x 16 fields, 5 .asmdefs, Mermaid/C#, 6 Backlogs, DoR/DoD, 8 ADR-S4): SurvivalManager (#23 ISystem + ISaveable + IReplicable), reusable SurvivalComponent across Player/NPC/Wildlife, non-punitive progressive curves, digestion, trauma/bleeding/pain, thermoregulation, shelters, Live Balance Studio, and 5 Quality Gates A–E.',
    },
    systemsAddedOrUpdated: ['SurvivalManager', 'SurvivalComponents', 'SurvivalBalanceConfig', 'EngineBootstrap', 'DataManager', 'SprintQualityGates', 'SprintFourView'],
  },
];
