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
