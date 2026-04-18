import type { Metadata } from 'next'
import './globals.css'
import { PlayerProvider } from './hooks/usePlayer'
import Sidebar from './components/Sidebar'
import Player from './components/Player'

export const metadata: Metadata = {
  title: 'SoundWave — Music for the Soul',
  description: 'Your premium music streaming experience',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0A0A0A] text-white min-h-screen">
        <PlayerProvider>
          <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-32 lg:pb-28">
              {children}
            </main>
          </div>

          {/* Player Bar (fixed bottom) */}
          <Player />
        </PlayerProvider>
      </body>
    </html>
  )
}
