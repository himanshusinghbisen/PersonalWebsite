import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="page">
      <h1>That page is not on the marquee.</h1>
      <p>
        <Link to="/">Back to Desi Cinema Hub</Link>
      </p>
    </section>
  )
}
