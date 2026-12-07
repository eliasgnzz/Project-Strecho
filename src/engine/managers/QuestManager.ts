import { EventManager } from '../EventBus';
import {
  Disposable,
  ISaveable,
  ISystem,
  LanguageCode,
  SystemInitPhase,
} from '../types';
import { AudioManager } from './AudioManager';
import { FactionEconomyManager } from './FactionEconomyManager';
import { PlayerManager } from './PlayerManager';

export type QuestStatus = 'AVAILABLE' | 'ACTIVE' | 'COMPLETED';

export interface QuestObjective {
  id: string;
  label: Record<LanguageCode, string>;
  type: 'talk_npc' | 'kill_faction' | 'discover_poi' | 'craft_any' | 'build_any';
  targetKey: string;
  targetCount: number;
  currentCount: number;
}

export interface QuestDefinition {
  id: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  status: QuestStatus;
  xpReward: number;
  creditReward: number;
  factionReward?: { factionId: 'hermandad' | 'guardia'; amount: number };
  waypointPoiId?: string;
  objectives: QuestObjective[];
}

export interface QuestSaveState {
  quests: QuestDefinition[];
  trackedQuestId: string | null;
  unlockedLoreIds: string[];
}

/**
 * QuestManager (Gestor de Misiones e Historia v1.1)
 * -----------------------------------------------------------------------------
 * Tracks main story quests, side missions, event-driven objective progression,
 * faction/XP/credit rewards, and unlocked Story Lore entries.
 */
export class QuestManager implements ISystem, ISaveable<QuestSaveState> {
  public readonly systemId = 'QuestManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'PlayerManager',
    'FactionEconomyManager',
    'AudioManager',
  ];
  public readonly saveKey = 'quests';
  public readonly schemaVersion = 2;

  private quests: QuestDefinition[] = [];
  private trackedQuestId: string | null = 'q_story_01';
  private unlockedLoreIds = new Set<string>(['lore_01']);
  private subs: Disposable[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly playerManager: PlayerManager,
    private readonly factionManager: FactionEconomyManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    if (this.quests.length === 0) {
      this.seedStarterQuests();
    }

    this.subs.push(
      this.eventBus.subscribe('combat:entity_killed', (ev) => {
        this.advanceObjective('kill_faction', ev.faction, 1);
      }),
      this.eventBus.subscribe('world:poi_discovered', (ev) => {
        this.advanceObjective('discover_poi', ev.poiId, 1);
        if (ev.poiId === 'poi_puente' || ev.poiId === 'poi_bunker') {
          this.unlockedLoreIds.add('lore_02');
        }
        if (ev.poiId === 'poi_pueblo') {
          this.unlockedLoreIds.add('lore_03');
        }
      }),
      this.eventBus.subscribe('crafting:completed', () => {
        this.advanceObjective('craft_any', '*', 1);
      }),
      this.eventBus.subscribe('building:placed', () => {
        this.advanceObjective('build_any', '*', 1);
      }),
      this.eventBus.subscribe('dialogue:started', (ev) => {
        this.advanceObjective('talk_npc', ev.npcId, 1);
      })
    );

    this.eventBus.queue('quest:registry_ready', { registeredCount: this.quests.length });
  }

  public shutdown(): void {
    this.subs.forEach((s) => s.dispose());
    this.subs = [];
    this.quests = [];
  }

  private seedStarterQuests(): void {
    this.quests = [
      {
        id: 'q_story_01',
        title: {
          es: '01. Protocolo Vigía Sur',
          en: '01. South Watch Protocol',
        },
        description: {
          es: 'Habla con la Dra. Elena Soria en la Base Vigía Sur y fabrica o coloca una estructura básica de campaña.',
          en: 'Speak with Dr. Elena Soria at South Watch Outpost and craft an item or place a field structure.',
        },
        status: 'ACTIVE',
        xpReward: 90,
        creditReward: 75,
        factionReward: { factionId: 'hermandad', amount: 15 },
        waypointPoiId: 'poi_base_sur',
        objectives: [
          {
            id: 'obj_talk_elena',
            label: { es: 'Hablar con Dra. Elena Soria', en: 'Speak with Dr. Elena Soria' },
            type: 'talk_npc',
            targetKey: 'npc_elena',
            targetCount: 1,
            currentCount: 0,
          },
          {
            id: 'obj_craft_one',
            label: { es: 'Fabricar un suministro en Crafteo', en: 'Craft a supply item' },
            type: 'craft_any',
            targetKey: '*',
            targetCount: 1,
            currentCount: 0,
          },
        ],
      },
      {
        id: 'q_story_02',
        title: {
          es: '02. Limpieza del Pueblo Pesquero',
          en: '02. Fishing Town Sweep',
        },
        description: {
          es: 'Explora el Pueblo Pesquero al norte y neutraliza 3 infectados para asegurar suministros médicos.',
          en: 'Scout the Fishing Town north of base and neutralize 3 infected.',
        },
        status: 'ACTIVE',
        xpReward: 150,
        creditReward: 140,
        factionReward: { factionId: 'guardia', amount: 15 },
        waypointPoiId: 'poi_pueblo',
        objectives: [
          {
            id: 'obj_reach_town',
            label: { es: 'Descubrir Pueblo Pesquero', en: 'Discover Fishing Town' },
            type: 'discover_poi',
            targetKey: 'poi_pueblo',
            targetCount: 1,
            currentCount: 0,
          },
          {
            id: 'obj_kill_inf',
            label: { es: 'Eliminar infectados (3)', en: 'Eliminate infected (3)' },
            type: 'kill_faction',
            targetKey: 'infected',
            targetCount: 3,
            currentCount: 0,
          },
        ],
      },
      {
        id: 'q_story_03',
        title: {
          es: '03. Asalto al Puente del Estrecho',
          en: '03. Strait Bridge Blockade',
        },
        description: {
          es: 'Localiza el Puente del Estrecho y derrota a los saqueadores del Cartel de la Bruma.',
          en: 'Locate Strait Bridge and defeat Fog Cartel raiders.',
        },
        status: 'ACTIVE',
        xpReward: 200,
        creditReward: 180,
        factionReward: { factionId: 'guardia', amount: 25 },
        waypointPoiId: 'poi_puente',
        objectives: [
          {
            id: 'obj_reach_bridge',
            label: { es: 'Llegar al Puente del Estrecho', en: 'Reach Strait Bridge' },
            type: 'discover_poi',
            targetKey: 'poi_puente',
            targetCount: 1,
            currentCount: 0,
          },
          {
            id: 'obj_kill_cartel',
            label: { es: 'Neutralizar saqueadores del Cartel (2)', en: 'Neutralize Cartel raiders (2)' },
            type: 'kill_faction',
            targetKey: 'cartel',
            targetCount: 2,
            currentCount: 0,
          },
        ],
      },
      {
        id: 'q_story_04',
        title: {
          es: '04. La Señal del Cabo Negro',
          en: '04. Black Cape Beacon',
        },
        description: {
          es: 'Alcanza el Faro del Cabo Negro en el extremo noroeste y construye una Baliza o defensa perimetral.',
          en: 'Reach Black Cape Lighthouse in the northwest and build a Beacon or perimeter defense.',
        },
        status: 'ACTIVE',
        xpReward: 320,
        creditReward: 300,
        factionReward: { factionId: 'hermandad', amount: 30 },
        waypointPoiId: 'poi_faro',
        objectives: [
          {
            id: 'obj_reach_faro',
            label: { es: 'Descubrir Faro del Cabo Negro', en: 'Discover Black Cape Lighthouse' },
            type: 'discover_poi',
            targetKey: 'poi_faro',
            targetCount: 1,
            currentCount: 0,
          },
          {
            id: 'obj_build_faro',
            label: { es: 'Construir una estructura táctica', en: 'Construct a tactical structure' },
            type: 'build_any',
            targetKey: '*',
            targetCount: 1,
            currentCount: 0,
          },
        ],
      },
    ];
    this.trackedQuestId = 'q_story_01';
    this.unlockedLoreIds = new Set(['lore_01']);
  }

  private advanceObjective(
    type: QuestObjective['type'],
    targetKey: string,
    delta: number
  ): void {
    let anyChanged = false;
    for (const q of this.quests) {
      if (q.status !== 'ACTIVE') continue;
      for (const obj of q.objectives) {
        if (obj.type !== type) continue;
        if (obj.targetKey !== '*' && obj.targetKey !== targetKey) continue;
        if (obj.currentCount >= obj.targetCount) continue;
        obj.currentCount = Math.min(obj.targetCount, obj.currentCount + delta);
        anyChanged = true;
      }

      if (q.objectives.every((o) => o.currentCount >= o.targetCount)) {
        q.status = 'COMPLETED';
        this.playerManager.addXp(q.xpReward);
        this.playerManager.addCredits(q.creditReward);
        if (q.factionReward) {
          this.factionManager.adjustReputation(
            q.factionReward.factionId,
            q.factionReward.amount
          );
        }
        this.audioManager.playGameplaySfx('quest');
        this.eventBus.emit('quest:updated', { questId: q.id, status: 'COMPLETED' });

        if (this.trackedQuestId === q.id) {
          const nextActive = this.quests.find((other) => other.status === 'ACTIVE');
          this.trackedQuestId = nextActive?.id ?? null;
        }
      }
    }
    if (anyChanged) {
      this.eventBus.queue('quest:updated', { questId: this.trackedQuestId ?? '', status: 'ACTIVE' });
    }
  }

  public getQuests(): ReadonlyArray<QuestDefinition> {
    return this.quests;
  }

  public getTrackedQuest(): QuestDefinition | null {
    if (!this.trackedQuestId) return null;
    return this.quests.find((q) => q.id === this.trackedQuestId) ?? null;
  }

  public setTrackedQuest(questId: string): void {
    this.trackedQuestId = questId;
  }

  public getUnlockedLoreIds(): ReadonlySet<string> {
    return this.unlockedLoreIds;
  }

  public captureSaveState(): QuestSaveState {
    return {
      quests: structuredClone(this.quests),
      trackedQuestId: this.trackedQuestId,
      unlockedLoreIds: Array.from(this.unlockedLoreIds),
    };
  }

  public restoreSaveState(state: QuestSaveState): void {
    if (Array.isArray(state?.quests) && state.quests.length > 0) {
      this.quests = structuredClone(state.quests);
      this.trackedQuestId = state.trackedQuestId ?? null;
      this.unlockedLoreIds = new Set(state.unlockedLoreIds ?? ['lore_01']);
    } else {
      this.seedStarterQuests();
    }
  }

  public resetToNewSession(): void {
    this.seedStarterQuests();
  }
}
