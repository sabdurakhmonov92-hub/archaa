export interface SantaGroupRow {
  groupId: string;
  organizerId: string;
  title: string;
  inviteCode: string;
  budgetHint: string | null;
  status: "open" | "drawn" | "revealed";
  revealAt: string;
  createdAt: string;
}

export interface SantaMemberRow {
  groupId: string;
  userId: string;
  name: string;
  username: string | null;
  exclusions: string[];
  joinedAt: string;
}

export interface SantaAssignment {
  giverId: string;
  giverName: string;
  recipientId: string;
  recipientName: string;
}
