import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--ivory)', margin: '0 0 0.35rem' }}>
          Crafted with <Heart size={16} color="#ff9eab" fill="#ff9eab" style={{ verticalAlign: 'middle' }} /> by Sk Soyel Aftab for Mizrah
        </p>
        <p style={{ margin: 0, fontSize: '0.86rem' }}>
          Mizrah’s Birthday: August 31, 2008 • Anniversary: October 28, 2024 • Soundtrack: Be Intehaan (Race 2)
        </p>
      </div>
    </footer>
  );
}
