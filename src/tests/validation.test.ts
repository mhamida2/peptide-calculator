
import { describe, it, expect } from 'vitest'
import {
  isPositiveFinite,
  validateInputs
} from '../utils/validation'

describe('Input validation', () => {
  it('accepts positive numbers', () => {
    expect(isPositiveFinite(5)).toBe(true)
  })

  it('rejects zero', () => {
    expect(isPositiveFinite(0)).toBe(false)
  })

  it('rejects negative numbers', () => {
    expect(isPositiveFinite(-5)).toBe(false)
  })

  it('rejects infinity', () => {
    expect(isPositiveFinite(Infinity)).toBe(false)
  })

  it('rejects NaN', () => {
    expect(isPositiveFinite(NaN)).toBe(false)
  })

  it('accepts valid calculator inputs', () => {
    expect(validateInputs(8, 2, 1)).toBe(true)
  })

  it('rejects invalid calculator inputs', () => {
    expect(validateInputs(8, 0, 1)).toBe(false)
  })
})
