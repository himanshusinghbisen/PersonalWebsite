import type { Movie } from '../types'
import { ACCESS_LABEL, AVAILABILITY_NOTE, PLATFORMS, youtubeWatchUrl } from '../lib/platforms'

export function WatchOffers({ movie }: { movie: Movie }) {
  const trailerHref = youtubeWatchUrl(movie)
  const trailerName = movie.trailerId
    ? movie.trailerKind === 'teaser'
      ? 'Play the official teaser on YouTube'
      : 'Play the official trailer on YouTube'
    : 'Search the official trailer on YouTube'

  return (
    <section className="panel" aria-labelledby="where-heading">
      <div className="panel-head">
        <h2 id="where-heading">Where to watch</h2>
        <p>{AVAILABILITY_NOTE}</p>
      </div>
      {movie.opens && movie.watch.length === 0 ? (
        <p className="empty-inline">
          In cinemas on {movie.opens}. No India streaming offer is listed yet.
        </p>
      ) : movie.watch.length === 0 ? (
        <p className="empty-inline">
          No subscription offer turned up for India when this shelf was checked. Start with the
          trailer, then confirm the apps on JustWatch.
        </p>
      ) : (
        <ul className="offers">
          {movie.watch.map((offer) => {
            const platform = PLATFORMS[offer.platform]
            return (
              <li key={`${offer.platform}-${offer.access}`}>
                <a
                  className={`offer offer-${offer.platform}`}
                  href={platform.search(movie.title)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="offer-name">{platform.name}</span>
                  <span className="offer-access">{ACCESS_LABEL[offer.access]}</span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
      <div className="offer-links">
        <a href={trailerHref} target="_blank" rel="noreferrer">
          {trailerName}
        </a>
        <a href={movie.justwatch} target="_blank" rel="noreferrer">
          All current India options on JustWatch
        </a>
      </div>
    </section>
  )
}
