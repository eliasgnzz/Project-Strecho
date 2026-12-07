export type ArtPartId =
  | 'ab_part_1_vision_language'
  | 'ab_part_2_color_materials'
  | 'ab_part_3_architecture_biomes'
  | 'ab_part_4_atmosphere_lighting'
  | 'ab_part_5_characters_factions'
  | 'ab_part_6_props_vehicles_interiors'
  | 'ab_part_7_ui_animation_vfx'
  | 'ab_part_8_rendering_optimization'
  | 'ab_part_9_governance_evolution';

export interface ArtBiblePartMeta {
  readonly id: ArtPartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface ArtBibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: ArtPartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly artisticIntent: string;
  readonly visualObjectives: readonly string[];
  readonly visualLanguage: string;
  readonly diagramAscii?: string;
  readonly mandatoryRules: readonly string[];
  readonly qualityStandards: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly commonMistakes: readonly string[];
  readonly technicalConstraints: string;
  readonly gameplayImpact: string;
  readonly narrativeRelation: string;
  readonly approvalCriteria: readonly string[];
  readonly gdbDependencies: readonly string[];
  readonly tbDependencies: readonly string[];
  readonly affectedBiblesOnChange: readonly string[];
  readonly crossReferences: readonly string[];
}

export interface ArtColorSwatchRow {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
  readonly pbrAlbedoRange: string;
  readonly roleAllocation: '60% Dominante' | '30% Estructural' | '10% Acento';
  readonly zoneOrFactionUsage: string;
  readonly psychologicalEffect: string;
}

export interface ArtDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA' | 'EN REVISIÓN';
  readonly context: string;
  readonly decision: string;
  readonly visualConsequences: string;
  readonly technicalAndGdbAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface ArtNamingConventionRow {
  readonly prefix: string;
  readonly assetType: string;
  readonly pattern: string;
  readonly example: string;
  readonly folderPath: string;
}

export interface ArtGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly discipline: string;
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface ArtDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly version: string;
  readonly status: string;
  readonly releaseDate: string;
  readonly studioAuthority: string;
  readonly masterReferences: readonly string[];
  readonly targetEngine: string;
  readonly targetPlatforms: readonly string[];
  readonly authoringRoles: readonly string[];
  readonly bibleReviewCommitteeRules: readonly string[];
  readonly visualCoherenceNorms: readonly string[];
  readonly approvalPipelineAscii: string;
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
