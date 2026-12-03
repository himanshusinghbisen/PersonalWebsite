import { MemoryRouter } from 'react-router-dom'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { ReviewsProvider } from '../lib/reviews'
import { Reviews } from './Reviews'

describe('Reviews page', () => {
  beforeEach(() => localStorage.clear())

  it('shows each film title alone on the first line, newest first', () => {
    localStorage.setItem(
      'desicinemahub.reviews',
      JSON.stringify([
        { movieId: 'pathaan', text: 'The older note.', updatedAt: 1 },
        { movieId: 'jawan', text: 'The newer note.', updatedAt: 5 },
      ]),
    )
    render(
      <MemoryRouter>
        <ReviewsProvider>
          <Reviews />
        </ReviewsProvider>
      </MemoryRouter>,
    )
    const titles = screen.getAllByText(/./, { selector: '.written-review-title' })
    expect(titles.map((node) => node.textContent)).toEqual(['Jawan', 'Pathaan'])
    expect(titles[0].textContent).toBe('Jawan')
    expect(titles[0].nextElementSibling).toHaveTextContent('The newer note.')
    expect(titles[0].nextElementSibling?.textContent?.startsWith('Jawan')).toBe(false)
    fireEvent.click(screen.getAllByRole('button', { name: 'Delete' })[0])
    expect(screen.getAllByText(/./, { selector: '.written-review-title' }).map((node) => node.textContent)).toEqual([
      'Pathaan',
    ])
  })
})