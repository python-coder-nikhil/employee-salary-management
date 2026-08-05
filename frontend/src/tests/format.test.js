import { describe, expect, it } from 'vitest'
import { formatNumber, formatSalary, fullName } from '../utils/format'

describe('format utils', () => {
  it('formats salary with currency', () => {
    const result = formatSalary(120000, 'USD')
    expect(result).toContain('120')
  })

  it('handles invalid salary', () => {
    expect(formatSalary(null)).toBe('—')
  })

  it('formats numbers', () => {
    expect(formatNumber(10000)).toMatch(/10/)
  })

  it('builds full name', () => {
    expect(fullName({ first_name: 'Ada', last_name: 'Lovelace' })).toBe('Ada Lovelace')
    expect(fullName(null)).toBe('')
  })
})
