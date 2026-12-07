import { EventManager } from '../EventBus';
import { FactionId, ISystem, SystemInitPhase, TickContext } from '../types';
import { AudioManager } from './AudioManager';
import { DataManager } from './DataManager';
import { PlayerManager } from './PlayerManager';
import { WorldManager } from './WorldManager';

export interface Projectile {
  id: string;
  ownerId: string;
  ownerFaction: FactionId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  remainingRange: number;
}

export interface CombatParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface MeleeSlashEffect {
  x: number;
  y: number;
  angle: number;
  life: number;
}

/**
 * CombatManager (Gestor de Combate y Balística v1.1)
 * -----------------------------------------------------------------------------
 * Simulates real-time firearms projectiles, shotgun pellet spread, melee arcs,
 * muzzle flashes, impact particles, and acoustic weapon signatures.
 */
export class CombatManager implements ISystem {
  public readonly systemId = 'CombatManager';
  public readonly phase = SystemInitPhase.DOMAIN;
  public readonly version = '1.1.0';
  public readonly dependencies: readonly string[] = [
    'EventManager',
    'DataManager',
    'PlayerManager',
    'WorldManager',
    'AudioManager',
  ];

  private projectiles: Projectile[] = [];
  private particles: CombatParticle[] = [];
  private meleeSlashes: MeleeSlashEffect[] = [];
  private lastPlayerShotMs = 0;

  constructor(
    private readonly eventBus: EventManager,
    private readonly dataManager: DataManager,
    private readonly playerManager: PlayerManager,
    private readonly worldManager: WorldManager,
    private readonly audioManager: AudioManager
  ) {}

  public initialize(): void {
    this.projectiles = [];
    this.particles = [];
    this.meleeSlashes = [];
  }

  public shutdown(): void {
    this.projectiles = [];
    this.particles = [];
    this.meleeSlashes = [];
  }

  public update(context: TickContext): void {
    if (context.isPaused) return;
    const dt = context.deltaTime;

    // Advance projectiles & collide against static world walls/bunkers
    const obstacles = this.worldManager.getObstacles();
    const aliveProjectiles: Projectile[] = [];

    for (const p of this.projectiles) {
      const stepX = p.vx * dt;
      const stepY = p.vy * dt;
      p.x += stepX;
      p.y += stepY;
      p.remainingRange -= Math.hypot(stepX, stepY);

      if (p.remainingRange <= 0) continue;

      let hitWall = false;
      for (const obs of obstacles) {
        if (!obs.blocksSight) continue;
        if (p.x >= obs.x && p.x <= obs.x + obs.w && p.y >= obs.y && p.y <= obs.y + obs.h) {
          hitWall = true;
          this.spawnImpactParticles(p.x, p.y, '#CBD5E1', 4);
          break;
        }
      }
      if (!hitWall) {
        aliveProjectiles.push(p);
      }
    }
    this.projectiles = aliveProjectiles;

    // Advance particles
    this.particles = this.particles.filter((pt) => {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      return pt.life > 0;
    });

    this.meleeSlashes = this.meleeSlashes.filter((s) => {
      s.life -= dt;
      return s.life > 0;
    });
  }

  public tryPlayerFire(nowMs: number): boolean {
    const player = this.playerManager.getState();
    if (player.health <= 0 || player.activeVehicleId !== null) return false;
    if (this.playerManager.isReloading()) return false;

    const weapon = this.dataManager.getWeapon(player.equippedWeaponId);
    if (!weapon) return false;
    if (nowMs - this.lastPlayerShotMs < weapon.fireRateMs) return false;

    if (weapon.kind === 'melee') {
      this.lastPlayerShotMs = nowMs;
      this.meleeSlashes.push({
        x: player.x,
        y: player.y,
        angle: player.aimAngle,
        life: 0.16,
      });
      this.audioManager.playGameplaySfx('melee');
      this.eventBus.emit('combat:weapon_fired', {
        shooterId: player.playerId,
        weaponId: weapon.id,
        x: player.x,
        y: player.y,
        angle: player.aimAngle,
        noiseRadius: weapon.noiseRadius,
      });
      return true;
    }

    if (!this.playerManager.consumeMagRound(weapon.id)) {
      this.lastPlayerShotMs = nowMs;
      this.audioManager.playGameplaySfx('empty');
      this.playerManager.startReload();
      return false;
    }

    this.lastPlayerShotMs = nowMs;
    const muzzleX = player.x + Math.cos(player.aimAngle) * 20;
    const muzzleY = player.y + Math.sin(player.aimAngle) * 20;

    for (let i = 0; i < weapon.pellets; i++) {
      const spread = (Math.random() - 0.5) * weapon.spreadRad;
      const angle = player.aimAngle + spread;
      this.projectiles.push({
        id: `prj_${nowMs}_${i}_${Math.random().toString(36).slice(2, 5)}`,
        ownerId: player.playerId,
        ownerFaction: 'player',
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(angle) * weapon.projectileSpeed,
        vy: Math.sin(angle) * weapon.projectileSpeed,
        damage: weapon.damage,
        remainingRange: weapon.range,
      });
    }

    this.spawnImpactParticles(muzzleX, muzzleY, '#FBBF24', 5);
    this.audioManager.playGameplaySfx(weapon.kind);
    this.eventBus.emit('combat:weapon_fired', {
      shooterId: player.playerId,
      weaponId: weapon.id,
      x: player.x,
      y: player.y,
      angle: player.aimAngle,
      noiseRadius: weapon.noiseRadius,
    });
    return true;
  }

  public spawnProjectileFromEntity(
    ownerId: string,
    ownerFaction: FactionId,
    x: number,
    y: number,
    angle: number,
    damage: number,
    speed: number,
    range: number
  ): void {
    this.projectiles.push({
      id: `prj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      ownerId,
      ownerFaction,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      damage,
      remainingRange: range,
    });
    this.spawnImpactParticles(x, y, '#F59E0B', 3);
  }

  public consumeProjectile(id: string): void {
    this.projectiles = this.projectiles.filter((p) => p.id !== id);
  }

  public spawnImpactParticles(x: number, y: number, color: string, count = 6): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 140;
      const life = 0.15 + Math.random() * 0.2;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life,
        maxLife: life,
        color,
        size: 2 + Math.random() * 2.5,
      });
    }
  }

  public getProjectiles(): ReadonlyArray<Projectile> {
    return this.projectiles;
  }

  public getParticles(): ReadonlyArray<CombatParticle> {
    return this.particles;
  }

  public getMeleeSlashes(): ReadonlyArray<MeleeSlashEffect> {
    return this.meleeSlashes;
  }
}
