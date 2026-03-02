## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Local State Management]
    C --> D[Game Logic Engine]
    D --> E[Question Bank Service]

    subgraph "Frontend Layer"
        B
        C
        D
        E
    end

    subgraph "Local Storage"
        F[Local Storage API]
    end

    B --> F
```

## 2. Technology Description

- **Frontend**: React@18 + tailwindcss@3 + vite
- **Initialization Tool**: vite-init
- **Backend**: None (Single Page Application)
- **State Management**: React Context + useState hooks
- **Animation**: Framer Motion untuk animasi dadu dan token
- **Icons**: Lucide React untuk ikon UI

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Halaman utama, menu dan pemilihan pemain |
| /game | Halaman permainan utama dengan papan ular tangga |
| /results | Halaman hasil akhir dan peringkat |

## 4. API definitions

Tidak tersedia API eksternal karena game ini berjalan sepenuhnya di client-side dengan data soal tersimpan secara lokal.

## 5. Server architecture diagram

Tidak tersedia server architecture karena aplikasi ini adalah SPA (Single Page Application) yang berjalan sepenuhnya di browser.

## 6. Data model

### 6.1 Data model definition

```mermaid
classDiagram
    class Player {
        +string id
        +string name
        +number position
        +number score
        +string color
        +number correctAnswers
        +number wrongAnswers
    }

    class GameState {
        +Player[] players
        +number currentPlayerIndex
        +boolean isGameActive
        +string winnerId
        +number totalQuestions
    }

    class Question {
        +string id
        +string question
        +string[] options
        +number correctAnswerIndex
        +string category
        +number difficulty
    }

    class GameHistory {
        +string gameId
        +Date startTime
        +Date endTime
        +Player[] finalRankings
        +number totalQuestionsAnswered
    }

    GameState "1" --> "*" Player : contains
    GameState "1" --> "1" GameHistory : generates
    Question "*" --> "1" GameState : used by
```

### 6.2 Data Definition Language

Tidak tersedia DDL karena tidak menggunakan database. Data disimpan dalam bentuk JSON di localStorage browser.

### 6.3 Local Storage Structure

```javascript
// Game State Storage
const gameState = {
  players: [
    {
      id: "player_1",
      name: "Andi",
      position: 0,
      score: 0,
      color: "#FF6B6B",
      correctAnswers: 0,
      wrongAnswers: 0
    }
  ],
  currentPlayerIndex: 0,
  isGameActive: true,
  gameStartTime: "2026-03-02T10:00:00Z"
};

// Question Bank Sample
const questions = [
  {
    id: "q_1",
    question: "Apa manfaat olahraga pagi untuk kesehatan?",
    options: [
      "Meningkatkan kekebalan tubuh",
      "Menurunkan berat badan",
      "Menyebabkan kelelahan",
      "Menurunkan konsentrasi"
    ],
    correctAnswerIndex: 0,
    category: "kesehatan",
    difficulty: 1
  }
];

// Game Results
const gameResults = {
  gameId: "game_123",
  startTime: "2026-03-02T10:00:00Z",
  endTime: "2026-03-02T10:30:00Z",
  rankings: [
    {
      playerId: "player_1",
      finalPosition: 100,
      finalScore: 150,
      rank: 1
    }
  ],
  totalQuestions: 25,
  correctlyAnswered: 18
};
```

### 6.4 Component Structure

```javascript
// Main Components
├── components/
│   ├── GameBoard.jsx          // Papan permainan utama
│   ├── PlayerToken.jsx        // Token pemain
│   ├── Dice.jsx               // Dadu interaktif
│   ├── QuestionModal.jsx      // Popup kuis
│   ├── PlayerPanel.jsx        // Panel informasi pemain
│   ├── ResultsView.jsx        // Tampilan hasil akhir
│   └── HomePage.jsx           // Halaman utama
├── hooks/
│   ├── useGameState.js        // State management game
│   ├── useQuestions.js        // Logic soal kuis
│   └── useLocalStorage.js     // Local storage handler
├── utils/
│   ├── gameLogic.js           // Logic pergerakan dan scoring
│   ├── questionsBank.js       // Bank soal PJOK
│   └── animations.js          // Animasi dadu dan token
└── constants/
    ├── gameConfig.js          // Konfigurasi game
    └── colors.js              // Warna tema
```