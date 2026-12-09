import { ProgressRing } from '@/shared/ui/progressRing/ProgressRing'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('ProgressRing', () => {
  it('affiche la bonne value et le bon label', () => {
    const { container } = render(<ProgressRing value={60} label="des tâches terminées" />)

    expect(container).toHaveTextContent(/^60 % des tâches terminées$/)
  })

  it('affiche 100 % si la value dépasse 100 %', () => {
    const { container } = render(<ProgressRing value={140} label="des tâches terminées" />)

    expect(container).toHaveTextContent(/^100 % des tâches terminées$/)
  })

  it('affiche 0 % si la value est négative', () => {
    const { container } = render(<ProgressRing value={-40} label="des tâches terminées" />)

    expect(container).toHaveTextContent(/^0 % des tâches terminées$/)
  })
})
