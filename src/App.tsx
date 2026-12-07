/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { EngineLifecycleState } from './engine/types';
import { useEngine } from './engine/useEngine';
import { ArchitectureDocsView } from './ui/ArchitectureDocsView';
import { CreditsView, ExitStandbyView } from './ui/CreditsAndExitViews';
import { InGameShell } from './ui/InGameShell';
import { LoadSaveModal } from './ui/LoadSaveModal';
import { MainMenu } from './ui/MainMenu';
import { NewGameModal } from './ui/NewGameModal';
import { SettingsModal } from './ui/SettingsModal';

type OverlayRoute = 'new_game' | 'load_game' | 'save_game' | 'settings' | null;
type SubViewRoute = 'credits' | 'architecture' | null;

export default function App() {
  const snapshot = useEngine();
  const [overlay, setOverlay] = useState<OverlayRoute>(null);
  const [subView, setSubView] = useState<SubViewRoute>(null);

  if (!snapshot) {
    return (
      <div className="min-h-screen bg-[#0B0D10] text-[#E6E8EC] flex items-center justify-center">
        <p className="text-sm font-mono-tabular text-[#8B94A3]">
          Inicializando núcleo modular de PROJECT ESTRECHO...
        </p>
      </div>
    );
  }

  const { lifecycleState } = snapshot;

  if (lifecycleState === EngineLifecycleState.EXIT_STANDBY) {
    return <ExitStandbyView snapshot={snapshot} />;
  }

  if (subView === 'architecture') {
    return (
      <ArchitectureDocsView
        snapshot={snapshot}
        onBack={() => setSubView(null)}
      />
    );
  }

  if (subView === 'credits') {
    return (
      <CreditsView
        snapshot={snapshot}
        onBack={() => setSubView(null)}
      />
    );
  }

  return (
    <>
      {lifecycleState === EngineLifecycleState.MAIN_MENU ||
      lifecycleState === EngineLifecycleState.BOOTING ? (
        <MainMenu
          snapshot={snapshot}
          onOpenNewGame={() => setOverlay('new_game')}
          onOpenLoadGame={() => setOverlay('load_game')}
          onOpenSettings={() => setOverlay('settings')}
          onOpenCredits={() => setSubView('credits')}
          onOpenArchitecture={() => setSubView('architecture')}
        />
      ) : (
        <InGameShell
          snapshot={snapshot}
          onOpenSaveModal={() => setOverlay('save_game')}
          onOpenLoadModal={() => setOverlay('load_game')}
          onOpenSettings={() => setOverlay('settings')}
          onOpenArchitecture={() => setSubView('architecture')}
        />
      )}

      {overlay === 'new_game' && (
        <NewGameModal
          snapshot={snapshot}
          onClose={() => setOverlay(null)}
        />
      )}

      {(overlay === 'load_game' || overlay === 'save_game') && (
        <LoadSaveModal
          snapshot={snapshot}
          mode={overlay === 'save_game' ? 'save' : 'load'}
          onClose={() => setOverlay(null)}
          onRequestNewGame={() => setOverlay('new_game')}
        />
      )}

      {overlay === 'settings' && (
        <SettingsModal
          snapshot={snapshot}
          onClose={() => setOverlay(null)}
        />
      )}
    </>
  );
}
