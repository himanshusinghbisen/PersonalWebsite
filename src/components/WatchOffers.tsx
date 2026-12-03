import type { Movie, WatchOffer } from '../types'
import { watchUs } from '../data/watch-us'
import { ACCESS_LABEL, AVAILABILITY_NOTE, PLATFORMS, youtubeWatchUrl } from '../lib/platforms'

function OfferList({ offers, title }: { offers: WatchOffer[]; title: string }) {
  return (
    <ul className="offers">
      {offers.map((offer) => {
        const platform = PLATFORMS[offer.platform]
        return (
          <li key={`${offer.platform}-${offer.access}`}>
            <a
              className={`offer offer-${offer.platform}`}
              href={platform.search(title)}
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
  )
}

function RegionGroup({
  id,
  heading,
  checked,
  offers,
  empty,
  title,
}: {
  id: string
  heading: string
  checked: string
  offers: WatchOffer[]
  empty: string
  title: string
}) {
  return (
    <section className="region" aria-labelledby={id}>
      <h3 id={id}>{heading}</h3>
      <p className="region-checked">{checked}</p>
      {offers.length === 0 ? <p className="empty-inline">{empty}</p> : <OfferList offers={offers} title={title} />}
    </section>
  )
}

export function WatchOffers({ movie }: { movie: Movie }) {
  const trailerHref = youtubeWatchUrl(movie)
  const trailerName = movie.trailerId
    ? movie.trailerKind === 'teaser'
      ? 'Play the official teaser on YouTube'
      : 'Play the official trailer on YouTube'
    : 'Search the official trailer on YouTube'
  const unitedStates = watchUs(movie.id, movie.title)
  const indiaEmpty = movie.opens
    ? `In cinemas on ${movie.opens}. No streaming offer is listed yet.`
    : 'No subscription offer turned up for India when this shelf was checked. Start with the trailer, then confirm the apps on JustWatch.'
  const usEmpty = movie.opens
    ? `In cinemas on ${movie.opens}. No streaming offer is listed yet.`
    : 'No subscription offer turned up for the United States when this shelf was checked. Start with the trailer, then confirm the apps on JustWatch.'

  return (
    <section className="panel" aria-labelledby="where-heading">
      <div className="panel-head">
        <h2 id="where-heading">Where to watch</h2>
        <p>{AVAILABILITY_NOTE}</p>
      </div>
      <RegionGroup
        id="india-watch"
        heading="India"
        checked="Checked on JustWatch India in December 2026."
        offers={movie.watch}
        empty={indiaEmpty}
        title={movie.title}
      />
      <RegionGroup
        id="us-watch"
        heading="United States"
        checked="Checked on JustWatch US in December 2026."
        offers={unitedStates.offers}
        empty={usEmpty}
        title={movie.title}
      />
      <div className="offer-links">
        <a href={trailerHref} target="_blank" rel="noreferrer">
          {trailerName}
        </a>
        <a href={movie.justwatch} target="_blank" rel="noreferrer">
          All current India options on JustWatch
        </a>
        <a href={unitedStates.url} target="_blank" rel="noreferrer">
          All current United States options on JustWatch
        </a>
      </div>
    </section>
  )
}
