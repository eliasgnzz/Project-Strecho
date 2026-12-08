export type WorldReviewPartId =
  | 'wmpr_part_1_geo_regions_biomes'
  | 'wmpr_part_2_infra_navigation_gameplay'
  | 'wmpr_part_3_loops_streaming_verdict';

export type WorldReviewRating =
  | 'Excelente'
  | 'Muy bueno'
  | 'Bueno'
  | 'Mejorable'
  | 'Crítico';

export type WorldReviewPriority = 'Crítica' | 'Alta' | 'Media' | 'Baja';

export type WorldReviewVerdict =
  | 'APROBADO PARA PRODUCCIÓN'
  | 'APROBADO PARA PRODUCCIÓN CON AJUSTES MENORES'
  | 'APROBADO CON AJUSTES OBLIGATORIOS'
  | 'NO APTO PARA PRODUCCIÓN';

export interface WorldReviewPartMeta {
  readonly id: WorldReviewPartId;
  readonly numeral: string;
  readonly title: string;
  readonly itemRange: string;
}

export interface WorldReviewItem {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: WorldReviewPartId;
  readonly title: string;
  readonly status: WorldReviewRating;
  readonly technicalJustification: string;
  readonly developmentImpact: string;
  readonly risk: string;
  readonly recommendation: string;
  readonly priority: WorldReviewPriority;
  readonly requiresMapModification: boolean;
  readonly mapModificationRationale: string;
  readonly bibleRelations: readonly string[];
}

export interface WorldSpecificAnalysisItem {
  readonly id: string;
  readonly number: number;
  readonly axis: string;
  readonly rating: WorldReviewRating;
  readonly diagnosis: string;
  readonly tacticalRecommendation: string;
  readonly relatedBibles: readonly string[];
}

export interface WorldMapRegionPin {
  readonly id: string;
  readonly name: string;
  readonly category:
    | 'Ciudad / Pueblo'
    | 'Puerto'
    | 'Aeropuerto'
    | 'Enclave Especial'
    | 'Isla'
    | 'Faro / Costa'
    | 'Bioma / Frontera';
  readonly releasePhase: 'Lanzamiento Base' | 'Expansión Anual' | 'Live Ops / Hito';
  readonly canonicalFaction: string;
  readonly mapCardRisk: string;
  readonly xPercent: number;
  readonly yPercent: number;
  readonly worldX: number;
  readonly worldZ: number;
  readonly streamingTag: 'LandDense' | 'LandRural' | 'CoastPort' | 'IslandNode' | 'ExpansionGate';
  readonly reviewNote: string;
  readonly minorAdjustment: string;
}

export interface WorldMinorAdjustment {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly targetArea: string;
  readonly priority: WorldReviewPriority;
  readonly owner: string;
  readonly targetGate: string;
  readonly actionDescription: string;
  readonly preservesMacroGeography: true;
}

export interface WorldReviewDocumentControl {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: string;
  readonly committee: readonly string[];
  readonly version: string;
  readonly date: string;
  readonly officialMapAssetPath: string;
  readonly verdict: WorldReviewVerdict;
  readonly executiveOverview: string;
  readonly canonComplianceStatement: string;
}

export interface WorldMasterPlanClause {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly decree: string;
  readonly verificationLink: string;
}

export interface WorldMasterPlanCharter {
  readonly code: string;
  readonly title: string;
  readonly status: 'OFICIAL · VIGENTE PARA PRODUCCIÓN';
  readonly version: string;
  readonly effectiveDate: string;
  readonly derivedFromReview: string;
  readonly officialAssetPath: string;
  readonly governanceSummary: string;
  readonly streamingCompatibilitySummary: string;
  readonly productionMilestonesBaseline: readonly string[];
  readonly clauses: readonly WorldMasterPlanClause[];
  readonly committeeSignOff: readonly string[];
}
