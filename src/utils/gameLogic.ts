import { LADDERS, SNAKES, QUIZ_SPOTS, BOARD_SIZE } from '../constants/gameConfig';

export const getNextPosition = (currentPosition: number, steps: number): number => {
  let nextPos = currentPosition + steps;
  if (nextPos > BOARD_SIZE) {
    nextPos = BOARD_SIZE - (nextPos - BOARD_SIZE);
  }
  return nextPos;
};

export const checkSnakeOrLadder = (position: number): { newPosition: number, type: 'snake' | 'ladder' | null } => {
  const ladder = LADDERS.find(l => l.start === position);
  if (ladder) {
    return { newPosition: ladder.end, type: 'ladder' };
  }

  const snake = SNAKES.find(s => s.start === position);
  if (snake) {
    return { newPosition: snake.end, type: 'snake' };
  }

  return { newPosition: position, type: null };
};

export const isQuizSpot = (position: number): boolean => {
  return QUIZ_SPOTS.includes(position);
};
