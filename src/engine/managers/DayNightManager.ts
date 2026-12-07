import { EventManager } from '../EventBus';
import {
  DayPhase,
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  SystemInitPhase,
  TickContext,
} from '../types';

export interface DayNightSaveState {
  dayCount: number;
  timeOfDayHours: number;
  timeScale: number;
}

export interface DayNightReplicationSnapshot {
  dayCount: number;
  timeOfDayHours: number;
  serverTimestampMs: number;
}

/**
 * DayNightManager (Gestor del Ciclo Día/Noche)
 * -----------------------------------------------------------------------------
 * Deterministic solar clock driving lighting curves, ambient stems, and AI
 * schedule triggers via `time:phase_changed` events.
 *
 * Multiplayer Readiness:
 * - Implements `IReplicable`: in `CLIENT` mode, skips local simulation authority
 *   advancement and interpolates against server epoch snapshots.
 */
export class DayNightManager
  implements ISystem, ISaveable<DayNightSaveState>, IReplicable<DayNightReplicationSnapshot>
{
  public readonly systemId = 'DayNightManager';
  public readonly phase = SystemInitPhase.SIMULATION;
  public readonly version = '0.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];
  public readonly saveKey = 'day_night';
  public readonly schemaVersion = 1;
  public readonly replicationChannel = 'env.solar_clock';

  private dayCount = 1;
  private timeOfDayHours = 6.5; // 06:30 initial dawn
  /** Game minutes elapsed per real second (default: 1 game hour = 120 real seconds -> 0.5 min/sec) */
  private timeScaleHoursPerSecond = 0.00833;
  private currentPhase: DayPhase = 'DAWN';

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    this.currentPhase = this.computePhase(this.timeOfDayHours);
  }

  public shutdown(): void {
    // Clean teardown
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    // In future multiplayer CLIENT mode, authoritative time comes from server snapshots.
    if (context.authority === NetworkAuthorityMode.CLIENT) return;

    this.advanceHours(context.deltaTime * this.timeScaleHoursPerSecond);
  }

  public advanceHours(deltaHours: number): void {
    const previousPhase = this.currentPhase;
    this.timeOfDayHours += deltaHours;
    while (this.timeOfDayHours >= 24) {
      this.timeOfDayHours -= 24;
      this.dayCount += 1;
    }

    const nextPhase = this.computePhase(this.timeOfDayHours);
    if (nextPhase !== previousPhase) {
      this.currentPhase = nextPhase;
      this.eventBus.queue('time:phase_changed', {
        previous: previousPhase,
        current: nextPhase,
        dayCount: this.dayCount,
      });
    }
  }

  public getDayCount(): number {
    return this.dayCount;
  }

  public getTimeOfDayHours(): number {
    return this.timeOfDayHours;
  }

  public getFormattedClock(): string {
    const totalMinutes = Math.floor(this.timeOfDayHours * 60);
    const hours = Math.floor(totalMinutes / 60) % 24;
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  public getCurrentPhase(): DayPhase {
    return this.currentPhase;
  }

  private computePhase(hours: number): DayPhase {
    if (hours >= 5 && hours < 8) return 'DAWN';
    if (hours >= 8 && hours < 18) return 'DAY';
    if (hours >= 18 && hours < 21) return 'DUSK';
    return 'NIGHT';
  }

  public captureSaveState(): DayNightSaveState {
    return {
      dayCount: this.dayCount,
      timeOfDayHours: this.timeOfDayHours,
      timeScale: this.timeScaleHoursPerSecond,
    };
  }

  public restoreSaveState(state: DayNightSaveState): void {
    this.dayCount =
      typeof state?.dayCount === 'number' && Number.isFinite(state.dayCount)
        ? Math.max(1, state.dayCount)
        : 1;
    this.timeOfDayHours =
      typeof state?.timeOfDayHours === 'number' && Number.isFinite(state.timeOfDayHours)
        ? ((state.timeOfDayHours % 24) + 24) % 24
        : 6.5;
    this.timeScaleHoursPerSecond =
      typeof state?.timeScale === 'number' && Number.isFinite(state.timeScale)
        ? state.timeScale
        : 0.00833;
    this.currentPhase = this.computePhase(this.timeOfDayHours);
  }

  public resetToNewSession(): void {
    this.dayCount = 1;
    this.timeOfDayHours = 6.5;
    this.currentPhase = this.computePhase(this.timeOfDayHours);
  }

  public captureReplicationSnapshot(): DayNightReplicationSnapshot {
    return {
      dayCount: this.dayCount,
      timeOfDayHours: this.timeOfDayHours,
      serverTimestampMs: Date.now(),
    };
  }

  public applyReplicationSnapshot(snapshot: DayNightReplicationSnapshot): void {
    this.dayCount = snapshot.dayCount;
    this.timeOfDayHours = snapshot.timeOfDayHours;
    this.currentPhase = this.computePhase(this.timeOfDayHours);
  }
}
