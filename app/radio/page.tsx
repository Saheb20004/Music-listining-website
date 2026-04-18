'use client'

import { useState } from 'react'
import { tracks, artists } from '../lib/data'
import TrackCard from '../components/TrackCard'
import { Radio, Wifi } from 'lucide-react'
import { usePlayer } from '../hooks/usePlayer'

const stations = [
  { id: 's1', name: 'Synthwave FM', genre: 'Synthwave', listeners: 12847, color: 'from-purple-900 to-indigo-800', img: 'https://picsum.photos/seed/radio1/200/200' },
  { id: 's2', name: 'Indie Pulse', genre: 'Indie Pop', listeners: 8234, color: 'from-rose-900 to-pink-800', img: 'https://picsum.photos/seed/radio2/200/200' },
  { id: 's3', name: 'Chill Zone', genre: 'Chillwave', listeners: 21394, color: 'from-teal-900 to-cyan-800', img: 'https://picsum.photos/seed/radio3/200/200' },
  { id: 's4', name: 'Deep Space', genre: 'Ambient', listeners: 5891, color: 'from-slate-900 to-gray-800', img: 'https://picsum.photos/seed/radio4/200/200' },
  { id: 's5', name: 'Voltage Drop', genre: 'Electronic', listeners: 18723, color: 'from-blue-900 to-violet-800', img: 'https://picsum.photos/seed/radio5/200/200' },
  { id: 's6', name: 'Golden Hour', genre: 'Lo-fi', listeners: 34218, color: 'from-amber-900 to-yellow-800', img: 'https://picsum.photos/seed/radio6/200/200' },
]

export default function RadioPage() {
  const [activeStation, setActiveStation] = useState<string | null>(null)
  const { playTrack } = usePlayer()

  const handleStation = (stationId: string, genre: string) => {
    setActiveStation(stationId)
    const genreTracks = tracks.filter(t => t.genre === genre)
    const fallback = tracks
    const queue = genreTracks.length > 0 ? genreTracks : fallback
    playTrack(queue[0], queue)
  }

  return (
    <div className="min-h-full">
      <div className="sticky top-0 z-30 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 px-6 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#E8FF47]/10 flex items-center justify-center">
            <Radio size={18} className="text-[#E8FF47]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Radio</h1>
        </div>
        <p className="text-white/40 text-sm pl-12">Live genre stations, always on</p>
      </div>

      <div className="px-4 lg:px-8 py-6 space-y-8">
        {/* Live Stations */}
        <section>
          <h2 className="text-lg font-bold text-white mb-4">Live Stations</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
            {stations.map(station => (
              <button
                key={station.id}
                onClick={() => handleStation(station.id, station.genre)}
                className={`group relative h-36 rounded-2xl overflow-hidden bg-gradient-to-br ${station.color} hover:scale-[1.02] transition-all text-left`}
              >
                <img src={station.img} alt={station.name} className="absolute right-0 bottom-0 w-24 h-24 object-cover opacity-30 rounded-tl-2xl group-hover:opacity-50 transition-opacity" />
                {activeStation === station.id && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#E8FF47] rounded-full px-2 py-0.5">
                    <Wifi size={10} className="text-black" />
                    <span className="text-[10px] font-bold text-black">LIVE</span>
                  </div>
                )}
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <p className="text-white font-bold text-sm">{station.name}</p>
                  <p className="text-white/50 text-xs">{station.genre}</p>
                  <p className="text-white/30 text-[10px] mt-1">{station.listeners.toLocaleString()} listeners</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Artist Radio */}
        <section>
          <h2 className="text-lg font-bold text-white mb-4">Artist Radio</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {artists.map(artist => (
              <button
                key={artist.id}
                onClick={() => {
                  const artistTracks = tracks.filter(t => t.artist === artist.name)
                  if (artistTracks.length > 0) playTrack(artistTracks[0], artistTracks)
                }}
                className="group flex-shrink-0 w-28 text-center"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-2 relative">
                  <img src={artist.imageUrl} alt={artist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-[#E8FF47] transition-colors" />
                </div>
                <p className="text-xs font-semibold text-white truncate">{artist.name}</p>
                <p className="text-[10px] text-white/40">Radio</p>
              </button>
            ))}
          </div>
        </section>

        {/* Recommended Tracks */}
        <section>
          <h2 className="text-lg font-bold text-white mb-4">On Air Now</h2>
          <div className="space-y-1">
            {tracks.slice(0, 8).map((track, i) => (
              <TrackCard key={track.id} track={track} index={i + 1} queue={tracks} showIndex />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
