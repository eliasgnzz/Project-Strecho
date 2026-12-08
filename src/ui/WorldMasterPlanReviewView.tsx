import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Grid3X3,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  OFFICIAL_WMP_MAP_ASSET,
  WMP_OFFICIAL_CHARTER,
  WMPR_DOCUMENT_CONTROL,
  WMPR_FINAL_VERDICT,
  WMPR_MAP_PINS,
  WMPR_MINOR_ADJUSTMENTS,
  WMPR_PARTS,
  WMPR_SPECIFIC_ANALYSES,
  WORLD_MASTER_PLAN_REVIEW_ITEMS,
  WorldReviewPriority,
  WorldReviewRating,
} from '../docs/worldMasterPlanReview';
import {
  computeKernelStreamPlan,
  getPlatformBudget,
  PlatformProfileId,
} from '../engine/kernel';
import { EngineSnapshot } from '../engine/useEngine';

interface WorldMasterPlanReviewViewProps {
  snapshot: EngineSnapshot;
}

type WmprSubView =
  | 'interactive_map'
  | 'audit_50'
  | 'specific_19'
  | 'verdict_adjustments'
  | 'charter_wmp';

const RATING_STYLE: Record<WorldReviewRating, string> = {
  Excelente: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
  'Muy bueno': 'bg-sky-500/15 border-sky-500/40 text-sky-300',
  Bueno: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
  Mejorable: 'bg-orange-500/15 border-orange-500/40 text-orange-300',
  Crítico: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
};

const PRIORITY_STYLE: Record<WorldReviewPriority, string> = {
  Crítica: 'text-rose-300',
  Alta: 'text-amber-300',
  Media: 'text-sky-300',
  Baja: 'text-[#8B94A3]',
};

export const WorldMasterPlanReviewView: React.FC<WorldMasterPlanReviewViewProps> = ({
  snapshot,
}) => {
  const isEs = snapshot.settings.language === 'es';
  const [subView, setSubView] = useState<WmprSubView>('interactive_map');
  const [selectedItemNum, setSelectedItemNum] = useState<number>(1);
  const [ratingFilter, setRatingFilter] = useState<'ALL' | WorldReviewRating>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(true);
  const [showPinsOverlay, setShowPinsOverlay] = useState<boolean>(true);
  const [selectedPinId, setSelectedPinId] = useState<string>('pin_puerto_bahia');
  const [simProfile, setSimProfile] = useState<PlatformProfileId>('MOBILE_6GB');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return WORLD_MASTER_PLAN_REVIEW_ITEMS.filter((item) => {
      if (ratingFilter !== 'ALL' && item.status !== ratingFilter) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.code.toLowerCase().includes(normalizedQuery) ||
        item.technicalJustification.toLowerCase().includes(normalizedQuery) ||
        item.recommendation.toLowerCase().includes(normalizedQuery) ||
        item.bibleRelations.some((b) => b.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [ratingFilter, normalizedQuery]);

  const filteredAnalyses = useMemo(() => {
    if (!normalizedQuery) return WMPR_SPECIFIC_ANALYSES;
    return WMPR_SPECIFIC_ANALYSES.filter(
      (a) =>
        a.axis.toLowerCase().includes(normalizedQuery) ||
        a.diagnosis.toLowerCase().includes(normalizedQuery) ||
        a.tacticalRecommendation.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeItem =
    filteredItems.find((i) => i.number === selectedItemNum) ??
    filteredItems[0] ??
    WORLD_MASTER_PLAN_REVIEW_ITEMS[0];

  const activeItemIdx = filteredItems.findIndex((i) => i.number === activeItem.number);

  const selectedPin =
    WMPR_MAP_PINS.find((p) => p.id === selectedPinId) ?? WMPR_MAP_PINS[0];

  const pinStreamPlan = computeKernelStreamPlan(
    selectedPin.worldX,
    selectedPin.worldZ,
    simProfile
  );
  const simBudget = getPlatformBudget(simProfile);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#8B94A3]">
              <span className="text-amber-300 font-semibold">
                {WMPR_DOCUMENT_CONTROL.code} · {WMP_OFFICIAL_CHARTER.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300 font-semibold">
                {WMPR_FINAL_VERDICT.verdict}
              </span>
              <span aria-hidden="true">·</span>
              <span>{WMPR_DOCUMENT_CONTROL.date}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FA]">
              {WMPR_DOCUMENT_CONTROL.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#A9B3C2] leading-relaxed">
              {WMPR_DOCUMENT_CONTROL.executiveOverview}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 font-mono-tabular">
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Apartados</div>
              <div className="text-lg font-bold text-amber-300">50 / 50</div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Críticos</div>
              <div className="text-lg font-bold text-emerald-300">
                {WMPR_FINAL_VERDICT.summaryScores.critico} (Cero)
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">Excel. / M.Bueno</div>
              <div className="text-lg font-bold text-sky-300">
                {WMPR_FINAL_VERDICT.summaryScores.excelente +
                  WMPR_FINAL_VERDICT.summaryScores.muyBueno}{' '}
                / 50
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
              <div className="text-[11px] text-[#8B94A3]">WMP 1.0</div>
              <div className="text-lg font-bold text-emerald-300">CERTIFICADO</div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#C7CFD9] bg-[#0B0D10] p-3.5 rounded border border-[#242B35] leading-relaxed">
          {WMPR_DOCUMENT_CONTROL.canonComplianceStatement}
        </p>

        {/* Sub-navigation & Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#0B0D10] border border-[#242B35]">
            {[
              {
                id: 'interactive_map' as const,
                icon: Compass,
                label: isEs ? 'Mapa Oficial y Rejilla 400×400m' : 'Official Map & 400×400m Grid',
              },
              {
                id: 'audit_50' as const,
                icon: Layers,
                label: isEs ? 'Revisión 50 Apartados' : '50-Item Audit',
              },
              {
                id: 'specific_19' as const,
                icon: SlidersHorizontal,
                label: isEs ? 'Análisis Específico (19)' : 'Specific Analyses (19)',
              },
              {
                id: 'verdict_adjustments' as const,
                icon: CheckCircle2,
                label: isEs ? 'Dictamen y 6 Ajustes' : 'Verdict & 6 Adjustments',
              },
              {
                id: 'charter_wmp' as const,
                icon: FileCheck2,
                label: isEs ? 'World Master Plan 1.0' : 'World Master Plan 1.0',
              },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubView(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    subView === tab.id
                      ? 'bg-amber-600 text-[#0B0D10] font-semibold'
                      : 'text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {(subView === 'audit_50' || subView === 'specific_19') && (
            <div className="relative min-w-[240px] flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-[#8B94A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEs ? 'Buscar apartado, región o Biblia...' : 'Search item, region or Bible...'}
                className="w-full pl-8 pr-3 py-1.5 rounded border border-[#242B35] bg-[#0B0D10] text-xs text-[#E6E8EC] placeholder-[#6B7482] focus:outline-none focus:border-amber-500"
              />
            </div>
          )}
        </div>
      </section>

      {/* SUBVIEW 1: INTERACTIVE OFFICIAL MAP & 400x400M GRID INSPECTOR */}
      {subView === 'interactive_map' && (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8 rounded-md border border-[#242B35] bg-[#11151B] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F5F7FA]">
                  Plano Oficial Certificado — World Master Plan 1.0 (PE-WMP-1.0)
                </h3>
                <p className="text-xs text-[#8B94A3]">
                  Selecciona cualquier nodo estratégico para inspeccionar su cuadrante 400×400 m, facción canónica y ajuste menor asociado.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowGridOverlay((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer ${
                    showGridOverlay
                      ? 'bg-amber-600/20 border-amber-500/60 text-amber-300'
                      : 'bg-[#0B0D10] border-[#242B35] text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                  <span>Rejilla 400×400 m</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPinsOverlay((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer ${
                    showPinsOverlay
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-[#0B0D10] border-[#242B35] text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Nodos ({WMPR_MAP_PINS.length})</span>
                </button>
              </div>
            </div>

            <div className="relative rounded border border-[#242B35] overflow-hidden bg-[#07090C]">
              <img
                src={OFFICIAL_WMP_MAP_ASSET}
                alt="Plano Oficial World Master Plan 1.0 de PROJECT ESTRECHO"
                className="w-full h-auto block select-none"
              />

              {/* Optional 8x8 400x400m streaming grid overlay */}
              {showGridOverlay && (
                <div className="absolute inset-0 pointer-events-none grid grid-cols-8 grid-rows-8">
                  {Array.from({ length: 64 }, (_, idx) => {
                    const gx = idx % 8;
                    const gz = Math.floor(idx / 8);
                    const cellKey = `S_${gx}_${gz}`;
                    const isActiveSector =
                      pinStreamPlan.center.gridX === gx &&
                      pinStreamPlan.center.gridZ === gz;
                    const isRing = pinStreamPlan.activeRingKeys.includes(cellKey);
                    return (
                      <div
                        key={`cell_${gx}_${gz}`}
                        className={`border border-amber-400/20 flex items-start justify-start p-1 text-[9px] font-mono-tabular ${
                          isActiveSector
                            ? 'bg-amber-500/20 border-amber-400/75 text-amber-200'
                            : isRing
                            ? 'bg-sky-500/10 border-sky-400/35 text-sky-200/80'
                            : 'text-amber-200/40'
                        }`}
                      >
                        <span className="bg-[#0B0D10]/70 px-1 rounded">
                          {gx},{gz}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Interactive Pins */}
              {showPinsOverlay &&
                WMPR_MAP_PINS.map((pin) => {
                  const isSelected = pin.id === selectedPin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPinId(pin.id)}
                      style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                      title={pin.name}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                        isSelected
                          ? 'w-5 h-5 bg-amber-400 border-[#0B0D10] scale-125 shadow-lg z-20'
                          : pin.releasePhase === 'Expansión Anual'
                          ? 'w-3.5 h-3.5 bg-sky-400/90 border-[#0B0D10] hover:scale-125 z-10'
                          : 'w-3.5 h-3.5 bg-emerald-400/90 border-[#0B0D10] hover:scale-125 z-10'
                      }`}
                    />
                  );
                })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono-tabular text-[#8B94A3]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                Lanzamiento Base
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                Expansión Anual (Live Ops 5Y)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                Nodo + Sector 400×400m seleccionado
              </span>
            </div>
          </div>

          {/* Right Inspector Panel */}
          <aside className="xl:col-span-4 rounded-md border border-[#242B35] bg-[#11151B] p-5 space-y-4">
            <div className="border-b border-[#242B35] pb-3 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                <span className="text-amber-300">{selectedPin.category}</span>
                <span className="text-[#8B94A3]">{selectedPin.releasePhase}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                {selectedPin.name}
              </h3>
              <div className="text-xs text-[#A9B3C2]">{selectedPin.mapCardRisk}</div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1">
                <div className="text-[#8B94A3] font-semibold">Facción Canónica Asociada</div>
                <div className="text-[#E6E8EC]">{selectedPin.canonicalFaction}</div>
              </div>

              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1">
                <div className="text-[#8B94A3] font-semibold">Diagnóstico del Comité</div>
                <p className="text-[#D3D9E2] leading-relaxed">{selectedPin.reviewNote}</p>
              </div>

              <div className="p-3 rounded border border-amber-500/30 bg-amber-500/5 space-y-1">
                <div className="text-amber-300 font-semibold">
                  Refinamiento / Condición Operativa
                </div>
                <p className="text-[#E6E8EC] leading-relaxed">{selectedPin.minorAdjustment}</p>
              </div>
            </div>

            {/* Live Sprint 0 Kernel Contract Readout */}
            <div className="pt-2 border-t border-[#242B35] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-300">
                  Contrato Sprint 0 · Sector 400×400m
                </span>
                <select
                  aria-label="Perfil de hardware"
                  value={simProfile}
                  onChange={(e) => setSimProfile(e.target.value as PlatformProfileId)}
                  className="px-2 py-1 rounded border border-[#242B35] bg-[#0B0D10] text-xs font-mono-tabular text-[#E6E8EC]"
                >
                  <option value="PC_DESKTOP">PC Desktop</option>
                  <option value="TABLET_HIGH">Tablet High</option>
                  <option value="MOBILE_6GB">Móvil 6 GB</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono-tabular text-xs">
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <div className="text-[10px] text-[#8B94A3]">Cuadrante Activo</div>
                  <div className="text-amber-300 font-bold">
                    {pinStreamPlan.center.sectorKey}
                  </div>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <div className="text-[10px] text-[#8B94A3]">Etiqueta Streaming</div>
                  <div className="text-emerald-300 font-bold">{selectedPin.streamingTag}</div>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <div className="text-[10px] text-[#8B94A3]">Cargas Concurrentes</div>
                  <div className="text-[#F5F7FA] font-bold">
                    {pinStreamPlan.maxConcurrentLoads} async / turno
                  </div>
                </div>
                <div className="p-2.5 rounded border border-[#242B35] bg-[#0B0D10]">
                  <div className="text-[10px] text-[#8B94A3]">Techo RAM / DC</div>
                  <div className="text-[#F5F7FA] font-bold">
                    {simBudget.maxActiveRamMb} MB · {simBudget.maxDrawCalls} DC
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                Anillo 3×3 precarga (histéresis {pinStreamPlan.hysteresisMeters} m): {pinStreamPlan.activeRingKeys.join(', ')}
              </div>
            </div>

            {/* Quick node switcher */}
            <div className="pt-2 border-t border-[#242B35]">
              <div className="text-[11px] text-[#8B94A3] mb-2">Nodos rápidos (16):</div>
              <div className="flex flex-wrap gap-1.5">
                {WMPR_MAP_PINS.map((pin) => (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedPinId(pin.id)}
                    className={`px-2 py-1 rounded text-[11px] border cursor-pointer ${
                      pin.id === selectedPin.id
                        ? 'bg-amber-600/20 border-amber-500/60 text-amber-200 font-semibold'
                        : 'bg-[#0B0D10] border-[#242B35] text-[#8B94A3] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {pin.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </section>
      )}

      {/* SUBVIEW 2: 50 REVIEW ITEMS */}
      {subView === 'audit_50' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'Excelente', 'Muy bueno', 'Bueno', 'Mejorable', 'Crítico'] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setRatingFilter(status)}
                  className={`px-3 py-1 rounded border text-xs font-medium cursor-pointer ${
                    ratingFilter === status
                      ? 'bg-amber-600 text-[#0B0D10] border-amber-500 font-semibold'
                      : 'bg-[#11151B] border-[#242B35] text-[#8B94A3] hover:text-[#E6E8EC]'
                  }`}
                >
                  {status === 'ALL' ? `Todos (${WORLD_MASTER_PLAN_REVIEW_ITEMS.length})` : status}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 rounded-md border border-[#242B35] bg-[#11151B] p-4 space-y-4 max-h-[780px] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#242B35] pb-2.5">
                <span className="text-xs font-semibold text-[#C7CFD9]">
                  Índice de Revisión (1–50)
                </span>
                <span className="text-xs font-mono-tabular text-[#8B94A3]">
                  {filteredItems.length} / 50
                </span>
              </div>

              {filteredItems.length === 0 ? (
                <div className="p-4 text-center space-y-2">
                  <p className="text-xs text-[#8B94A3]">Sin resultados para este filtro.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setRatingFilter('ALL');
                    }}
                    className="px-3 py-1 rounded border border-[#242B35] bg-[#161B23] text-xs text-amber-300 cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                WMPR_PARTS.map((part) => {
                  const group = filteredItems.filter((i) => i.partId === part.id);
                  if (group.length === 0) return null;
                  return (
                    <div key={part.id} className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-amber-400/90 px-1 pt-1">
                        {part.numeral} · {part.title}
                      </div>
                      {group.map((item) => {
                        const isActive = item.number === activeItem.number;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedItemNum(item.number)}
                            className={`w-full text-left px-3 py-2 rounded border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-amber-600/15 border-amber-500/60 text-[#F5F7FA]'
                                : 'bg-[#0B0D10]/60 border-[#242B35]/70 text-[#A9B3C2] hover:bg-[#161B23]'
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-mono-tabular text-amber-400 mr-1.5">
                                {item.number}.
                              </span>
                              {item.title}
                            </span>
                            <span
                              className={`text-[10px] font-mono-tabular px-1.5 py-0.5 rounded border shrink-0 ${
                                RATING_STYLE[item.status]
                              }`}
                            >
                              {item.status}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </aside>

            <div className="lg:col-span-8 rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-300 font-semibold">{activeItem.code}</span>
                    <span
                      className={`px-2 py-0.5 rounded border text-[11px] ${
                        RATING_STYLE[activeItem.status]
                      }`}
                    >
                      {activeItem.status}
                    </span>
                    <span className={`font-semibold ${PRIORITY_STYLE[activeItem.priority]}`}>
                      Prioridad: {activeItem.priority}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                    {activeItem.number}. {activeItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={activeItemIdx <= 0}
                    onClick={() => {
                      if (activeItemIdx > 0) {
                        setSelectedItemNum(filteredItems[activeItemIdx - 1].number);
                      }
                    }}
                    className="p-2 rounded border border-[#242B35] bg-[#0B0D10] text-[#C7CFD9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Apartado anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeItemIdx >= filteredItems.length - 1}
                    onClick={() => {
                      if (activeItemIdx < filteredItems.length - 1) {
                        setSelectedItemNum(filteredItems[activeItemIdx + 1].number);
                      }
                    }}
                    className="p-2 rounded border border-[#242B35] bg-[#0B0D10] text-[#C7CFD9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Siguiente apartado"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5 md:col-span-2">
                  <div className="text-xs font-semibold text-amber-400">
                    Justificación Técnica
                  </div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeItem.technicalJustification}
                  </p>
                </div>

                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                  <div className="text-xs font-semibold text-sky-400">
                    Impacto sobre el Desarrollo
                  </div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeItem.developmentImpact}
                  </p>
                </div>

                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5">
                  <div className="text-xs font-semibold text-rose-400">Riesgo Identificado</div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeItem.risk}
                  </p>
                </div>

                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5 md:col-span-2">
                  <div className="text-xs font-semibold text-emerald-400">Recomendación AAA</div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">
                    {activeItem.recommendation}
                  </p>
                </div>

                <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10]/70 space-y-1.5 md:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#C7CFD9]">
                      ¿Implica modificar el mapa?
                    </span>
                    <span
                      className={`text-xs font-mono-tabular font-semibold ${
                        activeItem.requiresMapModification ? 'text-amber-300' : 'text-emerald-300'
                      }`}
                    >
                      {activeItem.requiresMapModification
                        ? 'SÍ (Solo capa simbólica / pines tácticos)'
                        : 'NO (Geografía aprobada intacta)'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A9B3C2] leading-relaxed">
                    {activeItem.mapModificationRationale}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#242B35] flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#8B94A3]">Relación con Biblias y Kernel:</span>
                <span className="font-mono-tabular text-amber-300/90">
                  {activeItem.bibleRelations.join(' · ')}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SUBVIEW 3: 19 SPECIFIC ANALYSES */}
      {subView === 'specific_19' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAnalyses.map((sa) => (
            <article
              key={sa.id}
              className="rounded-md border border-[#242B35] bg-[#11151B] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#242B35] pb-2.5">
                <h3 className="text-sm font-bold text-[#F5F7FA]">
                  <span className="font-mono-tabular text-amber-400 mr-2">{sa.number}.</span>
                  {sa.axis}
                </h3>
                <span
                  className={`text-[11px] font-mono-tabular px-2 py-0.5 rounded border shrink-0 ${
                    RATING_STYLE[sa.rating]
                  }`}
                >
                  {sa.rating}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">{sa.diagnosis}</p>
              <div className="p-3 rounded border border-[#242B35] bg-[#0B0D10] space-y-1">
                <div className="text-[11px] font-semibold text-emerald-400">
                  Directriz de Producción
                </div>
                <p className="text-xs text-[#A9B3C2] leading-relaxed">
                  {sa.tacticalRecommendation}
                </p>
              </div>
              <div className="text-[11px] font-mono-tabular text-[#8B94A3]">
                {sa.relatedBibles.join(' · ')}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* SUBVIEW 4: VERDICT & 6 MINOR ADJUSTMENTS */}
      {subView === 'verdict_adjustments' && (
        <section className="space-y-6">
          <div className="rounded-md border border-emerald-500/40 bg-[#11151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242B35] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                  Dictamen Oficial: {WMPR_FINAL_VERDICT.verdict}
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-emerald-300 font-semibold">
                47 / 50 Bueno–Excelente (94 %) · 0 Críticos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono-tabular text-xs">
              {[
                { label: 'Excelente', val: WMPR_FINAL_VERDICT.summaryScores.excelente, cls: 'text-emerald-300' },
                { label: 'Muy bueno', val: WMPR_FINAL_VERDICT.summaryScores.muyBueno, cls: 'text-sky-300' },
                { label: 'Bueno', val: WMPR_FINAL_VERDICT.summaryScores.bueno, cls: 'text-amber-300' },
                { label: 'Mejorable', val: WMPR_FINAL_VERDICT.summaryScores.mejorable, cls: 'text-orange-300' },
                { label: 'Crítico', val: WMPR_FINAL_VERDICT.summaryScores.critico, cls: 'text-emerald-400' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded border border-[#242B35] bg-[#0B0D10]"
                >
                  <div className="text-[#8B94A3]">{stat.label}</div>
                  <div className={`text-lg font-bold ${stat.cls}`}>{stat.val}</div>
                </div>
              ))}
            </div>

            <p className="text-sm text-[#D3D9E2] leading-relaxed">
              {WMPR_FINAL_VERDICT.executiveRationale}
            </p>
            <p className="text-xs font-mono-tabular text-emerald-300 bg-[#0B0D10] p-3 rounded border border-[#242B35]">
              {WMPR_FINAL_VERDICT.conditionsForVerticalSlice}
            </p>
          </div>

          <div className="rounded-md border border-[#242B35] bg-[#11151B] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
              Plan de 6 Ajustes Menores No Destructivos (AJ-WMP-01 a AJ-WMP-06)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WMPR_MINOR_ADJUSTMENTS.map((aj) => (
                <div
                  key={aj.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-amber-300 font-bold">{aj.code}</span>
                    <span className={PRIORITY_STYLE[aj.priority]}>
                      Prioridad {aj.priority} · {aj.targetGate}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F7FA]">{aj.title}</div>
                  <p className="text-xs text-[#C7CFD9] leading-relaxed">{aj.actionDescription}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono-tabular text-[#8B94A3]">
                    <span>Área: {aj.targetArea}</span>
                    <span>Resp.: {aj.owner}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SUBVIEW 5: WORLD MASTER PLAN 1.0 (PE-WMP-1.0) */}
      {subView === 'charter_wmp' && (
        <section className="space-y-6">
          <div className="rounded-md border border-amber-500/40 bg-[#11151B] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#242B35] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span className="text-amber-300 font-bold">{WMP_OFFICIAL_CHARTER.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-300 font-semibold">
                    {WMP_OFFICIAL_CHARTER.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8B94A3]">v{WMP_OFFICIAL_CHARTER.version}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5F7FA]">
                  {WMP_OFFICIAL_CHARTER.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A9B3C2] max-w-3xl leading-relaxed">
                  {WMP_OFFICIAL_CHARTER.governanceSummary}
                </p>
              </div>
              <span className="font-mono-tabular text-xs px-3 py-1.5 rounded border border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
                Base Oficial World Design
              </span>
            </div>

            <div className="space-y-3">
              {WMP_OFFICIAL_CHARTER.clauses.map((cl) => (
                <div
                  key={cl.id}
                  className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-amber-300">
                      Cláusula {cl.number}. {cl.title}
                    </h4>
                    <span className="text-[11px] font-mono-tabular text-[#8B94A3]">
                      {cl.verificationLink}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#D3D9E2] leading-relaxed">{cl.decree}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2">
                <div className="text-xs font-semibold text-sky-400">
                  Línea Base Oficial de Producción (VS → Live Ops)
                </div>
                <ul className="space-y-1.5 text-xs text-[#D3D9E2]">
                  {WMP_OFFICIAL_CHARTER.productionMilestonesBaseline.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span className="text-amber-400">·</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded border border-[#242B35] bg-[#0B0D10] space-y-2">
                <div className="text-xs font-semibold text-emerald-400">
                  Compatibilidad Streaming & Firmas del Comité
                </div>
                <p className="text-xs text-[#C7CFD9] leading-relaxed">
                  {WMP_OFFICIAL_CHARTER.streamingCompatibilitySummary}
                </p>
                <ul className="space-y-1 pt-2 border-t border-[#242B35] text-[11px] font-mono-tabular text-[#A9B3C2]">
                  {WMP_OFFICIAL_CHARTER.committeeSignOff.map((sig) => (
                    <li key={sig}>✓ {sig}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
