'use client'

import Image from 'next/image'
import { Artist } from '../types'
import { formatFollowers } from '../lib/data'

interface ArtistCardProps {
  artist: Artist
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="group flex-shrink-0 w-36 cursor-pointer text-center">
      <div className="relative w-36 h-36 rounded-full overflow-hidden mb-3 mx-auto">
        <Image
          src={artist.imageUrl}
          alt={artist.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-[#E8FF47] transition-colors" />
      </div>
      <p className="text-sm font-semibold text-white truncate">{artist.name}</p>
      <p className="text-xs text-white/40 mt-0.5">{formatFollowers(artist.followers)} followers</p>
    </div>
  )
}
