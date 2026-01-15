export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface StudySet {
  topic: string;
  summary: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface QuizResult {
  score: number;
  total: number;
  answers: number[]; // Index of user selected answers
}

export enum AppMode {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  STUDY = 'STUDY',
  QUIZ = 'QUIZ',
}