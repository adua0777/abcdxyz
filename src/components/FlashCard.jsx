import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';

const FlashCard = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full max-w-md h-64 cursor-pointer perspective-1000 mx-auto"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-8 text-center bg-white">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Câu hỏi</span>
          <h3 className="text-2xl font-bold text-slate-800">{front}</h3>
          <div className="mt-8 flex items-center text-slate-400 text-sm">
            <RefreshCw size={14} className="mr-2" />
            <span>Chạm để lật thẻ</span>
          </div>
        </div>

        {/* Back Side */}
        <div 
          className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-8 text-center bg-blue-50 border-primary/20"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Đáp án</span>
          <p className="text-lg text-slate-700 leading-relaxed">{back}</p>
          <div className="mt-8 flex items-center text-primary/40 text-sm">
            <RefreshCw size={14} className="mr-2" />
            <span>Chạm để quay lại</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FlashCard;
