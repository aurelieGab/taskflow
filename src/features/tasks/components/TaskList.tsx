import { AddTaskForm } from '@/features/tasks/components/AddTaskForm'
import { TaskGroup } from '@/features/tasks/components/TaskGroup'
import { useTasks } from '@/features/tasks/hooks/useTasks'
import { cn } from '@/shared/lib/cn'
import { ApiError } from '@/shared/lib/httpClient'
import { Button } from '@/shared/ui/button'
import { useMutationState } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

type TaskListProps = {
  projectId: string
}

type TaskFilter = 'all' | 'todo' | 'done'

const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'done', label: 'Terminées' },
]

export function TaskList({ projectId }: TaskListProps) {
  const tasks = useTasks(projectId)
  const [isAdding, setIsAdding] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const toggleStatuses = useMutationState({
    filters: { mutationKey: ['toggleTask', projectId] },
    select: (mutation) => mutation.state.status,
  })

  const lastToggleFailed = toggleStatuses.at(-1) === 'error'

  const [searchParams, setSearchParams] = useSearchParams()

  const todoTasks = tasks.data?.filter((task) => !task.done) ?? []
  const doneTasks = tasks.data?.filter((task) => task.done) ?? []
  const doneCount = doneTasks.length
  const totalCount = tasks.data?.length

  const filterParam = searchParams.get('filter')
  const activeFilter: TaskFilter =
    filterParam === 'todo' || filterParam === 'done' ? filterParam : 'all'

  const handleFilter = (value: TaskFilter) => {
    setSearchParams((prev) => {
      if (value === 'all') prev.delete('filter')
      else prev.set('filter', value)
      return prev
    })
  }

  const handleStartAdding = () => {
    if (activeFilter === 'done') handleFilter('todo')
    setIsAdding(true)
  }

  const handleCancelAdding = () => {
    setIsAdding(false)
    buttonRef.current?.focus()
  }

  const renderAddTaskForm = (className?: string) => (
    <AddTaskForm projectId={projectId} onCancel={handleCancelAdding} className={className} />
  )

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
        <div className="rounded-lg bg-white p-6 shadow-card">
          {isAdding ? (
            renderAddTaskForm('border-0')
          ) : (
            <p className="text-center text-ink-soft">Aucune tâche pour ce projet</p>
          )}
        </div>
      )
    }

    return (
      <>
        {activeFilter !== 'done' && (
          <TaskGroup
            key={`todo-${activeFilter}-${isAdding}`}
            tasks={todoTasks}
            title="À faire"
            projectId={projectId}
            defaultOpen
            emptyMessage="Tout est fait 🎉"
          >
            {isAdding && renderAddTaskForm()}
          </TaskGroup>
        )}
        {activeFilter !== 'todo' && (
          <TaskGroup
            key={`done-${activeFilter}`}
            tasks={doneTasks}
            title="Terminées"
            projectId={projectId}
            defaultOpen={activeFilter === 'done'}
            emptyMessage="Aucune tâche terminée pour l'instant"
          />
        )}
      </>
    )
  }

  return (
    <section aria-labelledby="tasks-title" className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-4.5">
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
        <div className="flex gap-3">
          <div
            role="group"
            aria-label="Filtrer les tâches"
            className="flex gap-1 rounded-2xl bg-subtle p-1.5"
          >
            {FILTERS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={activeFilter === option.value}
                onClick={() => handleFilter(option.value)}
                className="h-11 rounded-xl px-5.5 font-medium aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:shadow-sm"
              >
                {option.label}
              </button>
            ))}
          </div>
          <Button onClick={handleStartAdding} ref={buttonRef} className="h-14.5">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M10 3v14M3 10h14" />
            </svg>
            Ajouter une tâche
          </Button>
        </div>
      </div>
      {renderContent()}
      <p
        role="status"
        className={cn(
          'rounded-lg border border-dashed border-slate-200 p-20 text-center text-slate-700',
          !tasks.isPending && 'sr-only',
        )}
      >
        {tasks.isPending ? 'Chargement des tâches…' : ''}
      </p>
      {lastToggleFailed && (
        <p role="alert" className="rounded-2xl bg-danger-100 p-4 text-danger-700">
          Impossible de modifier la tâche
        </p>
      )}
    </section>
  )
}
