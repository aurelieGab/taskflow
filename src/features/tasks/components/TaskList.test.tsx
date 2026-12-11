import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { server } from '@/mocks/node'
import { delay, http, HttpResponse } from 'msw'
import type { Task } from '@/features/tasks/types'
import { TaskList } from '@/features/tasks/components/TaskList'
import { renderWithProviders } from '@/test/renderWithProviders'
import userEvent from '@testing-library/user-event'
import { makeTask } from '@/test/factories'

describe('TaskList', () => {
  it("affiche les tâches de l'id demandé", async () => {
    const user = userEvent.setup()
    const projectId = '25'
    const testTasks: Task[] = [
      makeTask({ title: 'Créer la maquette', done: true, projectId }),
      makeTask({ title: 'Écrire les tests', projectId }),
    ]
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return HttpResponse.json(testTasks)
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    await user.click(await screen.findByRole('button', { name: /^Terminées\s*\d+$/ }))

    expect(await screen.findByRole('checkbox', { name: 'Créer la maquette' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Écrire les tests' })).not.toBeChecked()
    expect(await screen.findByText('1 terminée sur 2')).toBeInTheDocument()
  })

  it("affiche le message 'Impossible de charger les tâches' si l'API rencontre une erreur", async () => {
    const projectId = '14'
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return new HttpResponse(null, { status: 500 })
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    expect(await screen.findByText('Impossible de charger les tâches')).toBeInTheDocument()
  })

  it("affiche le message 'Ce projet n'existe pas' si 404", async () => {
    const projectId = '202'
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return new HttpResponse(null, { status: 404 })
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    expect(await screen.findByText("Ce projet n'existe pas")).toBeInTheDocument()
  })

  it("affiche le message 'Aucune tâche pour ce projet' si le projet n'a aucune tâche", async () => {
    const projectId = '14'
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return HttpResponse.json([])
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    expect(await screen.findByText('Aucune tâche pour ce projet')).toBeInTheDocument()
  })

  it("replie un groupe lorsque l'on clique dessus", async () => {
    const user = userEvent.setup()
    const projectId = '25'
    const testTasks: Task[] = [makeTask({ title: 'Créer la maquette', projectId })]
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return HttpResponse.json(testTasks)
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    const button = await screen.findByRole('button', { name: /^À faire\s*\d+$/ })

    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('checkbox', { name: 'Créer la maquette' })).toBeInTheDocument()

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('checkbox', { name: 'Créer la maquette' })).not.toBeInTheDocument()
  })

  it('lorsque je coche une checkbox le focus se met sur la suivante', async () => {
    const user = userEvent.setup()
    const projectId = '25'
    const testTasks: Task[] = [
      makeTask({ title: 'Créer la maquette', projectId }),
      makeTask({ title: 'Écrire les tests', projectId }),
    ]

    // Keep the PATCH pending so the task stays in its optimistic position
    // (moved to the other group) while we check where the focus went.
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () =>
        HttpResponse.json(testTasks),
      ),
      http.patch(
        `${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks/:taskId`,
        async () => {
          await delay('infinite')
          return HttpResponse.json({})
        },
      ),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    const checkbox = await screen.findByRole('checkbox', { name: 'Créer la maquette' })

    await user.click(checkbox)

    await waitFor(() =>
      expect(screen.getByRole('checkbox', { name: 'Écrire les tests' })).toHaveFocus(),
    )
  })

  it("lorsqu'il y a une seule checkbox et que je la coche le focus se met sur le bouton du groupe", async () => {
    const user = userEvent.setup()
    const projectId = '25'
    const testTasks: Task[] = [
      makeTask({ title: 'Créer la maquette', done: true, projectId }),
      makeTask({ title: 'Écrire les tests', projectId }),
    ]

    // Keep the PATCH pending so the task stays in its optimistic position
    // (moved to the other group) while we check where the focus went.
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () =>
        HttpResponse.json(testTasks),
      ),
      http.patch(
        `${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks/:taskId`,
        async () => {
          await delay('infinite')
          return HttpResponse.json({})
        },
      ),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    const checkbox = await screen.findByRole('checkbox', { name: 'Écrire les tests' })

    await user.click(checkbox)

    await waitFor(() =>
      expect(screen.getByRole('button', { name: /^À faire\s*\d+$/ })).toHaveFocus(),
    )
  })

  it("fait disparaître l'autre groupe et met aria-pressed à true lorsque je clique sur un bouton filtre", async () => {
    const user = userEvent.setup()

    renderWithProviders(<TaskList projectId="25" />)

    const button = await screen.findByRole('button', { name: 'Terminées' })

    expect(button).toHaveAttribute('aria-pressed', 'false')

    const buttonGroup = await screen.findByRole('button', { name: /^À faire\s*\d+$/ })
    expect(buttonGroup).toBeInTheDocument()

    await user.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /^Terminées\s*\d+$/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(buttonGroup).not.toBeInTheDocument()
  })

  it("affiche le groupe dont le nom du filtre est dans l'url", async () => {
    renderWithProviders(<TaskList projectId="25" />, ['/?filter=done'])

    const button = await screen.findByRole('button', { name: /^Terminées\s*\d+$/ })

    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^À faire\s*\d+$/ })).not.toBeInTheDocument()
  })

  it("affiche tous les groupes si pas de filtre dans l'url", async () => {
    renderWithProviders(<TaskList projectId="25" />)

    const buttonDone = await screen.findByRole('button', { name: /^Terminées\s*\d+$/ })
    const buttonTodo = screen.getByRole('button', { name: /^À faire\s*\d+$/ })

    expect(buttonTodo).toHaveAttribute('aria-expanded', 'true')
    expect(buttonDone).toHaveAttribute('aria-expanded', 'false')
  })

  it("affiche tous les groupes si le filtre de l'url est inconnu", async () => {
    renderWithProviders(<TaskList projectId="25" />, ['/?filter=filtreinconnu'])

    const buttonDone = await screen.findByRole('button', { name: /^Terminées\s*\d+$/ })
    const buttonTodo = screen.getByRole('button', { name: /^À faire\s*\d+$/ })

    expect(buttonTodo).toHaveAttribute('aria-expanded', 'true')
    expect(buttonDone).toHaveAttribute('aria-expanded', 'false')
  })
})
