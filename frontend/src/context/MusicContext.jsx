import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from '../utils/api';
import { BE_INTEHAAN_MOOD_LINES } from '../data/storyData';

const MusicContext = createContext(null);
const DEFAULT_YT_URL = 'https://www.youtube.com/watch?v=72kpFGVJyH8';
const FALLBACK_YT_ID = 'nPhHtahBlyI';

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : '';
}

function loadYouTubeIframeApi() {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (window.__ytApiPromise) {
    return window.__ytApiPromise;
  }
  window.__ytApiPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      resolve(window.YT);
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  });
  return window.__ytApiPromise;
}

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const ytHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const wantPlayRef = useRef(true);

  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [moodIndex, setMoodIndex] = useState(0);
  const [activeMode, setActiveMode] = useState('youtube'); // 'mp3' | 'youtube'
  const [audioConfig, setAudioConfig] = useState({
    trackTitle: 'Be Intehaan',
    artist: 'Atif Aslam & Sunidhi Chauhan',
    movie: 'Race 2',
    customAudioUrl: '',
    youtubeUrl: DEFAULT_YT_URL,
    preferMode: 'auto',
  });
  const [bundledMp3Available, setBundledMp3Available] = useState(false);
  const [playbackError, setPlaybackError] = useState('');

  useEffect(() => {
    api
      .getAudioConfig()
      .then(({ config, bundledMp3Available: hasBundled }) => {
        const merged = {
          ...config,
          youtubeUrl: config?.youtubeUrl || DEFAULT_YT_URL,
        };
        setAudioConfig(merged);
        setBundledMp3Available(Boolean(hasBundled));
        if (merged.customAudioUrl || hasBundled) {
          setActiveMode('mp3');
        } else {
          setActiveMode('youtube');
        }
      })
      .catch(() => {
        setActiveMode('youtube');
      });
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setMoodIndex((prev) => (prev + 1) % BE_INTEHAAN_MOOD_LINES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const rawMp3 = audioConfig.customAudioUrl || (bundledMp3Available ? '/audio/be-intehaan.mp3' : '');
  const apiOrigin = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  const mp3Src = rawMp3.startsWith('/uploads/') && apiOrigin ? `${apiOrigin}${rawMp3}` : rawMp3;
  const youtubeId = extractYouTubeId(audioConfig.youtubeUrl || DEFAULT_YT_URL) || '72kpFGVJyH8';

  // Initialize official YouTube IFrame API player for Be Intehaan
  useEffect(() => {
    if (activeMode !== 'youtube' || !youtubeId || !ytHostRef.current) return undefined;

    let cancelled = false;
    ytReadyRef.current = false;
    setYtReady(false);
    setPlaybackError('');

    loadYouTubeIframeApi().then((YT) => {
      if (cancelled || !ytHostRef.current) return;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
      }

      ytPlayerRef.current = new YT.Player(ytHostRef.current, {
        height: '180',
        width: '320',
        videoId: youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          loop: 1,
          playlist: youtubeId,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            setYtReady(true);
            event.target.setVolume(Math.round(volume * 100));
            const dur = event.target.getDuration();
            if (dur) setDuration(dur);
            if (wantPlayRef.current && hasEntered) {
              try {
                event.target.unMute();
                event.target.playVideo();
              } catch {
                // wait for gesture
              }
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const state = event.data;
            if (state === YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setPlaybackError('');
              const dur = event.target.getDuration();
              if (dur) setDuration(dur);
            } else if (state === YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (state === YT.PlayerState.ENDED) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            if (cancelled) return;
            // Fallback to primary official Tips Music video if current ID fails
            if (youtubeId !== FALLBACK_YT_ID && ytPlayerRef.current?.loadVideoById) {
              ytPlayerRef.current.loadVideoById(FALLBACK_YT_ID);
            } else {
              setPlaybackError(
                'YouTube embed was blocked in this browser. You can attach Be Intehaan.mp3 in player settings.'
              );
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
  }, [activeMode, youtubeId]);

  // Poll YouTube player progress bar
  useEffect(() => {
    if (activeMode !== 'youtube' || !isPlaying) return undefined;
    const id = setInterval(() => {
      const p = ytPlayerRef.current;
      if (p && typeof p.getCurrentTime === 'function' && typeof p.getDuration === 'function') {
        const c = p.getCurrentTime() || 0;
        const d = p.getDuration() || 0;
        setCurrentTime(c);
        setDuration(d);
        setProgress(d ? (c / d) * 100 : 0);
      }
    }, 500);
    return () => clearInterval(id);
  }, [activeMode, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (ytReadyRef.current && ytPlayerRef.current?.setVolume) {
      ytPlayerRef.current.setVolume(Math.round(volume * 100));
    }
  }, [volume]);

  const startPlayback = useCallback(async () => {
    wantPlayRef.current = true;
    if (activeMode === 'mp3' && mp3Src && audioRef.current) {
      try {
        audioRef.current.muted = false;
        audioRef.current.volume = volume;
        await audioRef.current.play();
        setIsPlaying(true);
        setPlaybackError('');
        return true;
      } catch {
        return false;
      }
    }

    if (activeMode === 'youtube' && ytPlayerRef.current) {
      try {
        if (ytReadyRef.current) {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(Math.round(volume * 100));
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
          return true;
        }
      } catch {
        return false;
      }
    }
    return false;
  }, [activeMode, mp3Src, volume]);

  const enterWebsiteAndPlay = useCallback(async () => {
    setHasEntered(true);
    wantPlayRef.current = true;
    await startPlayback();
  }, [startPlayback]);

  // Safety net: if user interacts anywhere before audio started, unlock playback immediately
  useEffect(() => {
    if (isPlaying) return undefined;
    const onFirstGesture = () => {
      if (wantPlayRef.current) {
        startPlayback();
      }
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [isPlaying, startPlayback]);

  const togglePlay = async () => {
    setHasEntered(true);
    if (activeMode === 'mp3' && mp3Src && audioRef.current) {
      if (isPlaying) {
        wantPlayRef.current = false;
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await startPlayback();
      }
      return;
    }

    if (activeMode === 'youtube' && ytPlayerRef.current && ytReadyRef.current) {
      if (isPlaying) {
        wantPlayRef.current = false;
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        await startPlayback();
      }
    }
  };

  const switchMode = (mode) => {
    if (audioRef.current) audioRef.current.pause();
    if (ytReadyRef.current && ytPlayerRef.current?.pauseVideo) {
      ytPlayerRef.current.pauseVideo();
    }
    setIsPlaying(false);
    setActiveMode(mode);
  };

  const seekTo = (pct) => {
    if (activeMode === 'mp3' && audioRef.current && duration > 0) {
      audioRef.current.currentTime = (pct / 100) * duration;
    } else if (
      activeMode === 'youtube' &&
      ytReadyRef.current &&
      ytPlayerRef.current?.seekTo &&
      duration > 0
    ) {
      const target = (pct / 100) * duration;
      ytPlayerRef.current.seekTo(target, true);
      setCurrentTime(target);
      setProgress(pct);
    }
  };

  const uploadMp3 = async (file) => {
    const res = await api.uploadAudioFile(file);
    setAudioConfig(res.config);
    switchMode('mp3');
    wantPlayRef.current = true;
    return res;
  };

  const saveYoutubeUrl = async (youtubeUrl) => {
    const res = await api.updateAudioConfig({ youtubeUrl, preferMode: 'youtube' });
    setAudioConfig(res.config);
    if (extractYouTubeId(youtubeUrl)) {
      switchMode('youtube');
      wantPlayRef.current = true;
    }
    return res;
  };

  return (
    <MusicContext.Provider
      value={{
        hasEntered,
        enterWebsiteAndPlay,
        isPlaying,
        ytReady,
        togglePlay,
        volume,
        setVolume,
        progress,
        duration,
        currentTime,
        seekTo,
        activeMode,
        switchMode,
        mp3Src,
        youtubeId,
        audioConfig,
        moodLine: BE_INTEHAAN_MOOD_LINES[moodIndex],
        playbackError,
        uploadMp3,
        saveYoutubeUrl,
      }}
    >
      {children}

      {/* Hidden-offscreen official YouTube player container (never display:none so playback works) */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: '2px',
          height: '2px',
          opacity: 0.001,
          pointerEvents: 'none',
          bottom: 0,
          right: 0,
          overflow: 'hidden',
        }}
      >
        <div ref={ytHostRef} />
      </div>

      {mp3Src && (
        <audio
          ref={audioRef}
          src={mp3Src}
          loop
          preload="auto"
          onTimeUpdate={() => {
            if (!audioRef.current) return;
            const d = audioRef.current.duration || 0;
            const c = audioRef.current.currentTime || 0;
            setDuration(d);
            setCurrentTime(c);
            setProgress(d ? (c / d) * 100 : 0);
          }}
          onEnded={() => setIsPlaying(false)}
        />
      )}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  return useContext(MusicContext);
}
