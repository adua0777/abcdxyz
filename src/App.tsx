import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Learning from './pages/Learning';
import Diagram from './pages/Diagram';
import Quiz from './pages/Quiz';
import Flashcards from './pages/Flashcards';
import Search from './pages/Search';
import { motion, AnimatePresence } from 'motion/react';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/learning" element={<PageWrapper><Learning /></PageWrapper>} />
              <Route path="/diagram" element={<PageWrapper><Diagram /></PageWrapper>} />
              <Route path="/quiz" element={<PageWrapper><Quiz /></PageWrapper>} />
              <Route path="/flashcards" element={<PageWrapper><Flashcards /></PageWrapper>} />
              <Route path="/search" element={<PageWrapper><Search /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
        <footer className="bg-white border-t border-slate-100 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-400 text-sm">
              © 2026 Environmental Waste Treatment Learning Hub - Đại học Đồng Tháp
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
