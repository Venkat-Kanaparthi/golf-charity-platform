export function calculateMatches(winningNumbers: number[], userNumbers: number[]): number {
  const winSet = new Set(winningNumbers);
  let matches = 0;
  for (const num of userNumbers) {
    if (winSet.has(num)) matches++;
  }
  return matches;
}

export function determinePrizeTier(matches: number): number | null {
  if (matches === 5) return 1; // Tier 1: 40% (Jackpot)
  if (matches === 4) return 2; // Tier 2: 35%
  if (matches === 3) return 3; // Tier 3: 25%
  return null;
}
