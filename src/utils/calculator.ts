
import {
  isPositiveFinite,
  validateInputs
} from './validation'

export type MassUnit = 'mg' | 'mcg'
export type ConversionMode = 'forward' | 'reverse'

export type Result = {
  concentration: number
  liquidVolume: number
  units: number
  amountMg: number
}

export type CalculatorInput = {
  mass: string
  volume: string
  dose: string
  capacity: number
  unit: MassUnit
  mode: ConversionMode
}

export type CalculationOutcome =
  | { ok: true; result: Result }
  | { ok: false; error: string }

export function calculateConversion(
  input: CalculatorInput
): CalculationOutcome {
  const mass = Number(input.mass)
  const volume = Number(input.volume)
  const dose = Number(input.dose)

  if (!validateInputs(mass, volume, dose)) {
    return {
      ok: false,
      error: 'Please enter valid positive values.'
    }
  }

  const concentration = mass / volume

  let amountMg: number
  let liquidVolume: number
  let units: number

  if (input.mode === 'forward') {
    amountMg = input.unit === 'mcg' ? dose / 1000 : dose
    liquidVolume = amountMg / concentration
    units = liquidVolume * 100
  } else {
    units = dose
    liquidVolume = units / 100
    amountMg = liquidVolume * concentration
  }

  if (
    ![concentration, amountMg, liquidVolume, units]
      .every(isPositiveFinite)
  ) {
    return {
      ok: false,
      error: 'Calculation is out of range.'
    }
  }

  if (liquidVolume > volume) {
    return {
      ok: false,
      error: 'Requested volume exceeds available solution.'
    }
  }

  if (liquidVolume > input.capacity) {
    return {
      ok: false,
      error: 'Calculated volume exceeds selected syringe capacity.'
    }
  }

  return {
    ok: true,
    result: {
      concentration,
      liquidVolume,
      units,
      amountMg
    }
  }
}
