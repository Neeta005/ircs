'use client'

import { Loader2 } from 'lucide-react'

interface LoadingScreenProps {
  title?: string
  message?: string
}

export function LoadingScreen({ title = 'Loading', message = 'Please wait...' }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-[#F4F5FA] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[#C41E3A]/10">
          <Loader2 className="w-8 h-8 text-[#C41E3A] animate-spin" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2 className="w-8 h-8 animate-spin text-[#C41E3A]" />
    </div>
  )
}

export function InlineLoader() {
  return <Loader2 className="w-4 h-4 inline animate-spin" />
}
