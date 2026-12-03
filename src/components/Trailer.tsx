import type { Movie } from '../types'
import { youtubeEmbedUrl, youtubeWatchUrl } from '../lib/platforms'

export function Trailer({ movie }: { movie: Movie }) {
  if (!movie.trailerId) {
    return (
      <section className="panel" aria-labelledby="trailer-heading">
        <div className="panel-head">
          <h2 id="trailer-heading">Official trailer</h2>
          <p>
            This title does not have a pinned official upload in the catalogue. YouTube search
            is set to the official trailer.
          </p>
        </div>
        <a className="text-button" href={youtubeWatchUrl(movie)} target="_blank" rel="noreferrer">
          Search the official trailer on YouTube
        </a>
      </section>
    )
  }

  const label = movie.trailerKind === 'teaser' ? 'Official teaser' : 'Official trailer'

  return (
    <section className="panel" aria-labelledby="trailer-heading">
      <div className="panel-head">
        <h2 id="trailer-heading">{label}</h2>
        <p>Played from the official YouTube upload, without signing you into a streaming app.</p>
      </div>
      <div className="frame">
        <iframe
          src={youtubeEmbedUrl(movie.trailerId)}
          title={`${label} for ${movie.title}`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  )
}
