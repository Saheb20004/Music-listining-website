'use client'

import { useState } from 'react'
import { tracks, albums, artists, playlists, genres } from './lib/data'
import HeroBanner from './components/HeroBanner'
import TrackCard from './components/TrackCard'
import AlbumCard from './components/AlbumCard'
import ArtistCard from './components/ArtistCard'
import PlaylistCard from './components/PlaylistCard'
import SectionHeader from './components/SectionHeader'
import { Bell, ChevronDown } from 'lucide-react'

export default function HomePage() {
  const [activeGenre, setActiveGenre] = useState('All')

  const filteredTracks = activeGenre === 'All'
    ? tracks
    : tracks.filter(t => t.genre === activeGenre)

  const featuredTrack = tracks[4] // Beneath the Stars

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="min-h-full">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-white/40 text-xs">{greeting()}</p>
          <h1 className="text-lg font-bold text-white tracking-tight leading-tight">Discover Music</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <Bell size={16} className="text-white/60" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E8FF47] rounded-full" />
          </button>
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 transition-colors">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#E8FF47] to-[#9BCC00] flex-shrink-0" />
            <span className="text-sm text-white/80 hidden sm:block">You</span>
            <ChevronDown size={13} className="text-white/40 hidden sm:block" />
          </button>
        </div>
      </div>

      <div className="px-4 lg:px-8 py-6 space-y-10">
        {/* Hero */}
        <section>
          <HeroBanner track={featuredTrack} queue={tracks} />
        </section>

        {/* Genre Filter */}
        <section>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setActiveGenre(genre)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeGenre === genre
                    ? 'bg-[#E8FF47] text-black'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </section>

        {/* Trending Tracks */}
        <section>
          <SectionHeader title="Trending Now" href="/trending" />
          <div className="space-y-1">
            {filteredTracks.slice(0, 6).map((track, i) => (
              <TrackCard
                key={track.id}
                track={track}
                index={i + 1}
                queue={filteredTracks}
                showIndex
              />
            ))}
          </div>
        </section>

        {/* Featured Albums */}
        <section>
          <SectionHeader title="New Albums" href="/library" />
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            {albums.map(album => (
              <AlbumCard key={album.id} album={album} size="md" />
            ))}
          </div>
        </section>

        {/* Featured Playlists */}
        <section>
          <SectionHeader title="Editor's Picks" href="/playlists" />
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            {playlists.map(pl => (
              <PlaylistCard key={pl.id} playlist={pl} size="md" />
            ))}
          </div>
        </section>

        {/* Artists */}
        <section>
          <SectionHeader title="Popular Artists" href="/artists" />
          <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-none">
            {artists.map(artist => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>

        {/* Recently Played */}
        <section>
          <SectionHeader title="Recently Played" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {[...albums, ...playlists.slice(0,2)].slice(0, 6).map((item, i) => (
              <button
                key={i}
                className="group flex items-center gap-3 bg-white/5 hover:bg-white/8 rounded-xl p-3 transition-all text-left"
                onClick={() => {}}
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 relative">
                  <img src={item.coverUrl} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium text-white/80 truncate flex-1">{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
