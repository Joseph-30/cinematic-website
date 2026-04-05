import React, { useRef } from 'react';
import VideoScrubber from './components/VideoScrubber';
import LoadingScreen from './components/LoadingScreen';
import { X, Film, Camera, Mail } from 'lucide-react';
import './App.css';

function App() {
  const scrubContainerRef = useRef(null);

  return (
    <div style={{ backgroundColor: '#050505', minHeight: '100vh', color: '#FFF' }}>
      <LoadingScreen />

      {/* 
        This is the "scrubbing" container. 
        It is very tall (e.g., 300vh) to allow for plenty of scrolling. 
        Inside it, we have a sticky div that holds the video and UI overlays. 
      */}
      <div 
        ref={scrubContainerRef} 
        style={{ height: '300vh', position: 'relative', width: '100%' }}
      >
        <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100vw', overflow: 'hidden' }}>
          {/* Background Video Scrubber */}
          <VideoScrubber 
             containerRef={scrubContainerRef} 
             src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" 
          />
          
          {/* Fixed Overlay UI */}
          <div className="overlay-container">
            {/* Top Navbar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }} className="pointer-events-auto">
              <div style={{ cursor: 'pointer', opacity: 0.8 }}><X size={32} /></div>
              
              <div className="nav-pill">
                 <a href="#home">Home</a>
                 <a href="#works">Works</a>
                 <a href="#about">About</a>
              </div>

              <button className="glow-btn">
                 DILK3 BOOK MION
              </button>
            </div>

            {/* Bottom Center Hero Title */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
               <h1 className="hero-text pointer-events-auto">
                  UNLEASH THE FULL POWER
               </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 
        ======================================================== 
        Standard scrolling content below the video scrubber 
        ========================================================
      */}
      <div style={{ position: 'relative', zIndex: 20, backgroundColor: '#050505' }}>
        
        {/* Selected Works Section */}
        <section id="works" style={{ padding: '8rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: '4rem', marginBottom: '4rem', textAlign: 'center' }}>
            Selected Frame<span style={{ color: 'var(--accent-glow)' }}>s</span>
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
            {/* Displaying our consistent generated images */}
            
            <div style={{ display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 500px' }}>
                <img src="/cinematic_train_interior_1775366787400.png" alt="Luxury train" style={{ width: '100%', borderRadius: '4px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
              </div>
              <div style={{ flex: '1 1 300px' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-hero)' }}>The Journey</h3>
                <p style={{ color: '#aaa', lineHeight: 1.6, fontSize: '1.2rem' }}>A futuristic vision blending organic elements with high-end machinery. Cinematic lighting pushes the boundaries of digital reality.</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap-reverse' }}>
              <div style={{ flex: '1 1 300px', textAlign: 'right' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-hero)' }}>Neon Dreams</h3>
                <p style={{ color: '#aaa', lineHeight: 1.6, fontSize: '1.2rem' }}>Exploring the cyberpunk neon aesthetic where organic plant life reclaims the urban sprawl.</p>
              </div>
              <div style={{ flex: '1 1 500px' }}>
                <img src="/cinematic_cyberpunk_street_1775366803153.png" alt="Cyberpunk street" style={{ width: '100%', borderRadius: '4px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
              </div>
            </div>
            
          </div>
        </section>

        {/* About Section */}
        <section id="about" style={{ padding: '8rem 2rem', backgroundColor: '#111' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px' }}>
              <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: '4rem', marginBottom: '2rem' }}>About the <br/> Director</h2>
              <p style={{ color: '#aaa', lineHeight: 1.8, fontSize: '1.2rem', marginBottom: '2rem' }}>
                We believe that every pixel tells a story. Building high-impact websites is like commanding a camera—we choreograph interactions, guide the user's eye, and sculpt light on the canvas of the web.
              </p>
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <img src="/cinematic_director_portrait_1775366818661.png" alt="Director Portrait" style={{ width: '100%', borderRadius: '4px' }} />
            </div>
          </div>
        </section>

        {/* Simple Footer */}
        <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid #222' }}>
           <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: '3rem', marginBottom: '2rem' }}>Ready for Action?</h2>
           <button className="glow-btn" style={{ marginBottom: '4rem' }}>Work With Us</button>
           <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: '#666' }}>
             <a href="#" style={{ color: '#aaa' }}><Film size={24} /></a>
             <a href="#" style={{ color: '#aaa' }}><Camera size={24} /></a>
             <a href="#" style={{ color: '#aaa' }}><Mail size={24} /></a>
           </div>
        </footer>

      </div>
    </div>
  );
}

export default App;
