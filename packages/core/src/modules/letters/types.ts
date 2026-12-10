export interface CapsuleRowData {
  capsuleId: string;
  recipientId: string;
  campaignId: number;
  ciphertext: string;
  wrappedKey: string;
  hintType: "anonymous" | "emoji" | "initial" | "named";
  hintText: string | null;
  senderDisplay: string | null;
  deliverAt: string;
  status: "moderation" | "sealed" | "unlocked" | "blocked";
  guessAttemptsLeft: number;
  guessedCorrectly: boolean;
  replyText: string | null;
  isSelfNote: boolean;
  createdAt: string;
}
