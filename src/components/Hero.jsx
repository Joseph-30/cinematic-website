import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1, ease: [0.2, 0.65, 0.3, 0.9] } 
    }
  };

  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background dark gradient overlay on an implicit deep space/black */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '50vw', height: '50vw',
        background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, rgba(0,0,0,0) 70%)',
        zIndex: -1
      }} />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ textAlign: 'center', zIndex: 1 }}
      >
        <motion.p variants={itemVariants} className="subheading">
          Cinematic Web Experiences
        </motion.p>
        <motion.h1 variants={itemVariants} className="heading-cinematic">
          DIRECTING <br />
          <span className="text-accent" style={{ fontStyle: 'italic' }}>THE FUTURE</span>
        </motion.h1>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}
      >
        <div style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.2)', position: 'relative', overflow: 'hidden' }}>
          <motion.div
            animate={{ y: [0, 60] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '20px', background: 'var(--accent)' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
