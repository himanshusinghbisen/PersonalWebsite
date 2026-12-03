import type { Movie, Suggestion } from '../types'
import type { Person } from './catalog'

function shared(left: string[], right: string[]): string[] {
  const set = new Set(right)
  return left.filter((item) => set.has(item))
}

export function similarMovies(movie: Movie, source: Movie[], limit = 6): Suggestion[] {
  const ranked = source
    .filter((candidate) => candidate.id !== movie.id)
    .map((candidate) => {
      const reasons: string[] = []
      let score = 0
      const genres = shared(movie.genres, candidate.genres)
      if (genres.length) {
        score += genres.length * 3
        reasons.push(genres.length === 1 ? genres[0] : genres.slice(0, 2).join(' & '))
      }
      if (candidate.director === movie.director) {
        score += 7
        reasons.push(`Also directed by ${movie.director}`)
      }
      const cast = shared(movie.cast, candidate.cast)
      if (cast.length) {
        score += cast.length * 6
        reasons.push(cast.length === 1 ? cast[0] : `${cast[0]} and ${cast[1]}`)
      }
      if (candidate.language === movie.language) score += 1
      if (candidate.mood === movie.mood) {
        score += 2
        reasons.push(
          movie.mood === 'true'
            ? 'Also drawn from a real life'
            : movie.mood === 'epic'
              ? 'Same epic scale'
              : movie.mood === 'edge'
                ? 'Same after-dark mood'
                : movie.mood === 'feel-good'
                  ? 'Same lighter mood'
                  : 'Same emotional register',
        )
      }
      return { movie: candidate, score, reasons, people: cast.length + (candidate.director === movie.director ? 1 : 0) }
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.people - a.people ||
        a.movie.title.localeCompare(b.movie.title),
    )

  return ranked.slice(0, limit).map(({ movie: pick, score, reasons }) => ({
    movie: pick,
    score,
    reasons: reasons.slice(0, 3),
  }))
}

export function suggestForPerson(person: Person, source: Movie[], limit = 6): Suggestion[] {
  const owned = new Set(person.films.map((film) => film.id))
  const genres = [...new Set(person.films.flatMap((film) => film.genres))]
  const languageCounts = new Map<string, number>()
  for (const film of person.films) {
    languageCounts.set(film.language, (languageCounts.get(film.language) ?? 0) + 1)
  }
  const mainLanguage = [...languageCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]

  return source
    .filter((candidate) => !owned.has(candidate.id))
    .map((candidate) => {
      const overlap = candidate.genres.filter((genre) => genres.includes(genre))
      const reasons: string[] = []
      let score = overlap.length * 3
      if (overlap.length) reasons.push(overlap.slice(0, 2).join(' & '))
      if (mainLanguage && candidate.language === mainLanguage) {
        score += 1
        reasons.push(`Also ${mainLanguage}`)
      }
      return { movie: candidate, score, reasons }
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.movie.title.localeCompare(b.movie.title),
    )
    .slice(0, limit)
    .map(({ movie, score, reasons }) => ({ movie, score, reasons: reasons.slice(0, 3) }))
}
