import React, { useMemo, useState } from 'react';
import { BookmarkCheck, BookmarkPlus, Puzzle, RefreshCw, Sparkles, Wand2 } from 'lucide-react';
import { GALLERY_PHOTOS, SCRAMBLE_CLUES } from '../data/storyData';
import { api } from '../utils/api';

function isSolved(board) {
  for (let i = 0; i < 8; i += 1) {
    if (board[i] !== i) return false;
  }
  return board[8] === 8;
}

function createShuffledBoard() {
  const board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let emptyIdx = 8;
  let prevIdx = -1;
  // 28 valid random slides guarantee 100% solvability
  for (let step = 0; step < 28; step += 1) {
    const r = Math.floor(emptyIdx / 3);
    const c = emptyIdx % 3;
    const neighbors = [];
    if (r > 0) neighbors.push(emptyIdx - 3);
    if (r < 2) neighbors.push(emptyIdx + 3);
    if (c > 0) neighbors.push(emptyIdx - 1);
    if (c < 2) neighbors.push(emptyIdx + 1);
    const candidates = neighbors.filter((n) => n !== prevIdx);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    prevIdx = emptyIdx;
    emptyIdx = pick;
  }
  if (isSolved(board)) {
    [board[7], board[8]] = [board[8], board[7]];
  }
  return board;
}

function scrambleWord(word) {
  return word
    .split(' ')
    .map((part) => {
      const chars = part.split('');
      for (let i = chars.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      if (chars.join('') === part && chars.length > 1) {
        [chars[0], chars[1]] = [chars[1], chars[0]];
      }
      return chars.join('');
    })
    .join('  ');
}

export default function InteractivePuzzles({ pickupLines, progress, setProgress }) {
  const [tab, setTab] = useState('photo'); // 'photo' | 'scramble' | 'tease'

  // Sliding puzzle state
  const [photoIdx, setPhotoIdx] = useState(0);
  const [board, setBoard] = useState(() => createShuffledBoard());
  const [moves, setMoves] = useState(0);
  const [photoSolvedMsg, setPhotoSolvedMsg] = useState('');

  // Scramble state
  const [clueIdx, setClueIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [scrambleMsg, setScrambleMsg] = useState('');

  // Pickup line wheel state
  const [lineIdx, setLineIdx] = useState(0);

  const activePhoto = GALLERY_PHOTOS[photoIdx];
  const currentClue = SCRAMBLE_CLUES[clueIdx];
  const scrambledText = useMemo(() => scrambleWord(currentClue.answer), [currentClue]);

  const handleTileClick = async (idx) => {
    const emptyIdx = board.indexOf(8);
    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(emptyIdx / 3);
    const c2 = emptyIdx % 3;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    const next = [...board];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    const nextMoves = moves + 1;
    setBoard(next);
    setMoves(nextMoves);

    if (isSolved(next)) {
      setPhotoSolvedMsg(
        'Puzzle solved! Just like these tiles, my whole life clicks into place whenever you are near.'
      );
      try {
        const res = await api.savePuzzleSolved({
          puzzleId: 'sliding-photo',
          moves: nextMoves,
        });
        setProgress(res.progress);
      } catch {
        // ignore
      }
    }
  };

  const resetSliding = (nextPhotoIdx = photoIdx) => {
    setPhotoIdx(nextPhotoIdx);
    setBoard(createShuffledBoard());
    setMoves(0);
    setPhotoSolvedMsg('');
  };

  const handleScrambleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = guess.trim().toUpperCase().replace(/\s+/g, ' ');
    if (!cleaned) return;
    if (cleaned === currentClue.answer) {
      setScrambleMsg(`Unlocked: "${currentClue.pickupLine}"`);
      setGuess('');
      try {
        const res = await api.savePuzzleSolved({ puzzleId: currentClue.id });
        setProgress(res.progress);
      } catch {
        // ignore
      }
    } else {
      setScrambleMsg(
        'Not quite, cutie! Hint: think about Soyel’s Duke prank, the school stairs, or Race 2.'
      );
    }
  };

  const drawPickupLine = () => {
    if (!pickupLines.length) return;
    const next = (lineIdx + 1 + Math.floor(Math.random() * Math.max(1, pickupLines.length - 1))) % pickupLines.length;
    setLineIdx(next);
  };

  const activePickup = pickupLines[lineIdx];
  const isFav = activePickup && progress?.favoritePickupLines?.includes(activePickup.line);

  const toggleFav = async () => {
    if (!activePickup) return;
    const res = await api.toggleFavoriteLine(activePickup.line);
    setProgress(res.progress);
  };

  return (
    <div id="puzzles" className="glass-card">
      <div style={{ marginBottom: '1rem' }}>
        <span className="section-kicker" style={{ marginBottom: '0.4rem' }}>
          <Puzzle size={13} />
          Interactive Puzzles &amp; Teasers
        </span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', margin: 0 }}>
          Solve &amp; Get Teased with Pickup Lines
        </h3>
      </div>

      <div className="puzzle-tabs">
        <button
          type="button"
          className={`filter-pill ${tab === 'photo' ? 'active' : ''}`}
          onClick={() => setTab('photo')}
        >
          Photo Tile Puzzle
        </button>
        <button
          type="button"
          className={`filter-pill ${tab === 'scramble' ? 'active' : ''}`}
          onClick={() => setTab('scramble')}
        >
          Memory Word Cipher
        </button>
        <button
          type="button"
          className={`filter-pill ${tab === 'tease' ? 'active' : ''}`}
          onClick={() => setTab('tease')}
        >
          Pickup Line Teaser
        </button>
      </div>

      {tab === 'photo' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.86rem', color: 'var(--blush-muted)' }}>
              Moves: <strong style={{ color: 'var(--ivory)' }}>{moves}</strong>
              {progress?.bestSlidingMoves ? ` • Best: ${progress.bestSlidingMoves}` : ''}
            </span>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <select
                className="select"
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                value={photoIdx}
                onChange={(e) => resetSliding(Number(e.target.value))}
              >
                {GALLERY_PHOTOS.map((p, idx) => (
                  <option key={p.id} value={idx}>
                    {p.title}
                  </option>
                ))}
              </select>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => resetSliding(photoIdx)}>
                <RefreshCw size={14} />
                Shuffle
              </button>
            </div>
          </div>

          <div className="sliding-board">
            {board.map((tileVal, idx) => {
              if (tileVal === 8) {
                return <div key={idx} className="sliding-tile empty" />;
              }
              const row = Math.floor(tileVal / 3);
              const col = tileVal % 3;
              return (
                <button
                  key={idx}
                  type="button"
                  className="sliding-tile"
                  onClick={() => handleTileClick(idx)}
                  style={{
                    backgroundImage: `url(${activePhoto.src})`,
                    backgroundPosition: `${col * 50}% ${row * 50}%`,
                  }}
                  aria-label={`Puzzle tile ${tileVal + 1}`}
                >
                  <span className="tile-num">{tileVal + 1}</span>
                </button>
              );
            })}
          </div>

          {photoSolvedMsg && (
            <div className="pickup-banner">
              <p className="script-accent" style={{ fontSize: '1.25rem', margin: 0, color: '#ffd0da' }}>
                {photoSolvedMsg}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'scramble' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--gold)' }}>
              Clue {clueIdx + 1} of {SCRAMBLE_CLUES.length}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setClueIdx((i) => (i + 1) % SCRAMBLE_CLUES.length);
                setScrambleMsg('');
                setGuess('');
              }}
            >
              Next Clue
            </button>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-soft)',
              borderRadius: '16px',
              padding: '1.25rem',
              textAlign: 'center',
              marginBottom: '1rem',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: 'var(--blush-muted)', marginBottom: '0.4rem' }}>
              Unscramble This Memory Word:
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '0.18em', color: 'var(--gold)' }}>
              {scrambledText}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--blush-muted)', margin: '0.6rem 0 0' }}>
              Hint: {currentClue.hint}
            </p>
          </div>

          <form onSubmit={handleScrambleSubmit} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <input
              className="input"
              style={{ flex: 1, minWidth: '180px' }}
              placeholder="Type your answer..."
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Check Answer
            </button>
          </form>

          {scrambleMsg && (
            <div className="pickup-banner">
              <p className="script-accent" style={{ fontSize: '1.24rem', margin: 0, color: '#ffd0da' }}>
                {scrambleMsg}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'tease' && (
        <div>
          <p style={{ color: 'var(--blush-muted)', fontSize: '0.92rem', marginTop: 0 }}>
            Tap the button below whenever Mizrah acts grumpy—guaranteed cheesy smile recovery:
          </p>

          {activePickup && (
            <div className="pickup-banner" style={{ marginTop: 0, marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--gold)', marginBottom: '0.35rem' }}>
                <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                {activePickup.category}
              </div>
              <p className="script-accent" style={{ fontSize: '1.42rem', margin: 0, color: '#ffe0e7' }}>
                “{activePickup.line}”
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={drawPickupLine}>
              <Wand2 size={16} />
              Tease Mizrah Again
            </button>

            {activePickup && (
              <button type="button" className="btn btn-ghost" onClick={toggleFav}>
                {isFav ? <BookmarkCheck size={16} color="#f0be8d" /> : <BookmarkPlus size={16} />}
                <span>{isFav ? 'Saved to Favorites' : 'Save Favorite'}</span>
              </button>
            )}
          </div>

          {progress?.favoritePickupLines?.length > 0 && (
            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px dashed rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                Saved Favorite Lines ({progress.favoritePickupLines.length})
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--blush-muted)', fontSize: '0.88rem' }}>
                {progress.favoritePickupLines.slice(0, 4).map((line) => (
                  <li key={line} style={{ marginBottom: '0.3rem' }}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
