export function calculateTotalComp(base: number, bonus: number, stock: number): number {
  return base + (bonus || 0) + (stock || 0)
}
