import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Input } from '@/shared/ui/input'
import userEvent from '@testing-library/user-event'

describe('Input', () => {
  it('mon input a un label accessible', async () => {
    render(<Input label="Mon label accessible" />)

    expect(await screen.findByRole('textbox', { name: 'Mon label accessible' })).toBeInTheDocument()
  })

  it('affiche la bonne description lorsque je renseigne la prop helpText', async () => {
    render(<Input label="Mon label accessible" helpText="Ma description" />)

    expect(
      await screen.findByRole('textbox', { name: 'Mon label accessible' }),
    ).toHaveAccessibleDescription('Ma description')
  })

  it("affiche le message d'erreur et rend l'input invalide si la prop errorText est renseignée", async () => {
    render(<Input label="Mon label accessible" errorText="Mon erreur" />)

    const input = await screen.findByRole('textbox', { name: 'Mon label accessible' })

    expect(input).toHaveAccessibleDescription('Mon erreur')

    expect(input).toBeInvalid()
  })

  it("appelle onChange lorque l'utilisateur tape dans l'input", async () => {
    const fakeOnChange = vi.fn()
    const user = userEvent.setup()

    render(<Input label="Mon label accessible" onChange={fakeOnChange} />)
    const input = await screen.findByRole('textbox', { name: 'Mon label accessible' })

    await user.type(input, 'Test')

    expect(fakeOnChange).toHaveBeenCalledTimes(4)
    expect(input).toHaveValue('Test')
  })

  it("combine la description du parent, le texte d'aide et l'erreur", () => {
    render(
      <>
        <p id="extra">Description du parent</p>
        <Input
          label="Mon label accessible"
          helpText="Ma description"
          errorText="Mon erreur"
          aria-describedby="extra"
        />
      </>,
    )

    expect(
      screen.getByRole('textbox', { name: 'Mon label accessible' }),
    ).toHaveAccessibleDescription('Description du parent Ma description Mon erreur')
  })
})
