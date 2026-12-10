import { getCompletionPercent } from '@/features/tasks/lib/getCompletionPercent'
import type { Task } from '@/features/tasks/types'
import { describe, expect, it } from 'vitest'

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: crypto.randomUUID(),
    title: 'Tâche',
    done: false,
    projectId: '14',
    createdAt: '2026-11-03T09:00:00.000Z',
    ...overrides,
  }
}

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
