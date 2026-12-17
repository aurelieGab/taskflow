import { describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { Route, Routes } from 'react-router'
import { AppLayout } from '@/app/AppLayout'
import userEvent from '@testing-library/user-event'
import { saveSession } from '@/mocks/handlers'

function renderLayoutAt(url: string) {
  renderWithProviders(
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<p>Page Home</p>} />
        <Route path="/projects" element={<p>Page liste</p>} />
        <Route path="/projects/:projectId" element={<p>Page détail</p>} />
      </Route>
    </Routes>,
    [url],
  )
}

describe('AppLayout', () => {
  it('marque « Mes projets » comme page actuelle sur la liste', async () => {
    renderLayoutAt('/projects')
    const link = await screen.findByRole('link', { name: 'Mes projets' })
    expect(link).toHaveAttribute('aria-current', 'page')
  })

  it('marque le projet ouvert comme page actuelle, et pas Mes projets', async () => {
    renderLayoutAt('/projects/5')
    const myProjectsLink = await screen.findByRole('link', { name: 'Mes projets' })
    const projectLink = await screen.findByRole('link', { name: 'TaskFlow 5' })

    expect(projectLink).toHaveAttribute('aria-current', 'page')
    expect(myProjectsLink).not.toHaveAttribute('aria-current', 'page')
  })

  it('déconnecte l’utilisateur au clic sur « Se déconnecter »', async () => {
    saveSession({ id: '1', firstName: 'Aurélie', lastName: 'Gabai', email: 'aurelie@exemple.fr' })
    renderLayoutAt('/projects')

    const user = userEvent.setup()

    const logoutButton = await screen.findByRole('button', { name: 'Se déconnecter' })

    await user.click(logoutButton)

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: 'Se déconnecter' })).not.toBeInTheDocument()
    })
  })

  it('propose un lien d’évitement en premier élément focusable', async () => {
    const user = userEvent.setup()
    renderLayoutAt('/projects')
    await user.tab()
    expect(screen.getByRole('link', { name: 'Aller au contenu' })).toHaveFocus()
  })

  it('marque « Accueil » comme page actuelle sur /', async () => {
    renderLayoutAt('/')
    expect(await screen.findByRole('link', { name: 'Accueil' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Mes projets' })).not.toHaveAttribute('aria-current')
  })
})
