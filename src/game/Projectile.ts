import { GAME_CONFIG } from '../utils/constants';

export class Projectile {
  id: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  damage: number;
  color: string;
  isDead: boolean = false;
  velocityX: number;
  velocityY: number;

  constructor(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    speed: number,
    damage: number,
    color: string
  ) {
    this.id = `projectile-${Date.now()}-${Math.random()}`;
    this.x = startX;
    this.y = startY;
    this.targetX = targetX;
    this.targetY = targetY;
    this.speed = speed;
    this.damage = damage;
    this.color = color;

    // Calculate velocity
    const dx = targetX - startX;
    const dy = targetY - startY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 0) {
      this.velocityX = (dx / dist) * speed;
      this.velocityY = (dy / dist) * speed;
    } else {
      this.velocityX = 0;
      this.velocityY = -speed; // Default upward
    }
  }

  update(deltaTime: number): void {
    if (this.isDead) return;

    // Move projectile
    const speedMultiplier = deltaTime / 16.67; // Normalize to 60fps
    this.x += this.velocityX * speedMultiplier;
    this.y += this.velocityY * speedMultiplier;

    // Kill if off screen
    if (
      this.x < -50 ||
      this.x > GAME_CONFIG.CANVAS_WIDTH + 50 ||
      this.y < -50 ||
      this.y > GAME_CONFIG.CANVAS_HEIGHT + 50
    ) {
      this.isDead = true;
    }
  }

  getCollisionRadius(): number {
    return 3; // Small collision radius for projectiles
  }
}
