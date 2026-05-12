'use client'

import React, { createContext, useContext } from 'react'
import { useAppState } from '@/hooks/useAppState'

type AppContextType = ReturnType<typeof useAppState>

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const appState = useAppState()

  return <AppContext.Provider value={appState}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
