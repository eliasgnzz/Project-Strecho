export type NarrativePartId =
  | 'nb_part_1_vision'
  | 'nb_part_2_world_history'
  | 'nb_part_3_factions'
  | 'nb_part_4_characters'
  | 'nb_part_5_campaign'
  | 'nb_part_6_emergent_lore'
  | 'nb_part_7_consequences_mp'
  | 'nb_part_8_craft_direction'
  | 'nb_part_9_governance';

export interface NarrativeBiblePartMeta {
  readonly id: NarrativePartId;
  readonly numeral: string;
  readonly title: string;
  readonly chapterRange: string;
}

export interface NarrativeBibleChapter {
  readonly id: string;
  readonly number: number;
  readonly code: string;
  readonly partId: NarrativePartId;
  readonly title: string;
  readonly ownerRole: string;
  readonly narrativeIntent: string;
  readonly objectives: readonly string[];
  readonly mandatoryRules: readonly string[];
  readonly qualityStandards: readonly string[];
  readonly practicalExamples: readonly string[];
  readonly gameplayImpact: string;
  readonly technicalImpact: string;
  readonly artisticImpact: string;
  readonly gdbRelation: string;
  readonly tbRelation: string;
  readonly abRelation: string;
  readonly gdbDependencies: readonly string[];
  readonly tbDependencies: readonly string[];
  readonly abDependencies: readonly string[];
  readonly affectedBiblesOnChange: readonly string[];
  readonly risks: string;
  readonly approvalCriteria: readonly string[];
  readonly crossReferences: readonly string[];
  readonly diagramAscii?: string;
}

export interface TimelineEraRow {
  readonly id: string;
  readonly period: string;
  readonly title: string;
  readonly keyEvents: string;
  readonly worldImpact: string;
}

export interface RegionLoreProfile {
  readonly id: string;
  readonly name: string;
  readonly releasePhase: 'Lanzamiento Base' | 'Expansión Anual';
  readonly dominantFaction: string;
  readonly atmosphereAndThemes: string;
  readonly historicalBackground: string;
}

export interface FactionLoreProfile {
  readonly id: string;
  readonly name: string;
  readonly category: 'Facción Principal' | 'Facción Regional / Expansión';
  readonly leader: string;
  readonly ideologyAndGoal: string;
  readonly internalFlawOrShadow: string;
  readonly diplomaticStanding: string;
}

export interface CharacterDossier {
  readonly id: string;
  readonly name: string;
  readonly role: 'Protagonista' | 'Secundario Clave' | 'Antagonista Complejo';
  readonly faction: string;
  readonly motivation: string;
  readonly psychologicalArc: string;
  readonly moralFlaw: string;
  readonly keyRelationships: string;
}

export interface MainMissionSpec {
  readonly id: string;
  readonly code: string;
  readonly act: 'Acto I · Cenizas en la Marea' | 'Acto II · Las Dos Orillas' | 'Acto III · Frecuencia 144.8' | 'Acto IV · Fractura del Peñón' | 'Acto V · El Destino del Estrecho';
  readonly title: string;
  readonly region: string;
  readonly keyFactions: string;
  readonly synopsisAndObjective: string;
  readonly moralDilemma: string;
  readonly persistentConsequence: string;
}

export interface NarrativeDecisionRecord {
  readonly id: string;
  readonly title: string;
  readonly status: 'OBLIGATORIA' | 'APROBADA';
  readonly context: string;
  readonly decision: string;
  readonly narrativeConsequences: string;
  readonly bibleAlignment: string;
  readonly relatedChapters: readonly number[];
}

export interface NarrativeNamingConvention {
  readonly prefix: string;
  readonly assetType: string;
  readonly pattern: string;
  readonly example: string;
  readonly folderPath: string;
}

export interface NarrativeGlossaryTerm {
  readonly id: string;
  readonly term: string;
  readonly category: string;
  readonly definition: string;
  readonly relatedChapters: readonly number[];
}

export interface NarrativeDocumentControl {
  readonly documentId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly permanentRuleQuote: string;
  readonly version: string;
  readonly status: string;
  readonly releaseDate: string;
  readonly authoringRoles: readonly string[];
  readonly masterReferences: readonly string[];
  readonly compulsoryPrinciples: readonly string[];
  readonly committeeGovernanceRules: readonly string[];
  readonly coherenceMaintenanceNorms: readonly string[];
  readonly revisionHistory: ReadonlyArray<{
    readonly version: string;
    readonly date: string;
    readonly authorRole: string;
    readonly summary: string;
    readonly affectedBibles: readonly string[];
  }>;
}
