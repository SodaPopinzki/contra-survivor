import type { GameState } from '../game/GameEngine';

interface HUDProps {
  gameState: GameState;
}

export function HUD({ gameState }: HUDProps) {
  const healthPercent = (gameState.playerHealth / gameState.playerMaxHealth) * 100;
  const xpPercent = (gameState.playerXP / gameState.xpToNextLevel) * 100;

  return (
    <div className="absolute inset-0 pointer-events-none text-white font-mono">
      {/* Top Bar */}
      <div className="flex justify-between items-start p-4">
        {/* Wave Counter */}
        <div className="bg-black/80 border-2 border-contra-blue px-4 py-2">
          <div className="text-xs text-contra-blue">WAVE</div>
          <div className="text-2xl font-bold">{gameState.wave}</div>
        </div>

        {/* Score */}
        <div className="bg-black/80 border-2 border-contra-green px-4 py-2">
          <div className="text-xs text-contra-green">SCORE</div>
          <div className="text-xl font-bold">{gameState.score}</div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
        {/* Health Bar */}
        <div className="bg-black/80 border-2 border-contra-red px-4 py-2 w-64">
          <div className="text-xs text-contra-red mb-1">HEALTH</div>
          <div className="w-full bg-gray-800 h-6 border border-gray-600">
            <div
              className="bg-contra-red h-full transition-all duration-200"
              style={{ width: `${Math.max(0, healthPercent)}%` }}
            />
          </div>
          <div className="text-xs mt-1 text-right">
            {Math.max(0, Math.floor(gameState.playerHealth))} /{' '}
            {gameState.playerMaxHealth}
          </div>
        </div>

        {/* XP Bar (Center) */}
        <div className="bg-black/80 border-2 border-contra-green px-4 py-2 flex-1 mx-4 max-w-xs">
          <div className="text-xs text-contra-green mb-1 text-center">
            LEVEL {gameState.playerLevel}
          </div>
          <div className="w-full bg-gray-800 h-6 border border-gray-600">
            <div
              className="bg-contra-green h-full transition-all duration-200"
              style={{ width: `${Math.min(100, xpPercent)}%` }}
            />
          </div>
          <div className="text-xs mt-1 text-center">
            {gameState.playerXP} / {gameState.xpToNextLevel} XP
          </div>
        </div>

        {/* Weapon Display */}
        <div className="bg-black/80 border-2 border-contra-blue px-4 py-2 w-64">
          <div className="text-xs text-contra-blue mb-1">WEAPON</div>
          <div className="font-bold">
            {gameState.weapons[gameState.activeWeaponIndex]?.name || 'None'}
          </div>
          <div className="text-xs">
            LVL {gameState.weapons[gameState.activeWeaponIndex]?.level || 1}
          </div>
        </div>
      </div>

      {/* Game Over */}
      {gameState.isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 pointer-events-auto">
          <div className="bg-black border-4 border-contra-red p-8 text-center">
            <div className="text-4xl font-bold text-contra-red mb-4">GAME OVER</div>
            <div className="text-xl mb-2">Wave: {gameState.wave}</div>
            <div className="text-xl mb-4">Score: {gameState.score}</div>
            <div className="text-sm text-gray-400">Press R to restart</div>
          </div>
        </div>
      )}

      {/* Pause */}
      {gameState.isPaused && !gameState.showLevelUp && !gameState.isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-black border-4 border-contra-blue p-8 text-center">
            <div className="text-3xl font-bold">PAUSED</div>
          </div>
        </div>
      )}
    </div>
  );
}
