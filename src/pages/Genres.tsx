import { Link } from 'react-router-dom'
import { GENRE_COPY } from '../data/genres'
import { filterMovies, genresInUse } from '../lib/catalog'

export function Genres() {
  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Browse</p>
        <h1>Genres</h1>
        <p>Every film on the shelf sits in at least one of these. Open a genre to see the lot.</p>
      </header>
      <div className="genre-grid">
        {genresInUse().map((genre) => {
          const count = filterMovies({ genre }).length
          return (
            <Link key={genre} to={`/genre/${genre.toLowerCase()}`} className="genre-card">
              <h2>{genre}</h2>
              <p>{GENRE_COPY[genre]}</p>
              <span>
                {count} {count === 1 ? 'film' : 'films'}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
