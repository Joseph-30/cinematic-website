import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: 'Echoes of Light', category: 'Commercial', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80' },
  { id: 2, title: 'The Wanderer', category: 'Short Film', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80' },
  { id: 3, title: 'Neon Dreams', category: 'Music Video', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&q=80' },
  { id: 4, title: 'Silent Tides', category: 'Documentary', image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80' }
];

const Showreel = () => {
  return (
    <section id="work" className="section">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <p className="subheading">Selected Works</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '4rem' }}>Our Masterpieces</h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {projects.map((proj, idx) => (
          <motion.div 
            key={proj.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', borderRadius: '4px', height: '500px' }}
            whileHover="hover"
          >
            {/* Image Box */}
            <motion.img 
              src={proj.image} 
              alt={proj.title}
              variants={{
                hover: { scale: 1.05 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Overlay */}
            <motion.div
              variants={{ hover: { opacity: 1 } }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.6)',
                display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end', padding: '2rem'
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', margin: 0 }}>{proj.title}</h3>
              <p className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginTop: '0.5rem' }}>{proj.category}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Showreel;
