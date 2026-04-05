import React, { useRef, useEffect } from 'react';

const VideoScrubber = ({ containerRef, src }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (videoRef.current && videoRef.current.duration && containerRef.current) {
            // Get the bounding rect of the container wrapper (which is e.g. 300vh tall)
            const rect = containerRef.current.getBoundingClientRect();
            // How much of the container has scrolled past the top of the viewport
            const scrolledPixels = -rect.top;
            const scrollableDistance = rect.height - window.innerHeight;
            
            // Calculate progress (clamped between 0 and 1)
            let progress = scrolledPixels / scrollableDistance;
            progress = Math.max(0, Math.min(1, progress));
            
            videoRef.current.currentTime = progress * videoRef.current.duration;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    if (videoRef.current) {
       videoRef.current.pause();
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [containerRef]);

  return (
    <video 
      ref={videoRef}
      src={src}
      className="bg-video"
      muted
      playsInline
      preload="auto"
    />
  );
};

export default VideoScrubber;
