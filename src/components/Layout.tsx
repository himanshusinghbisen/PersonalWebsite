import { FormEvent, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useSaved } from '../lib/useSaved'

const LINKS = [
  { to: '/movies', label: 'Movies' },
  { to: '/genres', label: 'Genres' },
  { to: '/artists', label: 'Artists' },
  { to: '/saved', label: 'Saved' },
  { to: '/reviews', label: 'Reviews' },
]

export function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const saved = useSaved()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const current = new URLSearchParams(location.search).get('q') ?? ''
    setQuery(location.pathname === '/movies' ? current : '')
    setOpen(false)
  }, [location])

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/movies?q=${encodeURIComponent(q)}` : '/movies')
  }

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="nav">
        <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            DC
          </span>
          <span>
            <strong>Desi Cinema Hub</strong>
            <small>Indian films, with a next pick</small>
          </span>
        </Link>
        <form className="search" role="search" onSubmit={onSearch}>
          <label className="sr-only" htmlFor="site-search">
            Search films, artists, or genres
          </label>
          <input
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Suriya, thriller, or RRR"
          />
          <button type="submit">Search</button>
        </form>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'links open' : 'links'} aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {link.label}
              {link.to === '/saved' && saved.ids.length > 0 ? ` (${saved.ids.length})` : ''}
            </NavLink>
          ))}
        </nav>
        </div>
      </header>
      <div className="shell">
      <main id="content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          Desi Cinema Hub is a fan guide. It is not affiliated with the films, the studios, or
          the streaming apps. Synopses are written for this site. Trailer embeds and watch links
          go to YouTube and the platforms themselves.
        </p>
        <p>Streaming offers for India and the United States were checked in December 2026.</p>
      </footer>
      </div>
    </>
  )
}
