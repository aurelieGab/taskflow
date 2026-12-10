import { useToggleTask } from '@/features/tasks/hooks/useToggleTask'
import type { Task } from '@/features/tasks/types'
import { cn } from '@/shared/lib/cn'
import { Checkbox } from '@/shared/ui/checkbox'

interface TaskItemProps {
  projectId: string
  task: Task
  onToggle: () => void
}
export function TaskItem({ projectId, task, onToggle }: TaskItemProps) {
  const toggleTask = useToggleTask(projectId, task.id)

  return (
    <li className="flex items-center gap-5.5 px-5 py-3 not-last:border-b not-last:border-line hover:bg-paper">
      <Checkbox
        label={
          <span className={cn('text-lg font-medium', task.done && 'text-ink-muted line-through')}>
            {task.title}
          </span>
        }
        checked={task.done}
        onChange={() => {
          onToggle()
          toggleTask.mutate({ done: !task.done })
        }}
        className="gap-5.5"
      />
    </li>
  )
}
