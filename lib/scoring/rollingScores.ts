import { Score } from '../../types/score';

export function isScoreValid(score: number): boolean {
  return score >= 1 && score <= 45;
}

export function canAddScoreToday(existingScores: Score[], todayDateStr: string): boolean {
  // todayDateStr format: 'YYYY-MM-DD'
  return !existingScores.some(s => s.datePlayed === todayDateStr);
}

export function processNewScore(existingScores: Score[], newScore: Score): Score[] {
  // Sort descending by date
  const sorted = [...existingScores].sort(
    (a, b) => new Date(b.datePlayed).getTime() - new Date(a.datePlayed).getTime()
  );
  
  // Add new
  sorted.unshift(newScore); // newest at start

  // Enforce max 5 rule
  if (sorted.length > 5) {
    return sorted.slice(0, 5);
  }
  return sorted;
}
