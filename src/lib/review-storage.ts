const KEY = 'desicinemahub.reviews'

export interface StoredReview {
  movieId: string
  text: string
  updatedAt: number
}

function isReview(item: unknown): item is StoredReview {
  if (!item || typeof item !== 'object') return false
  const review = item as StoredReview
  return (
    typeof review.movieId === 'string' &&
    review.movieId.length > 0 &&
    typeof review.text === 'string' &&
    review.text.trim().length > 0 &&
    typeof review.updatedAt === 'number'
  )
}

export function readReviews(storage: Pick<Storage, 'getItem'> = localStorage): StoredReview[] {
  try {
    const raw = storage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isReview).map((review) => ({
      movieId: review.movieId,
      text: review.text.trim(),
      updatedAt: review.updatedAt,
    }))
  } catch {
    return []
  }
}

export function writeReviews(
  reviews: StoredReview[],
  storage: Pick<Storage, 'setItem'> = localStorage,
): void {
  storage.setItem(KEY, JSON.stringify(reviews))
}
