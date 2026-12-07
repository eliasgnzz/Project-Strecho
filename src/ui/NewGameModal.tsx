import React, { useState } from 'react';
import { X, RefreshCw } from 'lucide-react';
import { NetworkAuthorityMode } from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';

interface NewGameModalProps {
  snapshot: EngineSnapshot;
  onClose: () => void;
}

function generateRandomSeed(): string {
  const sectors = ['NORTE', 'ESTRECHO', 'CABO', 'FARO', 'MAREA', 'BRUMA'];
  const word = sectors[Math.floor(Math.random() * sectors.length)];
  const code = Math.floor(100 + Math.random() * 900);
  return `${word}-${code}`;
}

export const NewGameModal: React.FC<NewGameModalProps> = ({ snapshot, onClose }) => {
  const { engine, t, saveSlots } = snapshot;
  const [slotName, setSlotName] = useState(`Expedición ${saveSlots.length + 1}`);
  const [worldSeed, setWorldSeed] = useState(generateRandomSeed);
  const [authorityMode, setAuthorityMode] = useState<NetworkAuthorityMode>(
    NetworkAuthorityMode.LOCAL
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    engine.gameManager.startNewGame({
      slotName,
      worldSeed,
      authorityMode,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-game-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-lg border border-[#28303D] bg-[#13171D] text-[#E6E8EC] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#242B35]">
          <h2 id="new-game-title" className="font-display text-2xl font-semibold tracking-wide">
            {t.newGame.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onClose();
            }}
            className="p-2 rounded-md text-[#8B94A3] hover:text-[#E6E8EC] hover:bg-[#1C222B] transition-colors cursor-pointer"
            aria-label={t.newGame.cancel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-[#9AA4B2] leading-relaxed">{t.newGame.description}</p>

          <div className="space-y-1.5">
            <label htmlFor="slot-name" className="block text-xs font-medium text-[#C7CFD9]">
              {t.newGame.slotNameLabel}
            </label>
            <input
              id="slot-name"
              type="text"
              required
              maxLength={48}
              value={slotName}
              onChange={(e) => setSlotName(e.target.value)}
              placeholder={t.newGame.slotNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0D10] border border-[#28303D] text-sm text-[#F3F5F8] focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="world-seed" className="block text-xs font-medium text-[#C7CFD9]">
              {t.newGame.worldSeedLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="world-seed"
                type="text"
                required
                maxLength={32}
                value={worldSeed}
                onChange={(e) => setWorldSeed(e.target.value.toUpperCase())}
                className="flex-1 px-3.5 py-2.5 rounded-md bg-[#0B0D10] border border-[#28303D] text-sm font-mono-tabular text-[#F3F5F8] focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={() => {
                  engine.audioManager.playUICue('hover');
                  setWorldSeed(generateRandomSeed());
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#28303D] bg-[#191F27] hover:bg-[#222A35] text-xs font-medium text-[#D5DCE6] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.newGame.randomizeSeed}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#C7CFD9]">
              {t.newGame.authorityLabel}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {[
                { mode: NetworkAuthorityMode.LOCAL, label: t.newGame.authorityLocal },
                { mode: NetworkAuthorityMode.HOST, label: t.newGame.authorityHost },
                { mode: NetworkAuthorityMode.CLIENT, label: t.newGame.authorityClient },
              ].map((opt) => (
                <button
                  key={opt.mode}
                  type="button"
                  onClick={() => setAuthorityMode(opt.mode)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-md border text-sm text-left transition-colors cursor-pointer ${
                    authorityMode === opt.mode
                      ? 'bg-amber-500/15 border-amber-500/70 text-[#F5F7FA]'
                      : 'bg-[#0B0D10] border-[#242B35] text-[#9AA4B2] hover:border-[#374252]'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="font-mono-tabular text-xs text-[#8B94A3]">{opt.mode}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-[#7D8694]">{t.newGame.authorityHint}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#242B35] bg-[#0F1318]">
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onClose();
            }}
            className="px-4 py-2 rounded-md border border-[#28303D] text-sm text-[#C7CFD9] hover:bg-[#191F27] whitespace-nowrap cursor-pointer"
          >
            {t.newGame.cancel}
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] whitespace-nowrap cursor-pointer"
          >
            {t.newGame.confirmStart}
          </button>
        </div>
      </form>
    </div>
  );
};
