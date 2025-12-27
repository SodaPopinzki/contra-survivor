import { Enemy } from './Enemy';
import type { EnemyType } from './Enemy';
import { WAVE_CONFIG, GAME_CONFIG } from '../utils/constants';
import { randomRange } from '../utils/helpers';

export class WaveManager {
  currentWave: number = 1;
  enemiesThisWave: number = 0;
  enemiesSpawned: number = 0;
  lastSpawnTime: number = 0;
  spawnRate: number = WAVE_CONFIG.INITIAL_SPAWN_RATE;
  waveComplete: boolean = false;
  isBossWave: boolean = false;

  constructor() {
    this.calculateWaveSettings();
  }

  private calculateWaveSettings(): void {
    this.isBossWave = this.currentWave % WAVE_CONFIG.BOSS_WAVE_INTERVAL === 0;

    if (this.isBossWave) {
      this.enemiesThisWave = 1; // Just the boss
    } else {
      this.enemiesThisWave =
        WAVE_CONFIG.ENEMIES_PER_WAVE_BASE +
        (this.currentWave - 1) * WAVE_CONFIG.ENEMIES_PER_WAVE_INCREMENT;
    }

    this.enemiesSpawned = 0;
    this.waveComplete = false;

    // Increase spawn rate each wave
    this.spawnRate = Math.max(
      WAVE_CONFIG.MIN_SPAWN_RATE,
      WAVE_CONFIG.INITIAL_SPAWN_RATE - (this.currentWave - 1) * WAVE_CONFIG.SPAWN_RATE_DECREASE
    );
  }

  nextWave(): void {
    this.currentWave++;
    this.calculateWaveSettings();
  }

  shouldSpawn(currentTime: number): boolean {
    if (this.waveComplete || this.enemiesSpawned >= this.enemiesThisWave) {
      this.waveComplete = true;
      return false;
    }

    return currentTime - this.lastSpawnTime >= this.spawnRate;
  }

  spawnEnemy(currentTime: number): Enemy | null {
    if (!this.shouldSpawn(currentTime)) {
      return null;
    }

    this.lastSpawnTime = currentTime;
    this.enemiesSpawned++;

    let type: EnemyType;

    if (this.isBossWave) {
      type = 'BOSS';
    } else {
      // Random enemy type based on wave difficulty
      const rand = Math.random();
      if (this.currentWave < 3) {
        // Early waves: mostly grunts
        type = rand < 0.8 ? 'GRUNT' : 'RUNNER';
      } else if (this.currentWave < 6) {
        // Mid waves: mix of grunts and runners
        type = rand < 0.5 ? 'GRUNT' : rand < 0.9 ? 'RUNNER' : 'TANK';
      } else {
        // Late waves: all types
        type = rand < 0.3 ? 'GRUNT' : rand < 0.6 ? 'RUNNER' : 'TANK';
      }
    }

    // Random horizontal spawn position (spread across screen)
    const spawnX = randomRange(
      GAME_CONFIG.CANVAS_WIDTH * 0.2,
      GAME_CONFIG.CANVAS_WIDTH * 0.8
    );

    return new Enemy(type, spawnX);
  }

  isWaveComplete(): boolean {
    return this.waveComplete;
  }

  reset(): void {
    this.currentWave = 1;
    this.calculateWaveSettings();
  }
}
