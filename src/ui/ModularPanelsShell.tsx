import React, { useState } from 'react';
import { Bell, CheckCircle2, Hammer, Shield, ShoppingBag, X } from 'lucide-react';
import { FACTIONS_CATALOG, STORY_LORE_ENTRIES, WORLD_POIS } from '../engine/data/gameCatalogs';
import { UIPanelId } from '../engine/types';
import { EngineSnapshot } from '../engine/useEngine';
import { LiveOpsMasterPlanView } from './LiveOpsMasterPlanView';

interface ModularPanelsShellProps {
  snapshot: EngineSnapshot;
  panelId: UIPanelId;
}

export const ModularPanelsShell: React.FC<ModularPanelsShellProps> = ({
  snapshot,
  panelId,
}) => {
  const { engine, t, notifications, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const title = t.shell.panels[panelId];

  const [invTab, setInvTab] = useState<'bag' | 'craft'>('bag');
  const [questTab, setQuestTab] = useState<'missions' | 'lore'>('missions');

  const handleClose = () => {
    engine.audioManager.playUICue('back');
    engine.uiManager.closePanel();
  };

  return (
    <section
      aria-label={title}
      className="w-full max-w-5xl mx-auto rounded-lg border border-[#2A3342] bg-[#13171D]/95 backdrop-blur-md shadow-2xl overflow-hidden max-h-[78vh] flex flex-col"
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#242B35] bg-[#0F1318] shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-wide text-[#F5F7FA]">
            {title}
          </h2>
          {panelId === 'inventory' && (
            <div className="flex items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
              <button
                type="button"
                onClick={() => setInvTab('bag')}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  invTab === 'bag' ? 'bg-amber-600 text-[#0B0D10] font-semibold' : 'text-[#8B94A3]'
                }`}
              >
                {isEs ? 'Mochila' : 'Backpack'}
              </button>
              <button
                type="button"
                onClick={() => setInvTab('craft')}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  invTab === 'craft'
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3]'
                }`}
              >
                {isEs ? 'Crafteo' : 'Crafting'}
              </button>
            </div>
          )}
          {panelId === 'quests' && (
            <div className="flex items-center gap-1 p-1 rounded-md bg-[#0B0D10] border border-[#242B35]">
              <button
                type="button"
                onClick={() => setQuestTab('missions')}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  questTab === 'missions'
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3]'
                }`}
              >
                {isEs ? 'Misiones' : 'Quests'}
              </button>
              <button
                type="button"
                onClick={() => setQuestTab('lore')}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  questTab === 'lore'
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3]'
                }`}
              >
                {isEs ? 'Historia y Archivos' : 'Story & Lore'}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="p-2 rounded-md text-[#8B94A3] hover:text-[#E6E8EC] hover:bg-[#1C222B] cursor-pointer"
          aria-label={t.saveLoad.close}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="p-6 overflow-y-auto flex-1 space-y-5">
        {panelId === 'inventory' && invTab === 'bag' && (
          <InventoryView snapshot={snapshot} />
        )}
        {panelId === 'inventory' && invTab === 'craft' && (
          <CraftingView snapshot={snapshot} />
        )}

        {panelId === 'quests' && questTab === 'missions' && (
          <QuestsView snapshot={snapshot} />
        )}
        {panelId === 'quests' && questTab === 'lore' && (
          <LoreView snapshot={snapshot} />
        )}

        {panelId === 'map' && <TacticalMapView snapshot={snapshot} />}

        {panelId === 'player_status' && <PlayerStatusView snapshot={snapshot} />}

        {panelId === 'notifications' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#E6E8EC]">
                {isEs ? 'Historial de eventos' : 'Event Log'} ({notifications.length})
              </span>
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={() => engine.uiManager.clearNotifications()}
                  className="px-3 py-1 rounded-md border border-[#28303D] text-xs text-[#A3ACB9] hover:text-[#E6E8EC] cursor-pointer"
                >
                  {isEs ? 'Limpiar' : 'Clear'}
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p className="text-xs text-[#8B94A3] py-6 text-center border border-dashed border-[#242B35] rounded-md">
                {isEs ? 'Sin avisos recientes.' : 'No recent notifications.'}
              </p>
            ) : (
              <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0B0D10]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-semibold text-[#E6E8EC] flex items-center gap-2">
                        <Bell className="w-3.5 h-3.5 text-amber-400" />
                        <span>{n.title}</span>
                      </div>
                      <div className="text-[#9AA4B2]">{n.message}</div>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#6F7887]">
                      {new Date(n.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {panelId === 'dialogue' && <DialogueView snapshot={snapshot} />}

        {panelId === 'trade' && <TradeView snapshot={snapshot} />}

        {panelId === 'building' && <BuildingView snapshot={snapshot} />}

        {panelId === 'liveops' && <LiveOpsMasterPlanView snapshot={snapshot} mode="ingame" />}
      </div>
    </section>
  );
};

const InventoryView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const slots = engine.inventoryManager.getSlots();
  const weight = engine.inventoryManager.getTotalWeightKg();
  const maxWeight = engine.inventoryManager.getMaxWeightKg();
  const player = engine.playerManager.getState();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#9AA4B2]">
        <div className="font-mono-tabular">
          {isEs ? 'Ranuras' : 'Slots'}: {slots.length} / {engine.inventoryManager.getMaxSlots()}
          <span className="mx-2">·</span>
          {isEs ? 'Peso' : 'Weight'}: {weight.toFixed(1)} / {maxWeight} kg
        </div>
        <div className="font-mono-tabular text-amber-400 font-semibold">
          {isEs ? 'Créditos' : 'Credits'}: {player.credits} CR
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {slots.map((slot) => {
          const def = engine.dataManager.getItem(slot.itemId);
          if (!def) return null;
          const isEquipped = def.weaponId && player.equippedWeaponId === def.weaponId;
          const canUse =
            def.category === 'weapon' || def.category === 'medical' || def.category === 'food';

          return (
            <div
              key={`${slot.slotIndex}_${slot.itemId}`}
              className="flex items-center justify-between gap-3 p-3.5 rounded-md border border-[#242B35] bg-[#0E1116]"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#F3F5F8] truncate">
                    {def.name[lang]}
                  </span>
                  <span className="text-xs font-mono-tabular text-amber-400">
                    ×{slot.quantity}
                  </span>
                </div>
                <p className="text-xs text-[#8B94A3] truncate">{def.description[lang]}</p>
                <div className="text-[11px] font-mono-tabular text-[#6F7887]">
                  {(def.weightKg * slot.quantity).toFixed(2)} kg · {def.baseValue} CR
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {canUse && (
                  <button
                    type="button"
                    disabled={Boolean(isEquipped)}
                    onClick={() => {
                      engine.audioManager.playUICue('confirm');
                      engine.playerManager.useInventoryItem(def.id);
                    }}
                    className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      isEquipped
                        ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 cursor-default'
                        : 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                    }`}
                  >
                    {def.category === 'weapon'
                      ? isEquipped
                        ? isEs
                          ? 'Equipada'
                          : 'Equipped'
                        : isEs
                          ? 'Equipar'
                          : 'Equip'
                      : isEs
                        ? 'Usar'
                        : 'Use'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CraftingView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const player = engine.playerManager.getState();
  const nearCampfire = engine.buildingManager.isNearCampfire(player.x, player.y);
  const recipes = engine.dataManager.getAllRecipes();

  return (
    <div className="space-y-4">
      <div className="text-xs text-[#9AA4B2]">
        {nearCampfire
          ? isEs
            ? 'Fogata cercana detectada: recetas de cocina habilitadas.'
            : 'Nearby campfire detected: cooking recipes enabled.'
          : isEs
            ? 'Algunas recetas requieren estar cerca de una Fogata de Campaña.'
            : 'Some recipes require standing near a Campfire.'}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {recipes.map((r) => {
          const outDef = engine.dataManager.getItem(r.outputItemId);
          if (!outDef) return null;
          const canCraft = engine.factionManager.canCraftRecipe(r.id, nearCampfire);

          return (
            <div
              key={r.id}
              className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[#F3F5F8]">
                  {outDef.name[lang]} <span className="font-mono-tabular text-amber-400">×{r.outputQuantity}</span>
                </div>
                <div className="text-xs text-[#8B94A3] space-y-0.5">
                  {r.ingredients.map((ing) => {
                    const ingDef = engine.dataManager.getItem(ing.itemId);
                    const have = engine.inventoryManager.getItemCount(ing.itemId);
                    return (
                      <div key={ing.itemId} className="font-mono-tabular">
                        {ingDef?.name[lang]}: {have}/{ing.quantity}
                      </div>
                    );
                  })}
                  {r.requiresCampfire && (
                    <div className="text-amber-400/90">
                      {isEs ? 'Requiere fogata' : 'Requires campfire'}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={!canCraft}
                onClick={() => {
                  if (engine.factionManager.craftRecipe(r.id, nearCampfire)) {
                    engine.audioManager.playGameplaySfx('build');
                  }
                }}
                className={`px-3.5 py-2 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  canCraft
                    ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                    : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                }`}
              >
                {isEs ? 'Fabricar' : 'Craft'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const QuestsView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const quests = engine.questManager.getQuests();
  const trackedId = engine.questManager.getTrackedQuest()?.id;

  return (
    <div className="space-y-3">
      {quests.map((q) => {
        const isDone = q.status === 'COMPLETED';
        const isTracked = trackedId === q.id;
        return (
          <div
            key={q.id}
            className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  <h3 className="text-base font-semibold text-[#F5F7FA]">{q.title[lang]}</h3>
                </div>
                <p className="text-xs text-[#9AA4B2] leading-relaxed">{q.description[lang]}</p>
              </div>
              {!isDone && (
                <button
                  type="button"
                  onClick={() => {
                    engine.audioManager.playUICue('confirm');
                    engine.questManager.setTrackedQuest(q.id);
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                    isTracked
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'border border-[#28303D] text-[#C7CFD9] hover:bg-[#191F27]'
                  }`}
                >
                  {isTracked
                    ? isEs
                      ? 'Activa en HUD'
                      : 'Tracked'
                    : isEs
                      ? 'Seguir'
                      : 'Track'}
                </button>
              )}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#1D232C]">
              {q.objectives.map((obj) => (
                <div
                  key={obj.id}
                  className="flex items-center justify-between text-xs font-mono-tabular"
                >
                  <span
                    className={
                      obj.currentCount >= obj.targetCount
                        ? 'text-emerald-400 line-through'
                        : 'text-[#D5DCE6]'
                    }
                  >
                    {obj.label[lang]}
                  </span>
                  <span className="text-[#8B94A3]">
                    {obj.currentCount} / {obj.targetCount}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-mono-tabular text-amber-400/90">
              {isEs ? 'Recompensa' : 'Reward'}: +{q.xpReward} XP · +{q.creditReward} CR
            </div>
          </div>
        );
      })}
    </div>
  );
};

const LoreView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const unlocked = engine.questManager.getUnlockedLoreIds();

  return (
    <div className="space-y-3">
      {STORY_LORE_ENTRIES.map((entry) => {
        const isUnlocked = unlocked.has(entry.id);
        return (
          <div
            key={entry.id}
            className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-2"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#F5F7FA]">{entry.title[lang]}</span>
              <span className="font-mono-tabular text-[#8B94A3]">{entry.author}</span>
            </div>
            <p className="text-xs text-[#A3ACB9] leading-relaxed">
              {isUnlocked
                ? entry.content[lang]
                : isEs
                  ? 'Archivo encriptado. Explora sectores clave del mapa para descifrar este registro.'
                  : 'Encrypted log. Explore key map sectors to decrypt this record.'}
            </p>
          </div>
        );
      })}
    </div>
  );
};

const TacticalMapView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const player = engine.playerManager.getState();
  const discovered = engine.worldManager.getDiscoveredPoiIds();
  const tracked = engine.questManager.getTrackedQuest();

  const scale = 100 / 3200;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 aspect-square w-full max-w-[440px] mx-auto rounded-md border border-[#28303D] bg-[#131C18] relative overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Coastal water strip */}
          <path d="M0,0 L13,0 Q16,50 11,100 L0,100 Z" fill="#0D1D2B" />

          {/* Road network */}
          <polyline
            points="22.5,74.4 35,52.5 57.8,41.2 77.5,24.4"
            fill="none"
            stroke="#36404D"
            strokeWidth="1.2"
          />
          <polyline
            points="35,52.5 26.2,19.4"
            fill="none"
            stroke="#36404D"
            strokeWidth="1.0"
          />
          <polyline
            points="57.8,41.2 64.1,67.2"
            fill="none"
            stroke="#36404D"
            strokeWidth="1.0"
          />

          {/* POIs */}
          {WORLD_POIS.map((poi) => {
            const px = poi.x * scale;
            const py = poi.y * scale;
            const isKnown = discovered.has(poi.id);
            const isQuestTarget = tracked?.waypointPoiId === poi.id;
            return (
              <g key={poi.id}>
                <circle
                  cx={px}
                  cy={py}
                  r={isQuestTarget ? 4.2 : 2.6}
                  fill={isQuestTarget ? 'rgba(245,158,11,0.22)' : 'none'}
                  stroke={isQuestTarget ? '#F59E0B' : isKnown ? '#38BDF8' : '#4B5563'}
                  strokeWidth="0.6"
                />
                <circle
                  cx={px}
                  cy={py}
                  r="1.3"
                  fill={isKnown ? '#E6E8EC' : '#64748B'}
                />
                <text
                  x={px}
                  y={py - 3.5}
                  textAnchor="middle"
                  fontSize="2.7"
                  fill={isKnown ? '#E6E8EC' : '#7D8694'}
                >
                  {poi.name[lang]}
                </text>
              </g>
            );
          })}

          {/* Vehicles */}
          {engine.vehicleManager.getVehicles().map((v) => {
            const vx = Number.isFinite(v.x) ? v.x * scale - 1.1 : 0;
            const vy = Number.isFinite(v.y) ? v.y * scale - 1.1 : 0;
            return (
              <rect
                key={v.id}
                x={vx}
                y={vy}
                width="2.2"
                height="2.2"
                fill="#10B981"
              />
            );
          })}

          {/* Player Marker */}
          <circle
            cx={(Number.isFinite(player.x) ? player.x : 720) * scale}
            cy={(Number.isFinite(player.y) ? player.y : 2380) * scale}
            r="2.0"
            fill="#F59E0B"
            stroke="#0B0D10"
            strokeWidth="0.6"
          />
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="text-xs font-mono-tabular text-[#9AA4B2]">
          {isEs ? 'Posición actual' : 'Current Position'}: X{' '}
          {Math.round(Number.isFinite(player.x) ? player.x : 720)} · Y{' '}
          {Math.round(Number.isFinite(player.y) ? player.y : 2380)}
        </div>
        <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0E1116]">
          {WORLD_POIS.map((poi) => {
            const isKnown = discovered.has(poi.id);
            return (
              <div key={poi.id} className="px-4 py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-medium text-[#E6E8EC]">{poi.name[lang]}</div>
                  <div className="text-[#7D8694]">{poi.subtitle[lang]}</div>
                </div>
                <span
                  className={`font-mono-tabular ${
                    isKnown ? 'text-emerald-400' : 'text-[#6B7482]'
                  }`}
                >
                  {isKnown ? (isEs ? 'Explorado' : 'Discovered') : isEs ? 'Sin explorar' : 'Unknown'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const PlayerStatusView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const player = engine.playerManager.getState();
  const reps = engine.factionManager.getAllReputations();
  const safe = (v: number, fb = 0) => (Number.isFinite(v) ? v : fb);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4 p-4 rounded-md border border-[#242B35] bg-[#0E1116]">
        <h3 className="text-sm font-semibold text-[#F5F7FA]">
          {isEs ? 'Perfil del Operador' : 'Operator Profile'}
        </h3>
        <div className="grid grid-cols-2 gap-3 text-xs font-mono-tabular">
          <div className="text-[#9AA4B2]">{isEs ? 'Nivel' : 'Level'}: <span className="text-[#F5F7FA]">{safe(player.level, 1)}</span></div>
          <div className="text-[#9AA4B2]">XP: <span className="text-[#F5F7FA]">{safe(player.xp)} / {safe(player.level, 1) * 120}</span></div>
          <div className="text-[#9AA4B2]">{isEs ? 'Bajas' : 'Eliminations'}: <span className="text-[#F5F7FA]">{safe(player.kills)}</span></div>
          <div className="text-[#9AA4B2]">{isEs ? 'Distancia' : 'Distance'}: <span className="text-[#F5F7FA]">{Math.round(safe(player.distanceMeters))} m</span></div>
          <div className="text-[#9AA4B2]">{isEs ? 'Salud' : 'Health'}: <span className="text-emerald-400">{Math.round(safe(player.health, 100))} / {safe(player.maxHealth, 100)}</span></div>
          <div className="text-[#9AA4B2]">{isEs ? 'Infección' : 'Infection'}: <span className="text-amber-400">{Math.round(safe(player.infectionExposure))}%</span></div>
        </div>
      </div>

      <div className="space-y-3 p-4 rounded-md border border-[#242B35] bg-[#0E1116]">
        <h3 className="text-sm font-semibold text-[#F5F7FA] flex items-center gap-2">
          <Shield className="w-4 h-4 text-amber-400" />
          <span>{isEs ? 'Relaciones con Facciones' : 'Faction Standing'}</span>
        </h3>
        {(['hermandad', 'guardia', 'cartel'] as const).map((fId) => {
          const def = FACTIONS_CATALOG[fId];
          const val = reps[fId];
          return (
            <div key={fId} className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#E6E8EC]">{def.name[lang]}</span>
                <span className="font-mono-tabular text-[#9AA4B2]">{val > 0 ? `+${val}` : val}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#1C222B] overflow-hidden">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${((val + 100) / 200) * 100}%`,
                    backgroundColor: def.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DialogueView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const npcId = engine.uiManager.getActiveNpcId() ?? 'npc_elena';
  const npc = engine.worldManager.getNpcs().find((n) => n.id === npcId) ?? engine.worldManager.getNpcs()[0];
  if (!npc) return null;

  const lines: Record<string, Record<'es' | 'en', string>> = {
    npc_elena: {
      es: 'La niebla sigue trayendo esporas hacia el Pueblo Pesquero. Mantén abastecidas tus vendas, cocina carne en nuestra fogata y ayúdanos a reactivar la baliza del Cabo Negro.',
      en: 'Fog keeps carrying spores toward the Fishing Town. Stock bandages, cook meat at our campfire, and help us reactivate the Black Cape beacon.',
    },
    npc_kael: {
      es: 'Tengo munición 9mm, cartuchos de escopeta y bidones de combustible. Trae chatarra del pueblo o del puente y haremos trato.',
      en: 'I have 9mm rounds, shotgun shells, and fuel jerrycans. Bring scrap from the town or bridge and we will trade.',
    },
    npc_varga: {
      es: 'El Búnker Norte aguanta gracias a la Guardia, pero el Cartel controla el Puente del Estrecho. Si despejas esa ruta, te suministraremos armamento pesado.',
      en: 'North Bunker holds thanks to the Guard, but the Cartel controls Strait Bridge. Clear that route and we will authorize heavy weapons.',
    },
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="text-lg font-semibold text-[#F5F7FA]">{npc.name}</div>
        <div className="text-xs text-amber-400">{npc.role[lang]}</div>
      </div>

      <p className="p-4 rounded-md border border-[#242B35] bg-[#0B0D10] text-sm text-[#D5DCE6] leading-relaxed">
        “{lines[npc.id]?.[lang]}”
      </p>

      <div className="flex flex-wrap items-center gap-3">
        {npc.canTrade && (
          <button
            type="button"
            onClick={() => {
              engine.audioManager.playUICue('confirm');
              engine.uiManager.openNpcTrade(npc.id);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-[#0B0D10] cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{isEs ? 'Abrir comercio' : 'Open Trade'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            engine.audioManager.playUICue('back');
            engine.uiManager.closePanel();
          }}
          className="px-4 py-2 rounded-md border border-[#28303D] text-xs font-medium text-[#C7CFD9] hover:bg-[#191F27] cursor-pointer"
        >
          {isEs ? 'Finalizar conversación' : 'End Conversation'}
        </button>
      </div>
    </div>
  );
};

const TradeView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const npcId = engine.uiManager.getActiveNpcId() ?? 'npc_kael';
  const npc =
    engine.worldManager.getNpcs().find((n) => n.id === npcId) ??
    engine.worldManager.getNpcs()[1] ??
    engine.worldManager.getNpcs()[0];
  if (!npc) return null;

  const vendorStock = engine.factionManager.getVendorStock(npc.id);
  const playerSlots = engine.inventoryManager.getSlots();
  const credits = engine.playerManager.getState().credits;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs border-b border-[#242B35] pb-3">
        <span className="font-medium text-[#E6E8EC]">
          {npc.name} · {npc.role[lang]}
        </span>
        <span className="font-mono-tabular text-amber-400 font-semibold">
          {isEs ? 'Tus Créditos' : 'Your Credits'}: {credits} CR
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9AA4B2]">
            {isEs ? 'Inventario del Comerciante' : 'Vendor Stock'}
          </h3>
          <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0B0D10]">
            {vendorStock.map((entry) => {
              const def = engine.dataManager.getItem(entry.itemId);
              if (!def || entry.stock <= 0) return null;
              const price = engine.factionManager.getBuyPrice(entry.itemId, npc.factionId);
              const canAfford = credits >= price;
              return (
                <div
                  key={entry.itemId}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-medium text-[#E6E8EC]">
                      {def.name[lang]} <span className="font-mono-tabular text-[#7D8694]">({entry.stock})</span>
                    </div>
                    <div className="font-mono-tabular text-amber-400">{price} CR</div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      if (engine.factionManager.buyFromVendor(npc.id, npc.factionId, entry.itemId)) {
                        engine.audioManager.playGameplaySfx('loot');
                      }
                    }}
                    className={`px-3 py-1 rounded font-semibold cursor-pointer ${
                      canAfford
                        ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                        : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                    }`}
                  >
                    {isEs ? 'Comprar' : 'Buy'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9AA4B2]">
            {isEs ? 'Vender de tu mochila' : 'Sell from Backpack'}
          </h3>
          <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-md bg-[#0B0D10] max-h-72 overflow-y-auto">
            {playerSlots.map((slot) => {
              const def = engine.dataManager.getItem(slot.itemId);
              if (!def) return null;
              const sellPrice = engine.factionManager.getSellPrice(slot.itemId, npc.factionId);
              return (
                <div
                  key={`${slot.slotIndex}_${slot.itemId}`}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-medium text-[#E6E8EC]">
                      {def.name[lang]} <span className="font-mono-tabular text-[#7D8694]">×{slot.quantity}</span>
                    </div>
                    <div className="font-mono-tabular text-emerald-400">+{sellPrice} CR</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (engine.factionManager.sellToVendor(npc.factionId, slot.itemId)) {
                        engine.audioManager.playGameplaySfx('loot');
                      }
                    }}
                    className="px-3 py-1 rounded border border-[#28303D] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC] cursor-pointer"
                  >
                    {isEs ? 'Vender 1' : 'Sell 1'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const BuildingView: React.FC<{ snapshot: EngineSnapshot }> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';
  const blueprints = engine.dataManager.getAllBlueprints();

  return (
    <div className="space-y-4">
      <p className="text-xs text-[#9AA4B2]">
        {isEs
          ? 'Selecciona un plano para entrar en modo de colocación sobre el mapa. Haz clic izquierdo en el terreno para construir.'
          : 'Select a blueprint to enter placement mode on the world canvas. Left-click terrain to build.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {blueprints.map((bp) => {
          const canAfford = engine.buildingManager.canAffordBlueprint(bp.id);
          return (
            <div
              key={bp.id}
              className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[#F5F7FA]">{bp.name[lang]}</div>
                <p className="text-xs text-[#8B94A3]">{bp.description[lang]}</p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono-tabular text-[#C7CFD9]">
                  {bp.cost.map((c) => {
                    const item = engine.dataManager.getItem(c.itemId);
                    const have = engine.inventoryManager.getItemCount(c.itemId);
                    return (
                      <span key={c.itemId} className={have >= c.quantity ? 'text-emerald-400' : 'text-red-400'}>
                        {item?.name[lang]} {have}/{c.quantity}
                      </span>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={!canAfford}
                onClick={() => {
                  engine.buildingManager.setActiveBlueprintId(bp.id);
                  engine.uiManager.closePanel();
                  engine.audioManager.playUICue('confirm');
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  canAfford
                    ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                    : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                }`}
              >
                <Hammer className="w-3.5 h-3.5" />
                <span>{isEs ? 'Colocar' : 'Place'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
