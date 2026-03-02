import { create } from 'zustand';
import { Player, GameState } from '../types';
import { COLORS } from '../constants/colors';
import { BOARD_SIZE, GAME_CONFIG } from '../constants/gameConfig';
import { getNextPosition, checkSnakeOrLadder, isQuizSpot } from '../utils/gameLogic';
import { getAllQuestions, initialQuestions } from '../utils/questionsBank';

interface GameStore extends GameState {
  setPlayers: (names: string[]) => void;
  startGame: () => void;
  rollDice: () => void;
  movePlayer: () => void;
  answerQuestion: (isCorrect: boolean) => void;
  nextTurn: () => void;
  resetGame: () => void;
  loadQuestions: () => Promise<void>;
}

const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  isGameActive: false,
  winnerId: null,
  gameStartTime: null,
  gameEndTime: null,
  diceValue: null,
  isRolling: false,
  showQuiz: false,
  currentQuestion: null,
  questions: initialQuestions, // Default to initial questions
};

export const useGameState = create<GameStore>((set, get) => ({
  ...initialState,

  loadQuestions: async () => {
    try {
      const questions = await getAllQuestions();
      set({ questions });
    } catch (error) {
      console.error("Failed to load questions:", error);
      // Keep initial questions if fetch fails
      set({ questions: initialQuestions });
    }
  },

  setPlayers: (names: string[]) => {
    const players: Player[] = names.map((name, index) => ({
      id: `player-${index}`,
      name,
      position: 0,
      score: 0,
      color: COLORS.players[index % COLORS.players.length],
      correctAnswers: 0,
      wrongAnswers: 0,
      isFinished: false,
    }));
    set({ players });
  },

  startGame: () => {
    const { players } = get();
    if (players.length < 2) return;
    
    // Shuffle players order
    const shuffledPlayers = [...players].sort(() => Math.random() - 0.5);
    
    set({
      ...initialState,
      players: shuffledPlayers,
      isGameActive: true,
      gameStartTime: new Date().toISOString(),
      questions: get().questions, // Preserve loaded questions
    });
  },

  rollDice: () => {
    const { isRolling, isGameActive, winnerId } = get();
    if (isRolling || !isGameActive || winnerId) return;

    set({ isRolling: true });

    // Simulate dice roll duration
    setTimeout(() => {
      const diceValue = Math.floor(Math.random() * 6) + 1;
      set({ diceValue, isRolling: false });
      get().movePlayer();
    }, 1000);
  },

  movePlayer: () => {
    const { players, currentPlayerIndex, diceValue } = get();
    if (!diceValue) return;

    const player = players[currentPlayerIndex];
    let newPosition = getNextPosition(player.position, diceValue);
    
    // Check for snake or ladder
    const { newPosition: finalPosition, type } = checkSnakeOrLadder(newPosition);
    
    // Update player position
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = {
      ...player,
      position: finalPosition,
    };

    set({ players: updatedPlayers });

    // Check win condition
    if (finalPosition === BOARD_SIZE) {
        set({ 
            winnerId: player.id,
            gameEndTime: new Date().toISOString(),
            isGameActive: false 
        });
        return;
    }

    // Check for quiz
    if (isQuizSpot(finalPosition)) {
      const { questions } = get();
      // Get random question from state
      const randomIndex = Math.floor(Math.random() * questions.length);
      const question = questions[randomIndex];
      
      set({ showQuiz: true, currentQuestion: question });
    } else {
      // No quiz, next turn
      // Wait a bit before next turn for visual clarity
      setTimeout(() => {
        get().nextTurn();
      }, 500);
    }
  },

  answerQuestion: (isCorrect: boolean) => {
    const { players, currentPlayerIndex } = get();
    const player = players[currentPlayerIndex];

    const updatedPlayers = [...players];
    if (isCorrect) {
      updatedPlayers[currentPlayerIndex] = {
        ...player,
        score: player.score + GAME_CONFIG.correctAnswerBonus,
        correctAnswers: player.correctAnswers + 1,
      };
      // Correct answer: Extra turn (don't call nextTurn)
      // Or maybe just continue? PRD says "lanjut bermain".
      // Let's give them another dice roll?
      // Or just stay and next turn?
      // "lanjut bermain" usually implies continuing the turn or game.
      // Given "Jawaban salah... giliran berpindah", it implies "Jawaban benar... giliran TIDAK berpindah".
      // So I will let them roll again.
      set({ players: updatedPlayers, showQuiz: false, currentQuestion: null });
    } else {
      updatedPlayers[currentPlayerIndex] = {
        ...player,
        wrongAnswers: player.wrongAnswers + 1,
      };
      set({ players: updatedPlayers, showQuiz: false, currentQuestion: null });
      get().nextTurn();
    }
  },

  nextTurn: () => {
    const { players, currentPlayerIndex, winnerId } = get();
    if (winnerId) return;

    const nextIndex = (currentPlayerIndex + 1) % players.length;
    set({ currentPlayerIndex: nextIndex, diceValue: null });
  },

  resetGame: () => {
    const { questions } = get();
    set({
        ...initialState,
        questions: questions // Keep questions loaded
    });
  },
}));
