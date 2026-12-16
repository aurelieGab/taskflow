import { useProjects } from '@/features/projects/hooks/useProjects'
import { useTasks } from '@/features/tasks/hooks/useTasks'
import { getCompletionPercent } from '@/features/tasks/lib/getCompletionPercent'

import { ProgressRing } from '@/shared/ui/progressRing'
import { Link } from 'react-router'

type ProjectHeaderProps = {
  projectId: string
}

export function ProjectHeader({ projectId }: ProjectHeaderProps) {
  const projects = useProjects()
  const tasks = useTasks(projectId)

  if (projects.isPending) return <p>Chargement du projet…</p>

  const project = projects.data?.find((project) => project.id === projectId)

  if (!project || projects.isError) return <p>Ce projet n'existe pas</p>

  const taskList = tasks.data ?? []

  const doneTaskCount = taskList.filter((task) => task.done).length

  const percent = getCompletionPercent(doneTaskCount, taskList.length)

  return (
    <header className="flex flex-col gap-8">
      <Link
        to="/projects"
        className="flex min-h-8 items-center gap-2.5 self-start rounded-lg pr-2 pl-1 font-medium text-ink hover:text-ink-muted"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 10H4M9 5l-5 5 5 5" />
        </svg>
        Mes projets
      </Link>
      <div className="flex items-start gap-8">
        <span
          aria-hidden="true"
          className="flex size-18 items-center justify-center rounded-2xl bg-lilac-100 text-lilac-600"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 4c-7 0-11 4-11 10v2M16 4c0 7-4 11-10 11M5 15l5-5"></path>
          </svg>
        </span>
        <div className="flex flex-1 flex-col gap-2.5">
          <h1 className="text-display">{project.name}</h1>
          {project.description && <p className="text-lg text-ink-soft">{project.description}</p>}
        </div>
        <ProgressRing value={percent} label="des tâches terminées" />
      </div>
    </header>
  )
}
