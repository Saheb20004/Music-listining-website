# 🎵 SoundWave — Music Streaming App

A beautiful, full-featured music streaming web application built with **Next.js 14**, **React**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- 🎵 **Music Player** — Full-featured player with play/pause, next/prev, shuffle, repeat, seek, volume control
- 🏠 **Home Page** — Hero banner, genre filters, trending tracks, albums, playlists, artists
- 🔍 **Search** — Real-time search across tracks, albums, and artists with category browsing
- 📚 **Library** — Grid/list view of albums, artists, and playlists
- ❤️ **Liked Songs** — Dedicated page for favorited tracks
- 📈 **Trending** — Charts with top tracks for today, week, and month
- 🎨 **Stunning UI** — Dark theme with acid-yellow accents, smooth animations, vinyl spin effects

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **React 18** with hooks and context
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or extract the project
cd soundwave-music

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
soundwave-music/
├── app/
│   ├── components/
│   │   ├── AlbumCard.tsx       # Album display card
│   │   ├── ArtistCard.tsx      # Artist display card
│   │   ├── HeroBanner.tsx      # Featured track hero
│   │   ├── Player.tsx          # Bottom music player bar
│   │   ├── PlaylistCard.tsx    # Playlist display card
│   │   ├── SectionHeader.tsx   # Reusable section titles
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   └── TrackCard.tsx       # Track list row
│   ├── hooks/
│   │   └── usePlayer.tsx       # Player state context & hook
│   ├── lib/
│   │   └── data.ts             # Mock data & utilities
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── search/
│   │   └── page.tsx            # Search page
│   ├── library/
│   │   └── page.tsx            # Library page
│   ├── liked/
│   │   └── page.tsx            # Liked songs page
│   ├── trending/
│   │   └── page.tsx            # Trending charts
│   ├── playlists/
│   │   └── page.tsx            # Playlists page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Design

- **Color Palette**: Deep black (#0A0A0A) with acid yellow (#E8FF47) accents
- **Typography**: Space Grotesk (sans-serif) + Space Mono
- **Animations**: Vinyl spin, waveform bars, hover effects, smooth transitions
- **Responsive**: Mobile-first design, works on all screen sizes

## 📝 Notes

- Audio playback uses a simulated timer (no actual audio files required)
- Images are loaded from picsum.photos (no API key needed)
- All data is local — easily swap with a real API

---

Built with ❤️ using Next.js & React
