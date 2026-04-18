'use client'

import { usePlayer } from '../hooks/usePlayer'
import { formatDuration } from '../lib/data'
import {
  Play, Pause, SkipBack, SkipForward, Shuffle,
  Repeat, Repeat1, Volume2, VolumeX, Heart, ListMusic
} from 'lucide-react'
import Image from 'next/image'

function WaveformIcon() {
  return (
    <div className="flex items-end gap-[2px] h-4">
      {[1,2,3,4,5].map(i => (
        <div key={i} className="waveform-bar" style={{ height: '100%' }} />
      ))}
    </div>
  )
}

export default function Player() {
  const {
    currentTrack, isPlaying, volume, progress, duration,
    shuffle, repeat,
    togglePlay, nextTrack, prevTrack, setVolume, seek,
    toggleShuffle, toggleRepeat
  } = usePlayer()

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 h-20 bg-[#111] border-t border-white/5 flex items-center justify-center lg:pl-60">
        <p className="text-white/30 text-sm tracking-wide">Pick a track to start listening</p>
      </div>
    )
  }

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111]/95 backdrop-blur-xl border-t border-white/5 lg:pl-60"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex items-center h-20 px-4 lg:px-6 gap-4">

        {/* Track Info */}
        <div className="flex items-center gap-3 w-64 min-w-0">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              fill
              className={`object-cover ${isPlaying ? 'vinyl-spin' : ''}`}
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate text-white">{currentTrack.title}</p>
            <p className="text-xs text-white/50 truncate">{currentTrack.artist}</p>
          </div>
          {isPlaying && (
            <div className="ml-1">
              <WaveformIcon />
            </div>
          )}
          <button className="ml-auto text-white/40 hover:text-[#E8FF47] transition-colors flex-shrink-0">
            <Heart size={16} className={currentTrack.liked ? 'fill-[#E8FF47] text-[#E8FF47]' : ''} />
          </button>
        </div>

        {/* Controls + Progress */}
        <div className="flex-1 flex flex-col items-center gap-1 max-w-xl mx-auto">
          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleShuffle}
              className={`transition-colors ${shuffle ? 'text-[#E8FF47]' : 'text-white/40 hover:text-white'}`}
            >
              <Shuffle size={15} />
            </button>
            <button onClick={prevTrack} className="text-white/60 hover:text-white transition-colors">
              <SkipBack size={18} />
            </button>
            <button
              onClick={togglePlay}
              className="w-9 h-9 rounded-full bg-[#E8FF47] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            >
              {isPlaying
                ? <Pause size={15} className="text-black fill-black" />
                : <Play size={15} className="text-black fill-black ml-0.5" />
              }
            </button>
            <button onClick={nextTrack} className="text-white/60 hover:text-white transition-colors">
              <SkipForward size={18} />
            </button>
            <button
              onClick={toggleRepeat}
              className={`transition-colors ${repeat !== 'none' ? 'text-[#E8FF47]' : 'text-white/40 hover:text-white'}`}
            >
              {repeat === 'one' ? <Repeat1 size={15} /> : <Repeat size={15} />}
            </button>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-[10px] text-white/40 w-7 text-right flex-shrink-0">
              {formatDuration(progress)}
            </span>
            <div className="flex-1 relative h-1 bg-white/10 rounded-full group cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const ratio = (e.clientX - rect.left) / rect.width
                seek(Math.round(ratio * duration))
              }}
            >
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#E8FF47] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${progressPercent}% - 6px)` }}
              />
            </div>
            <span className="text-[10px] text-white/40 w-7 flex-shrink-0">
              {formatDuration(duration)}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden lg:flex items-center gap-2 w-36 justify-end">
          <button className="text-white/40 hover:text-white transition-colors">
            {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={e => setVolume(parseFloat(e.target.value))}
            className="volume-slider w-20"
            style={{
              background: `linear-gradient(to right, #E8FF47 ${volume * 100}%, #2F2F2F ${volume * 100}%)`
            }}
          />
          <button className="text-white/40 hover:text-white transition-colors ml-1">
            <ListMusic size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
