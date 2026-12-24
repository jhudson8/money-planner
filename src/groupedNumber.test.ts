import { describe, expect, it } from 'vitest'
import { formatNumberEdit, groupNumberText } from './groupedNumber'

describe('editable grouped numbers', () => {
  it('keeps commas and decimal text without numeric conversion', () => {
    expect(groupNumberText('1234567.00')).toBe('1,234,567.00')
    expect(groupNumberText('-1234.')).toBe('-1,234.')
    expect(groupNumberText('12345678901234567890')).toBe('12,345,678,901,234,567,890')
    expect(groupNumberText('')).toBe('')
    expect(groupNumberText('-')).toBe('-')
  })

  it('keeps the cursor after a decimal instead of moving it back to the integer', () => {
    expect(formatNumberEdit('1,234.', { start: 6, end: 6 })).toEqual({
      text: '1,234.', selection: { start: 6, end: 6 },
    })
    expect(formatNumberEdit('1,234.5', { start: 7, end: 7 })).toEqual({
      text: '1,234.5', selection: { start: 7, end: 7 },
    })
  })

  it('maps both ends of a selection when grouping changes', () => {
    expect(formatNumberEdit('12345', { start: 1, end: 4 })).toEqual({
      text: '12,345', selection: { start: 1, end: 5 },
    })
    expect(formatNumberEdit('-1234.5', { start: 1, end: 7 })).toEqual({
      text: '-1,234.5', selection: { start: 1, end: 8 },
    })
  })

  it('preserves the cursor in the middle when a deletion moves a comma', () => {
    expect(formatNumberEdit('1,24567', { start: 3, end: 3 })).toEqual({
      text: '124,567', selection: { start: 2, end: 2 },
    })
  })
})
