import { getRemainingTaskCount } from '@/features/projects/lib/getRemainingTaskCount'
import { makeProject } from '@/test/factories'
import { describe, expect, it } from 'vitest'

describe('getRemainingTaskCount', () => {
  it('aucun projet renvoie 0', () => {
    const remainingTaskCount = getRemainingTaskCount([])
    expect(remainingTaskCount).toBe(0)
  })

  it('additionne les tâches restantes de chaque projet (3 + 2 + 4 → 9)', () => {
    const remainingTaskCount = getRemainingTaskCount([
      makeProject({ taskCount: 5, doneTaskCount: 2 }),
      makeProject({ taskCount: 5, doneTaskCount: 3 }),
      makeProject({ taskCount: 5, doneTaskCount: 1 }),
    ])
    expect(remainingTaskCount).toBe(9)
  })

  it('1 projet qui a toutes ses tâches terminées renvoie 0', () => {
    const remainingTaskCount = getRemainingTaskCount([
      makeProject({ taskCount: 5, doneTaskCount: 5 }),
    ])
    expect(remainingTaskCount).toBe(0)
  })
})
