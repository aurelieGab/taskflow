import { getTaskTotals } from '@/features/projects/lib/getTaskTotals'
import { makeProject } from '@/test/factories'
import { describe, expect, it } from 'vitest'

describe('getTaskTotals', () => {
  it('aucun projet renvoie 0', () => {
    const { taskCount, doneTaskCount } = getTaskTotals([])
    expect(taskCount).toBe(0)
    expect(doneTaskCount).toBe(0)
  })

  it('additionne les tâches totales et terminées de chaque projet', () => {
    expect(
      getTaskTotals([
        makeProject({ taskCount: 5, doneTaskCount: 2 }),
        makeProject({ taskCount: 5, doneTaskCount: 3 }),
        makeProject({ taskCount: 5, doneTaskCount: 1 }),
      ]),
    ).toEqual({ taskCount: 15, doneTaskCount: 6 })
  })
})
