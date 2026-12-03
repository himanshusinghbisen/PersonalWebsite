import { describe, expect, it } from 'vitest'
import { movies } from '../data/movies'
import { getMovie } from './catalog'
import { similarMovies } from './suggest'

describe('similarMovies', () => {
  it('does not recommend the film you already picked', () => {
    const jawan = getMovie('jawan')!
    const picks = similarMovies(jawan, movies)
    expect(picks.some((pick) => pick.movie.id === 'jawan')).toBe(false)
    expect(picks.length).toBeGreaterThan(0)
  })

  it('puts Pathaan next to Jawan because they share a star, genre, and scale', () => {
    const picks = similarMovies(getMovie('jawan')!, movies, 3)
    expect(picks[0]?.movie.id).toBe('pathaan')
    expect(picks[0]?.reasons.join(' ')).toMatch(/Shah Rukh Khan/)
  })

  it('connects RRR to Baahubali through Rajamouli', () => {
    const picks = similarMovies(getMovie('rrr')!, movies, 3)
    expect(picks[0]?.movie.id).toBe('baahubali-2')
    expect(picks[0]?.reasons.join(' ')).toMatch(/Rajamouli/)
  })

  it('connects 3 Idiots to Dangal through Aamir Khan', () => {
    const picks = similarMovies(getMovie('3-idiots')!, movies, 4)
    const dangal = picks.find((pick) => pick.movie.id === 'dangal')
    expect(dangal).toBeTruthy()
    expect(dangal?.reasons.join(' ')).toMatch(/Aamir Khan/)
  })
})
