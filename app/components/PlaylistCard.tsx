'use client'

import Image from 'next/image'
import { Play, Music } from 'lucide-react'
import { Playlist } from '../types'
import { usePlayer } from '../hooks/usePlayer'

interface PlaylistCardProps {
  playlist: Playlist
  size?: 'sm' | 'md' | 'lg'
}

export default function PlaylistCard({ playlist, size = 'md' }: PlaylistCardProps) {
  const { playTrack } = usePlayer()

  const sizes = {
    sm: { card: 'w-36', img: 'h-36', title: 'text-xs', sub: 'text-[10px]' },
    md: { card: 'w-44', img: 'h-44', title: 'text-sm', sub: 'text-xs' },
    lg: { card: 'w-56', img: 'h-56', title: 'text-base', sub: 'text-sm' },
  }
  const s = sizes[size]

  return (
    <div
      className={`group flex-shrink-0 ${s.card} cursor-pointer`}
      onClick={() => playlist.tracks[0] && playTrack(playlist.tracks[0], playlist.tracks)}
    >
      <div className={`relative ${s.img} rounded-xl overflow-hidden mb-3`}>
        {playlist.coverUrl ? (
          <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center">
            <Music size={40} className="text-white/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <button className="absolute bottom-3 right-3 w-10 h-10 bg-[#E8FF47] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110 shadow-lg">
          <Play size={10} className="text-black fill-black ml-0.5" />
        </button>
      </div>
      <p className={`${s.title} font-semibold text-white truncate`}>{playlist.name}</p>
      <p className={`${s.sub} text-white/40 truncate mt-0.5`}>{playlist.tracks.length} tracks</p>
    </div>
  )
}
