import { describe, expect, it } from 'vitest'
import { joinDisplayName, resolveUserDisplayName } from '@/utils/userDisplay'

describe('joinDisplayName', () => {
  it('joins trimmed parts with a space', () => {
    expect(joinDisplayName(' Alex ', 'Instructor ')).toBe('Alex Instructor')
  })

  it('drops empty parts', () => {
    expect(joinDisplayName('', 'Solo')).toBe('Solo')
  })
})

describe('resolveUserDisplayName', () => {
  it('prefers displayName', () => {
    expect(
      resolveUserDisplayName({
        displayName: 'Alex Instructor',
        firstName: 'X',
        lastName: 'Y'
      })
    ).toBe('Alex Instructor')
  })

  it('joins first and last when displayName missing', () => {
    expect(resolveUserDisplayName({ firstName: 'A', lastName: 'B', email: 'a@b.com' })).toBe('A B')
  })
})
