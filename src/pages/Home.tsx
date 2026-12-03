import { Link } from 'react-router-dom'
import { movies, FEATURED_ID } from '../data/movies'
import { TRENDING_IDS, UPCOMING_IDS } from '../data/now-playing'
import { GENRE_COPY, MOODS } from '../data/genres'
import { getMovie, genresInUse } from '../lib/catalog'
import { similarMovies } from '../lib/suggest'
import { MovieCard } from '../components/MovieCard'
import { Poster } from '../components/Poster'
import { useState } from 'react'

export function Home() {
  const featured = getMovie(FEATURED_ID)!
  const trending = TRENDING_IDS.map((id) => getMovie(id)!)
  const upcoming = UPCOMING_IDS.map((id) => getMovie(id)!)
  const [picked, setPicked] = useState<string | null>(null)
  const selected = picked ? getMovie(picked) : undefined
  const suggestions = selected ? similarMovies(selected, movies, 4) : []

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Bollywood and Indian cinema</p>
          <h1>Find the next film you will actually tell someone about.</h1>
          <p className="lede">
            Pick by genre or artist, read a short synopsis, see where it streams in India and
            in the United States, and open the official YouTube trailer. Choose one film and
            the shelf answers with what to watch next.
          </p>
          <div className="hero-actions">
            <Link className="button" to={`/movie/${featured.id}`}>
              Start with {featured.title}
            </Link>
            <Link className="button button-ghost" to="/movies">
              Browse the shelf
            </Link>
          </div>
        </div>
        <Link to={`/movie/${featured.id}`} className="hero-feature">
          <Poster movie={featured} size="hero" />
          <div>
            <p className="eyebrow">Tonight’s pick</p>
            <h2>{featured.title}</h2>
            <p>{featured.tagline}</p>
          </div>
        </Link>
      </section>

      <section className="rail" aria-labelledby="trending-heading">
        <div className="section-head">
          <h2 id="trending-heading">Trending</h2>
          <Link to="/movies">All films</Link>
        </div>
        <div className="grid">
          {trending.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="rail" aria-labelledby="upcoming-heading">
        <div className="section-head">
          <h2 id="upcoming-heading">Upcoming</h2>
        </div>
        <p className="section-note">
          Dated for cinemas. A streaming app is listed only after one actually has the film.
        </p>
        <div className="grid">
          {upcoming.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="picker" aria-labelledby="picker-heading">
        <div className="section-head">
          <h2 id="picker-heading">Pick a film. Get the next one.</h2>
        </div>
        <p className="section-note">
          Suggestions use shared artists, the director, genre, language, and mood. The reasons
          sit under each title.
        </p>
        <div className="chip-row" role="group" aria-label="Choose a film you already like">
          {movies.filter((movie) => !movie.opens).map((movie) => (
            <button
              key={movie.id}
              type="button"
              aria-pressed={movie.id === selected?.id}
              className={movie.id === selected?.id ? 'chip chip-on' : 'chip'}
              onClick={() => setPicked(movie.id)}
            >
              {movie.title}
            </button>
          ))}
        </div>
        {selected ? (
          <div className="picker-layout">
            <MovieCard movie={selected} reason="Your pick" />
            <div className="grid">
              {suggestions.map((item) => (
                <MovieCard
                  key={item.movie.id}
                  movie={item.movie}
                  reason={item.reasons.join(' · ')}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="section-note">Choose a title above. The next row is built from that film.</p>
        )}
      </section>

      <section className="rail" aria-labelledby="mood-heading">
        <div className="section-head">
          <h2 id="mood-heading">Browse by mood</h2>
        </div>
        <div className="mood-grid">
          {MOODS.map((mood) => (
            <Link key={mood.id} to={`/movies?mood=${mood.id}`} className="mood-card">
              <h3>{mood.label}</h3>
              <p>{mood.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rail" aria-labelledby="genre-heading">
        <div className="section-head">
          <h2 id="genre-heading">Genres</h2>
          <Link to="/genres">All genres</Link>
        </div>
        <div className="genre-grid">
          {genresInUse().map((genre) => (
            <Link key={genre} to={`/genre/${genre.toLowerCase()}`} className="genre-card">
              <h3>{genre}</h3>
              <p>{GENRE_COPY[genre]}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
