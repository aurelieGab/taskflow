import { GlobalProgressCard } from '@/features/projects/components/GlobalProgressCard'
import { makeProject } from '@/test/factories'
import { renderWithProviders } from '@/test/renderWithProviders'
import { screen } from '@testing-library/react'

import { describe, expect, it } from 'vitest'

describe('GlobalProgressCard', () => {
  it('affiche correctement le pourcentage global', () => {
    const projects = [
      makeProject({ taskCount: 1, doneTaskCount: 1 }),
      makeProject({ taskCount: 3, doneTaskCount: 0 }),
    ]
    renderWithProviders(<GlobalProgressCard projects={projects} />)

    expect(screen.getByText('25 %')).toBeInTheDocument()
  })

  it("n'affiche pas les projets sans tâche", () => {
    const projects = [
      makeProject({ name: 'Projet sans tâche', taskCount: 0, doneTaskCount: 0 }),
      makeProject({ name: 'Projet avec tâche', taskCount: 1, doneTaskCount: 0 }),
    ]
    renderWithProviders(<GlobalProgressCard projects={projects} />)

    expect(screen.getByText('Projet avec tâche')).toBeInTheDocument()
    expect(screen.queryByText('Projet sans tâche')).not.toBeInTheDocument()
  })

  it('affiche le nombre de tâches totales et le nombre de tâches terminées de chaque projet', () => {
    const projects = [
      makeProject({ name: 'Projet 1', taskCount: 5, doneTaskCount: 3 }),
      makeProject({ name: 'Projet 2', taskCount: 2, doneTaskCount: 1 }),
    ]
    renderWithProviders(<GlobalProgressCard projects={projects} />)

    const items = screen.getAllByRole('listitem')

    expect(items[0]).toHaveTextContent('Projet 1')
    expect(items[0]).toHaveTextContent('3 sur 5 tâches')
    expect(items[1]).toHaveTextContent('Projet 2')
    expect(items[1]).toHaveTextContent('1 sur 2 tâches')
  })
})
