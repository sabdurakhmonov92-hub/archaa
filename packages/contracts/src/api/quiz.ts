import { z } from "zod";
import { LanguageSchema, SnowflakeIdSchema } from "../common/id.js";

export const QuestionItemSchema = z.object({
  id: z.number().int().positive(),
  category: z.string(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  text: z.string(),
  options: z.array(z.string()).length(4),
});

export const QuizAnswerInputSchema = z.object({
  questionId: z.number().int().positive(),
  selectedIndex: z.number().int().min(0).max(3),
});

export const CreateQuizRequestSchema = z.object({
  answers: z.array(QuizAnswerInputSchema).min(5).max(30),
  selfWordId: z.number().int().positive(),
  lang: LanguageSchema.default("uz"),
});

export const CreateQuizResponseSchema = z.object({
  quizId: SnowflakeIdSchema,
  publicLink: z.string(),
  answeredCount: z.number().int(),
  selfWordId: z.number().int().positive(),
});

export const SwapQuestionsRequestSchema = z.object({
  questionIds: z.array(z.number().int().positive()).min(1).max(30),
});

export const PublicQuizResponseSchema = z.object({
  quizId: SnowflakeIdSchema,
  ownerId: SnowflakeIdSchema,
  ownerName: z.string(),
  ownerUsername: z.string().nullable(),
  archType: z.string(),
  questions: z.array(QuestionItemSchema),
  wordOptions: z.array(
    z.object({
      id: z.number().int().positive(),
      label: z.string(),
    }),
  ),
  alreadyGuessed: z.boolean(),
});

export const SubmitGuessRequestSchema = z.object({
  answers: z.array(QuizAnswerInputSchema).min(1).max(30),
  wordId: z.number().int().positive().optional(),
});

export const SubmitGuessResponseSchema = z.object({
  guessId: SnowflakeIdSchema,
  score: z.number().int().min(0),
  maxScore: z.number().int().positive(),
  correctQuestionIds: z.array(z.number().int().positive()),
  circleFriendsCount: z.number().int().min(0),
});

export const VoteWordRequestSchema = z.object({
  wordId: z.number().int().positive(),
});

export const EyesResultResponseSchema = z.object({
  unlocked: z.boolean(),
  requiredFriends: z.number().int().default(3),
  currentFriends: z.number().int().min(0),
  selfWord: z
    .object({
      id: z.number().int().positive(),
      label: z.string(),
    })
    .nullable(),
  topFriendWord: z
    .object({
      id: z.number().int().positive(),
      label: z.string(),
    })
    .nullable(),
  distribution: z.array(
    z.object({
      wordId: z.number().int().positive(),
      label: z.string(),
      count: z.number().int().min(0),
      percentage: z.number().min(0).max(100),
    }),
  ),
  totalVotes: z.number().int().min(0),
});

export type QuestionItem = z.infer<typeof QuestionItemSchema>;
export type CreateQuizRequest = z.infer<typeof CreateQuizRequestSchema>;
export type CreateQuizResponse = z.infer<typeof CreateQuizResponseSchema>;
export type PublicQuizResponse = z.infer<typeof PublicQuizResponseSchema>;
export type SubmitGuessRequest = z.infer<typeof SubmitGuessRequestSchema>;
export type SubmitGuessResponse = z.infer<typeof SubmitGuessResponseSchema>;
export type EyesResultResponse = z.infer<typeof EyesResultResponseSchema>;
