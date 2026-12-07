import { LanguageCode, WeatherCondition } from '../types';

export type StoreCategoryId =
  | 'cosmetics'
  | 'apparel'
  | 'backpacks'
  | 'weapon_skins'
  | 'boat_skins'
  | 'housing_decor'
  | 'vehicle_decor'
  | 'emotes'
  | 'pets'
  | 'shelter_music';

export interface StoreCategoryDef {
  readonly id: StoreCategoryId;
  readonly name: Record<LanguageCode, string>;
  readonly description: Record<LanguageCode, string>;
}

export interface StoreItemDefinition {
  readonly id: string;
  readonly category: StoreCategoryId;
  readonly name: Record<LanguageCode, string>;
  readonly description: Record<LanguageCode, string>;
  readonly priceFreeCredits: number | null;
  readonly pricePremiumFaros: number | null;
  readonly rarity: 'standard' | 'commemorative' | 'seasonal';
  readonly statParityGuarantee: true;
  readonly competitiveAdvantage: false;
}

export interface EditionDefinition {
  readonly id: string;
  readonly name: Record<LanguageCode, string>;
  readonly targetAudience: Record<LanguageCode, string>;
  readonly priceEur: number;
  readonly includesBaseGame: boolean;
  readonly includesSeasonPass1: boolean;
  readonly expansionsIncluded: number;
  readonly perks: Record<LanguageCode, readonly string[]>;
  readonly noPayToWinNote: Record<LanguageCode, string>;
}

export interface EconomyPillarDef {
  readonly id: string;
  readonly title: Record<LanguageCode, string>;
  readonly currencyTag?: string;
  readonly description: Record<LanguageCode, string>;
  readonly safeguards: Record<LanguageCode, readonly string[]>;
}

export interface SeasonPassTierReward {
  readonly id: string;
  readonly level: number;
  readonly xpRequiredTotal: number;
  readonly milestoneKind: 'standard' | 'cosmetic' | 'currency' | 'vehicle_skin' | 'commemorative';
  readonly freeReward: Record<LanguageCode, string>;
  readonly premiumReward: Record<LanguageCode, string>;
  readonly statParityNote: Record<LanguageCode, string>;
}

export interface SeasonPassExclusiveMission {
  readonly id: string;
  readonly week: number;
  readonly title: Record<LanguageCode, string>;
  readonly objective: Record<LanguageCode, string>;
  readonly passXpReward: number;
}

export type WorldEventId =
  | 'evt_temporal_levante'
  | 'evt_festival_puerto'
  | 'evt_operacion_gibraltar'
  | 'evt_carnaval_ceuta'
  | 'evt_halloween'
  | 'evt_navidad'
  | 'evt_anio_nuevo'
  | 'evt_aniversario';

export interface WorldEventDefinition {
  readonly id: WorldEventId;
  readonly name: Record<LanguageCode, string>;
  readonly seasonWindow: Record<LanguageCode, string>;
  readonly weatherOverride: WeatherCondition;
  readonly weatherIntensity: number;
  readonly worldModifiers: Record<LanguageCode, readonly string[]>;
  readonly rewardHighlight: Record<LanguageCode, string>;
}

export interface FairPremiumPackDef {
  readonly id: string;
  readonly packType: 'medical' | 'resources' | 'special_vehicle' | 'commemorative_weapon';
  readonly name: Record<LanguageCode, string>;
  readonly contents: Record<LanguageCode, readonly string[]>;
  readonly earnableInGame: boolean;
  readonly statParityGuarantee: Record<LanguageCode, string>;
  readonly pricePremiumFaros: number;
  readonly priceFreeCredits: number | null;
  readonly grantItems?: ReadonlyArray<{ itemId: string; quantity: number }>;
}

export interface ExpansionDefinition {
  readonly id: string;
  readonly name: Record<LanguageCode, string>;
  readonly releaseWindow: Record<LanguageCode, string>;
  readonly regionSummary: Record<LanguageCode, string>;
  readonly narrativeArc: Record<LanguageCode, string>;
  readonly keyMechanics: Record<LanguageCode, readonly string[]>;
}

export interface LoyaltyPillarDef {
  readonly id: string;
  readonly pillar: Record<LanguageCode, string>;
  readonly triggerCondition: Record<LanguageCode, string>;
  readonly reward: Record<LanguageCode, string>;
}

export interface AnnualCalendarMonth {
  readonly id: string;
  readonly monthIndex: number;
  readonly monthName: Record<LanguageCode, string>;
  readonly primaryEvent: Record<LanguageCode, string>;
  readonly secondaryActivity: Record<LanguageCode, string>;
  readonly worldStatus: Record<LanguageCode, string>;
}

export interface FiveYearRoadmapYear {
  readonly id: string;
  readonly yearNumber: number;
  readonly theme: Record<LanguageCode, string>;
  readonly seasons: Record<LanguageCode, string>;
  readonly expansion: Record<LanguageCode, string>;
  readonly events: Record<LanguageCode, string>;
  readonly newMechanics: Record<LanguageCode, string>;
  readonly technicalUpgrades: Record<LanguageCode, string>;
}

export interface MonetizationRuleDef {
  readonly id: string;
  readonly prohibitedPractice: Record<LanguageCode, string>;
  readonly technicalEnforcement: Record<LanguageCode, string>;
}

/**
 * Sección 1 & 12: Filosofía del modelo económico y Reglas de monetización
 */
export const ECONOMIC_PHILOSOPHY: Record<
  LanguageCode,
  {
    principles: readonly string[];
    fairExperience: string;
    financialSustainability: string;
    monetizationLimits: string;
    freeVsPremiumSummary: { free: readonly string[]; premium: readonly string[] };
  }
> = {
  es: {
    principles: [
      'Paridad competitiva absoluta: el dinero real nunca altera daño, salud, blindaje, velocidad o tasa de botín.',
      'Transparencia sin cajas aleatorias (cero loot boxes o mecánicas gacha opacas): compra directa de lo que ves.',
      'Todo objeto funcional necesario para sobrevivir y avanzar se obtiene jugando en el mundo abierto.',
      'Sostenibilidad ética pensada para financiar servidores, expansiones y 12 meses anuales de eventos vivos.',
    ],
    fairExperience:
      'Un jugador que no gaste ni un céntimo tras adquirir el título disfruta del 100% del mapa, historia principal, facciones, armas, vehículos y eventos mundiales en igualdad de condiciones.',
    financialSustainability:
      'Los ingresos recurrentes provienen de personalización estética opcional (10 categorías), el Pase del Estrecho cosmético, packs de ahorro de tiempo no exclusivos y grandes expansiones de región.',
    monetizationLimits:
      'Ningún sistema de supervivencia (hambre, sed, infección, crafteo o reparación) impondrá muros artificiales de espera ni penalizaciones pensadas para forzar pagos.',
    freeVsPremiumSummary: {
      free: [
        'Historia principal completa y actualizaciones de balance',
        'Todos los eventos mundiales de los 12 meses del año',
        'Todas las armas, planos de construcción, vehículos base y facciones',
        'Rama gratuita de los 100 niveles del Pase del Estrecho y recompensas de Fidelización',
      ],
      premium: [
        'Rama premium cosmética del Pase del Estrecho y misiones estéticas extra',
        '10 categorías de tienda oficial (apariencias, decoración, mascotas de refugio, música)',
        'Vehículos especiales y armas conmemorativas con estadísticas idénticas a las base',
        'Expansiones mayores con nuevas regiones (Gibraltar, Aeropuerto, Islas, Sierra)',
      ],
    },
  },
  en: {
    principles: [
      'Absolute competitive parity: real money never modifies weapon damage, health, armor, vehicle speed, or loot drop rates.',
      'Full transparency with zero randomized loot boxes or opaque gacha mechanics.',
      'Every functional item required to survive and progress is earnable through gameplay.',
      'Ethical long-term sustainability funding dedicated servers, expansions, and year-round live events.',
    ],
    fairExperience:
      'A player who spends zero extra after purchasing the game enjoys 100% of the map, main storyline, factions, weapons, vehicles, and world events on equal footing.',
    financialSustainability:
      'Recurring revenue comes strictly from optional cosmetic expression (10 categories), the cosmetic Strait Pass, non-exclusive time-saver supply packs, and major regional expansions.',
    monetizationLimits:
      'No survival loop (hunger, thirst, infection, crafting, or repair) may introduce artificial waiting walls designed to coerce spending.',
    freeVsPremiumSummary: {
      free: [
        'Complete main narrative and all sandbox balance updates',
        'All 12 months of global World Events',
        'All base weapons, building blueprints, vehicles, and faction storylines',
        'Free track of all 100 Strait Pass levels and Loyalty milestone rewards',
      ],
      premium: [
        'Premium cosmetic Strait Pass track and bonus cosmetic challenges',
        '10-category Official Store (skins, shelter decor, camp-only pets, refuge music)',
        'Special vehicles & commemorative weapons with identical base combat/handling stats',
        'Major region expansions (Gibraltar, Airport, Islands, Sierra)',
      ],
    },
  },
};

export const MONETIZATION_PROHIBITIONS: readonly MonetizationRuleDef[] = [
  {
    id: 'rule_no_competitive_advantage',
    prohibitedPractice: {
      es: 'Comprar ventaja competitiva en PvP, PvE o economía de facciones',
      en: 'Purchasing competitive advantage in PvP, PvE, or faction economy',
    },
    technicalEnforcement: {
      es: 'InventoryManager y DataManager prohíben modificadores de combate en registros `store_*`.',
      en: 'InventoryManager and DataManager forbid combat modifiers on `store_*` records.',
    },
  },
  {
    id: 'rule_no_exclusive_power',
    prohibitedPractice: {
      es: 'Comprar poder exclusivo, habilidades de pago o aumento de ranuras de peso',
      en: 'Buying exclusive power, paid perks, or increased backpack weight capacity',
    },
    technicalEnforcement: {
      es: 'PlayerManager desacopla nivel RPG y carga máxima (28 kg) de cualquier compra en LiveOpsManager.',
      en: 'PlayerManager decouples RPG leveling and carry cap (28 kg) from all LiveOpsManager purchases.',
    },
  },
  {
    id: 'rule_no_superior_weapons',
    prohibitedPractice: {
      es: 'Vender armas con mayor daño, cadencia, alcance o menor retroceso',
      en: 'Selling weapons with higher damage, fire rate, range, or lower recoil',
    },
    technicalEnforcement: {
      es: 'Armas conmemorativas heredan exactamente `WeaponDefinition` del arsenal base; solo mutan skin y FX.',
      en: 'Commemorative weapons inherit exact base `WeaponDefinition` stats; only skin and FX change.',
    },
  },
  {
    id: 'rule_no_superior_vehicles',
    prohibitedPractice: {
      es: 'Vender vehículos más rápidos, con mayor blindaje o menor gasto de combustible',
      en: 'Selling faster vehicles, higher hull armor, or lower fuel consumption',
    },
    technicalEnforcement: {
      es: 'VehicleManager aplica las mismas constantes físicas a vehículos especiales y estándar.',
      en: 'VehicleManager applies identical physical constants to special and standard vehicles.',
    },
  },
  {
    id: 'rule_no_paywalled_core',
    prohibitedPractice: {
      es: 'Bloquear contenido esencial de supervivencia, eventos globales o historia base tras pagos',
      en: 'Paywalling essential survival mechanics, world events, or base storyline',
    },
    technicalEnforcement: {
      es: 'WorldManager y QuestManager mantienen todas las zonas base y eventos mundiales abiertos a todo jugador.',
      en: 'WorldManager and QuestManager keep all core zones and world events open to every player.',
    },
  },
];

/**
 * Sección 2: Modelo de negocio y Ediciones
 */
export const GAME_EDITIONS: readonly EditionDefinition[] = [
  {
    id: 'edition_standard',
    name: { es: 'Edición Estándar', en: 'Standard Edition' },
    targetAudience: { es: 'Para supervivientes que buscan la experiencia íntegra', en: 'For survivors seeking the complete core game' },
    priceEur: 29.99,
    includesBaseGame: true,
    includesSeasonPass1: false,
    expansionsIncluded: 0,
    perks: {
      es: [
        'Acceso total al mundo abierto del Estrecho (3200×3200m+)',
        'Campaña narrativa completa, facciones y sistema de construcción',
        'Rama gratuita de todas las temporadas y los 8 eventos mundiales anuales',
      ],
      en: [
        'Full access to the Strait open world (3200×3200m+)',
        'Complete main story campaign, factions, and tactical building',
        'Free track of every season and all 8 annual World Events',
      ],
    },
    noPayToWinNote: {
      es: 'Cero restricciones de progresión frente a ediciones superiores.',
      en: 'Zero progression handicaps compared to higher editions.',
    },
  },
  {
    id: 'edition_deluxe',
    name: { es: 'Edición Deluxe', en: 'Deluxe Edition' },
    targetAudience: { es: 'Para jugadores que desean personalización desde el día 1', en: 'For players wanting cosmetic customization from day one' },
    priceEur: 44.99,
    includesBaseGame: true,
    includesSeasonPass1: true,
    expansionsIncluded: 0,
    perks: {
      es: [
        'Juego base completo + Pase del Estrecho (Temporada 1, rama premium cosmética)',
        'Conjunto estético "Vigía del Cabo" (ropa y mochila cosmética, 0 armadura extra)',
        'Pintura naval clásica para lancha y casete musical de refugio',
      ],
      en: [
        'Full base game + Strait Pass (Season 1 premium cosmetic track)',
        '"Cape Lookout" aesthetic set (apparel & cosmetic backpack, 0 extra armor)',
        'Classic naval skiff livery and refuge radio cassette',
      ],
    },
    noPayToWinNote: {
      es: 'Todos los objetos incluidos son puramente visuales.',
      en: 'All included bonus items are strictly cosmetic.',
    },
  },
  {
    id: 'edition_collector',
    name: { es: 'Edición Coleccionista', en: 'Collector Edition' },
    targetAudience: { es: 'Para mecenas del proyecto a largo plazo', en: 'For long-term supporters of the project' },
    priceEur: 69.99,
    includesBaseGame: true,
    includesSeasonPass1: true,
    expansionsIncluded: 2,
    perks: {
      es: [
        'Todo el contenido Deluxe + acceso incluido a Expansión 1 (Gibraltar) y Expansión 2 (Aeropuerto)',
        'Arma conmemorativa "Pistola del Centinela 1984" (estadísticas idénticas a la 9mm base)',
        'Libro de arte técnico digital, banda sonora lossless y placa de refugio numerada',
      ],
      en: [
        'All Deluxe content + pre-included Expansion 1 (Gibraltar) & Expansion 2 (Airport)',
        'Commemorative weapon "1984 Sentinel Pistol" (identical stats to base 9mm)',
        'Digital artbook, lossless soundtrack, and numbered shelter plaque',
      ],
    },
    noPayToWinNote: {
      es: 'Incluye expansiones futuras de historia y estética sin ventajas jugables.',
      en: 'Bundles future story expansions and cosmetics with zero gameplay advantage.',
    },
  },
];

/**
 * Sección 3: Economía del juego
 */
export const ECONOMY_PILLARS: readonly EconomyPillarDef[] = [
  {
    id: 'econ_free_currency',
    title: { es: 'Moneda Gratuita: Créditos del Estrecho (CR)', en: 'Free Currency: Strait Credits (CR)' },
    currencyTag: 'CR',
    description: {
      es: 'Moneda circulatoria única para toda la economía funcional del juego: comercio con Hermandad, Guardia y Cartel, compra de munición, víveres, planos y combustible.',
      en: 'Sole functional currency across all survival vendors: ammo, medical supplies, blueprints, fuel, and faction bartering.',
    },
    safeguards: {
      es: [
        'No se puede comprar directamente con dinero real.',
        'Obtenible mediante misiones, saqueo, comercio y eventos mundiales.',
      ],
      en: [
        'Never directly purchasable with real money.',
        'Earned via quests, scavenging, trading, and world events.',
      ],
    },
  },
  {
    id: 'econ_premium_currency',
    title: { es: 'Moneda Premium: Faros (FL)', en: 'Premium Currency: Beacons (FL)' },
    currencyTag: 'FL',
    description: {
      es: 'Token opcional destinado exclusivamente a cosméticos de la Tienda Oficial, Pase del Estrecho y packs de ahorro no exclusivos.',
      en: 'Optional token dedicated exclusively to Official Store cosmetics, Strait Pass access, and earnable-parity packs.',
    },
    safeguards: {
      es: [
        'No es convertible en Créditos del Estrecho (CR) ni intercambiable por armas superiores.',
        'Hasta 400 FL gratuitos obtenibles cada temporada completando niveles gratis y fidelización.',
      ],
      en: [
        'Non-convertible into Strait Credits (CR) and never usable for superior combat gear.',
        'Up to 400 free FL earnable each season via free pass tiers and loyalty streaks.',
      ],
    },
  },
  {
    id: 'econ_p2p_trade',
    title: { es: 'Comercio Directo entre Jugadores', en: 'Player-to-Player Trading' },
    description: {
      es: 'Ventana de trueque directo entre supervivientes cercanos en refugios seguros con confirmación doble y bloqueo de 3 segundos tras modificar oferta.',
      en: 'Direct barter window between survivors at safe shelters with dual-confirmation and a 3-second anti-scam lock.',
    },
    safeguards: {
      es: [
        'Sin tasas ocultas en trueques de objetos comunes.',
        'Límite anti-blanqueo para evitar cuentas granja automatizadas.',
      ],
      en: [
        'Zero hidden fees on common resource bartering.',
        'Anti-laundering rate caps preventing automated bot farming.',
      ],
    },
  },
  {
    id: 'econ_global_market',
    title: { es: 'Mercado Global y Economía Dinámica', en: 'Global Market & Dynamic Economy' },
    description: {
      es: 'Tablón unificado de subastas por región conectado con las rutas de facción. Los precios fluctúan en tiempo real según oferta, clima (Temporal de Levante) y control territorial.',
      en: 'Regional auction board linked to faction supply routes. Prices shift dynamically based on scarcity, Levante storms, and territorial control.',
    },
    safeguards: {
      es: [
        'Tasa de transacción del 5% en CR como sumidero anti-inflación.',
        'Bandas de precio dinámicas para evitar acaparamiento especulativo de medicinas básicas.',
      ],
      en: [
        '5% CR transaction sink to prevent hyperinflation.',
        'Dynamic price bands preventing speculative cornering of essential medical goods.',
      ],
    },
  },
];

/**
 * Sección 4: Tienda oficial (Las 10 categorías exactas)
 */
export const STORE_CATEGORIES: readonly StoreCategoryDef[] = [
  {
    id: 'cosmetics',
    name: { es: 'Cosméticos', en: 'Cosmetics' },
    description: {
      es: 'Parches de hombro, tintes de equipo, brújulas grabadas y detalles visuales de operador.',
      en: 'Shoulder patches, gear dyes, engraved compasses, and visual operator details.',
    },
  },
  {
    id: 'apparel',
    name: { es: 'Ropa', en: 'Apparel' },
    description: {
      es: 'Chubasqueros portuarios, chaquetas de guardia y ropa civil resistente (0 armadura adicional).',
      en: 'Harbor raincoats, guard jackets, and civilian coats (0 extra armor stats).',
    },
  },
  {
    id: 'backpacks',
    name: { es: 'Mochilas', en: 'Backpacks' },
    description: {
      es: 'Diseños estéticos de lona marina o táctica; mantienen exactamente los mismos 28 kg y ranuras.',
      en: 'Visual marine canvas or tactical shells maintaining the exact 28 kg capacity and slot count.',
    },
  },
  {
    id: 'weapon_skins',
    name: { es: 'Apariencias de armas', en: 'Weapon Skins' },
    description: {
      es: 'Acabados salinos, camuflaje de niebla, madera tallada e inscripciones de campaña.',
      en: 'Salt-weathered finishes, fog camo, carved wood stocks, and campaign engravings.',
    },
  },
  {
    id: 'boat_skins',
    name: { es: 'Apariencias de barcos', en: 'Boat Skins' },
    description: {
      es: 'Libreas para patrulleras costeras, zodiacs y pesqueros del Estrecho (misma velocidad).',
      en: 'Liveries for coastal patrol craft, zodiacs, and strait skiffs (identical top speed).',
    },
  },
  {
    id: 'housing_decor',
    name: { es: 'Decoración de viviendas', en: 'Housing Decor' },
    description: {
      es: 'Faroles de latón, mapas náuticos enmarcados, tapices y mobiliario de refugio.',
      en: 'Brass lanterns, framed nautical charts, tapestries, and shelter furnishings.',
    },
  },
  {
    id: 'vehicle_decor',
    name: { es: 'Decoración de vehículos', en: 'Vehicle Decor' },
    description: {
      es: 'Bacas visuales, banderines, pegatinas de escuadrón y colgantes de cabina.',
      en: 'Visual roof racks, pennants, squad decals, and cabin dashboard charms.',
    },
  },
  {
    id: 'emotes',
    name: { es: 'Gestos y animaciones', en: 'Emotes & Animations' },
    description: {
      es: 'Señales tácticas silenciosas, saludos de facción y animaciones de inspección o fogata.',
      en: 'Silent tactical hand signals, faction salutes, and campfire/weapon inspect animations.',
    },
  },
  {
    id: 'pets',
    name: { es: 'Mascotas', en: 'Pets' },
    description: {
      es: 'Compañeros de refugio coherentes con el tono realista (perro de puerto, gato atigrado, gaviota amaestrada); permanecen en base sin bonificadores de combate.',
      en: 'Tone-grounded shelter companions (harbor hound, tabby cat, tamed gull) staying at base with zero combat buffs.',
    },
  },
  {
    id: 'shelter_music',
    name: { es: 'Música para refugios', en: 'Shelter Music' },
    description: {
      es: 'Cintas de casete y vinilos acústicos (guitarra andaluza, folk atlántico, synth nocturno) reproducibles en la radio del campamento.',
      en: 'Cassette tapes and acoustic vinyls (coastal guitar, Atlantic folk, night synth) playable on shelter radios.',
    },
  },
];

export const STORE_ITEMS_CATALOG: readonly StoreItemDefinition[] = [
  {
    id: 'store_patch_farero',
    category: 'cosmetics',
    name: { es: 'Insignia Esmaltada del Farero', en: 'Enamel Lighthouse Keeper Patch' },
    description: { es: 'Distintivo bordado en hilo dorado para manga o pecho.', en: 'Gold-threaded embroidered shoulder insignia.' },
    priceFreeCredits: 280,
    pricePremiumFaros: 150,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_coat_levante',
    category: 'apparel',
    name: { es: 'Chubasquero "Viento de Levante"', en: '"Levante Wind" Harbor Slicker' },
    description: { es: 'Abrigo impermeable amarillo ocre clásico de pescadores del Estrecho.', en: 'Classic ochre waterproof fisherman coat from the Strait.' },
    priceFreeCredits: null,
    pricePremiumFaros: 400,
    rarity: 'seasonal',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_pack_marino',
    category: 'backpacks',
    name: { es: 'Macuto de Lona Encerada 1978', en: '1978 Waxed Canvas Sea Pack' },
    description: { es: 'Aspecto vintage con correas de cuero. Mantiene 28 kg exactos de capacidad.', en: 'Vintage look with leather straps. Preserves exact 28 kg capacity.' },
    priceFreeCredits: 450,
    pricePremiumFaros: 300,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_skin_rifle_salitre',
    category: 'weapon_skins',
    name: { es: 'Acabado "Salitre y Bronce" (Fusil)', en: '"Sea Salt & Bronze" Rifle Finish' },
    description: { es: 'Grabado costero sobre receptor metálico. Cero cambio en daño o retroceso.', en: 'Coastal receiver engraving. Zero change to damage or recoil.' },
    priceFreeCredits: null,
    pricePremiumFaros: 350,
    rarity: 'commemorative',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_boat_guardacostas',
    category: 'boat_skins',
    name: { es: 'Librea "Guardacostas del Sur"', en: '"Southern Coastguard" Boat Livery' },
    description: { es: 'Casco blanco y franja naranja de rescate marítimo.', en: 'White hull with maritime rescue orange stripe.' },
    priceFreeCredits: null,
    pricePremiumFaros: 500,
    rarity: 'seasonal',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_decor_carta_nautica',
    category: 'housing_decor',
    name: { es: 'Carta Náutica Iluminada del Estrecho', en: 'Illuminated Strait Nautical Chart' },
    description: { es: 'Mapa enmarcado con lámpara cálida de latón para pared del refugio.', en: 'Framed chart with warm brass reading lamp for shelter walls.' },
    priceFreeCredits: 320,
    pricePremiumFaros: 200,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_veh_decor_brujula',
    category: 'vehicle_decor',
    name: { es: 'Kit Expedición: Banderín y Brújula de Tablero', en: 'Expedition Kit: Pennant & Dash Compass' },
    description: { es: 'Ornamento de cabina y antena para cualquier 4x4 o camioneta.', en: 'Cabin ornament and antenna pennant for any 4x4 or pickup.' },
    priceFreeCredits: 220,
    pricePremiumFaros: 150,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_emote_saludo_faro',
    category: 'emotes',
    name: { es: 'Gesto: Señal de Linterna y Saludo', en: 'Emote: Flashlight Signal & Salute' },
    description: { es: 'Animación cooperativa de reconocimiento entre patrullas amigas.', en: 'Cooperative recognition animation between friendly patrols.' },
    priceFreeCredits: 180,
    pricePremiumFaros: 120,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_pet_podenco',
    category: 'pets',
    name: { es: 'Mascota de Refugio: "Bruma" (Podenco Costero)', en: 'Shelter Pet: "Bruma" (Coastal Hound)' },
    description: { es: 'Descansa junto a tu fogata en el refugio y recibe caricias. Puramente ambiental.', en: 'Rests beside your shelter campfire and responds to petting. Purely ambient.' },
    priceFreeCredits: null,
    pricePremiumFaros: 550,
    rarity: 'seasonal',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
  {
    id: 'store_music_casete_nocturno',
    category: 'shelter_music',
    name: { es: 'Casete: "Frecuencias de Cabo Negro"', en: 'Cassette: "Black Cape Frequencies"' },
    description: { es: 'Álbum instrumental de 6 pistas acústicas para la radio del refugio.', en: '6-track acoustic instrumental album for shelter radios.' },
    priceFreeCredits: 240,
    pricePremiumFaros: 180,
    rarity: 'standard',
    statParityGuarantee: true,
    competitiveAdvantage: false,
  },
];

/**
 * Sección 5: Pase del Estrecho (100 Niveles + Misiones Exclusivas)
 */
const PASS_MILESTONE_REWARDS: Record<
  number,
  {
    kind: SeasonPassTierReward['milestoneKind'];
    free: Record<LanguageCode, string>;
    premium: Record<LanguageCode, string>;
  }
> = {
  1: {
    kind: 'cosmetic',
    free: { es: 'Emblema "Pionero T1" + 50 CR', en: '"Pioneer S1" Emblem + 50 CR' },
    premium: { es: 'Chaquetón "Vigía Nocturno" (0 armadura extra)', en: '"Night Watch" Jacket (0 extra armor)' },
  },
  10: {
    kind: 'currency',
    free: { es: '50 Faros (FL) gratuitos', en: '50 Free Beacons (FL)' },
    premium: { es: 'Pintura de pistola "Acero del Puerto"', en: '"Harbor Steel" Pistol Skin' },
  },
  25: {
    kind: 'cosmetic',
    free: { es: 'Gesto "Otear el Horizonte"', en: 'Emote "Scan Horizon"' },
    premium: { es: 'Mochila "Expedicionario del Peñón" (mismos 28 kg)', en: '"Rock Expedition" Backpack (same 28 kg)' },
  },
  40: {
    kind: 'currency',
    free: { es: '100 Faros (FL) gratuitos + Caja común', en: '100 Free Beacons (FL) + Common Crate' },
    premium: { es: 'Casete musical "Mareas de Alborán"', en: '"Alboran Tides" Refuge Cassette' },
  },
  50: {
    kind: 'vehicle_skin',
    free: { es: 'Plano decorativo: Farol de Latón', en: 'Decor Blueprint: Brass Lantern' },
    premium: { es: 'Todoterreno Especial "Patrulla del Cabo" (misma velocidad)', en: '"Cape Patrol" Special 4x4 (identical speed)' },
  },
  75: {
    kind: 'cosmetic',
    free: { es: '100 Faros (FL) gratuitos', en: '100 Free Beacons (FL)' },
    premium: { es: 'Apariencia de Barco "Rompeolas T1" (misma física)', en: '"Breakwater S1" Boat Skin (identical physics)' },
  },
  90: {
    kind: 'currency',
    free: { es: '150 Faros (FL) gratuitos + 300 CR', en: '150 Free Beacons (FL) + 300 CR' },
    premium: { es: 'Mascota de refugio "Gaviota Vigía"', en: 'Shelter Pet "Lookout Gull"' },
  },
  100: {
    kind: 'commemorative',
    free: { es: 'Título "Superviviente del Estrecho" + 200 CR', en: 'Title "Survivor of the Strait" + 200 CR' },
    premium: { es: 'Fusil Conmemorativo "Luz de Cabo Negro" (potencia base idéntica)', en: 'Commemorative Rifle "Black Cape Light" (identical base power)' },
  },
};

export function buildPaseDelEstrecho100Tiers(): SeasonPassTierReward[] {
  const tiers: SeasonPassTierReward[] = [];
  for (let level = 1; level <= 100; level++) {
    const milestone = PASS_MILESTONE_REWARDS[level];
    const xpRequiredTotal = level * 250;
    if (milestone) {
      tiers.push({
        id: `pass_tier_${String(level).padStart(3, '0')}`,
        level,
        xpRequiredTotal,
        milestoneKind: milestone.kind,
        freeReward: milestone.free,
        premiumReward: milestone.premium,
        statParityNote: {
          es: 'Sin bonificadores estadísticos ni ventaja de combate.',
          en: 'Zero stat modifiers or combat advantage.',
        },
      });
    } else {
      const isTenStep = level % 5 === 0;
      tiers.push({
        id: `pass_tier_${String(level).padStart(3, '0')}`,
        level,
        xpRequiredTotal,
        milestoneKind: isTenStep ? 'cosmetic' : 'standard',
        freeReward: isTenStep
          ? { es: `Lote de suministros + ${25 + (level % 3) * 15} CR`, en: `Supply bundle + ${25 + (level % 3) * 15} CR` }
          : { es: `${20 + (level % 4) * 10} CR`, en: `${20 + (level % 4) * 10} CR` },
        premiumReward: isTenStep
          ? { es: `Calcomanía / Tinte Nivel ${level} + 25 FL`, en: `Tier ${level} Decal / Dye + 25 FL` }
          : { es: `Material decorativo / Insignia Nv.${level}`, en: `Refuge decor / Badge Tier ${level}` },
        statParityNote: {
          es: 'Equilibrio íntegro entre rama gratuita y premium.',
          en: 'Full competitive parity between free and premium tracks.',
        },
      });
    }
  }
  return tiers;
}

export const PASE_DEL_ESTRECHO_TIERS: readonly SeasonPassTierReward[] = buildPaseDelEstrecho100Tiers();

export const PASE_EXCLUSIVE_MISSIONS: readonly SeasonPassExclusiveMission[] = [
  {
    id: 'pm_sem1_balizas',
    week: 1,
    title: { es: 'Guardianes de la Costa', en: 'Guardians of the Coast' },
    objective: {
      es: 'Explora 3 sectores costeros y construye 2 balizas durante niebla nocturna.',
      en: 'Explore 3 coastal sectors and build 2 light beacons during night fog.',
    },
    passXpReward: 750,
  },
  {
    id: 'pm_sem2_levante',
    week: 2,
    title: { es: 'Resistencia al Levante', en: 'Levante Storm Endurance' },
    objective: {
      es: 'Sobrevive 24h in-game durante Temporal de Levante sin bajar de 50% de salud.',
      en: 'Survive 24 in-game hours during a Levante Storm staying above 50% health.',
    },
    passXpReward: 900,
  },
  {
    id: 'pm_sem3_cooperacion',
    week: 3,
    title: { es: 'Convoy del Puerto', en: 'Harbor Convoy Escort' },
    objective: {
      es: 'Completa 5 intercambios justos con mercaderes o jugadores y elimina 15 infectados.',
      en: 'Complete 5 fair vendor/player trades and eliminate 15 infected.',
    },
    passXpReward: 1000,
  },
];

/**
 * Sección 6: Eventos Mundiales (Los 8 obligatorios)
 */
export const WORLD_EVENTS_CATALOG: readonly WorldEventDefinition[] = [
  {
    id: 'evt_temporal_levante',
    name: { es: 'Temporal de Levante', en: 'Levante Gale Storm' },
    seasonWindow: { es: 'Otoño / Invierno · Rotación periódica', en: 'Autumn / Winter · Periodic rotation' },
    weatherOverride: 'STORM',
    weatherIntensity: 0.94,
    worldModifiers: {
      es: [
        'Vientos fuertes y lluvia intensa en toda la costa del Estrecho',
        'Contenedores marinos arrastrados a la playa con chatarra común extra',
        'Rutas marítimas temporalmente cerradas; visibilidad reducida para todos',
      ],
      en: [
        'Heavy gales and rain across the entire Strait shoreline',
        'Drifted shipping crates wash ashore with extra common salvage',
        'Maritime routes temporarily restricted; equal visibility drop for all',
      ],
    },
    rewardHighlight: { es: 'Chubasquero "Viento de Levante" (gratuito en desafío)', en: '"Levante Wind" Raincoat (free via challenge)' },
  },
  {
    id: 'evt_festival_puerto',
    name: { es: 'Festival del Puerto', en: 'Harbor Festival' },
    seasonWindow: { es: 'Julio · Verano', en: 'July · Summer' },
    weatherOverride: 'CLEAR',
    weatherIntensity: 0.18,
    worldModifiers: {
      es: [
        'Farolillos y escenarios acústicos en el Pueblo Pesquero',
        'Descuento del 15% en víveres básicos (CR) con la Hermandad',
        'Minijuegos cooperativos de pesca y carreras de lancha no clasificatorias',
      ],
      en: [
        'Lanterns and acoustic stages set up in Fishing Town',
        '15% CR discount on basic provisions with the Brotherhood',
        'Unranked cooperative boat races and harbor activities',
      ],
    },
    rewardHighlight: { es: 'Librea de lancha festiva + Casete folclórico', en: 'Festive skiff livery + Folk cassette' },
  },
  {
    id: 'evt_operacion_gibraltar',
    name: { es: 'Operación Gibraltar', en: 'Operation Gibraltar' },
    seasonWindow: { es: 'Mayo · Primavera', en: 'May · Spring' },
    weatherOverride: 'OVERCAST',
    weatherIntensity: 0.55,
    worldModifiers: {
      es: [
        'Convoyes conjuntos de la Guardia del Estrecho hacia el túnel sur',
        'Oleadas temporales de infectados en el Puente del Estrecho',
        'Progreso comunitario global para desbloquear placa conmemorativa para todos',
      ],
      en: [
        'Joint Strait Guard convoys heading toward the southern tunnel',
        'Temporary infected surges around Strait Bridge',
        'Global community milestone unlocking a commemorative plaque for everyone',
      ],
    },
    rewardHighlight: { es: 'Pintura de vehículo "Convoy Sur" + 150 FL gratis', en: '"South Convoy" vehicle paint + 150 free FL' },
  },
  {
    id: 'evt_carnaval_ceuta',
    name: { es: 'Carnaval de Nueva Ceuta', en: 'New Ceuta Carnival' },
    seasonWindow: { es: 'Febrero · Invierno tardío', en: 'February · Late Winter' },
    weatherOverride: 'CLEAR',
    weatherIntensity: 0.25,
    worldModifiers: {
      es: [
        'Banderines y máscaras artesanales en las plazas neutrales',
        'Tregua nocturna en puntos comerciales del Puerto',
        'Búsqueda de cofres ceremoniales por las ruinas del centro',
      ],
      en: [
        'Street banners and artisan masks across neutral plazas',
        'Nocturnal safe-zone truce around harbor trading posts',
        'Ceremonial chest hunt across downtown ruins',
      ],
    },
    rewardHighlight: { es: 'Máscaras cosméticas de Carnaval y gestos festivos', en: 'Cosmetic Carnival masks and festive emotes' },
  },
  {
    id: 'evt_halloween',
    name: { es: 'Halloween — Noche de Esporas', en: 'Halloween — Night of Spores' },
    seasonWindow: { es: 'Finales de Octubre', en: 'Late October' },
    weatherOverride: 'FOG',
    weatherIntensity: 0.92,
    worldModifiers: {
      es: [
        'Niebla espesa permanente con esporas bioluminiscentes en el bosque',
        'Faroles tallados y hogueras azuladas en los refugios',
        'Contratos nocturnos contra Colosos errantes con recompensas cosméticas',
      ],
      en: [
        'Persistent dense fog with bioluminescent forest spores',
        'Carved lanterns and cold-flame campfires in shelters',
        'Night contracts against roaming Colossus targets for cosmetic rewards',
      ],
    },
    rewardHighlight: { es: 'Decoración gótica de vivienda + Aspecto de arma "Niebla"', en: 'Gothic shelter decor + "Mist" weapon finish' },
  },
  {
    id: 'evt_navidad',
    name: { es: 'Navidad en el Estrecho', en: 'Christmas at the Strait' },
    seasonWindow: { es: 'Diciembre', en: 'December' },
    weatherOverride: 'OVERCAST',
    weatherIntensity: 0.45,
    worldModifiers: {
      es: [
        'Bruma invernal fría y luces cálidas en el Faro de Cabo Negro',
        'Cajas de intercambio solidario para enviar objetos cosméticos o comida a aliados',
        'Árbol comunitario del refugio con recompensas diarias al iniciar sesión',
      ],
      en: [
        'Cold winter mist and warm string lights on Black Cape Lighthouse',
        'Solidarity gift crates to share provisions or decor with allies',
        'Community shelter tree granting daily login gifts',
      ],
    },
    rewardHighlight: { es: 'Jersey invernal de punto + Cinta navideña acústica', en: 'Knit winter sweater + Acoustic holiday tape' },
  },
  {
    id: 'evt_anio_nuevo',
    name: { es: 'Año Nuevo', en: 'New Year Celebration' },
    seasonWindow: { es: '31 Dic – 5 Ene', en: 'Dec 31 – Jan 5' },
    weatherOverride: 'CLEAR',
    weatherIntensity: 0.15,
    worldModifiers: {
      es: [
        'Fuegos artificiales sincronizados sobre la bahía cada medianoche del juego',
        'Bonificación global +25% XP del Pase del Estrecho para todos los jugadores',
        'Brindis y gestos temporales desbloqueados en tabernas',
      ],
      en: [
        'Synchronized bay fireworks every in-game midnight',
        'Global +25% Strait Pass XP bonus for all players',
        'Temporary celebratory toast emotes unlocked at taverns',
      ],
    },
    rewardHighlight: { es: 'Insignia de año nuevo + 100 Faros (FL) gratuitos', en: 'New Year insignia + 100 Free Beacons (FL)' },
  },
  {
    id: 'evt_aniversario',
    name: { es: 'Aniversario del Juego', en: 'Game Anniversary' },
    seasonWindow: { es: 'Anual · Mes de lanzamiento', en: 'Annual · Launch Month' },
    weatherOverride: 'CLEAR',
    weatherIntensity: 0.2,
    worldModifiers: {
      es: [
        'Exposición histórica en el Faro de Cabo Negro con archivos retro',
        'Misiones comunitarias de cooperación con recompensas gratuitas acumulativas',
        'Arma conmemorativa gratuita para quienes participen en 3 incursiones',
      ],
      en: [
        'Historical retrospective gallery inside Black Cape Lighthouse',
        'Community co-op challenges with cumulative free milestones',
        'Free commemorative weapon skin after completing 3 raids',
      ],
    },
    rewardHighlight: { es: 'Arma Conmemorativa Aniversario (potencia estándar)', en: 'Anniversary Commemorative Weapon (standard stats)' },
  },
];

/**
 * Sección 7: Packs Premium (Sin Pay-to-Win)
 */
export const PREMIUM_PACKS_CATALOG: readonly FairPremiumPackDef[] = [
  {
    id: 'pack_medico',
    packType: 'medical',
    name: { es: 'Pack Médico de Campaña', en: 'Field Medical Pack' },
    contents: {
      es: ['2× Botiquín Quirúrgico', '4× Venda Estéril', '2× Analgésicos / Antiviral'],
      en: ['2× Surgical Medkit', '4× Sterile Bandage', '2× Analgesics / Antiviral'],
    },
    earnableInGame: true,
    statParityGuarantee: {
      es: 'Exactamente los mismos objetos médicos obtenibles saqueando clínicas o crafteando; no añade curación superior.',
      en: 'Exact same medical items lootable in clinics or crafted; provides zero boosted healing.',
    },
    pricePremiumFaros: 120,
    priceFreeCredits: 220,
    grantItems: [
      { itemId: 'med_kit', quantity: 2 },
      { itemId: 'med_bandage', quantity: 4 },
      { itemId: 'med_antiviral', quantity: 2 },
    ],
  },
  {
    id: 'pack_recursos',
    packType: 'resources',
    name: { es: 'Pack de Recursos Comunes', en: 'Common Resources Pack' },
    contents: {
      es: ['8× Chatarra Metálica', '8× Madera Seca', '6× Tela Limpia'],
      en: ['8× Metal Scrap', '8× Dry Wood', '6× Clean Cloth'],
    },
    earnableInGame: true,
    statParityGuarantee: {
      es: 'Solo incluye materiales comunes de construcción básica para ahorrar tiempo de recolección; nada exclusivo.',
      en: 'Contains only common base building materials to save gathering time; nothing exclusive.',
    },
    pricePremiumFaros: 100,
    priceFreeCredits: 180,
    grantItems: [
      { itemId: 'res_scrap', quantity: 8 },
      { itemId: 'res_wood', quantity: 8 },
      { itemId: 'res_cloth', quantity: 6 },
    ],
  },
  {
    id: 'pack_vehiculo_especial',
    packType: 'special_vehicle',
    name: { es: 'Vehículo Especial: "4x4 Faro Dorado"', en: 'Special Vehicle: "Golden Beacon 4x4"' },
    contents: {
      es: [
        'Chasis artesanal exclusivo con barra de luces cálidas',
        'Pintura bicapa azul marino y ámbar',
        'Sonido personalizado de motor V6 diésel clásico',
      ],
      en: [
        'Unique artisanal chassis with warm lightbar',
        'Two-tone marine blue and amber paint finish',
        'Custom classic V6 diesel engine sound profile',
      ],
    },
    earnableInGame: true,
    statParityGuarantee: {
      es: 'Misma velocidad máxima (300 u/s), capacidad de combustible (100) y resistencia exacta que el Todoterreno base.',
      en: 'Identical max speed (300 u/s), fuel tank (100), and durability as the earnable base 4x4.',
    },
    pricePremiumFaros: 650,
    priceFreeCredits: null,
  },
  {
    id: 'pack_arma_conmemorativa',
    packType: 'commemorative_weapon',
    name: { es: 'Arma Conmemorativa: "Fusil Cruz del Estrecho"', en: 'Commemorative Weapon: "Cross of the Strait Rifle"' },
    contents: {
      es: [
        'Apariencia grabada en acero pavonado y nogal',
        'Ficha de historia del Regimiento Costero (1992)',
        'Efectos visuales exclusivos de fogonazo dorado y animación de inspección',
      ],
      en: [
        'Engraved blued steel and walnut stock finish',
        'Historical Regiment lore dossier (1992)',
        'Exclusive golden muzzle flare FX and custom weapon inspect animation',
      ],
    },
    earnableInGame: true,
    statParityGuarantee: {
      es: 'Misma potencia (38 daño), cadencia (130 ms) y dispersión (0.04 rad) exactas que el Fusil de Asalto estándar.',
      en: 'Identical damage (38), fire rate (130 ms), and spread (0.04 rad) as the standard Assault Rifle.',
    },
    pricePremiumFaros: 550,
    priceFreeCredits: null,
  },
];

/**
 * Sección 8: Expansiones
 */
export const EXPANSIONS_CATALOG: readonly ExpansionDefinition[] = [
  {
    id: 'exp_gibraltar',
    name: { es: 'Expansión I: Gibraltar', en: 'Expansion I: Gibraltar' },
    releaseWindow: { es: 'Año 1 · Q4', en: 'Year 1 · Q4' },
    regionSummary: {
      es: 'El Peñón fortificado, red subterránea de túneles históricos, teleférico cortado y muelle militar.',
      en: 'The fortified Rock, historical underground tunnel network, severed cable car, and military dockyard.',
    },
    narrativeArc: {
      es: 'Descubrir el origen del protocolo de cuarentena en los búnkeres profundos de la Roca.',
      en: 'Uncover the quarantine protocol origin inside the deep limestone bunkers.',
    },
    keyMechanics: {
      es: ['Exploración vertical en túneles', 'Generadores eléctricos subterráneos', 'Nuevas misiones de facción conjuntas'],
      en: ['Vertical tunnel traversal', 'Underground power generators', 'New joint faction story missions'],
    },
  },
  {
    id: 'exp_aeropuerto',
    name: { es: 'Expansión II: Aeropuerto', en: 'Expansion II: Airport' },
    releaseWindow: { es: 'Año 2 · Q3', en: 'Year 2 · Q3' },
    regionSummary: {
      es: 'Pista internacional inundada de niebla, hangares de carga, torre de control y terminal abandonada.',
      en: 'Fog-swept international runway, cargo hangars, control tower, and abandoned terminal.',
    },
    narrativeArc: {
      es: 'Restablecer el radar aéreo y esclarecer el último vuelo de evacuación desaparecido.',
      en: 'Restore air-traffic radar and uncover the fate of the final evacuation flight.',
    },
    keyMechanics: {
      es: ['Defensa de torre de radar', 'Vehículos de servicio aeroportuario', 'Combate en interiores amplios'],
      en: ['Radar tower defense', 'Airfield utility vehicles', 'Large-interior tactical combat'],
    },
  },
  {
    id: 'exp_islas',
    name: { es: 'Expansión III: Islas del Estrecho', en: 'Expansion III: Strait Islands' },
    releaseWindow: { es: 'Año 3 · Q3', en: 'Year 3 · Q3' },
    regionSummary: {
      es: 'Archipiélago rocoso, faros aislados, plataformas marítimas y cuevas marinas accesibles en barco.',
      en: 'Rocky archipelago, isolated lighthouses, offshore rigs, and sea caves reachable by boat.',
    },
    narrativeArc: {
      es: 'Conectar los archipiélagos y aislar las colonias acuáticas de esporas.',
      en: 'Link the island outposts and contain maritime spore colonies.',
    },
    keyMechanics: {
      es: ['Navegación naval completa con oleaje', 'Refugios flotantes', 'Buceo somero de rescate'],
      en: ['Full wave-physics maritime navigation', 'Floating shelters', 'Shallow salvage diving'],
    },
  },
  {
    id: 'exp_sierra',
    name: { es: 'Expansión IV: La Sierra', en: 'Expansion IV: The Sierra' },
    releaseWindow: { es: 'Año 4 · Q3', en: 'Year 4 · Q3' },
    regionSummary: {
      es: 'Cordillera boscosa al norte, embalses hidroeléctricos, pasos de montaña y clima alpino frío.',
      en: 'Northern forested mountain range, hydroelectric dams, alpine passes, and freezing weather.',
    },
    narrativeArc: {
      es: 'Recuperar la central hidroeléctrica de montaña para abastecer de energía limpia a Nueva Ceuta.',
      en: 'Reclaim the mountain hydroelectric plant to restore clean power across the Strait.',
    },
    keyMechanics: {
      es: ['Supervivencia térmica ante frío', 'Embalses y presas navegables', 'Fauna alpina de manada'],
      en: ['Cold-weather thermal survival', 'Hydroelectric dam control', 'Alpine pack wildlife'],
    },
  },
];

/**
 * Sección 9: Sistema de fidelización
 */
export const LOYALTY_PILLARS: readonly LoyaltyPillarDef[] = [
  {
    id: 'loy_daily',
    pillar: { es: 'Juego Diario y Rachas', en: 'Daily Play & Streaks' },
    triggerCondition: {
      es: 'Iniciar sesión y completar 1 actividad de supervivencia al día (racha flexible de 7 y 30 días).',
      en: 'Log in and complete 1 survival activity per day (flexible 7-day and 30-day streaks).',
    },
    reward: {
      es: 'Créditos CR progresivos, suministros médicos comunes y 25 FL cada séptimo día.',
      en: 'Scaling CR credits, common medical supplies, and 25 FL every 7th day.',
    },
  },
  {
    id: 'loy_events',
    pillar: { es: 'Completar Eventos Mundiales', en: 'World Event Completion' },
    triggerCondition: {
      es: 'Participar en hitos cooperativos durante Temporal de Levante, Operación Gibraltar o festivales.',
      en: 'Participate in co-op milestones during Levante Storms, Operation Gibraltar, or festivals.',
    },
    reward: {
      es: 'Insignias históricas irrepetibles, skins de barco/vehículo y casetes de refugio.',
      en: 'Unique historical badges, boat/vehicle liveries, and refuge cassettes.',
    },
  },
  {
    id: 'loy_help',
    pillar: { es: 'Ayudar a Otros Jugadores', en: 'Helping Other Players' },
    triggerCondition: {
      es: 'Reanimar aliados, compartir víveres en fogatas o escoltar caravanas comerciales sin fuego amigo.',
      en: 'Revive allies, share campfire provisions, or escort trade caravans cleanly.',
    },
    reward: {
      es: 'Puntos de Mentor, gestos cooperativos exclusivos y reputación positiva de facción.',
      en: 'Mentor points, exclusive cooperative emotes, and positive faction standing.',
    },
  },
  {
    id: 'loy_ptr',
    pillar: { es: 'Participar en Pruebas (PTR / Feedback)', en: 'Playtest & PTR Participation' },
    triggerCondition: {
      es: 'Probar parches experimentales en el servidor de pruebas y enviar reportes reproducibles.',
      en: 'Test experimental builds on the Public Test Realm and submit reproducible bug reports.',
    },
    reward: {
      es: 'Título "Cartógrafo de Pruebas", insignia de latón y 100 FL por ciclo de pruebas.',
      en: '"Test Cartographer" title, brass badge, and 100 FL per playtest cycle.',
    },
  },
];

/**
 * Sección 10: Calendario Anual de Operaciones en Vivo (12 Meses)
 */
export const ANNUAL_LIVE_OPS_CALENDAR: readonly AnnualCalendarMonth[] = [
  {
    id: 'cal_01',
    monthIndex: 1,
    monthName: { es: 'Enero', en: 'January' },
    primaryEvent: { es: 'Año Nuevo & Resaca de Invierno', en: 'New Year & Winter Aftermath' },
    secondaryActivity: { es: 'Inicio de Temporada I · Contratos de rescate costero', en: 'Season Launch · Coastal rescue contracts' },
    worldStatus: { es: 'Fuegos iniciales y bonificación de XP en el Pase', en: 'Opening fireworks and Pass XP boost' },
  },
  {
    id: 'cal_02',
    monthIndex: 2,
    monthName: { es: 'Febrero', en: 'February' },
    primaryEvent: { es: 'Carnaval de Nueva Ceuta', en: 'New Ceuta Carnival' },
    secondaryActivity: { es: 'Tregua nocturna portuaria y búsqueda de cofres', en: 'Harbor night truce and chest hunt' },
    worldStatus: { es: 'Plazas decoradas y eventos de comercio abierto', en: 'Decorated plazas and open trade fairs' },
  },
  {
    id: 'cal_03',
    monthIndex: 3,
    monthName: { es: 'Marzo', en: 'March' },
    primaryEvent: { es: 'Primer Temporal de Levante', en: 'Spring Levante Gale' },
    secondaryActivity: { es: 'Limpieza de rutas y recuperación de cargamentos', en: 'Route clearing and washed-ashore cargo recovery' },
    worldStatus: { es: 'Mareas vivas y clima tormentoso dinámico', en: 'Spring tides and dynamic storm weather' },
  },
  {
    id: 'cal_04',
    monthIndex: 4,
    monthName: { es: 'Abril', en: 'April' },
    primaryEvent: { es: 'Semanas de Construcción y Refugio', en: 'Shelter & Engineering Weeks' },
    secondaryActivity: { es: 'Desafíos cooperativos de fortificación de aldeas', en: 'Co-op village fortification challenges' },
    worldStatus: { es: 'Aparición aumentada de madera y chatarra común', en: 'Increased common wood and scrap spawns' },
  },
  {
    id: 'cal_05',
    monthIndex: 5,
    monthName: { es: 'Mayo', en: 'May' },
    primaryEvent: { es: 'Operación Gibraltar', en: 'Operation Gibraltar' },
    secondaryActivity: { es: 'Escolta masiva de convoyes de la Guardia', en: 'Large-scale Guard convoy escorts' },
    worldStatus: { es: 'Movimiento militar y alertas coordinadas en el Puente', en: 'Military patrols and coordinated Bridge alerts' },
  },
  {
    id: 'cal_06',
    monthIndex: 6,
    monthName: { es: 'Junio', en: 'June' },
    primaryEvent: { es: 'Solsticio de Cabo Negro', en: 'Black Cape Solstice' },
    secondaryActivity: { es: 'Días largos y rutas de exploración al amanecer', en: 'Long daylight hours and dawn recon routes' },
    worldStatus: { es: 'Cielos despejados y alta actividad de mercaderes', en: 'Clear skies and heightened merchant traffic' },
  },
  {
    id: 'cal_07',
    monthIndex: 7,
    monthName: { es: 'Julio', en: 'July' },
    primaryEvent: { es: 'Festival del Puerto', en: 'Harbor Festival' },
    secondaryActivity: { es: 'Regatas amistosas y escenarios musicales en muelles', en: 'Friendly boat regattas and dockside music stages' },
    worldStatus: { es: 'Mercados nocturnos y descuentos en víveres', en: 'Night markets and provision discounts' },
  },
  {
    id: 'cal_08',
    monthIndex: 8,
    monthName: { es: 'Agosto', en: 'August' },
    primaryEvent: { es: 'Olas de Calor y Sequía del Estrecho', en: 'Strait Heatwave & Drought' },
    secondaryActivity: { es: 'Protección de pozos y transporte de agua limpia', en: 'Well defense and clean water convoy runs' },
    worldStatus: { es: 'Mayor demanda de agua en la economía dinámica', en: 'Higher clean water demand in dynamic economy' },
  },
  {
    id: 'cal_09',
    monthIndex: 9,
    monthName: { es: 'Septiembre', en: 'September' },
    primaryEvent: { es: 'Aniversario del Juego', en: 'Game Anniversary' },
    secondaryActivity: { es: 'Exposición en el faro y arma conmemorativa gratuita', en: 'Lighthouse retrospective and free commemorative skin' },
    worldStatus: { es: 'Misiones comunitarias globales de aniversario', en: 'Global community anniversary challenges' },
  },
  {
    id: 'cal_10',
    monthIndex: 10,
    monthName: { es: 'Octubre', en: 'October' },
    primaryEvent: { es: 'Halloween — Noche de Esporas', en: 'Halloween — Night of Spores' },
    secondaryActivity: { es: 'Cacerías nocturnas de Colosos en niebla bioluminiscente', en: 'Nocturnal Colossus hunts in glowing fog' },
    worldStatus: { es: 'Niebla densa y ambientación nocturna especial', en: 'Dense fog and special nocturnal atmosphere' },
  },
  {
    id: 'cal_11',
    monthIndex: 11,
    monthName: { es: 'Noviembre', en: 'November' },
    primaryEvent: { es: 'Gran Temporal de Otoño', en: 'Great Autumn Gale' },
    secondaryActivity: { es: 'Pruebas públicas (PTR) para la actualización invernal', en: 'Public Test Realm (PTR) for winter update' },
    worldStatus: { es: 'Lluvias continuas y mantenimiento de balizas', en: 'Continuous rains and beacon maintenance' },
  },
  {
    id: 'cal_12',
    monthIndex: 12,
    monthName: { es: 'Diciembre', en: 'December' },
    primaryEvent: { es: 'Navidad en el Estrecho', en: 'Christmas at the Strait' },
    secondaryActivity: { es: 'Árbol solidario, regalos diarios y fin de año', en: 'Solidarity tree, daily gifts, and year-end gala' },
    worldStatus: { es: 'Bruma fría, faros iluminados y eventos familiares', en: 'Cold mist, lit lighthouses, and community gifts' },
  },
];

/**
 * Sección 11: Roadmap de Cinco Años
 */
export const FIVE_YEAR_ROADMAP: readonly FiveYearRoadmapYear[] = [
  {
    id: 'year_1',
    yearNumber: 1,
    theme: { es: 'Consolidación del Estrecho Norte y Gibraltar', en: 'Northern Strait Consolidation & Gibraltar' },
    seasons: { es: 'Temporadas 1 a 4 (100 niveles cada una)', en: 'Seasons 1 to 4 (100 tiers each)' },
    expansion: { es: 'Expansión I: Gibraltar (Q4)', en: 'Expansion I: Gibraltar (Q4)' },
    events: { es: 'Ciclo completo de los 8 Eventos Mundiales base', en: 'Full inaugural rotation of all 8 core World Events' },
    newMechanics: { es: 'Mercado Global entre jugadores y economía dinámica por sectores', en: 'Player Global Market and sector-driven dynamic economy' },
    technicalUpgrades: { es: 'Estabilización netcode HOST/CLIENT y servidores dedicados cooperativos', en: 'HOST/CLIENT netcode stabilization and dedicated co-op servers' },
  },
  {
    id: 'year_2',
    yearNumber: 2,
    theme: { es: 'Rutas Aéreas y Defensa Cooperativa', en: 'Air Corridors & Co-op Defense' },
    seasons: { es: 'Temporadas 5 a 8', en: 'Seasons 5 to 8' },
    expansion: { es: 'Expansión II: Aeropuerto Internacional', en: 'Expansion II: International Airport' },
    events: { es: 'Operaciones aéreas de suministro y eventos dinámicos de radar', en: 'Airdrop supply ops and dynamic radar events' },
    newMechanics: { es: 'Viviendas personalizables persistentes y convoyes escoltables', en: 'Persistent customizable shelters and escortable convoys' },
    technicalUpgrades: { es: 'Streaming de chunks sin pantallas de carga y audio espacial HRTF avanzado', en: 'Seamless chunk streaming and advanced HRTF spatial audio' },
  },
  {
    id: 'year_3',
    yearNumber: 3,
    theme: { es: 'Frontera Marítima y Archipiélagos', en: 'Maritime Frontier & Archipelagos' },
    seasons: { es: 'Temporadas 9 a 12', en: 'Seasons 9 to 12' },
    expansion: { es: 'Expansión III: Islas del Estrecho', en: 'Expansion III: Strait Islands' },
    events: { es: 'Regatas del Puerto ampliadas y mareas extremas globales', en: 'Expanded Harbor Regattas and extreme global tides' },
    newMechanics: { es: 'Barcos personalizables, pesca de altura y refugios marítimos', en: 'Customizable boats, deep-water fishing, and offshore shelters' },
    technicalUpgrades: { es: 'Física de fluidos costeros y sincronización multi-región', en: 'Coastal wave physics and cross-region server synchronization' },
  },
  {
    id: 'year_4',
    yearNumber: 4,
    theme: { es: 'La Cordillera Norte y Energía Limpia', en: 'Northern Peaks & Clean Energy' },
    seasons: { es: 'Temporadas 13 a 16', en: 'Seasons 13 to 16' },
    expansion: { es: 'Expansión IV: La Sierra', en: 'Expansion IV: The Sierra' },
    events: { es: 'Ventiscas de altura y campañas comunitarias de electrificación', en: 'Alpine blizzards and community electrification drives' },
    newMechanics: { es: 'Supervivencia térmica (frío/hipotermia) y redes eléctricas de base', en: 'Thermal survival (cold/hypothermia) and shelter power grids' },
    technicalUpgrades: { es: 'Director de IA v2 con migración dinámica de manadas e infectados', en: 'AI Director v2 with dynamic herd and infected migration' },
  },
  {
    id: 'year_5',
    yearNumber: 5,
    theme: { es: 'Ecosistema Abierto y Legado Comunitario', en: 'Open Ecosystem & Community Legacy' },
    seasons: { es: 'Temporadas 17 a 20 (Colección Legado)', en: 'Seasons 17 to 20 (Legacy Collection)' },
    expansion: { es: 'Gran Cierre de Arco + Modo Creación de Escenarios', en: 'Arc Finale + Community Scenario Creation' },
    events: { es: 'Eventos votados por la comunidad y rotación perpetua', en: 'Community-voted events and perpetual rotation' },
    newMechanics: { es: 'Herramientas oficiales de modding y servidores comunitarios persistentes', en: 'Official modding tools and persistent community servers' },
    technicalUpgrades: { es: 'Renovación integral de iluminación, soporte multiplataforma y preservación offline', en: 'Full lighting overhaul, cross-play support, and offline preservation' },
  },
];
