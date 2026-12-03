import { useMemo, useState, type ReactNode } from 'react'
import { ReviewsContext, type ReviewsValue } from './reviews-context'
import { readReviews, writeReviews, type StoredReview } from './review-storage'

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<StoredReview[]>(() => readReviews())

  const value = useMemo<ReviewsValue>(() => {
    const newest = [...items].sort((a, b) => b.updatedAt - a.updatedAt || a.movieId.localeCompare(b.movieId))
    return {
      items: newest,
      forMovie: (movieId) => items.find((item) => item.movieId === movieId),
      save: (movieId, text) => {
        const trimmed = text.trim()
        if (!trimmed) return
        setItems((current) => {
          const next = [
            ...current.filter((item) => item.movieId !== movieId),
            { movieId, text: trimmed, updatedAt: Date.now() },
          ]
          writeReviews(next)
          return next
        })
      },
      remove: (movieId) => {
        setItems((current) => {
          const next = current.filter((item) => item.movieId !== movieId)
          writeReviews(next)
          return next
        })
      },
    }
  }, [items])

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
}
