import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { FRAME_HOTSPOTS, SEQUENCE_CONFIG, SOCIAL_HOLOGRAM_HOTSPOTS } from '../../data/portfolioData';

/**
 * Single Unified 3D Frame-Sequence Engine
 * - Decodes hero_poster.webp immediately so FCP has zero black flash
 * - Uses Bounded LRU Sheet Cache + Priority Stale-Dropping Queue
 * - Projects building hotspot coordinates cleanly into screen space without clipping
 */
const FrameSequenceStage = forwardRef(function FrameSequenceStage(
  {
    appState,
    hoveredHotspotId,
    onHoverHotspot,
    onSelectHotspot,
    onLoadProgress,
    onSequenceReady,
    onHotspotsLayout,
    onSocialHotspotsLayout,
    prefersReducedMotion,
  },
  ref
) {
  const canvasRef = useRef(null);
  const manifestRef = useRef(null);
  const posterBitmapRef = useRef(null);

  // Bounded LRU Sheet Cache: Map<sheetIndex, { bitmap, lastUsed, pinned }>
  const cacheRef = useRef(new Map());
  const inFlightRef = useRef(new Set());
  const queueRef = useRef([]);
  const tickRef = useRef(0);

  // Active render state driven cleanly via refs for 60fps loop
  const currentFrameRef = useRef(SEQUENCE_CONFIG.heroFrame);
  const targetFrameRef = useRef(SEQUENCE_CONFIG.heroFrame);
  const zoomScaleRef = useRef(1);
  const zoomFocusRef = useRef([0.5, 0.5]);
  const parallaxRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const drawRectRef = useRef({ dx: 0, dy: 0, dw: 1280, dh: 720, vw: 1280, vh: 720 });
  const lastLayoutRectRef = useRef({ dx: -1, dy: -1, dw: -1, dh: -1, state: '' });
  const lastSocialRectRef = useRef({ dx: -1, dy: -1, dw: -1, dh: -1, active: false });
  const [spotlightPos, setSpotlightPos] = useState(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const MAX_CACHE_SHEETS = isMobile ? 28 : 42;
  const MAX_QUEUE_LEN = 3;

  const evictIfNeeded = useCallback(() => {
    const cache = cacheRef.current;
    if (cache.size <= MAX_CACHE_SHEETS) return;
    let oldestKey = null;
    let oldestTick = Infinity;
    for (const [k, entry] of cache.entries()) {
      if (entry.pinned) continue;
      if (entry.lastUsed < oldestTick) {
        oldestTick = entry.lastUsed;
        oldestKey = k;
      }
    }
    if (oldestKey !== null) {
      const removed = cache.get(oldestKey);
      removed?.bitmap?.close?.();
      cache.delete(oldestKey);
    }
  }, [MAX_CACHE_SHEETS]);

  const loadSheet = useCallback(
    async (sheetIdx, pinned = false) => {
      const manifest = manifestRef.current;
      if (!manifest) return null;
      const cache = cacheRef.current;
      if (cache.has(sheetIdx)) {
        const entry = cache.get(sheetIdx);
        entry.lastUsed = ++tickRef.current;
        if (pinned) entry.pinned = true;
        return entry.bitmap;
      }
      if (inFlightRef.current.has(sheetIdx)) return null;

      inFlightRef.current.add(sheetIdx);
      const url = manifest.sheetPattern.replace('{index}', String(sheetIdx).padStart(3, '0'));
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        cache.set(sheetIdx, {
          bitmap,
          lastUsed: ++tickRef.current,
          pinned,
        });
        evictIfNeeded();
        return bitmap;
      } catch {
        return null;
      } finally {
        inFlightRef.current.delete(sheetIdx);
      }
    },
    [evictIfNeeded]
  );

  const enqueueSheet = useCallback(
    (sheetIdx, pinned = false) => {
      if (cacheRef.current.has(sheetIdx) || inFlightRef.current.has(sheetIdx)) return;
      const q = queueRef.current;
      const existing = q.findIndex((item) => item.sheetIdx === sheetIdx);
      if (existing !== -1) return;

      q.push({ sheetIdx, pinned });
      // Priority stale-dropping queue: drop oldest non-pinned requests if scrubbing rapidly
      while (q.length > MAX_QUEUE_LEN) {
        const dropIdx = q.findIndex((item) => !item.pinned);
        if (dropIdx !== -1) q.splice(dropIdx, 1);
        else break;
      }

      const pump = async () => {
        if (inFlightRef.current.size >= 2 || queueRef.current.length === 0) return;
        const next = queueRef.current.pop();
        if (next) {
          await loadSheet(next.sheetIdx, next.pinned);
          pump();
        }
      };
      pump();
    },
    [loadSheet]
  );

  useImperativeHandle(ref, () => ({
    setFrame(frameIndex, immediate = false) {
      const clamped = Math.max(0, Math.min(SEQUENCE_CONFIG.lastFrame, Math.round(frameIndex)));
      targetFrameRef.current = clamped;
      if (immediate) currentFrameRef.current = clamped;
      const m = manifestRef.current;
      if (m && m.frames[clamped]) {
        const s = m.frames[clamped].s;
        enqueueSheet(s);
        if (m.frames[Math.min(SEQUENCE_CONFIG.lastFrame, clamped + 4)]) {
          enqueueSheet(m.frames[Math.min(SEQUENCE_CONFIG.lastFrame, clamped + 4)].s);
        }
      }
    },
    getFrame() {
      return Math.round(currentFrameRef.current);
    },
    setZoom(scale, focus = [0.5, 0.5]) {
      zoomScaleRef.current = scale;
      zoomFocusRef.current = focus;
    },
  }));

  // Initial poster decode + manifest + critical startup sheets
  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        onLoadProgress?.(12);
        const img = new Image();
        img.src = SEQUENCE_CONFIG.posterUrl;
        await img.decode();
        if (cancelled) return;
        posterBitmapRef.current = img;
        onLoadProgress?.(24);

        const res = await fetch(SEQUENCE_CONFIG.manifestUrl);
        const manifest = await res.json();
        if (cancelled) return;
        manifestRef.current = manifest;
        onLoadProgress?.(34);

        // Collect critical startup + ambient loop (1204..1249) + pool/contact keyframes
        const loopFrames = [];
        for (let f = SEQUENCE_CONFIG.ambientLoopStart; f <= SEQUENCE_CONFIG.ambientLoopEnd; f += 4) {
          loopFrames.push(f);
        }
        const poolFrames = [];
        for (let f = 1520; f <= 1682; f += 8) {
          poolFrames.push(f);
        }
        const criticalFrames = [
          SEQUENCE_CONFIG.heroFrame,
          SEQUENCE_CONFIG.anticipationFrame,
          SEQUENCE_CONFIG.explodeStartFrame,
          SEQUENCE_CONFIG.explodeEndFrame,
          ...loopFrames,
          ...FRAME_HOTSPOTS.map((h) => h.targetFrame),
          SEQUENCE_CONFIG.lastFrame,
        ];
        const criticalSheets = [
          ...new Set(criticalFrames.map((f) => manifest.frames[f]?.s).filter((v) => v !== undefined)),
        ];

        // Load essential sheets in small batches while updating real 34% -> 100% progress during car entry video
        const batchSize = 4;
        for (let i = 0; i < criticalSheets.length; i += batchSize) {
          if (cancelled) return;
          const batch = criticalSheets.slice(i, i + batchSize);
          await Promise.all(batch.map((s) => loadSheet(s, true)));
          const pct = 34 + Math.round(((i + batch.length) / criticalSheets.length) * 66);
          onLoadProgress?.(Math.min(100, pct));
        }

        if (cancelled) return;
        onLoadProgress?.(100);
        onSequenceReady?.(true);

        // Warm up rooftop pool & social hologram sheets quietly in background for instant scroll scrubbing
        const poolSheets = [
          ...new Set(poolFrames.map((f) => manifest.frames[f]?.s).filter((v) => v !== undefined)),
        ];
        poolSheets.forEach((s, idx) => {
          setTimeout(() => {
            if (!cancelled) loadSheet(s, false);
          }, idx * 45);
        });
      } catch {
        onLoadProgress?.(100);
        onSequenceReady?.(true);
      }
    };
    init();

    return () => {
      cancelled = true;
      for (const entry of cacheRef.current.values()) {
        entry.bitmap?.close?.();
      }
      cacheRef.current.clear();
    };
  }, [loadSheet, onLoadProgress, onSequenceReady]);

  // Subtle desktop mouse parallax
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return undefined;
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      parallaxRef.current.tx = nx * 12;
      parallaxRef.current.ty = ny * 7;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, isMobile]);

  // Main 60fps canvas renderer + hotspot projection & clamping
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    let rafId = null;

    const projectHotspots = (rect) => {
      const { dx, dy, dw, dh } = rect;
      const last = lastLayoutRectRef.current;
      if (
        last.state === appState &&
        Math.abs(last.dx - dx) < 0.5 &&
        Math.abs(last.dy - dy) < 0.5 &&
        Math.abs(last.dw - dw) < 0.5 &&
        Math.abs(last.dh - dh) < 0.5
      ) {
        return;
      }
      lastLayoutRectRef.current = { dx, dy, dw, dh, state: appState };
      const aligned = FRAME_HOTSPOTS.map((h) => {
        const x = dx + h.nx * dw;
        const y = dy + h.ny * dh;
        const hitWidth = Math.max(48, Math.round(dw * h.nw));
        const hitHeight = Math.max(24, Math.round(dh * h.nh));
        return { ...h, x, y, hitWidth, hitHeight };
      });
      onHotspotsLayout?.(aligned);
    };

    const projectSocialHotspots = (rect, frameIdx) => {
      const isHoloFrame =
        frameIdx >= SEQUENCE_CONFIG.contactHologramStart &&
        frameIdx <= SEQUENCE_CONFIG.contactHologramEnd;
      const { dx, dy, dw, dh } = rect;
      const last = lastSocialRectRef.current;
      if (
        last.active === isHoloFrame &&
        Math.abs(last.dx - dx) < 0.8 &&
        Math.abs(last.dy - dy) < 0.8 &&
        Math.abs(last.dw - dw) < 0.8 &&
        Math.abs(last.dh - dh) < 0.8
      ) {
        return;
      }
      lastSocialRectRef.current = { dx, dy, dw, dh, active: isHoloFrame };
      if (!isHoloFrame) {
        onSocialHotspotsLayout?.({ active: false, items: [] });
        return;
      }
      const items = SOCIAL_HOLOGRAM_HOTSPOTS.map((h) => ({
        ...h,
        x: dx + h.nx * dw,
        y: dy + h.ny * dh,
        hitWidth: Math.max(40, Math.round(dw * h.nw)),
        hitHeight: Math.max(46, Math.round(dh * h.nh)),
      }));
      onSocialHotspotsLayout?.({ active: true, items });
    };

    const render = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const maxDpr = vw < 768 ? 1 : 1.25;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
      }

      // Smooth frame & parallax interpolation
      const diff = targetFrameRef.current - currentFrameRef.current;
      currentFrameRef.current =
        Math.abs(diff) < 0.25 ? targetFrameRef.current : currentFrameRef.current + diff * 0.26;

      parallaxRef.current.x += (parallaxRef.current.tx - parallaxRef.current.x) * 0.08;
      parallaxRef.current.y += (parallaxRef.current.ty - parallaxRef.current.y) * 0.08;

      const frameIdx = Math.max(
        0,
        Math.min(SEQUENCE_CONFIG.lastFrame, Math.round(currentFrameRef.current))
      );
      canvas.dataset.frame = String(frameIdx);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, vw, vh);

      const srcW = 960;
      const srcH = 540;
      const imgAspect = srcW / srcH;
      const viewAspect = vw / Math.max(1, vh);

      // Fit full width in EXPLODED_INTERACTIVE whenever viewport is narrower than 16:9 so all 4 text objects stay 100% visible & aligned
      const fitFullCityWidth = appState === 'EXPLODED_INTERACTIVE' && viewAspect < imgAspect;
      let baseW;
      let baseH;
      if (fitFullCityWidth) {
        baseW = vw;
        baseH = vw / imgAspect;
      } else if (viewAspect > imgAspect) {
        baseW = vw;
        baseH = vw / imgAspect;
      } else {
        baseH = vh;
        baseW = vh * imgAspect;
      }

      const zoomRaw = zoomScaleRef.current;
      const keepStaticForButtons = appState === 'EXPLODED_INTERACTIVE';
      const zoom = keepStaticForButtons ? SEQUENCE_CONFIG.ambientLoopZoom : zoomRaw;
      const [fx, fy] = zoomFocusRef.current;
      const dw = baseW * zoom;
      const dh = baseH * zoom;
      // Keep interactive overview frame steady so building buttons remain static while helicopter & cars loop
      const px = parallaxRef.current.x * (keepStaticForButtons ? 0 : zoom > 1 ? 0.35 : 1);
      const py = parallaxRef.current.y * (keepStaticForButtons ? 0 : zoom > 1 ? 0.35 : 1);
      const baseDx = vw * 0.5 - dw * fx - px;
      const baseDy =
        fitFullCityWidth && vw < 768
          ? Math.max(108, vh * 0.14)
          : vh * 0.5 - dh * fy - py;

      // Counter-shift measured camera pan across frames 1204..1249 so building text stays pixel-locked inside static buttons
      let stabX = 0;
      let stabY = 0;
      if (
        keepStaticForButtons &&
        frameIdx >= SEQUENCE_CONFIG.ambientLoopStart &&
        frameIdx <= SEQUENCE_CONFIG.ambientLoopEnd
      ) {
        const t =
          (frameIdx - SEQUENCE_CONFIG.ambientLoopStart) /
          Math.max(1, SEQUENCE_CONFIG.ambientLoopEnd - SEQUENCE_CONFIG.ambientLoopStart);
        const shiftPxX = -51 * (0.45 * t + 0.55 * t * t);
        const shiftPxY = 27.5 * (0.7 * t + 0.3 * t * t);
        stabX = -(shiftPxX / 1920) * dw;
        stabY = -(shiftPxY / 1080) * dh;
      }

      const dx = baseDx + stabX;
      const dy = baseDy + stabY;

      drawRectRef.current = { dx: baseDx, dy: baseDy, dw, dh, vw, vh };

      const manifest = manifestRef.current;
      let drewFrame = false;

      if (manifest && manifest.frames[frameIdx]) {
        const entry = manifest.frames[frameIdx];
        let cached = cacheRef.current.get(entry.s);

        // If exact sheet isn't decoded yet, draw nearest cached sheet so there is ZERO blank frame
        if (!cached) {
          enqueueSheet(entry.s);
          let bestDist = Infinity;
          for (const [sKey, val] of cacheRef.current.entries()) {
            const d = Math.abs(sKey - entry.s);
            if (d < bestDist) {
              bestDist = d;
              cached = val;
            }
          }
          if (cached && manifest.frames[frameIdx]) {
            // Draw nearest cached tile cleanly
            const approxEntry = manifest.frames[Math.min(SEQUENCE_CONFIG.lastFrame, cached === cacheRef.current.get(0) ? 0 : frameIdx)];
            const sx = approxEntry ? approxEntry.x : 0;
            const sy = approxEntry ? approxEntry.y : 0;
            ctx.drawImage(cached.bitmap, sx, sy, manifest.tileWidth, manifest.tileHeight, dx, dy, dw, dh);
            drewFrame = true;
          }
        } else {
          cached.lastUsed = ++tickRef.current;
          ctx.drawImage(
            cached.bitmap,
            entry.x,
            entry.y,
            manifest.tileWidth,
            manifest.tileHeight,
            dx,
            dy,
            dw,
            dh
          );
          drewFrame = true;
        }
      }

      if (!drewFrame && posterBitmapRef.current) {
        ctx.drawImage(posterBitmapRef.current, dx, dy, dw, dh);
      }

      if (appState === 'EXPLODED_INTERACTIVE') {
        projectHotspots(drawRectRef.current);
      }
      projectSocialHotspots({ dx, dy, dw, dh }, frameIdx);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [appState, enqueueSheet, onHotspotsLayout, onSocialHotspotsLayout]);

  // Direct canvas hit-detection when user clicks directly on a building in EXPLODED_INTERACTIVE
  const handleCanvasPointerMove = (e) => {
    if (appState !== 'EXPLODED_INTERACTIVE') {
      if (spotlightPos) setSpotlightPos(null);
      return;
    }
    const { dx, dy, dw, dh } = drawRectRef.current;
    let closest = null;
    let bestDist = 72;
    for (const h of FRAME_HOTSPOTS) {
      const hx = dx + h.nx * dw;
      const hy = dy + h.ny * dh;
      const d = Math.hypot(e.clientX - hx, e.clientY - hy);
      if (d < bestDist) {
        bestDist = d;
        closest = { ...h, screenX: hx, screenY: hy };
      }
    }
    if (closest) {
      onHoverHotspot?.(closest.id);
      setSpotlightPos({ x: closest.screenX, y: closest.screenY, accent: closest.accent });
    } else if (hoveredHotspotId) {
      onHoverHotspot?.(null);
      setSpotlightPos(null);
    }
  };

  const handleCanvasClick = (e) => {
    if (appState !== 'EXPLODED_INTERACTIVE') return;
    const { dx, dy, dw, dh } = drawRectRef.current;
    let closest = null;
    let bestDist = 78;
    for (const h of FRAME_HOTSPOTS) {
      const hx = dx + h.nx * dw;
      const hy = dy + h.ny * dh;
      const d = Math.hypot(e.clientX - hx, e.clientY - hy);
      if (d < bestDist) {
        bestDist = d;
        closest = h;
      }
    }
    if (closest) {
      onSelectHotspot?.(closest);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: appState === 'EXPLODED_INTERACTIVE' ? 'auto' : 'none',
      }}
      onPointerMove={handleCanvasPointerMove}
      onClick={handleCanvasClick}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          cursor: spotlightPos ? 'pointer' : 'default',
        }}
      />

      {/* Ultra-light radial corner feathering — leaves center 3D artwork at 100% brightness */}
      <div
        aria-hidden="true"
        className="canvas-edge-vignette"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      {/* Subtle spotlight vignette on hovered building */}
      {spotlightPos && appState === 'EXPLODED_INTERACTIVE' && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(circle 190px at ${spotlightPos.x}px ${spotlightPos.y}px, ${spotlightPos.accent}22 0%, rgba(3,5,10,0.22) 100%)`,
            transition: 'opacity 0.2s ease',
          }}
        />
      )}
    </div>
  );
});

export default FrameSequenceStage;
