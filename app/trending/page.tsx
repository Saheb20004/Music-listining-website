'use client'

import { useState } from 'react'
import { tracks, formatPlays } from '../lib/data'
import TrackCard from '../components/TrackCard'
import { TrendingUp, Flame } from 'lucide-react'

const sortedByPlays = [...tracks].sort((a, b) => b.plays - a.plays)

export default function TrendingPage() {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('today')

  // Simulate different data for different periods
  const getPeriodTracks = () => {
    switch (period) {
      case 'today': return sortedByPlays
      case 'week': return [...sortedByPlays].reverse().slice(0, 10)
      case 'month': return sortedByPlays.slice(0, 8)
      default: return sortedByPlays
    }
  }

  const periodTracks = getPeriodTracks()
  const maxPlays = Math.max(...periodTracks.map(t => t.plays))

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 px-6 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-[#E8FF47]/10 flex items-center justify-center">
            <TrendingUp size={18} className="text-[#E8FF47]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Trending</h1>
        </div>
        <div className="flex gap-1">
          {(['today', 'week', 'month'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all capitalize ${
                period === p
                  ? 'bg-[#E8FF47] text-black'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {p === 'today' ? 'Today' : p === 'week' ? 'This Week' : 'This Month'}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 lg:px-8 py-6">
        {/* Top 3 Spotlight */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {periodTracks.slice(0, 3).map((track, i) => (
            <div
              key={track.id}
              className="relative rounded-2xl overflow-hidden cursor-pointer group"
              style={{ paddingTop: i === 0 ? '0' : i === 1 ? '24px' : '48px' }}
            >
              <div className={`relative rounded-2xl overflow-hidden ${i === 0 ? 'h-52' : i === 1 ? 'h-44' : 'h-36'}`}>
                <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur flex items-center justify-center">
                  <span className={`text-xs font-bold ${i === 0 ? 'text-[#E8FF47]' : 'text-white'}`}>#{i + 1}</span>
                </div>
                {i === 0 && <Flame size={14} className="absolute top-2 right-2 text-[#E8FF47]" />}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold text-xs truncate">{track.title}</p>
                  <p className="text-white/60 text-[10px] truncate">{track.artist}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Chart */}
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-lg font-bold text-white">Full Chart</h2>
          <span className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full">{periodTracks.length} tracks</span>
        </div>

        <div className="space-y-1">
          {periodTracks.map((track, i) => (
            <div key={track.id} className="group">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <TrackCard track={track} index={i + 1} queue={periodTracks} showIndex />
                </div>
                {/* Play bar */}
                <div className="hidden lg:block w-32 h-1.5 bg-white/5 rounded-full overflow-hidden flex-shrink-0 mr-3">
                  <div
                    className="h-full bg-gradient-to-r from-[#E8FF47] to-[#B8D400] rounded-full"
                    style={{ width: `${(track.plays / maxPlays) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
