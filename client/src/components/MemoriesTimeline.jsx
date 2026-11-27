import React, { useState } from 'react';
import { Heart, MessageCircleHeart, Plus, Sparkles, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/storyData';
import { api } from '../utils/api';

const CATEGORIES = [
  { id: 'all', label: 'All Chapters' },
  { id: 'first-meet', label: 'School Stairs' },
  { id: 'prank', label: 'Duke Toy Bike' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'moment', label: 'Moments' },
];

export default function MemoriesTimeline({ memories, setMemories }) {
  const [filter, setFilter] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [reactTargetId, setReactTargetId] = useState(null);
  const [reactAuthor, setReactAuthor] = useState('Mizrah');
  const [reactText, setReactText] = useState('');
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    dateLabel: '',
    category: 'moment',
    story: '',
    teaseLine: '',
    photoUrl: GALLERY_PHOTOS[0].src,
  });
  const [saving, setSaving] = useState(false);

  const visibleMemories =
    filter === 'all' ? memories : memories.filter((m) => m.category === filter);

  const handleLike = async (id) => {
    try {
      const { memory } = await api.likeMemory(id);
      setMemories((prev) => prev.map((m) => (m._id === id ? memory : m)));
    } catch {
      // ignore transient error
    }
  };

  const handleAddReaction = async (e, id) => {
    e.preventDefault();
    if (!reactText.trim()) return;
    try {
      const { memory } = await api.reactMemory(id, {
        author: reactAuthor,
        text: reactText,
      });
      setMemories((prev) => prev.map((m) => (m._id === id ? memory : m)));
      setReactText('');
      setReactTargetId(null);
    } catch {
      // ignore
    }
  };

  const handleCreateMemory = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.dateLabel.trim() || !form.story.trim()) return;
    setSaving(true);
    try {
      const { memory } = await api.createMemory(form);
      setMemories((prev) => [...prev, memory]);
      setForm({
        title: '',
        subtitle: '',
        dateLabel: '',
        category: 'moment',
        story: '',
        teaseLine: '',
        photoUrl: GALLERY_PHOTOS[0].src,
      });
      setOpenModal(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="memories" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <Sparkles size={14} />
            <span>Our Story Chapters</span>
          </div>
          <h2 className="section-title">Memories Written in Laughter &amp; Love</h2>
          <p className="section-subtitle">
            Every chaotic school day, every harmless prank, and every reason you still scold me
            today—saved forever in our MongoDB memory book.
          </p>
        </div>

        <div className="memories-toolbar">
          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpenModal(true)}>
            <Plus size={16} />
            Add New Memory
          </button>
        </div>

        <div className="memories-list">
          {visibleMemories.map((memory) => (
            <article
              key={memory._id}
              className={`memory-card ${memory.isFeatured ? 'featured' : ''}`}
            >
              <div className="memory-photo-wrap">
                <img
                  src={memory.photoUrl || '/photos/turf-smile.jpg'}
                  alt={memory.title}
                  loading="lazy"
                />
              </div>

              <div>
                <span className="memory-date-tag">{memory.dateLabel}</span>
                <h3 className="memory-title">{memory.title}</h3>
                {memory.subtitle && <p className="memory-subtitle">{memory.subtitle}</p>}
                <p className="memory-story">{memory.story}</p>

                {memory.teaseLine && (
                  <div className="tease-callout">“{memory.teaseLine}”</div>
                )}

                <div className="memory-footer">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleLike(memory._id)}
                  >
                    <Heart size={15} color="#ff9eab" fill="#ff9eab" />
                    <span>{memory.likes} Hearts</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setReactTargetId(reactTargetId === memory._id ? null : memory._id)
                    }
                  >
                    <MessageCircleHeart size={15} />
                    <span>Leave a Reply ({memory.reactions?.length || 0})</span>
                  </button>
                </div>

                {(memory.reactions?.length > 0 || reactTargetId === memory._id) && (
                  <div className="reaction-list">
                    {memory.reactions?.map((r, idx) => (
                      <div key={r._id || idx} className="reaction-item">
                        <strong>{r.author}:</strong> {r.text}
                      </div>
                    ))}

                    {reactTargetId === memory._id && (
                      <form
                        className="reaction-form"
                        onSubmit={(e) => handleAddReaction(e, memory._id)}
                      >
                        <select
                          className="select"
                          value={reactAuthor}
                          onChange={(e) => setReactAuthor(e.target.value)}
                        >
                          <option value="Mizrah">Mizrah</option>
                          <option value="Sk Soyel Aftab">Sk Soyel Aftab</option>
                        </select>
                        <input
                          className="input"
                          style={{ flex: 1, minWidth: '180px' }}
                          placeholder="Add a sweet comeback or scolding..."
                          value={reactText}
                          onChange={(e) => setReactText(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary btn-sm">
                          Post
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {openModal && (
        <div className="modal-backdrop" onClick={() => setOpenModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: 0 }}>
                Save a New Memory
              </h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpenModal(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateMemory} style={{ display: 'grid', gap: '0.85rem' }}>
              <input
                className="input"
                required
                placeholder="Memory title (e.g., Late Night Ice Cream)"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <input
                className="input"
                placeholder="Short subtitle"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <input
                  className="input"
                  required
                  placeholder="Date or season label"
                  value={form.dateLabel}
                  onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                />
                <select
                  className="select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="moment">Moment</option>
                  <option value="first-meet">First Meet</option>
                  <option value="prank">Prank / Tease</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="birthday">Birthday</option>
                </select>
              </div>
              <select
                className="select"
                value={form.photoUrl}
                onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
              >
                {GALLERY_PHOTOS.map((p) => (
                  <option key={p.id} value={p.src}>
                    Photo: {p.title}
                  </option>
                ))}
              </select>
              <textarea
                className="textarea"
                rows={4}
                required
                placeholder="Write the memory..."
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
              />
              <input
                className="input"
                placeholder="Optional pickup line / tease quote"
                value={form.teaseLine}
                onChange={(e) => setForm({ ...form, teaseLine: e.target.value })}
              />
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving to MongoDB...' : 'Save Memory Forever'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
