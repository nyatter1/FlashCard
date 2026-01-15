import React, { useState, useEffect } from 'react';
import { Flashcard } from '../types';

interface FlashcardDeckProps {
  cards: Flashcard[];
}

const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when changing cards
  useEffect(() => {
    setIsFlipped(false);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + 1) / cards.length) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto p-4 flex flex-col items-center">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex justify-between w-full mb-4 text-slate-400 text-sm font-medium">
        <span>Card {currentIndex + 1} of {cards.length}</span>
        <span className="px-2 py-0.5 bg-slate-800 rounded-full border border-slate-700 text-xs uppercase tracking-wider text-brand-400">
          {currentCard.category}
        </span>
      </div>

      {/* Card Container */}
      <div 
        className="w-full aspect-[3/2] sm:aspect-[2/1] perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`relative w-full h-full duration-700 transform-style-3d transition-all ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front */}
          <div className="absolute w-full h-full backface-hidden rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-[0_0_50px_-12px_rgba(45,212,191,0.2)] bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800">
            <div className="absolute top-6 left-6 text-brand-500 opacity-50 text-sm font-bold tracking-widest uppercase">Question</div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              {currentCard.front}
            </h3>
            <div className="absolute bottom-6 text-slate-500 text-sm">Click to flip</div>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] bg-gradient-to-br from-indigo-950 to-slate-950 border border-indigo-900/50">
             <div className="absolute top-6 left-6 text-indigo-400 opacity-50 text-sm font-bold tracking-widest uppercase">Answer</div>
            <p className="text-xl sm:text-2xl text-slate-100 leading-relaxed font-light">
              {currentCard.back}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-10">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-4 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-brand-500 hover:bg-slate-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button 
          onClick={() => setIsFlipped(!isFlipped)}
          className="px-8 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold text-white transition-colors border border-slate-700"
        >
          {isFlipped ? 'Show Question' : 'Show Answer'}
        </button>

        <button 
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
          className="p-4 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-brand-500 hover:bg-slate-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FlashcardDeck;