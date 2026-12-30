import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { ETHIOPIAN_PLAYLIST } from '../data/playlist'
import { qenetSynth } from '../utils/qenetSynth'

/**
 * Integrated upper-right Ethiopian Music Player.
 * - Never autoplays audio; starts strictly upon user click.
 * - Supports live copyright-safe Web Audio Qenet pentatonic synth
 *   plus curated official YouTube links / on-demand embeds.
 */
export function MusicPlayer() {
  const { lang, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [trackIdx, setTrackIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.42)
  const [muted, setMuted] = useState(false)
  const [showEmbed, setShowEmbed] = useState(false)
  const [levels, setLevels] = useState<number[]>([0.2, 0.25, 0.18, 0.28, 0.2])
  const wrapRef = useRef<HTMLDivElement | null>(null)

  const track = ETHIOPIAN_PLAYLIST[trackIdx]
  const effectiveVolume = muted ? 0 : volume

  // Close popover on outside click or Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setExpanded(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  // Sync live synth equalizer bars while playing
  useEffect(() => {
    if (!isPlaying || track.mode !== 'qenet-synth') return
    let raf = 0
    const tick = () => {
      setLevels(qenetSynth.getLevels(5))
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [isPlaying, track.mode])

  const displayLevels =
    isPlaying && track.mode === 'qenet-synth'
      ? levels
      : [0.18, 0.22, 0.18, 0.22, 0.18]

  useEffect(() => {
    qenetSynth.setVolume(effectiveVolume)
  }, [effectiveVolume])

  useEffect(() => {
    return () => {
      qenetSynth.stop()
    }
  }, [])

  const startTrack = (index: number) => {
    const next = ETHIOPIAN_PLAYLIST[index]
    setTrackIdx(index)
    setShowEmbed(false)
    if (next.mode === 'qenet-synth' && next.scale) {
      qenetSynth.start(next.scale, next.bpm ?? 60, effectiveVolume)
      setIsPlaying(true)
    } else {
      qenetSynth.stop()
      setIsPlaying(false)
      setExpanded(true)
    }
  }

  const togglePlay = () => {
    if (track.mode === 'external') {
      setExpanded(true)
      setShowEmbed((prev) => !prev)
      return
    }
    if (isPlaying) {
      qenetSynth.stop()
      setIsPlaying(false)
    } else if (track.scale) {
      qenetSynth.start(track.scale, track.bpm ?? 60, effectiveVolume)
      setIsPlaying(true)
    }
  }

  const stopAll = () => {
    qenetSynth.stop()
    setIsPlaying(false)
    setShowEmbed(false)
  }

  const prevTrack = () => {
    const nextIdx = (trackIdx - 1 + ETHIOPIAN_PLAYLIST.length) % ETHIOPIAN_PLAYLIST.length
    if (isPlaying || track.mode === 'external') {
      startTrack(nextIdx)
    } else {
      setTrackIdx(nextIdx)
      setShowEmbed(false)
    }
  }

  const nextTrack = () => {
    const nextIdx = (trackIdx + 1) % ETHIOPIAN_PLAYLIST.length
    if (isPlaying || track.mode === 'external') {
      startTrack(nextIdx)
    } else {
      setTrackIdx(nextIdx)
      setShowEmbed(false)
    }
  }

  return (
    <div ref={wrapRef} className="music-widget" aria-label={t.a11y.musicPlayer}>
      <div className="music-pill">
        <button
          type="button"
          className="music-pill__play"
          onClick={togglePlay}
          aria-label={isPlaying ? t.music.pause : t.music.play}
          title={isPlaying ? t.music.pause : t.music.play}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <button
          type="button"
          className="music-pill__trigger"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={t.a11y.musicToggle}
        >
          <span className="eq-bars" aria-hidden="true">
            {displayLevels.map((lv, i) => (
              <span
                key={i}
                className={isPlaying ? 'eq-bar eq-bar--active' : 'eq-bar'}
                style={{ transform: `scaleY(${lv})` }}
              />
            ))}
          </span>
          <span className="music-pill__meta">
            <span className="music-pill__title">{track.title.split('—')[0].trim()}</span>
          </span>
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            className="music-drawer"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label={t.music.playlistHeading}
          >
            <div className="music-drawer__head">
              <div>
                <div className="music-drawer__eyebrow">
                  <Music2 size={13} />
                  <span>{t.music.title}</span>
                </div>
                <p className="music-drawer__sub">{t.music.subtitle}</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setExpanded(false)}
                aria-label={t.music.collapse}
              >
                <ChevronUp size={16} />
              </button>
            </div>

            <div className="music-now">
              <div className="music-now__status">
                <span className={isPlaying ? 'status-dot status-dot--live' : 'status-dot'} />
                <span>{isPlaying ? t.music.nowPlaying : t.music.paused}</span>
                <span className="music-badge">
                  {track.mode === 'qenet-synth' ? t.music.synthBadge : t.music.externalBadge}
                </span>
              </div>
              <h4 className="music-now__title">{track.title}</h4>
              <p className="music-now__artist">{track.artist}</p>
              {track.note && <p className="music-now__note">{track.note[lang]}</p>}

              <div className="music-controls">
                <button type="button" className="icon-btn" onClick={prevTrack} aria-label={t.music.prev}>
                  <SkipBack size={16} />
                </button>
                <button type="button" className="music-main-play" onClick={togglePlay}>
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  <span>
                    {track.mode === 'external'
                      ? showEmbed
                        ? t.music.closeEmbed
                        : t.music.embedToggle
                      : isPlaying
                        ? t.music.pause
                        : t.music.play}
                  </span>
                </button>
                <button type="button" className="icon-btn" onClick={nextTrack} aria-label={t.music.next}>
                  <SkipForward size={16} />
                </button>
                <button type="button" className="icon-btn" onClick={stopAll} aria-label={t.music.stop} title={t.music.stop}>
                  <Square size={14} />
                </button>
              </div>

              {track.mode === 'qenet-synth' && (
                <label className="music-volume">
                  <button
                    type="button"
                    className="music-volume__mute"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={t.music.volume}
                  >
                    {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={0.85}
                    step={0.01}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setMuted(false)
                      setVolume(Number(e.target.value))
                    }}
                    aria-label={t.music.volume}
                  />
                </label>
              )}

              {track.mode === 'external' && track.externalUrl && (
                <div className="music-external-actions">
                  <a
                    href={track.externalUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost music-ext-link"
                  >
                    <span>{t.music.openOfficial}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}

              {track.mode === 'external' && showEmbed && track.youtubeId && (
                <div className="music-embed">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?rel=0`}
                    title={track.title}
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="music-list">
              <p className="music-list__heading">{t.music.playlistHeading}</p>
              <div className="music-list__scroll">
                {ETHIOPIAN_PLAYLIST.map((item, idx) => {
                  const active = idx === trackIdx
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={active ? 'music-track music-track--active' : 'music-track'}
                      onClick={() => startTrack(idx)}
                    >
                      <span className="music-track__idx">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="music-track__info">
                        <strong>{item.title}</strong>
                        <small>{item.category[lang]}</small>
                      </span>
                      <span className="music-track__dur">{item.durationLabel}</span>
                    </button>
                  )
                })}
              </div>
              <p className="music-no-autoplay">{t.music.noAutoplayNote}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
