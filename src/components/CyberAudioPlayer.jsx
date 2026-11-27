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
  Repeat,
  Shuffle,
  Disc3,
  Heart
} from 'lucide-react';

const BOLLYWOOD_PLAYLIST = [
  {
    id: 'channa-mereya',
    title: 'Channa Mereya',
    artist: 'Arijit Singh • Pritam',
    movie: 'Ae Dil Hai Mushkil',
    duration: '04:49',
    category: 'Bollywood Romantic',
    cover: '🎵',
    url: 'https://archive.org/download/best-of-2016-bollywood-songs/Ae%20Dil%20Hai%20Mushkil%20%282016%29%20-%2003%20-%20Channa%20Mereya.mp3'
  },
  {
    id: 'soch-na-sake',
    title: 'Soch Na Sake',
    artist: 'Arijit Singh & Tulsi Kumar',
    movie: 'Airlift',
    duration: '04:43',
    category: 'Bollywood Soul',
    cover: '💫',
    url: 'https://archive.org/download/best-of-2016-bollywood-songs/Airlift%20%282016%29%20-%2001%20-%20Soch%20Na%20Sake.mp3'
  },
  {
    id: 'tere-bin',
    title: 'Tere Bin',
    artist: 'Sonu Nigam & Shreya Ghoshal',
    movie: 'Wazir',
    duration: '04:06',
    category: 'Bollywood Melody',
    cover: '✨',
    url: 'https://archive.org/download/best-of-2016-bollywood-songs/Wazir%20%282016%29%20-%2001%20-%20Tere%20Bin.mp3'
  },
  {
    id: 'bulleya',
    title: 'Bulleya',
    artist: 'Amit Mishra & Shilpa Rao',
    movie: 'Ae Dil Hai Mushkil',
    duration: '05:48',
    category: 'Sufi Rock',
    cover: '🎸',
    url: 'https://archive.org/download/best-of-2016-bollywood-songs/Ae%20Dil%20Hai%20Mushkil%20%282016%29%20-%2002%20-%20Bulleya.mp3'
  },
  {
    id: 'toota-jo-kabhi-tara',
    title: 'Toota Jo Kabhi Tara',
    artist: 'Atif Aslam & Sumedha Karmahe',
    movie: 'A Flying Jatt',
    duration: '05:06',
    category: 'Bollywood Acoustic',
    cover: '🌙',
    url: 'https://archive.org/download/best-of-2016-bollywood-songs/A%20Flying%20Jatt%20%282016%29%20-%2002%20-%20Toota%20Jo%20Kabhi%20Tara.mp3'
  }
];

export default function CyberAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [visualizerHeights, setVisualizerHeights] = useState([20, 50, 80, 40, 90, 60, 45, 30]);

  const audioRef = useRef(null);
  const animationFrameRef = useRef(null);

  const currentTrack = BOLLYWOOD_PLAYLIST[trackIndex];

  // Initialize Audio Element
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    audio.src = currentTrack.url;
    audio.volume = isMuted ? 0 : volume;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setIsLoading(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };

    const handleEnded = () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        nextTrack();
      }
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  // Update track src on index change
  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    setIsLoading(true);
    audio.src = currentTrack.url;
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        setIsLoading(false);
      });
    }
  }, [trackIndex]);

  // Volume change effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Play / Pause toggle
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsLoading(false);
        });
    }
  };

  // Next / Prev handlers
  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % BOLLYWOOD_PLAYLIST.length);
  };

  const prevTrack = () => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
    } else {
      setTrackIndex((prev) => (prev - 1 + BOLLYWOOD_PLAYLIST.length) % BOLLYWOOD_PLAYLIST.length);
    }
  };

  // Seek bar
  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    setCurrentTime(seekTime);
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
    }
  };

  // Format seconds to mm:ss
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Volume change slider
  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (isMuted && val > 0) setIsMuted(false);
  };

  // Equalizer visualizer animation
  useEffect(() => {
    let frameId;
    const animateVisualizer = () => {
      if (isPlaying) {
        setVisualizerHeights((prev) =>
          prev.map(() => Math.floor(Math.random() * 80) + 15)
        );
      } else {
        setVisualizerHeights([15, 20, 15, 25, 18, 15, 22, 15]);
      }
      frameId = setTimeout(() => {
        animationFrameRef.current = requestAnimationFrame(animateVisualizer);
      }, 100);
    };

    animationFrameRef.current = requestAnimationFrame(animateVisualizer);

    return () => {
      clearTimeout(frameId);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      {/* Expanded Cyber Player Deck */}
      {isExpanded ? (
        <div className="glass-panel w-80 sm:w-96 p-4 sm:p-5 rounded-2xl border border-cyan-500/30 shadow-2xl bg-midnight-950/95 backdrop-blur-2xl space-y-4 animate-fadeIn text-slate-100">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isPlaying ? 'bg-cyber-cyan opacity-75' : 'bg-slate-600'}`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isPlaying ? 'bg-cyber-cyan' : 'bg-slate-600'}`}></span>
              </span>
              <span className="text-xs font-mono tracking-wider uppercase text-cyber-cyan font-bold flex items-center gap-1.5">
                <Disc3 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
                Bollywood Soundstage
              </span>
            </div>

            <button
              onClick={() => setIsExpanded(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              title="Minimize player"
              aria-label="Minimize player"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Current Song Display Card */}
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3.5">
            {/* Spinning Vinyl Album Thumbnail */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyber-cyan/30 flex items-center justify-center text-2xl flex-shrink-0 shadow-inner">
              <span>{currentTrack.cover}</span>
            </div>

            <div className="min-w-0 flex-1 space-y-0.5">
              <h4 className="text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-cyber-cyan truncate font-medium">
                {currentTrack.artist}
              </p>
              <p className="text-[10px] font-mono text-slate-400 truncate">
                {currentTrack.movie} • {currentTrack.category}
              </p>
            </div>

            {/* Neon Visualizer Equalizer */}
            <div className="flex items-end gap-1 h-8 flex-shrink-0 px-1.5 py-0.5 bg-slate-950/80 rounded-lg border border-slate-800">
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

          {/* Progress Seek Bar */}
          <div className="space-y-1.5">
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="1"
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              aria-label="Track progress slider"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{duration ? formatTime(duration) : currentTrack.duration}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={() => setIsRepeat(!isRepeat)}
              className={`p-2 rounded-xl border transition-all ${
                isRepeat 
                  ? 'bg-cyan-950/80 border-cyber-cyan text-cyber-cyan' 
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title={isRepeat ? "Repeat active" : "Repeat off"}
              aria-label="Toggle repeat"
            >
              <Repeat className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={prevTrack}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all active:scale-95"
              aria-label="Previous song"
              title="Previous song"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            {/* Main Play/Pause Button */}
            <button
              onClick={togglePlay}
              disabled={isLoading}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all shadow-lg active:scale-95 ${
                isPlaying
                  ? 'bg-cyan-950 text-cyan-300 border border-cyber-cyan shadow-cyan-950/80'
                  : 'bg-gradient-to-r from-cyber-cyan via-cyan-400 to-cyber-cyan text-slate-950 hover:shadow-neon-cyan'
              }`}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <button
              onClick={nextTrack}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all active:scale-95"
              aria-label="Next song"
              title="Next song"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Volume Quick Toggle */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white transition-all"
              title={isMuted ? "Unmute" : "Mute"}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
              )}
            </button>
          </div>

          {/* Volume Slider Bar */}
          <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
            <span className="text-[10px] font-mono text-slate-400">Vol:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              aria-label="Volume slider"
            />
            <span className="text-[10px] font-mono text-slate-400 w-8 text-right">
              {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
            </span>
          </div>

          {/* Playlist Track Selection Drawer */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              Bollywood Tracklist ({BOLLYWOOD_PLAYLIST.length} Songs):
            </span>
            <div className="space-y-1 max-h-36 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
              {BOLLYWOOD_PLAYLIST.map((song, i) => (
                <button
                  key={song.id}
                  onClick={() => {
                    setTrackIndex(i);
                    setIsPlaying(true);
                  }}
                  className={`w-full p-2 rounded-xl text-left flex items-center justify-between transition-all border ${
                    trackIndex === i
                      ? 'bg-cyan-950/70 border-cyber-cyan/50 text-white shadow-sm'
                      : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs">{song.cover}</span>
                    <div className="min-w-0">
                      <p className={`text-xs truncate ${trackIndex === i ? 'font-bold text-cyber-cyan' : 'font-medium'}`}>
                        {song.title}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {song.artist}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 ml-2 flex-shrink-0">
                    {song.duration}
                  </span>
                </button>
              ))}
            </div>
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
            title={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
            aria-label={isPlaying ? "Pause music" : "Play music"}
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
            title="Expand Bollywood Music Player"
          >
            <div className="space-y-0.5 max-w-[150px] sm:max-w-[180px]">
              <div className="flex items-center gap-1.5 truncate">
                <Music className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                <span className="text-[11px] font-bold text-white group-hover:text-cyber-cyan transition-colors truncate">
                  {currentTrack.title}
                </span>
              </div>
              <p className="text-[9px] font-mono text-slate-400 truncate">
                {isPlaying ? currentTrack.artist : 'Click for Bollywood Music'}
              </p>
            </div>

            {/* Mini equalizer bars */}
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
