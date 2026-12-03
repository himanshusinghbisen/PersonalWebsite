import type { Movie, PlatformId, WatchAccess } from '../types'

export const PLATFORMS: Record<
  PlatformId,
  { name: string; short: string; search: (title: string) => string }
> = {
  netflix: {
    name: 'Netflix',
    short: 'Netflix',
    search: (title) => `https://www.netflix.com/search?q=${encodeURIComponent(title)}`,
  },
  prime: {
    name: 'Prime Video',
    short: 'Prime Video',
    search: (title) =>
      `https://www.primevideo.com/search?phrase=${encodeURIComponent(title)}`,
  },
  jiohotstar: {
    name: 'JioHotstar',
    short: 'JioHotstar',
    search: (title) =>
      `https://www.hotstar.com/in/search?q=${encodeURIComponent(title)}`,
  },
  zee5: {
    name: 'ZEE5',
    short: 'ZEE5',
    search: (title) => `https://www.zee5.com/search?q=${encodeURIComponent(title)}`,
  },
  sonyliv: {
    name: 'SonyLIV',
    short: 'SonyLIV',
    search: (title) => `https://www.sonyliv.com/search?q=${encodeURIComponent(title)}`,
  },
  mxplayer: {
    name: 'Amazon MX Player',
    short: 'MX Player',
    search: (title) => `https://www.mxplayer.in/search?q=${encodeURIComponent(title)}`,
  },
  hulu: {
    name: 'Hulu',
    short: 'Hulu',
    search: (title) => `https://www.hulu.com/search?q=${encodeURIComponent(title)}`,
  },
  fubo: {
    name: 'fuboTV',
    short: 'fuboTV',
    search: (title) => `https://www.fubo.tv/search?q=${encodeURIComponent(title)}`,
  },
  sunnxt: {
    name: 'Sun NXT',
    short: 'Sun NXT',
    search: (title) => `https://www.sunnxt.com/search?q=${encodeURIComponent(title)}`,
  },
}

export const ACCESS_LABEL: Record<WatchAccess, string> = {
  subscription: 'Subscription',
  'with-ads': 'Free with ads',
}

export function youtubeWatchUrl(movie: Pick<Movie, 'title' | 'trailerId'>): string {
  if (movie.trailerId) return `https://www.youtube.com/watch?v=${movie.trailerId}`
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${movie.title} official trailer`,
  )}`
}

export function youtubeEmbedUrl(trailerId: string): string {
  return `https://www.youtube-nocookie.com/embed/${trailerId}`
}

/** Official trailer still. hqdefault is 4:3 with bars; a 16:9 frame crops those bars away. */
export function youtubeThumbnailUrl(trailerId: string): string {
  return `https://i.ytimg.com/vi/${trailerId}/hqdefault.jpg`
}

export const AVAILABILITY_NOTE =
  'India and the United States were each checked in December 2026. Apps change their libraries, so each button opens that platform’s own search rather than a link that can go dead.'
