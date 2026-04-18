'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { Album } from '../types'
import { usePlayer } from '../hooks/usePlayer'

interface AlbumCardProps {
  album: Album
  size?: 'sm' | 'md' | 'lg'
}

export default function AlbumCard({ album, size = 'md' }: AlbumCardProps) {
  const { playTrack } = usePlayer()

  const sizes = {
    sm: { card: 'w-36', img: 'h-36', title: 'text-xs', sub: 'text-[10px]', btn: 8 },
    md: { card: 'w-44', img: 'h-44', title: 'text-sm', sub: 'text-xs', btn: 10 },
    lg: { card: 'w-56', img: 'h-56', title: 'text-base', sub: 'text-sm', btn: 12 },
  }

  const s = sizes[size]

  return (
    <div className={`group flex-shrink-0 ${s.card} cursor-pointer`}
      onClick={() => album.tracks[0] && playTrack(album.tracks[0], album.tracks)}>
      <div className={`relative ${s.img} rounded-xl overflow-hidden mb-3`}>
        <Image src={album.coverUrl} alt={album.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <button className="absolute bottom-3 right-3 w-10 h-10 bg-[#E8FF47] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110 shadow-lg">
          <Play size={s.btn} className="text-black fill-black ml-0.5" />
        </button>
      </div>
      <p className={`${s.title} font-semibold text-white truncate`}>{album.title}</p>
      <p className={`${s.sub} text-white/50 truncate mt-0.5`}>{album.artist} · {album.year}</p>
    </div>
  )
}
