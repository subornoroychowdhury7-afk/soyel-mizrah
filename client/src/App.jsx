import React, { useEffect, useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import { MusicProvider } from './context/MusicContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MilestoneStats from './components/MilestoneStats';
import MemoriesTimeline from './components/MemoriesTimeline';
import PhotoGallery from './components/PhotoGallery';
import TeaseQuiz from './components/TeaseQuiz';
import InteractivePuzzles from './components/InteractivePuzzles';
import LoveNotesWall from './components/LoveNotesWall';
import MusicPlayerBar from './components/MusicPlayerBar';
import WelcomeGate from './components/WelcomeGate';
import Footer from './components/Footer';
import { api } from './utils/api';

export default function App() {
  const [memories, setMemories] = useState([]);
  const [notes, setNotes] = useState([]);
  const [pickupLines, setPickupLines] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    Promise.all([
      api.getMemories(),
      api.getNotes(),
      api.getPickupLines(),
      api.getProgress(),
    ])
      .then(([memRes, noteRes, linesRes, progRes]) => {
        setMemories(memRes.memories || []);
        setNotes(noteRes.notes || []);
        setPickupLines(linesRes.pickupLines || []);
        setProgress(progRes.progress || null);
      })
      .catch((err) => {
        setApiError(err.message || 'Unable to connect to backend server.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <MusicProvider>
      <WelcomeGate />
      <Navbar />
      <main>
        <HeroSection />
        <MilestoneStats />

        {apiError && (
          <div className="container" style={{ marginBottom: '1.5rem' }}>
            <div className="glass-card" style={{ borderColor: 'var(--rose)', color: '#ffd0da' }}>
              Backend notice: {apiError}
            </div>
          </div>
        )}

        {loading ? (
          <div className="container" style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--gold)' }}>
            Loading Sk Soyel Aftab ♥ Mizrah’s memories...
          </div>
        ) : (
          <MemoriesTimeline memories={memories} setMemories={setMemories} />
        )}

        <PhotoGallery />

        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Gamepad2 size={14} />
                <span>Play &amp; Blush</span>
              </div>
              <h2 className="section-title">Tease Quizzes &amp; Interactive Puzzles</h2>
              <p className="section-subtitle">
                Every clue, tile, and quiz answer hides a playful pickup line made especially to
                make Mizrah smile (or pretend to scold Soyel again).
              </p>
            </div>

            <div className="interactive-grid">
              <TeaseQuiz progress={progress} setProgress={setProgress} />
              <InteractivePuzzles
                pickupLines={pickupLines}
                progress={progress}
                setProgress={setProgress}
              />
            </div>
          </div>
        </section>

        <LoveNotesWall notes={notes} setNotes={setNotes} pickupLines={pickupLines} />
      </main>
      <Footer />
      <MusicPlayerBar />
    </MusicProvider>
  );
}
