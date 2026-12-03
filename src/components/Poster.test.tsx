import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getMovie } from '../lib/catalog'
import { youtubeThumbnailUrl } from '../lib/platforms'
import { Poster } from './Poster'

describe('Poster', () => {
  it('uses the official trailer still as the thumbnail', () => {
    const movie = getMovie('dangal')!
    const { container } = render(<Poster movie={movie} />)
    const image = container.querySelector('img')
    expect(image).toHaveAttribute('src', youtubeThumbnailUrl(movie.trailerId!))
    expect(image?.getAttribute('src')).toBe('https://i.ytimg.com/vi/x_7YlGv9u1g/hqdefault.jpg')
  })

  it('keeps the drawn poster when the film has no official trailer', () => {
    const movie = getMovie('premam')!
    const { container } = render(<Poster movie={movie} />)
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('.poster-title')?.textContent).toBe('Premam')
  })
})
