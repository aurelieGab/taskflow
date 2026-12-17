import { useMe } from '@/features/auth/hooks/useMe'
import { GlobalProgressCard } from '@/features/projects/components/GlobalProgressCard'
import { ProjectCard } from '@/features/projects/components/ProjectCard'
import { ProjectGrid } from '@/features/projects/components/ProjectGrid'
import { ProjectGridSkeleton } from '@/features/projects/components/ProjectGridSkeleton'
import { useProjects } from '@/features/projects/hooks/useProjects'
import { getRemainingTaskCount } from '@/features/projects/lib/getRemainingTaskCount'
import { Link } from 'react-router'

export function HomePage() {
  const me = useMe()
  const projects = useProjects()

  const now = new Date()
  const isoDate = now.toLocaleDateString('en-CA')
  const dateLabel = now.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const renderProjects = () => {
    if (projects.isPending) return <ProjectGridSkeleton />
    if (projects.isError)
      return (
        <p
          role="alert"
          className="rounded-3xl border border-danger-700 bg-danger-100 p-6 text-danger-700"
        >
          Impossible de charger les projets
        </p>
      )
    if (projects.data.length === 0)
      return (
        <p className="rounded-3xl border border-dashed border-line-strong p-20 text-center text-ink-soft">
          Aucun projet pour l’instant
        </p>
      )

    const sortedProjects = projects.data.toSorted((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return (
      <ProjectGrid>
        {sortedProjects.slice(0, 3).map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} headingLevel={3} />
          </li>
        ))}
      </ProjectGrid>
    )
  }

  const renderTaskSummary = () => {
    if (!projects.data) return null
    const count = getRemainingTaskCount(projects.data)
    if (count === 0) return 'Aucune tâche pour le moment.'
    return (
      <>
        <span className="rounded-xl bg-lemon px-2.5">
          {count}
          {count > 1 ? ' tâches' : ' tâche'}
        </span>
        {count > 1 ? " t'attendent." : " t'attend."}
      </>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2.5">
        <time className="block first-letter:uppercase" dateTime={isoDate}>
          {dateLabel}
        </time>
        <h1 className="text-display">
          Bonjour {me.data?.firstName}, <br />
          {renderTaskSummary()}
        </h1>
      </div>
      <section aria-labelledby="projects-title" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="projects-title" className="text-subtitle">
            Mes projets
          </h2>
          <Link
            to="/projects"
            className="flex min-h-8 items-center gap-1.5 text-sm font-semibold text-ink underline hover:text-ink-muted"
          >
            Tout voir <span className="sr-only"> les projets</span>
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 10h12M11 5l5 5-5 5"></path>
            </svg>
          </Link>
        </div>
        {renderProjects()}
      </section>
      <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
        {projects.data && <GlobalProgressCard projects={projects.data} />}
      </div>
    </div>
  )
}
