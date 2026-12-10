import type { Language } from "@sa/contracts";

export interface UserRecord {
  userId: string;
  tgId: number;
  name: string;
  username: string | null;
  lang: Language;
  region: string | null;
  activeTree: string;
  isPremium: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertTelegramUserInput {
  tgId: number;
  name: string;
  username: string | null;
  lang: Language;
  isPremium: boolean;
}

export interface LinkTokenRecord {
  token: string;
  kind: "ref" | "quiz" | "letter" | "santa" | "pair";
  targetId: string;
  ownerId: string;
}
