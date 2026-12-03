import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { ReviewsProvider } from '../lib/reviews'
import { SavedProvider } from '../lib/saved'
import { MoviePage } from './MoviePage'

function renderFilm(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/movie/${id}`]}>
      <SavedProvider>
        <ReviewsProvider>
          <Routes>
            <Route path="/movie/:id" element={<MoviePage />} />
          </Routes>
        </ReviewsProvider>
      </SavedProvider>
    </MemoryRouter>,
  )
}

describe('MoviePage', () => {
  beforeEach(() => localStorage.clear())

  it('shows the OTT app, the official trailer, and a related film', () => {
    renderFilm('jawan')
    expect(screen.getByRole('heading', { level: 1, name: 'Jawan' })).toBeInTheDocument()
    const india = screen.getByRole('region', { name: 'India' })
    const unitedStates = screen.getByRole('region', { name: 'United States' })
    expect(within(india).getByRole('link', { name: /^Netflix/ })).toHaveAttribute(
      'href',
      'https://www.netflix.com/search?q=Jawan',
    )
    expect(within(unitedStates).getByRole('link', { name: /^Netflix/ })).toHaveAttribute(
      'href',
      'https://www.netflix.com/search?q=Jawan',
    )
    expect(india).toHaveTextContent(/JustWatch India in December 2026/)
    expect(unitedStates).toHaveTextContent(/JustWatch US in December 2026/)
    expect(screen.getByTitle('Official trailer for Jawan')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Because you picked Jawan/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pathaan' })).toBeInTheDocument()
  })

  it('says when a classic is not on a subscription app', () => {
    renderFilm('3-idiots')
    expect(within(screen.getByRole('region', { name: 'India' })).getByText(/No subscription offer turned up/i)).toBeInTheDocument()
    expect(
      within(screen.getByRole('region', { name: 'United States' })).getByText(/No subscription offer turned up/i),
    ).toBeInTheDocument()
    expect(screen.getByTitle('Official trailer for 3 Idiots')).toBeInTheDocument()
  })

  it('keeps an upcoming film off streaming until an offer exists', () => {
    renderFilm('king')
    expect(screen.getByText(/In cinemas 24 December 2026/)).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'India' })).getByText(/No streaming offer is listed yet/i)).toBeInTheDocument()
    expect(
      within(screen.getByRole('region', { name: 'United States' })).getByText(/No streaming offer is listed yet/i),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /^Netflix/ })).not.toBeInTheDocument()
  })

  it('saves a review that puts the film title on its own first line', () => {
    renderFilm('jawan')
    fireEvent.change(screen.getByLabelText(/Write what you thought of Jawan/), {
      target: { value: 'Loud and sincere.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save review' }))
    const title = screen.getByText('Jawan', { selector: '.written-review-title' })
    expect(title).toHaveTextContent('Jawan')
    expect(title.nextElementSibling).toHaveTextContent('Loud and sincere.')
    expect(title.nextElementSibling).not.toHaveTextContent('Jawan')
  })
})
