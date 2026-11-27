import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/storyData';

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <Camera size={14} />
            <span>Captured Frames</span>
          </div>
          <h2 className="section-title">Five Frames of Soyel &amp; Mizrah</h2>
          <p className="section-subtitle">
            Click any Polaroid to view it up close—each snapshot carries a piece of our favorite
            days together.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="gallery-item"
              onClick={() => setSelected(photo)}
            >
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <figcaption>
                <strong>{photo.title}</strong>
                <span>{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="modal-panel"
            style={{ width: 'min(680px, 95vw)', textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                {selected.title}
              </strong>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>
                <X size={16} />
              </button>
            </div>
            <img
              src={selected.src}
              alt={selected.title}
              style={{
                maxHeight: '65vh',
                width: 'auto',
                margin: '0 auto 1rem',
                borderRadius: '14px',
              }}
            />
            <p style={{ color: 'var(--gold)', margin: 0 }}>{selected.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
