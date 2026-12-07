import {
  BuildingBlueprintDefinition,
  CraftingRecipeDefinition,
  FactionDefinition,
  FactionId,
  ItemDefinition,
  LanguageCode,
  WeaponDefinition,
} from '../types';

export const ITEMS_CATALOG: ItemDefinition[] = [
  {
    id: 'wpn_knife',
    name: { es: 'Cuchillo Táctico', en: 'Tactical Knife' },
    description: {
      es: 'Hoja de acero al carbono para combate cuerpo a cuerpo silencioso.',
      en: 'Carbon steel blade for silent close-quarters defense.',
    },
    category: 'weapon',
    weightKg: 0.6,
    maxStack: 1,
    baseValue: 45,
    weaponId: 'knife',
  },
  {
    id: 'wpn_pistol',
    name: { es: 'Pistola M9-Estrecho', en: 'M9-Estrecho Pistol' },
    description: {
      es: 'Arma auxiliar estándar de la Guardia Costera. Calibre 9mm.',
      en: 'Standard Coastal Guard sidearm. Chambered in 9mm.',
    },
    category: 'weapon',
    weightKg: 1.1,
    maxStack: 1,
    baseValue: 180,
    weaponId: 'pistol',
  },
  {
    id: 'wpn_shotgun',
    name: { es: 'Escopeta de Guardia', en: 'Guard Shotgun' },
    description: {
      es: 'Devastadora a corta distancia contra corredores y saqueadores.',
      en: 'Devastating at close range against runners and raiders.',
    },
    category: 'weapon',
    weightKg: 3.4,
    maxStack: 1,
    baseValue: 340,
    weaponId: 'shotgun',
  },
  {
    id: 'wpn_rifle',
    name: { es: 'Fusil AK-Norte', en: 'AK-Norte Rifle' },
    description: {
      es: 'Fusil automático fiable en climas húmedos del estrecho.',
      en: 'Reliable automatic rifle built for damp coastal climates.',
    },
    category: 'weapon',
    weightKg: 3.9,
    maxStack: 1,
    baseValue: 520,
    weaponId: 'rifle',
  },
  {
    id: 'wpn_sniper',
    name: { es: 'Rifle de Precisión Faro', en: 'Beacon Marksman Rifle' },
    description: {
      es: 'Cerrojo de largo alcance de 7.62mm para objetivos blindados.',
      en: 'Long-range 7.62mm bolt rifle for armored threats.',
    },
    category: 'weapon',
    weightKg: 4.6,
    maxStack: 1,
    baseValue: 780,
    weaponId: 'sniper',
  },
  {
    id: 'ammo_9mm',
    name: { es: 'Munición 9mm', en: '9mm Ammo' },
    description: { es: 'Cartuchos para pistola M9.', en: 'Cartridges for M9 pistol.' },
    category: 'ammo',
    weightKg: 0.015,
    maxStack: 120,
    baseValue: 4,
  },
  {
    id: 'ammo_12ga',
    name: { es: 'Cartuchos 12ga', en: '12ga Shells' },
    description: { es: 'Postas de calibre 12 para escopeta.', en: '12-gauge buckshot shells.' },
    category: 'ammo',
    weightKg: 0.04,
    maxStack: 60,
    baseValue: 9,
  },
  {
    id: 'ammo_556',
    name: { es: 'Munición 5.56mm', en: '5.56mm Ammo' },
    description: { es: 'Balas de fusil de asalto.', en: 'Assault rifle rounds.' },
    category: 'ammo',
    weightKg: 0.02,
    maxStack: 150,
    baseValue: 7,
  },
  {
    id: 'ammo_762',
    name: { es: 'Munición 7.62mm', en: '7.62mm Ammo' },
    description: { es: 'Munición pesada de precisión.', en: 'Heavy precision rounds.' },
    category: 'ammo',
    weightKg: 0.03,
    maxStack: 60,
    baseValue: 16,
  },
  {
    id: 'med_bandage',
    name: { es: 'Vendaje Estéril', en: 'Sterile Bandage' },
    description: {
      es: 'Restaura +22 de salud y detiene hemorragias leves.',
      en: 'Restores +22 health and treats minor wounds.',
    },
    category: 'medical',
    weightKg: 0.2,
    maxStack: 10,
    baseValue: 28,
    healAmount: 22,
  },
  {
    id: 'med_medkit',
    name: { es: 'Botiquín Militar', en: 'Military Medkit' },
    description: {
      es: 'Restaura +65 de salud y reduce -35% la exposición infecciosa.',
      en: 'Restores +65 health and reduces infection exposure by 35%.',
    },
    category: 'medical',
    weightKg: 0.8,
    maxStack: 4,
    baseValue: 95,
    healAmount: 65,
    infectionCure: 35,
  },
  {
    id: 'food_ration',
    name: { es: 'Ración en Conserva', en: 'Canned Ration' },
    description: { es: 'Recupera +38 de hambre.', en: 'Restores +38 hunger.' },
    category: 'food',
    weightKg: 0.45,
    maxStack: 10,
    baseValue: 24,
    hungerRestore: 38,
  },
  {
    id: 'food_raw_meat',
    name: { es: 'Carne de Caza Cruda', en: 'Raw Game Meat' },
    description: {
      es: 'Debe cocinarse en una fogata para aprovecharse de forma segura.',
      en: 'Should be cooked at a campfire for safe nutrition.',
    },
    category: 'food',
    weightKg: 0.5,
    maxStack: 8,
    baseValue: 14,
    hungerRestore: 14,
  },
  {
    id: 'food_cooked_meat',
    name: { es: 'Carne Asada', en: 'Cooked Meat' },
    description: {
      es: 'Recupera +48 de hambre y +10 de salud.',
      en: 'Restores +48 hunger and +10 health.',
    },
    category: 'food',
    weightKg: 0.4,
    maxStack: 8,
    baseValue: 34,
    hungerRestore: 48,
    healAmount: 10,
  },
  {
    id: 'food_water',
    name: { es: 'Agua Purificada', en: 'Purified Water' },
    description: { es: 'Recupera +45 de sed.', en: 'Restores +45 thirst.' },
    category: 'food',
    weightKg: 0.5,
    maxStack: 10,
    baseValue: 20,
    thirstRestore: 45,
  },
  {
    id: 'res_scrap',
    name: { es: 'Chatarra Metálica', en: 'Metal Scrap' },
    description: {
      es: 'Material esencial para construcción, reparaciones y munición.',
      en: 'Essential material for building, repairs, and ammo.',
    },
    category: 'resource',
    weightKg: 0.35,
    maxStack: 50,
    baseValue: 10,
  },
  {
    id: 'res_wood',
    name: { es: 'Madera de Pino', en: 'Pine Wood' },
    description: {
      es: 'Troncos secos aptos para barricadas y fogatas.',
      en: 'Dry timber suitable for barricades and campfires.',
    },
    category: 'resource',
    weightKg: 0.5,
    maxStack: 50,
    baseValue: 8,
  },
  {
    id: 'res_electronics',
    name: { es: 'Componentes Electrónicos', en: 'Electronics' },
    description: {
      es: 'Placas y relés para torretas, balizas y equipo avanzado.',
      en: 'Circuitry and relays for turrets, beacons, and advanced gear.',
    },
    category: 'resource',
    weightKg: 0.25,
    maxStack: 30,
    baseValue: 32,
  },
  {
    id: 'res_gunpowder',
    name: { es: 'Pólvora Industrial', en: 'Industrial Gunpowder' },
    description: {
      es: 'Propelente químico para fabricar cartuchos en campaña.',
      en: 'Chemical propellant for crafting ammunition.',
    },
    category: 'resource',
    weightKg: 0.15,
    maxStack: 40,
    baseValue: 18,
  },
  {
    id: 'res_fuel',
    name: { es: 'Bidón de Combustible', en: 'Fuel Jerrycan' },
    description: {
      es: 'Reposta vehículos todoterreno (+50% combustible).',
      en: 'Refuels vehicles (+50% fuel).',
    },
    category: 'fuel',
    weightKg: 2.2,
    maxStack: 4,
    baseValue: 65,
  },
];

export const WEAPONS_CATALOG: WeaponDefinition[] = [
  {
    id: 'knife',
    itemId: 'wpn_knife',
    name: { es: 'Cuchillo Táctico', en: 'Tactical Knife' },
    kind: 'melee',
    damage: 34,
    fireRateMs: 420,
    magazineSize: 0,
    reloadTimeMs: 0,
    ammoItemId: null,
    pellets: 1,
    spreadRad: 0.2,
    range: 54,
    projectileSpeed: 0,
    noiseRadius: 45,
  },
  {
    id: 'pistol',
    itemId: 'wpn_pistol',
    name: { es: 'Pistola M9-Estrecho', en: 'M9-Estrecho Pistol' },
    kind: 'pistol',
    damage: 28,
    fireRateMs: 260,
    magazineSize: 15,
    reloadTimeMs: 1200,
    ammoItemId: 'ammo_9mm',
    pellets: 1,
    spreadRad: 0.04,
    range: 480,
    projectileSpeed: 980,
    noiseRadius: 340,
  },
  {
    id: 'shotgun',
    itemId: 'wpn_shotgun',
    name: { es: 'Escopeta de Guardia', en: 'Guard Shotgun' },
    kind: 'shotgun',
    damage: 17,
    fireRateMs: 780,
    magazineSize: 6,
    reloadTimeMs: 1800,
    ammoItemId: 'ammo_12ga',
    pellets: 6,
    spreadRad: 0.22,
    range: 310,
    projectileSpeed: 860,
    noiseRadius: 520,
  },
  {
    id: 'rifle',
    itemId: 'wpn_rifle',
    name: { es: 'Fusil AK-Norte', en: 'AK-Norte Rifle' },
    kind: 'rifle',
    damage: 32,
    fireRateMs: 135,
    magazineSize: 30,
    reloadTimeMs: 1650,
    ammoItemId: 'ammo_556',
    pellets: 1,
    spreadRad: 0.06,
    range: 580,
    projectileSpeed: 1180,
    noiseRadius: 460,
  },
  {
    id: 'sniper',
    itemId: 'wpn_sniper',
    name: { es: 'Rifle de Precisión Faro', en: 'Beacon Marksman Rifle' },
    kind: 'sniper',
    damage: 98,
    fireRateMs: 950,
    magazineSize: 5,
    reloadTimeMs: 2100,
    ammoItemId: 'ammo_762',
    pellets: 1,
    spreadRad: 0.01,
    range: 820,
    projectileSpeed: 1520,
    noiseRadius: 650,
  },
];

export const RECIPES_CATALOG: CraftingRecipeDefinition[] = [
  {
    id: 'craft_bandage',
    outputItemId: 'med_bandage',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'res_wood', quantity: 1 },
      { itemId: 'res_scrap', quantity: 1 },
    ],
  },
  {
    id: 'craft_medkit',
    outputItemId: 'med_medkit',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'med_bandage', quantity: 2 },
      { itemId: 'res_electronics', quantity: 1 },
    ],
  },
  {
    id: 'craft_cooked_meat',
    outputItemId: 'food_cooked_meat',
    outputQuantity: 1,
    ingredients: [{ itemId: 'food_raw_meat', quantity: 1 }],
    requiresCampfire: true,
  },
  {
    id: 'craft_ammo_9mm',
    outputItemId: 'ammo_9mm',
    outputQuantity: 12,
    ingredients: [
      { itemId: 'res_scrap', quantity: 2 },
      { itemId: 'res_gunpowder', quantity: 1 },
    ],
  },
  {
    id: 'craft_ammo_556',
    outputItemId: 'ammo_556',
    outputQuantity: 15,
    ingredients: [
      { itemId: 'res_scrap', quantity: 3 },
      { itemId: 'res_gunpowder', quantity: 2 },
    ],
  },
  {
    id: 'craft_ammo_12ga',
    outputItemId: 'ammo_12ga',
    outputQuantity: 6,
    ingredients: [
      { itemId: 'res_scrap', quantity: 2 },
      { itemId: 'res_gunpowder', quantity: 2 },
    ],
  },
];

export const BLUEPRINTS_CATALOG: BuildingBlueprintDefinition[] = [
  {
    id: 'bp_campfire',
    name: { es: 'Fogata de Campaña', en: 'Campfire' },
    description: {
      es: 'Ilumina la noche, regenera calor y permite cocinar carne.',
      en: 'Illuminates the night, restores warmth, and allows cooking.',
    },
    kind: 'campfire',
    maxHealth: 100,
    radius: 22,
    blocksMovement: false,
    cost: [{ itemId: 'res_wood', quantity: 3 }],
  },
  {
    id: 'bp_barricade',
    name: { es: 'Barricada de Madera', en: 'Timber Barricade' },
    description: {
      es: 'Cobertura táctica rápida que bloquea infectados y proyectiles.',
      en: 'Quick tactical cover blocking infected and gunfire.',
    },
    kind: 'barricade',
    maxHealth: 220,
    radius: 26,
    blocksMovement: true,
    cost: [{ itemId: 'res_wood', quantity: 4 }],
  },
  {
    id: 'bp_wall',
    name: { es: 'Muro de Chatarra', en: 'Reinforced Scrap Wall' },
    description: {
      es: 'Fortificación pesada de acero soldado.',
      en: 'Heavy welded steel fortification.',
    },
    kind: 'wall',
    maxHealth: 480,
    radius: 28,
    blocksMovement: true,
    cost: [
      { itemId: 'res_scrap', quantity: 5 },
      { itemId: 'res_wood', quantity: 2 },
    ],
  },
  {
    id: 'bp_beacon',
    name: { es: 'Baliza de Faro', en: 'Perimeter Beacon' },
    description: {
      es: 'Foco de amplio espectro alimentado por relés electrónicos.',
      en: 'Wide-spectrum perimeter light powered by relays.',
    },
    kind: 'beacon',
    maxHealth: 180,
    radius: 18,
    blocksMovement: true,
    cost: [
      { itemId: 'res_scrap', quantity: 3 },
      { itemId: 'res_electronics', quantity: 1 },
    ],
  },
  {
    id: 'bp_turret',
    name: { es: 'Torreta Centinela', en: 'Sentry Turret' },
    description: {
      es: 'Abre fuego automático contra infectados cercanos.',
      en: 'Automatically fires on nearby infected.',
    },
    kind: 'turret',
    maxHealth: 260,
    radius: 20,
    blocksMovement: true,
    cost: [
      { itemId: 'res_scrap', quantity: 6 },
      { itemId: 'res_electronics', quantity: 2 },
      { itemId: 'res_gunpowder', quantity: 2 },
    ],
  },
];

export const FACTIONS_CATALOG: Record<FactionId, FactionDefinition> = {
  player: {
    id: 'player',
    name: { es: 'Superviviente', en: 'Survivor' },
    description: { es: 'Operador independiente del Estrecho.', en: 'Independent Strait operator.' },
    color: '#F59E0B',
  },
  hermandad: {
    id: 'hermandad',
    name: { es: 'Hermandad del Faro', en: 'Beacon Brotherhood' },
    description: {
      es: 'Médicos, ingenieros navales y comerciantes que mantienen los refugios costeros.',
      en: 'Medics, naval engineers, and traders maintaining coastal shelters.',
    },
    color: '#38BDF8',
  },
  guardia: {
    id: 'guardia',
    name: { es: 'Guardia del Estrecho', en: 'Strait Guard' },
    description: {
      es: 'Remanente militar que custodia los búnkeres y patrulla contra la infección.',
      en: 'Military remnant defending bunkers and patrolling against the outbreak.',
    },
    color: '#10B981',
  },
  cartel: {
    id: 'cartel',
    name: { es: 'Cartel de la Bruma', en: 'Fog Cartel' },
    description: {
      es: 'Saqueadores hostiles que controlan los pasos y puentes del estrecho.',
      en: 'Hostile raiders controlling bridges and strait chokepoints.',
    },
    color: '#EF4444',
  },
  infected: {
    id: 'infected',
    name: { es: 'Horda del Estrecho', en: 'Strait Infected' },
    description: {
      es: 'Sujetos afectados por el patógeno costero, atraídos por la luz y los disparos.',
      en: 'Hosts mutated by the coastal pathogen, drawn to noise and light.',
    },
    color: '#A855F7',
  },
  wildlife: {
    id: 'wildlife',
    name: { es: 'Fauna Silvestre', en: 'Wildlife' },
    description: {
      es: 'Ciervos y lobos de los pinares costeros.',
      en: 'Coastal pinewood deer and wolves.',
    },
    color: '#84CC16',
  },
};

export interface POIDefinition {
  id: string;
  name: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  x: number;
  y: number;
  radius: number;
  kind: 'outpost' | 'bunker' | 'town' | 'bridge' | 'lighthouse' | 'forest';
}

export const WORLD_POIS: POIDefinition[] = [
  {
    id: 'poi_base_sur',
    name: { es: 'Base Vigía Sur', en: 'South Watch Outpost' },
    subtitle: { es: 'Refugio de la Hermandad del Faro', en: 'Beacon Brotherhood Shelter' },
    x: 720,
    y: 2380,
    radius: 260,
    kind: 'outpost',
  },
  {
    id: 'poi_pueblo',
    name: { es: 'Pueblo Pesquero', en: 'Abandoned Fishing Town' },
    subtitle: { es: 'Zona de saqueo e infección moderada', en: 'Scavenging & infected zone' },
    x: 1120,
    y: 1680,
    radius: 310,
    kind: 'town',
  },
  {
    id: 'poi_bosque',
    name: { es: 'Pinar de la Niebla', en: 'Mist Pinewoods' },
    subtitle: { es: 'Caza silvestre y madera', en: 'Wildlife & timber' },
    x: 2050,
    y: 2150,
    radius: 360,
    kind: 'forest',
  },
  {
    id: 'poi_puente',
    name: { es: 'Puente del Estrecho', en: 'Strait Bridge' },
    subtitle: { es: 'Bloqueo del Cartel de la Bruma', en: 'Fog Cartel Blockade' },
    x: 1850,
    y: 1320,
    radius: 280,
    kind: 'bridge',
  },
  {
    id: 'poi_bunker',
    name: { es: 'Búnker Marítimo Norte', en: 'North Maritime Bunker' },
    subtitle: { es: 'Guarnición de la Guardia del Estrecho', en: 'Strait Guard Garrison' },
    x: 2480,
    y: 780,
    radius: 280,
    kind: 'bunker',
  },
  {
    id: 'poi_faro',
    name: { es: 'Faro del Cabo Negro', en: 'Black Cape Lighthouse' },
    subtitle: { es: 'Sector de alto riesgo y señal principal', en: 'High-risk beacon sector' },
    x: 840,
    y: 620,
    radius: 270,
    kind: 'lighthouse',
  },
];

export interface StoryLoreEntry {
  id: string;
  title: Record<LanguageCode, string>;
  author: string;
  content: Record<LanguageCode, string>;
}

export const STORY_LORE_ENTRIES: StoryLoreEntry[] = [
  {
    id: 'lore_01',
    title: {
      es: 'Registro 01 · Cuarentena del Estrecho',
      en: 'Log 01 · Strait Quarantine',
    },
    author: 'Dra. Elena Soria',
    content: {
      es: 'Tras el colapso del transbordador en el sector norte, la bruma marina trajo esporas neurológicas. La Guardia selló los búnkeres mientras la Hermandad intenta mantener encendido el Faro del Cabo Negro para guiar a los barcos de evacuación.',
      en: 'Following the ferry collapse in the northern strait, sea fog carried neurological spores ashore. The Guard sealed the bunkers while the Brotherhood fights to keep Black Cape Lighthouse operational for evacuation vessels.',
    },
  },
  {
    id: 'lore_02',
    title: {
      es: 'Registro 02 · Frecuencia 144.8 MHz',
      en: 'Log 02 · Frequency 144.8 MHz',
    },
    author: 'Comandante Varga',
    content: {
      es: 'El Cartel de la Bruma ha tomado el Puente del Estrecho cobrando peajes imposibles. Si logramos restaurar el repetidor del Faro y asegurar munición en el búnker, podremos abrir una ruta segura hacia el continente.',
      en: 'The Fog Cartel seized Strait Bridge. If we restore the Lighthouse repeater and secure bunker munitions, we can open a safe corridor back to the mainland.',
    },
  },
  {
    id: 'lore_03',
    title: {
      es: 'Registro 03 · Mutación Acústica',
      en: 'Log 03 · Acoustic Mutation',
    },
    author: 'Archivo Médico Vigía Sur',
    content: {
      es: 'Los infectados responden de inmediato al ruido balístico y a los motores sin silenciar. Usa el cuchillo táctico o construye barricadas y torretas antes de abrir fuego en zonas densas.',
      en: 'Infected react immediately to ballistic gunfire and loud engines. Use your tactical knife or erect barricades and turrets before engaging inside dense zones.',
    },
  },
];

export const AI_ARCHETYPES_CATALOG = [
  { id: 'infected_walker', faction: 'infected', name: { es: 'Caminante del Estrecho', en: 'Strait Walker' }, health: 75, damage: 12 },
  { id: 'infected_runner', faction: 'infected', name: { es: 'Corredor Rabioso', en: 'Rabid Runner' }, health: 60, damage: 15 },
  { id: 'infected_colossus', faction: 'infected', name: { es: 'Coloso Blindado', en: 'Armored Colossus' }, health: 340, damage: 28 },
  { id: 'animal_deer', faction: 'wildlife', name: { es: 'Ciervo Costero', en: 'Coastal Deer' }, health: 50, damage: 0 },
  { id: 'animal_wolf', faction: 'wildlife', name: { es: 'Lobo Gris', en: 'Grey Wolf' }, health: 70, damage: 14 },
  { id: 'cartel_raider', faction: 'cartel', name: { es: 'Saqueador del Cartel', en: 'Cartel Raider' }, health: 105, damage: 12 },
  { id: 'guardia_patrol', faction: 'guardia', name: { es: 'Centinela de la Guardia', en: 'Strait Guard Sentry' }, health: 140, damage: 16 },
];

export const VEHICLES_CATALOG = [
  { id: 'veh_jeep_sur', kind: 'jeep', name: { es: 'Todoterreno 4x4 "Bruma"', en: '4x4 Off-Roader "Mist"' }, maxSpeed: 340, maxFuel: 100, maxHealth: 260 },
  { id: 'veh_truck_puente', kind: 'truck', name: { es: 'Camioneta de Suministros', en: 'Supply Pickup' }, maxSpeed: 280, maxFuel: 120, maxHealth: 360 },
];
