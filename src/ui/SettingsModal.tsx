import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { InputManager } from '../engine/managers/InputManager';
import {
  ColorblindMode,
  HudScale,
  InputAction,
  QualityPreset,
} from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';

type SettingsTab = 'graphics' | 'audio' | 'controls' | 'language' | 'accessibility';

interface SettingsModalProps {
  snapshot: EngineSnapshot;
  onClose: () => void;
}

const ACTION_LABELS: Record<InputAction, { es: string; en: string }> = {
  PAUSE_MENU: { es: 'Menú de pausa', en: 'Pause Menu' },
  TOGGLE_INVENTORY: { es: 'Abrir Inventario', en: 'Toggle Inventory' },
  TOGGLE_QUESTS: { es: 'Abrir Misiones', en: 'Toggle Quests' },
  TOGGLE_MAP: { es: 'Abrir Mapa', en: 'Toggle Map' },
  TOGGLE_PLAYER_STATUS: { es: 'Estado del Jugador', en: 'Player Status' },
  TOGGLE_BUILDING: { es: 'Modo Construcción', en: 'Building Mode' },
  QUICK_SAVE: { es: 'Guardado Rápido', en: 'Quick Save' },
  INTERACT: { es: 'Interactuar', en: 'Interact' },
  RELOAD: { es: 'Recargar arma', en: 'Reload Weapon' },
  FLASHLIGHT: { es: 'Linterna táctica', en: 'Tactical Flashlight' },
  MOVE_FORWARD: { es: 'Avanzar', en: 'Move Forward' },
  MOVE_BACKWARD: { es: 'Retroceder', en: 'Move Backward' },
  MOVE_LEFT: { es: 'Desplazar Izquierda', en: 'Strafe Left' },
  MOVE_RIGHT: { es: 'Desplazar Derecha', en: 'Strafe Right' },
  SPRINT: { es: 'Esprintar', en: 'Sprint' },
  CROUCH: { es: 'Agacharse', en: 'Crouch' },
  JUMP: { es: 'Saltar / Trepar', en: 'Jump / Vault' },
};

export const SettingsModal: React.FC<SettingsModalProps> = ({ snapshot, onClose }) => {
  const { engine, settings, t } = snapshot;
  const [activeTab, setActiveTab] = useState<SettingsTab>('graphics');
  const [rebindingAction, setRebindingAction] = useState<InputAction | null>(null);

  const tabs: Array<{ id: SettingsTab; label: string }> = [
    { id: 'graphics', label: t.settings.tabs.graphics },
    { id: 'audio', label: t.settings.tabs.audio },
    { id: 'controls', label: t.settings.tabs.controls },
    { id: 'language', label: t.settings.tabs.language },
    { id: 'accessibility', label: t.settings.tabs.accessibility },
  ];

  const handleRebindClick = (action: InputAction) => {
    engine.audioManager.playUICue('confirm');
    setRebindingAction(action);
    engine.inputManager.startRebind(action, () => {
      setRebindingAction(null);
      engine.audioManager.playUICue('save');
    });
  };

  const handleClose = () => {
    engine.inputManager.cancelRebind();
    engine.audioManager.playUICue('back');
    onClose();
  };

  const handleReset = () => {
    engine.inputManager.cancelRebind();
    setRebindingAction(null);
    engine.settingsManager.resetToDefaults();
    engine.audioManager.playUICue('confirm');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-lg border border-[#28303D] bg-[#13171D] text-[#E6E8EC] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#242B35]">
          <h2 id="settings-title" className="font-display text-2xl font-semibold tracking-wide">
            {t.settings.title}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-md text-[#8B94A3] hover:text-[#E6E8EC] hover:bg-[#1C222B] cursor-pointer"
            aria-label={t.settings.saveAndClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-[#242B35] bg-[#0F1318] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                engine.audioManager.playUICue('hover');
                setActiveTab(tab.id);
              }}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-[#8B94A3] hover:text-[#E6E8EC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'graphics' && (
            <div className="space-y-5">
              <SliderRow
                label={t.settings.graphics.resolutionScale}
                valueDisplay={`${Math.round(settings.graphics.resolutionScale * 100)}%`}
                min={0.5}
                max={1.0}
                step={0.05}
                value={settings.graphics.resolutionScale}
                onChange={(val) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    resolutionScale: val,
                  })
                }
              />

              <SegmentedRow<QualityPreset>
                label={t.settings.graphics.shadowQuality}
                value={settings.graphics.shadowQuality}
                options={[
                  { value: 'low', label: t.settings.graphics.presets.low },
                  { value: 'medium', label: t.settings.graphics.presets.medium },
                  { value: 'high', label: t.settings.graphics.presets.high },
                  { value: 'ultra', label: t.settings.graphics.presets.ultra },
                ]}
                onChange={(shadowQuality) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    shadowQuality,
                  })
                }
              />

              <SegmentedRow<QualityPreset>
                label={t.settings.graphics.viewDistance}
                value={settings.graphics.viewDistance}
                options={[
                  { value: 'low', label: t.settings.graphics.presets.low },
                  { value: 'medium', label: t.settings.graphics.presets.medium },
                  { value: 'high', label: t.settings.graphics.presets.high },
                  { value: 'ultra', label: t.settings.graphics.presets.ultra },
                ]}
                onChange={(viewDistance) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    viewDistance,
                  })
                }
              />

              <SegmentedRow<'off' | 'fxaa' | 'taa'>
                label={t.settings.graphics.antiAliasing}
                value={settings.graphics.antiAliasing}
                options={[
                  { value: 'off', label: 'Off' },
                  { value: 'fxaa', label: 'FXAA' },
                  { value: 'taa', label: 'TAA' },
                ]}
                onChange={(antiAliasing) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    antiAliasing,
                  })
                }
              />

              <SegmentedRow<30 | 60 | 120 | 144 | 0>
                label={t.settings.graphics.frameRateLimit}
                value={settings.graphics.frameRateLimit}
                options={[
                  { value: 30, label: '30' },
                  { value: 60, label: '60' },
                  { value: 120, label: '120' },
                  { value: 144, label: '144' },
                  { value: 0, label: t.settings.graphics.unlimited },
                ]}
                onChange={(frameRateLimit) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    frameRateLimit,
                  })
                }
              />

              <SegmentedRow<'windowed' | 'borderless' | 'fullscreen'>
                label={t.settings.graphics.displayMode}
                value={settings.graphics.displayMode}
                options={[
                  { value: 'windowed', label: t.settings.graphics.displayModes.windowed },
                  { value: 'borderless', label: t.settings.graphics.displayModes.borderless },
                  { value: 'fullscreen', label: t.settings.graphics.displayModes.fullscreen },
                ]}
                onChange={(displayMode) =>
                  engine.settingsManager.updateSection('graphics', {
                    ...settings.graphics,
                    displayMode,
                  })
                }
              />
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="space-y-5">
              <ToggleRow
                label={t.settings.audio.muted}
                checked={settings.audio.muted}
                onChange={(muted) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    muted,
                  })
                }
              />

              <SliderRow
                label={t.settings.audio.masterVolume}
                valueDisplay={`${Math.round(settings.audio.masterVolume * 100)}%`}
                min={0}
                max={1}
                step={0.05}
                value={settings.audio.masterVolume}
                onChange={(masterVolume) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    masterVolume,
                  })
                }
              />

              <SliderRow
                label={t.settings.audio.musicVolume}
                valueDisplay={`${Math.round(settings.audio.musicVolume * 100)}%`}
                min={0}
                max={1}
                step={0.05}
                value={settings.audio.musicVolume}
                onChange={(musicVolume) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    musicVolume,
                  })
                }
              />

              <SliderRow
                label={t.settings.audio.sfxVolume}
                valueDisplay={`${Math.round(settings.audio.sfxVolume * 100)}%`}
                min={0}
                max={1}
                step={0.05}
                value={settings.audio.sfxVolume}
                onChange={(sfxVolume) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    sfxVolume,
                  })
                }
              />

              <SliderRow
                label={t.settings.audio.voiceVolume}
                valueDisplay={`${Math.round(settings.audio.voiceVolume * 100)}%`}
                min={0}
                max={1}
                step={0.05}
                value={settings.audio.voiceVolume}
                onChange={(voiceVolume) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    voiceVolume,
                  })
                }
              />

              <SliderRow
                label={t.settings.audio.ambientVolume}
                valueDisplay={`${Math.round(settings.audio.ambientVolume * 100)}%`}
                min={0}
                max={1}
                step={0.05}
                value={settings.audio.ambientVolume}
                onChange={(ambientVolume) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    ambientVolume,
                  })
                }
              />

              <ToggleRow
                label={t.settings.audio.spatialAudio}
                checked={settings.audio.spatialAudio}
                onChange={(spatialAudio) =>
                  engine.settingsManager.updateSection('audio', {
                    ...settings.audio,
                    spatialAudio,
                  })
                }
              />
            </div>
          )}

          {activeTab === 'controls' && (
            <div className="space-y-6">
              <SliderRow
                label={t.settings.controls.mouseSensitivity}
                valueDisplay={settings.controls.mouseSensitivity.toFixed(2)}
                min={0.2}
                max={3.0}
                step={0.05}
                value={settings.controls.mouseSensitivity}
                onChange={(mouseSensitivity) =>
                  engine.settingsManager.updateSection('controls', {
                    ...settings.controls,
                    mouseSensitivity,
                  })
                }
              />

              <ToggleRow
                label={t.settings.controls.invertY}
                checked={settings.controls.invertY}
                onChange={(invertY) =>
                  engine.settingsManager.updateSection('controls', {
                    ...settings.controls,
                    invertY,
                  })
                }
              />

              <div className="space-y-3 pt-2 border-t border-[#242B35]">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#E6E8EC]">
                    {t.settings.controls.bindingsTitle}
                  </h3>
                  <span className="text-xs text-[#8B94A3]">{t.settings.controls.rebindHint}</span>
                </div>

                <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0E1116]">
                  {(Object.keys(settings.controls.bindings) as InputAction[]).map((action) => {
                    const isListening = rebindingAction === action;
                    const keyCode = settings.controls.bindings[action];
                    return (
                      <div
                        key={action}
                        className="flex items-center justify-between px-4 py-2.5 text-sm"
                      >
                        <span className="text-[#C7CFD9]">
                          {ACTION_LABELS[action][settings.language]}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRebindClick(action)}
                          className={`min-w-[112px] px-3 py-1.5 rounded border text-xs font-mono-tabular transition-colors cursor-pointer ${
                            isListening
                              ? 'bg-amber-600 border-amber-500 text-[#0B0D10] font-semibold'
                              : 'bg-[#151A22] border-[#2C3544] text-[#E6E8EC] hover:border-amber-500/70'
                          }`}
                        >
                          {isListening
                            ? t.settings.controls.pressAnyKey
                            : InputManager.formatKeyCode(keyCode)}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'language' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="block text-sm font-medium text-[#E6E8EC]">
                  {t.settings.language.interfaceLanguage}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { code: 'es' as const, label: t.settings.language.spanish },
                    { code: 'en' as const, label: t.settings.language.english },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        engine.audioManager.playUICue('confirm');
                        engine.settingsManager.updateSection('language', lang.code);
                      }}
                      className={`px-4 py-3.5 rounded-md border text-sm font-medium text-left transition-colors cursor-pointer ${
                        settings.language === lang.code
                          ? 'bg-amber-500/15 border-amber-500/80 text-[#F5F7FA]'
                          : 'bg-[#0E1116] border-[#242B35] text-[#9AA4B2] hover:border-[#374252]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#8B94A3]">{t.settings.language.note}</p>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-5">
              <SegmentedRow<HudScale>
                label={t.settings.accessibility.hudScale}
                value={settings.accessibility.hudScale}
                options={[
                  { value: 'small', label: t.settings.accessibility.scales.small },
                  { value: 'normal', label: t.settings.accessibility.scales.normal },
                  { value: 'large', label: t.settings.accessibility.scales.large },
                ]}
                onChange={(hudScale) =>
                  engine.settingsManager.updateSection('accessibility', {
                    ...settings.accessibility,
                    hudScale,
                  })
                }
              />

              <ToggleRow
                label={t.settings.accessibility.highContrast}
                checked={settings.accessibility.highContrast}
                onChange={(highContrast) =>
                  engine.settingsManager.updateSection('accessibility', {
                    ...settings.accessibility,
                    highContrast,
                  })
                }
              />

              <ToggleRow
                label={t.settings.accessibility.reducedMotion}
                checked={settings.accessibility.reducedMotion}
                onChange={(reducedMotion) =>
                  engine.settingsManager.updateSection('accessibility', {
                    ...settings.accessibility,
                    reducedMotion,
                  })
                }
              />

              <ToggleRow
                label={t.settings.accessibility.subtitlesEnabled}
                checked={settings.accessibility.subtitlesEnabled}
                onChange={(subtitlesEnabled) =>
                  engine.settingsManager.updateSection('accessibility', {
                    ...settings.accessibility,
                    subtitlesEnabled,
                  })
                }
              />

              <SegmentedRow<ColorblindMode>
                label={t.settings.accessibility.colorblindMode}
                value={settings.accessibility.colorblindMode}
                options={[
                  { value: 'none', label: t.settings.accessibility.colorblindModes.none },
                  {
                    value: 'protanopia',
                    label: t.settings.accessibility.colorblindModes.protanopia,
                  },
                  {
                    value: 'deuteranopia',
                    label: t.settings.accessibility.colorblindModes.deuteranopia,
                  },
                  {
                    value: 'tritanopia',
                    label: t.settings.accessibility.colorblindModes.tritanopia,
                  },
                ]}
                onChange={(colorblindMode) =>
                  engine.settingsManager.updateSection('accessibility', {
                    ...settings.accessibility,
                    colorblindMode,
                  })
                }
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-[#242B35] bg-[#0F1318]">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#28303D] text-xs font-medium text-[#A3ACB9] hover:text-[#E6E8EC] hover:bg-[#191F27] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.settings.resetDefaults}</span>
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-[#0B0D10] whitespace-nowrap cursor-pointer"
          >
            {t.settings.saveAndClose}
          </button>
        </div>
      </div>
    </div>
  );
};

const SliderRow: React.FC<{
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}> = ({ label, valueDisplay, min, max, step, value, onChange }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
    <span className="text-sm text-[#D5DCE6]">{label}</span>
    <div className="flex items-center gap-4 sm:w-72">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-amber-500 cursor-pointer"
      />
      <span className="w-14 text-right text-xs font-mono-tabular text-[#9AA4B2]">
        {valueDisplay}
      </span>
    </div>
  </div>
);

function SegmentedRow<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
      <span className="text-sm text-[#D5DCE6]">{label}</span>
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
        {options.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              value === opt.value
                ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                : 'text-[#8B94A3] hover:text-[#E6E8EC]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const ToggleRow: React.FC<{
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-1">
    <span className="text-sm text-[#D5DCE6]">{label}</span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors cursor-pointer ${
        checked
          ? 'bg-amber-600 border-amber-500'
          : 'bg-[#0B0D10] border-[#2D3644]'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-[#F5F7FA] transition-transform mt-0.5 ${
          checked ? 'translate-x-5.5' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);
