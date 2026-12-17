import { getTaskTotals } from '@/features/projects/lib/getTaskTotals'
import type { Project } from '@/features/projects/types'

export function getRemainingTaskCount(projects: Project[]): number {
  const { taskCount, doneTaskCount } = getTaskTotals(projects)
  return taskCount - doneTaskCount
}
