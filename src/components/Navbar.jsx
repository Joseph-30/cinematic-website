import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        padding: '2rem 4rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        background: 'linear-gradient(to bottom, rgba(5,5,5,0.8), rgba(5,5,5,0))',
        backdropFilter: 'blur(4px)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', letterSpacing: '2px' }}>
        DIRECTOR<span style={{ color: 'var(--accent)' }}>.</span>
      </div>
      <div style={{ display: 'flex', gap: '2rem', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
        <a href="#work" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Work</a>
        <a href="#about" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>About</a>
        <a href="#contact" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Contact</a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
