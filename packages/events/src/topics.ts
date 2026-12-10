export const Topics = {
  QUIZ_EVENTS: "quiz-events",
  LETTER_EVENTS: "letter-events",
  CIRCLE_EVENTS: "circle-events",
  SOCIAL_EVENTS: "social-events",
  PAYMENT_EVENTS: "payment-events",
  NOTIFICATION_EVENTS: "notification-events",
  MODERATION_EVENTS: "moderation-events",
  BOT_EVENTS: "bot-events",
  DLQ_EVENTS: "dlq-events",
} as const;

export type TopicName = (typeof Topics)[keyof typeof Topics];
