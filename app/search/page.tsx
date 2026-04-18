'use client'

import { useState, useMemo } from 'react'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { tracks, albums, artists, genres } from '../lib/data'
import TrackCard from '../components/TrackCard'
import AlbumCard from '../components/AlbumCard'
import ArtistCard from '../components/ArtistCard'
import SectionHeader from '../components/SectionHeader'

type Tab = 'all' | 'tracks' | 'albums' | 'artists'

const browseCategories = [
  { label: 'Synthwave', color: 'from-purple-900 to-indigo-900', img: 'https://picsum.photos/seed/cat1/200/200' },
  { label: 'Indie Pop', color: 'from-pink-900 to-rose-900', img: 'https://picsum.photos/seed/cat2/200/200' },
  { label: 'Chillwave', color: 'from-teal-900 to-cyan-900', img: 'https://picsum.photos/seed/cat3/200/200' },
  { label: 'Ambient', color: 'from-slate-800 to-gray-900', img: 'https://picsum.photos/seed/cat4/200/200' },
  { label: 'Electronic', color: 'from-blue-900 to-violet-900', img: 'https://picsum.photos/seed/cat5/200/200' },
  { label: 'Lo-fi', color: 'from-amber-900 to-yellow-900', img: 'https://picsum.photos/seed/cat6/200/200' },
  { label: 'Hip-Hop', color: 'from-red-900 to-orange-900', img: 'https://picsum.photos/seed/cat7/200/200' },
  { label: 'Jazz', color: 'from-emerald-900 to-green-900', img: 'https://picsum.photos/seed/cat8/200/200' },
]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<Tab>('all')

  const results = useMemo(() => {
    if (!query.trim()) return { tracks: [], albums: [], artists: [] }
    const q = query.toLowerCase()
    return {
      tracks: tracks.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q) ||
        t.genre.toLowerCase().includes(q)
      ),
      albums: albums.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.artist.toLowerCase().includes(q)
      ),
      artists: artists.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.genres.some(g => g.toLowerCase().includes(q))
      ),
    }
  }, [query])

  const hasResults = results.tracks.length > 0 || results.albums.length > 0 || results.artists.length > 0

  const tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'tracks', label: `Tracks ${results.tracks.length > 0 ? `(${results.tracks.length})` : ''}` },
    { key: 'albums', label: `Albums ${results.albums.length > 0 ? `(${results.albums.length})` : ''}` },
    { key: 'artists', label: `Artists ${results.artists.length > 0 ? `(${results.artists.length})` : ''}` },
  ]

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 px-6 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-white mb-4">Search</h1>

        {/* Search Input */}
        <div className="relative flex items-center">
          <Search size={18} className="absolute left-4 text-white/30 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Artists, songs, albums, genres..."
            className="w-full bg-white/6 border border-white/8 rounded-xl pl-11 pr-10 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8FF47]/40 focus:bg-white/8 transition-all"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-4 text-white/30 hover:text-white transition-colors">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Tabs (when searching) */}
        {query && (
          <div className="flex gap-1 mt-3 overflow-x-auto pb-1">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  tab === t.key
                    ? 'bg-[#E8FF47] text-black'
                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="px-4 lg:px-8 py-6">
        {/* Browse (no query) */}
        {!query && (
          <>
            <SectionHeader title="Browse Categories" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {browseCategories.map(cat => (
                <button
                  key={cat.label}
                  onClick={() => setQuery(cat.label)}
                  className={`group relative h-24 rounded-xl overflow-hidden bg-gradient-to-br ${cat.color} hover:scale-[1.02] transition-all`}
                >
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="absolute right-0 bottom-0 w-20 h-20 object-cover opacity-40 rounded-tl-xl group-hover:opacity-60 transition-opacity"
                  />
                  <span className="absolute left-4 bottom-4 text-white font-bold text-sm">{cat.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Results */}
        {query && hasResults && (
          <div className="space-y-8">
            {/* Top Result */}
            {results.tracks.length > 0 && (tab === 'all' || tab === 'tracks') && (
              <section>
                <SectionHeader title={tab === 'all' ? 'Top Results' : 'Tracks'} />
                <div className="space-y-1">
                  {(tab === 'all' ? results.tracks.slice(0, 5) : results.tracks).map((track, i) => (
                    <TrackCard key={track.id} track={track} index={i + 1} queue={results.tracks} showIndex />
                  ))}
                </div>
              </section>
            )}

            {results.albums.length > 0 && (tab === 'all' || tab === 'albums') && (
              <section>
                <SectionHeader title="Albums" />
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {results.albums.map(album => (
                    <AlbumCard key={album.id} album={album} />
                  ))}
                </div>
              </section>
            )}

            {results.artists.length > 0 && (tab === 'all' || tab === 'artists') && (
              <section>
                <SectionHeader title="Artists" />
                <div className="flex gap-6 overflow-x-auto pb-2">
                  {results.artists.map(artist => (
                    <ArtistCard key={artist.id} artist={artist} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* No results */}
        {query && !hasResults && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <Search size={28} className="text-white/20" />
            </div>
            <p className="text-white/60 font-medium mb-1">No results for &quot;{query}&quot;</p>
            <p className="text-white/30 text-sm">Try different keywords or check spelling</p>
          </div>
        )}
      </div>
    </div>
  )
}
