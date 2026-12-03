import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { WrittenReview } from '../components/WrittenReview'
import { getMovie } from '../lib/catalog'
import { useReviews } from '../lib/useReviews'

export function Reviews() {
  const reviews = useReviews()
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (!editing) return
    const current = reviews.forMovie(editing)
    setDraft(current?.text ?? '')
  }, [editing, reviews])

  const visible = reviews.items
    .map((review) => ({ review, movie: getMovie(review.movieId) }))
    .filter((item) => item.movie !== undefined)

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">On this device</p>
        <h1>Your reviews</h1>
        <p>Kept in this browser only. The film title is the first line, then what you wrote. Newest first.</p>
      </header>
      {visible.length === 0 ? (
        <p className="empty">
          You have not written a review yet. Open a film and write one, or start from the{' '}
          <Link to="/movies">full shelf</Link>.
        </p>
      ) : (
        <ul className="review-list">
          {visible.map(({ review, movie }) => (
            <li key={review.movieId}>
              <WrittenReview title={movie!.title} text={review.text} />
              {editing === review.movieId ? (
                <form
                  className="review-form"
                  onSubmit={(event) => {
                    event.preventDefault()
                    reviews.save(review.movieId, draft)
                    setEditing(null)
                  }}
                >
                  <label htmlFor={`edit-${review.movieId}`}>Edit your review of {movie!.title}</label>
                  <textarea
                    id={`edit-${review.movieId}`}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    rows={4}
                  />
                  <div className="review-actions">
                    <button type="submit" className="button" disabled={draft.trim().length === 0}>
                      Update review
                    </button>
                    <button type="button" className="button button-ghost" onClick={() => setEditing(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="review-actions">
                  <button type="button" className="button" onClick={() => setEditing(review.movieId)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => reviews.remove(review.movieId)}
                  >
                    Delete
                  </button>
                  <Link className="text-button" to={`/movie/${movie!.id}#review`}>
                    Open film
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
