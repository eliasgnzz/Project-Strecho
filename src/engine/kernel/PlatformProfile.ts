import { S0_PLATFORM_PROFILES, SprintZeroPlatformBudget } from '../../docs/sprintZero';

export type PlatformProfileId = SprintZeroPlatformBudget['profileId'];
export type PlatformBudgetSpec = SprintZeroPlatformBudget;

export interface RemoteConfigFlags {
  readonly telemetrySampleRate: number;
  readonly streamingPreloadEnabled: boolean;
  readonly maintenanceBannerMode: 'NONE' | 'SCHEDULED' | 'EMERGENCY';
  readonly antiP2WStrictLock: true;
}

export const DEFAULT_REMOTE_CONFIG_FLAGS: Readonly<RemoteConfigFlags> = Object.freeze({
  telemetrySampleRate: 0.25,
  streamingPreloadEnabled: true,
  maintenanceBannerMode: 'NONE',
  antiP2WStrictLock: true,
});

export function getPlatformBudget(profileId: PlatformProfileId): SprintZeroPlatformBudget {
  return (
    S0_PLATFORM_PROFILES.find((p) => p.profileId === profileId) ?? S0_PLATFORM_PROFILES[0]
  );
}

export function detectRuntimePlatformProfile(viewportWidth: number, hasTouch: boolean): PlatformProfileId {
  if (!hasTouch && viewportWidth >= 1024) {
    return 'PC_DESKTOP';
  }
  if (viewportWidth >= 768) {
    return 'TABLET_HIGH';
  }
  return 'MOBILE_6GB';
}
