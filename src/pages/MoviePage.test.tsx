import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SavedProvider } from '../lib/saved'
import { MoviePage } from './MoviePage'

function renderFilm(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/movie/${id}`]}>
      <SavedProvider>
        <Routes>
          <Route path="/movie/:id" element={<MoviePage />} />
        </Routes>
      </SavedProvider>
    </MemoryRouter>,
  )
}

describe('MoviePage', () => {
  it('shows the OTT app, the official trailer, and a related film', () => {
    renderFilm('jawan')
    expect(screen.getByRole('heading', { level: 1, name: 'Jawan' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Netflix/ })).toHaveAttribute(
      'href',
      'https://www.netflix.com/search?q=Jawan',
    )
    expect(screen.getByTitle('Official trailer for Jawan')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Because you picked Jawan/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pathaan' })).toBeInTheDocument()
  })

  it('says when a classic is not on a subscription app', () => {
    renderFilm('3-idiots')
    expect(screen.getByText(/No subscription offer turned up/i)).toBeInTheDocument()
    expect(screen.getByTitle('Official trailer for 3 Idiots')).toBeInTheDocument()
  })
})
