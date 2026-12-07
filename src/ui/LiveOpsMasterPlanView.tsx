import React, { useState } from 'react';
import {
  Ban,
  CalendarDays,
  Check,
  Compass,
  Gift,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  ANNUAL_LIVE_OPS_CALENDAR,
  ECONOMIC_PHILOSOPHY,
  ECONOMY_PILLARS,
  EXPANSIONS_CATALOG,
  FIVE_YEAR_ROADMAP,
  GAME_EDITIONS,
  LOYALTY_PILLARS,
  MONETIZATION_PROHIBITIONS,
  PASE_DEL_ESTRECHO_TIERS,
  PASE_EXCLUSIVE_MISSIONS,
  PREMIUM_PACKS_CATALOG,
  STORE_CATEGORIES,
  STORE_ITEMS_CATALOG,
  StoreCategoryId,
  WORLD_EVENTS_CATALOG,
} from '../engine/data/liveOpsCatalogs';
import { EngineSnapshot } from '../engine/useEngine';

type MasterPlanSectionTab =
  | 'philosophy'
  | 'store_packs'
  | 'season_pass'
  | 'events_expansions'
  | 'calendar_roadmap';

interface LiveOpsMasterPlanViewProps {
  snapshot: EngineSnapshot;
  mode: 'docs' | 'ingame';
}

export const LiveOpsMasterPlanView: React.FC<LiveOpsMasterPlanViewProps> = ({
  snapshot,
  mode,
}) => {
  const { engine, settings } = snapshot;
  const lang = settings.language;
  const isEs = lang === 'es';

  const [activeTab, setActiveTab] = useState<MasterPlanSectionTab>(
    mode === 'ingame' ? 'events_expansions' : 'philosophy'
  );
  const [selectedCategory, setSelectedCategory] = useState<StoreCategoryId | 'all'>('all');
  const [tierRangeStart, setTierRangeStart] = useState<number>(1);

  const liveOps = engine.liveOpsManager.getState();
  const activeEvent = engine.liveOpsManager.getActiveWorldEvent();
  const playerCredits = engine.playerManager.getState().credits;
  const phil = ECONOMIC_PHILOSOPHY[lang];

  const filteredStoreItems =
    selectedCategory === 'all'
      ? STORE_ITEMS_CATALOG
      : STORE_ITEMS_CATALOG.filter((item) => item.category === selectedCategory);

  const visibleTiers = PASE_DEL_ESTRECHO_TIERS.slice(
    tierRangeStart - 1,
    Math.min(100, tierRangeStart + 19)
  );

  return (
    <div className="space-y-6">
      {/* Compact Live Ops Status & Balance Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-lg border border-[#242B35] bg-[#0E1116]">
        <div>
          <div className="text-xs text-[#8B94A3]">
            {isEs ? 'Evento mundial activo' : 'Active World Event'}
          </div>
          <div className="text-sm font-semibold text-[#F5F7FA] mt-0.5 truncate">
            {activeEvent ? activeEvent.name[lang] : isEs ? 'Ninguno (Clima base)' : 'None (Base weather)'}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#8B94A3]">
            {isEs ? 'Pase del Estrecho' : 'Strait Pass'}
          </div>
          <div className="text-sm font-mono-tabular font-semibold text-amber-400 mt-0.5">
            {isEs ? 'Nivel' : 'Tier'} {liveOps.passLevel} / 100 · {liveOps.passXp} XP
          </div>
        </div>
        <div>
          <div className="text-xs text-[#8B94A3]">
            {isEs ? 'Economía dual' : 'Dual Currency'}
          </div>
          <div className="text-sm font-mono-tabular font-semibold text-[#F5F7FA] mt-0.5">
            {playerCredits} CR · {liveOps.farosBalance} FL
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs text-[#8B94A3]">
              {isEs ? 'Fidelización' : 'Loyalty Streak'}
            </div>
            <div className="text-sm font-mono-tabular font-semibold text-emerald-400 mt-0.5">
              {liveOps.loyaltyStreakDays} {isEs ? 'días' : 'days'} · {liveOps.loyaltyPoints} pts
            </div>
          </div>
          <button
            type="button"
            disabled={liveOps.claimedDailyThisSession}
            onClick={() => engine.liveOpsManager.claimDailyLoyalty()}
            className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              liveOps.claimedDailyThisSession
                ? 'bg-[#1A2029] text-[#6B7482] cursor-default'
                : 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
            }`}
          >
            {liveOps.claimedDailyThisSession
              ? isEs
                ? 'Reclamado'
                : 'Claimed'
              : isEs
                ? 'Reclamar diario'
                : 'Claim Daily'}
          </button>
        </div>
      </div>

      {/* Sub-Navigation across the 12 Sections of Document v1.2.5 */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35] w-fit max-w-full overflow-x-auto">
        {(
          [
            {
              id: 'philosophy',
              label: isEs
                ? '1–3 · 12. Filosofía, Ediciones y Reglas'
                : '1–3 · 12. Philosophy, Editions & Rules',
            },
            {
              id: 'store_packs',
              label: isEs
                ? '4 · 7. Tienda (10) y Packs Justos'
                : '4 · 7. Store (10) & Fair Packs',
            },
            {
              id: 'season_pass',
              label: isEs
                ? '5. Pase del Estrecho (100 Nv.)'
                : '5. Strait Pass (100 Tiers)',
            },
            {
              id: 'events_expansions',
              label: isEs
                ? '6 · 8 · 9. Eventos, Expansiones y Fidelización'
                : '6 · 8 · 9. Events, Expansions & Loyalty',
            },
            {
              id: 'calendar_roadmap',
              label: isEs
                ? '10 · 11. Calendario 12M y Roadmap 5 Años'
                : '10 · 11. 12M Calendar & 5Y Roadmap',
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                : 'text-[#8B94A3] hover:text-[#E6E8EC]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Sections 1, 2, 3, 12 */}
      {activeTab === 'philosophy' && (
        <div className="space-y-8">
          {/* Section 1: Philosophy */}
          <section className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? '1. Filosofía del modelo económico'
                : '1. Economic Model Philosophy'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border border-[#242B35] rounded-lg bg-[#11151B] p-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Experiencia justa' : 'Fair Player Experience'}
                </div>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {phil.fairExperience}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Sostenibilidad financiera' : 'Financial Sustainability'}
                </div>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {phil.financialSustainability}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Límites de la monetización' : 'Monetization Limits'}
                </div>
                <p className="text-xs sm:text-sm text-[#C7CFD9] leading-relaxed">
                  {phil.monetizationLimits}
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#C7CFD9]">
              {phil.principles.map((p, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-md border border-[#242B35] bg-[#0E1116] flex items-start gap-2.5"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 2: Business Model & Editions */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? '2. Modelo de negocio y Ediciones'
                : '2. Business Model & Editions'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {GAME_EDITIONS.map((ed) => (
                <div
                  key={ed.id}
                  className="p-5 rounded-lg border border-[#242B35] bg-[#11151B] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#F5F7FA]">
                        {ed.name[lang]}
                      </h4>
                      <span className="font-mono-tabular text-base font-bold text-amber-400">
                        {ed.priceEur.toFixed(2)} €
                      </span>
                    </div>
                    <p className="text-xs text-[#8B94A3]">{ed.targetAudience[lang]}</p>
                    <ul className="space-y-1.5 text-xs text-[#C7CFD9] pt-2 border-t border-[#1D232C]">
                      {ed.perks[lang].map((perk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-[11px] text-[#8B94A3] pt-2 border-t border-[#1D232C]">
                    {ed.noPayToWinNote[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-2">
                <div className="text-xs font-semibold text-emerald-400">
                  {isEs ? 'Contenido 100% Gratuito Post-Lanzamiento' : '100% Free Post-Launch Content'}
                </div>
                <ul className="space-y-1 text-xs text-[#C7CFD9]">
                  {phil.freeVsPremiumSummary.free.map((item, idx) => (
                    <li key={idx}>· {item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-md border border-[#242B35] bg-[#0E1116] space-y-2">
                <div className="text-xs font-semibold text-amber-400">
                  {isEs ? 'Contenido Premium Opcional (No P2W)' : 'Optional Premium Content (Zero P2W)'}
                </div>
                <ul className="space-y-1 text-xs text-[#C7CFD9]">
                  {phil.freeVsPremiumSummary.premium.map((item, idx) => (
                    <li key={idx}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Game Economy */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? '3. Economía del juego y Mercado Global'
                : '3. Game Economy & Global Market'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ECONOMY_PILLARS.map((ep) => (
                <div
                  key={ep.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#F5F7FA]">
                      {ep.title[lang]}
                    </h4>
                    {ep.currencyTag && (
                      <span className="font-mono-tabular text-xs font-semibold text-amber-400">
                        {ep.currencyTag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#B6C0CE] leading-relaxed">
                    {ep.description[lang]}
                  </p>
                  <div className="text-[11px] text-[#8B94A3] space-y-0.5 pt-1">
                    {ep.safeguards[lang].map((sf, idx) => (
                      <div key={idx}>· {sf}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 12: Anti-P2W Rules */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? '12. Reglas de monetización (Prohibiciones estrictas)'
                : '12. Monetization Rules (Strict Prohibitions)'}
            </h3>
            <div className="divide-y divide-[#242B35] border border-red-900/50 rounded-lg bg-[#11151B]">
              {MONETIZATION_PROHIBITIONS.map((rule) => (
                <div
                  key={rule.id}
                  className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
                >
                  <div className="md:col-span-6 flex items-start gap-2.5 text-sm font-medium text-red-300">
                    <Ban className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>
                      {isEs ? 'PROHIBIDO: ' : 'FORBIDDEN: '}
                      {rule.prohibitedPractice[lang]}
                    </span>
                  </div>
                  <div className="md:col-span-6 text-xs text-[#9AA4B2] leading-relaxed">
                    {rule.technicalEnforcement[lang]}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Sections 4 & 7 */}
      {activeTab === 'store_packs' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
                <Store className="w-5 h-5 text-amber-400" />
                <span>
                  {isEs
                    ? '4. Tienda Oficial (10 Categorías Estéticas)'
                    : '4. Official Store (10 Cosmetic Categories)'}
                </span>
              </h3>
              <span className="text-xs font-mono-tabular text-[#8B94A3]">
                {playerCredits} CR · {liveOps.farosBalance} FL
              </span>
            </div>

            {/* 10-Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35]">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                {isEs ? 'Todas (10)' : 'All (10)'}
              </button>
              {STORE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  {cat.name[lang]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredStoreItems.map((item) => {
                const owned = liveOps.ownedCosmeticIds.has(item.id);
                const catDef = STORE_CATEGORIES.find((c) => c.id === item.category);
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-md border border-[#242B35] bg-[#11151B] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B94A3]">
                        <span>{catDef?.name[lang]}</span>
                        <span className="text-emerald-400">
                          {isEs ? '0 ventaja estadística' : '0 stat advantage'}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#F5F7FA]">
                        {item.name[lang]}
                      </h4>
                      <p className="text-xs text-[#A3ACB9]">{item.description[lang]}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1D232C]">
                      <span className="text-xs font-mono-tabular text-[#9AA4B2]">
                        {item.priceFreeCredits !== null ? `${item.priceFreeCredits} CR` : ''}
                        {item.priceFreeCredits !== null && item.pricePremiumFaros !== null ? ' · ' : ''}
                        {item.pricePremiumFaros !== null ? `${item.pricePremiumFaros} FL` : ''}
                      </span>

                      {owned ? (
                        <span className="text-xs font-semibold text-emerald-400">
                          {isEs ? 'Adquirido' : 'Owned'}
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          {item.priceFreeCredits !== null && (
                            <button
                              type="button"
                              disabled={playerCredits < item.priceFreeCredits}
                              onClick={() => engine.liveOpsManager.purchaseStoreItem(item.id, 'CR')}
                              className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                                playerCredits >= item.priceFreeCredits
                                  ? 'border border-[#2E3847] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC]'
                                  : 'bg-[#0E1116] text-[#4B5563] cursor-not-allowed'
                              }`}
                            >
                              {item.priceFreeCredits} CR
                            </button>
                          )}
                          {item.pricePremiumFaros !== null && (
                            <button
                              type="button"
                              disabled={liveOps.farosBalance < item.pricePremiumFaros}
                              onClick={() => engine.liveOpsManager.purchaseStoreItem(item.id, 'FL')}
                              className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                                liveOps.farosBalance >= item.pricePremiumFaros
                                  ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                                  : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                              }`}
                            >
                              {item.pricePremiumFaros} FL
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 7: Fair Premium Packs */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
              {isEs
                ? '7. Packs Premium, Vehículos Especiales y Armas Conmemorativas'
                : '7. Fair Premium Packs, Special Vehicles & Commemorative Weapons'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PREMIUM_PACKS_CATALOG.map((pack) => (
                <div
                  key={pack.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#0E1116] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#F5F7FA]">{pack.name[lang]}</h4>
                      <span className="text-xs font-mono-tabular text-emerald-400">
                        {isEs ? 'Obtenible jugando' : 'Earnable in-game'}
                      </span>
                    </div>
                    <ul className="text-xs text-[#C7CFD9] space-y-1">
                      {pack.contents[lang].map((line, i) => (
                        <li key={i}>· {line}</li>
                      ))}
                    </ul>
                    <p className="text-xs text-[#8B94A3] pt-1">
                      {pack.statParityGuarantee[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1D232C]">
                    <span className="text-xs font-mono-tabular text-[#8B94A3]">
                      {pack.priceFreeCredits ? `${pack.priceFreeCredits} CR · ` : ''}
                      {pack.pricePremiumFaros} FL
                    </span>
                    <div className="flex items-center gap-1.5">
                      {pack.priceFreeCredits !== null && (
                        <button
                          type="button"
                          disabled={playerCredits < pack.priceFreeCredits}
                          onClick={() => engine.liveOpsManager.acquireFairPack(pack.id, 'CR')}
                          className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                            playerCredits >= pack.priceFreeCredits
                              ? 'border border-[#2E3847] bg-[#161B23] hover:bg-[#1E2530] text-[#E6E8EC]'
                              : 'bg-[#12161C] text-[#4B5563] cursor-not-allowed'
                          }`}
                        >
                          {pack.priceFreeCredits} CR
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={liveOps.farosBalance < pack.pricePremiumFaros}
                        onClick={() => engine.liveOpsManager.acquireFairPack(pack.id, 'FL')}
                        className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                          liveOps.farosBalance >= pack.pricePremiumFaros
                            ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                            : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                        }`}
                      >
                        {pack.pricePremiumFaros} FL
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Section 5 — Pase del Estrecho (100 Tiers) */}
      {activeTab === 'season_pass' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg border border-[#242B35] bg-[#11151B]">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                {isEs ? '5. Pase del Estrecho (100 Niveles)' : '5. Strait Pass (100 Tiers)'}
              </h3>
              <p className="text-xs text-[#9AA4B2]">
                {isEs
                  ? 'Recompensas gratuitas y rama premium cosmética. Sin armas superiores ni ventajas.'
                  : 'Free rewards and cosmetic premium track. Zero superior weapons or gameplay boosts.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => engine.liveOpsManager.grantPassXp(250)}
                className="px-3.5 py-2 rounded border border-[#2E3847] bg-[#161B23] hover:bg-[#1E2530] text-xs font-semibold text-[#E6E8EC] whitespace-nowrap cursor-pointer"
              >
                {isEs ? '+250 XP Pase' : '+250 Pass XP'}
              </button>
              <button
                type="button"
                disabled={liveOps.premiumPassUnlocked || liveOps.farosBalance < 350}
                onClick={() => engine.liveOpsManager.unlockPremiumPassTrack()}
                className={`px-3.5 py-2 rounded text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  liveOps.premiumPassUnlocked
                    ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 cursor-default'
                    : liveOps.farosBalance >= 350
                      ? 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                      : 'bg-[#1A2029] text-[#6B7482] cursor-not-allowed'
                }`}
              >
                {liveOps.premiumPassUnlocked
                  ? isEs
                    ? 'Rama Premium Activa'
                    : 'Premium Track Active'
                  : isEs
                    ? 'Desbloquear Rama Premium (350 FL)'
                    : 'Unlock Premium Track (350 FL)'}
              </button>
            </div>
          </div>

          {/* Exclusive Weekly Pass Missions */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#E6E8EC]">
              {isEs ? 'Misiones exclusivas del Pase' : 'Exclusive Pass Missions'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {PASE_EXCLUSIVE_MISSIONS.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-md border border-[#242B35] bg-[#0E1116] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-amber-400">
                    <span>{isEs ? `Semana ${m.week}` : `Week ${m.week}`}</span>
                    <span>+{m.passXpReward} XP</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{m.title[lang]}</div>
                  <p className="text-xs text-[#9AA4B2]">{m.objective[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 100-Tier Block Selector */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#11151B] border border-[#242B35] w-fit">
            {[1, 21, 41, 61, 81].map((start) => (
              <button
                key={start}
                type="button"
                onClick={() => setTierRangeStart(start)}
                className={`px-3 py-1.5 rounded text-xs font-mono-tabular cursor-pointer ${
                  tierRangeStart === start
                    ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                    : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                }`}
              >
                {isEs ? 'Niveles' : 'Tiers'} {start}–{start + 19}
              </button>
            ))}
          </div>

          <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                <tr>
                  <th className="py-2.5 px-4 font-medium">{isEs ? 'Nivel' : 'Tier'}</th>
                  <th className="py-2.5 px-4 font-medium">XP</th>
                  <th className="py-2.5 px-4 font-medium">{isEs ? 'Recompensa Gratuita' : 'Free Track'}</th>
                  <th className="py-2.5 px-4 font-medium">{isEs ? 'Recompensa Premium (Cosmética)' : 'Premium Track (Cosmetic)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D232C]">
                {visibleTiers.map((tier) => {
                  const unlocked = liveOps.passLevel >= tier.level;
                  return (
                    <tr
                      key={tier.id}
                      className={unlocked ? 'bg-amber-950/15' : 'hover:bg-[#161B23]'}
                    >
                      <td className="py-2.5 px-4 font-mono-tabular font-semibold text-[#F5F7FA]">
                        {tier.level}
                        {unlocked && (
                          <span className="ml-2 text-emerald-400">✓</span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-[#8B94A3]">
                        {tier.xpRequiredTotal}
                      </td>
                      <td className="py-2.5 px-4 text-[#D5DCE6]">{tier.freeReward[lang]}</td>
                      <td className="py-2.5 px-4 text-amber-300">{tier.premiumReward[lang]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: Sections 6, 8, 9 */}
      {activeTab === 'events_expansions' && (
        <div className="space-y-8">
          {/* Section 6: World Events */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>
                  {isEs
                    ? '6. Eventos Mundiales (8 Rotaciones Temporales)'
                    : '6. World Events (8 Seasonal Rotations)'}
                </span>
              </h3>
              {liveOps.activeWorldEventId && (
                <button
                  type="button"
                  onClick={() => engine.liveOpsManager.activateWorldEvent(null)}
                  className="px-3 py-1.5 rounded border border-[#28303D] text-xs text-[#A3ACB9] hover:text-[#E6E8EC] cursor-pointer"
                >
                  {isEs ? 'Desactivar evento activo' : 'Clear active event'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {WORLD_EVENTS_CATALOG.map((ev) => {
                const isActive = liveOps.activeWorldEventId === ev.id;
                return (
                  <div
                    key={ev.id}
                    className={`p-4 rounded-lg border space-y-2.5 ${
                      isActive
                        ? 'border-amber-500/80 bg-amber-950/20'
                        : 'border-[#242B35] bg-[#11151B]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-[#F5F7FA]">{ev.name[lang]}</h4>
                        <div className="text-xs text-[#8B94A3]">
                          {ev.seasonWindow[lang]} · {ev.weatherOverride}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => engine.liveOpsManager.activateWorldEvent(ev.id)}
                        className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-emerald-600 text-[#0B0D10]'
                            : 'bg-amber-600 hover:bg-amber-500 text-[#0B0D10]'
                        }`}
                      >
                        {isActive
                          ? isEs
                            ? 'Activo en mundo'
                            : 'Active'
                          : isEs
                            ? 'Activar evento'
                            : 'Activate'}
                      </button>
                    </div>
                    <ul className="text-xs text-[#C7CFD9] space-y-1">
                      {ev.worldModifiers[lang].map((mod, idx) => (
                        <li key={idx}>· {mod}</li>
                      ))}
                    </ul>
                    <div className="text-[11px] font-medium text-amber-400">
                      {ev.rewardHighlight[lang]}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 8: Expansions */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" />
              <span>
                {isEs
                  ? '8. Expansiones Mayores (Nuevas Zonas e Historias)'
                  : '8. Major Expansions (New Regions & Stories)'}
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXPANSIONS_CATALOG.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#11151B] space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#F5F7FA]">{exp.name[lang]}</h4>
                    <span className="text-xs font-mono-tabular text-amber-400">
                      {exp.releaseWindow[lang]}
                    </span>
                  </div>
                  <p className="text-xs text-[#C7CFD9]">{exp.regionSummary[lang]}</p>
                  <p className="text-xs text-[#9AA4B2]">{exp.narrativeArc[lang]}</p>
                  <div className="text-[11px] text-[#8B94A3] pt-1">
                    {exp.keyMechanics[lang].join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 9: Loyalty System */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-400" />
              <span>
                {isEs
                  ? '9. Sistema de Fidelización (Recompensas por Participación)'
                  : '9. Loyalty System (Participation Rewards)'}
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LOYALTY_PILLARS.map((loy) => (
                <div
                  key={loy.id}
                  className="p-4 rounded-lg border border-[#242B35] bg-[#0E1116] space-y-1.5"
                >
                  <div className="text-sm font-semibold text-[#F5F7FA]">{loy.pillar[lang]}</div>
                  <p className="text-xs text-[#B6C0CE]">{loy.triggerCondition[lang]}</p>
                  <div className="text-xs text-emerald-400">{loy.reward[lang]}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: Sections 10 & 11 */}
      {activeTab === 'calendar_roadmap' && (
        <div className="space-y-8">
          {/* Section 10: 12-Month Calendar */}
          <section className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-400" />
              <span>
                {isEs
                  ? '10. Operaciones en Vivo — Calendario Anual (12 Meses)'
                  : '10. Live Operations — 12-Month Annual Calendar'}
              </span>
            </h3>
            <div className="border border-[#242B35] rounded-lg overflow-hidden bg-[#11151B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#0E1116] border-b border-[#242B35] text-[#8B94A3]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Mes' : 'Month'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Evento Principal' : 'Primary Event'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Actividad Continua' : 'Ongoing Activity'}</th>
                    <th className="py-2.5 px-4 font-medium">{isEs ? 'Estado del Mundo' : 'World State'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D232C]">
                  {ANNUAL_LIVE_OPS_CALENDAR.map((m) => (
                    <tr key={m.id} className="hover:bg-[#161B23]">
                      <td className="py-2.5 px-4 font-mono-tabular font-semibold text-amber-400 whitespace-nowrap">
                        {String(m.monthIndex).padStart(2, '0')} · {m.monthName[lang]}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-[#F5F7FA]">{m.primaryEvent[lang]}</td>
                      <td className="py-2.5 px-4 text-[#C7CFD9]">{m.secondaryActivity[lang]}</td>
                      <td className="py-2.5 px-4 text-[#9AA4B2]">{m.worldStatus[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 11: 5-Year Roadmap */}
          <section className="space-y-4 pt-6 border-t border-[#242B35]">
            <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <span>
                {isEs
                  ? '11. Roadmap Estratégico de Cinco Años'
                  : '11. Five-Year Strategic Roadmap'}
              </span>
            </h3>
            <div className="divide-y divide-[#242B35] border border-[#242B35] rounded-lg bg-[#11151B]">
              {FIVE_YEAR_ROADMAP.map((yr) => (
                <div key={yr.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-sm font-bold text-amber-400">
                      {isEs ? `Año ${yr.yearNumber}` : `Year ${yr.yearNumber}`} · {yr.theme[lang]}
                    </span>
                    <span className="text-xs font-mono-tabular text-[#8B94A3]">
                      {yr.seasons[lang]}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div>
                      <div className="text-[#8B94A3] font-medium">
                        {isEs ? 'Expansión' : 'Expansion'}
                      </div>
                      <div className="text-[#E6E8EC] mt-0.5">{yr.expansion[lang]}</div>
                    </div>
                    <div>
                      <div className="text-[#8B94A3] font-medium">
                        {isEs ? 'Eventos' : 'Events'}
                      </div>
                      <div className="text-[#E6E8EC] mt-0.5">{yr.events[lang]}</div>
                    </div>
                    <div>
                      <div className="text-[#8B94A3] font-medium">
                        {isEs ? 'Nuevas mecánicas' : 'New Mechanics'}
                      </div>
                      <div className="text-[#E6E8EC] mt-0.5">{yr.newMechanics[lang]}</div>
                    </div>
                    <div>
                      <div className="text-[#8B94A3] font-medium">
                        {isEs ? 'Mejoras técnicas' : 'Tech Upgrades'}
                      </div>
                      <div className="text-[#E6E8EC] mt-0.5">{yr.technicalUpgrades[lang]}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
