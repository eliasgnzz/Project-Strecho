import { EventManager } from '../EventBus';
import {
  PASE_DEL_ESTRECHO_TIERS,
  PREMIUM_PACKS_CATALOG,
  STORE_ITEMS_CATALOG,
  WORLD_EVENTS_CATALOG,
  WorldEventDefinition,
  WorldEventId,
} from '../data/liveOpsCatalogs';
import { Disposable, ISaveable, ISystem, SystemInitPhase } from '../types';
import { AudioManager } from './AudioManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { WeatherManager } from './WeatherManager';

export interface LiveOpsSaveState {
  activeWorldEventId: WorldEventId | null;
  passXp: number;
  passLevel: number;
  premiumPassUnlocked: boolean;
  farosBalance: number;
  ownedCosmeticIds: string[];
  equippedSkinLabels: {
    apparelId: string | null;
    weaponSkinId: string | null;
    vehicleSkinId: string | null;
    shelterMusicId: string | null;
  };
  loyaltyStreakDays: number;
  loyaltyPoints: number;
  claimedDailyThisSession: boolean;
}

/**
 * LiveOpsManager (Gestor de Operaciones en Vivo y Economía Justa v1.2.5)
 * -----------------------------------------------------------------------------
 * Manages World Events, Pase del Estrecho (100 tiers), Official Store cosmetics
 * across 10 categories, Loyalty milestones, and non-P2W Fair Packs.
 *
 * Anti-P2W Enforcement:
 * Never mutates combat damage, health, carry weight, or vehicle speed.
 */
export class LiveOpsManager implements ISystem, ISaveable<LiveOpsSaveState> {
  public readonly systemId = 'LiveOpsManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.2.5';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'WeatherManager',
    'PlayerManager',
    'InventoryManager',
  ];
  public readonly saveKey = 'liveops';
  public readonly schemaVersion = 1;

  private activeWorldEventId: WorldEventId | null = 'evt_temporal_levante';
  private passXp = 250;
  private passLevel = 1;
  private premiumPassUnlocked = false;
  private farosBalance = 400; // Starting seasonal allowance (non-P2W)
  private ownedCosmeticIds = new Set<string>(['store_patch_farero']);
  private equippedSkinLabels: LiveOpsSaveState['equippedSkinLabels'] = {
    apparelId: null,
    weaponSkinId: null,
    vehicleSkinId: null,
    shelterMusicId: null,
  };
  private loyaltyStreakDays = 3;
  private loyaltyPoints = 150;
  private claimedDailyThisSession = false;
  private eventSubs: Disposable[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly weatherManager: WeatherManager,
    private readonly playerManager: PlayerManager,
    private readonly inventoryManager: InventoryManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    this.eventSubs.push(
      this.eventBus.subscribe('combat:entity_killed', () => {
        this.grantPassXp(45);
      }),
      this.eventBus.subscribe('quest:updated', ({ status }) => {
        if (status === 'COMPLETED') {
          this.grantPassXp(250);
          this.loyaltyPoints += 60;
        }
      }),
      this.eventBus.subscribe('world:poi_discovered', () => {
        this.grantPassXp(120);
      })
    );
  }

  public shutdown(): void {
    this.eventSubs.forEach((s) => s.dispose());
    this.eventSubs = [];
  }

  public getState(): {
    activeWorldEventId: WorldEventId | null;
    passXp: number;
    passLevel: number;
    premiumPassUnlocked: boolean;
    farosBalance: number;
    ownedCosmeticIds: ReadonlySet<string>;
    equippedSkinLabels: LiveOpsSaveState['equippedSkinLabels'];
    loyaltyStreakDays: number;
    loyaltyPoints: number;
    claimedDailyThisSession: boolean;
  } {
    return {
      activeWorldEventId: this.activeWorldEventId,
      passXp: this.passXp,
      passLevel: this.passLevel,
      premiumPassUnlocked: this.premiumPassUnlocked,
      farosBalance: this.farosBalance,
      ownedCosmeticIds: this.ownedCosmeticIds,
      equippedSkinLabels: { ...this.equippedSkinLabels },
      loyaltyStreakDays: this.loyaltyStreakDays,
      loyaltyPoints: this.loyaltyPoints,
      claimedDailyThisSession: this.claimedDailyThisSession,
    };
  }

  public getActiveWorldEvent(): WorldEventDefinition | null {
    if (!this.activeWorldEventId) return null;
    return WORLD_EVENTS_CATALOG.find((e) => e.id === this.activeWorldEventId) ?? null;
  }

  public activateWorldEvent(eventId: WorldEventId | null): void {
    this.activeWorldEventId = eventId;
    if (eventId) {
      const def = WORLD_EVENTS_CATALOG.find((e) => e.id === eventId);
      if (def) {
        this.weatherManager.setWeather(def.weatherOverride, def.weatherIntensity);
        this.eventBus.emit('ui:notification_pushed', {
          id: `liveops_evt_${Date.now()}`,
          title: def.name.es,
          message: def.rewardHighlight.es,
          severity: 'info',
          timestamp: Date.now(),
          sourceSystem: this.systemId,
        });
      }
    }
    this.audioManager.playUICue('confirm');
    this.eventBus.emit('liveops:world_event_changed', { eventId });
    this.emitUpdated();
  }

  public grantPassXp(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) return;
    const bonusMultiplier = this.activeWorldEventId === 'evt_anio_nuevo' ? 1.25 : 1;
    this.passXp = Math.min(25000, this.passXp + Math.round(amount * bonusMultiplier));
    const computedLevel = Math.max(1, Math.min(100, Math.floor(this.passXp / 250) + 1));
    if (computedLevel > this.passLevel) {
      this.passLevel = computedLevel;
      const tier = PASE_DEL_ESTRECHO_TIERS[this.passLevel - 1];
      if (tier) {
        if (this.passLevel === 10 || this.passLevel === 40 || this.passLevel === 75 || this.passLevel === 90) {
          this.farosBalance += this.passLevel === 10 ? 50 : this.passLevel === 90 ? 150 : 100;
        }
        this.eventBus.emit('ui:notification_pushed', {
          id: `pass_lvl_${this.passLevel}_${Date.now()}`,
          title: `Pase del Estrecho · Nivel ${this.passLevel}`,
          message: tier.freeReward.es,
          severity: 'info',
          timestamp: Date.now(),
          sourceSystem: this.systemId,
        });
      }
    }
    this.emitUpdated();
  }

  public unlockPremiumPassTrack(): boolean {
    if (this.premiumPassUnlocked || this.farosBalance < 350) return false;
    this.farosBalance -= 350;
    this.premiumPassUnlocked = true;
    this.audioManager.playUICue('confirm');
    this.emitUpdated();
    return true;
  }

  public claimDailyLoyalty(): boolean {
    if (this.claimedDailyThisSession) return false;
    this.claimedDailyThisSession = true;
    this.loyaltyStreakDays += 1;
    this.loyaltyPoints += 50;
    this.playerManager.addCredits(60);
    if (this.loyaltyStreakDays % 7 === 0) {
      this.farosBalance += 25;
    }
    this.grantPassXp(250);
    this.audioManager.playGameplaySfx('loot');
    this.emitUpdated();
    return true;
  }

  public purchaseStoreItem(
    itemId: string,
    currency: 'CR' | 'FL'
  ): boolean {
    if (this.ownedCosmeticIds.has(itemId)) return false;
    const item = STORE_ITEMS_CATALOG.find((i) => i.id === itemId);
    if (!item) return false;

    if (currency === 'CR') {
      if (item.priceFreeCredits === null) return false;
      if (!this.playerManager.spendCredits(item.priceFreeCredits)) return false;
    } else {
      if (item.pricePremiumFaros === null || this.farosBalance < item.pricePremiumFaros) {
        return false;
      }
      this.farosBalance -= item.pricePremiumFaros;
    }

    this.ownedCosmeticIds.add(item.id);
    if (item.category === 'apparel') this.equippedSkinLabels.apparelId = item.id;
    if (item.category === 'weapon_skins') this.equippedSkinLabels.weaponSkinId = item.id;
    if (item.category === 'vehicle_decor') this.equippedSkinLabels.vehicleSkinId = item.id;
    if (item.category === 'shelter_music') this.equippedSkinLabels.shelterMusicId = item.id;

    this.audioManager.playUICue('confirm');
    this.emitUpdated();
    return true;
  }

  public acquireFairPack(packId: string, currency: 'CR' | 'FL'): boolean {
    const pack = PREMIUM_PACKS_CATALOG.find((p) => p.id === packId);
    if (!pack) return false;

    if (currency === 'CR') {
      if (pack.priceFreeCredits === null) return false;
      if (!this.playerManager.spendCredits(pack.priceFreeCredits)) return false;
    } else {
      if (this.farosBalance < pack.pricePremiumFaros) return false;
      this.farosBalance -= pack.pricePremiumFaros;
    }

    if (pack.grantItems) {
      for (const item of pack.grantItems) {
        this.inventoryManager.addItem(item.itemId, item.quantity);
      }
    } else {
      this.ownedCosmeticIds.add(pack.id);
    }

    this.audioManager.playGameplaySfx('loot');
    this.emitUpdated();
    return true;
  }

  private emitUpdated(): void {
    this.eventBus.emit('liveops:state_updated', {
      passLevel: this.passLevel,
      farosBalance: this.farosBalance,
      loyaltyStreakDays: this.loyaltyStreakDays,
    });
  }

  public captureSaveState(): LiveOpsSaveState {
    return {
      activeWorldEventId: this.activeWorldEventId,
      passXp: this.passXp,
      passLevel: this.passLevel,
      premiumPassUnlocked: this.premiumPassUnlocked,
      farosBalance: this.farosBalance,
      ownedCosmeticIds: Array.from(this.ownedCosmeticIds),
      equippedSkinLabels: { ...this.equippedSkinLabels },
      loyaltyStreakDays: this.loyaltyStreakDays,
      loyaltyPoints: this.loyaltyPoints,
      claimedDailyThisSession: this.claimedDailyThisSession,
    };
  }

  public restoreSaveState(state: LiveOpsSaveState | undefined): void {
    if (!state || typeof state !== 'object') {
      this.resetToNewSession();
      return;
    }
    this.activeWorldEventId = state.activeWorldEventId ?? 'evt_temporal_levante';
    this.passXp = Number.isFinite(state.passXp) ? state.passXp : 250;
    this.passLevel = Number.isFinite(state.passLevel) ? Math.max(1, Math.min(100, state.passLevel)) : 1;
    this.premiumPassUnlocked = Boolean(state.premiumPassUnlocked);
    this.farosBalance = Number.isFinite(state.farosBalance) ? state.farosBalance : 400;
    this.ownedCosmeticIds = new Set(
      Array.isArray(state.ownedCosmeticIds) ? state.ownedCosmeticIds : ['store_patch_farero']
    );
    this.equippedSkinLabels = {
      apparelId: state.equippedSkinLabels?.apparelId ?? null,
      weaponSkinId: state.equippedSkinLabels?.weaponSkinId ?? null,
      vehicleSkinId: state.equippedSkinLabels?.vehicleSkinId ?? null,
      shelterMusicId: state.equippedSkinLabels?.shelterMusicId ?? null,
    };
    this.loyaltyStreakDays = Number.isFinite(state.loyaltyStreakDays) ? state.loyaltyStreakDays : 3;
    this.loyaltyPoints = Number.isFinite(state.loyaltyPoints) ? state.loyaltyPoints : 150;
    this.claimedDailyThisSession = Boolean(state.claimedDailyThisSession);
  }

  public resetToNewSession(): void {
    this.activeWorldEventId = 'evt_temporal_levante';
    this.passXp = 250;
    this.passLevel = 1;
    this.premiumPassUnlocked = false;
    this.farosBalance = 400;
    this.ownedCosmeticIds = new Set(['store_patch_farero']);
    this.equippedSkinLabels = {
      apparelId: null,
      weaponSkinId: null,
      vehicleSkinId: null,
      shelterMusicId: null,
    };
    this.loyaltyStreakDays = 3;
    this.loyaltyPoints = 150;
    this.claimedDailyThisSession = false;
  }
}
