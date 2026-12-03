export type Genre =
  | 'Action'
  | 'Biopic'
  | 'Comedy'
  | 'Crime'
  | 'Drama'
  | 'Horror'
  | 'Musical'
  | 'Mystery'
  | 'Period'
  | 'Romance'
  | 'Sports'
  | 'Thriller'

export type Language = 'Hindi' | 'Tamil' | 'Telugu' | 'Kannada' | 'Malayalam' | 'English'

export type Mood = 'feel-good' | 'edge' | 'epic' | 'heart' | 'true'

export type PlatformId =
  | 'netflix'
  | 'prime'
  | 'jiohotstar'
  | 'zee5'
  | 'sonyliv'
  | 'mxplayer'
  | 'hulu'
  | 'fubo'
  | 'sunnxt'

export type WatchAccess = 'subscription' | 'with-ads'

export interface WatchOffer {
  platform: PlatformId
  access: WatchAccess
}

export interface Movie {
  id: string
  title: string
  year: number
  /** Minutes. Omitted when a film is dated but no runtime has been published. */
  runtime?: number
  language: Language
  genres: Genre[]
  mood: Mood
  director: string
  cast: string[]
  tagline: string
  synopsis: string
  palette: [string, string]
  /** Official YouTube video id, when one was confirmed. */
  trailerId?: string
  trailerKind?: 'trailer' | 'teaser'
  /** India offers checked on JustWatch in December 2026. The movies filter uses this list. */
  watch: WatchOffer[]
  /** JustWatch India page used to check offers in December 2026. */
  justwatch: string
  /** Cinema date for a film that has not opened yet, e.g. "24 December 2026". */
  opens?: string
}

export interface Suggestion {
  movie: Movie
  score: number
  reasons: string[]
}
