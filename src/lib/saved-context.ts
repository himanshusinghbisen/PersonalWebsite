import { createContext } from 'react'

export interface SavedValue {
  ids: string[]
  has: (id: string) => boolean
  toggle: (id: string) => void
}

export const SavedContext = createContext<SavedValue | null>(null)
