import React, { useState } from 'react';
import { generateStudySet } from './services/geminiService';
import { StudySet, AppMode } from './types';
import InputSection from './components/InputSection';
import FlashcardDeck from './components/FlashcardDeck';
import QuizSection from './components/QuizSection';
import { BookOpenIcon, BrainIcon } from './components/Icons';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.IDLE);
  const [studyData, setStudyData] = useState<StudySet | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (topic: string) => {
    setMode(AppMode.LOADING);
    setError(null);
    try {
      const data = await generateStudySet(topic);
      setStudyData(data);
      setMode(AppMode.STUDY);
    } catch (err) {
      console.error(err);
      setError("Failed to generate study content. Please try again later or check your API key.");
      setMode(AppMode.IDLE);
    }
  };

  const handleReset = () => {
    setStudyData(null);
    setMode(AppMode.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={handleReset}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg group-hover:shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)] transition-shadow">
              F
            </div>
            <span className="font-bold text-lg tracking-tight">FlashMind<span className="text-brand-400">.ai</span></span>
          </div>
          
          {studyData && (
            <div className="hidden sm:flex items-center gap-1 px-3 py-1 bg-slate-900 rounded-full border border-slate-800 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              {studyData.topic}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-20">
        {mode === AppMode.IDLE || mode === AppMode.LOADING ? (
          <InputSection onGenerate={handleGenerate} loading={mode === AppMode.LOADING} />
        ) : (
          studyData && (
            <div className="w-full max-w-5xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              
              <div className="mb-10 text-center space-y-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border ${
                  studyData.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                  studyData.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                  'bg-red-500/10 text-red-400 border-red-500/20'
                }`}>
                  {studyData.difficulty} Level
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-white">{studyData.topic}</h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">{studyData.summary}</p>
              </div>

              {/* Mode Switcher */}
              <div className="flex justify-center mb-12">
                <div className="p-1 bg-slate-900 rounded-xl border border-slate-800 flex items-center gap-1 shadow-lg">
                  <button
                    onClick={() => setMode(AppMode.STUDY)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                      mode === AppMode.STUDY 
                        ? 'bg-slate-800 text-white shadow-sm ring-1 ring-white/10' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <BookOpenIcon className="w-5 h-5" />
                    Flashcards
                  </button>
                  <button
                    onClick={() => setMode(AppMode.QUIZ)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                      mode === AppMode.QUIZ 
                        ? 'bg-slate-800 text-white shadow-sm ring-1 ring-white/10' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <BrainIcon className="w-5 h-5" />
                    Quiz Mode
                  </button>
                </div>
              </div>

              {/* Content Render */}
              <div className="min-h-[400px]">
                {mode === AppMode.STUDY ? (
                  <FlashcardDeck cards={studyData.flashcards} />
                ) : (
                  <QuizSection 
                    questions={studyData.quiz} 
                    onRetake={handleReset}
                  />
                )}
              </div>

            </div>
          )
        )}
        
        {error && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-red-500/10 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl backdrop-blur-md shadow-2xl animate-in fade-in slide-in-from-bottom-4">
             {error}
          </div>
        )}
      </main>

      <footer className="py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} FlashMind AI. Built with Gemini 3.0.</p>
      </footer>
    </div>
  );
};

export default App;