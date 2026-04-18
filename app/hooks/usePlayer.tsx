'use client'

import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from 'react'
import { Track, PlayerState } from '../types'
import { tracks as allTracks } from '../lib/data'

interface PlayerContextType extends PlayerState {
  playTrack: (track: Track, queue?: Track[]) => void
  togglePlay: () => void
  nextTrack: () => void
  prevTrack: () => void
  setVolume: (volume: number) => void
  seek: (progress: number) => void
  toggleShuffle: () => void
  toggleRepeat: () => void
  addToQueue: (track: Track) => void
}

const PlayerContext = createContext<PlayerContextType | null>(null)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [state, setState] = useState<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    volume: 0.8,
    progress: 0,
    duration: 0,
    queue: allTracks,
    currentIndex: 0,
    shuffle: false,
    repeat: 'none',
  })

  useEffect(() => {
    const audio = new Audio()
    audio.volume = 0.8
    audio.preload = 'metadata'
    audioRef.current = audio

    const onTimeUpdate = () => {
      setState(prev => ({
        ...prev,
        progress: Math.floor(audio.currentTime),
        duration: isFinite(audio.duration) ? Math.floor(audio.duration) : prev.duration,
      }))
    }

    const onLoadedMetadata = () => {
      setState(prev => ({
        ...prev,
        duration: isFinite(audio.duration) ? Math.floor(audio.duration) : prev.duration,
      }))
    }

    const onEnded = () => {
      setState(prev => {
        if (prev.repeat === 'one') {
          audio.currentTime = 0
          audio.play().catch(() => {})
          return { ...prev, progress: 0 }
        }
        const nextIdx = prev.shuffle
          ? Math.floor(Math.random() * prev.queue.length)
          : (prev.currentIndex + 1) % prev.queue.length
        const nextTrack = prev.queue[nextIdx]
        if (nextTrack?.audioUrl) {
          audio.src = nextTrack.audioUrl
          audio.play().catch(() => {})
        }
        return {
          ...prev,
          currentTrack: nextTrack,
          currentIndex: nextIdx,
          progress: 0,
          duration: nextTrack?.duration || 0,
          isPlaying: true,
        }
      })
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('ended', onEnded)
      audio.pause()
      audio.src = ''
    }
  }, [])

  const playTrack = useCallback((track: Track, queue?: Track[]) => {
    const audio = audioRef.current
    if (!audio) return
    const newQueue = queue || allTracks
    const idx = newQueue.findIndex(t => t.id === track.id)
    if (track.audioUrl) {
      audio.src = track.audioUrl
      audio.currentTime = 0
      audio.play().catch(err => console.warn('Playback blocked:', err))
    }
    setState(prev => ({
      ...prev,
      currentTrack: track,
      isPlaying: !!track.audioUrl,
      progress: 0,
      duration: track.duration,
      queue: newQueue,
      currentIndex: idx >= 0 ? idx : 0,
    }))
  }, [])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().catch(err => console.warn('Playback blocked:', err))
      setState(prev => ({ ...prev, isPlaying: true }))
    } else {
      audio.pause()
      setState(prev => ({ ...prev, isPlaying: false }))
    }
  }, [])

  const nextTrack = useCallback(() => {
    const audio = audioRef.current
    setState(prev => {
      const nextIdx = prev.shuffle
        ? Math.floor(Math.random() * prev.queue.length)
        : (prev.currentIndex + 1) % prev.queue.length
      const next = prev.queue[nextIdx]
      if (audio && next?.audioUrl) {
        audio.src = next.audioUrl
        audio.currentTime = 0
        audio.play().catch(() => {})
      }
      return {
        ...prev,
        currentTrack: next,
        currentIndex: nextIdx,
        progress: 0,
        duration: next?.duration || 0,
        isPlaying: true,
      }
    })
  }, [])

  const prevTrack = useCallback(() => {
    const audio = audioRef.current
    setState(prev => {
      if (prev.progress > 3 && audio) {
        audio.currentTime = 0
        return { ...prev, progress: 0 }
      }
      const prevIdx = (prev.currentIndex - 1 + prev.queue.length) % prev.queue.length
      const prevTr = prev.queue[prevIdx]
      if (audio && prevTr?.audioUrl) {
        audio.src = prevTr.audioUrl
        audio.currentTime = 0
        audio.play().catch(() => {})
      }
      return {
        ...prev,
        currentTrack: prevTr,
        currentIndex: prevIdx,
        progress: 0,
        duration: prevTr?.duration || 0,
        isPlaying: true,
      }
    })
  }, [])

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) audioRef.current.volume = volume
    setState(prev => ({ ...prev, volume }))
  }, [])

  const seek = useCallback((progress: number) => {
    if (audioRef.current) audioRef.current.currentTime = progress
    setState(prev => ({ ...prev, progress }))
  }, [])

  const toggleShuffle = useCallback(() => {
    setState(prev => ({ ...prev, shuffle: !prev.shuffle }))
  }, [])

  const toggleRepeat = useCallback(() => {
    setState(prev => {
      const next = prev.repeat === 'none' ? 'all' : prev.repeat === 'all' ? 'one' : 'none'
      if (audioRef.current) audioRef.current.loop = (next === 'one')
      return { ...prev, repeat: next }
    })
  }, [])

  const addToQueue = useCallback((track: Track) => {
    setState(prev => ({ ...prev, queue: [...prev.queue, track] }))
  }, [])

  return (
    <PlayerContext.Provider value={{
      ...state,
      playTrack,
      togglePlay,
      nextTrack,
      prevTrack,
      setVolume,
      seek,
      toggleShuffle,
      toggleRepeat,
      addToQueue,
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}
