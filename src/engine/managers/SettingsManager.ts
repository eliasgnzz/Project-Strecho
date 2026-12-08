import { EventManager } from '../EventBus';
import { GameSettings, ISystem, SystemInitPhase } from '../types';

const SETTINGS_STORAGE_KEY = 'estrecho_v01_settings';

export function createDefaultSettings(): GameSettings {
  return {
    schemaVersion: 1,
    language: 'es',
    graphics: {
      resolutionScale: 1.0,
      shadowQuality: 'high',
      viewDistance: 'high',
      antiAliasing: 'taa',
      frameRateLimit: 60,
      displayMode: 'borderless',
    },
    audio: {
      masterVolume: 0.85,
      musicVolume: 0.65,
      sfxVolume: 0.85,
      voiceVolume: 0.9,
      ambientVolume: 0.75,
      spatialAudio: true,
      muted: false,
    },
    controls: {
      mouseSensitivity: 1.0,
      invertY: false,
      bindings: {
        PAUSE_MENU: 'Escape',
        TOGGLE_INVENTORY: 'KeyI',
        TOGGLE_QUESTS: 'KeyJ',
        TOGGLE_MAP: 'KeyM',
        TOGGLE_PLAYER_STATUS: 'KeyP',
        TOGGLE_BUILDING: 'KeyB',
        QUICK_SAVE: 'F5',
        INTERACT: 'KeyE',
        RELOAD: 'KeyR',
        FLASHLIGHT: 'KeyF',
        MOVE_FORWARD: 'KeyW',
        MOVE_BACKWARD: 'KeyS',
        MOVE_LEFT: 'KeyA',
        MOVE_RIGHT: 'KeyD',
        SPRINT: 'ShiftLeft',
        CROUCH: 'KeyC',
        JUMP: 'Space',
      },
    },
    accessibility: {
      hudScale: 'normal',
      highContrast: false,
      reducedMotion: false,
      subtitlesEnabled: true,
      colorblindMode: 'none',
    },
  };
}

/**
 * SettingsManager (Gestor de Configuración)
 * -----------------------------------------------------------------------------
 * Owns persistent user configuration across Graphics, Audio, Controls, Language,
 * and Accessibility. Broadcasts changes over EventBus (`settings:updated`) so
 * AudioManager, InputManager, and UIManager react without tight coupling.
 */
export class SettingsManager implements ISystem {
  public readonly systemId = 'SettingsManager';
  public readonly phase = SystemInitPhase.FOUNDATION;
  public readonly version = '0.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];

  private settings: GameSettings = createDefaultSettings();

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    this.loadFromStorage();
    this.applyDomAccessibilityFlags();
    this.eventBus.emit('settings:updated', {
      settings: this.getSettingsSnapshot(),
      changedSection: 'all',
    });
  }

  public shutdown(): void {
    this.saveToStorage();
  }

  public getSettingsSnapshot(): GameSettings {
    return structuredClone(this.settings);
  }

  public updateSection<K extends keyof Omit<GameSettings, 'schemaVersion'>>(
    section: K,
    value: GameSettings[K]
  ): void {
    this.settings = {
      ...this.settings,
      [section]: structuredClone(value),
    };
    this.saveToStorage();
    this.applyDomAccessibilityFlags();
    this.eventBus.emit('settings:updated', {
      settings: this.getSettingsSnapshot(),
      changedSection: section,
    });
  }

  public replaceAll(next: GameSettings): void {
    this.settings = structuredClone(next);
    this.saveToStorage();
    this.applyDomAccessibilityFlags();
    this.eventBus.emit('settings:updated', {
      settings: this.getSettingsSnapshot(),
      changedSection: 'all',
    });
  }

  public resetToDefaults(): GameSettings {
    this.settings = createDefaultSettings();
    this.saveToStorage();
    this.applyDomAccessibilityFlags();
    this.eventBus.emit('settings:updated', {
      settings: this.getSettingsSnapshot(),
      changedSection: 'all',
    });
    return this.getSettingsSnapshot();
  }

  private applyDomAccessibilityFlags(): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const { accessibility, language } = this.settings;

    root.lang = language;
    root.classList.toggle('a11y-high-contrast', accessibility.highContrast);
    root.classList.toggle('a11y-reduced-motion', accessibility.reducedMotion);

    root.classList.remove('hud-scale-small', 'hud-scale-normal', 'hud-scale-large');
    root.classList.add(`hud-scale-${accessibility.hudScale}`);
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      const defaults = createDefaultSettings();
      this.settings = {
        schemaVersion: defaults.schemaVersion,
        language: parsed.language === 'en' ? 'en' : 'es',
        graphics: { ...defaults.graphics, ...(parsed.graphics ?? {}) },
        audio: { ...defaults.audio, ...(parsed.audio ?? {}) },
        controls: {
          ...defaults.controls,
          ...(parsed.controls ?? {}),
          bindings: {
            ...defaults.controls.bindings,
            ...(parsed.controls?.bindings ?? {}),
          },
        },
        accessibility: { ...defaults.accessibility, ...(parsed.accessibility ?? {}) },
      };
    } catch {
      this.settings = createDefaultSettings();
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
}
