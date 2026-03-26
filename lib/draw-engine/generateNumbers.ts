/**
 * Generates 5 unique random numbers between 1 and 45.
 */
export function generateNumbers(): number[] {
  const nums = new Set<number>();
  while (nums.size < 5) {
    const r = Math.floor(Math.random() * 45) + 1;
    nums.add(r);
  }
  return Array.from(nums).sort((a, b) => a - b);
}
