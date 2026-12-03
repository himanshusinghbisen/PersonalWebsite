import type { Movie } from '../types'

/**
 * Films pinned to the home page in December 2026.
 * Trending titles are already out. Upcoming titles have a cinema date and no streaming offer.
 * Offers were read from JustWatch India. Trailer ids are official YouTube uploads.
 */
export const TRENDING_IDS = [
  'dhurandhar',
  'dhurandhar-the-revenge',
  'ramayana-part-1',
  'drishyam-3',
] as const

export const UPCOMING_IDS = ['king', 'eetha', 'avengers-doomsday'] as const

export const nowPlaying: Movie[] = [
  {
    id: 'drishyam-3',
    title: 'Drishyam 3',
    year: 2026,
    runtime: 148,
    language: 'Hindi',
    genres: ['Crime', 'Thriller', 'Mystery'],
    mood: 'edge',
    director: 'Abhishek Pathak',
    cast: ['Ajay Devgn', 'Tabu', 'Shriya Saran', 'Jaideep Ahlawat'],
    tagline: 'The last Hindi chapter, released as Drishyam: The Conclusion.',
    synopsis:
      'Vijay Salgaonkar has lived with one buried case for years, and a new crime-branch officer arrives ready to open it again. Abhishek Pathak directs this closing instalment, with Ajay Devgn, Tabu, and Shriya Saran back in the family and Jaideep Ahlawat across the table. It opened in cinemas on 2 October 2026. The pleasure is still the cover story, not the chase.',
    palette: ['#10261c', '#d6c4a1'],
    trailerId: 'BSZZwBaNQAA',
    trailerKind: 'trailer',
    watch: [{ platform: 'netflix', access: 'subscription' }],
    justwatch: 'https://www.justwatch.com/in/movie/drishyam-the-conclusion',
  },
  {
    id: 'king',
    title: 'King',
    year: 2026,
    language: 'Hindi',
    genres: ['Action', 'Thriller'],
    mood: 'edge',
    director: 'Siddharth Anand',
    cast: ['Shah Rukh Khan', 'Suhana Khan', 'Deepika Padukone', 'Abhishek Bachchan'],
    tagline: 'A mentor, a new partner, and a Christmas Eve release.',
    synopsis:
      'Shah Rukh Khan teams with Pathaan director Siddharth Anand for a story about a mentor and a younger partner pushed into the same dangerous job. Suhana Khan makes her theatrical debut beside him. Deepika Padukone and Abhishek Bachchan are in the cast. King is booked for cinemas on 24 December 2026, and no India streaming app has it yet. The pinned YouTube film is Red Chillies’ official title reveal.',
    palette: ['#1a1208', '#e6b15a'],
    trailerId: 'Uu2QK9Z9X5E',
    trailerKind: 'teaser',
    watch: [],
    justwatch: 'https://www.justwatch.com/in/movie/king-2026',
    opens: '24 December 2026',
  },
  {
    id: 'eetha',
    title: 'Eetha',
    year: 2026,
    runtime: 165,
    language: 'Hindi',
    genres: ['Biopic', 'Drama', 'Musical'],
    mood: 'true',
    director: 'Laxman Utekar',
    cast: ['Shraddha Kapoor', 'Randeep Hooda', 'Mohammed Zeeshan Ayyub'],
    tagline: 'A lavani star, based on Vithabai Narayangaonkar.',
    synopsis:
      'Shraddha Kapoor plays a tamasha and lavani performer drawn from Vithabai Narayangaonkar, who built a stage name out of a hard beginning in Maharashtra. Laxman Utekar directs, with Randeep Hooda and Mohammed Zeeshan Ayyub beside her. Eetha opens in cinemas on 4 December 2026. A streaming app will be listed here only after one actually carries the film.',
    palette: ['#6b1d3a', '#f0c36a'],
    trailerId: 'nCa4BGy3MJ8',
    trailerKind: 'trailer',
    watch: [],
    justwatch: 'https://www.justwatch.com/in/movie/eetha',
    opens: '4 December 2026',
  },
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    year: 2026,
    language: 'English',
    genres: ['Action'],
    mood: 'epic',
    director: 'Anthony Russo and Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans'],
    tagline: 'Doctor Doom, on Indian screens a day before America.',
    synopsis:
      'Marvel’s Avengers: Doomsday puts Robert Downey Jr. in front of the heroes as Doctor Doom, with Chris Evans back as Steve Rogers and the Russo brothers directing. It is a Hollywood film, listed because it opens in Indian cinemas on 17 December 2026, one day before the United States. It is not an Indian production, and no India streaming offer exists before release.',
    palette: ['#0b1c33', '#c4a35a'],
    trailerId: 'irVNGjRFZGk',
    trailerKind: 'trailer',
    watch: [],
    justwatch: 'https://www.justwatch.com/in/search?q=Avengers%20Doomsday',
    opens: '17 December 2026',
  },
]
