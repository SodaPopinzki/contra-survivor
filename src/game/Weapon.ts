import { WEAPON_CONFIG } from '../utils/constants';
import { Projectile } from './Projectile';

export type WeaponType = 'PULSE_RIFLE' | 'SPREAD_GUN' | 'LASER';

export class Weapon {
  type: WeaponType;
  name: string;
  fireRate: number; // ms between shots
  damage: number;
  projectileSpeed: number;
  spread: number; // number of projectiles for spread weapons
  color: string;
  lastFireTime: number = 0;
  level: number = 1;

  constructor(type: WeaponType) {
    this.type = type;
    const config = WEAPON_CONFIG[type];
    this.name = config.NAME;
    this.fireRate = config.FIRE_RATE;
    this.damage = config.DAMAGE;
    this.projectileSpeed = config.PROJECTILE_SPEED;
    this.spread = config.SPREAD;
    this.color = config.COLOR;
  }

  canFire(currentTime: number): boolean {
    return currentTime - this.lastFireTime >= this.fireRate;
  }

  fire(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    currentTime: number
  ): Projectile[] {
    if (!this.canFire(currentTime)) {
      return [];
    }

    this.lastFireTime = currentTime;
    const projectiles: Projectile[] = [];

    if (this.spread === 0) {
      // Single shot
      projectiles.push(
        new Projectile(
          startX,
          startY,
          targetX,
          targetY,
          this.projectileSpeed,
          this.damage,
          this.color
        )
      );
    } else {
      // Spread shot
      const angleStep = Math.PI / 12; // 15 degrees between shots
      const startAngle = -((this.spread - 1) / 2) * angleStep;

      for (let i = 0; i < this.spread; i++) {
        const angle = startAngle + i * angleStep;
        const baseAngle = Math.atan2(targetY - startY, targetX - startX);
        const finalAngle = baseAngle + angle;

        const distance = 500; // Arbitrary distance for target calculation
        const spreadTargetX = startX + Math.cos(finalAngle) * distance;
        const spreadTargetY = startY + Math.sin(finalAngle) * distance;

        projectiles.push(
          new Projectile(
            startX,
            startY,
            spreadTargetX,
            spreadTargetY,
            this.projectileSpeed,
            this.damage,
            this.color
          )
        );
      }
    }

    return projectiles;
  }

  upgrade(): void {
    this.level++;
    // Improve stats on upgrade
    this.damage = Math.floor(this.damage * 1.2);
    this.fireRate = Math.max(50, Math.floor(this.fireRate * 0.9)); // Faster fire rate
  }
}
