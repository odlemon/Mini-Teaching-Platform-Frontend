import { describe, expect, it } from 'vitest'
import { formatDateTime, formatInstructorName, formatMoney } from '@/utils/formatters'

describe('formatDateTime', () => {
  it('formats iso timestamps without raw locale clutter', () => {
    const out = formatDateTime('2026-04-14T21:56:59.000Z')
    expect(out).not.toBe('-')
    expect(out).toMatch(/2026/)
    expect(out.length).toBeGreaterThan(8)
  })
})

describe('formatMoney', () => {
  it('formats usd values', () => {
    expect(formatMoney(12)).toBe('$12.00')
  })
})

describe('formatInstructorName', () => {
  it('returns name when present', () => {
    expect(formatInstructorName({ instructorName: 'Ava Chen' })).toBe('Ava Chen')
  })

  it('returns em dash when missing', () => {
    expect(formatInstructorName({})).toBe('—')
  })

  it('returns You when viewer owns course', () => {
    expect(formatInstructorName({ instructorId: 'u1' }, 'u1')).toBe('You')
  })
})
