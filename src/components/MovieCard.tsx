import { Link } from 'react-router-dom'
import type { Movie } from '../types'
import { useSaved } from '../lib/useSaved'
import { PLATFORMS } from '../lib/platforms'
import { Poster } from './Poster'

export function MovieCard({ movie, reason }: { movie: Movie; reason?: string }) {
  const saved = useSaved()
  const on = saved.has(movie.id)
  // The short line names the India app. A US-only service is not shown here.
  const offer = movie.watch[0]
  const meta = movie.opens
    ? `In cinemas ${movie.opens} · ${movie.language}`
    : `${movie.year} · ${movie.language}${offer ? ` · ${PLATFORMS[offer.platform].short}` : ' · Trailer only'}`

  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`} className="card-link">
        <Poster movie={movie} />
        <div className="card-body">
          <h3>{movie.title}</h3>
          <p className="card-meta">{meta}</p>
          <p className="card-tag">{reason ?? movie.tagline}</p>
        </div>
      </Link>
      <button
        type="button"
        className={on ? 'save save-on' : 'save'}
        aria-pressed={on}
        aria-label={on ? `Remove ${movie.title} from saved` : `Save ${movie.title}`}
        onClick={() => saved.toggle(movie.id)}
      >
        {on ? 'Saved' : 'Save'}
      </button>
    </article>
  )
}
