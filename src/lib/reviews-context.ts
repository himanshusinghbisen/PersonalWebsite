import { createContext } from 'react'
import type { StoredReview } from './review-storage'

export interface ReviewsValue {
  /** Newest first. */
  items: StoredReview[]
  forMovie: (movieId: string) => StoredReview | undefined
  save: (movieId: string, text: string) => void
  remove: (movieId: string) => void
}

export const ReviewsContext = createContext<ReviewsValue | null>(null)
