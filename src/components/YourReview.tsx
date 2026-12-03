import { FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Movie } from '../types'
import { useReviews } from '../lib/useReviews'
import { WrittenReview } from './WrittenReview'

export function YourReview({ movie }: { movie: Movie }) {
  const reviews = useReviews()
  const existing = reviews.forMovie(movie.id)
  const [draft, setDraft] = useState(existing?.text ?? '')

  useEffect(() => {
    setDraft(existing?.text ?? '')
  }, [movie.id, existing?.text])

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    reviews.save(movie.id, draft)
  }

  return (
    <section className="panel" id="review" aria-labelledby="review-heading">
      <div className="panel-head">
        <h2 id="review-heading">Your review</h2>
        <p>Saved on this device only. Nothing is sent to an account.</p>
      </div>
      {existing ? <WrittenReview title={movie.title} text={existing.text} /> : null}
      <form className="review-form" onSubmit={onSubmit}>
        <label htmlFor="review-text">Write what you thought of {movie.title}</label>
        <textarea
          id="review-text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={5}
          placeholder="A few sentences are enough."
        />
        <div className="review-actions">
          <button type="submit" className="button" disabled={draft.trim().length === 0}>
            {existing ? 'Update review' : 'Save review'}
          </button>
          {existing ? (
            <button type="button" className="button button-ghost" onClick={() => reviews.remove(movie.id)}>
              Delete review
            </button>
          ) : null}
          <Link className="text-button" to="/reviews">
            All your reviews
          </Link>
        </div>
      </form>
    </section>
  )
}
