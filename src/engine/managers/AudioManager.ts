import { EventManager } from '../EventBus';
import { AudioSettings, Disposable, ISystem, SystemInitPhase } from '../types';
import { SettingsManager } from './SettingsManager';

export type AudioBusName = 'master' | 'music' | 'sfx' | 'voice' | 'ambient';
export type UICueType = 'hover' | 'confirm' | 'back' | 'save' | 'error';
export type CombatSfxType =
  | 'melee'
  | 'pistol'
  | 'shotgun'
  | 'rifle'
  | 'sniper'
  | 'reload'
  | 'empty'
  | 'hit'
  | 'build'
  | 'loot'
  | 'quest';

/**
 * AudioManager (Gestor de Audio v1.1)
 * -----------------------------------------------------------------------------
 * Manages logical mixer buses and synthesizes clean procedural Web Audio API
 * SFX for UI, firearms, melee swings, reloads, impacts, looting, and quests.
 */
export class AudioManager implements ISystem {
  public readonly systemId = 'AudioManager';
  public readonly phase = SystemInitPhase.PLATFORM;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager', 'SettingsManager'];

  private audioSettings: AudioSettings;
  private settingsSub: Disposable | null = null;
  private audioCtx: AudioContext | null = null;

  constructor(
    private readonly eventBus: EventManager,
    private readonly settingsManager: SettingsManager
  ) {
    this.audioSettings = this.settingsManager.getSettingsSnapshot().audio;
  }

  public initialize(): void {
    this.audioSettings = this.settingsManager.getSettingsSnapshot().audio;
    this.settingsSub = this.eventBus.subscribe('settings:updated', ({ settings }) => {
      this.audioSettings = { ...settings.audio };
    });
  }

  public shutdown(): void {
    this.settingsSub?.dispose();
    this.settingsSub = null;
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      void this.audioCtx.close();
      this.audioCtx = null;
    }
  }

  public getEffectiveGain(bus: Exclude<AudioBusName, 'master'>): number {
    if (this.audioSettings.muted) return 0;
    const master = this.audioSettings.masterVolume;
    switch (bus) {
      case 'music':
        return master * this.audioSettings.musicVolume;
      case 'sfx':
        return master * this.audioSettings.sfxVolume;
      case 'voice':
        return master * this.audioSettings.voiceVolume;
      case 'ambient':
        return master * this.audioSettings.ambientVolume;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.audioCtx = new Ctor();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public playUICue(cue: UICueType): void {
    const gain = this.getEffectiveGain('sfx');
    if (gain <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const profiles: Record<
        UICueType,
        { freq: number; endFreq: number; dur: number; type: OscillatorType }
      > = {
        hover: { freq: 520, endFreq: 560, dur: 0.03, type: 'sine' },
        confirm: { freq: 440, endFreq: 660, dur: 0.07, type: 'triangle' },
        back: { freq: 380, endFreq: 260, dur: 0.07, type: 'triangle' },
        save: { freq: 523.25, endFreq: 783.99, dur: 0.12, type: 'sine' },
        error: { freq: 180, endFreq: 140, dur: 0.14, type: 'sawtooth' },
      };

      const p = profiles[cue];
      osc.type = p.type;
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.endFreq, now + p.dur);
      env.gain.setValueAtTime(Math.min(0.08 * gain, 0.12), now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.dur + 0.01);
    } catch {
      // Ignore Web Audio errors prior to gesture
    }
  }

  public playGameplaySfx(sfx: CombatSfxType): void {
    const gain = this.getEffectiveGain('sfx');
    if (gain <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      if (sfx === 'pistol' || sfx === 'shotgun' || sfx === 'rifle' || sfx === 'sniper') {
        const dur = sfx === 'shotgun' ? 0.22 : sfx === 'sniper' ? 0.28 : 0.12;
        const bufferSize = Math.floor(ctx.sampleRate * dur);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(
          sfx === 'sniper' ? 1400 : sfx === 'shotgun' ? 950 : 1850,
          now
        );

        const env = ctx.createGain();
        const peak = Math.min((sfx === 'rifle' ? 0.2 : 0.28) * gain, 0.35);
        env.gain.setValueAtTime(peak, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + dur);

        noise.connect(filter);
        filter.connect(env);
        env.connect(ctx.destination);
        noise.start(now);
        return;
      }

      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      if (sfx === 'melee') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
        env.gain.setValueAtTime(0.14 * gain, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(env);
        env.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (sfx === 'reload' || sfx === 'empty') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(sfx === 'empty' ? 220 : 620, now);
        osc.frequency.setValueAtTime(sfx === 'empty' ? 180 : 880, now + 0.04);
        env.gain.setValueAtTime(0.07 * gain, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(env);
        env.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (sfx === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.08);
        env.gain.setValueAtTime(0.16 * gain, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(env);
        env.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (sfx === 'quest') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.08);
        osc.frequency.setValueAtTime(659.25, now + 0.16);
        env.gain.setValueAtTime(0.12 * gain, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.connect(env);
        env.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        // build / loot
        osc.type = 'sine';
        osc.frequency.setValueAtTime(sfx === 'build' ? 280 : 580, now);
        osc.frequency.exponentialRampToValueAtTime(sfx === 'build' ? 420 : 760, now + 0.1);
        env.gain.setValueAtTime(0.1 * gain, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(env);
        env.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      }
    } catch {
      // Ignore Web Audio errors
    }
  }
}
