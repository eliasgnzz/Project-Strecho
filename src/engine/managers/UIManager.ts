import { EventManager } from '../EventBus';
import {
  Disposable,
  ISystem,
  NotificationEntry,
  SystemInitPhase,
  UIPanelId,
} from '../types';
import { DataManager } from './DataManager';

/**
 * UIManager (Gestor de Interfaz v1.1)
 * -----------------------------------------------------------------------------
 * Coordinates active HUD overlays, NPC dialogue/trade targets, and EventBus
 * notifications across gameplay.
 */
export class UIManager implements ISystem {
  public readonly systemId = 'UIManager';
  public readonly phase = SystemInitPhase.PLATFORM;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager', 'DataManager'];

  private activePanel: UIPanelId | null = null;
  private activeNpcId: string | null = null;
  private notifications: NotificationEntry[] = [];
  private listeners = new Set<() => void>();
  private eventSubs: Disposable[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager
  ) {}

  public initialize(): void {
    this.eventSubs.push(
      this.eventBus.subscribe('save:completed', ({ metadata }) => {
        this.pushNotification({
          title: metadata.slotName,
          message: `Partida guardada (Día ${metadata.dayCount})`,
          severity: 'info',
          sourceSystem: 'SaveManager',
        });
      }),
      this.eventBus.subscribe('world:poi_discovered', ({ name }) => {
        this.pushNotification({
          title: name,
          message: 'Nuevo sector cartografiado en el mapa táctico.',
          severity: 'info',
          sourceSystem: 'WorldManager',
        });
      }),
      this.eventBus.subscribe('quest:updated', ({ status }) => {
        if (status === 'COMPLETED') {
          this.pushNotification({
            title: 'Misión Completada',
            message: 'Recompensa de XP, Créditos y Reputación acreditada.',
            severity: 'info',
            sourceSystem: 'QuestManager',
          });
        }
      }),
      this.eventBus.subscribe('inventory:item_added', ({ itemId, quantity }) => {
        const def = this.dataManager.getItem(itemId);
        this.pushNotification({
          title: `+${quantity} ${def?.name.es ?? itemId}`,
          message: 'Añadido al inventario.',
          severity: 'info',
          sourceSystem: 'InventoryManager',
        });
      })
    );
  }

  public shutdown(): void {
    this.eventSubs.forEach((s) => s.dispose());
    this.eventSubs = [];
    this.activePanel = null;
    this.activeNpcId = null;
    this.notifications = [];
    this.listeners.clear();
  }

  public togglePanel(panelId: UIPanelId): void {
    const previous = this.activePanel;
    this.activePanel = this.activePanel === panelId ? null : panelId;
    this.eventBus.emit('ui:panel_toggled', {
      panelId: this.activePanel,
      previousPanelId: previous,
    });
    this.notifyUI();
  }

  public openPanel(panelId: UIPanelId): void {
    if (this.activePanel === panelId) return;
    const previous = this.activePanel;
    this.activePanel = panelId;
    this.eventBus.emit('ui:panel_toggled', {
      panelId: this.activePanel,
      previousPanelId: previous,
    });
    this.notifyUI();
  }

  public openNpcDialogue(npcId: string): void {
    this.activeNpcId = npcId;
    this.openPanel('dialogue');
    this.eventBus.emit('dialogue:started', { npcId });
  }

  public openNpcTrade(npcId: string): void {
    this.activeNpcId = npcId;
    this.openPanel('trade');
  }

  public getActiveNpcId(): string | null {
    return this.activeNpcId;
  }

  public closePanel(): void {
    if (this.activePanel === null) return;
    const previous = this.activePanel;
    this.activePanel = null;
    this.eventBus.emit('ui:panel_toggled', {
      panelId: null,
      previousPanelId: previous,
    });
    this.notifyUI();
  }

  public getActivePanel(): UIPanelId | null {
    return this.activePanel;
  }

  public pushNotification(
    input: Omit<NotificationEntry, 'id' | 'timestamp'>
  ): NotificationEntry {
    const entry: NotificationEntry = {
      ...input,
      id: `notif_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
    };
    this.notifications = [entry, ...this.notifications.slice(0, 14)];
    this.eventBus.emit('ui:notification_pushed', entry);
    this.notifyUI();
    return entry;
  }

  public dismissNotification(id: string): void {
    this.notifications = this.notifications.filter((n) => n.id !== id);
    this.notifyUI();
  }

  public clearNotifications(): void {
    const count = this.notifications.length;
    this.notifications = [];
    this.eventBus.emit('ui:notifications_cleared', { count });
    this.notifyUI();
  }

  public getNotifications(): readonly NotificationEntry[] {
    return this.notifications;
  }

  public subscribeUI(listener: () => void): Disposable {
    this.listeners.add(listener);
    return {
      dispose: () => {
        this.listeners.delete(listener);
      },
    };
  }

  private notifyUI(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}
