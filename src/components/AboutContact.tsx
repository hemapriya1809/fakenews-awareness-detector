import React from 'react';
import { HelpCircle, Mail, Globe, Star, Info, ListCollapse } from 'lucide-react';

export default function AboutContact() {
  return (
    <div className="space-y-8">
      {/* 2x2 Grid for About and How It Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* About Section */}
        <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Info className="w-5 h-5 text-indigo-500" />
            About the Project
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
            The <strong>Fake News Awareness Detector</strong> is a non-commercial web utility developed to promote digital media literacy. Media literacy is the critical capacity to access, analyze, evaluate, and produce messages in various media formats. 
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
            Our tool targets the "headline level" of reading. Headlines are the primary point of entry for news distribution on networks like Facebook, X, and WhatsApp, where people often glance at a phrase and tap the "share" button without checking the internal claims. By highlighting sensational wording, this tool encourages readers to slow down, reflect, and inspect.
          </p>
        </div>

        {/* How It Works Section */}
        <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <ListCollapse className="w-5 h-5 text-indigo-500" />
            How It Works (Under the Hood)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            The algorithm driving our awareness scanner handles input sequentially:
          </p>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-indigo-50 dark:bg-indigo-950/60 rounded-full flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">1</span>
              <span><strong>String Normalization:</strong> Strips outer whitespace padding and converts the entire text to lowercase, ensuring uniform case-insensitive analysis.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-indigo-50 dark:bg-indigo-950/60 rounded-full flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">2</span>
              <span><strong>Pattern Scanning:</strong> Inspects the text to see if any curated clickbait trigger phrase is present.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-indigo-50 dark:bg-indigo-950/60 rounded-full flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">3</span>
              <span><strong>Report Assembly:</strong> Dynamically updates the document model (DOM) elements, highlighting terms, applying warnings, and supplying fact-checking tips.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* FAQ Accordion block */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div className="border-l-2 border-indigo-500 pl-3.5">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Q: Does a negative scan result mean a headline is 100% true?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              <strong>A:</strong> Absolutely not. A negative result only indicates that the text does not contain common clickbait words. Fake news articles can be written in dry, scholarly, or highly professional phrasing. Verification requires validating the source, checking supporting quotes, and confirming with established investigative outlets.
            </p>
          </div>

          <div className="border-l-2 border-indigo-500 pl-3.5">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Q: Can a legitimate headline trigger a warning?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              <strong>A:</strong> Yes, this is a known trade-off (false positives). During highly urgent situations, reputable journalistic agencies will use words like "breaking" or "urgent" in factual reports. This is why our tool acts as an <em>awareness guide</em>, nudging you to check further rather than automatically declaring any statement false.
            </p>
          </div>

          <div className="border-l-2 border-indigo-500 pl-3.5">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Q: What should I do if a headline triggers a warning?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              <strong>A:</strong> Pause. Avoid sharing the link immediately. Read the full article to evaluate its credibility. Search for the core claim on established search networks or dedicated fact-checking outlets to see if independent investigations have verified the story.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form & Media Literacy Portal */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-indigo-500" />
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Contact & Digital Media Literacy Support
          </h2>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Are you an academic instructor, school administrator, or student developing media literacy programs? Share this open-source tool or contact our research desk to access free slides, brochures, and offline presentation kits to teach fact-checking techniques in classrooms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1">
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 block uppercase">EDUCATIONAL RESEARCH EMAIL</span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">literacy-project@example.com</span>
            <span className="text-[10px] text-slate-400 block">Typical response time: 1-2 school days</span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1">
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 block uppercase">ACADEMIC OPEN REPOSITORY</span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">github.com/media-literacy/fake-news-detector</span>
            <span className="text-[10px] text-slate-400 block">Submit feature requests, issues, or translations.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
