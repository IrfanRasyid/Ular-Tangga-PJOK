import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  writeBatch
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Question } from '../types';

export const initialQuestions: Question[] = [
  {
    id: "q_1",
    question: "Apa manfaat utama dari pemanasan sebelum berolahraga?",
    options: [
      "Meningkatkan suhu tubuh dan elastisitas otot",
      "Membuat tubuh cepat lelah",
      "Menurunkan detak jantung",
      "Meningkatkan nafsu makan"
    ],
    correctAnswerIndex: 0,
    category: "Kesehatan",
    difficulty: 1
  },
  {
    id: "q_2",
    question: "Berapa jumlah pemain dalam satu tim sepak bola?",
    options: [
      "9 orang",
      "10 orang",
      "11 orang",
      "12 orang"
    ],
    correctAnswerIndex: 2,
    category: "Olahraga Tim",
    difficulty: 1
  },
  {
    id: "q_3",
    question: "Induk organisasi bola basket di Indonesia adalah...",
    options: [
      "PBVSI",
      "PERBASI",
      "PSSI",
      "PBSI"
    ],
    correctAnswerIndex: 1,
    category: "Organisasi",
    difficulty: 2
  },
  {
    id: "q_4",
    question: "Gerakan push-up melatih kekuatan otot bagian...",
    options: [
      "Kaki",
      "Perut",
      "Lengan dan Dada",
      "Leher"
    ],
    correctAnswerIndex: 2,
    category: "Kebugaran",
    difficulty: 1
  },
  {
    id: "q_5",
    question: "Lari jarak pendek disebut juga dengan istilah...",
    options: [
      "Sprint",
      "Marathon",
      "Jogging",
      "Estafet"
    ],
    correctAnswerIndex: 0,
    category: "Atletik",
    difficulty: 1
  },
  {
    id: "q_6",
    question: "Berikut ini yang termasuk dalam unsur kebugaran jasmani, kecuali...",
    options: [
      "Kekuatan",
      "Kecepatan",
      "Keseimbangan",
      "Kekayaan"
    ],
    correctAnswerIndex: 3,
    category: "Kebugaran",
    difficulty: 1
  },
  {
    id: "q_7",
    question: "Teknik dasar dalam permainan bola voli adalah...",
    options: [
      "Dribbling",
      "Shooting",
      "Passing",
      "Tackling"
    ],
    correctAnswerIndex: 2,
    category: "Olahraga Tim",
    difficulty: 2
  },
  {
    id: "q_8",
    question: "Vitamin yang paling baik untuk menjaga kesehatan mata adalah...",
    options: [
      "Vitamin A",
      "Vitamin B",
      "Vitamin C",
      "Vitamin D"
    ],
    correctAnswerIndex: 0,
    category: "Kesehatan",
    difficulty: 1
  },
  {
    id: "q_9",
    question: "Senam irama biasanya diiringi dengan...",
    options: [
      "Teriakan",
      "Musik",
      "Tepuk tangan",
      "Siulan"
    ],
    correctAnswerIndex: 1,
    category: "Senam",
    difficulty: 1
  },
  {
    id: "q_10",
    question: "Apa tujuan utama dari permainan sepak bola?",
    options: [
      "Mencetak gol sebanyak-banyaknya ke gawang lawan",
      "Menjaga bola agar tidak jatuh",
      "Memukul bola sekuat tenaga",
      "Berlari mengelilingi lapangan"
    ],
    correctAnswerIndex: 0,
    category: "Olahraga Tim",
    difficulty: 1
  }
];

const QUESTIONS_COLLECTION = 'questions';
const STORAGE_KEY = 'pjok_custom_questions';

// Helper for Local Storage
const getLocalQuestions = (): Question[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalQuestion = (question: Question) => {
  const current = getLocalQuestions();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, question]));
};

const deleteLocalQuestion = (id: string) => {
  const current = getLocalQuestions();
  const updated = current.filter(q => q.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

// Fetch questions (Try Firebase -> Fallback Local)
export const getStoredQuestions = async (): Promise<Question[]> => {
  // 1. Try Firebase
  if (import.meta.env.VITE_FIREBASE_API_KEY) {
    try {
      const q = query(collection(db, QUESTIONS_COLLECTION), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Question));
    } catch (error) {
      console.warn('Firebase unavailable (Billing/Network), switching to offline mode:', error);
      // Fallback below
    }
  }

  // 2. Fallback to Local Storage
  return getLocalQuestions();
};

export const getAllQuestions = async (): Promise<Question[]> => {
  const stored = await getStoredQuestions();
  // Filter duplicates just in case
  const storedIds = new Set(stored.map(q => q.id));
  const uniqueInitial = initialQuestions.filter(q => !storedIds.has(q.id));
  return [...uniqueInitial, ...stored];
};

export const saveQuestion = async (newQuestion: Omit<Question, 'id'>): Promise<void> => {
  // 1. Try Firebase
  if (import.meta.env.VITE_FIREBASE_API_KEY) {
    try {
      await addDoc(collection(db, QUESTIONS_COLLECTION), {
        ...newQuestion,
        createdAt: new Date().toISOString()
      });
      return;
    } catch (error) {
      console.warn('Failed to save to Firebase, saving locally instead:', error);
    }
  }

  // 2. Fallback to Local Storage
  const questionWithId = { ...newQuestion, id: `custom_${Date.now()}` };
  saveLocalQuestion(questionWithId);
};

export const deleteQuestion = async (id: string): Promise<void> => {
  // 1. Try Firebase
  if (import.meta.env.VITE_FIREBASE_API_KEY && !id.startsWith('custom_')) {
    try {
      await deleteDoc(doc(db, QUESTIONS_COLLECTION, id));
      return;
    } catch (error) {
       console.warn('Failed to delete from Firebase, trying local:', error);
    }
  }

  // 2. Fallback to Local Storage
  deleteLocalQuestion(id);
};

// EXPORT IMPORT UTILS
export const exportQuestionsToJson = async () => {
  const questions = await getStoredQuestions();
  const dataStr = JSON.stringify(questions, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  
  const exportFileDefaultName = `soal_pjok_backup_${new Date().toISOString().slice(0,10)}.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importQuestionsFromJson = async (jsonData: string) => {
  try {
    const questions: Question[] = JSON.parse(jsonData);
    if (!Array.isArray(questions)) throw new Error("Format file tidak valid");

    // Save to local storage (Safest bet)
    const current = getLocalQuestions();
    
    // Merge avoid duplicates by ID
    const currentIds = new Set(current.map(q => q.id));
    const newQuestions = questions.filter(q => !currentIds.has(q.id) && !q.id.startsWith('q_')); // Don't import default questions
    
    // Save locally
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, ...newQuestions]));
    
    // Optional: If Firebase is active, try to sync them up?
    // For now, let's keep it simple: Import goes to Local Storage to avoid billing spikes
    
    return newQuestions.length;
  } catch (error) {
    console.error("Import failed:", error);
    throw error;
  }
};
