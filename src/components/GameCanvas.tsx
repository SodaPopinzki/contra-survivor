import { useEffect, useRef } from 'react';
import type { GameState } from '../game/GameEngine';
import { GAME_CONFIG, COLORS } from '../utils/constants';

interface GameCanvasProps {
  gameState: GameState;
}

export function GameCanvas({ gameState }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = COLORS.BACKGROUND;
    ctx.fillRect(0, 0, GAME_CONFIG.CANVAS_WIDTH, GAME_CONFIG.CANVAS_HEIGHT);

    // Draw corridor background
    drawCorridor(ctx);

    // Draw projectiles
    for (const projectile of gameState.projectiles) {
      drawProjectile(ctx, projectile);
    }

    // Draw enemies
    for (const enemy of gameState.enemies) {
      drawEnemy(ctx, enemy);
    }

    // Draw weapon at bottom
    drawWeapon(ctx, gameState);

    // Draw scanline effect
    drawScanlines(ctx);
  }, [gameState]);

  const drawCorridor = (ctx: CanvasRenderingContext2D) => {
    const width = GAME_CONFIG.CANVAS_WIDTH;
    const height = GAME_CONFIG.CANVAS_HEIGHT;
    const horizonY = height * 0.3;

    // Draw perspective grid floor
    ctx.save();

    // Floor gradient
    const gradient = ctx.createLinearGradient(0, horizonY, 0, height);
    gradient.addColorStop(0, COLORS.CORRIDOR_DARK);
    gradient.addColorStop(1, COLORS.CORRIDOR_LIGHT);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Draw grid lines for depth effect
    ctx.strokeStyle = COLORS.GRID;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;

    // Horizontal lines (depth)
    for (let i = 0; i < 10; i++) {
      const y = horizonY + ((height - horizonY) / 10) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Vertical lines converging to center
    const centerX = width / 2;
    const numLines = 8;
    for (let i = -numLines; i <= numLines; i++) {
      if (i === 0) continue;
      const xBottom = centerX + (width / numLines) * i;
      ctx.beginPath();
      ctx.moveTo(centerX, horizonY);
      ctx.lineTo(xBottom, height);
      ctx.stroke();
    }

    // Walls
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = COLORS.CORRIDOR_DARK;
    // Left wall
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(0, height);
    ctx.lineTo(width * 0.2, height);
    ctx.lineTo(width * 0.3, horizonY);
    ctx.closePath();
    ctx.fill();

    // Right wall
    ctx.beginPath();
    ctx.moveTo(width, horizonY);
    ctx.lineTo(width, height);
    ctx.lineTo(width * 0.8, height);
    ctx.lineTo(width * 0.7, horizonY);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  const drawProjectile = (ctx: CanvasRenderingContext2D, projectile: any) => {
    ctx.save();
    ctx.fillStyle = projectile.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = projectile.color;

    // Draw bullet as small circle
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, 3, 0, Math.PI * 2);
    ctx.fill();

    // Draw trail
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(
      projectile.x - projectile.velocityX * 2,
      projectile.y - projectile.velocityY * 2,
      2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.restore();
  };

  const drawEnemy = (ctx: CanvasRenderingContext2D, enemy: any) => {
    ctx.save();

    const size = enemy.getScreenSize();
    const x = enemy.x;
    const y = enemy.y;

    // Draw enemy as simple geometric shape
    ctx.fillStyle = enemy.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;

    if (enemy.type === 'BOSS') {
      // Boss - large hexagon
      drawPolygon(ctx, x, y, size / 2, 6);
    } else if (enemy.type === 'TANK') {
      // Tank - square
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
      ctx.strokeRect(x - size / 2, y - size / 2, size, size);
    } else {
      // Grunt/Runner - circle
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Draw health bar for damaged enemies
    if (enemy.health < enemy.maxHealth) {
      const barWidth = size;
      const barHeight = 4;
      const barX = x - barWidth / 2;
      const barY = y - size / 2 - 10;

      // Background
      ctx.fillStyle = '#333';
      ctx.fillRect(barX, barY, barWidth, barHeight);

      // Health
      const healthPercent = enemy.health / enemy.maxHealth;
      ctx.fillStyle = healthPercent > 0.5 ? COLORS.XP_BAR : COLORS.HEALTH_BAR;
      ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);
    }

    ctx.restore();
  };

  const drawPolygon = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    sides: number
  ) => {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  const drawWeapon = (ctx: CanvasRenderingContext2D, gameState: GameState) => {
    const weapon = gameState.weapons[gameState.activeWeaponIndex];
    if (!weapon) return;

    ctx.save();
    const centerX = GAME_CONFIG.CANVAS_WIDTH / 2;
    const bottomY = GAME_CONFIG.CANVAS_HEIGHT - 30;

    // Draw simple weapon representation
    ctx.fillStyle = weapon.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;

    // Weapon barrel
    ctx.fillRect(centerX - 8, bottomY - 40, 16, 40);
    ctx.strokeRect(centerX - 8, bottomY - 40, 16, 40);

    // Weapon body
    ctx.fillRect(centerX - 20, bottomY - 20, 40, 20);
    ctx.strokeRect(centerX - 20, bottomY - 20, 40, 20);

    // Muzzle flash effect (if recently fired)
    const timeSinceLastFire = performance.now() - weapon.lastFireTime;
    if (timeSinceLastFire < 100) {
      ctx.fillStyle = COLORS.MUZZLE_FLASH;
      ctx.globalAlpha = 1 - timeSinceLastFire / 100;
      ctx.beginPath();
      ctx.arc(centerX, bottomY - 40, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  const drawScanlines = (ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#000';

    for (let y = 0; y < GAME_CONFIG.CANVAS_HEIGHT; y += 4) {
      ctx.fillRect(0, y, GAME_CONFIG.CANVAS_WIDTH, 2);
    }

    ctx.restore();
  };

  return (
    <canvas
      ref={canvasRef}
      width={GAME_CONFIG.CANVAS_WIDTH}
      height={GAME_CONFIG.CANVAS_HEIGHT}
      className="border-4 border-contra-blue crt-effect"
    />
  );
}
