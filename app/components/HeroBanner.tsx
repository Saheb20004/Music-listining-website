'use client'

import Image from 'next/image'
import { Play, Heart, MoreHorizontal } from 'lucide-react'
import { Track } from '../types'
import { usePlayer } from '../hooks/usePlayer'
import { formatDuration, formatPlays } from '../lib/data'

interface HeroBannerProps {
  track: Track
  queue: Track[]
}

export default function HeroBanner({ track, queue }: HeroBannerProps) {
  const { playTrack, currentTrack, isPlaying, togglePlay } = usePlayer()
  const isActive = currentTrack?.id === track.id

  const handlePlay = () => {
    if (isActive) togglePlay()
    else playTrack(track, queue)
  }

  return (
    <div className="relative w-full h-72 lg:h-96 overflow-hidden rounded-2xl">
      {/* Background */}
      <Image
        src={track.coverUrl}
        alt={track.title}
        fill
        className="object-cover scale-110"
        priority
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-10">
        <div className="max-w-lg">
          <span className="genre-badge text-xs px-3 py-1 rounded-full font-semibold inline-block mb-3">
            Featured Track
          </span>
          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-1 leading-tight tracking-tight">
            {track.title}
          </h1>
          <p className="text-white/70 text-base lg:text-lg mb-1">{track.artist}</p>
          <p className="text-white/40 text-sm mb-6">
            {track.album} · {formatDuration(track.duration)} · {formatPlays(track.plays)} plays
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 bg-[#E8FF47] hover:bg-[#D4E830] text-black font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95"
            >
              {isActive && isPlaying ? (
                <>
                  <span className="w-4 h-4 flex items-end gap-[2px]">
                    {[1,2,3].map(i => <span key={i} className="waveform-bar" style={{width:'2px',height:'100%'}} />)}
                  </span>
                  Now Playing
                </>
              ) : (
                <>
                  <Play size={16} className="fill-black" />
                  Play Now
                </>
              )}
            </button>
            <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#E8FF47] hover:border-[#E8FF47]/50 transition-all">
              <Heart size={18} className={track.liked ? 'fill-[#E8FF47] text-[#E8FF47]' : ''} />
            </button>
            <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
