import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, BookOpen, Terminal, Check, Copy, HelpCircle, ArrowRight, Download, Server, Cpu } from 'lucide-react';
import { flaskProjectFiles } from '../data/flaskCode';
import { CodeFile } from '../types';

export default function CodeAcademy() {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(flaskProjectFiles[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const [activeLine, setActiveLine] = useState<number | null>(null);

  const handleCopyCode = (file: CodeFile) => {
    navigator.clipboard.writeText(file.content);
    setCopied(file.name);
    setTimeout(() => setCopied(null), 2000);
  };

  // Find explanation for active line
  const activeExplanation = selectedFile.explanations.find(e => e.lineNum === activeLine);

  return (
    <div className="space-y-6">
      {/* Intro Classroom Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md border border-indigo-500/10">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-indigo-400" />
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Developer Interactive Classroom</span>
        </div>
        <h2 className="text-xl font-bold">Python Flask & Frontend Architecture</h2>
        <p className="text-xs text-slate-300 max-w-2xl mt-1 leading-relaxed">
          Learn how to build this exact application using a Python web backend and a clean vanilla web client. Click on files in the explorer, and <strong className="text-indigo-300">click any line of code</strong> to unlock a beginner-friendly explanation of why and how it works!
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Explorer column */}
        <div className="xl:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-xl p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-indigo-500" />
              Project Files
            </h3>
            <div className="space-y-1.5">
              {flaskProjectFiles.map(file => (
                <button
                  key={file.name}
                  onClick={() => {
                    setSelectedFile(file);
                    setActiveLine(null);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                    selectedFile.name === file.name
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-500 pl-2'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/40'
                  }`}
                >
                  <span className="font-mono">{file.name}</span>
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900/60 text-slate-500">
                    {file.language}
                  </span>
                </button>
              ))}
            </div>
            <div className="border-t border-slate-100 dark:border-slate-700/80 mt-4 pt-3">
              <span className="text-[10px] text-slate-400 font-bold block mb-1">File Context:</span>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {selectedFile.description}
              </p>
            </div>
          </div>

          {/* Running instructions shortcut card */}
          <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/40 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
              <Server className="w-3.5 h-3.5 text-indigo-500" /> Run Locally
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Create these files in a folder, run <code className="font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.2 rounded text-[10px]">pip install flask</code>, then execute <code className="font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.2 rounded text-[10px]">python app.py</code> in VS Code to see your backend come alive!
            </p>
          </div>
        </div>

        {/* Middle and Right: Interactive Code Editor View */}
        <div className="xl:col-span-3 space-y-4">
          <div className="bg-slate-950 text-slate-300 rounded-xl overflow-hidden border border-slate-800 shadow-lg flex flex-col min-h-[480px]">
            {/* Editor Header Bar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800/80 flex justify-between items-center select-none">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500 block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 block" />
                </div>
                <span className="text-xs font-mono text-slate-400 ml-2">
                  src / {selectedFile.path}
                </span>
              </div>

              <button
                onClick={() => handleCopyCode(selectedFile)}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-3 rounded-lg font-medium transition-all flex items-center gap-1 active:scale-95 border border-slate-700/80"
              >
                {copied === selectedFile.name ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy Code
                  </>
                )}
              </button>
            </div>

            {/* Interactive Code Lines */}
            <div className="flex-1 p-4 font-mono text-xs overflow-x-auto select-text bg-[#030712] max-h-[500px] overflow-y-auto">
              <div className="inline-block min-w-full">
                {selectedFile.content.split('\n').map((line, index) => {
                  const lineNum = index + 1;
                  const hasExplanation = selectedFile.explanations.some(e => e.lineNum === lineNum);
                  const isLineActive = activeLine === lineNum;

                  return (
                    <div
                      key={index}
                      onClick={() => hasExplanation && setActiveLine(isLineActive ? null : lineNum)}
                      className={`flex group py-0.5 px-1 rounded transition-all cursor-pointer ${
                        isLineActive 
                          ? 'bg-indigo-900/45 text-white border-l-2 border-indigo-500 pl-0.5' 
                          : hasExplanation 
                            ? 'hover:bg-slate-900/60 text-slate-300' 
                            : 'text-slate-500 cursor-default'
                      }`}
                    >
                      {/* Line numbers column */}
                      <span className={`w-8 shrink-0 text-right pr-4 select-none border-r border-slate-800 mr-4 font-mono text-[10px] ${
                        isLineActive 
                          ? 'text-indigo-400 font-bold' 
                          : hasExplanation 
                            ? 'text-slate-500 group-hover:text-slate-400' 
                            : 'text-slate-700'
                      }`}>
                        {lineNum}
                      </span>
                      {/* Code string with highlight dot if explained */}
                      <span className="flex-1 whitespace-pre leading-relaxed pr-4 font-mono flex items-center gap-2">
                        {line || ' '}
                        {hasExplanation && !isLineActive && (
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" title="Line explanation available" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Explanation Card integrated directly inside the workspace */}
            <div className="bg-slate-900 border-t border-slate-800 p-4 min-h-[100px] flex items-center">
              {activeLine && activeExplanation ? (
                <div className="w-full space-y-1 animate-fadeIn">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-indigo-400 font-mono">LINE {activeExplanation.lineNum} EXPLAINED:</span>
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeExplanation.explanation}
                  </p>
                  <p className="text-[10px] font-mono text-indigo-300/60 bg-indigo-950/20 p-1 rounded border border-indigo-900/20 inline-block">
                    {activeExplanation.code}
                  </p>
                </div>
              ) : (
                <div className="text-center w-full py-4 text-slate-500 text-xs flex flex-col items-center justify-center gap-1.5">
                  <HelpCircle className="w-5 h-5 text-slate-600 animate-bounce" />
                  <span>Click any highlighted code line with a line number to see its beginner-friendly explanation.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Guide Cards on running & deploying */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-indigo-500" />
            How to Run Locally (VS Code Guide)
          </h3>
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5">
            <p>Ready to compile this project in your local development environment? Follow these simple milestones:</p>
            <ol className="list-decimal list-inside space-y-1.5 leading-relaxed font-sans">
              <li>Install <strong>Python 3</strong> on your system from <a href="https://python.org" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">python.org</a>.</li>
              <li>Open <strong>VS Code</strong>, create a folder named <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.5 rounded">fake-news-detector</code>.</li>
              <li>Recreate our project folder structure inside that directory (see folder map in Documentation tab).</li>
              <li>Open your VS Code terminal and install Flask by typing:
                <pre className="mt-1 p-2 bg-slate-900 text-indigo-400 font-mono rounded text-[10px] select-all">pip install flask</pre>
              </li>
              <li>Run the server by typing:
                <pre className="mt-1 p-2 bg-slate-900 text-indigo-400 font-mono rounded text-[10px] select-all">python app.py</pre>
              </li>
              <li>Visit <strong className="text-slate-800 dark:text-slate-100 underline">http://127.0.0.1:5000/</strong> in your web browser to test your app!</li>
            </ol>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Server className="w-4 h-4 text-indigo-500" />
            How to Deploy to Production (For Free)
          </h3>
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5">
            <p>Want to share your app with professors and classmates? You can host it online for free using these platforms:</p>
            <div className="space-y-3 leading-relaxed">
              <div className="border-l-2 border-indigo-500 pl-3">
                <strong className="text-slate-800 dark:text-slate-200 block text-xs">Option A: Render.com (Flask Backend + Frontend)</strong>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  1. Initialize a Git repository and push your code to GitHub.<br/>
                  2. Create a free account on <a href="https://render.com" target="_blank" className="text-indigo-500 underline">Render</a>.<br/>
                  3. Select "New Web Service", link your GitHub repo, select Python runtime, use start command: <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.2 rounded text-[10px]">gunicorn app:app</code>.
                </p>
              </div>

              <div className="border-l-2 border-indigo-500 pl-3">
                <strong className="text-slate-800 dark:text-slate-200 block text-xs">Option B: GitHub Pages (Frontend-Only Static Website)</strong>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  If you deploy to GitHub Pages, the script will automatically fallback to the local browser comparison engine when it detects that Python is offline! Simply upload `index.html`, `static/style.css`, and `static/script.js` to GitHub, and toggle "GitHub Pages" inside repository settings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
