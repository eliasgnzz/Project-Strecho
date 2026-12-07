import { EventManager } from '../EventBus';
import { FactionId, ISaveable, ISystem, SystemInitPhase } from '../types';
import { DataManager } from './DataManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';

export interface FactionEconomySaveState {
  reputations: Record<'hermandad' | 'guardia' | 'cartel', number>;
}

export interface TraderStockEntry {
  itemId: string;
  stock: number;
}

/**
 * FactionEconomyManager (Gestor de Facciones, Economía y Crafteo v1.1)
 * -----------------------------------------------------------------------------
 * Manages faction reputation (-100 to +100), barter buy/sell pricing curves,
 * NPC vendor inventories, and crafting recipe execution.
 */
export class FactionEconomyManager
  implements ISystem, ISaveable<FactionEconomySaveState>
{
  public readonly systemId = 'FactionEconomyManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'DataManager',
    'InventoryManager',
    'PlayerManager',
  ];
  public readonly saveKey = 'factions_economy';
  public readonly schemaVersion = 1;

  private reputations: Record<'hermandad' | 'guardia' | 'cartel', number> = {
    hermandad: 25,
    guardia: 10,
    cartel: -75,
  };

  private vendorCatalogs: Record<string, TraderStockEntry[]> = {
    npc_elena: [
      { itemId: 'med_bandage', stock: 12 },
      { itemId: 'med_medkit', stock: 5 },
      { itemId: 'food_water', stock: 10 },
      { itemId: 'food_ration', stock: 8 },
    ],
    npc_kael: [
      { itemId: 'ammo_9mm', stock: 90 },
      { itemId: 'ammo_12ga', stock: 36 },
      { itemId: 'ammo_556', stock: 60 },
      { itemId: 'wpn_shotgun', stock: 2 },
      { itemId: 'wpn_rifle', stock: 1 },
      { itemId: 'res_fuel', stock: 4 },
      { itemId: 'res_gunpowder', stock: 15 },
    ],
    npc_varga: [
      { itemId: 'wpn_rifle', stock: 2 },
      { itemId: 'wpn_sniper', stock: 1 },
      { itemId: 'ammo_556', stock: 120 },
      { itemId: 'ammo_762', stock: 30 },
      { itemId: 'med_medkit', stock: 4 },
      { itemId: 'res_electronics', stock: 6 },
    ],
  };

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager,
    private readonly inventoryManager: InventoryManager,
    private readonly playerManager: PlayerManager
  ) {}

  public initialize(): void {
    // Ready
  }

  public shutdown(): void {
    // Clean teardown
  }

  public getReputation(factionId: 'hermandad' | 'guardia' | 'cartel'): number {
    return this.reputations[factionId];
  }

  public getAllReputations(): Readonly<Record<'hermandad' | 'guardia' | 'cartel', number>> {
    return { ...this.reputations };
  }

  public adjustReputation(
    factionId: 'hermandad' | 'guardia' | 'cartel',
    delta: number
  ): void {
    const next = Math.max(-100, Math.min(100, this.reputations[factionId] + delta));
    this.reputations[factionId] = next;
    this.eventBus.emit('faction:reputation_changed', {
      factionId,
      delta,
      newValue: next,
    });
  }

  public getVendorStock(npcId: string): ReadonlyArray<TraderStockEntry> {
    return this.vendorCatalogs[npcId] ?? [];
  }

  public getBuyPrice(itemId: string, factionId: FactionId): number {
    const item = this.dataManager.getItem(itemId);
    if (!item) return 0;
    const rep =
      factionId === 'hermandad' || factionId === 'guardia' || factionId === 'cartel'
        ? this.reputations[factionId]
        : 0;
    const discount = Math.max(0.75, 1.1 - rep * 0.0025);
    return Math.max(1, Math.round(item.baseValue * discount));
  }

  public getSellPrice(itemId: string, factionId: FactionId): number {
    const item = this.dataManager.getItem(itemId);
    if (!item) return 0;
    const rep =
      factionId === 'hermandad' || factionId === 'guardia' || factionId === 'cartel'
        ? this.reputations[factionId]
        : 0;
    const bonus = Math.min(0.75, 0.5 + rep * 0.0015);
    return Math.max(1, Math.round(item.baseValue * bonus));
  }

  public buyFromVendor(npcId: string, factionId: FactionId, itemId: string): boolean {
    const stockList = this.vendorCatalogs[npcId];
    const entry = stockList?.find((e) => e.itemId === itemId);
    if (!entry || entry.stock <= 0) return false;

    const price = this.getBuyPrice(itemId, factionId);
    if (this.playerManager.getState().credits < price) return false;

    const added = this.inventoryManager.addItem(itemId, 1);
    if (added <= 0) return false;

    this.playerManager.addCredits(-price);
    entry.stock -= 1;
    return true;
  }

  public sellToVendor(factionId: FactionId, itemId: string): boolean {
    if (this.inventoryManager.getItemCount(itemId) <= 0) return false;
    const price = this.getSellPrice(itemId, factionId);
    if (!this.inventoryManager.removeItem(itemId, 1)) return false;
    this.playerManager.addCredits(price);
    return true;
  }

  public canCraftRecipe(recipeId: string, nearCampfire: boolean): boolean {
    const recipe = this.dataManager.getRecipe(recipeId);
    if (!recipe) return false;
    if (recipe.requiresCampfire && !nearCampfire) return false;
    return recipe.ingredients.every(
      (ing) => this.inventoryManager.getItemCount(ing.itemId) >= ing.quantity
    );
  }

  public craftRecipe(recipeId: string, nearCampfire: boolean): boolean {
    const recipe = this.dataManager.getRecipe(recipeId);
    if (!recipe || !this.canCraftRecipe(recipeId, nearCampfire)) return false;

    for (const ing of recipe.ingredients) {
      this.inventoryManager.removeItem(ing.itemId, ing.quantity);
    }
    this.inventoryManager.addItem(recipe.outputItemId, recipe.outputQuantity);
    this.eventBus.emit('crafting:completed', {
      recipeId,
      outputItemId: recipe.outputItemId,
      quantity: recipe.outputQuantity,
    });
    return true;
  }

  public captureSaveState(): FactionEconomySaveState {
    return { reputations: { ...this.reputations } };
  }

  public restoreSaveState(state: FactionEconomySaveState): void {
    this.reputations = state?.reputations
      ? { ...state.reputations }
      : { hermandad: 25, guardia: 10, cartel: -75 };
  }

  public resetToNewSession(): void {
    this.reputations = { hermandad: 25, guardia: 10, cartel: -75 };
  }
}
