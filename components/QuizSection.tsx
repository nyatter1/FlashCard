import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircleIcon, XCircleIcon, RefreshIcon } from './Icons';

interface QuizSectionProps {
  questions: QuizQuestion[];
  onRetake: () => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ questions, onRetake }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswerIndex) score++;
    });
    return score;
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const percentage = Math.round((calculateScore() / questions.length) * 100);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 pb-20">
      {submitted && (
        <div className="mb-10 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center animate-float">
          <h2 className="text-3xl font-bold mb-2">Quiz Results</h2>
          <div className={`text-6xl font-black mb-4 ${getScoreColor(percentage)}`}>
            {percentage}%
          </div>
          <p className="text-slate-400 mb-6">
            You got <span className="text-white font-bold">{calculateScore()}</span> out of <span className="text-white font-bold">{questions.length}</span> correct.
          </p>
          <button 
            onClick={onRetake}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 rounded-xl font-semibold text-white transition-colors"
          >
            <RefreshIcon className="w-5 h-5" />
            Try Another Topic
          </button>
        </div>
      )}

      <div className="space-y-12">
        {questions.map((q, qIndex) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCorrect = answers[q.id] === q.correctAnswerIndex;
          
          return (
            <div key={q.id} className="relative">
              <div className="flex items-start gap-4 mb-6">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-brand-400 font-bold text-sm border border-slate-700">
                  {qIndex + 1}
                </span>
                <h3 className="text-xl font-semibold text-slate-100 mt-0.5 leading-relaxed">{q.question}</h3>
              </div>

              <div className="space-y-3 pl-12">
                {q.options.map((option, idx) => {
                  let optionClass = "w-full p-4 rounded-xl border text-left transition-all duration-200 flex items-center justify-between group ";
                  
                  if (submitted) {
                    if (idx === q.correctAnswerIndex) {
                      optionClass += "bg-green-950/30 border-green-500/50 text-green-100";
                    } else if (answers[q.id] === idx) {
                      optionClass += "bg-red-950/30 border-red-500/50 text-red-100";
                    } else {
                      optionClass += "bg-slate-900/50 border-slate-800 text-slate-500 opacity-50";
                    }
                  } else {
                    if (answers[q.id] === idx) {
                      optionClass += "bg-brand-900/20 border-brand-500 text-brand-50 shadow-[0_0_15px_-3px_rgba(20,184,166,0.2)]";
                    } else {
                      optionClass += "bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-600";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(q.id, idx)}
                      disabled={submitted}
                      className={optionClass}
                    >
                      <span className="font-medium">{option}</span>
                      {submitted && idx === q.correctAnswerIndex && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
                      {submitted && answers[q.id] === idx && idx !== q.correctAnswerIndex && <XCircleIcon className="w-5 h-5 text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 ml-12 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-300">
                  <span className="text-brand-400 font-bold uppercase text-xs tracking-wider block mb-1">Explanation</span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="sticky bottom-6 mt-12 flex justify-center">
          <button
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length < questions.length}
            className="px-8 py-4 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 rounded-full font-bold text-white shadow-lg shadow-brand-900/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            Submit Answers
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizSection;