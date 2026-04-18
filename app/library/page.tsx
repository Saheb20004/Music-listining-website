'use client'

import { useState } from 'react'
import { albums, artists, playlists } from '../lib/data'
import AlbumCard from '../components/AlbumCard'
import ArtistCard from '../components/ArtistCard'
import PlaylistCard from '../components/PlaylistCard'
import SectionHeader from '../components/SectionHeader'
import { Grid2X2, List, LayoutGrid } from 'lucide-react'

type Tab = 'albums' | 'artists' | 'playlists'

export default function LibraryPage() {
  const [tab, setTab] = useState<Tab>('albums')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'albums', label: 'Albums', count: albums.length },
    { key: 'artists', label: 'Artists', count: artists.length },
    { key: 'playlists', label: 'Playlists', count: playlists.length },
  ]

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">Your Library</h1>
          <button
            onClick={() => setView(v => v === 'grid' ? 'list' : 'grid')}
            className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/60 hover:text-white"
          >
            {view === 'grid' ? <List size={16} /> : <Grid2X2 size={16} />}
          </button>
        </div>
        <div className="flex gap-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                tab === t.key
                  ? 'bg-[#E8FF47] text-black'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.label}
              <span className={`ml-1.5 ${tab === t.key ? 'text-black/50' : 'text-white/25'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 lg:px-8 py-6">
        {tab === 'albums' && (
          view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {albums.map(album => (
                <div key={album.id} className="flex flex-col">
                  <div className="group cursor-pointer">
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                      <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <p className="text-sm font-semibold text-white truncate">{album.title}</p>
                    <p className="text-xs text-white/50 truncate mt-0.5">{album.artist} · {album.year}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {albums.map(album => (
                <div key={album.id} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{album.title}</p>
                    <p className="text-xs text-white/50 truncate">{album.artist}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-white/40">{album.year}</p>
                    <p className="text-xs text-white/30">{album.tracks.length} tracks</p>
                  </div>
                  <span className="genre-badge text-[10px] px-2 py-0.5 rounded-full hidden md:block">{album.genre}</span>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'artists' && (
          view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {artists.map(artist => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {artists.map(artist => (
                <div key={artist.id} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 relative">
                    <img src={artist.imageUrl} alt={artist.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{artist.name}</p>
                    <p className="text-xs text-white/50 truncate">{artist.genres.join(', ')}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-white/40">{(artist.monthlyListeners / 1000000).toFixed(1)}M listeners</p>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'playlists' && (
          view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {playlists.map(playlist => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {playlists.map(playlist => (
                <div key={playlist.id} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <img src={playlist.coverUrl} alt={playlist.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{playlist.name}</p>
                    <p className="text-xs text-white/50 truncate">{playlist.description}</p>
                  </div>
                  <p className="text-xs text-white/40 flex-shrink-0">{playlist.tracks.length} tracks</p>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  )
}
