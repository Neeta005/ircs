'use client'

import { AppProvider } from '@/components/AppProvider'
import { AppRouter } from '@/components/AppRouter'

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
