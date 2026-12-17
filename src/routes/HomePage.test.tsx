import { beforeEach, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { saveSession } from '@/mocks/handlers'
import { HomePage } from '@/routes/HomePage'
import { makeProject } from '@/test/factories'
import type { Project } from '@/features/projects/types'
import { server } from '@/mocks/node'
import { http, HttpResponse } from 'msw'

describe('HomePage', () => {
  beforeEach(() =>
    saveSession({ id: '1', firstName: 'Aurélie', lastName: 'Gabai', email: 'aurelie@exemple.fr' }),
  )

  it("salue l'utilisatrice par son prénom", async () => {
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /^Bonjour Aurélie,/ }),
    ).toBeInTheDocument()
  })

  it('affiche correctement le nombre de tâches restantes au pluriel', async () => {
    const project = makeProject({ taskCount: 5, doneTaskCount: 0 })
    const projects: Project[] = [project]

    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects`, () => HttpResponse.json(projects)),
    )
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /5 tâches t'attendent\.$/ }),
    ).toBeInTheDocument()
  })

  it('affiche correctement la tâche restante au singulier', async () => {
    const project = makeProject({ taskCount: 1, doneTaskCount: 0 })
    const projects: Project[] = [project]

    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects`, () => HttpResponse.json(projects)),
    )
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /1 tâche t'attend\.$/ }),
    ).toBeInTheDocument()
  })

  it("affiche 'Aucune tâche pour le moment' si 0 tâche restante", async () => {
    const project = makeProject({ taskCount: 1, doneTaskCount: 1 })
    const projects: Project[] = [project]

    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects`, () => HttpResponse.json(projects)),
    )
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Aucune tâche pour le moment\.$/ }),
    ).toBeInTheDocument()
  })

  it("affiche les 3 premiers projets les plus récents dans l'ordre", async () => {
    const projects: Project[] = [
      makeProject({ createdAt: '2026-11-03T09:00:00.000Z', name: 'Project 4' }),
      makeProject({ createdAt: '2023-11-03T09:00:00.000Z', name: 'Project 1' }),
      makeProject({ createdAt: '2025-11-03T09:00:00.000Z', name: 'Project 3' }),
      makeProject({ createdAt: '2024-11-03T09:00:00.000Z', name: 'Project 2' }),
    ]

    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects`, () => HttpResponse.json(projects)),
    )
    renderWithProviders(<HomePage />)

    const headings = await screen.findAllByRole('heading', { level: 3 })

    const titles = headings.map((heading) => heading.textContent?.trim())

    expect(titles).toEqual(['Project 4', 'Project 3', 'Project 2'])
    expect(screen.queryByRole('heading', { level: 3, name: 'Project 1' })).not.toBeInTheDocument()
  })

  it('le lien Tout voir les projets redirige vers /projects', async () => {
    renderWithProviders(<HomePage />)

    expect(screen.getByRole('link', { name: 'Tout voir les projets' })).toHaveAttribute(
      'href',
      '/projects',
    )
  })

  it("affiche le texte Impossible de charger les projets et salue l'utilisatrice si erreur 500 sur /projects", async () => {
    server.use(
      http.get(
        `${import.meta.env.VITE_API_URL}/projects`,
        () => new HttpResponse(null, { status: 500 }),
      ),
    )
    renderWithProviders(<HomePage />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /^Bonjour Aurélie,/ }),
    ).toBeInTheDocument()

    expect(await screen.findByRole('alert')).toHaveTextContent('Impossible de charger les projets')
  })

  it('affiche la carte de progression globale une fois les projets chargés', async () => {
    renderWithProviders(<HomePage />)
    expect(await screen.findByRole('region', { name: 'Progression globale' })).toBeInTheDocument()
  })
})
