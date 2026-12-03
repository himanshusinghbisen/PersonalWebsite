import { useContext } from 'react'
import { SavedContext, type SavedValue } from './saved-context'

export function useSaved(): SavedValue {
  const value = useContext(SavedContext)
  if (!value) throw new Error('useSaved must be used inside SavedProvider')
  return value
}
