import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { glossary } from '../data/glossary';
import SearchBar from '../components/SearchBar';
import { Book, Target, Search as SearchIcon } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    if (!query.trim()) return glossary;
    const lowerQuery = query.toLowerCase();
    return glossary.filter(item => 
      item.term.toLowerCase().includes(lowerQuery) || 
      item.definition.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Từ điển Môi trường</h1>
        <p className="text-slate-600">Tra cứu nhanh các thuật ngữ, định nghĩa và ứng dụng trong ngành xử lý chất thải.</p>
      </div>

      <div className="mb-12">
        <SearchBar 
          value={query} 
          onChange={setQuery} 
          placeholder="Nhập thuật ngữ (ví dụ: BOD, Aerotank...)" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredGlossary.length > 0 ? (
            filteredGlossary.map((item, idx) => (
              <motion.div
                key={item.term}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-blue-50 p-2 rounded-lg mr-3">
                    <Book className="text-primary" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{item.term}</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Định nghĩa</h4>
                    <p className="text-slate-700 text-sm leading-relaxed">{item.definition}</p>
                  </div>
                  
                  {item.application && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Ứng dụng</h4>
                      <div className="flex items-start text-slate-600 text-sm">
                        <Target size={14} className="text-primary mr-2 mt-0.5 flex-shrink-0" />
                        <p>{item.application}</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="text-slate-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Không tìm thấy kết quả</h3>
              <p className="text-slate-500">Thử tìm kiếm với từ khóa khác.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Search;
