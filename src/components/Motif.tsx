import type { Genre } from '../types'

export function Motif({ genre }: { genre: Genre }) {
  const common = {
    viewBox: '0 0 80 80',
    className: 'motif',
    'aria-hidden': true as const,
  }
  if (genre === 'Sports') {
    return (
      <svg {...common}>
        <circle cx="40" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M40 18v44M18 40h44M24 24l32 32M56 24L24 56" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  }
  if (genre === 'Romance') {
    return (
      <svg {...common}>
        <path
          d="M40 62s-22-13-22-28a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 15-22 28-22 28z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
    )
  }
  if (genre === 'Musical') {
    return (
      <svg {...common}>
        <path d="M34 58V22l28-6v34" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="28" cy="58" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="56" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    )
  }
  if (genre === 'Thriller' || genre === 'Mystery' || genre === 'Crime' || genre === 'Horror') {
    return (
      <svg {...common}>
        <path d="M18 46c8-18 36-18 44 0" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="30" cy="46" r="4" fill="currentColor" />
        <circle cx="50" cy="46" r="4" fill="currentColor" />
        <path d="M28 58h24" stroke="currentColor" strokeWidth="3" />
      </svg>
    )
  }
  if (genre === 'Period' || genre === 'Action') {
    return (
      <svg {...common}>
        <path d="M40 12l6 16h16l-12 10 5 16-15-10-15 10 5-16-12-10h16z" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="18" y="16" width="44" height="48" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M28 16v48M52 16v48M18 28h44M18 52h44" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
