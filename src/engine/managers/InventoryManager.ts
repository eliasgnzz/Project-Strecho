import { EventManager } from '../EventBus';
import { ISaveable, ISystem, SystemInitPhase } from '../types';
import { DataManager } from './DataManager';

export interface InventoryItemSlot {
  slotIndex: number;
  itemId: string;
  quantity: number;
}

export interface InventorySaveState {
  maxSlots: number;
  maxWeightKg: number;
  slots: InventoryItemSlot[];
}

/**
 * InventoryManager (Gestor de Inventario v1.1)
 * -----------------------------------------------------------------------------
 * Full stackable & weight-constrained inventory system integrated with
 * DataManager item definitions and SaveManager persistence.
 */
export class InventoryManager implements ISystem, ISaveable<InventorySaveState> {
  public readonly systemId = 'InventoryManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager', 'DataManager'];
  public readonly saveKey = 'inventory';
  public readonly schemaVersion = 2;

  private maxSlots = 24;
  private maxWeightKg = 45;
  private slots: InventoryItemSlot[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager
  ) {}

  public initialize(): void {
    if (this.slots.length === 0) {
      this.seedStarterLoadout();
    }
    this.eventBus.queue('inventory:schema_ready', {
      containerId: 'player_backpack',
      maxSlots: this.maxSlots,
    });
  }

  public shutdown(): void {
    this.slots = [];
  }

  private seedStarterLoadout(): void {
    this.slots = [];
    this.addItem('wpn_knife', 1, true);
    this.addItem('wpn_pistol', 1, true);
    this.addItem('ammo_9mm', 30, true);
    this.addItem('med_bandage', 2, true);
    this.addItem('food_ration', 2, true);
    this.addItem('food_water', 2, true);
    this.addItem('res_wood', 6, true);
    this.addItem('res_scrap', 5, true);
  }

  public getMaxSlots(): number {
    return this.maxSlots;
  }

  public getMaxWeightKg(): number {
    return this.maxWeightKg;
  }

  public getSlots(): ReadonlyArray<InventoryItemSlot> {
    return this.slots;
  }

  public getTotalWeightKg(): number {
    let total = 0;
    for (const slot of this.slots) {
      const def = this.dataManager.getItem(slot.itemId);
      if (def) {
        total += def.weightKg * slot.quantity;
      }
    }
    return Math.round(total * 100) / 100;
  }

  public getItemCount(itemId: string): number {
    let count = 0;
    for (const slot of this.slots) {
      if (slot.itemId === itemId) count += slot.quantity;
    }
    return count;
  }

  public addItem(itemId: string, quantity: number, silent = false): number {
    const def = this.dataManager.getItem(itemId);
    if (!def || quantity <= 0) return 0;

    let remaining = quantity;
    // First stack onto existing partial stacks
    for (const slot of this.slots) {
      if (slot.itemId === itemId && slot.quantity < def.maxStack) {
        const space = def.maxStack - slot.quantity;
        const add = Math.min(space, remaining);
        slot.quantity += add;
        remaining -= add;
        if (remaining <= 0) break;
      }
    }

    // Create new stacks if slots remain
    while (remaining > 0 && this.slots.length < this.maxSlots) {
      const add = Math.min(def.maxStack, remaining);
      this.slots.push({
        slotIndex: this.slots.length,
        itemId,
        quantity: add,
      });
      remaining -= add;
    }

    const added = quantity - remaining;
    if (added > 0 && !silent) {
      this.eventBus.emit('inventory:item_added', { itemId, quantity: added });
      this.eventBus.emit('inventory:updated', { containerId: 'player_backpack' });
    }
    return added;
  }

  public removeItem(itemId: string, quantity: number): boolean {
    if (quantity <= 0) return true;
    if (this.getItemCount(itemId) < quantity) return false;

    let toRemove = quantity;
    for (let i = this.slots.length - 1; i >= 0 && toRemove > 0; i--) {
      const slot = this.slots[i];
      if (slot.itemId !== itemId) continue;
      if (slot.quantity <= toRemove) {
        toRemove -= slot.quantity;
        this.slots.splice(i, 1);
      } else {
        slot.quantity -= toRemove;
        toRemove = 0;
      }
    }

    this.reindexSlots();
    this.eventBus.emit('inventory:updated', { containerId: 'player_backpack' });
    return true;
  }

  private reindexSlots(): void {
    this.slots.forEach((s, idx) => {
      s.slotIndex = idx;
    });
  }

  public captureSaveState(): InventorySaveState {
    return {
      maxSlots: this.maxSlots,
      maxWeightKg: this.maxWeightKg,
      slots: structuredClone(this.slots),
    };
  }

  public restoreSaveState(state: InventorySaveState): void {
    this.maxSlots = state?.maxSlots ?? 24;
    this.maxWeightKg = state?.maxWeightKg ?? 45;
    this.slots = Array.isArray(state?.slots) ? structuredClone(state.slots) : [];
    if (this.slots.length === 0) {
      this.seedStarterLoadout();
    }
    this.eventBus.emit('inventory:updated', { containerId: 'player_backpack' });
  }

  public resetToNewSession(): void {
    this.seedStarterLoadout();
    this.eventBus.emit('inventory:updated', { containerId: 'player_backpack' });
  }
}
