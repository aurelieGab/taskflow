import type { Project } from '@/features/projects/types'
import type { Task } from '@/features/tasks/types'

export function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: crypto.randomUUID(),
    title: 'Tâche',
    done: false,
    projectId: '14',
    createdAt: '2026-11-03T09:00:00.000Z',
    ...overrides,
  }
}

export function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    id: crypto.randomUUID(),
    name: 'Project',
    description: 'Description du project',
    createdAt: '2026-11-03T09:00:00.000Z',
    taskCount: 5,
    doneTaskCount: 3,
    ...overrides,
  }
}
