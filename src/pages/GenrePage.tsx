import { Link, useParams } from 'react-router-dom'
import { GENRE_COPY } from '../data/genres'
import { filterMovies, genresInUse } from '../lib/catalog'
import type { Genre } from '../types'
import { MovieCard } from '../components/MovieCard'

export function GenrePage() {
  const { slug } = useParams()
  const genre = genresInUse().find((item) => item.toLowerCase() === slug)

  if (!genre) {
    return (
      <section className="page">
        <h1>That genre is not on the shelf.</h1>
        <Link to="/genres">All genres</Link>
      </section>
    )
  }

  const results = filterMovies({ genre })

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Genre</p>
        <h1>{genre}</h1>
        <p>{GENRE_COPY[genre as Genre]}</p>
      </header>
      <div className="grid">
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}
