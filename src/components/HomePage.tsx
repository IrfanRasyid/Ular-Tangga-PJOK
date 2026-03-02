import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Play, Plus, X, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COLORS } from '../constants/colors';
import { GAME_CONFIG } from '../constants/gameConfig';
import { useGameState } from '../hooks/useGameState';

interface HomePageProps {
  onStartGame: (players: string[]) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartGame }) => {
  const navigate = useNavigate();
  const { loadQuestions } = useGameState();
  const [playerNames, setPlayerNames] = useState<string[]>([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [error, setError] = useState('');

  // Load questions when home page mounts
  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerName.trim()) return;

    if (playerNames.length >= GAME_CONFIG.maxPlayers) {
      setError(`Maksimal ${GAME_CONFIG.maxPlayers} pemain!`);
      return;
    }

    if (playerNames.includes(newPlayerName.trim())) {
      setError('Nama pemain sudah ada!');
      return;
    }

    setPlayerNames([...playerNames, newPlayerName.trim()]);
    setNewPlayerName('');
    setError('');
  };

  const handleRemovePlayer = (index: number) => {
    const newNames = [...playerNames];
    newNames.splice(index, 1);
    setPlayerNames(newNames);
    if (newNames.length < GAME_CONFIG.maxPlayers) {
      setError('');
    }
  };

  const handleStartGameClick = () => {
    if (playerNames.length < GAME_CONFIG.minPlayers) {
      setError(`Minimal ${GAME_CONFIG.minPlayers} pemain untuk memulai!`);
      return;
    }
    onStartGame(playerNames);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-green-400 flex items-center justify-center p-4 relative">
      {/* Admin Button */}
      <button 
        onClick={() => navigate('/admin')}
        className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
        title="Admin Area"
      >
        <Settings className="w-6 h-6" />
      </button>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-6xl mb-2 inline-block"
          >
            🎲
          </motion.div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-2">
            Ular Tangga PJOK
          </h1>
          <p className="text-gray-500">Belajar sambil bermain! Siapa yang akan jadi juara?</p>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-700 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Pemain ({playerNames.length}/{GAME_CONFIG.maxPlayers})
              </h2>
            </div>

            <form onSubmit={handleAddPlayer} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                placeholder="Masukkan nama pemain..."
                className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                maxLength={15}
              />
              <button
                type="submit"
                disabled={!newPlayerName.trim() || playerNames.length >= GAME_CONFIG.maxPlayers}
                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="w-6 h-6" />
              </button>
            </form>

            {error && (
              <p className="text-red-500 text-sm mb-3 animate-pulse">⚠️ {error}</p>
            )}

            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {playerNames.map((name, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="flex items-center bg-white border border-gray-200 pl-3 pr-2 py-1.5 rounded-full shadow-sm"
                  >
                    <div 
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: COLORS.players[index % COLORS.players.length] }}
                    />
                    <span className="font-medium text-gray-700 mr-2">{name}</span>
                    <button
                      onClick={() => handleRemovePlayer(index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {playerNames.length === 0 && (
                <p className="text-gray-400 text-sm italic w-full text-center py-2">
                  Belum ada pemain. Tambahkan minimal 2 orang!
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleStartGameClick}
            disabled={playerNames.length < GAME_CONFIG.minPlayers}
            className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-xl hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
          >
            <Play className="w-6 h-6 mr-2 fill-current" />
            MULAI PERMAINAN
          </button>
        </div>
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          © 2026 Ular Tangga PJOK Game
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
