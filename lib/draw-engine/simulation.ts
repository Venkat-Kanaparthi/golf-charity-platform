import { generateNumbers } from './generateNumbers';
import { calculateMatches, determinePrizeTier } from './matchLogic';

export interface SimulationResult {
  winningNumbers: number[];
  totalEntries: number;
  tier1Winners: number;
  tier2Winners: number;
  tier3Winners: number;
}

export function simulateDraw(entriesCount: number): SimulationResult {
  const winningNumbers = generateNumbers();
  
  let tier1 = 0;
  let tier2 = 0;
  let tier3 = 0;

  for (let i = 0; i < entriesCount; i++) {
    const userNums = generateNumbers();
    const matches = calculateMatches(winningNumbers, userNums);
    const tier = determinePrizeTier(matches);
    
    if (tier === 1) tier1++;
    else if (tier === 2) tier2++;
    else if (tier === 3) tier3++;
  }

  return {
    winningNumbers,
    totalEntries: entriesCount,
    tier1Winners: tier1,
    tier2Winners: tier2,
    tier3Winners: tier3
  };
}
