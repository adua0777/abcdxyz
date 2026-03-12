import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import { Trophy, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0); // 0: Start, 1: Quiz, 2: Result
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('env_quiz_high_score');
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleStart = () => {
    setCurrentStep(1);
    setCurrentQuestionIdx(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setUserAnswers([]);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setShowResult(true);
    
    const isCorrect = option === quizData[currentQuestionIdx].answer;
    let newScore = score;
    if (isCorrect) {
      newScore = score + 1;
      setScore(newScore);
    }
    
    setUserAnswers(prev => [...prev, {
      question: quizData[currentQuestionIdx].question,
      selected: option,
      correct: quizData[currentQuestionIdx].answer,
      isCorrect
    }]);

    // If it's the last question, check for high score
    if (currentQuestionIdx === quizData.length - 1) {
      if (newScore > highScore) {
        setHighScore(newScore);
        localStorage.setItem('env_quiz_high_score', newScore.toString());
      }
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < quizData.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setCurrentStep(2);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center glass-card p-12"
          >
            <div className="bg-blue-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <HelpCircle size={40} className="text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-4">Kiểm tra kiến thức</h1>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Bộ câu hỏi trắc nghiệm giúp bạn ôn tập và củng cố kiến thức về các hệ thống xử lý chất thải môi trường.
            </p>
            <button
              onClick={handleStart}
              className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Bắt đầu làm bài
            </button>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tiến trình</span>
                <span className="text-lg font-bold text-slate-800">Câu {currentQuestionIdx + 1} / {quizData.length}</span>
              </div>
              <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIdx + 1) / quizData.length) * 100}%` }}
                />
              </div>
            </div>

            <QuizCard
              question={quizData[currentQuestionIdx].question}
              options={quizData[currentQuestionIdx].options}
              selectedOption={selectedOption}
              onSelect={handleOptionSelect}
              showResult={showResult}
              correctAnswer={quizData[currentQuestionIdx].answer}
            />

            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center space-y-4"
              >
                <div className="glass-card p-4 bg-blue-50 border-blue-100 max-w-2xl w-full">
                  <p className="text-sm text-slate-700">
                    <span className="font-bold text-primary">Giải thích:</span> {quizData[currentQuestionIdx].explanation}
                  </p>
                </div>
                <button
                  onClick={handleNext}
                  className="flex items-center bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-900 transition-all"
                >
                  {currentQuestionIdx < quizData.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                  <ArrowRight size={18} className="ml-2" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 text-center"
          >
            <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy size={40} className="text-yellow-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Hoàn thành!</h2>
            <p className="text-slate-600 mb-2">Bạn đã trả lời đúng {score} / {quizData.length} câu hỏi.</p>
            <p className="text-primary font-bold text-sm mb-8">Kỷ lục của bạn: {highScore} / {quizData.length}</p>
            
            <div className="text-5xl font-black text-primary mb-12">
              {Math.round((score / quizData.length) * 100)}%
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handleStart}
                className="flex items-center bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
              >
                <RotateCcw size={18} className="mr-2" />
                Làm lại
              </button>
              <button
                onClick={() => setCurrentStep(0)}
                className="flex items-center bg-slate-100 text-slate-700 px-8 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
              >
                <ArrowLeft size={18} className="mr-2" />
                Về trang chủ
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Helper component for the start screen icon
const HelpCircle = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

export default Quiz;
