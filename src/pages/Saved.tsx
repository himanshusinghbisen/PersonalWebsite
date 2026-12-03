import { Link } from 'react-router-dom'
import { getMovie } from '../lib/catalog'
import { useSaved } from '../lib/useSaved'
import { MovieCard } from '../components/MovieCard'

export function Saved() {
  const saved = useSaved()
  const films = saved.ids.map((id) => getMovie(id)).filter((movie) => movie !== undefined)

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">On this device</p>
        <h1>Saved films</h1>
        <p>Kept in this browser only. Nothing is sent to an account.</p>
      </header>
      {films.length === 0 ? (
        <p className="empty">
          Nothing saved yet. Open a film and tap Save, or start from the{' '}
          <Link to="/movies">full shelf</Link>.
        </p>
      ) : (
        <div className="grid">
          {films.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}
