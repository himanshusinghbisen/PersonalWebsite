import { Link, useParams } from 'react-router-dom'
import { movies } from '../data/movies'
import { formatRuntime, getMovie, slugify } from '../lib/catalog'
import { similarMovies } from '../lib/suggest'
import { useSaved } from '../lib/useSaved'
import { MovieCard } from '../components/MovieCard'
import { Poster } from '../components/Poster'
import { Trailer } from '../components/Trailer'
import { WatchOffers } from '../components/WatchOffers'
import { YourReview } from '../components/YourReview'

export function MoviePage() {
  const { id } = useParams()
  const movie = id ? getMovie(id) : undefined
  const saved = useSaved()

  if (!movie) {
    return (
      <section className="page">
        <h1>That film is not on the shelf.</h1>
        <Link to="/movies">Back to all films</Link>
      </section>
    )
  }

  const suggestions = similarMovies(movie, movies, 4)
  const on = saved.has(movie.id)

  return (
    <article className="detail">
      <div className="detail-top">
        <Poster movie={movie} size="hero" />
        <div>
          <p className="eyebrow">
            <Link to={`/movies?language=${encodeURIComponent(movie.language)}`}>
              {movie.language}
            </Link>
            {' · '}
            {movie.year}
          </p>
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>
          <p className="synopsis">{movie.synopsis}</p>
          <ul className="facts">
            {movie.runtime ? <li>{formatRuntime(movie.runtime)}</li> : null}
            {movie.opens ? <li>In cinemas {movie.opens}</li> : null}
            <li>
              Directed by <Link to={`/artist/${slugify(movie.director)}`}>{movie.director}</Link>
            </li>
            <li>
              {movie.genres.map((genre, index) => (
                <span key={genre}>
                  {index > 0 ? ' · ' : ''}
                  <Link to={`/genre/${genre.toLowerCase()}`}>{genre}</Link>
                </span>
              ))}
            </li>
          </ul>
          <button
            type="button"
            className={on ? 'button' : 'button button-ghost'}
            aria-pressed={on}
            onClick={() => saved.toggle(movie.id)}
          >
            {on ? 'Saved on this device' : 'Save for later'}
          </button>
        </div>
      </div>

      <WatchOffers movie={movie} />
      <YourReview movie={movie} />
      <Trailer movie={movie} />

      <section className="panel" aria-labelledby="cast-heading">
        <div className="panel-head">
          <h2 id="cast-heading">Artists</h2>
        </div>
        <div className="chip-row">
          <Link className="chip" to={`/artist/${slugify(movie.director)}`}>
            {movie.director} · Director
          </Link>
          {movie.cast.map((name) => (
            <Link key={name} className="chip" to={`/artist/${slugify(name)}`}>
              {name}
            </Link>
          ))}
        </div>
      </section>

      <section className="rail" aria-labelledby="because-heading">
        <div className="section-head">
          <h2 id="because-heading">Because you picked {movie.title}</h2>
        </div>
        <div className="grid">
          {suggestions.map((item) => (
            <MovieCard key={item.movie.id} movie={item.movie} reason={item.reasons.join(' · ')} />
          ))}
        </div>
      </section>
    </article>
  )
}
