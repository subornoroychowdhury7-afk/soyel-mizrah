import React, { useEffect, useState } from 'react';
import { Heart, Music, Sparkles } from 'lucide-react';
import { COUPLE } from '../data/storyData';
import { useMusic } from '../context/MusicContext';

function computeTimeSince(startIso) {
  const start = new Date(startIso);
  const now = new Date();
  const diffMs = Math.max(0, now - start);

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours,
    minutes,
    seconds,
  };
}

export default function HeroSection() {
  const [elapsed, setElapsed] = useState(() => computeTimeSince(COUPLE.anniversary));
  const { isPlaying, togglePlay, moodLine } = useMusic();

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(computeTimeSince(COUPLE.anniversary));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>Anniversary: Oct 28, 2024 • Mizrah’s Day: Aug 31, 2008</span>
          </div>

          <h1 className="hero-title">
            {COUPLE.boyfriend}
            <span className="heart-amp">♥</span>
            {COUPLE.girlfriend}
          </h1>

          <p className="hero-lead">
            From a dramatic first meeting on the school stairs (and a trip straight to the
            principal’s office) to toy-bike pranks and endless late-night laughs—this little corner
            of the internet is built only for you, Mizrah.
          </p>

          <div className="hero-actions">
            <a href="#memories" className="btn btn-primary">
              <Heart size={17} fill="currentColor" />
              Read Our Memories
            </a>
            <button type="button" className="btn btn-ghost" onClick={togglePlay}>
              <Music size={17} />
              {isPlaying ? 'Pause “Be Intehaan”' : 'Play “Be Intehaan” (Race 2)'}
            </button>
            <a href="#quiz" className="btn btn-ghost">
              Tease Mode Quiz
            </a>
          </div>

          <div className="timer-card">
            <div className="timer-label">
              <span>Together Since October 28, 2024</span>
              <span className="script-accent" style={{ fontSize: '1rem', textTransform: 'none' }}>
                {moodLine}
              </span>
            </div>
            <div className="timer-grid">
              <div className="timer-box">
                <strong>{elapsed.years}</strong>
                <span>Years</span>
              </div>
              <div className="timer-box">
                <strong>{elapsed.months}</strong>
                <span>Months</span>
              </div>
              <div className="timer-box">
                <strong>{elapsed.days}</strong>
                <span>Days</span>
              </div>
              <div className="timer-box">
                <strong>{String(elapsed.hours).padStart(2, '0')}</strong>
                <span>Hours</span>
              </div>
              <div className="timer-box">
                <strong>{String(elapsed.minutes).padStart(2, '0')}</strong>
                <span>Mins</span>
              </div>
              <div className="timer-box">
                <strong>{String(elapsed.seconds).padStart(2, '0')}</strong>
                <span>Secs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-collage">
          <div className="polaroid-float polaroid-float-top">
            <img src="/photos/watch-hand.jpg" alt="Mizrah resting her hand over Soyel's watch" />
          </div>

          <div className="polaroid-main">
            <img src="/photos/turf-smile.jpg" alt="Sk Soyel Aftab and Mizrah smiling together" />
            <div className="polaroid-caption">Be Intehaan — Soyel &amp; Mizrah</div>
          </div>

          <div className="polaroid-float polaroid-float-bottom">
            <img src="/photos/mehndi-hands.jpg" alt="Holding hands with mehndi and silver bangles" />
          </div>
        </div>
      </div>
    </section>
  );
}
