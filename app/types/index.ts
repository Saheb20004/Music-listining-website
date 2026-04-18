export interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  coverUrl: string
  audioUrl?: string
  genre: string
  plays: number
  liked: boolean
  year: number
}

export interface Album {
  id: string
  title: string
  artist: string
  coverUrl: string
  year: number
  tracks: Track[]
  genre: string
}

export interface Artist {
  id: string
  name: string
  imageUrl: string
  followers: number
  genres: string[]
  albums: Album[]
  monthlyListeners: number
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverUrl: string
  tracks: Track[]
  createdBy: string
  isPublic: boolean
}

export interface PlayerState {
  currentTrack: Track | null
  isPlaying: boolean
  volume: number
  progress: number
  duration: number
  queue: Track[]
  currentIndex: number
  shuffle: boolean
  repeat: 'none' | 'one' | 'all'
}
