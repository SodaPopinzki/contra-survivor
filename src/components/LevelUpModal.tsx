interface LevelUpModalProps {
  onSelectUpgrade: (upgradeType: string) => void;
  playerLevel: number;
}

export function LevelUpModal({ onSelectUpgrade, playerLevel }: LevelUpModalProps) {
  const upgrades = [
    {
      id: 'damage',
      name: 'Increased Damage',
      description: '+20% weapon damage',
      icon: '⚡',
    },
    {
      id: 'firerate',
      name: 'Faster Fire Rate',
      description: '+10% fire rate',
      icon: '🔥',
    },
    {
      id: 'health',
      name: 'Health Boost',
      description: '+25 max health',
      icon: '❤️',
    },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-50">
      <div className="bg-black border-4 border-contra-green p-8 max-w-2xl">
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-contra-green mb-2">LEVEL UP!</div>
          <div className="text-xl">Level {playerLevel}</div>
          <div className="text-sm text-gray-400 mt-2">Choose an upgrade</div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {upgrades.map((upgrade) => (
            <button
              key={upgrade.id}
              onClick={() => onSelectUpgrade(upgrade.id)}
              className="bg-gray-900 border-2 border-contra-blue hover:border-contra-green hover:bg-gray-800 p-4 transition-all cursor-pointer text-left"
            >
              <div className="text-3xl mb-2">{upgrade.icon}</div>
              <div className="font-bold text-white mb-1">{upgrade.name}</div>
              <div className="text-sm text-gray-400">{upgrade.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
