import type { Genre, Mood } from '../types'

export const GENRE_COPY: Record<Genre, string> = {
  Action: 'Chases, armies, and set pieces big enough to fill a balcony. The Indian ones usually smuggle a friendship or a grudge under the explosions.',
  Biopic: 'A real life, shaped into a film. These stay close to a person or a case, and they still choose what to leave out.',
  Comedy: 'Jokes with a point of view. Some of these are loud, some are a raised eyebrow in a family kitchen.',
  Crime: 'The deed is only the start. The interesting part is who the town, the police, or the family decide to protect.',
  Drama: 'People under pressure, given enough time to change their mind. Most of this shelf lives here, even when it also sings or fights.',
  Horror: 'A legend that will not stay in the story. Here it shares the town with jokes, because fear in these films is rarely alone.',
  Musical: 'The song is part of the plot, not a break from it. A verse can do the work of a confession.',
  Mystery: 'Something is missing, or someone is lying about what they saw. The pleasure is the second viewing.',
  Period: 'Courts, empires, and rooms where power already has a costume. History is the set; the argument is still personal.',
  Romance: 'Love stories that take the long way. Letters, wrong trains, and the years between the first look and the last one.',
  Sports: 'A field, a mat, or a rink, and the life that happens off it. Winning is the last scene, not the only one.',
  Thriller: 'A clock, a cover story, and a person who cannot walk away. These are built to be watched through your fingers.',
}

export const MOODS: { id: Mood; label: string; blurb: string }[] = [
  {
    id: 'feel-good',
    label: 'Feel-good',
    blurb: 'Films that leave the room lighter than they found it.',
  },
  {
    id: 'edge',
    label: 'After dark',
    blurb: 'Thrillers, crimes, and stories that do not tidy themselves up.',
  },
  {
    id: 'epic',
    label: 'Epic scale',
    blurb: 'Kingdoms, spy universes, and images made for a big screen.',
  },
  {
    id: 'heart',
    label: 'From the heart',
    blurb: 'Friendships, families, and romances that take their time.',
  },
  {
    id: 'true',
    label: 'Drawn from life',
    blurb: 'Inspired by a person, a case, or a fight that actually happened.',
  },
]
