import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameState } from '../hooks/useGameState';
import HomePage from '../components/HomePage';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { setPlayers, startGame } = useGameState();

  const handleStartGame = (playerNames: string[]) => {
    setPlayers(playerNames);
    startGame();
    navigate('/game');
  };

  return <HomePage onStartGame={handleStartGame} />;
};

export default Home;
