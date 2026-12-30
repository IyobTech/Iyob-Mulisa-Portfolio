import type { QenetScaleId } from '../data/playlist'

/**
 * Real-time Ethiopian Pentatonic (Qenet) Ambient Synthesizer.
 *
 * Uses Web Audio API only after explicit user interaction (never autoplays).
 * Produces warm krar-inspired plucked tones, airy washint-like swells, and a
 * soft low drone with a live AnalyserNode powering the navbar equalizer bars.
 */
const QENET_SCALES: Record<QenetScaleId, number[]> = {
  // Frequencies in Hz anchored around D3/A3
  tizita: [146.83, 164.81, 185.0, 220.0, 246.94, 293.66, 329.63, 369.99, 440.0, 493.88],
  bati: [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0, 440.0, 523.25],
  ambassel: [146.83, 155.56, 196.0, 220.0, 233.08, 293.66, 311.13, 392.0, 440.0, 466.16],
  anchihoye: [146.83, 155.56, 196.0, 207.65, 261.63, 293.66, 311.13, 392.0, 415.3, 523.25],
}

class QenetSynthEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private analyser: AnalyserNode | null = null
  private droneOsc1: OscillatorNode | null = null
  private droneOsc2: OscillatorNode | null = null
  private droneGain: GainNode | null = null
  private loopTimer: number | null = null
  private activeScale: QenetScaleId = 'tizita'
  private activeBpm = 60
  private step = 0
  private playing = false
  private volume = 0.42

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return false
    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0
      this.analyser = this.ctx.createAnalyser()
      this.analyser.fftSize = 64
      this.analyser.smoothingTimeConstant = 0.78
      this.masterGain.connect(this.analyser)
      this.analyser.connect(this.ctx.destination)
    }
    return true
  }

  public start(scale: QenetScaleId, bpm = 60, volume = 0.42): void {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return
    this.activeScale = scale
    this.activeBpm = bpm
    this.volume = volume

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    this.stopNodesOnly()

    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setTargetAtTime(this.volume, now, 0.25)

    // Warm resonant drone (begena-inspired fifth)
    this.droneGain = this.ctx.createGain()
    this.droneGain.gain.setValueAtTime(0.0001, now)
    this.droneGain.gain.exponentialRampToValueAtTime(0.06, now + 1.2)

    const lp = this.ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 260

    this.droneOsc1 = this.ctx.createOscillator()
    this.droneOsc1.type = 'triangle'
    this.droneOsc1.frequency.value = 73.42 // D2

    this.droneOsc2 = this.ctx.createOscillator()
    this.droneOsc2.type = 'sine'
    this.droneOsc2.frequency.value = 110.0 // A2

    this.droneOsc1.connect(lp)
    this.droneOsc2.connect(lp)
    lp.connect(this.droneGain)
    this.droneGain.connect(this.masterGain)

    this.droneOsc1.start(now)
    this.droneOsc2.start(now)

    this.playing = true
    this.step = 0
    this.triggerPhraseNote()

    const intervalMs = Math.max(480, Math.round((60 / this.activeBpm) * 1000))
    this.loopTimer = window.setInterval(() => {
      if (this.playing) this.triggerPhraseNote()
    }, intervalMs)
  }

  private triggerPhraseNote(): void {
    if (!this.ctx || !this.masterGain) return
    const scaleNotes = QENET_SCALES[this.activeScale]
    // Thoughtful melodic motif pattern
    const pattern = [0, 3, 5, 4, 2, 6, 5, 3, 7, 5, 4, 1, 2, 5, 3, 0]
    const idx = pattern[this.step % pattern.length]
    const baseFreq = scaleNotes[idx % scaleNotes.length]
    const now = this.ctx.currentTime

    // Krar-like plucked harmonic
    const osc = this.ctx.createOscillator()
    const sub = this.ctx.createOscillator()
    const noteGain = this.ctx.createGain()
    const filter = this.ctx.createBiquadFilter()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(baseFreq, now)
    sub.type = 'sine'
    sub.frequency.setValueAtTime(baseFreq * 2, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1600, now)
    filter.frequency.exponentialRampToValueAtTime(380, now + 2.2)

    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.linearRampToValueAtTime(0.18, now + 0.025)
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.5)

    const subGain = this.ctx.createGain()
    subGain.gain.value = 0.06

    osc.connect(filter)
    sub.connect(subGain)
    subGain.connect(filter)
    filter.connect(noteGain)
    noteGain.connect(this.masterGain)

    osc.start(now)
    sub.start(now)
    osc.stop(now + 2.6)
    sub.stop(now + 2.6)

    // Occasional airy washint flute swell
    if (this.step % 4 === 2) {
      const fluteFreq = scaleNotes[(idx + 5) % scaleNotes.length] * 2
      const fOsc = this.ctx.createOscillator()
      const fGain = this.ctx.createGain()
      fOsc.type = 'sine'
      fOsc.frequency.setValueAtTime(fluteFreq, now)
      fGain.gain.setValueAtTime(0.0001, now)
      fGain.gain.linearRampToValueAtTime(0.045, now + 0.55)
      fGain.gain.exponentialRampToValueAtTime(0.0005, now + 2.8)
      fOsc.connect(fGain)
      fGain.connect(this.masterGain)
      fOsc.start(now)
      fOsc.stop(now + 2.9)
    }

    this.step += 1
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol))
    if (this.ctx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08)
    }
  }

  public getLevels(barCount = 5): number[] {
    if (!this.analyser || !this.playing) return Array(barCount).fill(0.18)
    const data = new Uint8Array(this.analyser.frequencyBinCount)
    this.analyser.getByteFrequencyData(data)
    const out: number[] = []
    for (let i = 0; i < barCount; i++) {
      const slice = data[Math.min(data.length - 1, i * 2 + 1)] || 0
      out.push(Math.max(0.18, Math.min(1, slice / 190)))
    }
    return out
  }

  private stopNodesOnly(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer)
      this.loopTimer = null
    }
    try {
      this.droneOsc1?.stop()
      this.droneOsc2?.stop()
    } catch {
      // Oscillator may already be stopped
    }
    this.droneOsc1 = null
    this.droneOsc2 = null
    this.droneGain = null
  }

  public stop(): void {
    this.playing = false
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime)
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12)
    }
    window.setTimeout(() => {
      if (!this.playing) this.stopNodesOnly()
    }, 260)
  }
}

export const qenetSynth = new QenetSynthEngine()
