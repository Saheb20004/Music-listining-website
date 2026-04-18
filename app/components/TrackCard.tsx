'use client'

import Image from 'next/image'
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react'
import { Track } from '../types'
import { usePlayer } from '../hooks/usePlayer'
import { formatDuration, formatPlays } from '../lib/data'

interface TrackCardProps {
  track: Track
  index?: number
  queue?: Track[]
  showIndex?: boolean
  showAlbum?: boolean
}

export default function TrackCard({ track, index, queue, showIndex = false, showAlbum = true }: TrackCardProps) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer()
  const isActive = currentTrack?.id === track.id
  const isCurrentlyPlaying = isActive && isPlaying

  const handlePlay = () => {
    if (isActive) {
      togglePlay()
    } else {
      playTrack(track, queue)
    }
  }

  return (
    <div
      className={`track-row group flex items-center gap-4 px-3 py-2.5 rounded-xl cursor-pointer ${
        isActive ? 'bg-white/5' : ''
      }`}
      onClick={handlePlay}
    >
      {/* Index or Playing indicator */}
      {showIndex && (
        <div className="w-6 text-center flex-shrink-0">
          {isActive ? (
            <div className="flex items-end justify-center gap-[2px] h-4">
              {isCurrentlyPlaying ? (
                [1,2,3].map(i => (
                  <div key={i} className="waveform-bar" style={{ width: '2px', height: '100%' }} />
                ))
              ) : (
                <span className="text-[#E8FF47] text-sm">▶</span>
              )}
            </div>
          ) : (
            <span className="text-white/30 text-sm group-hover:hidden">{index}</span>
          )}
          {!isActive && (
            <Play size={14} className="text-white hidden group-hover:block mx-auto fill-white" />
          )}
        </div>
      )}

      {/* Cover */}
      <div className="relative w-11 h-11 rounded-lg overflow-hidden flex-shrink-0">
        <Image src={track.coverUrl} alt={track.title} fill className="object-cover" />
        {!showIndex && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            {isCurrentlyPlaying
              ? <Pause size={16} className="text-white fill-white" />
              : <Play size={16} className="text-white fill-white ml-0.5" />
            }
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isActive ? 'text-[#E8FF47]' : 'text-white'}`}>
          {track.title}
        </p>
        <p className="text-xs text-white/50 truncate">
          {track.artist}{showAlbum ? ` · ${track.album}` : ''}
        </p>
      </div>

      {/* Genre */}
      <div className="hidden md:block">
        <span className="genre-badge text-[10px] px-2 py-0.5 rounded-full font-medium">
          {track.genre}
        </span>
      </div>

      {/* Plays */}
      <div className="hidden lg:block w-16 text-right">
        <span className="text-xs text-white/30">{formatPlays(track.plays)}</span>
      </div>

      {/* Duration + actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={e => { e.stopPropagation() }}
          className="text-white/0 group-hover:text-white/40 hover:!text-[#E8FF47] transition-colors"
        >
          <Heart size={15} className={track.liked ? 'fill-[#E8FF47] text-[#E8FF47] !opacity-100' : ''} />
        </button>
        <span className="text-xs text-white/40 w-8 text-right">{formatDuration(track.duration)}</span>
        <button
          onClick={e => { e.stopPropagation() }}
          className="text-white/0 group-hover:text-white/40 hover:!text-white transition-colors"
        >
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  )
}
