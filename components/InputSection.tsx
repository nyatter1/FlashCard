import React, { useState } from 'react';
import { SparklesIcon, ArrowRightIcon } from './Icons';

interface InputSectionProps {
  onGenerate: (topic: string) => void;
  loading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, loading }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !loading) {
      onGenerate(topic);
    }
  };

  const suggestions = ["Photosynthesis", "The French Revolution", "Quantum Physics Basics", "Javascript Closures"];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700 text-brand-400 text-sm font-medium mb-8 backdrop-blur-sm">
          <SparklesIcon className="w-4 h-4" />
          <span>Powered by Gemini 3.0</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-6">
          Master any topic <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">
            in seconds.
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Enter a subject, and our AI will instantly generate high-quality flashcards and quizzes to help you learn faster and retain more.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-slate-950 rounded-2xl p-2 border border-slate-800 shadow-2xl">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="What do you want to learn today?"
              className="flex-1 bg-transparent text-white px-6 py-4 outline-none placeholder:text-slate-600 text-lg"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="px-6 py-4 bg-white text-slate-950 rounded-xl font-bold hover:bg-slate-200 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>Generate</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-slate-500">
          <span>Try:</span>
          {suggestions.map((s) => (
            <button 
              key={s} 
              onClick={() => { setTopic(s); }}
              className="hover:text-brand-400 transition-colors underline underline-offset-4 decoration-slate-700 hover:decoration-brand-400"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InputSection;