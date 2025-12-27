import { useState, useEffect, useCallback, useRef } from 'react';
import { GameEngine } from '../game/GameEngine';
import { GameCanvas } from './GameCanvas';
import { HUD } from './HUD';
import { LevelUpModal } from './LevelUpModal';
import { MainMenu } from './MainMenu';
import { useGameLoop } from '../hooks/useGameLoop';

export function Game() {
  const [gameStarted, setGameStarted] = useState(false);
  const [, setForceUpdate] = useState(0);
  const engineRef = useRef<GameEngine | null>(null);

  // Initialize game engine
  useEffect(() => {
    engineRef.current = new GameEngine();
  }, []);

  // Force component re-render to show updated game state
  const forceUpdate = useCallback(() => {
    setForceUpdate((n) => n + 1);
  }, []);

  // Game loop
  useGameLoop(
    useCallback(
      (time: number) => {
        if (engineRef.current) {
          engineRef.current.update(time);
          forceUpdate();
        }
      },
      [forceUpdate]
    ),
    gameStarted
  );

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!engineRef.current) return;

      const state = engineRef.current.getState();

      if (e.key === 'p' || e.key === 'P') {
        engineRef.current.pause();
      }

      if ((e.key === 'r' || e.key === 'R') && state.isGameOver) {
        engineRef.current.reset();
        forceUpdate();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [forceUpdate]);

  const handleStart = () => {
    if (engineRef.current) {
      engineRef.current.start();
      setGameStarted(true);
    }
  };

  const handleUpgradeSelect = (upgradeType: string) => {
    if (engineRef.current) {
      engineRef.current.selectUpgrade(upgradeType);
      forceUpdate();
    }
  };

  if (!gameStarted) {
    return <MainMenu onStart={handleStart} />;
  }

  const gameState = engineRef.current?.getState();
  if (!gameState) return null;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="relative">
        <GameCanvas gameState={gameState} />
        <HUD gameState={gameState} />
        {gameState.showLevelUp && (
          <LevelUpModal
            onSelectUpgrade={handleUpgradeSelect}
            playerLevel={gameState.playerLevel}
          />
        )}
      </div>
    </div>
  );
}
