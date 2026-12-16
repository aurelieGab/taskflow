import { getCompletionPercent } from '@/features/tasks/lib/getCompletionPercent'

import { describe, expect, it } from 'vitest'

describe('getCompletionPercent', () => {
  it("renvoie 0 quand le projet n'a aucune tâche", () => {
    expect(getCompletionPercent(0, 0)).toBe(0)
  })

  it('renvoie 25 si 1 tâche sur 4 est terminée', () => {
    expect(getCompletionPercent(1, 4)).toBe(25)
  })

  it('arrondit le pourcentage (1 tâche sur 3 → 33)', () => {
    expect(getCompletionPercent(1, 3)).toBe(33)
  })
})
