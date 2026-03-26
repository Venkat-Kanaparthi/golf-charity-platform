export type DrawStatus = 'upcoming' | 'completed';
export type WinningsStatus = 'pending' | 'under_review' | 'approved' | 'paid';

export interface Draw {
  id: string;
  drawDate: string;
  winningNumbers: number[] | null; // 5 numbers
  status: DrawStatus;
  jackpotAmount: number;
  createdAt: string;
}

export interface DrawEntry {
  id: string;
  userId: string;
  drawId: string;
  numbers: number[]; // 5 numbers
  matches: number; // 0-5
  isWinner: boolean;
  prizeTier: number | null; // e.g. 1 for 5 matches, 2 for 4 matches, 3 for 3 matches
  prizeAmount: number;
  createdAt: string;
}

export interface Winning {
  id: string;
  entryId: string;
  userId: string;
  proofUrl: string | null;
  status: WinningsStatus;
  amount: number;
  createdAt: string;
}
