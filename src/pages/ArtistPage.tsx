import { Link, useParams } from 'react-router-dom'
import { movies } from '../data/movies'
import { getPerson } from '../lib/catalog'
import { suggestForPerson } from '../lib/suggest'
import { MovieCard } from '../components/MovieCard'

export function ArtistPage() {
  const { slug } = useParams()
  const person = slug ? getPerson(slug) : undefined

  if (!person) {
    return (
      <section className="page">
        <h1>That artist is not on the shelf.</h1>
        <Link to="/artists">All artists</Link>
      </section>
    )
  }

  const suggestions = suggestForPerson(person, movies, 4)

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">{person.roles.join(' · ')}</p>
        <h1>{person.name}</h1>
        <p>
          {person.films.length === 1
            ? 'One film on this shelf.'
            : `${person.films.length} films on this shelf.`}{' '}
          The suggestions underneath stay in the same genres without repeating these titles.
        </p>
      </header>
      <h2>On the shelf</h2>
      <div className="grid">
        {person.films
          .slice()
          .sort((a, b) => b.year - a.year)
          .map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
      </div>
      {suggestions.length > 0 && (
        <>
          <h2 className="follow">If you like {person.name}</h2>
          <div className="grid">
            {suggestions.map((item) => (
              <MovieCard
                key={item.movie.id}
                movie={item.movie}
                reason={item.reasons.join(' · ')}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
