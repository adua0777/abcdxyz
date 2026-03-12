import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { flashcards } from '../data/flashcards';
import FlashCard from '../components/FlashCard';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';

const Flashcards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cards, setCards] = useState(flashcards);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Học nhanh với Flashcards</h1>
        <p className="text-slate-600">Lật thẻ để xem định nghĩa và ghi nhớ các thuật ngữ môi trường quan trọng.</p>
      </div>

      <div className="flex flex-col items-center space-y-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={cards[currentIndex].id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.2 }}
            >
              <FlashCard 
                front={cards[currentIndex].front} 
                back={cards[currentIndex].back} 
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white shadow-md text-slate-600 hover:text-primary hover:shadow-lg transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="text-slate-500 font-bold">
            {currentIndex + 1} / {cards.length}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white shadow-md text-slate-600 hover:text-primary hover:shadow-lg transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <button
          onClick={handleShuffle}
          className="flex items-center space-x-2 bg-slate-100 text-slate-600 px-6 py-2 rounded-xl font-bold hover:bg-slate-200 transition-all"
        >
          <Shuffle size={18} />
          <span>Trộn thẻ</span>
        </button>
      </div>

      <div className="mt-20 glass-card p-8">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Mẹo học tập</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="bg-blue-100 p-2 rounded-lg mr-4 text-primary">
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            <p className="text-sm text-slate-600">Hãy cố gắng tự trả lời trước khi lật thẻ để kiểm tra đáp án.</p>
          </div>
          <div className="flex items-start">
            <div className="bg-blue-100 p-2 rounded-lg mr-4 text-primary">
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            <p className="text-sm text-slate-600">Học mỗi ngày 10-15 phút sẽ giúp bạn ghi nhớ lâu hơn là học dồn vào cuối kỳ.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcards;
