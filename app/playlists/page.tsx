'use client'

import { useState } from 'react'
import { playlists } from '../lib/data'
import TrackCard from '../components/TrackCard'
import { Play, Shuffle, ListMusic } from 'lucide-react'
import { usePlayer } from '../hooks/usePlayer'

export default function PlaylistsPage() {
  const [selected, setSelected] = useState(playlists[0])
  const { playTrack } = usePlayer()

  return (
    <div className="min-h-full flex flex-col lg:flex-row h-full">
      {/* Playlist Sidebar */}
      <div className="lg:w-64 lg:border-r border-white/5 flex-shrink-0">
        <div className="sticky top-0 bg-[#0A0A0A]/90 backdrop-blur-xl px-4 pt-6 pb-4 border-b border-white/5">
          <h1 className="text-xl font-bold text-white">Playlists</h1>
        </div>
        <div className="p-3 space-y-1">
          {playlists.map(pl => (
            <button
              key={pl.id}
              onClick={() => setSelected(pl)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                selected.id === pl.id ? 'bg-white/8' : 'hover:bg-white/5'
              }`}
            >
              <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 relative">
                <img src={pl.coverUrl} alt={pl.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-medium truncate ${selected.id === pl.id ? 'text-[#E8FF47]' : 'text-white'}`}>
                  {pl.name}
                </p>
                <p className="text-xs text-white/40 truncate">{pl.tracks.length} tracks</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Playlist Detail */}
      <div className="flex-1 overflow-y-auto">
        {/* Cover + Info */}
        <div className="relative h-64 overflow-hidden">
          <img src={selected.coverUrl} alt={selected.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#0A0A0A]" />
          <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 flex items-end gap-4">
            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 shadow-2xl">
              <img src={selected.coverUrl} alt={selected.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-widest mb-1">Playlist</p>
              <h2 className="text-3xl font-bold text-white">{selected.name}</h2>
              <p className="text-white/50 text-sm mt-1">{selected.description}</p>
              <p className="text-white/30 text-xs mt-0.5">{selected.tracks.length} tracks</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-4 lg:px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => selected.tracks[0] && playTrack(selected.tracks[0], selected.tracks)}
            className="flex items-center gap-2 bg-[#E8FF47] hover:bg-[#D4E830] text-black font-semibold px-6 py-2.5 rounded-full transition-all hover:scale-105"
          >
            <Play size={16} className="fill-black" />
            Play
          </button>
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-4 py-2.5 rounded-full transition-all text-sm">
            <Shuffle size={15} />
            Shuffle
          </button>
        </div>

        {/* Tracks */}
        <div className="px-4 lg:px-6 pb-8 space-y-1">
          {selected.tracks.map((track, i) => (
            <TrackCard key={track.id} track={track} index={i + 1} queue={selected.tracks} showIndex />
          ))}
        </div>
      </div>
    </div>
  )
}
