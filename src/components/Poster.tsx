import type { CSSProperties } from 'react'
import type { Movie } from '../types'
import { Motif } from './Motif'

export function Poster({ movie, size = 'card' }: { movie: Movie; size?: 'card' | 'hero' }) {
  return (
    <div
      className={`poster poster-${size}`}
      style={{ '--from': movie.palette[0], '--to': movie.palette[1] } as CSSProperties}
      aria-hidden="true"
    >
      <span className="poster-kicker">
        {movie.language} · {movie.year}
      </span>
      <Motif genre={movie.genres[0]} />
      <span className="poster-title">{movie.title}</span>
    </div>
  )
}
