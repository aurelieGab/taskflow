import { useSearchParams } from 'react-router'
import { useProjects } from '@/features/projects/hooks/useProjects'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { ProjectCard } from '@/features/projects/components/ProjectCard'

const PAGE_SIZE = 6
const gridClassName = 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'

export function ProjectList() {
  const projects = useProjects()
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const sort = searchParams.get('sort') ?? 'recent'

  if (projects.isPending)
    return (
      <div role="status">
        <span className="sr-only">Chargement des projets</span>
        <ul className={gridClassName} aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              className="flex animate-pulse flex-col gap-4 rounded-3xl bg-lilac-100 p-5.5"
            >
              <div className="size-11 rounded-xl bg-subtle" />
              <div className="h-5 w-1/2 rounded bg-subtle" />
              <div className="h-4 w-3/4 rounded bg-subtle" />
            </li>
          ))}
        </ul>
      </div>
    )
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

  const filteredProjects = projects.data.filter((project) =>
    project.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  const sortedProjects = filteredProjects.toSorted((a, b) => {
    if (sort === 'name-asc') return a.name.localeCompare(b.name, undefined, { numeric: true })
    if (sort === 'name-desc') return b.name.localeCompare(a.name, undefined, { numeric: true })
    if (sort === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const updateSearchParams = (name: string, value: string, replace = false) => {
    setSearchParams(
      (prev) => {
        if (name !== 'page') prev.delete('page')
        if (value) prev.set(name, value)
        else prev.delete(name)
        return prev
      },
      { replace },
    )
  }

  const totalPages = Math.max(1, Math.ceil(sortedProjects.length / PAGE_SIZE))
  const rawPage = Number(searchParams.get('page') ?? 1)
  const validPage = Number.isInteger(rawPage) ? rawPage : 1
  const page = Math.min(Math.max(validPage, 1), totalPages)
  const pagedProjects = sortedProjects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-end gap-4">
        <Input
          label="Rechercher un projet"
          type="search"
          value={search}
          onChange={(e) => updateSearchParams('q', e.target.value, true)}
          hideLabel
          className="flex-1"
        />
        <div className="flex flex-col gap-1">
          <label htmlFor="sort" className="text-sm font-bold">
            Trier par
          </label>
          <select
            id="sort"
            onChange={(e) => updateSearchParams('sort', e.target.value)}
            value={sort}
            className="h-12 rounded-xl border border-line-strong bg-white px-4"
          >
            <option value="recent">Plus récents</option>
            <option value="oldest">Plus anciens</option>
            <option value="name-asc">Nom (A → Z)</option>
            <option value="name-desc">Nom (Z → A)</option>
          </select>
        </div>
      </div>
      <p role="status" className="sr-only">
        {filteredProjects.length}{' '}
        {filteredProjects.length > 1 ? 'projets trouvés' : 'projet trouvé'}
      </p>
      {filteredProjects.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line-strong p-20 text-center text-ink-soft">
          Aucun projet ne correspond à «&nbsp;{search}&nbsp;»
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          <ul className={gridClassName}>
            {pagedProjects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} headingLevel={2} />
              </li>
            ))}
          </ul>
          {totalPages > 1 && (
            <nav className="flex items-center justify-between" aria-label="Pagination des projets">
              <Button
                variant="secondary"
                onClick={() => updateSearchParams('page', page - 1 === 1 ? '' : String(page - 1))}
                disabled={page === 1}
              >
                Précédent
              </Button>
              <p>
                Page {page} sur {totalPages}
              </p>

              <Button
                variant="secondary"
                onClick={() => updateSearchParams('page', String(page + 1))}
                disabled={page === totalPages}
              >
                Suivant
              </Button>
            </nav>
          )}
        </div>
      )}
    </div>
  )
}
