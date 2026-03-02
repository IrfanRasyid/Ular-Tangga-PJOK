export interface Player {
  id: string;
  name: string;
  position: number;
  score: number;
  color: string;
  correctAnswers: number;
  wrongAnswers: number;
  isFinished: boolean;
  rank?: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  category: string;
  difficulty: number;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  isGameActive: boolean;
  winnerId: string | null;
  gameStartTime: string | null;
  gameEndTime: string | null;
  diceValue: number | null;
  isRolling: boolean;
  showQuiz: boolean;
  currentQuestion: Question | null;
  questions: Question[];
}
