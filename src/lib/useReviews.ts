import { useContext } from 'react'
import { ReviewsContext, type ReviewsValue } from './reviews-context'

export function useReviews(): ReviewsValue {
  const value = useContext(ReviewsContext)
  if (!value) throw new Error('useReviews must be used inside ReviewsProvider')
  return value
}
