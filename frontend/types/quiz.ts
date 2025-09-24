export type QuestionType = "boolean" | "input" | "checkbox";

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer?: string | string[] | boolean;
}

export interface Quiz {
  _id: string;
  title: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
}

export interface QuizListItem {
  _id: string;
  title: string;
  questionsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuizData {
  title: string;
  questions: Question[];
}

export interface QuizFormData {
  title: string;
  questions: {
    type: QuestionType;
    question: string;
    options: string[];
    correctAnswer: string | boolean;
  }[];
}
