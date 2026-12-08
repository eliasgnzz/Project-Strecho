import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Backpack,
  Bell,
  BookOpen,
  Compass,
  Crosshair,
  Fuel,
  Hammer,
  HeartPulse,
  MessageSquare,
  Monitor,
  Pause,
  Save,
  Smartphone,
  Sparkles,
  Store,
  Tablet,
} from 'lucide-react';
import { PlatformProfileId } from '../engine/kernel/PlatformProfile';
import { EngineLifecycleState, InputAction, UIPanelId } from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';
import { GameWorldCanvas } from './GameWorldCanvas';
import { ModularPanelsShell } from './ModularPanelsShell';

interface InGameShellProps {
  snapshot: EngineSnapshot;
  onOpenSaveModal: () => void;
  onOpenLoadModal: () => void;
  onOpenSettings: () => void;
  onOpenArchitecture: () => void;
}

const PANEL_DOCK_ITEMS: Array<{
  id: UIPanelId;
  icon: React.FC<{ className?: string }>;
  actionKey?:
    | 'TOGGLE_INVENTORY'
    | 'TOGGLE_QUESTS'
    | 'TOGGLE_MAP'
    | 'TOGGLE_PLAYER_STATUS'
    | 'TOGGLE_BUILDING';
}> = [
  { id: 'inventory', icon: Backpack, actionKey: 'TOGGLE_INVENTORY' },
  { id: 'quests', icon: BookOpen, actionKey: 'TOGGLE_QUESTS' },
  { id: 'map', icon: Compass, actionKey: 'TOGGLE_MAP' },
  { id: 'player_status', icon: HeartPulse, actionKey: 'TOGGLE_PLAYER_STATUS' },
  { id: 'notifications', icon: Bell },
  { id: 'dialogue', icon: MessageSquare },
  { id: 'trade', icon: Store },
  { id: 'building', icon: Hammer, actionKey: 'TOGGLE_BUILDING' },
  { id: 'liveops', icon: Sparkles },
];

export const InGameShell: React.FC<InGameShellProps> = ({
  snapshot,
  onOpenSaveModal,
  onOpenLoadModal,
  onOpenSettings,
  onOpenArchitecture,
}) => {
  const { engine, lifecycleState, activePanel, notifications, t, settings } = snapshot;
  const isPaused = lifecycleState === EngineLifecycleState.PAUSED;
  const isGameOver = lifecycleState === EngineLifecycleState.GAME_OVER;
  const lang = settings.language;
  const isEs = lang === 'es';
  const [controlProfile, setControlProfile] = useState<PlatformProfileId>(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 640) return 'MOBILE_6GB';
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) return 'TABLET_HIGH';
    return 'PC_DESKTOP';
  });

  const player = engine.playerManager.getState();
  const activeWeapon = player.equippedWeaponId
    ? engine.dataManager.getWeapon(player.equippedWeaponId)
    : undefined;
  const magCount = activeWeapon ? player.magazines[activeWeapon.id] ?? 0 : 0;
  const reserveCount = activeWeapon?.ammoItemId
    ? engine.inventoryManager.getItemCount(activeWeapon.ammoItemId)
    : 0;
  const isReloading = engine.playerManager.isReloading();
  const activeVehicle = engine.vehicleManager.getActiveVehicle();
  const fuelCans = engine.inventoryManager.getItemCount('res_fuel');
  const activeBpId = engine.buildingManager.getActiveBlueprintId();

  const clock = engine.dayNightManager.getFormattedClock();
  const dayCount = engine.dayNightManager.getDayCount();
  const dayPhase = engine.dayNightManager.getCurrentPhase();
  const weather = engine.weatherManager.getCurrentCondition();
  const activeWorldEvent = engine.liveOpsManager.getActiveWorldEvent();
  const trackedQuest = engine.questManager.getTrackedQuest();
  const prompt = engine.gameManager.getNearestInteractionPrompt();
  const latestNotification = notifications[0] ?? null;

  const holdVirtual = (action: InputAction, held: boolean) => {
    engine.inputManager.setVirtualActionHeld(action, held);
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#0B0D10] text-[#E6E8EC] flex flex-col justify-between"
      style={{ fontSize: `calc(1rem * var(--hud-scale, 1))` }}
    >
      {/* Full-Viewport 60fps Open-World Tactical Canvas */}
      <div className="absolute inset-0 z-0">
        <GameWorldCanvas snapshot={snapshot} />
      </div>

      {/* Top Minimalist HUD Bar */}
      <header className="relative z-10 flex items-center justify-between gap-4 px-5 py-2.5 border-b border-[#242B35]/80 bg-[#0D1015]/85 backdrop-blur-sm">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-lg font-bold tracking-wide text-[#F5F7FA] whitespace-nowrap">
            PROJECT ESTRECHO
          </span>
          <span className="hidden md:inline text-xs font-mono-tabular text-amber-400">
            {player.credits} CR
          </span>
          <button
            type="button"
            onClick={() => engine.worldStreamingManager.toggleDebugOverlay()}
            title={isEs ? 'Alternar rejilla 400×400m de Streaming' : 'Toggle 400x400m Streaming Grid'}
            className={`hidden xl:inline px-2 py-0.5 rounded border text-[11px] font-mono-tabular cursor-pointer transition-colors ${
              engine.worldStreamingManager.isDebugOverlayEnabled()
                ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
                : 'bg-[#161B23] border-[#28303D] text-[#8B94A3] hover:text-[#E6E8EC]'
            }`}
          >
            {player.currentSectorKey} · {engine.worldStreamingManager.getActiveRegionAtmosphere().regionName} · {player.movementState}
          </button>
        </div>

        {/* Tracked Quest & Environmental Readout */}
        <div className="flex items-center gap-4 text-xs font-mono-tabular text-[#C7CFD9] min-w-0">
          {trackedQuest && (
            <span className="hidden lg:inline truncate max-w-xs text-amber-300">
              {trackedQuest.title[lang]}
            </span>
          )}
          <span className="whitespace-nowrap">
            {t.shell.dayPrefix} {dayCount} · {clock} ({dayPhase})
          </span>
          <span className="hidden sm:inline whitespace-nowrap text-[#8B94A3]">
            {weather}
            {activeWorldEvent ? ` · ${activeWorldEvent.name[lang]}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center rounded-md border border-[#28303D] bg-[#10141A] p-0.5">
            {(
              [
                { id: 'PC_DESKTOP', icon: Monitor, title: 'PC' },
                { id: 'TABLET_HIGH', icon: Tablet, title: 'Tablet' },
                { id: 'MOBILE_6GB', icon: Smartphone, title: 'Mobile' },
              ] as const
            ).map(({ id, icon: Icon, title }) => (
              <button
                key={id}
                type="button"
                title={title}
                onClick={() => setControlProfile(id)}
                className={`p-1.5 rounded text-xs cursor-pointer ${
                  controlProfile === id
                    ? 'bg-amber-600 text-[#0B0D10]'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => engine.gameManager.saveCurrentSession()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-xs font-medium text-[#E6E8EC] whitespace-nowrap cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{t.shell.saveNow}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('confirm');
              onOpenArchitecture();
            }}
            className="hidden sm:inline-flex px-3 py-1.5 rounded-md border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-xs font-medium text-[#C7CFD9] whitespace-nowrap cursor-pointer"
          >
            {t.shell.architecture}
          </button>

          <button
            type="button"
            onClick={() => engine.gameManager.togglePause()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-[#0B0D10] whitespace-nowrap cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" />
            <span>{t.shell.pause}</span>
          </button>
        </div>
      </header>

      {/* Center Overlay Region (Notifications, Prompts, Active Panel) */}
      <main className="relative z-10 flex-1 flex flex-col justify-center px-5 pointer-events-none">
        {latestNotification && !activePanel && (
          <div className="fixed top-16 right-5 z-20 max-w-xs rounded-md border border-[#2E3847] bg-[#13171D]/90 px-4 py-2.5 shadow-lg flex items-start justify-between gap-3 pointer-events-auto">
            <div className="space-y-0.5 text-xs">
              <div className="font-semibold text-amber-400">{latestNotification.title}</div>
              <div className="text-[#C7CFD9]">{latestNotification.message}</div>
            </div>
            <button
              type="button"
              onClick={() => engine.uiManager.dismissNotification(latestNotification.id)}
              className="text-[#7D8694] hover:text-[#E6E8EC] text-xs cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {activePanel && (
          <div className="pointer-events-auto">
            <ModularPanelsShell snapshot={snapshot} panelId={activePanel} />
          </div>
        )}

        {/* Building Placement Mode Banner */}
        {activeBpId && !activePanel && (
          <div className="mx-auto mt-auto mb-4 px-4 py-2 rounded-md border border-amber-500/70 bg-[#13171D]/90 text-xs text-amber-300 pointer-events-auto flex items-center gap-3">
            <span>
              {isEs
                ? 'Modo Construcción: clic izquierdo para colocar · clic derecho o ESC para cancelar'
                : 'Build Mode: left-click to place · right-click or ESC to cancel'}
            </span>
          </div>
        )}

        {/* Contextual Interaction Prompt */}
        {prompt && !activePanel && !activeBpId && (
          <div className="mx-auto mt-auto mb-4 pointer-events-auto">
            <button
              type="button"
              onClick={() => engine.gameManager.triggerContextInteraction()}
              className="px-4 py-2 rounded-md border border-amber-500/70 bg-[#13171D]/90 hover:bg-[#1C222B] text-xs font-medium text-[#F5F7FA] flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <span className="px-1.5 py-0.5 rounded bg-amber-600 text-[#0B0D10] font-mono-tabular font-bold">
                {engine.inputManager.getBindingLabel('INTERACT')}
              </span>
              <span>{prompt.label}</span>
            </button>
          </div>
        )}
      </main>

      {/* Bottom Tactical HUD Corners + Panel Dock */}
      <footer className="relative z-10 px-5 pb-3 pt-1 flex flex-col gap-2.5 pointer-events-none">
        <div className="flex items-end justify-between gap-4">
          {/* Bottom-Left: Survival Vitals */}
          <div className="pointer-events-auto w-64 rounded-md border border-[#242B35]/90 bg-[#0D1015]/88 backdrop-blur-sm p-3 space-y-2">
            <VitalBar
              label={isEs ? 'Salud' : 'Health'}
              value={player.health}
              max={player.maxHealth}
              colorClass="bg-emerald-500"
            />
            <VitalBar
              label={isEs ? 'Energía' : 'Stamina'}
              value={player.stamina}
              max={player.maxStamina}
              colorClass="bg-sky-400"
            />
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <VitalBar
                label={isEs ? 'Hambre' : 'Hunger'}
                value={player.hunger}
                max={100}
                colorClass="bg-amber-500"
              />
              <VitalBar
                label={isEs ? 'Sed' : 'Thirst'}
                value={player.thirst}
                max={100}
                colorClass="bg-cyan-500"
              />
            </div>
            {player.infectionExposure > 0 && (
              <VitalBar
                label={isEs ? 'Infección' : 'Infection'}
                value={player.infectionExposure}
                max={100}
                colorClass="bg-purple-500"
              />
            )}
          </div>

          {/* Bottom-Right: Weapon / Vehicle HUD */}
          <div className="pointer-events-auto rounded-md border border-[#242B35]/90 bg-[#0D1015]/88 backdrop-blur-sm p-3 min-w-[230px] space-y-2">
            {activeVehicle ? (
              <div className="space-y-1.5 text-xs">
                <div className="font-semibold text-[#F5F7FA]">{activeVehicle.name[lang]}</div>
                <div className="flex items-center justify-between font-mono-tabular text-[#C7CFD9]">
                  <span>
                    {isEs ? 'Combustible' : 'Fuel'}:{' '}
                    {Math.round(Number.isFinite(activeVehicle.fuel) ? activeVehicle.fuel : 0)}%
                  </span>
                  <span>
                    {Math.abs(
                      Math.round(Number.isFinite(activeVehicle.speed) ? activeVehicle.speed : 0)
                    )}{' '}
                    km/h
                  </span>
                </div>
                {fuelCans > 0 && activeVehicle.fuel < activeVehicle.maxFuel && (
                  <button
                    type="button"
                    onClick={() => engine.vehicleManager.refuelNearestVehicle()}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-[#0B0D10] font-semibold cursor-pointer"
                  >
                    <Fuel className="w-3.5 h-3.5" />
                    <span>{isEs ? 'Repostar (+50%)' : 'Refuel (+50%)'}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#F5F7FA]">
                    {activeWeapon?.name[lang] ?? (isEs ? 'Desarmado' : 'Unarmed')}
                  </span>
                  <span className="font-mono-tabular text-sm font-bold text-amber-400">
                    {!activeWeapon
                      ? '—'
                      : activeWeapon.kind === 'melee'
                        ? '∞'
                        : isReloading
                          ? isEs
                            ? 'REC...'
                            : 'RLD...'
                          : `${magCount} / ${reserveCount}`}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title={isEs ? 'Desequipar (0)' : 'Unequip (0)'}
                    onClick={() => engine.playerManager.selectHotbarSlot(0)}
                    className={`w-8 py-1 rounded text-[11px] font-mono-tabular border cursor-pointer ${
                      !player.equippedWeaponId
                        ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-bold'
                        : 'bg-[#161B23] border-[#28303D] text-[#C7CFD9] hover:bg-[#1E2530]'
                    }`}
                  >
                    0
                  </button>
                  {(['knife', 'pistol', 'shotgun', 'rifle', 'sniper'] as const).map(
                    (wId, idx) => {
                      const wDef = engine.dataManager.getWeapon(wId);
                      const owned = wDef
                        ? engine.inventoryManager.getItemCount(wDef.itemId) > 0
                        : false;
                      const isEq = player.equippedWeaponId === wId;
                      return (
                        <button
                          key={wId}
                          type="button"
                          disabled={!owned}
                          onClick={() => engine.playerManager.selectHotbarSlot(idx + 1)}
                          className={`flex-1 py-1 rounded text-[11px] font-mono-tabular border cursor-pointer ${
                            isEq
                              ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-bold'
                              : owned
                                ? 'bg-[#161B23] border-[#28303D] text-[#C7CFD9] hover:bg-[#1E2530]'
                                : 'bg-[#0B0D10] border-[#1D232C] text-[#4B5563] cursor-not-allowed'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    }
                  )}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#8B94A3] pt-0.5">
                  <span>
                    {engine.inputManager.getBindingLabel('CROUCH')}: {isEs ? 'Agachar' : 'Crouch'}
                  </span>
                  <span>
                    {engine.inputManager.getBindingLabel('JUMP')}: {isEs ? 'Saltar/Trepar' : 'Jump/Vault'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tablet / Mobile Unified Virtual Touch Overlay */}
        {controlProfile !== 'PC_DESKTOP' && !activePanel && !isPaused && !isGameOver && (
          <div className="pointer-events-auto flex items-center justify-between gap-4 px-2 py-1">
            <div className="grid grid-cols-3 gap-1 w-32 rounded-md border border-[#242B35] bg-[#0D1015]/90 p-1.5">
              <div />
              <button
                type="button"
                aria-label="Move Forward"
                onPointerDown={() => holdVirtual('MOVE_FORWARD', true)}
                onPointerUp={() => holdVirtual('MOVE_FORWARD', false)}
                onPointerLeave={() => holdVirtual('MOVE_FORWARD', false)}
                className="p-2 rounded bg-[#161B23] active:bg-amber-600 active:text-[#0B0D10] flex items-center justify-center"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => holdVirtual('MOVE_LEFT', true)}
                onPointerUp={() => holdVirtual('MOVE_LEFT', false)}
                onPointerLeave={() => holdVirtual('MOVE_LEFT', false)}
                className="p-2 rounded bg-[#161B23] active:bg-amber-600 active:text-[#0B0D10] flex items-center justify-center"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Sprint"
                onPointerDown={() => holdVirtual('SPRINT', true)}
                onPointerUp={() => holdVirtual('SPRINT', false)}
                onPointerLeave={() => holdVirtual('SPRINT', false)}
                className="p-2 rounded bg-[#161B23] active:bg-amber-600 active:text-[#0B0D10] text-[9px] font-mono-tabular font-bold"
              >
                RUN
              </button>
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => holdVirtual('MOVE_RIGHT', true)}
                onPointerUp={() => holdVirtual('MOVE_RIGHT', false)}
                onPointerLeave={() => holdVirtual('MOVE_RIGHT', false)}
                className="p-2 rounded bg-[#161B23] active:bg-amber-600 active:text-[#0B0D10] flex items-center justify-center"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Move Backward"
                onPointerDown={() => holdVirtual('MOVE_BACKWARD', true)}
                onPointerUp={() => holdVirtual('MOVE_BACKWARD', false)}
                onPointerLeave={() => holdVirtual('MOVE_BACKWARD', false)}
                className="p-2 rounded bg-[#161B23] active:bg-amber-600 active:text-[#0B0D10] flex items-center justify-center"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <div />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#242B35] bg-[#0D1015]/90 p-2">
              <button
                type="button"
                onClick={() => engine.inputManager.triggerVirtualAction('CROUCH')}
                className={`px-2.5 py-2 rounded text-[11px] font-mono-tabular border cursor-pointer ${
                  player.isCrouching
                    ? 'bg-sky-500 border-sky-400 text-[#0B0D10] font-bold'
                    : 'bg-[#161B23] border-[#28303D] text-[#E6E8EC]'
                }`}
              >
                {isEs ? 'AGACHAR' : 'CROUCH'}
              </button>
              <button
                type="button"
                onClick={() => engine.inputManager.triggerVirtualAction('JUMP')}
                className="px-2.5 py-2 rounded text-[11px] font-mono-tabular bg-[#161B23] border border-[#28303D] text-[#E6E8EC] active:bg-amber-600 cursor-pointer"
              >
                {isEs ? 'SALTAR' : 'JUMP'}
              </button>
              <button
                type="button"
                onClick={() => engine.inputManager.triggerVirtualAction('INTERACT')}
                className="px-2.5 py-2 rounded text-[11px] font-mono-tabular bg-[#161B23] border border-[#28303D] text-[#E6E8EC] active:bg-amber-600 cursor-pointer"
              >
                {isEs ? 'USAR' : 'USE'}
              </button>
              <button
                type="button"
                onClick={() => engine.inputManager.triggerVirtualAction('RELOAD')}
                className="px-2.5 py-2 rounded text-[11px] font-mono-tabular bg-[#161B23] border border-[#28303D] text-[#E6E8EC] active:bg-amber-600 cursor-pointer"
              >
                {isEs ? 'REC' : 'RLD'}
              </button>
              <button
                type="button"
                onClick={() => engine.combatManager.tryPlayerFire(Date.now())}
                className="inline-flex items-center gap-1 px-3 py-2 rounded text-[11px] font-mono-tabular font-bold bg-amber-600 text-[#0B0D10] cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>{isEs ? 'FUEGO' : 'FIRE'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Modular Panel Switcher Dock */}
        <nav
          aria-label={t.shell.modulesTitle}
          className="pointer-events-auto mx-auto px-3 py-2 rounded-md border border-[#242B35]/90 bg-[#0D1015]/90 backdrop-blur-sm flex items-center gap-1.5 overflow-x-auto max-w-full"
        >
          {PANEL_DOCK_ITEMS.map(({ id, icon: Icon, actionKey }) => {
            const isSelected = activePanel === id;
            const shortcut = actionKey ? engine.inputManager.getBindingLabel(actionKey) : null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  engine.audioManager.playUICue('confirm');
                  engine.uiManager.togglePanel(id);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-semibold'
                    : 'bg-[#161B23] border-[#262E3A] text-[#C7CFD9] hover:bg-[#1E2530]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.shell.panels[id]}</span>
                {shortcut && (
                  <span
                    className={`font-mono-tabular text-[10px] px-1 rounded ${
                      isSelected ? 'bg-black/15 text-[#0B0D10]' : 'bg-[#0B0D10] text-[#8B94A3]'
                    }`}
                  >
                    {shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </footer>

      {/* Pause Overlay */}
      {isPaused && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
        >
          <div className="w-full max-w-sm rounded-lg border border-[#28303D] bg-[#13171D] p-6 space-y-5 shadow-2xl">
            <h2 id="pause-title" className="font-display text-3xl font-bold text-[#F5F7FA]">
              {t.shell.pausedTitle}
            </h2>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => engine.gameManager.togglePause()}
                className="px-4 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] text-left cursor-pointer"
              >
                {t.shell.resume}
              </button>
              <button
                type="button"
                onClick={() => {
                  engine.audioManager.playUICue('confirm');
                  onOpenSaveModal();
                }}
                className="px-4 py-2.5 rounded-md border border-[#28303D] bg-[#181D25] hover:bg-[#202733] text-sm font-medium text-[#E6E8EC] text-left cursor-pointer"
              >
                {t.saveLoad.saveTitle}
              </button>
              <button
                type="button"
                onClick={() => {
                  engine.audioManager.playUICue('confirm');
                  onOpenLoadModal();
                }}
                className="px-4 py-2.5 rounded-md border border-[#28303D] bg-[#181D25] hover:bg-[#202733] text-sm font-medium text-[#E6E8EC] text-left cursor-pointer"
              >
                {t.saveLoad.loadTitle}
              </button>
              <button
                type="button"
                onClick={() => {
                  engine.audioManager.playUICue('confirm');
                  onOpenSettings();
                }}
                className="px-4 py-2.5 rounded-md border border-[#28303D] bg-[#181D25] hover:bg-[#202733] text-sm font-medium text-[#E6E8EC] text-left cursor-pointer"
              >
                {t.menu.settings}
              </button>
              <button
                type="button"
                onClick={() => engine.gameManager.returnToMainMenu()}
                className="mt-2 px-4 py-2.5 rounded-md border border-[#28303D] bg-[#0F1318] hover:bg-[#191F27] text-sm font-medium text-[#A3ACB9] text-left cursor-pointer"
              >
                {t.shell.mainMenu}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Modal */}
      {isGameOver && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-lg border border-red-900/60 bg-[#13171D] p-7 space-y-5 shadow-2xl">
            <h2 className="font-display text-4xl font-bold text-red-400">
              {isEs ? 'OPERADOR CAÍDO' : 'OPERATOR DOWN'}
            </h2>
            <p className="text-sm text-[#A3ACB9]">
              {isEs
                ? `Sobreviviste ${dayCount} día(s) en el Estrecho con ${player.kills} bajas.`
                : `Survived ${dayCount} day(s) in the Strait with ${player.kills} eliminations.`}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => engine.gameManager.continueMostRecentGame()}
                className="px-4 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] cursor-pointer"
              >
                {isEs ? 'Cargar último guardado' : 'Load Latest Save'}
              </button>
              <button
                type="button"
                onClick={() => engine.gameManager.returnToMainMenu()}
                className="px-4 py-2.5 rounded-md border border-[#28303D] bg-[#181D25] hover:bg-[#202733] text-sm font-medium text-[#E6E8EC] cursor-pointer"
              >
                {t.shell.mainMenu}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const VitalBar: React.FC<{
  label: string;
  value: number;
  max: number;
  colorClass: string;
}> = ({ label, value, max, colorClass }) => {
  const safeVal = Number.isFinite(value) ? value : 0;
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const pct = Math.max(0, Math.min(100, (safeVal / safeMax) * 100));
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px] font-mono-tabular">
        <span className="text-[#A3ACB9]">{label}</span>
        <span className="text-[#E6E8EC]">{Math.round(safeVal)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1C222B] overflow-hidden">
        <div
          className={`h-full transition-all duration-150 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
