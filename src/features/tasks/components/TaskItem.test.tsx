import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { server } from '@/mocks/node'
import { http, HttpResponse } from 'msw'
import { TaskList } from '@/features/tasks/components/TaskList'
import { renderWithProviders } from '@/test/renderWithProviders'
import userEvent from '@testing-library/user-event'

describe('TaskItem', () => {
  it('cliquer sur une case la côche', async () => {
    const user = userEvent.setup()
    const projectId = '25'

    renderWithProviders(<TaskList projectId={projectId} />)

    const checkbox = await screen.findByRole('checkbox', { name: 'Écrire les tests' })
    await user.click(checkbox)

    await user.click(await screen.findByRole('button', { name: /^Terminées\s*\d+$/ }))
    expect(await screen.findByRole('checkbox', { name: 'Écrire les tests' })).toBeChecked()
  })

  it("affiche un message d'erreur lors d'une erreur serveur", async () => {
    const user = userEvent.setup()
    server.use(
      http.patch(`${import.meta.env.VITE_API_URL}/projects/25/tasks/1`, () => {
        return new HttpResponse(null, { status: 500 })
      }),
    )

    renderWithProviders(<TaskList projectId="25" />)

    await user.click(await screen.findByRole('button', { name: /Terminées/ }))
    const checkbox = await screen.findByRole('checkbox', { name: 'Créer la maquette' })

    await user.click(checkbox)

    expect(await screen.findByRole('alert')).toHaveTextContent('Impossible de modifier la tâche')
  })
})
