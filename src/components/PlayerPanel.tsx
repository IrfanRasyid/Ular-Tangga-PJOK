import React from 'react';
import { Player } from '../types';
import PlayerToken from './PlayerToken';
import { motion } from 'framer-motion';

interface PlayerPanelProps {
  players: Player[];
  currentPlayerIndex: number;
}

const PlayerPanel: React.FC<PlayerPanelProps> = ({ players, currentPlayerIndex }) => {
  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-lg h-full overflow-y-auto max-h-[600px]">
      <h2 className="text-xl font-bold text-gray-800 mb-2 border-b pb-2">Pemain</h2>
      <div className="space-y-3">
        {players.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center p-3 rounded-lg border-2 transition-all ${
              index === currentPlayerIndex
                ? 'border-blue-500 bg-blue-50 shadow-md transform scale-105'
                : 'border-transparent bg-gray-50'
            }`}
          >
            <div className="mr-3">
              <PlayerToken player={player} size={40} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <span className={`font-bold ${index === currentPlayerIndex ? 'text-blue-700' : 'text-gray-700'}`}>
                  {player.name}
                </span>
                {index === currentPlayerIndex && (
                  <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">Giliran</span>
                )}
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Posisi: {player.position}</span>
                <span className="font-semibold text-green-600">Skor: {player.score}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PlayerPanel;
