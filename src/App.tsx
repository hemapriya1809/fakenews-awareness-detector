import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookOpen, FileText, Info, Sun, Moon, Sparkles, CheckSquare, History, ArrowRight } from 'lucide-react';
import { CheckResult } from './types';
import Detector from './components/Detector';
import CodeAcademy from './components/CodeAcademy';
import Documentation from './components/Documentation';
import AboutContact from './components/AboutContact';

type TabType = 'detector' | 'academy' | 'docs' | 'about';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('detector');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [history, setHistory] = useState<CheckResult[]>([]);

  // Load theme and analysis history on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);
    
    setIsDarkMode(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const savedHistory = localStorage.getItem('analysis_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Error loading analysis history:", e);
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleCheckDone = (result: CheckResult) => {
    const nextHistory = [result, ...history.slice(0, 4)]; // Keep last 5 items
    setHistory(nextHistory);
    localStorage.setItem('analysis_history', JSON.stringify(nextHistory));
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('analysis_history');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-indigo-500/20">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        
        {/* Header Section */}
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/10">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  Fake News Awareness Detector
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 px-1.5 py-0.5 rounded">
                    Media Literacy
                  </span>
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  An academic first-year mini-project in full-stack clickbait analysis & critical reading
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-800 hover:border-indigo-500/30 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 shadow-sm text-xs font-semibold hover:shadow-indigo-500/5 hover:-translate-y-0.5 transition-all cursor-pointer active:scale-95"
            aria-label="Toggle visual layout theme"
          >
            {isDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
                Light Theme
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                Dark Theme
              </>
            )}
          </button>
        </header>

        {/* Primary Sub-Navigation Row */}
        <nav className="bg-white dark:bg-slate-800/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800 rounded-xl p-1.5 shadow-sm flex flex-wrap gap-1">
          <button
            onClick={() => setActiveTab('detector')}
            className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'detector'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Scanner Dashboard
          </button>
          
          <button
            onClick={() => setActiveTab('academy')}
            className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'academy'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Interactive Code Academy
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'docs'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <FileText className="w-4 h-4" />
            Project Report & Viva
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'about'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Info className="w-4 h-4" />
            About & FAQs
          </button>
        </nav>

        {/* Main Workspace Body */}
        <main className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'detector' && (
              <motion.div
                key="detector"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <Detector 
                  onCheckDone={handleCheckDone} 
                  onClear={() => {}}
                />

                {/* History list at bottom of scan tab */}
                {history.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-4"
                  >
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                        <History className="w-4 h-4 text-indigo-500" />
                        Session Scan History ({history.length})
                      </h3>
                      <button
                        onClick={handleClearHistory}
                        className="text-[10px] font-bold text-rose-500 hover:underline hover:text-rose-600 transition-all cursor-pointer"
                      >
                        Wipe History
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {history.map((item, index) => (
                        <div key={index} className="py-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-xs">
                          <div className="space-y-1 max-w-xl">
                            <p className="font-semibold text-slate-800 dark:text-slate-200 italic line-clamp-1">
                              "{item.headline}"
                            </p>
                            <p className="text-[10px] text-slate-400">
                              Analyzed at {item.checkedAt}
                            </p>
                          </div>

                          <span className={`inline-flex items-center gap-1 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full ${
                            item.isSuspicious
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
                          }`}>
                            {item.isSuspicious ? '⚠️ Clickbait Detected' : '✅ Clear Structure'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === 'academy' && (
              <motion.div
                key="academy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <CodeAcademy />
              </motion.div>
            )}

            {activeTab === 'docs' && (
              <motion.div
                key="docs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <Documentation />
              </motion.div>
            )}

            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <AboutContact />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 pt-6 text-center text-xs text-slate-500 dark:text-slate-400 space-y-1.5 select-none">
          <p>© 2026 Fake News Awareness Project. All rights reserved.</p>
          <p className="text-[11px]">
            Licensed under the <strong className="text-indigo-600 dark:text-indigo-400">MIT Open Source License</strong>. Prepared for Computer Science Engineering Digital Literacy Curriculum.
          </p>
          <p className="text-[10px] text-slate-400">
            "An educated populace is the first defense of democratic discourse."
          </p>
        </footer>
      </div>
    </div>
  );
}
