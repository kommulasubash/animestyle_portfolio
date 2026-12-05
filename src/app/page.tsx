'use client'

import dynamic from 'next/dynamic'

import { UIOverlay } from '@/ui/UIOverlay'

// Dynamically import 3D Canvas with SSR disabled
const GameCanvas = dynamic(
  () => import('@/components/GameCanvas').then((mod) => mod.GameCanvas),
  { 
    ssr: false,
    loading: () => null
  }
)

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-[#0a0f1a]">
      <GameCanvas />

      <UIOverlay />
    </main>
  )
}
