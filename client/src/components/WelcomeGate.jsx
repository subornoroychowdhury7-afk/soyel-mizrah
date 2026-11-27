import React from 'react';
import { Heart, Music2, Sparkles } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function WelcomeGate() {
  const { hasEntered, enterWebsiteAndPlay, ytReady, activeMode, mp3Src } = useMusic();

  if (hasEntered) return null;

  const isAudioReady = activeMode === 'mp3' ? Boolean(mp3Src) : ytReady;

  return (
    <div className="welcome-gate" role="dialog" aria-modal="true" aria-label="Welcome Mizrah">
      <div className="welcome-card">
        <div className="welcome-photo-ring">
          <img src="/photos/turf-smile.jpg" alt="Sk Soyel Aftab and Mizrah" />
        </div>

        <div className="section-kicker" style={{ marginBottom: '0.75rem' }}>
          <Sparkles size={13} />
          <span>Made With Love By Sk Soyel Aftab</span>
        </div>

        <h2 className="welcome-title">
          Hey Mizrah <span className="heart-amp">♥</span>
        </h2>

        <p className="welcome-copy">
          Put your sound up—our song <strong>“Be Intehaan” (Atif Aslam • Race 2)</strong> is queued
          and ready to play the moment you step inside.
        </p>

        <button
          type="button"
          className="btn btn-primary welcome-btn"
          onClick={enterWebsiteAndPlay}
        >
          <Music2 size={18} />
          <span>{isAudioReady ? 'Enter & Play “Be Intehaan”' : 'Enter Our Story ♥'}</span>
          <Heart size={16} fill="currentColor" />
        </button>

        <p className="welcome-hint">
          {isAudioReady
            ? 'Be Intehaan is buffered & ready — tap to begin'
            : 'Loading Be Intehaan stream — tap anytime to enter & play'}
        </p>
      </div>
    </div>
  );
}
