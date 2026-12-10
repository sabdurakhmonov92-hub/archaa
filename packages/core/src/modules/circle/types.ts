export interface CircleRowData {
  ownerId: string;
  campaignId: number;
  stage: number;
  friendsCount: number;
  directFriendsCount: number;
  networkFriendsCount: number;
  archType: string;
  updatedAt: string;
}

export interface CircleFriendRowData {
  guesserId: string;
  guesserName: string;
  guesserUsername: string | null;
  score: number;
  wordLabel: string | null;
  createdAt: string;
}
