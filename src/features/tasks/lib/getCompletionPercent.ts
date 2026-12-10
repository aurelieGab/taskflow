import type { Task } from '@/features/tasks/types'

export const getCompletionPercent = (tasks: Task[]) => {
  const doneTasksLength = tasks.filter((task) => task.done).length
  const tasksLength = tasks.length

  return tasksLength === 0 ? 0 : (doneTasksLength / tasksLength) * 100
}
