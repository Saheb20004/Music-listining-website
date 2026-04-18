'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Library, Heart, ListMusic, Radio, TrendingUp, Settings, Music2 } from 'lucide-react'

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/library', icon: Library, label: 'Library' },
]

const libraryItems = [
  { href: '/liked', icon: Heart, label: 'Liked Songs' },
  { href: '/playlists', icon: ListMusic, label: 'Playlists' },
  { href: '/radio', icon: Radio, label: 'Radio' },
  { href: '/trending', icon: TrendingUp, label: 'Trending' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-[#0F0F0F] border-r border-white/5 flex-shrink-0">
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8FF47] flex items-center justify-center flex-shrink-0">
            <Music2 size={18} className="text-black" />
          </div>
          <span className="text-lg font-bold tracking-tight">SoundWave</span>
        </div>

        {/* Nav */}
        <nav className="px-3 space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                pathname === href
                  ? 'nav-item-active'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-6 pt-6 pb-2">
          <p className="text-[10px] font-bold tracking-widest text-white/25 uppercase">Your Library</p>
        </div>

        <nav className="px-3 space-y-1">
          {libraryItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                pathname === href
                  ? 'nav-item-active'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Recent Playlists */}
        <div className="px-6 pt-6 pb-2">
          <p className="text-[10px] font-bold tracking-widest text-white/25 uppercase">Recent</p>
        </div>
        <div className="px-3 space-y-1 flex-1 overflow-y-auto">
          {['Late Night Vibes', 'Morning Boost', 'Focus Mode', 'Indie Gems'].map(name => (
            <button
              key={name}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-white/40 hover:text-white/80 hover:bg-white/5 transition-all duration-150 truncate"
            >
              {name}
            </button>
          ))}
        </div>

        {/* Settings */}
        <div className="p-3 border-t border-white/5">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/40 hover:text-white/80 hover:bg-white/5 transition-all"
          >
            <Settings size={18} />
            Settings
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0F0F0F] border-t border-white/5 pb-safe" style={{ paddingBottom: 'env(safe-area-inset-bottom, 80px)' }}>
        <div className="flex items-center justify-around py-2" style={{ paddingBottom: '80px' }}>
          {[...navItems, ...libraryItems.slice(0, 2)].map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                pathname === href ? 'text-[#E8FF47]' : 'text-white/40'
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
