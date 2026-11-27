import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music, 
  Headphones, 
  Maximize2, 
  Minimize2, 
  Radio, 
  Sparkles,
  Waves
} from 'lucide-react';

const TRACKS = [
  {
    id: 'cyber-drift',
    name: 'Midnight Cyber Drift',
    genre: 'Synthwave Ambient',
    mood: 'Chill & Atmospheric',
    tempo: 'Slow Ambient',
    bpm: '75 BPM',
    color: 'from-cyan-400 to-blue-500',
    notes: [130.81, 164.81, 196.00, 246.94, 293.66, 392.00] // C3, E3, G3, B3, D4, G4
  },
  {
    id: 'deep-focus',
    name: 'Deep Focus 432Hz Engine',
    genre: 'Binaural Drone',
    mood: 'Coding Flow State',
    tempo: 'Subtle Harmonic',
    bpm: 'Focus',
    color: 'from-violet-400 to-indigo-500',
    notes: [108.00, 216.00, 324.00, 432.00, 648.00] // 432Hz harmonics
  },
  {
    id: 'lofi-rain',
    name: 'Lo-Fi Terminal Rain',
    genre: 'Lo-Fi Chill & Vinyl',
    mood: 'Warm Analog Code',
    tempo: 'Gentle Pentatonic',
    bpm: '68 BPM',
    color: 'from-emerald-400 to-cyan-500',
    notes: [146.83, 174.61, 220.00, 261.63, 329.63] // D minor pentatonic
  }
];

export default function CyberAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [visualizerHeights, setVisualizerHeights] = useState([20, 45, 70, 30, 85, 40, 60, 25]);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const activeNodesRef = useRef([]);
  const timerRef = useRef(null);
  const animationFrameRef = useRef(null);

  const currentTrack = TRACKS[trackIndex];

  // Initialize Audio Context on demand (handles browser autoplay policies)
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(isMuted ? 0 : volume * 0.25, ctx.currentTime);
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    } else if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Stop currently synthesized sounds
  const stopSynthesizer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    activeNodesRef.current.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (err) {
        // already stopped
      }
    });
    activeNodesRef.current = [];
  };

  // Play procedural soundscape for current track
  const startSynthesizer = (track) => {
    const ctx = initAudio();
    if (!ctx) return;

    stopSynthesizer();

    const master = masterGainRef.current;
    const now = ctx.currentTime;

    // Filter Node for smooth, non-fatiguing warm analog tone
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(track.id === 'deep-focus' ? 650 : 850, now);
    filter.Q.setValueAtTime(2.5, now);
    filter.connect(master);

    // Warm Sub-Bass drone oscillator
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(track.notes[0] / 2, now);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.35, now);
    subOsc.connect(subGain);
    subGain.connect(filter);
    subOsc.start(now);
    activeNodesRef.current.push(subOsc, subGain);

    // Harmonic ambient drone 1
    const pad1 = ctx.createOscillator();
    pad1.type = 'triangle';
    pad1.frequency.setValueAtTime(track.notes[1], now);
    const pad1Gain = ctx.createGain();
    pad1Gain.gain.setValueAtTime(0.2, now);
    pad1.connect(pad1Gain);
    pad1Gain.connect(filter);
    pad1.start(now);
    activeNodesRef.current.push(pad1, pad1Gain);

    // Binaural detuned pulse for focus
    const pad2 = ctx.createOscillator();
    pad2.type = 'sine';
    // Gentle 1.5Hz detuning for binaural warmth
    pad2.frequency.setValueAtTime(track.notes[2] + 1.5, now);
    const pad2Gain = ctx.createGain();
    pad2Gain.gain.setValueAtTime(0.18, now);
    pad2.connect(pad2Gain);
    pad2Gain.connect(filter);
    pad2.start(now);
    activeNodesRef.current.push(pad2, pad2Gain);

    // If lo-fi rain, generate soft pink noise texture
    if (track.id === 'lofi-rain') {
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.04;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1000, now);
      noiseFilter.Q.setValueAtTime(1.0, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, now);
      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      whiteNoise.start(now);
      activeNodesRef.current.push(whiteNoise, noiseGain);
    }

    // Melodic generative pentatonic chimes scheduled on intervals
    let noteIdx = 0;
    timerRef.current = setInterval(() => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      try {
        const chimeCtx = audioCtxRef.current;
        const chimeNow = chimeCtx.currentTime;
        const chimeOsc = chimeCtx.createOscillator();
        const chimeGain = chimeCtx.createGain();

        // Pick soothing chord note
        const note = track.notes[(noteIdx % (track.notes.length - 2)) + 2];
        noteIdx++;

        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(note, chimeNow);

        // Soft bell-like envelope
        chimeGain.gain.setValueAtTime(0.0001, chimeNow);
        chimeGain.gain.exponentialRampToValueAtTime(0.12, chimeNow + 0.15);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, chimeNow + 2.5);

        chimeOsc.connect(chimeGain);
        chimeGain.connect(filter);

        chimeOsc.start(chimeNow);
        chimeOsc.stop(chimeNow + 2.6);
      } catch (e) {
        // context closed
      }
    }, 2800);
  };

  // Toggle playback
  const togglePlay = () => {
    if (isPlaying) {
      stopSynthesizer();
      setIsPlaying(false);
    } else {
      initAudio();
      startSynthesizer(currentTrack);
      setIsPlaying(true);
    }
  };

  // Track change handlers
  const nextTrack = () => {
    const nextIdx = (trackIndex + 1) % TRACKS.length;
    setTrackIndex(nextIdx);
    if (isPlaying) {
      startSynthesizer(TRACKS[nextIdx]);
    }
  };

  const prevTrack = () => {
    const prevIdx = (trackIndex - 1 + TRACKS.length) % TRACKS.length;
    setTrackIndex(prevIdx);
    if (isPlaying) {
      startSynthesizer(TRACKS[prevIdx]);
    }
  };

  // Volume change
  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.setValueAtTime(isMuted ? 0 : val * 0.25, now);
    }
    if (isMuted && val > 0) {
      setIsMuted(false);
    }
  };

  // Mute toggle
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.setValueAtTime(nextMuted ? 0 : volume * 0.25, now);
    }
  };

  // Visualizer animated equalizer effect
  useEffect(() => {
    let frameId;
    const animateVisualizer = () => {
      if (isPlaying) {
        setVisualizerHeights((prev) =>
          prev.map(() => Math.floor(Math.random() * 75) + 15)
        );
      } else {
        setVisualizerHeights([15, 20, 15, 25, 18, 15, 22, 15]);
      }
      frameId = setTimeout(() => {
        animationFrameRef.current = requestAnimationFrame(animateVisualizer);
      }, 120);
    };

    animationFrameRef.current = requestAnimationFrame(animateVisualizer);

    return () => {
      clearTimeout(frameId);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynthesizer();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        try {
          audioCtxRef.current.close();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      {/* Expanded Cyber Player Card */}
      {isExpanded ? (
        <div className="glass-panel w-72 sm:w-80 p-4 rounded-2xl border border-cyan-500/30 shadow-2xl bg-midnight-950/90 backdrop-blur-xl space-y-3.5 animate-fadeIn text-slate-100">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isPlaying ? 'bg-cyber-cyan opacity-75' : 'bg-slate-600'}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-cyber-cyan' : 'bg-slate-600'}`}></span>
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase text-cyber-cyan font-bold">
                Cyber Ambient Synth
              </span>
            </div>
            
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              title="Minimize player"
              aria-label="Minimize player"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Track Info & Visualizer */}
          <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse flex-shrink-0" />
                <h4 className="text-xs font-bold text-white truncate">
                  {currentTrack.name}
                </h4>
              </div>
              <p className="text-[10px] font-mono text-slate-400 truncate">
                {currentTrack.genre} • {currentTrack.mood}
              </p>
            </div>

            {/* Neon Visualizer Bars */}
            <div className="flex items-end gap-1 h-7 flex-shrink-0 px-1.5 py-0.5 bg-slate-950/60 rounded-md border border-slate-800">
              {visualizerHeights.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`w-1 rounded-full transition-all duration-100 ${
                    isPlaying 
                      ? 'bg-gradient-to-t from-cyan-500 to-cyber-cyan shadow-sm shadow-cyan-400/50' 
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={prevTrack}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all active:scale-95"
              aria-label="Previous track"
              title="Previous soundscape"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={togglePlay}
              className={`px-5 py-2 rounded-xl font-semibold text-xs transition-all flex items-center gap-1.5 shadow-lg active:scale-95 ${
                isPlaying
                  ? 'bg-cyan-950 text-cyan-300 border border-cyber-cyan/50 shadow-cyan-950/50'
                  : 'bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 hover:shadow-neon-cyan'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause Chill</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play Music</span>
                </>
              )}
            </button>

            <button
              onClick={nextTrack}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all active:scale-95"
              aria-label="Next track"
              title="Next soundscape"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
            <button
              onClick={toggleMute}
              className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
              aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              aria-label="Volume slider"
            />
            <span className="text-[10px] font-mono text-slate-400 w-8 text-right">
              {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
            </span>
          </div>

          {/* Track Pills */}
          <div className="flex gap-1.5 pt-1 overflow-x-auto scrollbar-none">
            {TRACKS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => {
                  setTrackIndex(i);
                  if (isPlaying) startSynthesizer(TRACKS[i]);
                }}
                className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-mono whitespace-nowrap transition-all border ${
                  trackIndex === i
                    ? 'bg-cyan-950/70 border-cyber-cyan/50 text-cyan-300 font-bold'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {t.id === 'cyber-drift' ? 'Synth Drift' : t.id === 'deep-focus' ? '432Hz Focus' : 'Lo-Fi Rain'}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Minimized Floating Cyber Pill */
        <div className="flex items-center gap-2 p-1.5 pr-3 rounded-full glass-panel border border-cyan-500/30 bg-midnight-950/85 backdrop-blur-md shadow-xl hover:border-cyber-cyan/60 transition-all group">
          <button
            onClick={togglePlay}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isPlaying
                ? 'bg-cyber-cyan text-slate-950 shadow-neon-cyan animate-pulse'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
            title={isPlaying ? "Pause Ambient Music" : "Play Ambient Coding Music"}
            aria-label={isPlaying ? "Pause Ambient Music" : "Play Ambient Coding Music"}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-2 text-left"
            title="Expand Music Player"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <Headphones className="w-3 h-3 text-cyan-400" />
                <span className="text-[11px] font-bold text-white group-hover:text-cyber-cyan transition-colors">
                  {isPlaying ? currentTrack.name : 'Ambient Beats'}
                </span>
              </div>
              <p className="text-[9px] font-mono text-slate-400 hidden sm:block">
                {isPlaying ? 'Synthesizer Active' : 'Click to Play Ambient Audio'}
              </p>
            </div>

            {/* Mini equalizer */}
            <div className="flex items-end gap-0.5 h-4 ml-1">
              {visualizerHeights.slice(0, 4).map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`w-0.5 rounded-full ${
                    isPlaying ? 'bg-cyber-cyan' : 'bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

