# Contra Survivor

A first-person Vampire Survivor-style wave shooter with NES Contra aesthetic.

## Game Concept

- **First-person perspective** - You're stationary, defending your position
- **Enemies spawn from the front**, rushing toward you along the Z-axis
- **Auto-attacking weapons** that fire at enemies automatically
- **Wave-based survival** with increasing difficulty
- **Boss fights** every 5 waves
- **XP and level-up system** for weapon and stat upgrades

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- HTML5 Canvas (no external game engines)

## Phase 1 Features ✅

### Implemented:
- ✅ Project setup with Vite + React + TypeScript + Tailwind
- ✅ Game loop with requestAnimationFrame
- ✅ 3D perspective corridor rendering with grid floor
- ✅ Enemy system with approach behavior (Grunts, Runners, Tanks, Bosses)
- ✅ Auto-fire weapon system (Pulse Rifle starter weapon)
- ✅ Projectile system with visual effects
- ✅ Collision detection between projectiles and enemies
- ✅ Wave manager with progressive difficulty
- ✅ HUD with health, XP, wave counter, and weapon display
- ✅ Level-up system with upgrade modal
- ✅ Boss waves every 5 waves
- ✅ Game over and restart functionality
- ✅ Retro CRT/scanline visual effects

## How to Play

### Controls:
- **Auto-aim** - Weapons automatically target the nearest enemy
- **Auto-fire** - Weapons fire automatically
- **P** - Pause/Resume game
- **R** - Restart after game over

### Objective:
Survive as many waves as possible! Enemies approach from the distance, and you must shoot them before they reach you. Collect XP to level up and choose upgrades.

## Development

### Install dependencies:
```bash
npm install
```

### Run development server:
```bash
npm run dev
```

### Build for production:
```bash
npm run build
```

## Game Mechanics

### Enemy Types:
- **Grunt** (Green) - Basic enemy, slow, low HP
- **Runner** (Orange) - Fast enemy, medium HP
- **Tank** (Red) - Slow, high HP, heavy damage
- **Boss** (Purple) - Appears every 5 waves, very high HP

### Weapon System:
- **Pulse Rifle** - Starter weapon, balanced stats
- **Spread Gun** - Multiple projectiles (not yet implemented)
- **Laser** - Fast, low damage rapid-fire (not yet implemented)
- **Flamethrower** - Close range, continuous damage (not yet implemented)
- **Railgun** - Piercing, high damage (not yet implemented)

### Upgrades:
- Increased Damage - +20% weapon damage
- Faster Fire Rate - +10% fire rate
- Health Boost - +25 max health

## Future Phases

### Phase 2 (Planned):
- Multiple weapon types
- More upgrade varieties
- Better visual effects (explosions, particle effects)
- Sound effects and music
- More enemy attack patterns
- Special boss abilities

### Phase 3 (Planned):
- Power-ups and pickups
- Multiple weapon slots
- Weapon synergies
- Achievement system
- High score leaderboard

## File Structure

```
/contra-survivor
├── src/
│   ├── components/
│   │   ├── Game.tsx              # Main game component
│   │   ├── GameCanvas.tsx        # Canvas rendering
│   │   ├── HUD.tsx               # UI overlay
│   │   ├── LevelUpModal.tsx      # Upgrade selection
│   │   └── MainMenu.tsx          # Start screen
│   ├── game/
│   │   ├── GameEngine.ts         # Core game loop
│   │   ├── Enemy.ts              # Enemy classes
│   │   ├── Weapon.ts             # Weapon system
│   │   ├── Projectile.ts         # Projectile rendering
│   │   └── WaveManager.ts        # Wave/spawn logic
│   ├── hooks/
│   │   └── useGameLoop.ts        # Game loop hook
│   ├── utils/
│   │   ├── constants.ts          # Game configuration
│   │   └── helpers.ts            # Utility functions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Visual Design

- **Color Palette** - NES Contra colors (blues, reds, greens, orange)
- **Perspective** - 3D corridor with vanishing point
- **Effects** - Scanlines, CRT glow, muzzle flash
- **Style** - Retro pixel aesthetic with modern rendering

## Credits

Inspired by Vampire Survivors and Contra (NES).
