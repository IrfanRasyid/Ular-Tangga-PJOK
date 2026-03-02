import React from 'react';
import { motion } from 'framer-motion';
import { Player } from '../types';
import { Trophy, RotateCcw, Home } from 'lucide-react';
import PlayerToken from './PlayerToken';

interface ResultsViewProps {
  players: Player[];
  winnerId: string | null;
  onPlayAgain: () => void;
  onHome: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ players, winnerId, onPlayAgain, onHome }) => {
  // Sort players: Finished first, then by position, then by score
  const sortedPlayers = [...players].sort((a, b) => {
    if (a.id === winnerId) return -1;
    if (b.id === winnerId) return 1;
    if (b.position !== a.position) return b.position - a.position;
    return b.score - a.score;
  });

  const winner = sortedPlayers[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="bg-yellow-400 p-8 text-center relative overflow-hidden">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative z-10"
          >
            <Trophy size={80} className="mx-auto text-yellow-700 mb-4 drop-shadow-lg" />
            <h2 className="text-3xl font-bold text-yellow-900 mb-2">SELAMAT!</h2>
            <div className="text-xl font-medium text-yellow-800">
              <span className="font-bold text-2xl">{winner.name}</span> Memenangkan Permainan!
            </div>
          </motion.div>
          
          {/* Confetti effect could go here */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/confetti.png')]"></div>
        </div>

        <div className="p-6 bg-gray-50 max-h-[400px] overflow-y-auto">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Peringkat Akhir</h3>
          <div className="space-y-3">
            {sortedPlayers.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className={`flex items-center p-4 rounded-xl border-2 ${
                  index === 0 
                    ? 'bg-yellow-50 border-yellow-400' 
                    : index === 1 
                      ? 'bg-gray-100 border-gray-300' 
                      : index === 2 
                        ? 'bg-orange-50 border-orange-200' 
                        : 'bg-white border-gray-100'
                }`}
              >
                <div className="font-bold text-xl w-8 text-gray-500 flex justify-center">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                </div>
                <div className="mr-4">
                  <PlayerToken player={player} size={40} />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800">{player.name}</div>
                  <div className="text-xs text-gray-500">
                    Posisi: {player.position} | Benar: {player.correctAnswers} | Salah: {player.wrongAnswers}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{player.score}</div>
                  <div className="text-xs text-gray-400 uppercase">Poin</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-white border-t border-gray-100 flex gap-4">
          <button
            onClick={onHome}
            className="flex-1 py-3 px-6 rounded-xl border-2 border-gray-200 font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-300 flex items-center justify-center transition-colors"
          >
            <Home className="mr-2" size={20} />
            Menu Utama
          </button>
          <button
            onClick={onPlayAgain}
            className="flex-1 py-3 px-6 rounded-xl bg-green-500 font-bold text-white hover:bg-green-600 shadow-lg hover:shadow-xl flex items-center justify-center transition-all transform hover:scale-[1.02]"
          >
            <RotateCcw className="mr-2" size={20} />
            Main Lagi
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsView;
