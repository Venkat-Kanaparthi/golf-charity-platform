export interface Score {
  id: string;
  userId: string;
  score: number; // Expected range 1-45 (Stableford)
  datePlayed: string;
  createdAt: string;
}
