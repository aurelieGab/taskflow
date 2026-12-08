import { useToggleTask } from '@/features/tasks/hooks/useToggleTask'
import type { Task } from '@/features/tasks/types'
import { cn } from '@/shared/lib/cn'
import { Checkbox } from '@/shared/ui/checkbox'

interface TaskItemProps {
  projectId: string
  task: Task
}
export function TaskItem({ projectId, task }: TaskItemProps) {
  const toggleTask = useToggleTask(projectId, task.id)

  return (
    <li className="flex flex-col gap-2">
      <Checkbox
        label={<span className={cn(task.done && 'text-slate-500 line-through')}>{task.title}</span>}
        checked={task.done}
        onChange={() => toggleTask.mutate({ done: !task.done })}
        disabled={toggleTask.isPending}
      />
      {toggleTask.isError && (
        <p role="alert" className="text-sm text-red-600">
          Impossible de modifier la tâche
        </p>
      )}
    </li>
  )
}
