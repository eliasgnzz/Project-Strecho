import { useEffect, useState } from 'react';
import { EngineContainer, getOrCreateEngine } from './EngineBootstrap';
import { TRANSLATIONS, TranslationDictionary } from './i18n/translations';
import {
  EngineLifecycleState,
  GameSettings,
  NotificationEntry,
  SaveSlotMetadata,
  UIPanelId,
} from './types';

export interface EngineSnapshot {
  engine: EngineContainer;
  lifecycleState: EngineLifecycleState;
  settings: GameSettings;
  t: TranslationDictionary;
  saveSlots: SaveSlotMetadata[];
  activePanel: UIPanelId | null;
  notifications: readonly NotificationEntry[];
}

export function useEngine(): EngineSnapshot | null {
  const [engine, setEngine] = useState<EngineContainer | null>(null);
  const [, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    void getOrCreateEngine().then((instance) => {
      if (active) setEngine(instance);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!engine) return;
    const bump = () => setRevision((r) => r + 1);

    const subs = [
      engine.gameManager.subscribeState(bump),
      engine.uiManager.subscribeUI(bump),
      engine.eventBus.subscribe('settings:updated', bump),
      engine.eventBus.subscribe('save:completed', bump),
      engine.eventBus.subscribe('save:loaded', bump),
      engine.eventBus.subscribe('save:deleted', bump),
      engine.eventBus.subscribe('weather:changed', bump),
      engine.eventBus.subscribe('time:phase_changed', bump),
      engine.eventBus.subscribe('input:rebind_completed', bump),
      engine.eventBus.subscribe('player:vitals_changed', bump),
      engine.eventBus.subscribe('inventory:updated', bump),
      engine.eventBus.subscribe('quest:updated', bump),
      engine.eventBus.subscribe('faction:reputation_changed', bump),
      engine.eventBus.subscribe('building:placed', bump),
      engine.eventBus.subscribe('vehicle:state_changed', bump),
      engine.eventBus.subscribe('combat:weapon_fired', bump),
      engine.eventBus.subscribe('combat:entity_killed', bump),
      engine.eventBus.subscribe('world:poi_discovered', bump),
      engine.eventBus.subscribe('streaming:quadrant_state_changed', bump),
      engine.eventBus.subscribe('streaming:region_changed', bump),
      engine.eventBus.subscribe('streaming:debug_toggled', bump),
      engine.eventBus.subscribe('liveops:world_event_changed', bump),
      engine.eventBus.subscribe('liveops:state_updated', bump),
      engine.eventBus.subscribe('character:component_updated', bump),
      engine.eventBus.subscribe('survival:state_updated', bump),
      engine.eventBus.subscribe('survival:condition_changed', bump),
      engine.eventBus.subscribe('survival:consumable_used', bump),
      engine.eventBus.subscribe('survival:balance_updated', bump),
    ];

    return () => {
      subs.forEach((s) => s.dispose());
    };
  }, [engine]);

  if (!engine) return null;

  const settings = engine.settingsManager.getSettingsSnapshot();
  return {
    engine,
    lifecycleState: engine.gameManager.getLifecycleState(),
    settings,
    t: TRANSLATIONS[settings.language],
    saveSlots: engine.saveManager.listSlots(),
    activePanel: engine.uiManager.getActivePanel(),
    notifications: engine.uiManager.getNotifications(),
  };
}
