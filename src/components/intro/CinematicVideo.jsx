import React, { useEffect, useRef, useState } from 'react';

export default function CinematicVideo({ src, poster, muted = true, onReady, onEnded }) {
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = muted;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback handled smoothly with muted attribute
      });
    }
  }, [muted, src]);

  if (hasError) {
    return (
      <img
        src={poster}
        alt="Rishi Pandey Vice Bay coastal skyline"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.76) saturate(1.1)',
        }}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted={muted}
      playsInline
      preload="auto"
      onCanPlay={() => onReady?.()}
      onLoadedData={() => onReady?.()}
      onEnded={() => onEnded?.()}
      onError={() => {
        setHasError(true);
        onReady?.();
      }}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(0.72) contrast(1.05) saturate(1.12)',
      }}
    />
  );
}
