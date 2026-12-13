import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-hero"
      aria-label="Panji Tea Background Video Banner"
    >
      <div className="pt-hero-bg-wrap">
        <video
          className="pt-hero-bg-video"
          src="/banner.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload noplaybackrate noremoteplayback"
          tabIndex={-1}
          aria-hidden="true"
        />
        {/* Protective transparent layer prevents browser hover toolbars & Picture-in-Picture */}
        <div
          className="pt-hero-bg-shield"
          onContextMenu={(e) => e.preventDefault()}
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

export default Hero;
