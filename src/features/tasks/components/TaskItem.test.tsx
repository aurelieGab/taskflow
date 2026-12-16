import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import userEvent from '@testing-library/user-event'
import { TaskItem } from '@/features/tasks/components/TaskItem'
import { makeTask } from '@/test/factories'

describe('TaskItem', () => {
  it('appelle onToggle quand on clique sur la case', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    renderWithProviders(
      <ul>
        <TaskItem
          task={makeTask({ title: 'Créer la maquette' })}
          onToggle={onToggle}
          projectId="25"
        />
      </ul>,
    )

    await user.click(screen.getByRole('checkbox', { name: 'Créer la maquette' }))

    expect(onToggle).toHaveBeenCalledOnce()
  })

  it('affiche la checkbox cochée si la tâche est done', () => {
    renderWithProviders(
      <ul>
        <TaskItem
          task={makeTask({ title: 'Créer la maquette', done: true })}
          onToggle={() => {}}
          projectId="25"
        />
      </ul>,
    )

    expect(screen.getByRole('checkbox', { name: 'Créer la maquette' })).toBeChecked()
  })
})
