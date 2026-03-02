import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Question } from '../utils/questionsBank';
import { GAME_CONFIG } from '../constants/gameConfig';
import { Clock } from 'lucide-react';

interface QuestionModalProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  isOpen: boolean;
}

const QuestionModal: React.FC<QuestionModalProps> = ({ question, onAnswer, isOpen }) => {
  const [timeLeft, setTimeLeft] = useState(GAME_CONFIG.quizTimeLimit);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeLeft(GAME_CONFIG.quizTimeLimit);
      setSelectedOption(null);
    }
  }, [isOpen, question]);

  useEffect(() => {
    if (!isOpen || selectedOption !== null) return;

    if (timeLeft === 0) {
      onAnswer(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, timeLeft, selectedOption, onAnswer]);

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    
    // Delay to show result (correct/wrong color)
    setTimeout(() => {
      onAnswer(index === question.correctAnswerIndex);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        >
          <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
            <h3 className="text-xl font-bold flex items-center">
              <span className="mr-2">📝</span> Kuis PJOK
            </h3>
            <div className={`flex items-center font-mono font-bold text-lg ${timeLeft <= 10 ? 'text-red-300 animate-pulse' : 'text-white'}`}>
              <Clock size={20} className="mr-2" />
              {timeLeft}s
            </div>
          </div>
          
          <div className="p-6">
            <div className="mb-2 text-sm text-blue-500 font-semibold uppercase tracking-wider">
              {question.category} • Tingkat {question.difficulty}
            </div>
            <h4 className="text-xl font-medium text-gray-800 mb-6 leading-relaxed">
              {question.question}
            </h4>
            
            <div className="space-y-3">
              {question.options.map((option, index) => {
                let buttonClass = "w-full p-4 text-left rounded-xl border-2 transition-all font-medium text-gray-700 hover:bg-gray-50 hover:border-blue-300";
                
                if (selectedOption !== null) {
                  if (index === question.correctAnswerIndex) {
                    buttonClass = "w-full p-4 text-left rounded-xl border-2 bg-green-100 border-green-500 text-green-800 font-bold";
                  } else if (index === selectedOption) {
                    buttonClass = "w-full p-4 text-left rounded-xl border-2 bg-red-100 border-red-500 text-red-800";
                  } else {
                    buttonClass = "w-full p-4 text-left rounded-xl border-2 border-gray-100 text-gray-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index)}
                    disabled={selectedOption !== null}
                    className={buttonClass}
                  >
                    <span className="inline-block w-6 font-bold mr-2">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuestionModal;
