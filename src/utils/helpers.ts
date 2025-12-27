// Math and utility helper functions

export function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(randomRange(min, max));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

// Calculate distance between two points in 2D
export function distance2D(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

// Check circle collision
export function circleCollision(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number
): boolean {
  const dist = distance2D(x1, y1, x2, y2);
  return dist < r1 + r2;
}

// Convert Z-depth to screen scale (perspective)
export function depthToScale(z: number, maxZ: number): number {
  // Objects farther away (higher z) are smaller
  const minScale = 0.1;
  const maxScale = 1.0;
  const t = clamp(z / maxZ, 0, 1);
  return lerp(maxScale, minScale, t);
}

// Convert Z-depth to screen Y position (perspective)
export function depthToY(z: number, maxZ: number, canvasHeight: number): number {
  const horizonY = canvasHeight * 0.3; // Vanishing point at 30% from top
  const bottomY = canvasHeight * 0.8; // Bottom of play area
  const t = clamp(z / maxZ, 0, 1);
  return lerp(bottomY, horizonY, t);
}
