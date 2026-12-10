export interface GuessAnswerItem {
  questionId: number;
  selectedIndex: number;
}

export interface GuessRecord {
  guessId: string;
  quizId: string;
  ownerId: string;
  guesserId: string;
  guesserName: string;
  guesserUsername: string | null;
  answers: GuessAnswerItem[];
  score: number;
  maxScore: number;
  createdAt: string;
}
