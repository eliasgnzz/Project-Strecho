import { EventManager } from '../EventBus';
import {
  ISaveable,
  ISystem,
  NetworkAuthorityMode,
  SaveGamePayload,
  SaveSlotMetadata,
  SystemInitPhase,
  WeatherCondition,
} from '../types';

export interface IStorageAdapter {
  readIndex(): SaveSlotMetadata[];
  writeIndex(slots: SaveSlotMetadata[]): void;
  readPayload(slotId: string): SaveGamePayload | null;
  writePayload(slotId: string, payload: SaveGamePayload): void;
  deletePayload(slotId: string): void;
}

class LocalStorageSaveAdapter implements IStorageAdapter {
  private readonly indexKey = 'estrecho_v01_save_index';
  private readonly payloadPrefix = 'estrecho_v01_save_slot_';

  public readIndex(): SaveSlotMetadata[] {
    try {
      const raw = localStorage.getItem(this.indexKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public writeIndex(slots: SaveSlotMetadata[]): void {
    localStorage.setItem(this.indexKey, JSON.stringify(slots));
  }

  public readPayload(slotId: string): SaveGamePayload | null {
    try {
      const raw = localStorage.getItem(`${this.payloadPrefix}${slotId}`);
      if (!raw) return null;
      return JSON.parse(raw) as SaveGamePayload;
    } catch {
      return null;
    }
  }

  public writePayload(slotId: string, payload: SaveGamePayload): void {
    localStorage.setItem(`${this.payloadPrefix}${slotId}`, JSON.stringify(payload));
  }

  public deletePayload(slotId: string): void {
    localStorage.removeItem(`${this.payloadPrefix}${slotId}`);
  }
}

export interface SaveSessionSummaryProvider {
  getPlayTimeSeconds(): number;
  getWorldSeed(): string;
  getAuthorityMode(): NetworkAuthorityMode;
  getDayCount(): number;
  getTimeOfDayHours(): number;
  getWeatherCondition(): WeatherCondition;
}

/**
 * SaveManager (Gestor de Guardado de Partidas)
 * -----------------------------------------------------------------------------
 * Multi-slot, schema-versioned persistence orchestrator.
 * Any manager implementing `ISaveable` registers with SaveManager at bootstrap.
 * SaveManager iterates participants dynamically, capturing/restoring isolated
 * state blocks with forward migration hooks and pluggable storage adapters.
 *
 * Future Expansion:
 * - Swap `LocalStorageSaveAdapter` for `CloudSaveAdapter` (REST/IndexedDB/Steam)
 *   with zero changes to subsystem serialization logic.
 */
export class SaveManager implements ISystem {
  public readonly systemId = 'SaveManager';
  public readonly phase = SystemInitPhase.PLATFORM;
  public readonly version = '0.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];

  public static readonly CURRENT_SAVE_SCHEMA_VERSION = 1;

  private participants = new Map<string, ISaveable>();
  private adapter: IStorageAdapter = new LocalStorageSaveAdapter();
  private summaryProvider: SaveSessionSummaryProvider | null = null;
  private activeSlotId: string | null = null;

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    // Validates existing index integrity on startup.
    this.listSlots();
  }

  public shutdown(): void {
    this.participants.clear();
  }

  public setStorageAdapter(adapter: IStorageAdapter): void {
    this.adapter = adapter;
  }

  public setSessionSummaryProvider(provider: SaveSessionSummaryProvider): void {
    this.summaryProvider = provider;
  }

  public registerParticipant(participant: ISaveable): void {
    if (this.participants.has(participant.saveKey)) {
      throw new Error(`[SaveManager] Duplicate saveKey "${participant.saveKey}"`);
    }
    this.participants.set(participant.saveKey, participant);
  }

  public getActiveSlotId(): string | null {
    return this.activeSlotId;
  }

  public setActiveSlotId(slotId: string | null): void {
    this.activeSlotId = slotId;
  }

  public listSlots(): SaveSlotMetadata[] {
    return this.adapter
      .readIndex()
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  public getMostRecentSlot(): SaveSlotMetadata | null {
    const slots = this.listSlots();
    return slots[0] ?? null;
  }

  public saveToSlot(slotId: string | null, slotName: string): SaveGamePayload {
    const existingIndex = this.adapter.readIndex();
    const resolvedId = slotId ?? `slot_${Date.now().toString(36)}`;
    const existingMeta = existingIndex.find((s) => s.slotId === resolvedId);
    const nowIso = new Date().toISOString();

    const metadata: SaveSlotMetadata = {
      slotId: resolvedId,
      slotName: slotName.trim() || `Partida ${existingIndex.length + 1}`,
      createdAt: existingMeta?.createdAt ?? nowIso,
      updatedAt: nowIso,
      playTimeSeconds: this.summaryProvider?.getPlayTimeSeconds() ?? 0,
      worldSeed: this.summaryProvider?.getWorldSeed() ?? 'ESTRECHO-001',
      authorityMode: this.summaryProvider?.getAuthorityMode() ?? NetworkAuthorityMode.LOCAL,
      dayCount: this.summaryProvider?.getDayCount() ?? 1,
      timeOfDayHours: this.summaryProvider?.getTimeOfDayHours() ?? 6.5,
      weather: this.summaryProvider?.getWeatherCondition() ?? 'FOG',
      engineVersion: '0.1.0',
      schemaVersion: SaveManager.CURRENT_SAVE_SCHEMA_VERSION,
    };

    const subsystems: SaveGamePayload['subsystems'] = {};
    for (const [key, participant] of this.participants.entries()) {
      subsystems[key] = {
        schemaVersion: participant.schemaVersion,
        data: participant.captureSaveState(),
      };
    }

    const checksum = this.computeLightweightChecksum(subsystems);
    const payload: SaveGamePayload = { metadata, subsystems, checksum };

    this.adapter.writePayload(resolvedId, payload);
    const updatedIndex = [
      metadata,
      ...existingIndex.filter((s) => s.slotId !== resolvedId),
    ];
    this.adapter.writeIndex(updatedIndex);
    this.activeSlotId = resolvedId;

    this.eventBus.emit('save:completed', { slotId: resolvedId, metadata });
    return payload;
  }

  public loadFromSlot(slotId: string): SaveGamePayload | null {
    const payload = this.adapter.readPayload(slotId);
    if (!payload) return null;

    const migrated = this.migratePayloadIfNeeded(payload);
    for (const [key, participant] of this.participants.entries()) {
      const savedBlock = migrated.subsystems[key];
      if (savedBlock) {
        participant.restoreSaveState(savedBlock.data, savedBlock.schemaVersion);
      } else {
        participant.resetToNewSession(migrated.metadata.worldSeed);
      }
    }

    this.activeSlotId = slotId;
    this.eventBus.emit('save:loaded', { slotId, metadata: migrated.metadata });
    return migrated;
  }

  public resetAllParticipantsForNewGame(seed: string): void {
    for (const participant of this.participants.values()) {
      participant.resetToNewSession(seed);
    }
  }

  public deleteSlot(slotId: string): void {
    this.adapter.deletePayload(slotId);
    const remaining = this.adapter.readIndex().filter((s) => s.slotId !== slotId);
    this.adapter.writeIndex(remaining);
    if (this.activeSlotId === slotId) {
      this.activeSlotId = null;
    }
    this.eventBus.emit('save:deleted', { slotId });
  }

  public exportSlotJson(slotId: string): string | null {
    const payload = this.adapter.readPayload(slotId);
    if (!payload) return null;
    return JSON.stringify(payload, null, 2);
  }

  private migratePayloadIfNeeded(payload: SaveGamePayload): SaveGamePayload {
    // Pipeline hook for schema version upgrades (e.g. v1 -> v2) in future updates.
    return payload;
  }

  private computeLightweightChecksum(subsystems: SaveGamePayload['subsystems']): string {
    const serialized = JSON.stringify(subsystems);
    let hash = 2166136261;
    for (let i = 0; i < serialized.length; i++) {
      hash ^= serialized.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }
}
