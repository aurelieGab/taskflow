import { useToggleTask } from '@/features/tasks/hooks/useToggleTask'
import type { Task } from '@/features/tasks/types'
import { cn } from '@/shared/lib/cn'

interface TaskItemProps {
  projectId: string
  task: Task
}
export function TaskItem({ projectId, task }: TaskItemProps) {
  const toggleTask = useToggleTask(projectId, task.id)

  return (
    <li className="flex gap-2">
      <input
        type="checkbox"
        id={`task-${task.id}`}
        name="taskDone"
        checked={task.done}
        onChange={() => toggleTask.mutate({ done: !task.done })}
        disabled={toggleTask.isPending}
      />
      <label
        htmlFor={`task-${task.id}`}
        className={cn('text-gray-800', task.done && 'line-through')}
      >
        {task.title}
      </label>
      {toggleTask.isError && (
        <p role="alert" className="text-sm text-red-600">
          Impossible de modifier la tâche
        </p>
      )}
    </li>
  )
}
