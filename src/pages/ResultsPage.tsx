import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameState } from '../hooks/useGameState';
import ResultsView from '../components/ResultsView';

const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const { players, winnerId, resetGame, startGame } = useGameState();

  useEffect(() => {
    if (!winnerId) {
      navigate('/');
    }
  }, [winnerId, navigate]);

  const handlePlayAgain = () => {
    resetGame();
    // Re-start with same players? Or go to setup?
    // Usually "Play Again" implies same players or quick restart.
    // But let's go to setup for flexibility, or maybe just restart with same players.
    // If I want to restart with same players, I need to keep names.
    // But `resetGame` clears everything.
    // Let's modify `resetGame` or `startGame`.
    // For now, let's go to Home.
    navigate('/');
  };

  const handleHome = () => {
    resetGame();
    navigate('/');
  };
  
  // If we want to restart with same players, we might need to store them before reset.
  // But for now simple flow: Back to Home.
  
  if (!winnerId) return null;

  return (
    <ResultsView 
      players={players} 
      winnerId={winnerId} 
      onPlayAgain={handleHome} 
      onHome={handleHome} 
    />
  );
};

export default ResultsPage;
