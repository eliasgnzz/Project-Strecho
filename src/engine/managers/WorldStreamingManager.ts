import { EventManager } from '../EventBus';
import {
  PlatformBudgetSpec,
  PlatformProfileId,
  detectRuntimePlatformProfile,
  getPlatformBudget,
} from '../kernel/PlatformProfile';
import {
  SECTOR_SIZE_METERS,
  STREAM_HYSTERESIS_METERS,
  WORLD_AXIS_SECTORS,
  computeKernelStreamPlan,
  worldMetersToQuadrant,
} from '../kernel/SceneStreamContract';
import {
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  SectorLifecyclePhase,
  SystemInitPhase,
  TickContext,
} from '../types';
import { PlayerManager } from './PlayerManager';
import { WorldManager } from './WorldManager';

export type WorldRegionId =
  | 'sierra_alcornocales'
  | 'puerto_bahia'
  | 'gibraltar'
  | 'campo_gibraltar'
  | 'estrecho'
  | 'nueva_ceuta'
  | 'monte_hacho'
  | 'frontera_sur';

export interface RegionAtmosphereSpec {
  readonly regionId: WorldRegionId;
  readonly regionName: string;
  readonly tintColorRgba: string;
  readonly fogBias: number;
  readonly acousticReverb: 'coastal_wind' | 'urban_canyon' | 'open_sea' | 'fortress_stone' | 'forest_canopy';
}

export interface WorldQuadrantState {
  readonly sectorKey: string;
  readonly gridX: number;
  readonly gridZ: number;
  readonly minX: number;
  readonly minY: number;
  readonly maxX: number;
  readonly maxY: number;
  readonly regionId: WorldRegionId;
  readonly regionName: string;
  phase: SectorLifecyclePhase;
  priorityScore: number;
  loadProgress: number;
  lastLoadDurationMs: number;
  cooldownSeconds: number;
  staticObstaclesCount: number;
  cratesCount: number;
  npcsCount: number;
  dynamicEntitiesCount: number;
  estimatedRamMb: number;
  estimatedVramMb: number;
  visitedCount: number;
  pinnedManual: boolean;
}

export interface StreamingBudgetUsage {
  readonly profileId: PlatformProfileId;
  readonly budgetSpec: PlatformBudgetSpec;
  readonly loadedSectorsCount: number;
  readonly queuedOrLoadingCount: number;
  readonly estimatedRamMb: number;
  readonly estimatedVramMb: number;
  readonly ramLimitMb: number;
  readonly vramLimitMb: number;
  readonly maxConcurrentLoads: number;
  readonly activePooledEntities: number;
  readonly culledStaticObstacles: number;
  readonly avgLoadTimeMs: number;
  readonly cacheHitRatioPercent: number;
}

export interface WorldStreamingSaveState {
  readonly visitedSectorKeys: string[];
  readonly pinnedSectorKeys: string[];
  readonly totalTransitions: number;
  readonly lastActiveSectorKey: string;
}

export interface WorldStreamingReplicationSnapshot {
  readonly authoritySectorKey: string;
  readonly activeRingKeys: readonly string[];
  readonly predictiveKeys: readonly string[];
  readonly activeRegionId: WorldRegionId;
  readonly velocityX: number;
  readonly velocityY: number;
}

const REGION_ATMOSPHERES: Record<WorldRegionId, RegionAtmosphereSpec> = {
  sierra_alcornocales: {
    regionId: 'sierra_alcornocales',
    regionName: 'Sierra de los Alcornocales',
    tintColorRgba: 'rgba(16, 40, 26, 0.08)',
    fogBias: 0.14,
    acousticReverb: 'forest_canopy',
  },
  puerto_bahia: {
    regionId: 'puerto_bahia',
    regionName: 'Puerto Bahía / Algeciras',
    tintColorRgba: 'rgba(30, 41, 59, 0.09)',
    fogBias: 0.1,
    acousticReverb: 'urban_canyon',
  },
  gibraltar: {
    regionId: 'gibraltar',
    regionName: 'Gibraltar · Zona Especial',
    tintColorRgba: 'rgba(69, 26, 26, 0.09)',
    fogBias: 0.18,
    acousticReverb: 'fortress_stone',
  },
  campo_gibraltar: {
    regionId: 'campo_gibraltar',
    regionName: 'Campo de Gibraltar',
    tintColorRgba: 'rgba(56, 45, 22, 0.06)',
    fogBias: 0.08,
    acousticReverb: 'coastal_wind',
  },
  estrecho: {
    regionId: 'estrecho',
    regionName: 'El Estrecho / Aguas Abiertas',
    tintColorRgba: 'rgba(12, 36, 56, 0.12)',
    fogBias: 0.22,
    acousticReverb: 'open_sea',
  },
  nueva_ceuta: {
    regionId: 'nueva_ceuta',
    regionName: 'Nueva Ceuta',
    tintColorRgba: 'rgba(46, 36, 24, 0.07)',
    fogBias: 0.08,
    acousticReverb: 'urban_canyon',
  },
  monte_hacho: {
    regionId: 'monte_hacho',
    regionName: 'Monte Hacho / Fortalezas',
    tintColorRgba: 'rgba(41, 37, 36, 0.09)',
    fogBias: 0.15,
    acousticReverb: 'fortress_stone',
  },
  frontera_sur: {
    regionId: 'frontera_sur',
    regionName: 'Frontera Sur / Levante',
    tintColorRgba: 'rgba(62, 32, 18, 0.08)',
    fogBias: 0.12,
    acousticReverb: 'coastal_wind',
  },
};

/**
 * Resolves the canonical WMP 1.0 region for any 400x400m quadrant (gridX: 0..7, gridZ: 0..7).
 * Strictly preserves World Master Plan 1.0 macro-geography without altering coordinates.
 */
export function resolveQuadrantRegion(gridX: number, gridZ: number): WorldRegionId {
  if (gridZ <= 1 && gridX >= 1 && gridX <= 4) return 'sierra_alcornocales';
  if (gridZ <= 2 && gridX >= 5) return 'gibraltar';
  if (gridZ >= 2 && gridZ <= 3 && gridX >= 2 && gridX <= 4) return 'puerto_bahia';
  if (gridX <= 2 && gridZ >= 3 && gridZ <= 5) return 'campo_gibraltar';
  if (gridX >= 3 && gridX <= 4 && gridZ >= 4 && gridZ <= 5) return 'estrecho';
  if (gridX >= 5 && gridZ >= 4 && gridZ <= 5) return 'nueva_ceuta';
  if (gridX >= 6 && gridZ >= 6) return 'monte_hacho';
  if (gridZ >= 6 && gridX >= 3 && gridX <= 5) return 'frontera_sur';
  if (gridX <= 1) return 'estrecho';
  return 'campo_gibraltar';
}

/**
 * WorldStreamingManager (Sprint 2 — World Streaming Foundation PE-S2-1.0)
 * -----------------------------------------------------------------------------
 * Deterministic open-world streaming engine over the official 8x8 grid (400x400m
 * quadrants, scalable seamlessly past 100 km2). Implements:
 * - 3x3 active streaming ring + velocity-vector predictive lookahead
 * - 40m anti-thrashing border hysteresis
 * - Bounded async load/unload scheduler respecting PC / Tablet / Mobile budgets
 * - Quadrant spatial partitioning, frustum culling telemetry & memory tracking
 * - Quadrant persistence (ISaveable) and network snapshots (IReplicable)
 */
export class WorldStreamingManager
  implements
    ISystem,
    ISaveable<WorldStreamingSaveState>,
    IReplicable<WorldStreamingReplicationSnapshot>
{
  public readonly systemId = 'WorldStreamingManager';
  public readonly phase = SystemInitPhase.SIMULATION;
  public readonly version = '2.0.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'WorldManager',
    'PlayerManager',
  ];
  public readonly saveKey = 'world_streaming';
  public readonly schemaVersion = 1;
  public readonly replicationChannel = 'world.streaming_state';

  private profileId: PlatformProfileId =
    typeof window !== 'undefined'
      ? detectRuntimePlatformProfile(
          window.innerWidth,
          'ontouchstart' in window || navigator.maxTouchPoints > 0
        )
      : 'PC_DESKTOP';
  private quadrants = new Map<string, WorldQuadrantState>();
  private visitedKeys = new Set<string>();
  private predictiveKeys: string[] = [];
  private activeRegionId: WorldRegionId = 'campo_gibraltar';
  private lastPlayerX = 760;
  private lastPlayerY = 2380;
  private velocityX = 0;
  private velocityY = 0;
  private totalTransitions = 0;
  private cacheHits = 0;
  private cacheMisses = 0;
  private debugOverlayEnabled = false;
  private cullCountLastFrame = 0;
  private pooledEntityCount = 0;
  private loadLatencySamplesMs: number[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly worldManager: WorldManager,
    private readonly playerManager: PlayerManager
  ) {}

  public initialize(): void {
    this.buildQuadrantRegistry();
    const player = this.playerManager.getState();
    this.lastPlayerX = player.x;
    this.lastPlayerY = player.y;
    this.recomputeStreamingImmediate(player.x, player.y, 'ring');
  }

  public shutdown(): void {
    this.quadrants.clear();
    this.predictiveKeys = [];
    this.loadLatencySamplesMs = [];
  }

  public buildQuadrantRegistry(): void {
    const previousPinned = new Set(
      Array.from(this.quadrants.values())
        .filter((q) => q.pinnedManual)
        .map((q) => q.sectorKey)
    );
    const previousVisited = new Set(this.visitedKeys);
    this.quadrants.clear();

    const obstacles = this.worldManager.getObstacles();
    const crates = this.worldManager.getCrates();
    const npcs = this.worldManager.getNpcs();

    for (let gz = 0; gz < WORLD_AXIS_SECTORS; gz++) {
      for (let gx = 0; gx < WORLD_AXIS_SECTORS; gx++) {
        const sectorKey = `S_${gx}_${gz}`;
        const minX = gx * SECTOR_SIZE_METERS;
        const minY = gz * SECTOR_SIZE_METERS;
        const maxX = minX + SECTOR_SIZE_METERS;
        const maxY = minY + SECTOR_SIZE_METERS;

        const regionId = resolveQuadrantRegion(gx, gz);
        const regionSpec = REGION_ATMOSPHERES[regionId];

        let staticObs = 0;
        for (const obs of obstacles) {
          const cx = obs.x + obs.w * 0.5;
          const cy = obs.y + obs.h * 0.5;
          if (cx >= minX && cx < maxX && cy >= minY && cy < maxY) staticObs++;
        }

        let sectorCrates = 0;
        for (const crate of crates) {
          if (crate.x >= minX && crate.x < maxX && crate.y >= minY && crate.y < maxY) {
            sectorCrates++;
          }
        }

        let sectorNpcs = 0;
        for (const npc of npcs) {
          if (npc.x >= minX && npc.x < maxX && npc.y >= minY && npc.y < maxY) {
            sectorNpcs++;
          }
        }

        const estRamMb = Number(
          (18 + staticObs * 0.45 + sectorCrates * 0.35 + sectorNpcs * 1.4).toFixed(1)
        );
        const estVramMb = Number(
          (14 + staticObs * 0.65 + sectorCrates * 0.25 + sectorNpcs * 1.8).toFixed(1)
        );

        this.quadrants.set(sectorKey, {
          sectorKey,
          gridX: gx,
          gridZ: gz,
          minX,
          minY,
          maxX,
          maxY,
          regionId,
          regionName: regionSpec.regionName,
          phase: 'UNLOADED',
          priorityScore: 0,
          loadProgress: 0,
          lastLoadDurationMs: 0,
          cooldownSeconds: 0,
          staticObstaclesCount: staticObs,
          cratesCount: sectorCrates,
          npcsCount: sectorNpcs,
          dynamicEntitiesCount: 0,
          estimatedRamMb: estRamMb,
          estimatedVramMb: estVramMb,
          visitedCount: previousVisited.has(sectorKey) ? 1 : 0,
          pinnedManual: previousPinned.has(sectorKey),
        });
      }
    }
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    const dt = Math.max(0.001, context.deltaTime);
    const player = this.playerManager.getState();

    // Exponentially smoothed velocity vector (m/s)
    const instVx = (player.x - this.lastPlayerX) / dt;
    const instVy = (player.y - this.lastPlayerY) / dt;
    this.velocityX = this.velocityX * 0.72 + instVx * 0.28;
    this.velocityY = this.velocityY * 0.72 + instVy * 0.28;
    this.lastPlayerX = player.x;
    this.lastPlayerY = player.y;

    this.stepStreamingScheduler(player.x, player.y, dt, context.authority);
  }

  public recomputeStreamingImmediate(
    worldX: number,
    worldY: number,
    reason: 'ring' | 'predictive' | 'manual_debug' = 'ring'
  ): void {
    const plan = computeKernelStreamPlan(worldX, worldY, this.profileId);
    const targetSet = new Set(plan.activeRingKeys);

    for (const key of targetSet) {
      const q = this.quadrants.get(key);
      if (q && q.phase !== 'READY') {
        const prev = q.phase;
        q.phase = 'READY';
        q.loadProgress = 1;
        q.lastLoadDurationMs = this.computeSimulatedLoadTimeMs(q);
        q.visitedCount += 1;
        this.visitedKeys.add(key);
        this.totalTransitions += 1;
        this.cacheMisses += 1;
        this.recordLoadLatency(q.lastLoadDurationMs);
        this.eventBus.queue('streaming:quadrant_state_changed', {
          sectorKey: key,
          previous: prev,
          current: 'READY',
          reason,
        });
      }
    }

    const centerQuad = this.quadrants.get(plan.center.sectorKey);
    if (centerQuad && centerQuad.regionId !== this.activeRegionId) {
      this.activeRegionId = centerQuad.regionId;
      this.eventBus.queue('streaming:region_changed', {
        sectorKey: centerQuad.sectorKey,
        regionId: centerQuad.regionId,
        regionName: centerQuad.regionName,
      });
    }
  }

  private stepStreamingScheduler(
    worldX: number,
    worldY: number,
    dt: number,
    _authority: NetworkAuthorityMode
  ): void {
    const plan = computeKernelStreamPlan(worldX, worldY, this.profileId);
    const center = plan.center;

    // 1. Velocity-vector predictive lookahead (2.4s lookahead when moving > 45 m/s or equivalent px/s)
    const speed = Math.hypot(this.velocityX, this.velocityY);
    const predSet = new Set<string>();
    if (speed > 40) {
      const lookaheadSec = this.profileId === 'MOBILE_6GB' ? 1.2 : 2.1;
      const predX = worldX + this.velocityX * lookaheadSec;
      const predY = worldY + this.velocityY * lookaheadSec;
      const predCoord = worldMetersToQuadrant(predX, predY);
      if (!plan.activeRingKeys.includes(predCoord.sectorKey)) {
        predSet.add(predCoord.sectorKey);
      }
      // Also inspect half-lookahead corner for diagonal travel
      const midCoord = worldMetersToQuadrant(
        worldX + this.velocityX * (lookaheadSec * 0.55),
        worldY + this.velocityY * (lookaheadSec * 0.55)
      );
      if (!plan.activeRingKeys.includes(midCoord.sectorKey)) {
        predSet.add(midCoord.sectorKey);
      }
    }
    this.predictiveKeys = Array.from(predSet);

    const desiredKeys = new Set<string>([...plan.activeRingKeys, ...this.predictiveKeys]);
    for (const q of this.quadrants.values()) {
      if (q.pinnedManual) desiredKeys.add(q.sectorKey);

      const centerDist = Math.hypot(
        q.minX + SECTOR_SIZE_METERS * 0.5 - worldX,
        q.minY + SECTOR_SIZE_METERS * 0.5 - worldY
      );
      q.priorityScore = Math.max(0, Math.round(2400 - centerDist));
      if (this.predictiveKeys.includes(q.sectorKey)) {
        q.priorityScore += 650;
      }

      if (q.cooldownSeconds > 0) {
        q.cooldownSeconds = Math.max(0, q.cooldownSeconds - dt);
      }
    }

    // 2. Hysteresis-guarded Unload for sectors outside active ring + 40m buffer
    const maxRingDistPx = SECTOR_SIZE_METERS * 1.45 + STREAM_HYSTERESIS_METERS;
    for (const q of this.quadrants.values()) {
      if (desiredKeys.has(q.sectorKey)) continue;
      if (q.phase === 'READY' || q.phase === 'QUEUED') {
        const dx = Math.max(q.minX - worldX, 0, worldX - q.maxX);
        const dy = Math.max(q.minY - worldY, 0, worldY - q.maxY);
        const edgeDist = Math.hypot(dx, dy);

        if (edgeDist > maxRingDistPx * 0.6 && q.cooldownSeconds <= 0) {
          this.transitionQuadrant(q, 'UNLOADING', 'hysteresis_unload');
        }
      }
    }

    // 3. Queue desired unloaded sectors
    for (const key of desiredKeys) {
      const q = this.quadrants.get(key);
      if (!q) continue;
      if (q.phase === 'UNLOADED') {
        this.transitionQuadrant(
          q,
          'QUEUED',
          this.predictiveKeys.includes(key) ? 'predictive' : 'ring'
        );
      } else if (q.phase === 'READY') {
        this.cacheHits += 1;
      }
    }

    // 4. Respect concurrent load cap per PlatformProfile
    const loadingList = Array.from(this.quadrants.values()).filter((q) => q.phase === 'LOADING');
    let availableSlots = Math.max(0, plan.maxConcurrentLoads - loadingList.length);

    if (availableSlots > 0) {
      const candidates = Array.from(this.quadrants.values())
        .filter((q) => q.phase === 'QUEUED')
        .sort((a, b) => b.priorityScore - a.priorityScore);

      for (const candidate of candidates) {
        if (availableSlots <= 0) break;
        candidate.loadProgress = 0;
        this.transitionQuadrant(
          candidate,
          'LOADING',
          this.predictiveKeys.includes(candidate.sectorKey) ? 'predictive' : 'ring'
        );
        availableSlots--;
      }
    }

    // 5. Progress active LOADING / UNLOADING tasks
    const loadRatePerSec =
      this.profileId === 'PC_DESKTOP' ? 4.8 : this.profileId === 'TABLET_HIGH' ? 3.2 : 2.1;

    for (const q of this.quadrants.values()) {
      if (q.phase === 'LOADING') {
        q.loadProgress = Math.min(1, q.loadProgress + dt * loadRatePerSec);
        if (q.loadProgress >= 1) {
          q.lastLoadDurationMs = this.computeSimulatedLoadTimeMs(q);
          q.visitedCount += 1;
          q.cooldownSeconds = 2.0; // anti-thrashing dwell cooldown
          this.visitedKeys.add(q.sectorKey);
          this.recordLoadLatency(q.lastLoadDurationMs);
          this.transitionQuadrant(
            q,
            'READY',
            this.predictiveKeys.includes(q.sectorKey) ? 'predictive' : 'ring'
          );
        }
      } else if (q.phase === 'UNLOADING') {
        q.loadProgress = Math.max(0, q.loadProgress - dt * 5.0);
        if (q.loadProgress <= 0) {
          this.transitionQuadrant(q, 'UNLOADED', 'hysteresis_unload');
        }
      }
    }

    // 6. Track regional transitions
    const centerQuad = this.quadrants.get(center.sectorKey);
    if (centerQuad && centerQuad.regionId !== this.activeRegionId) {
      this.activeRegionId = centerQuad.regionId;
      this.eventBus.queue('streaming:region_changed', {
        sectorKey: centerQuad.sectorKey,
        regionId: centerQuad.regionId,
        regionName: centerQuad.regionName,
      });
    }
  }

  private transitionQuadrant(
    q: WorldQuadrantState,
    next: SectorLifecyclePhase,
    reason: 'ring' | 'predictive' | 'hysteresis_unload' | 'manual_debug'
  ): void {
    const previous = q.phase;
    if (previous === next) return;
    q.phase = next;
    this.totalTransitions += 1;
    this.eventBus.queue('streaming:quadrant_state_changed', {
      sectorKey: q.sectorKey,
      previous,
      current: next,
      reason,
    });
  }

  private computeSimulatedLoadTimeMs(q: WorldQuadrantState): number {
    const baseMs =
      this.profileId === 'PC_DESKTOP' ? 14 : this.profileId === 'TABLET_HIGH' ? 28 : 44;
    const assetWeight = q.staticObstaclesCount * 1.4 + q.npcsCount * 4.5 + q.cratesCount * 1.2;
    return Number((baseMs + assetWeight).toFixed(1));
  }

  private recordLoadLatency(ms: number): void {
    this.loadLatencySamplesMs.push(ms);
    if (this.loadLatencySamplesMs.length > 32) {
      this.loadLatencySamplesMs.shift();
    }
  }

  public isPointInActiveStreamingRing(x: number, y: number): boolean {
    const coord = worldMetersToQuadrant(x, y);
    const q = this.quadrants.get(coord.sectorKey);
    if (!q) return true;
    return q.phase === 'READY' || q.phase === 'LOADING' || q.phase === 'UNLOADING';
  }

  public reportRenderFrameStats(culledCount: number, drawnEntitiesCount: number): void {
    this.cullCountLastFrame = culledCount;
    this.pooledEntityCount = drawnEntitiesCount;
  }

  public setPlatformProfile(profileId: PlatformProfileId): void {
    if (this.profileId === profileId) return;
    this.profileId = profileId;
    const player = this.playerManager.getState();
    this.recomputeStreamingImmediate(player.x, player.y, 'manual_debug');
  }

  public getPlatformProfile(): PlatformProfileId {
    return this.profileId;
  }

  public toggleDebugOverlay(): boolean {
    this.debugOverlayEnabled = !this.debugOverlayEnabled;
    this.eventBus.emit('streaming:debug_toggled', { enabled: this.debugOverlayEnabled });
    return this.debugOverlayEnabled;
  }

  public isDebugOverlayEnabled(): boolean {
    return this.debugOverlayEnabled;
  }

  public togglePinQuadrant(sectorKey: string): void {
    const q = this.quadrants.get(sectorKey);
    if (!q) return;
    q.pinnedManual = !q.pinnedManual;
    if (q.pinnedManual && q.phase !== 'READY') {
      q.loadProgress = 1;
      q.lastLoadDurationMs = this.computeSimulatedLoadTimeMs(q);
      this.visitedKeys.add(q.sectorKey);
      this.transitionQuadrant(q, 'READY', 'manual_debug');
    } else if (!q.pinnedManual && q.phase === 'READY') {
      const player = this.playerManager.getState();
      const plan = computeKernelStreamPlan(player.x, player.y, this.profileId);
      if (!plan.activeRingKeys.includes(q.sectorKey)) {
        this.transitionQuadrant(q, 'UNLOADING', 'manual_debug');
      }
    }
  }

  public simulateBurstTravel(dxMeters: number, dyMeters: number): void {
    this.velocityX = dxMeters;
    this.velocityY = dyMeters;
    const player = this.playerManager.getState();
    this.stepStreamingScheduler(player.x, player.y, 0.25, NetworkAuthorityMode.LOCAL);
  }

  public getActiveRegionAtmosphere(): RegionAtmosphereSpec {
    return REGION_ATMOSPHERES[this.activeRegionId];
  }

  public getAllQuadrants(): ReadonlyArray<WorldQuadrantState> {
    return Array.from(this.quadrants.values());
  }

  public getQuadrant(sectorKey: string): WorldQuadrantState | undefined {
    return this.quadrants.get(sectorKey);
  }

  public getPredictiveKeys(): readonly string[] {
    return this.predictiveKeys;
  }

  public getVelocityVector(): { vx: number; vy: number; speed: number } {
    return {
      vx: Number(this.velocityX.toFixed(1)),
      vy: Number(this.velocityY.toFixed(1)),
      speed: Number(Math.hypot(this.velocityX, this.velocityY).toFixed(1)),
    };
  }

  public getBudgetUsage(): StreamingBudgetUsage {
    const budgetSpec = getPlatformBudget(this.profileId);
    const all = Array.from(this.quadrants.values());
    const readyOrActive = all.filter((q) => q.phase === 'READY' || q.phase === 'UNLOADING');
    const pending = all.filter((q) => q.phase === 'QUEUED' || q.phase === 'LOADING');

    // Kernel + Core Gameplay base footprint + active streaming quadrants
    const baseKernelRamMb =
      this.profileId === 'PC_DESKTOP' ? 780 : this.profileId === 'TABLET_HIGH' ? 540 : 410;
    const baseKernelVramMb =
      this.profileId === 'PC_DESKTOP' ? 420 : this.profileId === 'TABLET_HIGH' ? 280 : 190;

    const sectorRam = readyOrActive.reduce((sum, q) => sum + q.estimatedRamMb, 0);
    const sectorVram = readyOrActive.reduce((sum, q) => sum + q.estimatedVramMb, 0);

    const avgLoadMs =
      this.loadLatencySamplesMs.length > 0
        ? this.loadLatencySamplesMs.reduce((a, b) => a + b, 0) / this.loadLatencySamplesMs.length
        : 18;

    const totalLookups = Math.max(1, this.cacheHits + this.cacheMisses);

    return {
      profileId: this.profileId,
      budgetSpec,
      loadedSectorsCount: readyOrActive.length,
      queuedOrLoadingCount: pending.length,
      estimatedRamMb: Math.round(baseKernelRamMb + sectorRam),
      estimatedVramMb: Math.round(baseKernelVramMb + sectorVram),
      ramLimitMb:
        this.profileId === 'PC_DESKTOP' ? 6144 : this.profileId === 'TABLET_HIGH' ? 3200 : 2200,
      vramLimitMb:
        this.profileId === 'PC_DESKTOP' ? 4096 : this.profileId === 'TABLET_HIGH' ? 1800 : 1100,
      maxConcurrentLoads:
        this.profileId === 'PC_DESKTOP' ? 4 : this.profileId === 'TABLET_HIGH' ? 2 : 1,
      activePooledEntities: this.pooledEntityCount,
      culledStaticObstacles: this.cullCountLastFrame,
      avgLoadTimeMs: Number(avgLoadMs.toFixed(1)),
      cacheHitRatioPercent: Number(((this.cacheHits / totalLookups) * 100).toFixed(1)),
    };
  }

  public captureSaveState(): WorldStreamingSaveState {
    return {
      visitedSectorKeys: Array.from(this.visitedKeys),
      pinnedSectorKeys: Array.from(this.quadrants.values())
        .filter((q) => q.pinnedManual)
        .map((q) => q.sectorKey),
      totalTransitions: this.totalTransitions,
      lastActiveSectorKey: this.playerManager.getState().currentSectorKey,
    };
  }

  public restoreSaveState(state: WorldStreamingSaveState): void {
    this.visitedKeys = new Set(state?.visitedSectorKeys ?? []);
    this.totalTransitions = state?.totalTransitions ?? 0;
    const pinnedSet = new Set(state?.pinnedSectorKeys ?? []);
    this.buildQuadrantRegistry();
    for (const q of this.quadrants.values()) {
      q.pinnedManual = pinnedSet.has(q.sectorKey);
      if (this.visitedKeys.has(q.sectorKey)) {
        q.visitedCount = Math.max(1, q.visitedCount);
      }
    }
    const p = this.playerManager.getState();
    this.recomputeStreamingImmediate(p.x, p.y, 'ring');
  }

  public resetToNewSession(): void {
    this.visitedKeys.clear();
    this.predictiveKeys = [];
    this.totalTransitions = 0;
    this.cacheHits = 0;
    this.cacheMisses = 0;
    this.loadLatencySamplesMs = [];
    this.buildQuadrantRegistry();
    const p = this.playerManager.getState();
    this.recomputeStreamingImmediate(p.x, p.y, 'ring');
  }

  public captureReplicationSnapshot(): WorldStreamingReplicationSnapshot {
    const player = this.playerManager.getState();
    const plan = computeKernelStreamPlan(player.x, player.y, this.profileId);
    return {
      authoritySectorKey: plan.center.sectorKey,
      activeRingKeys: plan.activeRingKeys,
      predictiveKeys: this.predictiveKeys,
      activeRegionId: this.activeRegionId,
      velocityX: Number(this.velocityX.toFixed(1)),
      velocityY: Number(this.velocityY.toFixed(1)),
    };
  }

  public applyReplicationSnapshot(snapshot: WorldStreamingReplicationSnapshot): void {
    this.activeRegionId = snapshot.activeRegionId;
    this.predictiveKeys = [...snapshot.predictiveKeys];
    const desired = new Set([...snapshot.activeRingKeys, ...snapshot.predictiveKeys]);
    for (const q of this.quadrants.values()) {
      q.phase = desired.has(q.sectorKey) ? 'READY' : 'UNLOADED';
      q.loadProgress = q.phase === 'READY' ? 1 : 0;
    }
  }
}
