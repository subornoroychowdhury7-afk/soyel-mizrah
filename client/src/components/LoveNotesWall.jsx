import React, { useState } from 'react';
import { HeartHandshake, Pin, Send, Sparkles, Trash2 } from 'lucide-react';
import { api } from '../utils/api';

export default function LoveNotesWall({ notes, setNotes, pickupLines }) {
  const [author, setAuthor] = useState('Sk Soyel Aftab');
  const [mood, setMood] = useState('romantic');
  const [message, setMessage] = useState('');
  const [pickupLine, setPickupLine] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    try {
      const { note } = await api.createNote({
        author,
        recipient: author === 'Mizrah' ? 'Sk Soyel Aftab' : 'Mizrah',
        message,
        pickupLine,
        mood,
      });
      setNotes((prev) => [note, ...prev]);
      setMessage('');
      setPickupLine('');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePin = async (id) => {
    const { note } = await api.togglePinNote(id);
    setNotes((prev) =>
      prev
        .map((n) => (n._id === id ? note : n))
        .sort((a, b) => Number(b.isPinned) - Number(a.isPinned))
    );
  };

  const handleDelete = async (id) => {
    await api.deleteNote(id);
    setNotes((prev) => prev.filter((n) => n._id !== id));
  };

  const insertRandomTease = () => {
    if (!pickupLines.length) return;
    const item = pickupLines[Math.floor(Math.random() * pickupLines.length)];
    setPickupLine(item.line);
  };

  return (
    <section id="notes" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <HeartHandshake size={14} />
            <span>Our Private Guestbook</span>
          </div>
          <h2 className="section-title">Love Notes &amp; Playful Promises</h2>
          <p className="section-subtitle">
            Write a note, attach a cheeky pickup line, and pin your favorites to our MongoDB
            wall.
          </p>
        </div>

        <div className="notes-layout">
          <form className="glass-card" onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', margin: 0 }}>
              Drop a Note
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <select
                className="select"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              >
                <option value="Sk Soyel Aftab">From: Sk Soyel Aftab</option>
                <option value="Mizrah">From: Mizrah</option>
              </select>

              <select className="select" value={mood} onChange={(e) => setMood(e.target.value)}>
                <option value="romantic">Mood: Romantic</option>
                <option value="teasing">Mood: Teasing</option>
                <option value="grateful">Mood: Grateful</option>
                <option value="forever">Mood: Forever</option>
              </select>
            </div>

            <textarea
              className="textarea"
              rows={4}
              required
              placeholder="Write something sweet—or scold Soyel again about those school stairs..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
              <input
                className="input"
                style={{ flex: 1, minWidth: '180px' }}
                placeholder="Optional pickup line..."
                value={pickupLine}
                onChange={(e) => setPickupLine(e.target.value)}
              />
              <button type="button" className="btn btn-ghost btn-sm" onClick={insertRandomTease}>
                <Sparkles size={14} />
                Auto Tease
              </button>
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={15} />
              {submitting ? 'Saving Note...' : 'Post Note to Wall'}
            </button>
          </form>

          <div className="notes-grid">
            {notes.map((note) => (
              <article key={note._id} className={`note-card ${note.isPinned ? 'pinned' : ''}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', gap: '0.5rem' }}>
                  <div>
                    <strong style={{ color: 'var(--gold)', fontSize: '0.95rem' }}>{note.author}</strong>
                    <span style={{ color: 'var(--blush-muted)', fontSize: '0.8rem', marginLeft: '0.45rem' }}>
                      → {note.recipient} • {note.mood}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handlePin(note._id)}
                      title={note.isPinned ? 'Unpin note' : 'Pin note'}
                    >
                      <Pin size={13} color={note.isPinned ? '#f0be8d' : '#cbb3ba'} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleDelete(note._id)}
                      title="Delete note"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <p style={{ margin: '0 0 0.5rem', lineHeight: 1.65 }}>{note.message}</p>

                {note.pickupLine && (
                  <div className="script-accent" style={{ fontSize: '1.16rem', color: '#ffbfd0' }}>
                    “{note.pickupLine}”
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
