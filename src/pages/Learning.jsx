import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { modules } from '../data/learningData';
import { ChevronRight, Info, Zap, Target } from 'lucide-react';

const Learning = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const moduleId = searchParams.get('module') || modules[0].id;
  const currentModule = modules.find(m => m.id === moduleId) || modules[0];

  const [selectedUnit, setSelectedUnit] = useState(null);

  useEffect(() => {
    if (currentModule.content.units.length > 0) {
      setSelectedUnit(currentModule.content.units[0]);
    } else {
      setSelectedUnit(null);
    }
  }, [moduleId]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:w-1/4">
          <div className="glass-card p-4 sticky top-24">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Modules</h3>
            <nav className="space-y-1">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => setSearchParams({ module: module.id })}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    moduleId === module.id
                      ? 'bg-primary text-white shadow-md'
                      : 'text-slate-600 hover:bg-blue-50'
                  }`}
                >
                  {module.title}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:w-3/4">
          <motion.div
            key={moduleId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <header className="glass-card p-8 azure-gradient text-white">
              <h1 className="text-3xl font-bold mb-4">{currentModule.title}</h1>
              <p className="text-blue-50 text-lg leading-relaxed">{currentModule.description}</p>
            </header>

            {/* Overview Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 border-l-4 border-l-primary">
                <div className="flex items-center mb-3 text-primary">
                  <Info size={20} className="mr-2" />
                  <h3 className="font-bold">Khái niệm</h3>
                </div>
                <p className="text-slate-700">{currentModule.content.concept}</p>
              </div>
              <div className="glass-card p-6 border-l-4 border-l-secondary">
                <div className="flex items-center mb-3 text-secondary">
                  <Zap size={20} className="mr-2" />
                  <h3 className="font-bold">Nguyên lý chung</h3>
                </div>
                <p className="text-slate-700">{currentModule.content.principles}</p>
              </div>
            </section>

            {/* Units Section */}
            {currentModule.content.units.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Các công trình / Nội dung chính</h2>
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Unit List */}
                  <div className="md:w-1/3 space-y-2">
                    {currentModule.content.units.map((unit, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedUnit(unit)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          selectedUnit?.name === unit.name
                            ? 'bg-blue-100 text-primary border border-primary/20'
                            : 'bg-white text-slate-600 border border-slate-100 hover:border-primary/30'
                        }`}
                      >
                        <span>{unit.name}</span>
                        <ChevronRight size={16} className={selectedUnit?.name === unit.name ? 'opacity-100' : 'opacity-0'} />
                      </button>
                    ))}
                  </div>

                  {/* Unit Detail */}
                  <div className="md:w-2/3">
                    <AnimatePresence mode="wait">
                      {selectedUnit && (
                        <motion.div
                          key={selectedUnit.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="glass-card p-8 h-full"
                        >
                          <h3 className="text-2xl font-bold text-slate-800 mb-4">{selectedUnit.name}</h3>
                          <div className="space-y-6">
                            <div>
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Mô tả</h4>
                              <p className="text-slate-700">{selectedUnit.description}</p>
                            </div>
                            {selectedUnit.principle && (
                              <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nguyên lý</h4>
                                <div className="inline-block bg-blue-50 text-primary px-3 py-1 rounded-lg text-sm font-medium">
                                  {selectedUnit.principle}
                                </div>
                              </div>
                            )}
                            {selectedUnit.application && (
                              <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Ứng dụng</h4>
                                <div className="flex items-start text-slate-700">
                                  <Target size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" />
                                  <p>{selectedUnit.application}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </section>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Learning;
