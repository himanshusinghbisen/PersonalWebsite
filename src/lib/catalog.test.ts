import { describe, expect, it } from 'vitest'
import { movies } from '../data/movies'
import { GENRE_COPY } from '../data/genres'
import { PLATFORMS } from './platforms'
import { filterMovies, getMovie, people, slugify } from './catalog'

describe('catalog', () => {
  it('keeps unique ids and a usable synopsis on every film', () => {
    const ids = movies.map((movie) => movie.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const movie of movies) {
      expect(movie.synopsis.length).toBeGreaterThan(120)
      expect(movie.cast.length).toBeGreaterThan(0)
      expect(movie.genres.length).toBeGreaterThan(0)
      if (movie.runtime != null) expect(movie.runtime).toBeGreaterThan(60)
      else expect(movie.opens).toBeTruthy()
      expect(GENRE_COPY[movie.genres[0]]).toBeTruthy()
      for (const offer of movie.watch) {
        expect(PLATFORMS[offer.platform]).toBeTruthy()
      }
      if (movie.trailerId) expect(movie.trailerId).toMatch(/^[\w-]{11}$/)
      expect(movie.justwatch.startsWith('https://www.justwatch.com/in/')).toBe(true)
    }
  })

  it('finds films by artist, genre, and platform', () => {
    expect(filterMovies({ q: 'suriya' }).map((movie) => movie.id).sort()).toEqual([
      'jai-bhim',
      'soorarai-pottru',
    ])
    expect(filterMovies({ genre: 'Sports' }).map((movie) => movie.id)).toEqual(
      expect.arrayContaining(['chak-de-india', 'dangal', '83']),
    )
    expect(filterMovies({ platform: 'zee5' }).map((movie) => movie.id)).toContain('rrr')
    expect(movies.filter((movie) => movie.year >= 2020 && !movie.opens)).toHaveLength(101)
    expect(getMovie('dhurandhar')?.title).toBe('Dhurandhar')
    expect(getMovie('dhurandhar-the-revenge')?.title).toBe('Dhurandhar: The Revenge')
    expect(getMovie('ramayana-part-1')?.title).toBe('Ramayana: Part 1')
    expect(getMovie('drishyam-3')?.watch[0]?.platform).toBe('netflix')
    expect(getMovie('king')?.opens).toBe('24 December 2026')
    expect(getMovie('eetha')?.opens).toBe('4 December 2026')
    expect(getMovie('avengers-doomsday')?.opens).toBe('17 December 2026')
    expect(getMovie('3-idiots')?.watch).toEqual([])
  })

  it('slugifies artist names into stable routes', () => {
    expect(slugify('S. S. Rajamouli')).toBe('s-s-rajamouli')
    expect(people().some((person) => person.slug === 's-s-rajamouli')).toBe(true)
  })
})
