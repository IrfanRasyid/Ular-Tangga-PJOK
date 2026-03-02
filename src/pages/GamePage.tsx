import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameState } from '../hooks/useGameState';
import GameBoard from '../components/GameBoard';
import PlayerPanel from '../components/PlayerPanel';
import Dice from '../components/Dice';
import QuestionModal from '../components/QuestionModal';
import { ArrowLeft } from 'lucide-react';

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    players, 
    currentPlayerIndex, 
    diceValue, 
    isRolling, 
    rollDice, 
    showQuiz, 
    currentQuestion, 
    answerQuestion, 
    winnerId,
    isGameActive,
    resetGame
  } = useGameState();

  useEffect(() => {
    if (!isGameActive && !winnerId) {
      navigate('/');
    }
  }, [isGameActive, winnerId, navigate]);

  useEffect(() => {
    if (winnerId) {
      // Delay slightly to show the winning move
      setTimeout(() => {
        navigate('/results');
      }, 1000);
    }
  }, [winnerId, navigate]);

  const handleQuit = () => {
    if (window.confirm('Yakin ingin keluar permainan? Progres akan hilang.')) {
      resetGame();
      navigate('/');
    }
  };

  if (!isGameActive && !winnerId) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={handleQuit}
            className="flex items-center text-gray-600 hover:text-red-600 font-bold transition-colors bg-white px-4 py-2 rounded-lg shadow-sm"
          >
            <ArrowLeft className="mr-2" /> Keluar
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Ular Tangga PJOK
          </h1>
          <div className="w-24"></div> {/* Spacer for center alignment */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Game Board Section */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <GameBoard players={players} />
          </div>

          {/* Sidebar Section */}
          <div className="lg:col-span-1 order-1 lg:order-2 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center mb-4">
                <h3 className="text-gray-500 font-medium mb-1">Giliran Pemain</h3>
                <div className="text-2xl font-bold text-blue-600">
                  {players[currentPlayerIndex]?.name}
                </div>
              </div>
              
              <Dice 
                value={diceValue} 
                isRolling={isRolling} 
                onRoll={rollDice} 
                disabled={showQuiz || !!winnerId}
              />
            </div>

            <div className="flex-1 min-h-0">
              <PlayerPanel players={players} currentPlayerIndex={currentPlayerIndex} />
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Modal */}
      {currentQuestion && (
        <QuestionModal 
          isOpen={showQuiz} 
          question={currentQuestion} 
          onAnswer={answerQuestion} 
        />
      )}
    </div>
  );
};

export default GamePage;
