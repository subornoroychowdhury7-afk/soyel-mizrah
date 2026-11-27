import React from 'react';
import { Heart, Music2 } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function Navbar() {
  const { isPlaying, togglePlay } = useMusic();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <div className="brand-monogram">S♥M</div>
          <div className="brand-text">
            <strong>Soyel &amp; Mizrah</strong>
            <span>SINCE OCT 28, 2024</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#memories">Memories</a>
          <a href="#gallery">Photos</a>
          <a href="#quiz">Tease Quiz</a>
          <a href="#puzzles">Puzzles</a>
          <a href="#notes">Love Notes</a>
        </nav>

        <button type="button" className="nav-pill" onClick={togglePlay}>
          <Music2 size={15} />
          <span>{isPlaying ? 'Playing: Be Intehaan' : 'Play Be Intehaan'}</span>
          <Heart size={13} fill="currentColor" />
        </button>
      </div>
    </header>
  );
}
