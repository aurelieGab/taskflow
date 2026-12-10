import { TaskGroup } from '@/features/tasks/components/TaskGroup'
import { useTasks } from '@/features/tasks/hooks/useTasks'
import { cn } from '@/shared/lib/cn'
import { ApiError } from '@/shared/lib/httpClient'
import { useMutationState } from '@tanstack/react-query'

type TaskListProps = {
  projectId: string
}

export function TaskList({ projectId }: TaskListProps) {
  const tasks = useTasks(projectId)

  const toggleStatuses = useMutationState({
    filters: { mutationKey: ['toggleTask', projectId] },
    select: (mutation) => mutation.state.status,
  })

  const lastToggleFailed = toggleStatuses.at(-1) === 'error'

  const todoTasks = tasks.data?.filter((task) => !task.done) ?? []
  const doneTasks = tasks.data?.filter((task) => task.done) ?? []
  const doneCount = doneTasks.length
  const totalCount = tasks.data?.length

  function renderContent() {
    if (tasks.isPending) return null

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

    if (totalCount === 0) {
      return (
        <p className="rounded-lg border border-dashed border-slate-200 p-20 text-center text-slate-700">
          Aucune tâche pour ce projet
        </p>
      )
    }

    return (
      <>
        <TaskGroup
          tasks={todoTasks}
          title="À faire"
          projectId={projectId}
          defaultOpen
          emptyMessage="Tout est fait 🎉"
        />
        <TaskGroup
          tasks={doneTasks}
          title="Terminées"
          projectId={projectId}
          emptyMessage="Aucune tâche terminée pour l'instant"
        />
      </>
    )
  }

  return (
    <section aria-labelledby="tasks-title" className="flex flex-col gap-3.5">
      <div className="flex items-center gap-4.5">
        <h2 id="tasks-title" className="text-title">
          Tâches
        </h2>
        {tasks.data && (
          <p className="rounded-full bg-lilac-100 px-4 py-1.5 font-bold text-lilac-800">
            {doneCount} {doneCount > 1 ? 'terminées' : 'terminée'} sur {totalCount}
          </p>
        )}
      </div>
      {renderContent()}
      <p
        role="status"
        className={cn(
          'rounded-lg border border-dashed border-slate-200 p-20 text-center text-slate-700',
          !tasks.isPending && 'sr-only',
        )}
      >
        {tasks.isPending ? 'Chargement des tâches...' : ''}
      </p>
      {lastToggleFailed && (
        <p role="alert" className="…">
          Impossible de modifier la tâche
        </p>
      )}
    </section>
  )
}
