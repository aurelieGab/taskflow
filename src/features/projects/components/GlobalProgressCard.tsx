import { getTaskTotals } from '@/features/projects/lib/getTaskTotals'
import type { Project } from '@/features/projects/types'
import { getCompletionPercent } from '@/features/tasks/lib/getCompletionPercent'
import { useId } from 'react'

type GlobalProgressCardProps = {
  projects: Project[]
}

export function GlobalProgressCard({ projects }: GlobalProgressCardProps) {
  const { taskCount, doneTaskCount } = getTaskTotals(projects)
  const percent = getCompletionPercent(doneTaskCount, taskCount)
  const progressTitleId = useId()

  return (
    <section
      aria-labelledby={progressTitleId}
      className="flex flex-col gap-4.5 rounded-3xl bg-ink p-6"
    >
      <h2 id={progressTitleId} className="text-subtitle text-white">
        Progression globale
      </h2>
      <div className="flex flex-col gap-2.5">
        <p className="font-display text-display text-white">{percent}&nbsp;%</p>
        <div className="mt-auto flex flex-col gap-2">
          <div className="h-2 w-full rounded-full bg-white/16" aria-hidden="true">
            <div className="h-full rounded-full bg-lemon" style={{ width: `${percent}%` }}></div>
          </div>
          <p className="text-sm text-white">
            {doneTaskCount} sur {taskCount} {taskCount > 1 ? 'tâches' : 'tâche'}
          </p>
        </div>
      </div>
      <ul className="mt-auto flex flex-col gap-3 border-t border-white/12 py-4">
        {projects
          .filter((project) => project.taskCount > 0)
          .map((project) => (
            <li key={project.id} className="flex items-center gap-3 text-sm font-medium text-white">
              <span aria-hidden="true" className="size-2.5 rounded-sm bg-lilac-500"></span>
              <span className="flex-1">{project.name}</span>
              <span aria-hidden="true">
                {project.doneTaskCount}/{project.taskCount}
              </span>
              <span className="sr-only">
                {project.doneTaskCount} sur {project.taskCount}{' '}
                {project.taskCount > 1 ? 'tâches' : 'tâche'}
              </span>
            </li>
          ))}
      </ul>
    </section>
  )
}
