import { useMemo, useState, type ReactNode } from 'react'
import { SavedContext, type SavedValue } from './saved-context'
import { readSaved, writeSaved } from './storage'

export function SavedProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => readSaved())

  const value = useMemo<SavedValue>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle: (id) => {
        setIds((current) => {
          const next = current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id]
          writeSaved(next)
          return next
        })
      },
    }),
    [ids],
  )

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}
