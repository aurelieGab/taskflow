import { ProjectHeader } from '@/features/projects/components/ProjectHeader'
import { renderWithProviders } from '@/test/renderWithProviders'
import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { server } from '@/mocks/node'
import { http, HttpResponse } from 'msw'

describe('ProjectHeader', () => {
  it('affiche le titre du projet dans un h1', async () => {
    renderWithProviders(<ProjectHeader projectId="25" />)

    const h1 = await screen.findByRole('heading', { level: 1, name: 'TaskFlow 25' })
    expect(h1).toBeInTheDocument()
  })

  it("le lien Mes projets pointe vers '/projects'", async () => {
    renderWithProviders(<ProjectHeader projectId="25" />)
    const projectLink = await screen.findByRole('link', { name: 'Mes projets' })
    expect(projectLink).toHaveAttribute('href', '/projects')
  })

  it("affiche Ce projet n'existe pas si le projectId n'existe pas", async () => {
    renderWithProviders(<ProjectHeader projectId="inexistant" />)
    expect(await screen.findByText("Ce projet n'existe pas")).toBeInTheDocument()
  })

  it('affiche le pourcentage de tâches terminées', async () => {
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/14/tasks`, () =>
        HttpResponse.json([
          { id: '1', title: 'Tâche terminée', done: true, projectId: '14' },
          { id: '2', title: 'Tâche à faire', done: false, projectId: '14' },
        ]),
      ),
    )
    renderWithProviders(<ProjectHeader projectId="14" />)
    expect(await screen.findByText('50 %')).toBeInTheDocument()
  })
})
