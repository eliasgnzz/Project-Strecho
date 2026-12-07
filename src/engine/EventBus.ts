import {
  Disposable,
  EngineEventMap,
  EngineEventName,
  ISystem,
  SystemInitPhase,
} from './types';

type EventHandler<K extends EngineEventName> = (payload: EngineEventMap[K]) => void;

interface SubscriptionEntry<K extends EngineEventName = EngineEventName> {
  id: number;
  event: K;
  handler: EventHandler<K>;
  priority: number;
  once: boolean;
}

export interface EventAuditRecord {
  id: number;
  event: EngineEventName;
  timestamp: number;
  payloadSummary: string;
  queued: boolean;
}

/**
 * EventManager (EventBus)
 * -----------------------------------------------------------------------------
 * Central decoupled communication backbone of PROJECT ESTRECHO.
 * Subsystems publish domain events without referencing concrete consumers.
 * Supports:
 * - Priority-ordered synchronous dispatch (`emit`)
 * - Frame-deferred thread/tick-safe queuing (`queue` + `flushQueue`)
 * - Bounded diagnostic audit trail for architecture inspection
 */
export class EventManager implements ISystem {
  public readonly systemId = 'EventManager';
  public readonly phase = SystemInitPhase.FOUNDATION;
  public readonly version = '0.1.0';
  public readonly dependencies: readonly string[] = [];

  private listeners = new Map<EngineEventName, SubscriptionEntry[]>();
  private deferredQueue: Array<{ event: EngineEventName; payload: EngineEventMap[EngineEventName] }> = [];
  private auditTrail: EventAuditRecord[] = [];
  private nextSubscriptionId = 1;
  private nextAuditId = 1;
  private readonly maxAuditEntries = 60;
  private auditSubscribers = new Set<() => void>();

  public initialize(): void {
    // EventManager is ready immediately at Phase 0.
  }

  public shutdown(): void {
    this.listeners.clear();
    this.deferredQueue = [];
    this.auditSubscribers.clear();
  }

  /**
   * Subscribe to a typed engine event. Returns a Disposable handle for clean teardown.
   */
  public subscribe<K extends EngineEventName>(
    event: K,
    handler: EventHandler<K>,
    priority = 0
  ): Disposable {
    return this.addListener(event, handler, priority, false);
  }

  /**
   * Subscribe for a single invocation, automatically unsubscribing afterward.
   */
  public once<K extends EngineEventName>(
    event: K,
    handler: EventHandler<K>,
    priority = 0
  ): Disposable {
    return this.addListener(event, handler, priority, true);
  }

  private addListener<K extends EngineEventName>(
    event: K,
    handler: EventHandler<K>,
    priority: number,
    once: boolean
  ): Disposable {
    const entry: SubscriptionEntry<K> = {
      id: this.nextSubscriptionId++,
      event,
      handler,
      priority,
      once,
    };

    const existing = this.listeners.get(event) ?? [];
    const updated = [...existing, entry as unknown as SubscriptionEntry].sort(
      (a, b) => b.priority - a.priority
    );
    this.listeners.set(event, updated);

    return {
      dispose: () => {
        const list = this.listeners.get(event);
        if (!list) return;
        this.listeners.set(
          event,
          list.filter((item) => item.id !== entry.id)
        );
      },
    };
  }

  /**
   * Synchronous event broadcast. Ideal for immediate UI/input transitions.
   */
  public emit<K extends EngineEventName>(event: K, payload: EngineEventMap[K]): void {
    this.recordAudit(event, payload, false);
    const list = this.listeners.get(event);
    if (!list || list.length === 0) return;

    // Iterate over shallow copy so handlers can safely unsubscribe during dispatch
    const snapshot = [...list];
    const toRemoveIds = new Set<number>();

    for (const sub of snapshot) {
      try {
        (sub.handler as EventHandler<K>)(payload);
      } catch (err) {
        console.error(`[EventManager] Error in handler for "${event}":`, err);
      }
      if (sub.once) {
        toRemoveIds.add(sub.id);
      }
    }

    if (toRemoveIds.size > 0) {
      const current = this.listeners.get(event) ?? [];
      this.listeners.set(
        event,
        current.filter((item) => !toRemoveIds.has(item.id))
      );
    }
  }

  /**
   * Enqueues an event for deterministic end-of-frame / tick boundary dispatch.
   * Critical for preventing mid-frame state tearing and preparing server replication frames.
   */
  public queue<K extends EngineEventName>(event: K, payload: EngineEventMap[K]): void {
    this.deferredQueue.push({ event, payload });
  }

  public flushQueue(): void {
    if (this.deferredQueue.length === 0) return;
    const batch = this.deferredQueue;
    this.deferredQueue = [];
    for (const item of batch) {
      this.recordAudit(item.event, item.payload, true);
      const list = this.listeners.get(item.event);
      if (!list) continue;
      for (const sub of [...list]) {
        try {
          (sub.handler as (p: unknown) => void)(item.payload);
        } catch (err) {
          console.error(`[EventManager] Queued handler error for "${item.event}":`, err);
        }
      }
    }
  }

  public getAuditTrail(): readonly EventAuditRecord[] {
    return this.auditTrail;
  }

  public getListenerCount(event?: EngineEventName): number {
    if (event) {
      return this.listeners.get(event)?.length ?? 0;
    }
    let total = 0;
    for (const arr of this.listeners.values()) {
      total += arr.length;
    }
    return total;
  }

  public subscribeAudit(listener: () => void): Disposable {
    this.auditSubscribers.add(listener);
    return {
      dispose: () => {
        this.auditSubscribers.delete(listener);
      },
    };
  }

  private recordAudit<K extends EngineEventName>(
    event: K,
    payload: EngineEventMap[K],
    queued: boolean
  ): void {
    let summary = '';
    try {
      summary = JSON.stringify(payload);
      if (summary.length > 110) {
        summary = `${summary.slice(0, 107)}...`;
      }
    } catch {
      summary = '[non-serializable]';
    }

    this.auditTrail = [
      {
        id: this.nextAuditId++,
        event,
        timestamp: Date.now(),
        payloadSummary: summary,
        queued,
      },
      ...this.auditTrail.slice(0, this.maxAuditEntries - 1),
    ];

    for (const listener of this.auditSubscribers) {
      listener();
    }
  }
}
