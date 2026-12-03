import { useSearchParams } from 'react-router-dom'
import { MOODS } from '../data/genres'
import {
  filterMovies,
  genresInUse,
  languagesInUse,
  platformsInUse,
} from '../lib/catalog'
import { PLATFORMS } from '../lib/platforms'
import { MovieCard } from '../components/MovieCard'

export function Movies() {
  const [params, setParams] = useSearchParams()
  const query = {
    q: params.get('q') ?? '',
    genre: params.get('genre') ?? '',
    language: params.get('language') ?? '',
    platform: params.get('platform') ?? '',
    mood: params.get('mood') ?? '',
  }
  const results = filterMovies(query)

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const moodLabel = MOODS.find((mood) => mood.id === query.mood)?.label

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">The shelf</p>
        <h1>
          {query.q
            ? `Results for “${query.q}”`
            : moodLabel
              ? moodLabel
              : query.genre
                ? query.genre
                : 'All films'}
        </h1>
        <p>
          {results.length} {results.length === 1 ? 'film' : 'films'}
          {query.language ? ` in ${query.language}` : ''}
          {query.platform
            ? ` on ${PLATFORMS[query.platform as keyof typeof PLATFORMS]?.name ?? query.platform} in India`
            : ''}
          .
        </p>
      </header>

      <div className="filters">
        <label>
          Genre
          <select value={query.genre} onChange={(event) => update('genre', event.target.value)}>
            <option value="">Any</option>
            {genresInUse().map((genre) => (
              <option key={genre}>{genre}</option>
            ))}
          </select>
        </label>
        <label>
          Language
          <select
            value={query.language}
            onChange={(event) => update('language', event.target.value)}
          >
            <option value="">Any</option>
            {languagesInUse().map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </label>
        <label>
          India OTT
          <select
            value={query.platform}
            onChange={(event) => update('platform', event.target.value)}
          >
            <option value="">Any</option>
            {platformsInUse().map((platform) => (
              <option key={platform} value={platform}>
                {PLATFORMS[platform].name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Mood
          <select value={query.mood} onChange={(event) => update('mood', event.target.value)}>
            <option value="">Any</option>
            {MOODS.map((mood) => (
              <option key={mood.id} value={mood.id}>
                {mood.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <p className="empty">Nothing matches. Clear a filter or try an artist’s name.</p>
      ) : (
        <div className="grid">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}
