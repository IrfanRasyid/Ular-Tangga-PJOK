import React from 'react';
import { Player } from '../types';
import { LADDERS, SNAKES, QUIZ_SPOTS, BOARD_SIZE, GRID_SIZE } from '../constants/gameConfig';
import PlayerToken from './PlayerToken';
import { motion } from 'framer-motion';

interface GameBoardProps {
  players: Player[];
}

const GameBoard: React.FC<GameBoardProps> = ({ players }) => {
  // Helper to get coordinates (row, col) from 0-9, 0-9
  // index 1 is at bottom-left (row 9, col 0) visually if we render from top-left
  // But let's use percentage or absolute positioning
  
  const getCoordinates = (position: number) => {
    if (position <= 0) return { x: 0, y: 0 }; // Start
    
    // 0-based index
    const index = position - 1;
    const rowFromBottom = Math.floor(index / GRID_SIZE);
    let col = index % GRID_SIZE;
    
    // Zig-zag
    if (rowFromBottom % 2 === 1) {
      col = GRID_SIZE - 1 - col;
    }
    
    // Convert to percentage (0-90%)
    // Row 0 is at bottom (90% top), Row 9 is at top (0% top)
    const x = col * 10 + 5; // Center of cell
    const y = (GRID_SIZE - 1 - rowFromBottom) * 10 + 5;
    
    return { x, y };
  };

  const renderCells = () => {
    const cells = [];
    for (let row = GRID_SIZE - 1; row >= 0; row--) {
      for (let col = 0; col < GRID_SIZE; col++) {
        // Calculate number
        let number;
        if (row % 2 === 0) {
          number = row * GRID_SIZE + col + 1;
        } else {
          number = row * GRID_SIZE + (GRID_SIZE - 1 - col) + 1;
        }

        const isQuiz = QUIZ_SPOTS.includes(number);
        const isStart = number === 1;
        const isEnd = number === BOARD_SIZE;

        let bgColor = 'bg-white';
        if (isStart) bgColor = 'bg-green-200';
        else if (isEnd) bgColor = 'bg-yellow-200';
        else if (isQuiz) bgColor = 'bg-blue-100';
        else if (Math.floor((number - 1) / 10) % 2 === ((number - 1) % 2)) bgColor = 'bg-gray-50'; // Checkerboard patternish

        cells.push(
          <div
            key={number}
            className={`relative border border-gray-200 flex items-start justify-start p-1 ${bgColor} h-full w-full`}
            style={{ minHeight: '40px' }}
          >
            <span className={`text-xs md:text-sm font-bold ${isQuiz ? 'text-blue-600' : 'text-gray-400'}`}>
              {number}
            </span>
            {isQuiz && (
              <span className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                ❓
              </span>
            )}
            {isEnd && (
              <span className="absolute inset-0 flex items-center justify-center text-2xl">
                🏆
              </span>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  const renderConnections = (items: { start: number; end: number }[], color: string, type: 'snake' | 'ladder') => {
    return items.map((item, index) => {
      const start = getCoordinates(item.start);
      const end = getCoordinates(item.end);
      
      return (
        <React.Fragment key={`${type}-${index}`}>
           <line
            x1={`${start.x}%`}
            y1={`${start.y}%`}
            x2={`${end.x}%`}
            y2={`${end.y}%`}
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            className="opacity-60"
          />
          {/* Arrow or marker to indicate direction? */}
          {/* Simple circle at ends */}
          <circle cx={`${start.x}%`} cy={`${start.y}%`} r="1.5" fill={color} />
          <circle cx={`${end.x}%`} cy={`${end.y}%`} r="1.5" fill={color} />
        </React.Fragment>
      );
    });
  };

  return (
    <div className="relative w-full pb-[100%] border-4 border-gray-800 rounded-lg shadow-2xl bg-white overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
        {renderCells()}
      </div>

      {/* Snakes and Ladders Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        {renderConnections(LADDERS, '#10B981', 'ladder')}
        {renderConnections(SNAKES, '#EF4444', 'snake')}
      </svg>

      {/* Players */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {players.map((player, index) => {
          if (player.position === 0) return null; // Don't show if not started (or put at start)
          
          const coords = getCoordinates(player.position || 1);
          
          // Offset for multiple players on same square
          // Simple offset logic based on index
          const offsetX = (index % 3) * 5 - 5;
          const offsetY = (Math.floor(index / 3)) * 5 - 5;

          return (
            <motion.div
              key={player.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              initial={false}
              animate={{ 
                left: `calc(${coords.x}% + ${offsetX}px)`, 
                top: `calc(${coords.y}% + ${offsetY}px)` 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <PlayerToken player={player} size={24} className="border-white border shadow-sm" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default GameBoard;
