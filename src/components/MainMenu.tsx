interface MainMenuProps {
  onStart: () => void;
}

export function MainMenu({ onStart }: MainMenuProps) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold mb-4 text-contra-blue tracking-wider">
            CONTRA
          </h1>
          <h2 className="text-4xl font-bold text-contra-red tracking-wider">
            SURVIVOR
          </h2>
        </div>

        {/* Subtitle */}
        <div className="mb-8 text-gray-400 text-sm">
          A first-person wave survival shooter
        </div>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="bg-contra-blue hover:bg-contra-green border-4 border-white px-12 py-4 text-2xl font-bold text-white transition-all transform hover:scale-105"
        >
          START GAME
        </button>

        {/* Controls */}
        <div className="mt-12 text-left inline-block">
          <div className="text-contra-green font-bold mb-2">CONTROLS:</div>
          <div className="text-sm text-gray-300 space-y-1">
            <div>• Auto-aim and auto-fire</div>
            <div>• Survive the waves</div>
            <div>• Collect XP and level up</div>
            <div>• P - Pause</div>
            <div>• R - Restart (when game over)</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-xs text-gray-600">
          <div>NES Contra aesthetic • Wave-based survival • Boss fights every 5 waves</div>
        </div>
      </div>
    </div>
  );
}
