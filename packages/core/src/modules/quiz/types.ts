import type { Language } from "@sa/contracts";

export interface QuizAnswerEntry {
  questionId: number;
  selectedIndex: number;
}

export interface QuizRecord {
  quizId: string;
  ownerId: string;
  campaignId: number;
  questionIds: number[];
  answers: QuizAnswerEntry[];
  selfWordId: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionCatalogItem {
  id: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  text: string;
  options: string[];
}

export interface WordCatalogItem {
  id: number;
  label: string;
  tone: string;
}

export interface QuizCatalogPayload {
  lang: Language;
  questions: QuestionCatalogItem[];
  words: WordCatalogItem[];
}
