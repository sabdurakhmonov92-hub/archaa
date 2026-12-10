export interface ChatGroupRecord {
  chatId: string;
  chatType: "group" | "supergroup" | "channel";
  title: string;
  settings: { enabled: boolean; dailyDigest: boolean };
  score: number;
  updatedAt: string;
}
