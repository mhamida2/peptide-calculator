
import { describe, it, expect } from 'vitest'
import { calculateConversion } from '../utils/calculator'
import type { CalculatorInput } from '../utils/calculator'

const baseInput: CalculatorInput = {
  mass: '8',
  volume: '2',
  dose: '1000',
  capacity: 1,
  unit: 'mcg',
  mode: 'forward'
}

describe('Calculator conversions', () => {
  it('calculates concentration correctly', () => {
    const outcome = calculateConversion(baseInput)

    expect(outcome.ok).toBe(true)

    if (outcome.ok) {
      expect(outcome.result.concentration).toBeCloseTo(4, 9)
    }
  })

  it('performs forward conversion', () => {
    const outcome = calculateConversion(baseInput)

    expect(outcome.ok).toBe(true)

    if (outcome.ok) {
      expect(outcome.result.liquidVolume).toBeCloseTo(0.25, 9)
      expect(outcome.result.units).toBeCloseTo(25, 9)
    }
  })

  it('performs reverse conversion', () => {
    const outcome = calculateConversion({
      ...baseInput,
      mode: 'reverse',
      dose: '25'
    })

    expect(outcome.ok).toBe(true)

    if (outcome.ok) {
      expect(outcome.result.amountMg).toBeCloseTo(1, 9)
    }
  })

  it('supports milligram inputs', () => {
    const outcome = calculateConversion({
      ...baseInput,
      unit: 'mg',
      dose: '1'
    })

    expect(outcome.ok).toBe(true)

    if (outcome.ok) {
      expect(outcome.result.amountMg).toBeCloseTo(1, 9)
    }
  })

  it('rejects empty inputs', () => {
    const outcome = calculateConversion({
      ...baseInput,
      mass: ''
    })

    expect(outcome.ok).toBe(false)
  })

  it('rejects zero solution volume', () => {
    const outcome = calculateConversion({
      ...baseInput,
      volume: '0'
    })

    expect(outcome.ok).toBe(false)
  })

  it('rejects negative amounts', () => {
    const outcome = calculateConversion({
      ...baseInput,
      dose: '-100'
    })

    expect(outcome.ok).toBe(false)
  })

  it('rejects volumes exceeding capacity', () => {
    const outcome = calculateConversion({
      ...baseInput,
      capacity: 0.3,
      dose: '2000'
    })

    expect(outcome.ok).toBe(false)
  })

  it('accepts the exact capacity boundary', () => {
    const outcome = calculateConversion({
      ...baseInput,
      capacity: 0.5,
      dose: '2000'
    })

    expect(outcome.ok).toBe(true)
  })

  it('rejects amounts exceeding available solution', () => {
    const outcome = calculateConversion({
      ...baseInput,
      dose: '9000'
    })

    expect(outcome.ok).toBe(false)
  })
})
