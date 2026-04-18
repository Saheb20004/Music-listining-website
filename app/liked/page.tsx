'use client'

import { useState } from 'react'
import { tracks } from '../lib/data'
import TrackCard from '../components/TrackCard'
import { Heart, Play, Shuffle } from 'lucide-react'
import { usePlayer } from '../hooks/usePlayer'

export default function LikedPage() {
  const likedTracks = tracks.filter(t => t.liked)
  const { playTrack } = usePlayer()

  return (
    <div className="min-h-full">
      {/* Hero Header */}
      <div className="relative h-56 overflow-hidden">
        {/* Mosaic background */}
        <div className="absolute inset-0 grid grid-cols-4 gap-0.5 opacity-30">
          {likedTracks.map(t => (
            <img key={t.id} src={t.coverUrl} alt="" className="object-cover w-full h-full" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#4A1973]/60 via-[#1A0A2E]/80 to-[#0A0A0A]" />
        <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-8 pb-6 flex items-end gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E8FF47] to-[#4ADE80] flex items-center justify-center flex-shrink-0 shadow-2xl">
            <Heart size={32} className="text-black fill-black" />
          </div>
          <div>
            <p className="text-xs text-white/50 uppercase tracking-widest mb-1">Playlist</p>
            <h1 className="text-3xl font-bold text-white tracking-tight">Liked Songs</h1>
            <p className="text-white/50 text-sm mt-1">{likedTracks.length} songs</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 lg:px-8 py-4 flex items-center gap-3">
        <button
          onClick={() => likedTracks[0] && playTrack(likedTracks[0], likedTracks)}
          className="flex items-center gap-2 bg-[#E8FF47] hover:bg-[#D4E830] text-black font-semibold px-6 py-2.5 rounded-full transition-all hover:scale-105"
        >
          <Play size={16} className="fill-black" />
          Play All
        </button>
        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-4 py-2.5 rounded-full transition-all text-sm">
          <Shuffle size={15} />
          Shuffle
        </button>
      </div>

      {/* Track List */}
      <div className="px-4 lg:px-8 pb-8 space-y-1">
        {likedTracks.map((track, i) => (
          <TrackCard key={track.id} track={track} index={i + 1} queue={likedTracks} showIndex />
        ))}
      </div>
    </div>
  )
}
