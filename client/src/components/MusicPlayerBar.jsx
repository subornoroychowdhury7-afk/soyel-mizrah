import React, { useState } from 'react';
import { Disc3, Pause, Play, Settings2, Upload, Volume2, X, Youtube } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function MusicPlayerBar() {
  const {
    isPlaying,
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
    playbackError,
    uploadMp3,
    saveYoutubeUrl,
  } = useMusic();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ytInput, setYtInput] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await uploadMp3(file);
      setStatusMsg('Uploaded & saved to MongoDB! Playing your Be Intehaan MP3.');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const handleSaveYoutube = async (e) => {
    e.preventDefault();
    if (!ytInput.trim()) return;
    try {
      await saveYoutubeUrl(ytInput);
      setStatusMsg('YouTube link saved! Playing Be Intehaan.');
      setYtInput('');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  return (
    <>
      <div className="music-bar" role="region" aria-label="Be Intehaan Music Player">
        <div className="music-bar-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
            <div className={`vinyl-disc ${isPlaying ? 'spinning' : ''}`}>
              <Disc3 size={18} color="#f0be8d" />
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <strong style={{ fontSize: '0.94rem', color: 'var(--ivory)' }}>
                  Be Intehaan — Race 2
                </strong>
                <div className={`eq-bars ${isPlaying ? 'playing' : ''}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: playbackError ? '#ff9eab' : 'var(--blush-muted)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '340px',
                }}
              >
                {playbackError
                  ? playbackError
                  : activeMode === 'mp3'
                  ? 'Atif Aslam & Sunidhi Chauhan • Local MP3'
                  : 'Atif Aslam & Sunidhi Chauhan • Official Tips Stream'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, maxWidth: '350px' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flex: 1 }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--blush-muted)' }}>
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => seekTo(Number(e.target.value))}
                style={{ flex: 1, accentColor: '#e68a98' }}
                aria-label="Seek song progress"
              />
              <span style={{ fontSize: '0.72rem', color: 'var(--blush-muted)' }}>
                {formatTime(duration)}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Volume2 size={16} color="#cbb3ba" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={{ width: '74px', accentColor: '#f0be8d' }}
              aria-label="Volume"
            />
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setDrawerOpen((v) => !v)}
              title="Audio source settings (MP3 / YouTube)"
            >
              <Settings2 size={15} />
            </button>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div className="modal-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: 0 }}>
                “Be Intehaan” Audio Source
              </h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDrawerOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <p style={{ color: 'var(--blush-muted)', fontSize: '0.9rem', marginTop: 0 }}>
              By default, the site streams the official <strong>Tips Official — Be Intehaan
              (Atif Aslam, Race 2)</strong> track. For 100% offline playback, you can also attach
              your own <code>Be Intehaan.mp3</code> file below.
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {youtubeId && (
                <button
                  type="button"
                  className={`filter-pill ${activeMode === 'youtube' ? 'active' : ''}`}
                  onClick={() => switchMode('youtube')}
                >
                  Official YouTube Stream
                </button>
              )}
              {mp3Src && (
                <button
                  type="button"
                  className={`filter-pill ${activeMode === 'mp3' ? 'active' : ''}`}
                  onClick={() => switchMode('mp3')}
                >
                  Local / Uploaded MP3
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  padding: '0.9rem 1rem',
                  borderRadius: '14px',
                  border: '1px dashed var(--border-rose)',
                  cursor: 'pointer',
                }}
              >
                <Upload size={18} color="#ff9eab" />
                <span>Upload “Be Intehaan.mp3” from your device</span>
                <input
                  type="file"
                  accept="audio/*,.mp3,.m4a,.wav"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>

              <form onSubmit={handleSaveYoutube} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <input
                  className="input"
                  style={{ flex: 1, minWidth: '220px' }}
                  placeholder="Or paste another YouTube URL..."
                  value={ytInput}
                  onChange={(e) => setYtInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Youtube size={15} />
                  Save Link
                </button>
              </form>

              {statusMsg && (
                <p style={{ color: 'var(--gold)', fontSize: '0.86rem', margin: 0 }}>{statusMsg}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
