import React, { useState } from 'react';
import { EngineSnapshot } from '../engine/useEngine';

const BACKDROP_URL = '/src/assets/images/estrecho_main_backdrop_1796352373459.jpg';

interface MainMenuProps {
  snapshot: EngineSnapshot;
  onOpenNewGame: () => void;
  onOpenLoadGame: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  onOpenArchitecture: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  snapshot,
  onOpenNewGame,
  onOpenLoadGame,
  onOpenSettings,
  onOpenCredits,
  onOpenArchitecture,
}) => {
  const { engine, t, saveSlots } = snapshot;
  const [imgFailed, setImgFailed] = useState(false);
  const latestSlot = saveSlots[0] ?? null;

  const handleContinue = () => {
    if (!latestSlot) return;
    engine.audioManager.playUICue('confirm');
    engine.gameManager.continueMostRecentGame();
  };

  const handleActionHover = () => {
    engine.audioManager.playUICue('hover');
  };

  const handleExit = () => {
    engine.gameManager.exitApplication();
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0D10] text-[#E6E8EC] flex flex-col justify-between">
      {/* Atmospheric Coastal Strait Backdrop with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0F141B] via-[#0B0D10] to-[#12171D]">
        {!imgFailed && (
          <img
            src={BACKDROP_URL}
            alt="Estrecho costero al crepúsculo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/95 via-[#0B0D10]/70 to-[#0B0D10]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/55" />
      </div>

      {/* Main Menu Asymmetric Editorial & Tactical Column */}
      <main className="relative z-10 flex-1 flex items-center px-8 sm:px-14 lg:px-24 py-12">
        <div className="w-full max-w-xl space-y-10">
          <header className="space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400/90">
              {t.menu.edition}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F7FA] leading-[0.95] text-balance">
              PROJECT ESTRECHO
            </h1>
            <p className="text-sm sm:text-base text-[#A3ACB9] max-w-md leading-relaxed">
              {t.menu.subtitle}
            </p>
          </header>

          {/* Primary Menu Navigation */}
          <nav aria-label="Menú principal" className="flex flex-col items-stretch gap-2 max-w-sm">
            <button
              type="button"
              onClick={handleContinue}
              onMouseEnter={handleActionHover}
              disabled={!latestSlot}
              className={`group flex items-center justify-between px-5 py-3.5 rounded-md border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-amber-500 ${
                latestSlot
                  ? 'bg-amber-600 hover:bg-amber-500 border-amber-500/80 text-[#0B0D10] font-semibold cursor-pointer'
                  : 'bg-[#13171D]/70 border-[#242B35] text-[#6B7482] cursor-not-allowed'
              }`}
            >
              <span className="whitespace-nowrap">{t.menu.continueGame}</span>
              <span
                className={`text-xs font-mono-tabular truncate max-w-[160px] ${
                  latestSlot ? 'text-[#0B0D10]/80' : 'text-[#6B7482]'
                }`}
              >
                {latestSlot ? latestSlot.slotName : t.menu.noSaveAvailable}
              </span>
            </button>

            <MenuActionButton
              label={t.menu.newGame}
              onClick={() => {
                engine.audioManager.playUICue('confirm');
                onOpenNewGame();
              }}
              onHover={handleActionHover}
            />

            <MenuActionButton
              label={t.menu.loadGame}
              meta={saveSlots.length > 0 ? `${saveSlots.length}` : undefined}
              onClick={() => {
                engine.audioManager.playUICue('confirm');
                onOpenLoadGame();
              }}
              onHover={handleActionHover}
            />

            <MenuActionButton
              label={t.menu.settings}
              onClick={() => {
                engine.audioManager.playUICue('confirm');
                onOpenSettings();
              }}
              onHover={handleActionHover}
            />

            <div className="my-1.5 border-t border-[#242B35]/80" />

            <MenuActionButton
              label={t.menu.architectureDocs}
              onClick={() => {
                engine.audioManager.playUICue('confirm');
                onOpenArchitecture();
              }}
              onHover={handleActionHover}
            />

            <MenuActionButton
              label={t.menu.credits}
              onClick={() => {
                engine.audioManager.playUICue('confirm');
                onOpenCredits();
              }}
              onHover={handleActionHover}
            />

            <MenuActionButton
              label={t.menu.exit}
              subtle
              onClick={handleExit}
              onHover={handleActionHover}
            />
          </nav>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 px-8 sm:px-14 lg:px-24 py-5 border-t border-[#242B35]/50 flex flex-wrap items-center justify-between gap-4 text-xs text-[#7D8694]">
        <div className="flex items-center gap-3">
          <span>Project Estrecho</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">v1.2.5 / GDB 1.0 / TB 1.0 / AB 1.0 / NB 1.0 / MI 1.0 / AU 1.0 / SIM 1.0 / PR 1.0 / QA 1.0 / SM 1.0 / MDP 1.0 / AI 1.0 / S0 1.0 / WMP 1.0 / S1 1.0 / S2 1.0 / S3 1.0 / S4 1.0</span>
          <span aria-hidden="true">·</span>
          <span>23 Gestores desacoplados</span>
        </div>
        {latestSlot && (
          <div className="flex items-center gap-2 font-mono-tabular">
            <span>{t.menu.lastSlotLabel}:</span>
            <span className="text-[#C7CFD9]">{latestSlot.slotName}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.shell.dayPrefix} {latestSlot.dayCount}
            </span>
          </div>
        )}
      </footer>
    </div>
  );
};

interface MenuActionButtonProps {
  label: string;
  meta?: string;
  subtle?: boolean;
  onClick: () => void;
  onHover: () => void;
}

const MenuActionButton: React.FC<MenuActionButtonProps> = ({
  label,
  meta,
  subtle = false,
  onClick,
  onHover,
}) => (
  <button
    type="button"
    onClick={onClick}
    onMouseEnter={onHover}
    className={`flex items-center justify-between px-5 py-3 rounded-md border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
      subtle
        ? 'bg-[#0F1318]/80 hover:bg-[#191F27] border-[#242B35]/70 text-[#9CA6B5] hover:text-[#E6E8EC]'
        : 'bg-[#13171D]/90 hover:bg-[#1C222B] border-[#262E3A] hover:border-[#3A4658] text-[#E6E8EC] font-medium'
    }`}
  >
    <span className="whitespace-nowrap">{label}</span>
    {meta && (
      <span className="text-xs font-mono-tabular text-[#8B94A3]">{meta}</span>
    )}
  </button>
);
