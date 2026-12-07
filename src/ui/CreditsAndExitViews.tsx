import React from 'react';
import { ArrowLeft, Power } from 'lucide-react';
import { EngineSnapshot } from '../engine/useEngine';

export const CreditsView: React.FC<{
  snapshot: EngineSnapshot;
  onBack: () => void;
}> = ({ snapshot, onBack }) => {
  const { engine, t } = snapshot;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#E6E8EC] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-lg border border-[#242B35] bg-[#13171D] p-8 space-y-8">
        <div className="space-y-2 border-b border-[#242B35] pb-6">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-400">
            PROJECT ESTRECHO · v0.1
          </p>
          <h1 className="font-display text-4xl font-bold text-[#F5F7FA]">{t.credits.title}</h1>
          <p className="text-sm text-[#9AA4B2] leading-relaxed">{t.credits.leadText}</p>
        </div>

        <div className="space-y-5">
          {t.credits.sections.map((item) => (
            <div
              key={item.role}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#242B35]/60 last:border-none last:pb-0"
            >
              <span className="text-sm font-semibold text-[#E6E8EC]">{item.role}</span>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">{item.scope}</span>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onBack();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#28303D] bg-[#191F27] hover:bg-[#222A35] text-sm font-medium text-[#E6E8EC] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.credits.backToMenu}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const ExitStandbyView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, t } = snapshot;

  return (
    <div className="min-h-screen bg-[#07090B] text-[#E6E8EC] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg border border-[#242B35] bg-[#11151B] p-8 text-center space-y-5">
        <div className="mx-auto w-11 h-11 rounded-md border border-[#28303D] bg-[#171C24] flex items-center justify-center text-amber-400">
          <Power className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold text-[#F5F7FA]">{t.exit.title}</h1>
          <p className="text-sm text-[#8B94A3] leading-relaxed">{t.exit.description}</p>
        </div>
        <button
          type="button"
          onClick={() => engine.gameManager.rebootToMainMenu()}
          className="px-5 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] cursor-pointer"
        >
          {t.exit.rebootAction}
        </button>
      </div>
    </div>
  );
};
