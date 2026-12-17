import { Link, NavLink, Outlet } from 'react-router'
import { useMe } from '@/features/auth/hooks/useMe'
import { useLogout } from '@/features/auth/hooks/useLogout'
import { useProjects } from '@/features/projects/hooks/useProjects'
import { getInitials } from '@/shared/lib/getInitials'

const MAX_SIDEBAR_PROJECTS = 5

export function AppLayout() {
  const me = useMe()
  const logout = useLogout()
  const projects = useProjects()
  const visibleProjects = projects.data?.slice(0, MAX_SIDEBAR_PROJECTS) ?? []
  const hasMore = (projects.data?.length ?? 0) > MAX_SIDEBAR_PROJECTS

  return (
    <div className="flex min-h-screen flex-wrap">
      <a
        href="#content"
        className="sr-only rounded-xl bg-lemon font-semibold text-ink shadow-lg focus:not-sr-only focus:fixed focus:top-4 focus:right-8 focus:z-50 focus:px-5 focus:py-3"
      >
        Aller au contenu
      </a>
      <nav
        aria-label="Navigation principale"
        className="flex flex-[1_1_256px] flex-col gap-7 bg-ink px-4 py-7 text-paper"
      >
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg font-display text-2xl font-extrabold tracking-tight"
        >
          <span className="flex size-10 items-center justify-center rounded-lg bg-lemon text-ink">
            <svg
              width="22"
              height="22"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 10.5l3.2 3.2L15 7"></path>
            </svg>
          </span>
          TaskFlow
        </Link>
        <div className="flex flex-col gap-1">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-lg px-3.5 py-3 font-medium hover:bg-ink-soft current-link:bg-lemon current-link:text-ink"
            end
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
              <path d="M3 9l7-6 7 6v8a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z"></path>
            </svg>
            Accueil
          </NavLink>
          <NavLink
            to="/projects"
            className="flex items-center gap-3 rounded-lg px-3.5 py-3 font-medium hover:bg-ink-soft current-link:bg-lemon current-link:text-ink"
            end
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M2.5 5.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h6a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5z"></path>
            </svg>
            Mes projets
          </NavLink>
        </div>
        <div className="flex flex-col gap-1 border-t border-white/12 pt-5">
          <p id="projects-nav" className="px-3.5 py-2 text-sm font-semibold text-subtle">
            Projets
          </p>
          {visibleProjects.length > 0 && (
            <ul aria-labelledby="projects-nav">
              {visibleProjects.map((project) => (
                <li key={project.id}>
                  <NavLink
                    to={`/projects/${project.id}`}
                    className="flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium hover:bg-ink-soft current-link:bg-ink-soft"
                  >
                    <span aria-hidden="true" className="size-2.5 rounded-sm bg-lilac-500"></span>
                    {project.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
          {hasMore && (
            <Link
              to="/projects"
              className="flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium hover:bg-ink-soft"
            >
              Voir tous les projets
            </Link>
          )}
        </div>

        {me.data && (
          <div className="mt-auto flex items-center gap-3 rounded-2xl bg-white/6 p-3">
            <p
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-full bg-[#ff9b7a] text-sm font-extrabold text-ink"
            >
              {getInitials(me.data.firstName, me.data.lastName)}
            </p>
            <div>
              <p className="text-sm font-semibold">
                {me.data.firstName}&nbsp;{me.data.lastName}
              </p>
              <p className="text-xs text-subtle/80">{me.data.email}</p>
            </div>
            <button
              onClick={() => logout.mutate()}
              className="flex size-11 items-center justify-center rounded-xl text-subtle/80 hover:bg-white/10 hover:text-white"
              aria-label="Se déconnecter"
              type="button"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M13 14l4-4-4-4M17 10H8"></path>
              </svg>
            </button>
          </div>
        )}
      </nav>

      <main
        id="content"
        tabIndex={-1}
        className="min-w-0 flex-[999_1_560px] px-6 py-10 focus:outline-none lg:px-14"
      >
        <Outlet />
      </main>
    </div>
  )
}
