import React, { useState } from 'react';
import { Download, Plus, Trash2, X } from 'lucide-react';
import { EngineSnapshot } from '../engine/useEngine';

interface LoadSaveModalProps {
  snapshot: EngineSnapshot;
  mode: 'load' | 'save';
  onClose: () => void;
  onRequestNewGame?: () => void;
}

export const LoadSaveModal: React.FC<LoadSaveModalProps> = ({
  snapshot,
  mode,
  onClose,
  onRequestNewGame,
}) => {
  const { engine, t, saveSlots } = snapshot;
  const [newSlotName, setNewSlotName] = useState(
    `${engine.gameManager.getCurrentSessionName()} (${saveSlots.length + 1})`
  );
  const [exportedSlotJson, setExportedSlotJson] = useState<string | null>(null);

  const handleLoad = (slotId: string) => {
    const ok = engine.gameManager.loadGameSlot(slotId);
    if (ok) onClose();
  };

  const handleOverwrite = (slotId: string, name: string) => {
    engine.gameManager.saveCurrentSession(slotId, name);
  };

  const handleSaveNew = (e: React.FormEvent) => {
    e.preventDefault();
    engine.gameManager.saveCurrentSession(null, newSlotName);
    setNewSlotName(`Expedición ${saveSlots.length + 2}`);
  };

  const handleDelete = (slotId: string) => {
    engine.audioManager.playUICue('back');
    engine.saveManager.deleteSlot(slotId);
  };

  const handleExport = (slotId: string) => {
    const json = engine.saveManager.exportSlotJson(slotId);
    if (json) {
      engine.audioManager.playUICue('confirm');
      setExportedSlotJson(json);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(snapshot.settings.language, {
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-load-title"
    >
      <div className="w-full max-w-3xl max-h-[86vh] flex flex-col rounded-lg border border-[#28303D] bg-[#13171D] text-[#E6E8EC] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#242B35]">
          <h2 id="save-load-title" className="font-display text-2xl font-semibold tracking-wide">
            {mode === 'load' ? t.saveLoad.loadTitle : t.saveLoad.saveTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onClose();
            }}
            className="p-2 rounded-md text-[#8B94A3] hover:text-[#E6E8EC] hover:bg-[#1C222B] cursor-pointer"
            aria-label={t.saveLoad.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {mode === 'save' && (
            <form
              onSubmit={handleSaveNew}
              className="flex flex-col sm:flex-row gap-3 pb-5 border-b border-[#242B35]"
            >
              <input
                type="text"
                required
                maxLength={48}
                value={newSlotName}
                onChange={(e) => setNewSlotName(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-md bg-[#0B0D10] border border-[#28303D] text-sm text-[#F3F5F8] focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.saveLoad.saveNewSlotAction}</span>
              </button>
            </form>
          )}

          {saveSlots.length === 0 ? (
            <div className="py-12 px-6 text-center rounded-md border border-dashed border-[#28303D] bg-[#0E1116] space-y-3">
              <p className="text-base font-medium text-[#E6E8EC]">{t.saveLoad.emptyTitle}</p>
              <p className="text-sm text-[#8B94A3] max-w-md mx-auto">
                {t.saveLoad.emptyDescription}
              </p>
              {mode === 'load' && onRequestNewGame && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestNewGame();
                  }}
                  className="mt-2 inline-flex items-center px-4 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] cursor-pointer"
                >
                  {t.saveLoad.createFirstAction}
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0E1116]">
              {saveSlots.map((slot) => (
                <div
                  key={slot.slotId}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 hover:bg-[#151A22] transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#F3F5F8] truncate">
                        {slot.slotName}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B94A3] font-mono-tabular">
                      <span>
                        {t.saveLoad.seedLabel}: {slot.worldSeed}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.saveLoad.dayLabel} {slot.dayCount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{slot.authorityMode}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.saveLoad.updatedLabel}: {formatDate(slot.updatedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {mode === 'load' ? (
                      <button
                        type="button"
                        onClick={() => handleLoad(slot.slotId)}
                        className="px-3.5 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-[#0B0D10] whitespace-nowrap cursor-pointer"
                      >
                        {t.saveLoad.loadAction}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOverwrite(slot.slotId, slot.slotName)}
                        className="px-3.5 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-[#0B0D10] whitespace-nowrap cursor-pointer"
                      >
                        {t.saveLoad.overwriteAction}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleExport(slot.slotId)}
                      title={t.saveLoad.exportAction}
                      aria-label={t.saveLoad.exportAction}
                      className="p-2 rounded-md border border-[#28303D] text-[#A3ACB9] hover:text-[#E6E8EC] hover:bg-[#1E2530] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(slot.slotId)}
                      title={t.saveLoad.deleteAction}
                      aria-label={t.saveLoad.deleteAction}
                      className="p-2 rounded-md border border-[#28303D] text-[#A3ACB9] hover:text-red-400 hover:border-red-500/40 hover:bg-red-950/30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {exportedSlotJson && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-[#8B94A3]">
                <span>SaveGamePayload (JSON)</span>
                <button
                  type="button"
                  onClick={() => setExportedSlotJson(null)}
                  className="text-amber-400 hover:underline cursor-pointer"
                >
                  {t.saveLoad.close}
                </button>
              </div>
              <pre className="max-h-48 overflow-auto p-3 rounded-md bg-[#0B0D10] border border-[#242B35] text-xs font-mono-tabular text-[#B6C0CE]">
                {exportedSlotJson}
              </pre>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end px-6 py-4 border-t border-[#242B35] bg-[#0F1318]">
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('back');
              onClose();
            }}
            className="px-4 py-2 rounded-md border border-[#28303D] text-sm text-[#C7CFD9] hover:bg-[#191F27] cursor-pointer"
          >
            {t.saveLoad.close}
          </button>
        </div>
      </div>
    </div>
  );
};
