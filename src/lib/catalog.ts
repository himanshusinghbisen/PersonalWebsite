import { movies } from '../data/movies'
import type { Genre, Language, Movie, PlatformId } from '../types'

export interface MovieQuery {
  q?: string
  genre?: string
  language?: string
  platform?: string
  mood?: string
}

export function getMovie(id: string): Movie | undefined {
  return movies.find((movie) => movie.id === id)
}

export function slugify(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export interface Person {
  name: string
  slug: string
  roles: Array<'Director' | 'Cast'>
  films: Movie[]
}

export function people(): Person[] {
  const map = new Map<string, Person>()
  const add = (name: string, role: 'Director' | 'Cast', film: Movie) => {
    const slug = slugify(name)
    const existing = map.get(slug)
    if (existing) {
      if (!existing.films.some((item) => item.id === film.id)) existing.films.push(film)
      if (!existing.roles.includes(role)) existing.roles.push(role)
      return
    }
    map.set(slug, { name, slug, roles: [role], films: [film] })
  }
  for (const film of movies) {
    add(film.director, 'Director', film)
    for (const member of film.cast) add(member, 'Cast', film)
  }
  return [...map.values()].sort(
    (a, b) => b.films.length - a.films.length || a.name.localeCompare(b.name),
  )
}

export function getPerson(slug: string): Person | undefined {
  return people().find((person) => person.slug === slug)
}

function haystack(movie: Movie): string {
  return [
    movie.title,
    movie.director,
    movie.language,
    movie.tagline,
    movie.synopsis,
    ...movie.genres,
    ...movie.cast,
  ]
    .join(' ')
    .toLowerCase()
}

export function filterMovies(query: MovieQuery, source: Movie[] = movies): Movie[] {
  const q = query.q?.trim().toLowerCase() ?? ''
  return source
    .filter((movie) => {
      if (q && !haystack(movie).includes(q)) return false
      if (query.genre && !movie.genres.includes(query.genre as Genre)) return false
      if (query.language && movie.language !== query.language) return false
      if (query.mood && movie.mood !== query.mood) return false
      if (
        query.platform &&
        !movie.watch.some((offer) => offer.platform === query.platform)
      ) {
        return false
      }
      return true
    })
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
}

export function genresInUse(): Genre[] {
  const found = new Set<Genre>()
  for (const movie of movies) for (const genre of movie.genres) found.add(genre)
  return [...found].sort((a, b) => a.localeCompare(b))
}

export function languagesInUse(): Language[] {
  return [...new Set(movies.map((movie) => movie.language))].sort()
}

export function platformsInUse(): PlatformId[] {
  const found = new Set<PlatformId>()
  for (const movie of movies) for (const offer of movie.watch) found.add(offer.platform)
  return [...found]
}

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}m`
  if (rest === 0) return `${hours}h`
  return `${hours}h ${rest}m`
}
