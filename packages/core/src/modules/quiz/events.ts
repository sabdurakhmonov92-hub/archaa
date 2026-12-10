import { createEventEnvelope, Topics } from "@sa/events";
import type { Language } from "@sa/contracts";

export function buildQuizCreatedEvent(params: {
  campaignId: number;
  ownerId: string;
  quizId: string;
  lang: Language;
  answered: number;
  selfWord: number;
}) {
  return {
    topic: Topics.QUIZ_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "QuizCreated",
      campaignId: params.campaignId,
      actorId: params.ownerId,
      payload: {
        owner_id: params.ownerId,
        quiz_id: params.quizId,
        lang: params.lang,
        answered: params.answered,
        self_word: params.selfWord,
      },
    }),
  };
}

export function buildQuizCompletedEvent(params: {
  campaignId: number;
  ownerId: string;
  quizId: string;
}) {
  return {
    topic: Topics.QUIZ_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "QuizCompleted",
      campaignId: params.campaignId,
      actorId: params.ownerId,
      payload: {
        owner_id: params.ownerId,
        quiz_id: params.quizId,
      },
    }),
  };
}
