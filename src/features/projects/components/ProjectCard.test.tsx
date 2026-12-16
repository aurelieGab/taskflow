import { ProjectCard } from '@/features/projects/components/ProjectCard'
import { makeProject } from '@/test/factories'
import { renderWithProviders } from '@/test/renderWithProviders'
import { screen, within } from '@testing-library/react'

import { describe, expect, it } from 'vitest'

describe('ProjectCard', () => {
  it('affiche le titre dans un lien avec une url qui contient son id', () => {
    const project = makeProject()
    renderWithProviders(<ProjectCard project={project} headingLevel={2} />)

    const heading = screen.getByRole('heading', { level: 2 })

    expect(within(heading).getByRole('link', { name: project.name })).toHaveAttribute(
      'href',
      `/projects/${project.id}`,
    )
  })

  it('annonce la description puis la progression', () => {
    const project = makeProject()
    renderWithProviders(<ProjectCard project={project} headingLevel={2} />)

    expect(screen.getByRole('link', { name: project.name })).toHaveAccessibleDescription(
      'Description du project 3 sur 5 tâches',
    )
  })

  it("n'annonce que la progression quand la description est vide", () => {
    const project = makeProject({ description: '' })
    renderWithProviders(<ProjectCard project={project} headingLevel={2} />)

    expect(screen.getByRole('link', { name: project.name })).toHaveAccessibleDescription(
      '3 sur 5 tâches',
    )
  })

  it('accorde « tâche » au singulier', () => {
    const project = makeProject({ description: '', taskCount: 1, doneTaskCount: 0 })
    renderWithProviders(<ProjectCard project={project} headingLevel={2} />)

    expect(screen.getByRole('link', { name: project.name })).toHaveAccessibleDescription(
      '0 sur 1 tâche',
    )
  })

  it('affiche le titre au niveau demandé', () => {
    renderWithProviders(<ProjectCard project={makeProject()} headingLevel={3} />)
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })
})
