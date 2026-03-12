import React from 'react';
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const QuizCard = ({ question, options, selectedOption, onSelect, showResult, correctAnswer }) => {
  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto">
      <h3 className="text-xl font-semibold text-slate-800 mb-6 leading-relaxed">
        {question}
      </h3>
      <div className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrect = option === correctAnswer;
          const isWrong = isSelected && !isCorrect;

          let variantClasses = "border-slate-200 hover:border-primary hover:bg-blue-50";
          if (showResult) {
            if (isCorrect) variantClasses = "border-green-500 bg-green-50 text-green-700";
            else if (isWrong) variantClasses = "border-red-500 bg-red-50 text-red-700";
            else variantClasses = "border-slate-100 opacity-60";
          } else if (isSelected) {
            variantClasses = "border-primary bg-blue-50 text-primary font-medium";
          }

          return (
            <button
              key={index}
              disabled={showResult}
              onClick={() => onSelect(option)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 text-left ${variantClasses}`}
            >
              <span>{option}</span>
              <div className="flex-shrink-0 ml-3">
                {showResult ? (
                  isCorrect ? <CheckCircle2 className="text-green-500" size={20} /> :
                  isWrong ? <AlertCircle className="text-red-500" size={20} /> :
                  <Circle className="text-slate-200" size={20} />
                ) : (
                  <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? 'border-primary bg-primary' : 'border-slate-300'}`}>
                    {isSelected && <div className="w-2 h-2 bg-white rounded-full m-auto mt-1" />}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
