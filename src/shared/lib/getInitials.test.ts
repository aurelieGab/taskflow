import { getInitials } from '@/shared/lib/getInitials'
import { describe, expect, it } from 'vitest'

describe('getInitials', () => {
  it('renvoie MD pour Michel Dupont', () => {
    const initials = getInitials('Michel', 'Dupont')
    expect(initials).toBe('MD')
  })

  it('renvoie des majuscules avec des minuscules en entrée', () => {
    const initials = getInitials('michel', 'dupont')
    expect(initials).toBe('MD')
  })

  it("renvoie des majuscules avec accent lorsqu'on a des minuscules avec accent", () => {
    const initials = getInitials('élodie', 'éric')
    expect(initials).toBe('ÉÉ')
  })

  it('ne renvoie rien et ne casse rien lorsque les chaînes sont vides', () => {
    const initials = getInitials('', '')
    expect(initials).toBe('')
  })
})
