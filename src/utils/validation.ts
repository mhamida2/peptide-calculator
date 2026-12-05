
export function isPositiveFinite(value: number): boolean {
  return Number.isFinite(value) && value > 0
}

export function validateInputs(
  mass: number,
  volume: number,
  dose: number
): boolean {
  return [mass, volume, dose].every(isPositiveFinite)
}
