import type { Project } from '@/features/projects/types'
import { useId } from 'react'
import { Link } from 'react-router'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const descriptionId = useId()

  return (
    <div className="relative flex h-full flex-col gap-3.5 rounded-3xl bg-lilac-100 p-5.5 hover:shadow-card-hover has-[.card-trigger:focus-visible]:outline-3 has-[.card-trigger:focus-visible]:outline-offset-3 has-[.card-trigger:focus-visible]:outline-lilac-500 motion-safe:transition motion-safe:hover:-translate-y-0.75">
      <span className="flex size-11 items-center justify-center rounded-xl bg-lilac-500 text-white">
        <svg
          width="22"
          height="22"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 4c-7 0-11 4-11 10v2M16 4c0 7-4 11-10 11M5 15l5-5" />
        </svg>
      </span>
      <h2 className="text-xl font-extrabold tracking-tight">
        <Link
          to={`/projects/${project.id}`}
          className="card-trigger after:absolute after:inset-0 focus-visible:outline-none"
          aria-describedby={project.description && descriptionId}
        >
          {project.name}
        </Link>
      </h2>

      {project.description && (
        <p id={descriptionId} className="text-sm text-ink-soft">
          {project.description}
        </p>
      )}
    </div>
  )
}
