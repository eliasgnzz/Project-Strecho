import { EventManager } from '../EventBus';
import {
  AI_ARCHETYPES_CATALOG,
  BLUEPRINTS_CATALOG,
  FACTIONS_CATALOG,
  ITEMS_CATALOG,
  RECIPES_CATALOG,
  STORY_LORE_ENTRIES,
  VEHICLES_CATALOG,
  WEAPONS_CATALOG,
  WORLD_POIS,
} from '../data/gameCatalogs';
import {
  ANNUAL_LIVE_OPS_CALENDAR,
  EXPANSIONS_CATALOG,
  FIVE_YEAR_ROADMAP,
  GAME_EDITIONS,
  MONETIZATION_PROHIBITIONS,
  PASE_DEL_ESTRECHO_TIERS,
  PREMIUM_PACKS_CATALOG,
  STORE_CATEGORIES,
  STORE_ITEMS_CATALOG,
  WORLD_EVENTS_CATALOG,
} from '../data/liveOpsCatalogs';
import { GAME_DESIGN_BIBLE_CHAPTERS } from '../../docs/gameDesignBible';
import { TECHNICAL_BIBLE_CHAPTERS } from '../../docs/technicalBible';
import { ART_BIBLE_CHAPTERS } from '../../docs/artBible';
import { NARRATIVE_BIBLE_CHAPTERS } from '../../docs/narrativeBible';
import { AUDIO_BIBLE_CHAPTERS } from '../../docs/audioBible';
import { SONIC_IDENTITY_CHAPTERS } from '../../docs/sonicIdentity';
import { PRODUCTION_BIBLE_CHAPTERS } from '../../docs/productionBible';
import { QA_LIVEOPS_BIBLE_CHAPTERS } from '../../docs/qaLiveOpsBible';
import { STUDIO_MANUAL_CHAPTERS } from '../../docs/studioManual';
import { MASTER_DEV_PLAN_CHAPTERS } from '../../docs/masterDevPlan';
import { AUDIT_INTEGRAL_SECTIONS } from '../../docs/auditIntegral';
import { SPRINT_ZERO_SECTIONS } from '../../docs/sprintZero';
import {
  WMP_OFFICIAL_CHARTER,
  WMPR_MAP_PINS,
  WORLD_MASTER_PLAN_REVIEW_ITEMS,
} from '../../docs/worldMasterPlanReview';
import {
  S1_ADR_RECORDS,
  S1_ALL_SECTIONS,
  S1_BACKLOG_TASKS,
} from '../../docs/sprintOne';
import {
  S2_ADR_RECORDS,
  S2_ALL_CHAPTERS,
  S2_BACKLOG_TASKS,
  S2_PLATFORM_BUDGETS,
} from '../../docs/sprintTwo';
import {
  S3_ADR_RECORDS,
  S3_ALL_CHAPTERS,
  S3_BACKLOG_TASKS,
} from '../../docs/sprintThree';
import {
  S4_ADR_RECORDS,
  S4_ALL_CHAPTERS,
  S4_BACKLOG_TASKS,
} from '../../docs/sprintFour';
import { SURVIVAL_CONSUMABLES_CATALOG } from '../survival/SurvivalBalanceConfig';
import { CHARACTER_DEFINITIONS } from '../character/CharacterRegistry';
import { SPRINT_QUALITY_GATE_RECORDS } from '../../docs/sprintQualityGates';
import { MASTER_INDEX_SECTIONS } from '../../docs/masterIndex';
import {
  BuildingBlueprintDefinition,
  CraftingRecipeDefinition,
  FactionDefinition,
  FactionId,
  ItemDefinition,
  ISystem,
  SystemInitPhase,
  WeaponDefinition,
} from '../types';

export interface DataTableDefinition<T = Record<string, unknown>> {
  readonly tableId: string;
  readonly schemaVersion: number;
  readonly records: ReadonlyMap<string, Readonly<T>>;
}

/**
 * DataManager (Gestor de Datos v1.1)
 * -----------------------------------------------------------------------------
 * Centralized immutable registry for static/authored game definitions.
 */
export class DataManager implements ISystem {
  public readonly systemId = 'DataManager';
  public readonly phase = SystemInitPhase.FOUNDATION;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = ['EventManager'];

  private tables = new Map<string, DataTableDefinition>();

  constructor(private readonly eventBus: EventManager) {}

  public initialize(): void {
    this.registerTable('items', 1, ITEMS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('weapons', 1, WEAPONS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('recipes', 1, RECIPES_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable(
      'building_blueprints',
      1,
      BLUEPRINTS_CATALOG as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'factions',
      1,
      Object.values(FACTIONS_CATALOG) as unknown as Array<{ id: string }>
    );
    this.registerTable('world_sectors', 1, WORLD_POIS as unknown as Array<{ id: string }>);
    this.registerTable(
      'ai_archetypes',
      1,
      AI_ARCHETYPES_CATALOG as unknown as Array<{ id: string }>
    );
    this.registerTable('vehicles', 1, VEHICLES_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('story_lore', 1, STORY_LORE_ENTRIES as unknown as Array<{ id: string }>);
    this.registerTable('editions', 1, GAME_EDITIONS as unknown as Array<{ id: string }>);
    this.registerTable('store_categories', 1, STORE_CATEGORIES as unknown as Array<{ id: string }>);
    this.registerTable('store_items', 1, STORE_ITEMS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable(
      'season_pass_tiers',
      1,
      PASE_DEL_ESTRECHO_TIERS as unknown as Array<{ id: string }>
    );
    this.registerTable('world_events', 1, WORLD_EVENTS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('premium_packs', 1, PREMIUM_PACKS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('expansions', 1, EXPANSIONS_CATALOG as unknown as Array<{ id: string }>);
    this.registerTable('annual_calendar', 1, ANNUAL_LIVE_OPS_CALENDAR as unknown as Array<{ id: string }>);
    this.registerTable('five_year_roadmap', 1, FIVE_YEAR_ROADMAP as unknown as Array<{ id: string }>);
    this.registerTable(
      'monetization_rules',
      1,
      MONETIZATION_PROHIBITIONS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'game_design_bible',
      1,
      GAME_DESIGN_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'technical_bible',
      1,
      TECHNICAL_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'art_bible',
      1,
      ART_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'narrative_bible',
      1,
      NARRATIVE_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'master_index',
      1,
      MASTER_INDEX_SECTIONS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'audio_bible',
      1,
      AUDIO_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sonic_identity',
      1,
      SONIC_IDENTITY_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'production_bible',
      1,
      PRODUCTION_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'qa_liveops_bible',
      1,
      QA_LIVEOPS_BIBLE_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'studio_manual',
      1,
      STUDIO_MANUAL_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'master_dev_plan',
      1,
      MASTER_DEV_PLAN_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'audit_integral',
      1,
      AUDIT_INTEGRAL_SECTIONS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_zero_kernel',
      1,
      SPRINT_ZERO_SECTIONS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'world_master_plan_review',
      1,
      WORLD_MASTER_PLAN_REVIEW_ITEMS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'world_master_plan_nodes',
      1,
      WMPR_MAP_PINS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'world_master_plan_charter',
      1,
      WMP_OFFICIAL_CHARTER.clauses as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_one_gameplay',
      1,
      S1_ALL_SECTIONS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_one_backlog',
      1,
      S1_BACKLOG_TASKS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_one_adrs',
      1,
      S1_ADR_RECORDS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_two_streaming',
      1,
      S2_ALL_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_two_budgets',
      1,
      S2_PLATFORM_BUDGETS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_two_backlog',
      1,
      S2_BACKLOG_TASKS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_two_adrs',
      1,
      S2_ADR_RECORDS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_quality_gates',
      1,
      SPRINT_QUALITY_GATE_RECORDS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_three_characters',
      1,
      S3_ALL_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_three_archetypes',
      1,
      CHARACTER_DEFINITIONS.map((d) => ({ ...d, id: d.definitionId })) as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_three_backlog',
      1,
      S3_BACKLOG_TASKS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_three_adrs',
      1,
      S3_ADR_RECORDS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_four_survival',
      1,
      S4_ALL_CHAPTERS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_four_consumables',
      1,
      SURVIVAL_CONSUMABLES_CATALOG as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_four_backlog',
      1,
      S4_BACKLOG_TASKS as unknown as Array<{ id: string }>
    );
    this.registerTable(
      'sprint_four_adrs',
      1,
      S4_ADR_RECORDS as unknown as Array<{ id: string }>
    );
  }

  public shutdown(): void {
    this.tables.clear();
  }

  public registerTable<T extends { id: string }>(
    tableId: string,
    schemaVersion: number,
    entries: T[]
  ): void {
    const map = new Map<string, Readonly<T>>();
    for (const entry of entries) {
      map.set(entry.id, Object.freeze({ ...entry }));
    }
    this.tables.set(tableId, {
      tableId,
      schemaVersion,
      records: map,
    });
  }

  public getItem(itemId: string): Readonly<ItemDefinition> | undefined {
    return this.getRecord<ItemDefinition>('items', itemId);
  }

  public getWeapon(weaponId: string): Readonly<WeaponDefinition> | undefined {
    return this.getRecord<WeaponDefinition>('weapons', weaponId);
  }

  public getRecipe(recipeId: string): Readonly<CraftingRecipeDefinition> | undefined {
    return this.getRecord<CraftingRecipeDefinition>('recipes', recipeId);
  }

  public getBlueprint(blueprintId: string): Readonly<BuildingBlueprintDefinition> | undefined {
    return this.getRecord<BuildingBlueprintDefinition>('building_blueprints', blueprintId);
  }

  public getFaction(factionId: FactionId): Readonly<FactionDefinition> | undefined {
    return this.getRecord<FactionDefinition>('factions', factionId);
  }

  public getAllItems(): ReadonlyArray<ItemDefinition> {
    const tbl = this.tables.get('items');
    return tbl ? (Array.from(tbl.records.values()) as unknown as ItemDefinition[]) : [];
  }

  public getAllRecipes(): ReadonlyArray<CraftingRecipeDefinition> {
    const tbl = this.tables.get('recipes');
    return tbl
      ? (Array.from(tbl.records.values()) as unknown as CraftingRecipeDefinition[])
      : [];
  }

  public getAllBlueprints(): ReadonlyArray<BuildingBlueprintDefinition> {
    const tbl = this.tables.get('building_blueprints');
    return tbl
      ? (Array.from(tbl.records.values()) as unknown as BuildingBlueprintDefinition[])
      : [];
  }

  public getTable<T = Record<string, unknown>>(
    tableId: string
  ): DataTableDefinition<T> | undefined {
    return this.tables.get(tableId) as DataTableDefinition<T> | undefined;
  }

  public getRecord<T = Record<string, unknown>>(
    tableId: string,
    recordId: string
  ): Readonly<T> | undefined {
    return this.tables.get(tableId)?.records.get(recordId) as Readonly<T> | undefined;
  }

  public listRegisteredTables(): Array<{ tableId: string; schemaVersion: number; count: number }> {
    return Array.from(this.tables.values()).map((t) => ({
      tableId: t.tableId,
      schemaVersion: t.schemaVersion,
      count: t.records.size,
    }));
  }

  public getEventBus(): EventManager {
    return this.eventBus;
  }
}
