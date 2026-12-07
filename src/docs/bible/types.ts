export type BiblePartId =
  | 'part_1_foundations'
  | 'part_2_world_traversal'
  | 'part_3_survival_economy'
  | 'part_4_vehicles_environment'
  | 'part_5_ecosystem_factions'
  | 'part_6_narrative_multiplayer'
  | 'part_7_presentation_ux'
  | 'part_8_liveops_governance';

export interface BiblePartMeta {
  readonly id: BiblePartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export type SiblingBibleId =
  | 'Technical Bible'
  | 'Art Bible'
  | 'Narrative Bible'
  | 'Business Bible'
  | 'QA Bible'
  | 'Production Bible'
  | 'Studio Manual';

export interface BibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: BiblePartId;
  readonly title: string;
  readonly ownerDiscipline: string;
  readonly designIntent: string;
  readonly coreRules: readonly string[];
  readonly systemInteractions: readonly string[];
  readonly playerExperienceTarget: string;
  readonly technicalConstraints: string | readonly string[];
  readonly practicalExample: string;
  readonly crossReferences: readonly string[];
  readonly dependentBibles: readonly string[];
}

export interface BibleGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly category: string;
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface CrossBibleMapping {
  readonly bible: SiblingBibleId;
  readonly scope: string;
  readonly inheritedContracts: string;
  readonly primaryChapters: readonly number[];
}

export interface DocumentControlMetadata {
  readonly documentId: string;
  readonly title: string;
  readonly version: string;
  readonly status: string;
  readonly targetEngine: string;
  readonly targetPlatforms: readonly string[];
  readonly authoringRoles: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
  }>;
}
