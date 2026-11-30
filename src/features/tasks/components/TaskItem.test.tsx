import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { server } from '@/mocks/node'
import { http, HttpResponse } from 'msw/http'
import type { Task } from '@/features/tasks/types'
import { TaskList } from '@/features/tasks/components/TaskList'
import { renderWithProviders } from '@/test/renderWithProviders'
import userEvent from '@testing-library/user-event'

describe('TaskItem', () => {
  it('cliquer sur une case la côche', async () => {
    const user = userEvent.setup()
    const projectId = '25'
    const testTask: Task[] = [
      {
        id: '1',
        projectId,
        title: 'Créer la maquette',
        done: true,
        createdAt: '2026-11-03T09:00:00.000Z',
      },
      {
        id: '2',
        projectId,
        title: 'Écrire les tests',
        done: false,
        createdAt: '2026-11-06T09:00:00.000Z',
      },
    ]
    server.use(
      http.get(`${import.meta.env.VITE_API_URL}/projects/${projectId}/tasks`, () => {
        return HttpResponse.json(testTask)
      }),
    )

    renderWithProviders(<TaskList projectId={projectId} />)

    const checkbox = await screen.findByRole('checkbox', { name: 'Écrire les tests' })
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)

    waitFor(() => expect(checkbox).toBeChecked())
  })

  it("affiche un message d'erreur lors d'une erreur serveur", async () => {
    const user = userEvent.setup()
    server.use(
      http.patch(`${import.meta.env.VITE_API_URL}/projects/25/tasks/1`, () => {
        return new HttpResponse(null, { status: 500 })
      }),
    )

    renderWithProviders(<TaskList projectId="25" />)
    const checkbox = await screen.findByRole('checkbox', { name: 'Créer la maquette' })

    await user.click(checkbox)

    expect(await screen.findByRole('alert')).toHaveTextContent('Impossible de modifier la tâche')
  })
})
