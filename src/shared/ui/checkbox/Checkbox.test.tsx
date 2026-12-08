import { describe, it, expect, vi } from 'vitest'
import { screen, render } from '@testing-library/react'
import { Checkbox } from '@/shared/ui/checkbox'
import userEvent from '@testing-library/user-event'

describe('Checkbox', () => {
  it('le composant a un label accessible', async () => {
    render(<Checkbox label="Mon label accessible" />)

    expect(
      await screen.findByRole('checkbox', { name: 'Mon label accessible' }),
    ).toBeInTheDocument()
  })

  it('appelle onChange au clic', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Checkbox label="Mon label accessible" onChange={handleChange} />)

    await user.click(screen.getByRole('checkbox', { name: 'Mon label accessible' }))
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('ne réagit pas au clic quand elle est désactivée', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Mon label accessible" disabled onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Mon label accessible' })

    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
    expect(handleChange).not.toHaveBeenCalled()
  })
})
