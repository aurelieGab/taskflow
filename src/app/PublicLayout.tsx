import { Outlet } from 'react-router'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-wrap">
      <nav
        aria-label="Navigation principale"
        className="flex flex-[1_1_256px] flex-col gap-7 bg-ink px-4 py-7 text-paper"
      >
        {/* 1. Logo: Link to "/projects" */}

        {/* 2. Main links: NavLink with current-link: styles */}

        {/* 3. "Projets" list: map over projects.data, NavLink to each project */}

        {/* 4. User block at the bottom (mt-auto): initials, name, logout button */}
      </nav>

      <main id="content" className="___ min-w-0 flex-[999_1_560px]">
        <Outlet />
      </main>
    </div>
  )
}
