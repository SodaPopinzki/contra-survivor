// Game configuration constants
export const GAME_CONFIG = {
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 600,
  FPS: 60,
  PLAYER_MAX_HEALTH: 100,
  PLAYER_START_HEALTH: 100,
} as const;

// Enemy configuration
export const ENEMY_CONFIG = {
  SPAWN_DISTANCE: 500, // How far away enemies spawn (Z-axis)
  ATTACK_DISTANCE: 50, // How close before they damage player
  GRUNT: {
    SPEED: 1.5,
    HEALTH: 30,
    DAMAGE: 10,
    XP: 5,
    SIZE: 30,
    COLOR: '#00A800',
  },
  RUNNER: {
    SPEED: 3,
    HEALTH: 20,
    DAMAGE: 5,
    XP: 8,
    SIZE: 25,
    COLOR: '#FC9838',
  },
  TANK: {
    SPEED: 0.8,
    HEALTH: 100,
    DAMAGE: 25,
    XP: 15,
    SIZE: 40,
    COLOR: '#D82800',
  },
  BOSS: {
    SPEED: 0.5,
    HEALTH: 500,
    DAMAGE: 30,
    XP: 100,
    SIZE: 80,
    COLOR: '#8800D8',
  },
} as const;

// Weapon configuration
export const WEAPON_CONFIG = {
  PULSE_RIFLE: {
    NAME: 'Pulse Rifle',
    FIRE_RATE: 200, // ms between shots
    DAMAGE: 10,
    PROJECTILE_SPEED: 8,
    SPREAD: 0,
    COLOR: '#2C4C94',
  },
  SPREAD_GUN: {
    NAME: 'Spread Gun',
    FIRE_RATE: 300,
    DAMAGE: 8,
    PROJECTILE_SPEED: 7,
    SPREAD: 3, // number of projectiles
    COLOR: '#00A800',
  },
  LASER: {
    NAME: 'Laser',
    FIRE_RATE: 100,
    DAMAGE: 5,
    PROJECTILE_SPEED: 15,
    SPREAD: 0,
    COLOR: '#D82800',
  },
} as const;

// Level progression
export const LEVEL_CONFIG = {
  XP_PER_LEVEL: 50,
  XP_MULTIPLIER: 1.5, // XP needed multiplier per level
} as const;

// Wave configuration
export const WAVE_CONFIG = {
  INITIAL_SPAWN_RATE: 2000, // ms between spawns
  SPAWN_RATE_DECREASE: 100, // ms decrease per wave
  MIN_SPAWN_RATE: 500,
  ENEMIES_PER_WAVE_BASE: 10,
  ENEMIES_PER_WAVE_INCREMENT: 3,
  BOSS_WAVE_INTERVAL: 5, // Boss every 5 waves
} as const;

// Colors (NES palette)
export const COLORS = {
  BACKGROUND: '#0C0C0C',
  CORRIDOR_DARK: '#1C1C1C',
  CORRIDOR_LIGHT: '#2C2C2C',
  GRID: '#2C4C94',
  MUZZLE_FLASH: '#FC9838',
  HEALTH_BAR: '#D82800',
  XP_BAR: '#00A800',
  UI_TEXT: '#FCFCFC',
} as const;
