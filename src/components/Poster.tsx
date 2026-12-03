import { useState, type CSSProperties } from 'react'
import type { Movie } from '../types'
import { youtubeThumbnailUrl } from '../lib/platforms'
import { Motif } from './Motif'

export function Poster({ movie, size = 'card' }: { movie: Movie; size?: 'card' | 'hero' }) {
  const [failed, setFailed] = useState(false)
  const thumb = movie.trailerId && !failed ? youtubeThumbnailUrl(movie.trailerId) : undefined

  return (
    <div
      className={`poster poster-${size}${thumb ? ' poster-photo' : ''}`}
      style={{ '--from': movie.palette[0], '--to': movie.palette[1] } as CSSProperties}
      aria-hidden="true"
    >
      {thumb ? (
        <img
          src={thumb}
          alt=""
          loading={size === 'hero' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <span className="poster-kicker">
            {movie.language} · {movie.year}
          </span>
          <Motif genre={movie.genres[0]} />
          <span className="poster-title">{movie.title}</span>
        </>
      )}
    </div>
  )
}
