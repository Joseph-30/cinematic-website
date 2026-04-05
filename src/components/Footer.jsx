import React from 'react';
import { Camera, Film, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" style={{ background: '#000', padding: '6rem 2rem 2rem' }}>
      <div className="section" style={{ padding: 0, textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', marginBottom: '1rem' }}>
          Ready to Action?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>
          Let's create something unforgettable.
        </p>
        <button style={{
          background: 'transparent',
          border: '1px solid var(--accent)',
          color: 'var(--accent)',
          padding: '1rem 3rem',
          fontSize: '1rem',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          fontFamily: 'var(--font-sans)'
        }}
        onMouseOver={(e) => {
          e.target.style.background = 'var(--accent)';
          e.target.style.color = '#000';
        }}
        onMouseOut={(e) => {
          e.target.style.background = 'transparent';
          e.target.style.color = 'var(--accent)';
        }}
        >
          Contact Us
        </button>
      </div>

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem',
        flexWrap: 'wrap', gap: '2rem'
      }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
          DIRECTOR<span className="text-accent">.</span>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: 'var(--text-secondary)' }}><Film size={20} /></a>
          <a href="#" style={{ color: 'var(--text-secondary)' }}><Camera size={20} /></a>
          <a href="#" style={{ color: 'var(--text-secondary)' }}><Mail size={20} /></a>
        </div>
        
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          © 2026 Cinematic Director. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
