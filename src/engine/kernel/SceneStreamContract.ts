import { PlatformProfileId } from './PlatformProfile';

export type KernelSceneId = '00_Boot' | '01_MainMenu' | '02_WorldPersistent';

export type SceneLoadPhase = 'UNLOADED' | 'LOADING' | 'READY' | 'UNLOADING';

export interface StreamQuadrantCoord {
  readonly gridX: number;
  readonly gridZ: number;
  readonly sectorKey: string;
}

export interface StreamPlanSnapshot {
  readonly center: StreamQuadrantCoord;
  readonly activeRingKeys: readonly string[];
  readonly maxConcurrentLoads: number;
  readonly hysteresisMeters: number;
}

export const SECTOR_SIZE_METERS = 400;
export const WORLD_AXIS_SECTORS = 8; // 8 x 400m = 3200m
export const STREAM_HYSTERESIS_METERS = 40;

export function worldMetersToQuadrant(worldX: number, worldZ: number): StreamQuadrantCoord {
  const clamp = (n: number) => Math.max(0, Math.min(WORLD_AXIS_SECTORS - 1, n));
  const gridX = clamp(Math.floor(worldX / SECTOR_SIZE_METERS));
  const gridZ = clamp(Math.floor(worldZ / SECTOR_SIZE_METERS));
  return {
    gridX,
    gridZ,
    sectorKey: `S_${gridX}_${gridZ}`,
  };
}

export function computeKernelStreamPlan(
  worldX: number,
  worldZ: number,
  profileId: PlatformProfileId
): StreamPlanSnapshot {
  const center = worldMetersToQuadrant(worldX, worldZ);
  const keys: string[] = [];

  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const nx = center.gridX + dx;
      const nz = center.gridZ + dz;
      if (nx >= 0 && nx < WORLD_AXIS_SECTORS && nz >= 0 && nz < WORLD_AXIS_SECTORS) {
        keys.push(`S_${nx}_${nz}`);
      }
    }
  }

  const maxConcurrentLoads =
    profileId === 'PC_DESKTOP' ? 4 : profileId === 'TABLET_HIGH' ? 2 : 1;

  return {
    center,
    activeRingKeys: keys,
    maxConcurrentLoads,
    hysteresisMeters: STREAM_HYSTERESIS_METERS,
  };
}
