import React from 'react';
import { motion } from 'framer-motion';
import { Player } from '../types';

interface PlayerTokenProps {
  player: Player;
  size?: number;
  className?: string;
}

const PlayerToken: React.FC<PlayerTokenProps> = ({ player, size = 30, className = '' }) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`rounded-full flex items-center justify-center border-2 border-white shadow-md ${className}`}
      style={{
        backgroundColor: player.color,
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
      }}
    >
      <span className="text-white font-bold text-xs">
        {player.name.charAt(0).toUpperCase()}
      </span>
    </motion.div>
  );
};

export default PlayerToken;
