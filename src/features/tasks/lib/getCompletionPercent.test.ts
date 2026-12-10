import { getCompletionPercent } from '@/features/tasks/lib/getCompletionPercent'
import { makeTask } from '@/test/factories'

import { describe, expect, it } from 'vitest'

describe('getCompletionPercent', () => {
  it('renvoie 0 si le tableau est vide', () => {
    expect(getCompletionPercent([])).toBe(0)
  })

  it('renvoie 25 si une tâche sur 4 est terminée', () => {
    expect(
      getCompletionPercent([makeTask({ done: true }), makeTask(), makeTask(), makeTask()]),
    ).toBe(25)
  })
})
