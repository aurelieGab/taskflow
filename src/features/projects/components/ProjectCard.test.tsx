import { ProjectCard } from '@/features/projects/components/ProjectCard'
import { makeProject } from '@/test/factories'
import { renderWithProviders } from '@/test/renderWithProviders'
import { screen, within } from '@testing-library/react'

import { describe, expect, it } from 'vitest'

describe('ProjectCard', () => {
  it('affiche le titre dans un lien avec une url qui contient son id', () => {
    const project = makeProject()
    renderWithProviders(<ProjectCard project={project} />)

    const heading = screen.getByRole('heading', { level: 2 })

    expect(within(heading).getByRole('link', { name: project.name })).toHaveAttribute(
      'href',
      `/projects/${project.id}`,
    )
  })

  it("affiche la description lorsqu'elle est définie", () => {
    const project = makeProject()
    renderWithProviders(<ProjectCard project={project} />)

    expect(screen.getByRole('link', { name: project.name })).toHaveAccessibleDescription(
      project.description,
    )
  })

  it("n'affiche pas la description lorsqu'elle est vide", () => {
    const project = makeProject({ description: '' })
    renderWithProviders(<ProjectCard project={project} />)

    expect(screen.getByRole('link', { name: project.name })).not.toHaveAccessibleDescription()
  })
})
