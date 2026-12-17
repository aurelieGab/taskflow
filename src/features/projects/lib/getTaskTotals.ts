import type { Project } from '@/features/projects/types'

export function getTaskTotals(projects: Project[]) {
  return {
    taskCount: projects.reduce((total, project) => total + project.taskCount, 0),
    doneTaskCount: projects.reduce((total, project) => total + project.doneTaskCount, 0),
  }
}
