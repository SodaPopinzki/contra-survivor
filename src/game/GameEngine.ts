import { Enemy } from './Enemy';
import { Projectile } from './Projectile';
import { Weapon } from './Weapon';
import { WaveManager } from './WaveManager';
import { GAME_CONFIG, LEVEL_CONFIG } from '../utils/constants';
import { circleCollision } from '../utils/helpers';

export interface GameState {
  isRunning: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  playerHealth: number;
  playerMaxHealth: number;
  playerXP: number;
  playerLevel: number;
  xpToNextLevel: number;
  wave: number;
  score: number;
  enemies: Enemy[];
  projectiles: Projectile[];
  weapons: Weapon[];
  activeWeaponIndex: number;
  showLevelUp: boolean;
}

export class GameEngine {
  state: GameState;
  waveManager: WaveManager;
  lastUpdateTime: number = 0;
  autoFireInterval: number = 0;

  constructor() {
    this.waveManager = new WaveManager();
    this.state = this.initializeState();
  }

  private initializeState(): GameState {
    return {
      isRunning: false,
      isPaused: false,
      isGameOver: false,
      playerHealth: GAME_CONFIG.PLAYER_START_HEALTH,
      playerMaxHealth: GAME_CONFIG.PLAYER_MAX_HEALTH,
      playerXP: 0,
      playerLevel: 1,
      xpToNextLevel: LEVEL_CONFIG.XP_PER_LEVEL,
      wave: 1,
      score: 0,
      enemies: [],
      projectiles: [],
      weapons: [new Weapon('PULSE_RIFLE')],
      activeWeaponIndex: 0,
      showLevelUp: false,
    };
  }

  start(): void {
    this.state.isRunning = true;
    this.lastUpdateTime = performance.now();
  }

  pause(): void {
    this.state.isPaused = !this.state.isPaused;
  }

  reset(): void {
    this.waveManager.reset();
    this.state = this.initializeState();
    this.start();
  }

  update(currentTime: number): void {
    if (!this.state.isRunning || this.state.isPaused || this.state.isGameOver) {
      return;
    }

    const deltaTime = currentTime - this.lastUpdateTime;
    this.lastUpdateTime = currentTime;

    // Auto-fire
    this.handleAutoFire(currentTime);

    // Update projectiles
    this.updateProjectiles(deltaTime);

    // Update enemies
    this.updateEnemies(deltaTime);

    // Check collisions
    this.checkCollisions();

    // Spawn enemies
    this.spawnEnemies(currentTime);

    // Check wave completion
    this.checkWaveCompletion();

    // Check game over
    if (this.state.playerHealth <= 0) {
      this.state.isGameOver = true;
    }
  }

  private handleAutoFire(currentTime: number): void {
    // Auto-fire at the nearest enemy or center screen if no enemies
    const weapon = this.state.weapons[this.state.activeWeaponIndex];
    if (!weapon) return;

    let targetX = GAME_CONFIG.CANVAS_WIDTH / 2;
    let targetY = GAME_CONFIG.CANVAS_HEIGHT / 2;

    // Find nearest enemy
    let nearestEnemy: Enemy | null = null;
    let nearestDist = Infinity;

    for (const enemy of this.state.enemies) {
      if (enemy.isDead) continue;
      const dist = enemy.z;
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestEnemy = enemy;
      }
    }

    if (nearestEnemy) {
      targetX = nearestEnemy.x;
      targetY = nearestEnemy.y;
    }

    // Fire from bottom center (weapon position)
    const fireX = GAME_CONFIG.CANVAS_WIDTH / 2;
    const fireY = GAME_CONFIG.CANVAS_HEIGHT - 50;

    const newProjectiles = weapon.fire(fireX, fireY, targetX, targetY, currentTime);
    this.state.projectiles.push(...newProjectiles);
  }

  private updateProjectiles(deltaTime: number): void {
    for (const projectile of this.state.projectiles) {
      projectile.update(deltaTime);
    }

    // Remove dead projectiles
    this.state.projectiles = this.state.projectiles.filter((p) => !p.isDead);
  }

  private updateEnemies(deltaTime: number): void {
    for (const enemy of this.state.enemies) {
      enemy.update(deltaTime);

      // If enemy reached player, deal damage
      if (enemy.reachedPlayer && !enemy.isDead) {
        this.state.playerHealth -= enemy.damage;
        enemy.isDead = true; // Remove enemy after dealing damage
      }
    }

    // Remove dead enemies
    this.state.enemies = this.state.enemies.filter((e) => !e.isDead);
  }

  private checkCollisions(): void {
    for (const projectile of this.state.projectiles) {
      if (projectile.isDead) continue;

      for (const enemy of this.state.enemies) {
        if (enemy.isDead) continue;

        // Simple 2D collision for now
        const collision = circleCollision(
          projectile.x,
          projectile.y,
          projectile.getCollisionRadius(),
          enemy.x,
          enemy.y,
          enemy.getCollisionRadius()
        );

        if (collision) {
          projectile.isDead = true;
          const killed = enemy.takeDamage(projectile.damage);

          if (killed) {
            this.state.score += enemy.xp;
            this.addXP(enemy.xp);
          }
          break;
        }
      }
    }
  }

  private addXP(amount: number): void {
    this.state.playerXP += amount;

    if (this.state.playerXP >= this.state.xpToNextLevel) {
      this.levelUp();
    }
  }

  private levelUp(): void {
    this.state.playerLevel++;
    this.state.playerXP -= this.state.xpToNextLevel;
    this.state.xpToNextLevel = Math.floor(
      this.state.xpToNextLevel * LEVEL_CONFIG.XP_MULTIPLIER
    );

    // Show level up modal
    this.state.showLevelUp = true;
    this.state.isPaused = true;
  }

  private spawnEnemies(currentTime: number): void {
    const enemy = this.waveManager.spawnEnemy(currentTime);
    if (enemy) {
      this.state.enemies.push(enemy);
    }
  }

  private checkWaveCompletion(): void {
    if (this.waveManager.isWaveComplete() && this.state.enemies.length === 0) {
      this.waveManager.nextWave();
      this.state.wave = this.waveManager.currentWave;
    }
  }

  // Called when player selects an upgrade
  selectUpgrade(_upgradeType: string): void {
    // Simple implementation for Phase 1 - always upgrade the weapon
    const weapon = this.state.weapons[0];
    weapon.upgrade();

    this.state.showLevelUp = false;
    this.state.isPaused = false;
  }

  getState(): GameState {
    return this.state;
  }
}
