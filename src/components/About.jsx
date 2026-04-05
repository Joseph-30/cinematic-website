import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Side: Text */}
        <motion.div 
          style={{ flex: '1 1 400px' }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="subheading">Visionary Director</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1.2 }}>
            Crafting the <br/><span className="text-accent">Unseen</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            We believe that every pixel tells a story. Just as a film director commands the camera, 
            we choreograph interactions, guide the user's eye, and sculpt light and shadow on the canvas of the web.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: 1.8 }}>
            Our mission is to blur the line between software engineering and cinematic art—delivering 
            experiences that aren't just viewed, but felt.
          </p>
        </motion.div>

        {/* Right Side: Image Parallax */}
        <div style={{ flex: '1 1 400px', height: '600px', overflow: 'hidden', borderRadius: '4px', position: 'relative' }}>
          <motion.img 
            style={{ y: yPos, width: '100%', height: '120%', objectFit: 'cover' }}
            src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&q=80" 
            alt="Director on Set"
          />
        </div>

      </div>
    </section>
  );
};

export default About;
