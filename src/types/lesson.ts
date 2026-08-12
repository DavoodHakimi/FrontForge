export type Difficulty = "beginner" | "intermediate" | "advanced";

export type InteractiveWidget =
  | "dom-viewer"
  | "box-model"
  | "flexbox-playground"
  | "grid-playground"
  | "responsive-viewer"
  | "event-loop"
  | "react-render"
  | "routing-visualizer";

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface LessonFrontmatter {
  title: string;
  slug: string;
  phase: number;
  phaseTitle: string;
  order: number;
  duration: string;
  difficulty: Difficulty;
  objectives: string[];
  interactive?: InteractiveWidget;
  hints: string[];
  challenge: string;
  solution: string;
  nextLesson?: string | null;
  quiz: QuizQuestion[];
}

export interface Lesson extends LessonFrontmatter {
  content: string;
  filePath: string;
}

export interface Phase {
  id: number;
  slug: string;
  title: string;
  description: string;
  lessons: LessonMeta[];
}

export interface LessonMeta {
  slug: string;
  title: string;
  order: number;
  duration: string;
  difficulty: Difficulty;
  phase: number;
  phaseSlug: string;
}

export interface LessonProgress {
  completed: boolean;
  completedAt?: string;
  quizScore?: number;
  hintsRevealed: number;
  solutionRevealed: boolean;
}

export interface UserProgress {
  lessons: Record<string, LessonProgress>;
  lastVisited?: string;
  streak: number;
  lastActiveDate?: string;
}

export interface CourseStats {
  totalLessons: number;
  completedLessons: number;
  percentComplete: number;
  currentPhase: number;
}
