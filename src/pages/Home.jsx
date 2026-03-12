import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Activity, HelpCircle, Layers, Search, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { modules } from '../data/learningData';

const Home = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6"
        >
          <GraduationCap className="text-primary" size={40} />
        </motion.div>
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4"
        >
          Environmental Waste <br />
          <span className="text-primary">Treatment Learning Hub</span>
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 max-w-2xl mx-auto"
        >
          Hệ thống học tập và ôn tập kiến thức chuyên sâu về xử lý nước thải, khí thải, chất thải rắn và bùn thải dành cho sinh viên ngành Môi trường.
        </motion.p>
      </div>

      {/* Quick Access Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
      >
        <Link to="/learning" className="group">
          <div className="glass-card p-8 h-full hover:shadow-xl transition-all border-b-4 border-b-primary">
            <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Học Kiến Thức</h3>
            <p className="text-slate-600 mb-4">Hệ thống hóa lý thuyết, nguyên lý và các công trình xử lý.</p>
            <div className="flex items-center text-primary font-semibold">
              Bắt đầu học <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        <Link to="/quiz" className="group">
          <div className="glass-card p-8 h-full hover:shadow-xl transition-all border-b-4 border-b-emerald-500">
            <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <HelpCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Luyện Trắc Nghiệm</h3>
            <p className="text-slate-600 mb-4">Kiểm tra kiến thức với bộ câu hỏi trắc nghiệm đa dạng.</p>
            <div className="flex items-center text-emerald-600 font-semibold">
              Làm bài ngay <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        <Link to="/flashcards" className="group">
          <div className="glass-card p-8 h-full hover:shadow-xl transition-all border-b-4 border-b-orange-500">
            <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
              <Layers size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Flashcards</h3>
            <p className="text-slate-600 mb-4">Ghi nhớ nhanh các thuật ngữ và khái niệm quan trọng.</p>
            <div className="flex items-center text-orange-600 font-semibold">
              Học nhanh <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Modules Section */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Các Module Học Tập</h2>
          <Link to="/learning" className="text-primary font-medium hover:underline">Xem tất cả</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <motion.div
              key={module.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
            >
              <h4 className="text-lg font-bold text-slate-800 mb-2">{module.title}</h4>
              <p className="text-slate-500 text-sm mb-4 line-clamp-2">{module.description}</p>
              <Link
                to={`/learning?module=${module.id}`}
                className="inline-flex items-center text-sm font-bold text-primary hover:text-blue-700"
              >
                Chi tiết <ArrowRight size={14} className="ml-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-primary rounded-3xl p-10 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">Sẵn sàng cho kỳ thi sắp tới?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Website được thiết kế đặc biệt cho sinh viên Đại học Đồng Tháp để hệ thống hóa kiến thức môi trường một cách hiệu quả nhất.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/diagram" className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              Xem Sơ Đồ Hệ Thống
            </Link>
            <Link to="/search" className="bg-blue-600/50 text-white border border-white/20 px-8 py-3 rounded-xl font-bold hover:bg-blue-600/70 transition-colors">
              Tra Cứu Thuật Ngữ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
