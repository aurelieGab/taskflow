import type { Project } from '@/features/projects/types'

export function getRemainingTaskCount(projects: Project[]): number {
  return projects.reduce((total, project) => total + project.taskCount - project.doneTaskCount, 0)
}
