import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders its label and disables while loading', () => {
    render(<Button isLoading>Guardar</Button>)

    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).not.toHaveTextContent('Guardar')
  })
})
