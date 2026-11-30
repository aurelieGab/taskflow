import { TaskItem } from '@/features/tasks/components/TaskItem'
import { useTasks } from '@/features/tasks/hooks/useTasks'

import { ApiError } from '@/shared/lib/httpClient'

type TaskListProps = {
  projectId: string
}

export function TaskList({ projectId }: TaskListProps) {
  const tasks = useTasks(projectId)

  if (tasks.isPending) {
    return (
      <p className="rounded-lg border border-dashed border-slate-200 p-20 text-center text-slate-700">
        Chargement...
      </p>
    )
  }

  if (tasks.isError) {
    const message =
      tasks.error instanceof ApiError && tasks.error.status === 404
        ? "Ce projet n'existe pas"
        : 'Impossible de charger les tâches'

    return (
      <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700">
        {message}
      </p>
    )
  }

  if (tasks.data.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-200 p-20 text-center text-slate-700">
        Aucune tâche pour ce projet
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.data.map((task) => {
        return <TaskItem key={task.id} projectId={projectId} task={task} />
      })}
    </ul>
  )
}
