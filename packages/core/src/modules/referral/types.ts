export interface ReferralRecord {
  refId: string;
  inviterId: string;
  parentInviterId: string | null;
  inviteeId: string;
  counted: boolean;
  depth: number;
  createdAt: string;
}

export interface ReferralStats {
  inviteLink: string;
  directInvitedCount: number;
  networkInvitedCount: number;
  totalFriendsCount: number;
  verifiedCount: number;
  nextTreeMilestone: number;
  kFactorWave: number;
}
