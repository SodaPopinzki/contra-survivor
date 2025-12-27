import { ENEMY_CONFIG, GAME_CONFIG } from '../utils/constants';
import { depthToScale, depthToY } from '../utils/helpers';

export type EnemyType = 'GRUNT' | 'RUNNER' | 'TANK' | 'BOSS';

export class Enemy {
  id: string;
  type: EnemyType;
  x: number; // Screen X position (horizontal)
  y: number; // Screen Y position (calculated from z)
  z: number; // Depth (distance from player)
  health: number;
  maxHealth: number;
  speed: number;
  damage: number;
  xp: number;
  size: number;
  color: string;
  isDead: boolean = false;
  reachedPlayer: boolean = false;

  constructor(type: EnemyType, spawnX: number = 0) {
    this.id = `enemy-${Date.now()}-${Math.random()}`;
    this.type = type;

    const config = ENEMY_CONFIG[type];
    this.health = config.HEALTH;
    this.maxHealth = config.HEALTH;
    this.speed = config.SPEED;
    this.damage = config.DAMAGE;
    this.xp = config.XP;
    this.size = config.SIZE;
    this.color = config.COLOR;

    // Position
    this.x = spawnX;
    this.z = ENEMY_CONFIG.SPAWN_DISTANCE;
    this.y = depthToY(this.z, ENEMY_CONFIG.SPAWN_DISTANCE, GAME_CONFIG.CANVAS_HEIGHT);
  }

  update(deltaTime: number): void {
    if (this.isDead || this.reachedPlayer) return;

    // Move toward player (decrease z)
    this.z -= this.speed * (deltaTime / 16.67); // Normalize to 60fps

    // Update screen Y based on depth
    this.y = depthToY(this.z, ENEMY_CONFIG.SPAWN_DISTANCE, GAME_CONFIG.CANVAS_HEIGHT);

    // Check if reached player
    if (this.z <= ENEMY_CONFIG.ATTACK_DISTANCE) {
      this.reachedPlayer = true;
    }
  }

  takeDamage(amount: number): boolean {
    this.health -= amount;
    if (this.health <= 0) {
      this.isDead = true;
      return true; // Enemy killed
    }
    return false;
  }

  getScale(): number {
    return depthToScale(this.z, ENEMY_CONFIG.SPAWN_DISTANCE);
  }

  getScreenSize(): number {
    return this.size * this.getScale();
  }

  // Get position for collision detection
  getCollisionRadius(): number {
    return this.getScreenSize() / 2;
  }
}
