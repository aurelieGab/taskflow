import { ProjectGrid } from '@/features/projects/components/ProjectGrid'

export function ProjectGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Chargement des projets</span>
      <ProjectGrid aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <li key={n} className="flex animate-pulse flex-col gap-4 rounded-3xl bg-lilac-100 p-5.5">
            <div className="size-11 rounded-xl bg-subtle" />
            <div className="h-5 w-1/2 rounded bg-subtle" />
            <div className="h-4 w-3/4 rounded bg-subtle" />
          </li>
        ))}
      </ProjectGrid>
    </div>
  )
}
