import { EventManager } from '../EventBus';
import {
  Disposable,
  InputAction,
  InputContext,
  ISystem,
  SystemInitPhase,
} from '../types';
import { SettingsManager } from './SettingsManager';

/**
 * InputManager (Gestor de Entradas y Controles v1.1)
 * -----------------------------------------------------------------------------
 * Translates raw physical inputs into semantic InputActions AND tracks live
 * held key states for 60fps continuous locomotion/driving/firing.
 */
export class InputManager implements ISystem {
  public readonly systemId = 'InputManager';
  public readonly phase = SystemInitPhase.PLATFORM;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager', 'SettingsManager'];

  private activeContext: InputContext = 'MENU';
  private bindings: Record<InputAction, string>;
  private heldCodes = new Set<string>();
  private virtualHeldActions = new Set<InputAction>();
  private pendingRebind: {
    action: InputAction;
    previousContext: InputContext;
    onComplete?: (key: string) => void;
  } | null = null;
  private settingsSub: Disposable | null = null;
  private boundKeyDown: ((e: KeyboardEvent) => void) | null = null;
  private boundKeyUp: ((e: KeyboardEvent) => void) | null = null;
  private boundBlur: (() => void) | null = null;

  constructor(
    private readonly eventBus: EventManager,
    private readonly settingsManager: SettingsManager
  ) {
    this.bindings = this.settingsManager.getSettingsSnapshot().controls.bindings;
  }

  public initialize(): void {
    this.bindings = this.settingsManager.getSettingsSnapshot().controls.bindings;
    this.settingsSub = this.eventBus.subscribe('settings:updated', ({ settings }) => {
      this.bindings = { ...settings.controls.bindings };
    });

    if (typeof window !== 'undefined') {
      this.boundKeyDown = (e: KeyboardEvent) => this.handleKeyDown(e);
      this.boundKeyUp = (e: KeyboardEvent) => this.heldCodes.delete(e.code);
      this.boundBlur = () => {
        this.heldCodes.clear();
        this.virtualHeldActions.clear();
      };
      window.addEventListener('keydown', this.boundKeyDown);
      window.addEventListener('keyup', this.boundKeyUp);
      window.addEventListener('blur', this.boundBlur);
    }
  }

  public shutdown(): void {
    this.settingsSub?.dispose();
    this.settingsSub = null;
    this.heldCodes.clear();
    this.virtualHeldActions.clear();
    if (typeof window !== 'undefined') {
      if (this.boundKeyDown) window.removeEventListener('keydown', this.boundKeyDown);
      if (this.boundKeyUp) window.removeEventListener('keyup', this.boundKeyUp);
      if (this.boundBlur) window.removeEventListener('blur', this.boundBlur);
    }
  }

  public getContext(): InputContext {
    return this.activeContext;
  }

  public setContext(next: InputContext): void {
    if (this.activeContext === next) return;
    const previous = this.activeContext;
    this.activeContext = next;
    this.heldCodes.clear();
    this.virtualHeldActions.clear();
    this.eventBus.emit('input:context_changed', { previous, current: next });
  }

  public setVirtualActionHeld(action: InputAction, held: boolean): void {
    if (held) {
      this.virtualHeldActions.add(action);
    } else {
      this.virtualHeldActions.delete(action);
    }
  }

  public triggerVirtualAction(action: InputAction, virtualKey = 'TOUCH_UI'): void {
    this.eventBus.emit('input:action_triggered', {
      action,
      context: this.activeContext,
      key: virtualKey,
    });
  }

  public isActionHeld(action: InputAction): boolean {
    if (this.activeContext !== 'GAMEPLAY') return false;
    if (this.virtualHeldActions.has(action)) return true;
    const code = this.bindings[action];
    return code ? this.heldCodes.has(code) : false;
  }

  public getBindingLabel(action: InputAction): string {
    const code = this.bindings[action] ?? '';
    return InputManager.formatKeyCode(code);
  }

  public startRebind(action: InputAction, onComplete?: (newKey: string) => void): void {
    const previousContext =
      this.activeContext === 'REBINDING' ? 'MENU' : this.activeContext;
    this.pendingRebind = { action, previousContext, onComplete };
    this.setContext('REBINDING');
  }

  public cancelRebind(): void {
    if (!this.pendingRebind) return;
    const prev = this.pendingRebind.previousContext;
    this.pendingRebind = null;
    this.setContext(prev);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const target = e.target as HTMLElement | null;
    const isTextInput =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable);

    if (this.activeContext === 'REBINDING' && this.pendingRebind) {
      e.preventDefault();
      const { action, previousContext, onComplete } = this.pendingRebind;
      this.pendingRebind = null;
      const newCode = e.code;

      const currentControls = this.settingsManager.getSettingsSnapshot().controls;
      const updatedBindings = { ...currentControls.bindings, [action]: newCode };
      this.settingsManager.updateSection('controls', {
        ...currentControls,
        bindings: updatedBindings,
      });

      this.setContext(previousContext);
      this.eventBus.emit('input:rebind_completed', { action, newKey: newCode });
      onComplete?.(newCode);
      return;
    }

    if (isTextInput) return;

    const wasHeld = this.heldCodes.has(e.code);
    this.heldCodes.add(e.code);
    if (wasHeld) return;

    const matchedAction = (Object.entries(this.bindings) as Array<[InputAction, string]>).find(
      ([, code]) => code === e.code
    )?.[0];

    if (!matchedAction) return;

    if (matchedAction === 'QUICK_SAVE' && this.activeContext !== 'MENU') {
      e.preventDefault();
    }

    this.eventBus.emit('input:action_triggered', {
      action: matchedAction,
      context: this.activeContext,
      key: e.code,
    });
  }

  public static formatKeyCode(code: string): string {
    if (!code) return '—';
    if (code.startsWith('Key')) return code.slice(3);
    if (code.startsWith('Digit')) return code.slice(5);
    if (code === 'Escape') return 'ESC';
    if (code === 'ShiftLeft' || code === 'ShiftRight') return 'SHIFT';
    if (code === 'Space') return 'SPACE';
    return code.toUpperCase();
  }
}
