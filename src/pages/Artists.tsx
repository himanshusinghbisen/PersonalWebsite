import { Link } from 'react-router-dom'
import { people } from '../lib/catalog'

export function Artists() {
  const list = people()
  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">People</p>
        <h1>Artists</h1>
        <p>
          Directors and leads from the shelf. Open a name for their films here, and for other
          titles in the same lane.
        </p>
      </header>
      <ul className="artist-list">
        {list.map((person) => (
          <li key={person.slug}>
            <Link to={`/artist/${person.slug}`}>
              <span className="monogram" aria-hidden="true">
                {person.name.slice(0, 1)}
              </span>
              <span>
                <strong>{person.name}</strong>
                <small>
                  {person.roles.join(' · ')} · {person.films.length}{' '}
                  {person.films.length === 1 ? 'film' : 'films'}
                </small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
