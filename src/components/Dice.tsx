import React from 'react';
import { motion } from 'framer-motion';

interface DiceProps {
  value: number | null;
  isRolling: boolean;
  onRoll: () => void;
  disabled: boolean;
}

const DiceFace = ({ value, size = 64 }: { value: number; size?: number }) => {
  const dots: { [key: number]: number[][] } = {
    1: [[50, 50]],
    2: [[20, 20], [80, 80]],
    3: [[20, 20], [50, 50], [80, 80]],
    4: [[20, 20], [20, 80], [80, 20], [80, 80]],
    5: [[20, 20], [20, 80], [50, 50], [80, 20], [80, 80]],
    6: [[20, 20], [20, 50], [20, 80], [80, 20], [80, 50], [80, 80]],
  };

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="fill-current text-blue-600">
      <rect x="0" y="0" width="100" height="100" rx="15" ry="15" fill="white" stroke="currentColor" strokeWidth="2" />
      {dots[value]?.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="8" fill="currentColor" />
      ))}
    </svg>
  );
};

const Dice: React.FC<DiceProps> = ({ value, isRolling, onRoll, disabled }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <motion.div
        animate={isRolling ? { rotate: 360, scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }}
        transition={isRolling ? { duration: 0.5, repeat: Infinity } : { duration: 0.3 }}
        className="mb-4 bg-white rounded-xl shadow-lg p-2"
      >
        <DiceFace value={value || 1} size={80} />
      </motion.div>
      
      <button
        onClick={onRoll}
        disabled={disabled || isRolling}
        className={`px-6 py-3 font-bold text-white rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
          disabled || isRolling
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-green-500 hover:bg-green-600 hover:shadow-xl'
        }`}
      >
        {isRolling ? 'Mengocok...' : 'KOCOK DADU'}
      </button>
    </div>
  );
};

export default Dice;
