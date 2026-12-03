import { describe, expect, it } from 'vitest'
import { readReviews, writeReviews } from './review-storage'

function memory() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    },
  }
}

describe('review storage', () => {
  it('round-trips a review and ignores junk', () => {
    const storage = memory()
    writeReviews(
      [
        { movieId: 'jawan', text: '  Loud and sincere.  ', updatedAt: 20 },
        { movieId: 'pathaan', text: 'Older', updatedAt: 10 },
      ],
      storage,
    )
    expect(readReviews(storage)).toEqual([
      { movieId: 'jawan', text: 'Loud and sincere.', updatedAt: 20 },
      { movieId: 'pathaan', text: 'Older', updatedAt: 10 },
    ])
    storage.setItem('desicinemahub.reviews', '{')
    expect(readReviews(storage)).toEqual([])
    storage.setItem('desicinemahub.reviews', JSON.stringify([{ movieId: 'jawan' }, 'nope', null]))
    expect(readReviews(storage)).toEqual([])
  })
})
