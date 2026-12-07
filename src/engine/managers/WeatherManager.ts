import { EventManager } from '../EventBus';
import {
  IReplicable,
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  SystemInitPhase,
  TickContext,
  WeatherCondition,
} from '../types';

export interface WeatherSaveState {
  current: WeatherCondition;
  target: WeatherCondition;
  intensity: number;
  transitionProgress: number;
}

export interface WeatherReplicationSnapshot {
  current: WeatherCondition;
  target: WeatherCondition;
  intensity: number;
}

const WEATHER_ORDER: WeatherCondition[] = ['FOG', 'OVERCAST', 'CLEAR', 'RAIN', 'STORM'];

/**
 * WeatherManager (Gestor del Clima)
 * -----------------------------------------------------------------------------
 * Manages atmospheric state transitions (`CLEAR`, `OVERCAST`, `FOG`, `RAIN`,
 * `STORM`) with smooth scalar interpolation ready to drive future shaders,
 * particle systems, acoustic occlusion, and survival body-temperature modifiers.
 */
export class WeatherManager
  implements ISystem, ISaveable<WeatherSaveState>, IReplicable<WeatherReplicationSnapshot>
{
  public readonly systemId = 'WeatherManager';
  public readonly phase = SystemInitPhase.SIMULATION;
  public readonly version = '0.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];
  public readonly saveKey = 'weather';
  public readonly schemaVersion = 1;
  public readonly replicationChannel = 'env.weather';

  private currentCondition: WeatherCondition = 'FOG';
  private targetCondition: WeatherCondition = 'FOG';
  private intensity = 0.65;
  private transitionProgress = 1.0;

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    // Structural initialization only
  }

  public shutdown(): void {
    // Clean teardown
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    if (context.authority === NetworkAuthorityMode.CLIENT) return;

    if (this.transitionProgress < 1.0) {
      this.transitionProgress = Math.min(1.0, this.transitionProgress + context.deltaTime * 0.25);
      if (this.transitionProgress >= 1.0) {
        this.currentCondition = this.targetCondition;
      }
    }
  }

  public setWeather(next: WeatherCondition, intensity = 0.7): void {
    const previous = this.currentCondition;
    this.targetCondition = next;
    this.currentCondition = next;
    this.intensity = Math.max(0, Math.min(1, intensity));
    this.transitionProgress = 1.0;

    if (previous !== next) {
      this.eventBus.emit('weather:changed', {
        previous,
        current: next,
        intensity: this.intensity,
      });
    }
  }

  public cycleWeather(): WeatherCondition {
    const idx = WEATHER_ORDER.indexOf(this.currentCondition);
    const next = WEATHER_ORDER[(idx + 1) % WEATHER_ORDER.length];
    this.setWeather(next, next === 'CLEAR' ? 0.2 : next === 'STORM' ? 0.95 : 0.65);
    return next;
  }

  public getCurrentCondition(): WeatherCondition {
    return this.currentCondition;
  }

  public getIntensity(): number {
    return this.intensity;
  }

  public captureSaveState(): WeatherSaveState {
    return {
      current: this.currentCondition,
      target: this.targetCondition,
      intensity: this.intensity,
      transitionProgress: this.transitionProgress,
    };
  }

  public restoreSaveState(state: WeatherSaveState): void {
    this.currentCondition = state.current ?? 'FOG';
    this.targetCondition = state.target ?? this.currentCondition;
    this.intensity = state.intensity ?? 0.65;
    this.transitionProgress = state.transitionProgress ?? 1.0;
  }

  public resetToNewSession(): void {
    this.currentCondition = 'FOG';
    this.targetCondition = 'FOG';
    this.intensity = 0.65;
    this.transitionProgress = 1.0;
  }

  public captureReplicationSnapshot(): WeatherReplicationSnapshot {
    return {
      current: this.currentCondition,
      target: this.targetCondition,
      intensity: this.intensity,
    };
  }

  public applyReplicationSnapshot(snapshot: WeatherReplicationSnapshot): void {
    this.currentCondition = snapshot.current;
    this.targetCondition = snapshot.target;
    this.intensity = snapshot.intensity;
  }
}
