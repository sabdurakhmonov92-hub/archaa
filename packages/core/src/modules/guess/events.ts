import { createEventEnvelope, Topics } from "@sa/events";

export function buildGuessDoneEvent(params: {
  campaignId: number;
  ownerId: string;
  quizId: string;
  guesserId: string;
  guesserName: string;
  guesserUsername: string | null;
  score: number;
  max: number;
  wordId?: number;
}) {
  return {
    topic: Topics.QUIZ_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "GuessDone",
      campaignId: params.campaignId,
      actorId: params.guesserId,
      payload: {
        owner_id: params.ownerId,
        quiz_id: params.quizId,
        guesser_id: params.guesserId,
        guesser_name: params.guesserName,
        guesser_username: params.guesserUsername,
        score: params.score,
        max: params.max,
        word_id: params.wordId,
      },
    }),
  };
}

export function buildWordVotedEvent(params: {
  campaignId: number;
  ownerId: string;
  quizId: string;
  voterId: string;
  wordId: number;
}) {
  return {
    topic: Topics.QUIZ_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "WordVoted",
      campaignId: params.campaignId,
      actorId: params.voterId,
      payload: {
        owner_id: params.ownerId,
        quiz_id: params.quizId,
        voter_id: params.voterId,
        word_id: params.wordId,
      },
    }),
  };
}
