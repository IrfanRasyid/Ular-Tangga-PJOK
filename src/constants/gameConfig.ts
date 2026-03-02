export const BOARD_SIZE = 100;
export const GRID_SIZE = 10;

export interface SnakeOrLadder {
  start: number;
  end: number;
}

export const LADDERS: SnakeOrLadder[] = [
  { start: 2, end: 38 },
  { start: 7, end: 14 },
  { start: 8, end: 31 },
  { start: 15, end: 26 },
  { start: 21, end: 42 },
  { start: 28, end: 84 },
  { start: 36, end: 44 },
  { start: 51, end: 67 },
  { start: 71, end: 91 },
  { start: 78, end: 98 },
  { start: 87, end: 94 },
];

export const SNAKES: SnakeOrLadder[] = [
  { start: 16, end: 6 },
  { start: 46, end: 25 },
  { start: 49, end: 11 },
  { start: 62, end: 19 },
  { start: 64, end: 60 },
  { start: 74, end: 53 },
  { start: 89, end: 68 },
  { start: 92, end: 88 },
  { start: 95, end: 75 },
  { start: 99, end: 80 },
];

// Quiz spots - roughly 30% of the board
export const QUIZ_SPOTS: number[] = [
  5, 10, 12, 18, 24, 29, 33, 37, 41, 45, 
  50, 54, 58, 63, 66, 70, 73, 77, 82, 85, 
  90, 93, 97
];

export const GAME_CONFIG = {
  maxPlayers: 10,
  minPlayers: 2,
  winningScore: 100,
  quizTimeLimit: 30, // seconds
  correctAnswerBonus: 10,
};
