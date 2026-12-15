import { useEffect, useMemo, useState } from 'react';

export function useAdaptiveQuality() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [qualityOverride, setQualityOverride] = useState(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', onResize, { passive: true });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onMotion);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener?.('change', onMotion);
    };
  }, []);

  const detectedTier = useMemo(() => {
    if (qualityOverride) return qualityOverride;
    if (typeof navigator === 'undefined') return 'high';
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    if (isMobile || cores <= 2 || mem <= 2) return 'low';
    if (cores <= 4 || mem <= 4) return 'medium';
    return 'high';
  }, [isMobile, qualityOverride]);

  const config = useMemo(() => {
    if (detectedTier === 'low') {
      return {
        tier: 'low',
        dpr: [1, 1.15],
        shadows: false,
        particleCount: 18,
        enableReflector: false,
        buildingDetail: 'simple',
      };
    }
    if (detectedTier === 'medium') {
      return {
        tier: 'medium',
        dpr: [1, 1.5],
        shadows: true,
        particleCount: 45,
        enableReflector: true,
        buildingDetail: 'standard',
      };
    }
    return {
      tier: 'high',
      dpr: [1, 2],
      shadows: true,
      particleCount: 85,
      enableReflector: true,
      buildingDetail: 'high',
    };
  }, [detectedTier]);

  return {
    ...config,
    isMobile,
    prefersReducedMotion,
    setQualityOverride,
  };
}

export default function PerformanceManager({ onAutoDowngrade, currentTier }) {
  useEffect(() => {
    if (currentTier === 'low') return undefined;
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = null;

    const checkFps = (now) => {
      frameCount += 1;
      const elapsed = now - lastTime;
      if (elapsed >= 2500) {
        const fps = (frameCount * 1000) / elapsed;
        if (fps < 22) {
          onAutoDowngrade?.('low');
          return;
        }
        if (fps < 34 && currentTier === 'high') {
          onAutoDowngrade?.('medium');
        }
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(checkFps);
    };

    rafId = requestAnimationFrame(checkFps);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [currentTier, onAutoDowngrade]);

  return null;
}
