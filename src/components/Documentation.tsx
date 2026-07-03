import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, HelpCircle, FileText, FolderTree, Code, Award, Landmark, ChevronDown, CheckCircle2 } from 'lucide-react';
import { vivaQuestions } from '../data/flaskCode';

export default function Documentation() {
  const [activeTab, setActiveTab] = useState<'report' | 'viva' | 'structure'>('report');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="space-y-6">
      {/* Documentation Navigation Header */}
      <div className="flex border-b border-slate-200 dark:border-slate-700/80 gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('report')}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold rounded-t-lg transition-all border-b-2 shrink-0 ${
            activeTab === 'report'
              ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/20'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <FileText className="w-4 h-4" />
          Academic Project Report
        </button>
        <button
          onClick={() => setActiveTab('viva')}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold rounded-t-lg transition-all border-b-2 shrink-0 ${
            activeTab === 'viva'
              ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/20'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          Viva Voce Flashcards
        </button>
        <button
          onClick={() => setActiveTab('structure')}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold rounded-t-lg transition-all border-b-2 shrink-0 ${
            activeTab === 'structure'
              ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/20'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <FolderTree className="w-4 h-4" />
          Workspace Folder Tree
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'report' && (
          <motion.div
            key="report"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-6 max-w-none prose dark:prose-invert"
          >
            {/* Title Section */}
            <div className="border-b border-slate-100 dark:border-slate-700 pb-4 text-center md:text-left">
              <span className="text-[10px] font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block mb-1">PROJECT DOCUMENTATION</span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0">
                Beginner-Friendly Fake News Awareness Detector
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic">
                A First-Year Computer Science Mini-Project in Web Development and Media Literacy Education
              </p>
            </div>

            {/* Project Abstract */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 uppercase tracking-wide">
                <Award className="w-4 h-4" />
                1. Project Abstract
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                The rapid spread of online misinformation poses a serious threat to society, often fueled by clickbait phrasing that exploits human emotion. This project presents the design and implementation of the <strong>Fake News Awareness Detector</strong>, a lightweight educational tool built using a Python-based Flask backend and a modern responsive frontend. The application analyzes user-input headlines in real-time, matching words against a curated bank of emotional trigger keywords (e.g. <em>shocking</em>, <em>unbelievable</em>, <em>viral</em>). If matching keywords are found, the system presents an illustrated diagnostic report along with actionable digital media literacy advice. The primary objective is educational: teaching users to pause, recognize sensationalist speech, and consult trusted independent investigative services before believing or sharing claims.
              </p>
            </div>

            {/* Introduction */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 uppercase tracking-wide">
                <BookOpen className="w-4 h-4" />
                2. Introduction
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                In the modern digital age, information travels globally in milliseconds. However, the quality of information has not grown proportionally with its speed. Misinformation, disinformation, and malicious clickbait headlines are frequently used by bad actors to capture user clicks for advertisement revenue or ideological influence. First-year computer science curriculum focuses on core computer concepts. Linking software engineering with social benefits (such as digital literacy) provides students with a holistic understanding of computational power. This project serves as a bridge, demonstrating how basic conditional algorithms and client-server architectures can directly combat misinformation.
              </p>
            </div>

            {/* Project Objectives */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 uppercase tracking-wide">
                <Landmark className="w-4 h-4" />
                3. Project Objectives
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 list-none pl-0">
                <li className="flex items-start gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Build foundational skills:</strong> Learn core Python, Flask, HTML, CSS, and Javascript.</span>
                </li>
                <li className="flex items-start gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Design reactive UI:</strong> Create a responsive mobile-friendly interface with beautiful transition feedback.</span>
                </li>
                <li className="flex items-start gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Implement REST API:</strong> Connect browser client text input with Python web endpoints securely.</span>
                </li>
                <li className="flex items-start gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Promote civic good:</strong> Build an ethical, educational awareness tool highlighting cognitive digital biases.</span>
                </li>
              </ul>
            </div>

            {/* Core Working Principle */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 uppercase tracking-wide">
                <Code className="w-4 h-4" />
                4. Core Working Principle
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                The system operates on an asynchronous request-response cycle (AJAX):
              </p>
              <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pl-1 leading-relaxed">
                <li>The user inputs a news headline inside the textarea and clicks <strong>"Scan Headline"</strong>.</li>
                <li>JavaScript intercepting the click triggers the character counter, clears old diagnostic nodes, and renders the loader spinner.</li>
                <li>An AJAX <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.2 rounded font-mono">POST</code> request is initiated, packaging the text into a JSON object sent to Flask's server at <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.2 rounded font-mono">/check</code>.</li>
                <li>The Flask Python script receives the text, converts it to lowercase, and loops through the predefined clickbait dictionary of suspicious keywords.</li>
                <li>The matched terms are packed into a final response array. If matches are found, <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.2 rounded font-mono">is_suspicious</code> is set to True.</li>
                <li>Flask outputs a secure JSON response which JavaScript parses, swapping styles dynamically to output amber warnings or green success banners.</li>
              </ol>
            </div>

            {/* Advantages & Limitations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                  ✅ System Advantages
                </h4>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pl-1">
                  <li><strong>Fast & lightweight:</strong> Boots in seconds, requiring minimal system memory or CPU resources.</li>
                  <li><strong>Case-insensitive matching:</strong> Safely intercepts capitalized trigger words (e.g. "SHOCKING").</li>
                  <li><strong>Dual fallback:</strong> Runs client-side fallback if the Python backend is offline, protecting usability.</li>
                  <li><strong>Interactive:</strong> Encourages testing with pre-loaded examples.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                  ⚠️ System Limitations
                </h4>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pl-1">
                  <li><strong>Keyword Bound:</strong> Cannot detect fake news written without typical sensational clickbait phrasing.</li>
                  <li><strong>No Contextual Parsing:</strong> Does not evaluate semantic facts, and might flag valid, urgent news.</li>
                  <li><strong>No Live Fact Check:</strong> Does not connect to live global journalistic databases or verified APIs.</li>
                </ul>
              </div>
            </div>

            {/* Future Enhancements */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                🚀 5. Future Enhancements
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                To evolve this project into a commercial or research-grade system, subsequent developmental versions should prioritize:
              </p>
              <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pl-1">
                <li><strong>Natural Language Processing (NLP):</strong> Integrating transformer models (like Gemini) to understand the semantic intent and irony of headlines beyond raw words.</li>
                <li><strong>API Fact Verification:</strong> Connecting endpoints with global journalistic aggregators (e.g., FactCheck.org, Snopes) to verify actual statements.</li>
                <li><strong>Chrome Extension Module:</strong> Packaging the scanner into a web extension that automatically runs over headlines inside social feeds.</li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* Viva Voce Flashcards Tab */}
        {activeTab === 'viva' && (
          <motion.div
            key="viva"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mb-2">
                <HelpCircle className="w-5 h-5 text-indigo-500" />
                Oral Viva-Voce Interview Preparation Guide
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                First-year CS engineering projects usually include an oral assessment (viva voce) where professors test your core technical concepts. Study these questions and answers to master your presentation! Click any question card to reveal the answer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {vivaQuestions.map((viva, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-xl overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-4 flex justify-between items-center gap-3 font-medium hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-all"
                    >
                      <div className="flex gap-2.5 items-start">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 mt-0.5">
                          {viva.topic}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {viva.question}
                        </h4>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-indigo-500' : ''}`} />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            <strong className="text-emerald-600 dark:text-emerald-400 block mb-1">Model Student Answer:</strong>
                            {viva.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Workspace Folder Tree Tab */}
        {activeTab === 'structure' && (
          <motion.div
            key="structure"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-4 font-mono text-xs"
          >
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 font-sans mb-1">
              Flask Local Project Folder Structure
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed mb-4">
              Replicate this exact folder and file alignment on your local PC inside VS Code. Flask has a strict layout syntax, where templates must reside in a folder named <code className="font-mono bg-slate-100 px-1 rounded text-rose-500">templates</code>, and CSS/JavaScript files must reside in <code className="font-mono bg-slate-100 px-1 rounded text-indigo-500">static</code>.
            </p>

            <div className="bg-slate-950 text-emerald-400 p-5 rounded-xl border border-slate-850 max-w-lg shadow-inner text-xs leading-relaxed font-mono">
              <pre className="font-mono">{`fake-news-detector/
│
├── app.py                  # Python backend application entry point
│
├── templates/              # HTML documents are stored here (required)
│   └── index.html          # Web page structural layout
│
└── static/                 # Static asset folders (required)
    ├── style.css           # Styling rules & dark mode variables
    └── script.js           # AJAX Fetch routines & interactive logic`}</pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 font-sans text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">templates/</span>
                <span className="text-[11px] text-slate-500 leading-normal block">
                  Flask searches specifically inside this directory to compile HTML templates using Jinja2 engines.
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">static/</span>
                <span className="text-[11px] text-slate-500 leading-normal block">
                  Holds resources served directly to the browser unchanged. This is where stylesheets and script sheets belong.
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">app.py</span>
                <span className="text-[11px] text-slate-500 leading-normal block">
                  The primary server process file that controls route bindings, analyzes input text, and initializes system configurations.
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
