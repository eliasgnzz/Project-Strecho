import { WORLD_POIS, POIDefinition } from '../data/gameCatalogs';
import { EventManager } from '../EventBus';
import {
  FactionId,
  ISaveable,
  ISystem,
  LanguageCode,
  NetworkAuthorityMode,
  SystemInitPhase,
} from '../types';

export interface WorldObstacle {
  id: string;
  kind: 'wall' | 'bunker' | 'house' | 'tree' | 'rock';
  x: number;
  y: number;
  w: number;
  h: number;
  blocksSight: boolean;
}

export interface WorldLootCrate {
  id: string;
  x: number;
  y: number;
  tier: 'civilian' | 'military' | 'medical';
  looted: boolean;
  items: Array<{ itemId: string; quantity: number }>;
}

export interface WorldNpcEntity {
  id: string;
  name: string;
  role: Record<LanguageCode, string>;
  factionId: FactionId;
  x: number;
  y: number;
  canTrade: boolean;
  dialogueId: string;
}

export interface WorldSaveState {
  seed: string;
  authorityMode: NetworkAuthorityMode;
  discoveredPoiIds: string[];
  lootedCrateIds: string[];
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: string): () => number {
  let s = hashString(seed) || 1;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * WorldManager (Gestor del Mundo v1.1)
 * -----------------------------------------------------------------------------
 * Generates and manages the 3200x3200 open-world coastal strait map:
 * - Coastal water shoreline along the western edge
 * - Asphalt roads linking POIs
 * - Concrete bunkers, ruins, pine forests, loot crates, and Outpost NPCs
 * - Fog-of-war POI discovery tracking
 */
export class WorldManager implements ISystem, ISaveable<WorldSaveState> {
  public readonly systemId = 'WorldManager';
  public readonly phase = SystemInitPhase.SIMULATION;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];
  public readonly saveKey = 'world';
  public readonly schemaVersion = 2;

  public readonly worldWidth = 3200;
  public readonly worldHeight = 3200;

  private worldSeed = 'ESTRECHO-ALPHA-01';
  private authorityMode: NetworkAuthorityMode = NetworkAuthorityMode.LOCAL;
  private obstacles: WorldObstacle[] = [];
  private crates: WorldLootCrate[] = [];
  private npcs: WorldNpcEntity[] = [];
  private discoveredPoiIds = new Set<string>(['poi_base_sur']);

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    this.generateWorldLayout(this.worldSeed);
  }

  public shutdown(): void {
    this.obstacles = [];
    this.crates = [];
    this.npcs = [];
  }

  public initializeWorldInstance(seed: string, authority: NetworkAuthorityMode): void {
    this.worldSeed = seed.trim() || 'ESTRECHO-ALPHA-01';
    this.authorityMode = authority;
    this.discoveredPoiIds = new Set(['poi_base_sur']);
    this.generateWorldLayout(this.worldSeed);
    this.eventBus.emit('world:initialized', {
      seed: this.worldSeed,
      authority: this.authorityMode,
    });
  }

  public getCoastlineX(y: number): number {
    return 330 + Math.sin(y * 0.0028) * 95 + Math.cos(y * 0.007) * 32;
  }

  public isWaterAt(x: number, y: number): boolean {
    return x < this.getCoastlineX(y);
  }

  private generateWorldLayout(seed: string): void {
    const rng = createRng(seed);
    this.obstacles = [];
    this.crates = [];
    this.npcs = [];

    // 1. Outpost & POI static architectural structures
    // Base Vigía Sur walls (leaving wide east/north gates)
    this.obstacles.push(
      { id: 'obs_base_n', kind: 'bunker', x: 560, y: 2180, w: 180, h: 28, blocksSight: true },
      { id: 'obs_base_s', kind: 'bunker', x: 560, y: 2560, w: 320, h: 28, blocksSight: true },
      { id: 'obs_base_w', kind: 'bunker', x: 540, y: 2210, w: 28, h: 350, blocksSight: true },
      // Fishing town ruins
      { id: 'obs_town_1', kind: 'house', x: 960, y: 1560, w: 120, h: 26, blocksSight: true },
      { id: 'obs_town_2', kind: 'house', x: 960, y: 1586, w: 26, h: 110, blocksSight: true },
      { id: 'obs_town_3', kind: 'house', x: 1180, y: 1620, w: 130, h: 26, blocksSight: true },
      { id: 'obs_town_4', kind: 'house', x: 1284, y: 1646, w: 26, h: 120, blocksSight: true },
      // Bridge blockade walls
      { id: 'obs_bridge_1', kind: 'wall', x: 1730, y: 1260, w: 110, h: 24, blocksSight: true },
      { id: 'obs_bridge_2', kind: 'wall', x: 1900, y: 1370, w: 110, h: 24, blocksSight: true },
      // North Bunker
      { id: 'obs_bunker_1', kind: 'bunker', x: 2340, y: 660, w: 240, h: 32, blocksSight: true },
      { id: 'obs_bunker_2', kind: 'bunker', x: 2340, y: 692, w: 32, h: 180, blocksSight: true },
      { id: 'obs_bunker_3', kind: 'bunker', x: 2560, y: 740, w: 32, h: 160, blocksSight: true },
      // Lighthouse tower core
      { id: 'obs_faro_core', kind: 'bunker', x: 800, y: 580, w: 72, h: 72, blocksSight: true }
    );

    // 2. Pine trees & coastal boulders scattered organically outside roads/outposts
    for (let i = 0; i < 190; i++) {
      const tx = 480 + rng() * 2580;
      const ty = 160 + rng() * 2880;
      const nearPoi = WORLD_POIS.some(
        (p) => p.kind !== 'forest' && Math.hypot(tx - p.x, ty - p.y) < 190
      );
      if (nearPoi || this.isWaterAt(tx, ty)) continue;

      const isRock = rng() > 0.82;
      const size = isRock ? 26 + rng() * 18 : 22 + rng() * 14;
      this.obstacles.push({
        id: `env_${i}`,
        kind: isRock ? 'rock' : 'tree',
        x: tx,
        y: ty,
        w: size,
        h: size,
        blocksSight: isRock,
      });
    }

    // 3. Loot Crates placed across POIs & wilderness
    const crateConfigs: Array<{ x: number; y: number; tier: WorldLootCrate['tier'] }> = [
      { x: 650, y: 2300, tier: 'civilian' },
      { x: 1020, y: 1630, tier: 'civilian' },
      { x: 1220, y: 1710, tier: 'medical' },
      { x: 1140, y: 1810, tier: 'civilian' },
      { x: 1810, y: 1300, tier: 'military' },
      { x: 1930, y: 1290, tier: 'civilian' },
      { x: 2420, y: 750, tier: 'military' },
      { x: 2510, y: 810, tier: 'military' },
      { x: 2460, y: 880, tier: 'medical' },
      { x: 890, y: 650, tier: 'military' },
      { x: 770, y: 540, tier: 'medical' },
      { x: 2020, y: 2120, tier: 'civilian' },
      { x: 2150, y: 2210, tier: 'civilian' },
    ];

    crateConfigs.forEach((cfg, idx) => {
      this.crates.push({
        id: `crate_${idx}`,
        x: cfg.x,
        y: cfg.y,
        tier: cfg.tier,
        looted: false,
        items: this.rollCrateLoot(cfg.tier, rng),
      });
    });

    // 4. Key Story & Trade NPCs
    this.npcs.push(
      {
        id: 'npc_elena',
        name: 'Dra. Elena Soria',
        role: { es: 'Médica · Hermandad del Faro', en: 'Medic · Beacon Brotherhood' },
        factionId: 'hermandad',
        x: 680,
        y: 2340,
        canTrade: true,
        dialogueId: 'dlg_elena',
      },
      {
        id: 'npc_kael',
        name: 'Mercader Kael',
        role: { es: 'Comerciante de Suministros', en: 'Supply Trader' },
        factionId: 'hermandad',
        x: 785,
        y: 2420,
        canTrade: true,
        dialogueId: 'dlg_kael',
      },
      {
        id: 'npc_varga',
        name: 'Comandante Varga',
        role: { es: 'Oficial · Guardia del Estrecho', en: 'Officer · Strait Guard' },
        factionId: 'guardia',
        x: 2460,
        y: 740,
        canTrade: true,
        dialogueId: 'dlg_varga',
      }
    );
  }

  private rollCrateLoot(
    tier: WorldLootCrate['tier'],
    rng: () => number
  ): Array<{ itemId: string; quantity: number }> {
    if (tier === 'military') {
      const gunPool = ['wpn_shotgun', 'wpn_rifle', 'wpn_sniper'];
      const pickedGun = gunPool[Math.floor(rng() * gunPool.length)];
      return [
        { itemId: pickedGun, quantity: 1 },
        { itemId: 'ammo_556', quantity: 18 },
        { itemId: 'ammo_12ga', quantity: 8 },
        { itemId: 'res_gunpowder', quantity: 3 },
        { itemId: 'res_fuel', quantity: rng() > 0.45 ? 1 : 0 },
      ].filter((i) => i.quantity > 0);
    }
    if (tier === 'medical') {
      return [
        { itemId: 'med_medkit', quantity: 1 },
        { itemId: 'med_bandage', quantity: 2 },
        { itemId: 'food_water', quantity: 2 },
        { itemId: 'res_electronics', quantity: 2 },
      ];
    }
    return [
      { itemId: 'res_scrap', quantity: 3 + Math.floor(rng() * 4) },
      { itemId: 'res_wood', quantity: 3 + Math.floor(rng() * 4) },
      { itemId: 'food_ration', quantity: 1 + Math.floor(rng() * 2) },
      { itemId: 'ammo_9mm', quantity: 10 },
      { itemId: 'res_gunpowder', quantity: rng() > 0.5 ? 2 : 1 },
    ];
  }

  public checkPoiDiscovery(playerX: number, playerY: number, lang: LanguageCode): void {
    for (const poi of WORLD_POIS) {
      if (this.discoveredPoiIds.has(poi.id)) continue;
      if (Math.hypot(playerX - poi.x, playerY - poi.y) <= poi.radius) {
        this.discoveredPoiIds.add(poi.id);
        this.eventBus.emit('world:poi_discovered', {
          poiId: poi.id,
          name: poi.name[lang],
        });
      }
    }
  }

  public lootCrate(crateId: string): Array<{ itemId: string; quantity: number }> | null {
    const crate = this.crates.find((c) => c.id === crateId);
    if (!crate || crate.looted) return null;
    crate.looted = true;
    this.eventBus.emit('world:loot_collected', { crateId, items: crate.items });
    return crate.items;
  }

  public getObstacles(): ReadonlyArray<WorldObstacle> {
    return this.obstacles;
  }

  public getCrates(): ReadonlyArray<WorldLootCrate> {
    return this.crates;
  }

  public getNpcs(): ReadonlyArray<WorldNpcEntity> {
    return this.npcs;
  }

  public getPois(): ReadonlyArray<POIDefinition> {
    return WORLD_POIS;
  }

  public getDiscoveredPoiIds(): ReadonlySet<string> {
    return this.discoveredPoiIds;
  }

  public getWorldSeed(): string {
    return this.worldSeed;
  }

  public getAuthorityMode(): NetworkAuthorityMode {
    return this.authorityMode;
  }

  public captureSaveState(): WorldSaveState {
    return {
      seed: this.worldSeed,
      authorityMode: this.authorityMode,
      discoveredPoiIds: Array.from(this.discoveredPoiIds),
      lootedCrateIds: this.crates.filter((c) => c.looted).map((c) => c.id),
    };
  }

  public restoreSaveState(state: WorldSaveState): void {
    this.worldSeed = state?.seed ?? 'ESTRECHO-ALPHA-01';
    this.authorityMode = state?.authorityMode ?? NetworkAuthorityMode.LOCAL;
    this.generateWorldLayout(this.worldSeed);
    this.discoveredPoiIds = new Set(state?.discoveredPoiIds ?? ['poi_base_sur']);
    const lootedSet = new Set(state?.lootedCrateIds ?? []);
    for (const crate of this.crates) {
      if (lootedSet.has(crate.id)) {
        crate.looted = true;
      }
    }
  }

  public resetToNewSession(seed?: string): void {
    this.initializeWorldInstance(seed ?? 'ESTRECHO-ALPHA-01', this.authorityMode);
  }
}
