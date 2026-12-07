import { EventManager } from '../EventBus';
import {
  Disposable,
  FactionId,
  ISystem,
  LanguageCode,
  NetworkAuthorityMode,
  SystemInitPhase,
  TickContext,
} from '../types';
import { AudioManager } from './AudioManager';
import { BuildingManager } from './BuildingManager';
import { CombatManager } from './CombatManager';
import { InventoryManager } from './InventoryManager';
import { PlayerManager } from './PlayerManager';
import { VehicleManager } from './VehicleManager';
import { WorldManager } from './WorldManager';

export type AIArchetypeId =
  | 'infected_walker'
  | 'infected_runner'
  | 'infected_colossus'
  | 'animal_deer'
  | 'animal_wolf'
  | 'cartel_raider'
  | 'guardia_patrol';

export interface AIAgentEntity {
  id: string;
  archetypeId: AIArchetypeId;
  name: Record<LanguageCode, string>;
  faction: FactionId;
  x: number;
  y: number;
  angle: number;
  health: number;
  maxHealth: number;
  speed: number;
  attackDamage: number;
  attackRange: number;
  ranged: boolean;
  cooldown: number;
  alertedUntilMs: number;
  homeX: number;
  homeY: number;
  xpReward: number;
  creditReward: number;
  lootDrop?: { itemId: string; quantity: number };
}

/**
 * AIManager (Gestor de IA v1.1)
 * -----------------------------------------------------------------------------
 * Real-time AI Director driving Infected, Wildlife (Deer & Wolves), Hostile
 * Fog Cartel Raiders, and Friendly Strait Guard Patrols.
 * Reacts to line-of-sight, acoustic weapon noise radius, automated turrets,
 * and vehicle ramming impacts.
 */
export class AIManager implements ISystem {
  public readonly systemId = 'AIManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'WorldManager',
    'PlayerManager',
    'CombatManager',
    'BuildingManager',
    'VehicleManager',
    'InventoryManager',
    'AudioManager',
  ];

  private agents: AIAgentEntity[] = [];
  private readonly frameBudgetMs = 2.5;
  private eventSubs: Disposable[] = [];

  constructor(
    private readonly eventBus: EventManager,
    private readonly worldManager: WorldManager,
    private readonly playerManager: PlayerManager,
    private readonly combatManager: CombatManager,
    private readonly buildingManager: BuildingManager,
    private readonly vehicleManager: VehicleManager,
    private readonly inventoryManager: InventoryManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    this.spawnWorldPopulation();
    this.eventSubs.push(
      this.eventBus.subscribe('combat:weapon_fired', (ev) => {
        this.handleWeaponNoise(ev.shooterId, ev.x, ev.y, ev.angle, ev.noiseRadius);
      }),
      this.eventBus.subscribe('world:initialized', () => {
        this.spawnWorldPopulation();
      })
    );
    this.eventBus.queue('ai:director_ready', { tickBudgetMs: this.frameBudgetMs });
  }

  public shutdown(): void {
    this.eventSubs.forEach((s) => s.dispose());
    this.eventSubs = [];
    this.agents = [];
  }

  public spawnWorldPopulation(): void {
    this.agents = [];

    // Fishing town infected
    const townWalkers: Array<[number, number, AIArchetypeId]> = [
      [1040, 1620, 'infected_walker'],
      [1150, 1730, 'infected_walker'],
      [1230, 1640, 'infected_runner'],
      [1080, 1810, 'infected_walker'],
      [1300, 1780, 'infected_runner'],
    ];
    townWalkers.forEach(([x, y, type], i) => this.spawnAgent(`town_${i}`, type, x, y));

    // Pinewood wildlife (deer & wolves)
    this.spawnAgent('deer_1', 'animal_deer', 1940, 2060);
    this.spawnAgent('deer_2', 'animal_deer', 2160, 2240);
    this.spawnAgent('deer_3', 'animal_deer', 2280, 1980);
    this.spawnAgent('wolf_1', 'animal_wolf', 2120, 2050);
    this.spawnAgent('wolf_2', 'animal_wolf', 1980, 2280);

    // Bridge Cartel Raiders
    this.spawnAgent('raider_1', 'cartel_raider', 1790, 1300);
    this.spawnAgent('raider_2', 'cartel_raider', 1920, 1330);
    this.spawnAgent('raider_3', 'cartel_raider', 1860, 1230);

    // North Bunker Friendly Patrol
    this.spawnAgent('guard_1', 'guardia_patrol', 2400, 820);
    this.spawnAgent('guard_2', 'guardia_patrol', 2520, 860);

    // Lighthouse High-Risk Infected + Colossus Boss
    this.spawnAgent('faro_runner_1', 'infected_runner', 910, 690);
    this.spawnAgent('faro_walker_1', 'infected_walker', 760, 680);
    this.spawnAgent('faro_boss', 'infected_colossus', 850, 560);
  }

  private spawnAgent(
    id: string,
    archetypeId: AIArchetypeId,
    x: number,
    y: number
  ): void {
    const configs: Record<
      AIArchetypeId,
      Omit<AIAgentEntity, 'id' | 'x' | 'y' | 'angle' | 'cooldown' | 'alertedUntilMs' | 'homeX' | 'homeY'>
    > = {
      infected_walker: {
        archetypeId: 'infected_walker',
        name: { es: 'Caminante del Estrecho', en: 'Strait Walker' },
        faction: 'infected',
        health: 75,
        maxHealth: 75,
        speed: 78,
        attackDamage: 12,
        attackRange: 30,
        ranged: false,
        xpReward: 25,
        creditReward: 8,
        lootDrop: { itemId: 'res_scrap', quantity: 1 },
      },
      infected_runner: {
        archetypeId: 'infected_runner',
        name: { es: 'Corredor Rabioso', en: 'Rabid Runner' },
        faction: 'infected',
        health: 60,
        maxHealth: 60,
        speed: 145,
        attackDamage: 15,
        attackRange: 30,
        ranged: false,
        xpReward: 40,
        creditReward: 14,
        lootDrop: { itemId: 'med_bandage', quantity: 1 },
      },
      infected_colossus: {
        archetypeId: 'infected_colossus',
        name: { es: 'Coloso Blindado', en: 'Armored Colossus' },
        faction: 'infected',
        health: 340,
        maxHealth: 340,
        speed: 62,
        attackDamage: 28,
        attackRange: 40,
        ranged: false,
        xpReward: 160,
        creditReward: 120,
        lootDrop: { itemId: 'med_medkit', quantity: 1 },
      },
      animal_deer: {
        archetypeId: 'animal_deer',
        name: { es: 'Ciervo Costero', en: 'Coastal Deer' },
        faction: 'wildlife',
        health: 50,
        maxHealth: 50,
        speed: 165,
        attackDamage: 0,
        attackRange: 0,
        ranged: false,
        xpReward: 20,
        creditReward: 0,
        lootDrop: { itemId: 'food_raw_meat', quantity: 2 },
      },
      animal_wolf: {
        archetypeId: 'animal_wolf',
        name: { es: 'Lobo Gris', en: 'Grey Wolf' },
        faction: 'wildlife',
        health: 70,
        maxHealth: 70,
        speed: 138,
        attackDamage: 14,
        attackRange: 28,
        ranged: false,
        xpReward: 35,
        creditReward: 0,
        lootDrop: { itemId: 'food_raw_meat', quantity: 1 },
      },
      cartel_raider: {
        archetypeId: 'cartel_raider',
        name: { es: 'Saqueador del Cartel', en: 'Cartel Raider' },
        faction: 'cartel',
        health: 105,
        maxHealth: 105,
        speed: 96,
        attackDamage: 12,
        attackRange: 310,
        ranged: true,
        xpReward: 55,
        creditReward: 32,
        lootDrop: { itemId: 'ammo_9mm', quantity: 8 },
      },
      guardia_patrol: {
        archetypeId: 'guardia_patrol',
        name: { es: 'Centinela de la Guardia', en: 'Strait Guard Sentry' },
        faction: 'guardia',
        health: 140,
        maxHealth: 140,
        speed: 95,
        attackDamage: 16,
        attackRange: 340,
        ranged: true,
        xpReward: 0,
        creditReward: 0,
      },
    };

    const cfg = configs[archetypeId];
    this.agents.push({
      id,
      x,
      y,
      angle: Math.random() * Math.PI * 2,
      cooldown: 0,
      alertedUntilMs: 0,
      homeX: x,
      homeY: y,
      ...cfg,
    });
  }

  private handleWeaponNoise(
    shooterId: string,
    x: number,
    y: number,
    angle: number,
    noiseRadius: number
  ): void {
    const player = this.playerManager.getState();
    const now = Date.now();

    // Melee hit check when player swings knife
    if (shooterId === player.playerId && noiseRadius <= 60) {
      for (const agent of [...this.agents]) {
        const dist = Math.hypot(agent.x - x, agent.y - y);
        if (dist <= 64) {
          const angleDiff = Math.abs(
            Math.atan2(Math.sin(Math.atan2(agent.y - y, agent.x - x) - angle), Math.cos(Math.atan2(agent.y - y, agent.x - x) - angle))
          );
          if (angleDiff <= 1.05) {
            this.damageAgent(agent, 36, player.playerId);
          }
        }
      }
    }

    // Acoustic alert for nearby entities
    for (const agent of this.agents) {
      if (Math.hypot(agent.x - x, agent.y - y) <= noiseRadius) {
        agent.alertedUntilMs = now + 7000;
      }
    }
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    if (context.authority === NetworkAuthorityMode.CLIENT) return;

    const dt = context.deltaTime;
    const now = Date.now();
    const player = this.playerManager.getState();

    // 1. Projectile collision checks against agents & player
    for (const proj of [...this.combatManager.getProjectiles()]) {
      if (proj.ownerFaction === 'player' || proj.ownerFaction === 'guardia') {
        for (const agent of [...this.agents]) {
          if (agent.faction === 'guardia') continue;
          if (Math.hypot(proj.x - agent.x, proj.y - agent.y) <= 18) {
            this.combatManager.consumeProjectile(proj.id);
            this.damageAgent(agent, proj.damage, proj.ownerId);
            break;
          }
        }
      } else {
        if (Math.hypot(proj.x - player.x, proj.y - player.y) <= 18) {
          this.combatManager.consumeProjectile(proj.id);
          this.combatManager.spawnImpactParticles(player.x, player.y, '#EF4444', 6);
          this.playerManager.applyDamage(proj.damage, 'Disparo del Cartel');
          this.audioManager.playGameplaySfx('hit');
        }
      }
    }

    // 2. Automated Sentry Turrets targeting nearby infected/cartel
    for (const struct of this.buildingManager.getStructures()) {
      if (struct.kind !== 'turret' || struct.turretCooldown > 0) continue;
      const target = this.agents.find(
        (a) =>
          (a.faction === 'infected' || a.faction === 'cartel') &&
          Math.hypot(a.x - struct.x, a.y - struct.y) <= 320
      );
      if (target) {
        struct.turretCooldown = 0.55;
        const aim = Math.atan2(target.y - struct.y, target.x - struct.x);
        this.combatManager.spawnProjectileFromEntity(
          struct.id,
          'player',
          struct.x,
          struct.y,
          aim,
          24,
          960,
          360
        );
        this.audioManager.playGameplaySfx('pistol');
      }
    }

    // 3. Vehicle ramming impacts
    const activeVeh = this.vehicleManager.getActiveVehicle();
    if (activeVeh && Math.abs(activeVeh.speed) > 95) {
      for (const agent of [...this.agents]) {
        if (agent.faction === 'guardia') continue;
        if (Math.hypot(agent.x - activeVeh.x, agent.y - activeVeh.y) <= 32) {
          this.damageAgent(agent, Math.round(Math.abs(activeVeh.speed) * 0.45), player.playerId);
        }
      }
    }

    // 4. Step individual agent AI within World bounds
    for (const agent of this.agents) {
      if (agent.cooldown > 0) agent.cooldown = Math.max(0, agent.cooldown - dt);

      const distToPlayer = Math.hypot(player.x - agent.x, player.y - agent.y);
      if (distToPlayer > 980) continue; // LOD Dormant culling outside active bubble

      if (agent.archetypeId === 'animal_deer') {
        if (distToPlayer < 240 || agent.alertedUntilMs > now) {
          const fleeAngle = Math.atan2(agent.y - player.y, agent.x - player.x);
          this.moveAgent(agent, fleeAngle, agent.speed, dt);
        }
        continue;
      }

      if (agent.faction === 'guardia') {
        // Patrol / protect against infected & cartel
        const threat = this.agents.find(
          (other) =>
            (other.faction === 'infected' || other.faction === 'cartel') &&
            Math.hypot(other.x - agent.x, other.y - agent.y) <= 340
        );
        if (threat && agent.cooldown <= 0) {
          const aim = Math.atan2(threat.y - agent.y, threat.x - agent.x);
          agent.angle = aim;
          agent.cooldown = 0.7;
          this.combatManager.spawnProjectileFromEntity(
            agent.id,
            'guardia',
            agent.x,
            agent.y,
            aim,
            agent.attackDamage,
            920,
            360
          );
        }
        continue;
      }

      // Hostile AI: Infected, Wolves, Cartel Raiders
      const aggroRange = agent.alertedUntilMs > now ? 520 : agent.ranged ? 380 : 280;
      if (distToPlayer <= aggroRange && player.health > 0) {
        const toPlayerAngle = Math.atan2(player.y - agent.y, player.x - agent.x);
        agent.angle = toPlayerAngle;

        if (agent.ranged) {
          if (distToPlayer > 210) {
            this.moveAgent(agent, toPlayerAngle, agent.speed, dt);
          }
          if (distToPlayer <= agent.attackRange && agent.cooldown <= 0) {
            agent.cooldown = 1.15;
            this.combatManager.spawnProjectileFromEntity(
              agent.id,
              'cartel',
              agent.x,
              agent.y,
              toPlayerAngle + (Math.random() - 0.5) * 0.12,
              agent.attackDamage,
              760,
              420
            );
            this.audioManager.playGameplaySfx('pistol');
          }
        } else {
          if (distToPlayer > agent.attackRange) {
            this.moveAgent(agent, toPlayerAngle, agent.speed, dt);
          } else if (agent.cooldown <= 0) {
            agent.cooldown = 0.95;
            const infAdd = agent.faction === 'infected' ? 6 : 0;
            this.playerManager.applyDamage(
              agent.attackDamage,
              agent.name.es,
              infAdd
            );
            this.combatManager.spawnImpactParticles(player.x, player.y, '#EF4444', 5);
            this.audioManager.playGameplaySfx('hit');
          }
        }
      }
    }
  }

  private moveAgent(
    agent: AIAgentEntity,
    angle: number,
    speed: number,
    dt: number
  ): void {
    agent.angle = angle;
    const nx = agent.x + Math.cos(angle) * speed * dt;
    const ny = agent.y + Math.sin(angle) * speed * dt;
    if (this.worldManager.isWaterAt(nx, ny)) return;

    // Respect blocking structures & walls
    for (const s of this.buildingManager.getStructures()) {
      if (s.blocksMovement && Math.hypot(nx - s.x, ny - s.y) < s.radius + 14) {
        return;
      }
    }
    for (const obs of this.worldManager.getObstacles()) {
      if (nx + 12 > obs.x && nx - 12 < obs.x + obs.w && ny + 12 > obs.y && ny - 12 < obs.y + obs.h) {
        return;
      }
    }

    agent.x = Math.max(460, Math.min(this.worldManager.worldWidth - 40, nx));
    agent.y = Math.max(40, Math.min(this.worldManager.worldHeight - 40, ny));
  }

  private damageAgent(agent: AIAgentEntity, amount: number, killerId: string): void {
    agent.health -= amount;
    agent.alertedUntilMs = Date.now() + 9000;
    this.combatManager.spawnImpactParticles(
      agent.x,
      agent.y,
      agent.faction === 'infected' ? '#A855F7' : '#EF4444',
      6
    );
    this.audioManager.playGameplaySfx('hit');

    if (agent.health <= 0) {
      this.agents = this.agents.filter((a) => a.id !== agent.id);
      if (killerId === this.playerManager.getState().playerId) {
        this.playerManager.recordKill();
        this.playerManager.addXp(agent.xpReward);
        this.playerManager.addCredits(agent.creditReward);
        if (agent.lootDrop) {
          this.inventoryManager.addItem(agent.lootDrop.itemId, agent.lootDrop.quantity);
        }
      }
      this.eventBus.emit('combat:entity_killed', {
        entityId: agent.id,
        archetypeId: agent.archetypeId,
        faction: agent.faction,
        killerId,
        x: agent.x,
        y: agent.y,
      });
    }
  }

  public getAgents(): ReadonlyArray<AIAgentEntity> {
    return this.agents;
  }

  public getAgentCount(): number {
    return this.agents.length;
  }

  public getFrameBudgetMs(): number {
    return this.frameBudgetMs;
  }
}
