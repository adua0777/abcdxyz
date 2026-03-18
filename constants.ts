export interface Lesson {
  id: string;
  title: string;
  category: 'mechanical' | 'biological' | 'chemical';
  theory: string;
  image: string;
  example: string;
}

export interface DataPoint {
  time: string;
  bod: number;
  cod: number;
  efficiency: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface UserProgress {
  completedLessons: string[];
  quizScores: { [quizId: string]: number };
}
