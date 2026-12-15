import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceStage from './components/sequence/FrameSequenceStage';
import HotspotOverlay from './components/sequence/HotspotOverlay';
import SocialHologramOverlay from './components/sequence/SocialHologramOverlay';
import LoadingScreen from './components/intro/LoadingScreen';
import Navbar from './components/layout/Navbar';
import ChapterHud from './components/layout/ChapterHud';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ContactSection from './components/sections/ContactSection';
import { CHAPTER_STEPS, SEQUENCE_CONFIG } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Monotonic piecewise scroll-to-frame mapping preserving exact chronological video order
// including the night tower climb -> rooftop infinity pool lounge (1480..1650) -> social hologram (1655..1681)
function mapScrollRatioToVideoFrame(ratio) {
  const stops = [
    [0.0, 0],
    [0.19, 900],
    [0.38, 1340],
    [0.58, 1480],
    [0.85, 1645],
    [0.93, 1679],
    [1.0, 1789],
  ];
  const r = Math.max(0, Math.min(1, ratio));
  for (let i = 0; i < stops.length - 1; i += 1) {
    const [r0, f0] = stops[i];
    const [r1, f1] = stops[i + 1];
    if (r <= r1) {
      const t = (r - r0) / Math.max(0.0001, r1 - r0);
      return Math.round(f0 + t * (f1 - f0));
    }
  }
  return 1789;
}

export default function App() {
  const stageRef = useRef(null);
  const stateRef = useRef('INITIAL_LOADING');
  const introTlRef = useRef(null);
  const zoomTlRef = useRef(null);
  const scrollLockedRef = useRef(false);
  const reassembledIdleRef = useRef(false);

  const [appState, setAppState] = useState('INITIAL_LOADING');
  const [rawLoadProgress, setRawLoadProgress] = useState(5);
  const [timeProgress, setTimeProgress] = useState(5);
  const [sheetsReady, setSheetsReady] = useState(false);
  const [minLoadElapsed, setMinLoadElapsed] = useState(false);
  const [hotspots, setHotspots] = useState([]);
  const [socialHolo, setSocialHolo] = useState({ active: false, items: [] });
  const [socialNotice, setSocialNotice] = useState('');
  const [hoveredHotspotId, setHoveredHotspotId] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideHotspotsByScroll, setHideHotspotsByScroll] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState('hero');

  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const loadProgress = Math.min(rawLoadProgress, timeProgress);
  const sequenceReady = sheetsReady && minLoadElapsed;

  // Ensure car-entry loading video plays smoothly up to 100% on refresh without rushing or stalling
  useEffect(() => {
    const start = performance.now();
    const duration = 2800;
    let rafId = null;
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setTimeProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setMinLoadElapsed(true);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const setMachineState = useCallback((next) => {
    stateRef.current = next;
    setAppState(next);
  }, []);

  const killActiveAnimations = useCallback(() => {
    if (introTlRef.current) {
      introTlRef.current.kill();
      introTlRef.current = null;
    }
    if (zoomTlRef.current) {
      zoomTlRef.current.kill();
      zoomTlRef.current = null;
    }
  }, []);

  // Continuous 5-second movement loop (helicopter, cars, boats) while buttons stay static & clickable
  useEffect(() => {
    if (appState !== 'EXPLODED_INTERACTIVE') return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;

    let rafId = null;
    const startTime = performance.now();
    const span = SEQUENCE_CONFIG.ambientLoopEnd - SEQUENCE_CONFIG.ambientLoopStart;
    const durationMs = SEQUENCE_CONFIG.ambientLoopDuration * 1000;

    stage.setZoom(SEQUENCE_CONFIG.ambientLoopZoom, [0.5, 0.5]);
    const tick = (now) => {
      if (stateRef.current !== 'EXPLODED_INTERACTIVE') return;
      const elapsed = (now - startTime) % durationMs;
      const frame =
        SEQUENCE_CONFIG.ambientLoopStart + Math.round((elapsed / durationMs) * span);
      stage.setFrame(frame, true);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [appState]);

  // MODE A: Automatic 0–5s Cinematic Intro -> Exploded Interactive City
  const startIntroSequence = useCallback(() => {
    killActiveAnimations();
    reassembledIdleRef.current = false;
    const stage = stageRef.current;
    if (!stage) return;

    if (prefersReducedMotion) {
      stage.setFrame(SEQUENCE_CONFIG.explodeEndFrame, true);
      stage.setZoom(SEQUENCE_CONFIG.ambientLoopZoom, [0.5, 0.5]);
      setMachineState('EXPLODED_INTERACTIVE');
      return;
    }

    setMachineState('ASSEMBLED_INTRO');
    const proxy = {
      frame: SEQUENCE_CONFIG.heroFrame,
      zoom: 1.0,
    };

    const tl = gsap.timeline();
    // 0-2s: Hero arrival push-in on Frame 0
    tl.to(proxy, {
      zoom: 1.045,
      duration: 1.6,
      ease: 'power1.inOut',
      onUpdate: () => {
        stage.setFrame(proxy.frame, true);
        stage.setZoom(proxy.zoom, [0.5, 0.5]);
      },
    })
      // 2-4s: Smooth advance to Rishi overlooking Vice Bay (anticipation)
      .to(proxy, {
        frame: SEQUENCE_CONFIG.anticipationFrame,
        zoom: 1.06,
        duration: 2.0,
        ease: 'power2.inOut',
        onUpdate: () => {
          stage.setFrame(proxy.frame, true);
          stage.setZoom(proxy.zoom, [0.5, 0.5]);
        },
      })
      // 4-5.4s: Mechanical city reveal across explode frames -> EXPLODED_INTERACTIVE
      .add(() => {
        setMachineState('EXPLODING');
        proxy.frame = SEQUENCE_CONFIG.explodeStartFrame;
      })
      .to(proxy, {
        frame: SEQUENCE_CONFIG.explodeEndFrame,
        zoom: 1.0,
        duration: 1.45,
        ease: 'power2.inOut',
        onUpdate: () => {
          stage.setFrame(proxy.frame, true);
          stage.setZoom(proxy.zoom, [0.5, 0.5]);
        },
        onComplete: () => {
          if (window.scrollY <= window.innerHeight * 0.08) {
            setMachineState('EXPLODED_INTERACTIVE');
          }
        },
      });

    introTlRef.current = tl;
  }, [killActiveAnimations, prefersReducedMotion, setMachineState]);

  // Trigger Mode A as soon as sequence manifest + initial sheets decode
  useEffect(() => {
    if (!sequenceReady) return;
    const t = setTimeout(() => {
      if (window.scrollY <= window.innerHeight * 0.08) {
        startIntroSequence();
      } else {
        setMachineState('SCROLL_EXPLORATION');
      }
    }, 120);
    return () => clearTimeout(t);
  }, [sequenceReady, startIntroSequence, setMachineState]);

  // MODE B: GSAP ScrollTrigger + passive scroll sync across full page
  useEffect(() => {
    if (!sequenceReady) return undefined;

    const syncFromScroll = () => {
      if (scrollLockedRef.current) return;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));

      setIsScrolled(scrollY > 40);
      setHideHotspotsByScroll(scrollY > vh * 0.22);

      // Update active chapter
      let currentChap = CHAPTER_STEPS[0].id;
      for (const ch of CHAPTER_STEPS) {
        if (ratio >= ch.scrollRatio - 0.06) currentChap = ch.id;
      }
      setActiveChapterId(currentChap);

      const stage = stageRef.current;
      if (!stage) return;

      // Returning to top restores EXPLODED_INTERACTIVE (unless user explicitly clicked Reassemble)
      if (scrollY <= vh * 0.08) {
        if (
          stateRef.current === 'SCROLL_EXPLORATION' ||
          stateRef.current === 'SECTION_ACTIVE'
        ) {
          if (reassembledIdleRef.current) {
            stage.setFrame(SEQUENCE_CONFIG.heroFrame);
            stage.setZoom(1, [0.5, 0.5]);
            setMachineState('ASSEMBLED_IDLE');
          } else {
            stage.setFrame(SEQUENCE_CONFIG.ambientLoopStart);
            stage.setZoom(SEQUENCE_CONFIG.ambientLoopZoom, [0.5, 0.5]);
            setMachineState('EXPLODED_INTERACTIVE');
          }
        }
        return;
      }

      // Past 8% scroll -> continuous forward/reverse scrubbing across all 1,790 frames
      killActiveAnimations();
      reassembledIdleRef.current = false;
      if (stateRef.current !== 'SCROLL_EXPLORATION') {
        setMachineState('SCROLL_EXPLORATION');
      }
      stage.setZoom(1, [0.5, 0.5]);
      // Scrub monotonically in the video's exact chronological order (city -> tower -> rooftop pool -> social hologram -> skyline)
      const targetFrame = mapScrollRatioToVideoFrame(ratio);
      stage.setFrame(targetFrame);
    };

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: syncFromScroll,
    });

    window.addEventListener('scroll', syncFromScroll, { passive: true });
    return () => {
      st.kill();
      window.removeEventListener('scroll', syncFromScroll);
    };
  }, [sequenceReady, killActiveAnimations, setMachineState]);

  // Hotspot Click -> Highlight -> Slow Cinematic Zoom into Clicked Building -> Arrive at Section
  const handleSelectHotspot = useCallback(
    (spot) => {
      const stage = stageRef.current;
      if (!stage) return;
      killActiveAnimations();
      scrollLockedRef.current = true;
      reassembledIdleRef.current = false;
      setHoveredHotspotId(null);
      setHideHotspotsByScroll(true);
      setMachineState('COMPONENT_SELECTED');

      const proxy = {
        frame: stage.getFrame(),
        zoom: SEQUENCE_CONFIG.ambientLoopZoom,
        fx: 0.5,
        fy: 0.5,
      };

      const tl = gsap.timeline({
        onComplete: () => {
          const targetEl = document.getElementById(spot.sectionId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          gsap.to(proxy, {
            zoom: 1,
            fx: 0.5,
            fy: 0.5,
            duration: 1.05,
            ease: 'power2.out',
            onUpdate: () => stage.setZoom(proxy.zoom, [proxy.fx, proxy.fy]),
            onComplete: () => {
              scrollLockedRef.current = false;
              setMachineState('SECTION_ACTIVE');
            },
          });
        },
      });

      tl.add(() => setMachineState('CINEMATIC_ZOOM'))
        // Step 1: Slow, deliberate zoom-in toward the clicked building itself
        .to(proxy, {
          zoom: 1.58,
          fx: spot.nx,
          fy: spot.ny,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            stage.setZoom(proxy.zoom, [proxy.fx, proxy.fy]);
          },
        })
        // Step 2: Glide into the building's close-up destination frame (passing through rooftop pool before Contact hologram)
        .add(() => {
          if (spot.id === 'contact') proxy.frame = 1555;
        })
        .to(proxy, {
          frame: spot.targetFrame,
          zoom: spot.zoomScale,
          fx: spot.zoomFocus[0],
          fy: spot.zoomFocus[1],
          duration: spot.id === 'contact' ? 1.85 : 1.25,
          ease: 'power2.inOut',
          onUpdate: () => {
            stage.setFrame(proxy.frame, true);
            stage.setZoom(proxy.zoom, [proxy.fx, proxy.fy]);
          },
        })
        // Step 3: Brief cinematic arrival beat before entering the section
        .to(proxy, { duration: 0.35 });

      zoomTlRef.current = tl;
    },
    [killActiveAnimations, setMachineState]
  );

  // Return to Core / Home Navbar -> instant scroll 0 + GSAP REASSEMBLY -> ASSEMBLED_IDLE
  const handleReturnToCore = useCallback(() => {
    killActiveAnimations();
    scrollLockedRef.current = true;
    reassembledIdleRef.current = true;
    setHoveredHotspotId(null);

    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    ScrollTrigger.update();
    setIsScrolled(false);
    setHideHotspotsByScroll(false);
    setActiveChapterId('hero');

    const stage = stageRef.current;
    if (!stage) {
      scrollLockedRef.current = false;
      setMachineState('ASSEMBLED_IDLE');
      return;
    }

    setMachineState('REASSEMBLY');
    const proxy = { frame: stage.getFrame(), zoom: 1 };
    const tl = gsap.timeline({
      onComplete: () => {
        scrollLockedRef.current = false;
        setMachineState('ASSEMBLED_IDLE');
      },
    });
    tl.to(proxy, {
      frame: SEQUENCE_CONFIG.heroFrame,
      zoom: 1,
      duration: prefersReducedMotion ? 0.05 : 1.05,
      ease: 'power2.inOut',
      onUpdate: () => {
        stage.setFrame(proxy.frame, true);
        stage.setZoom(proxy.zoom, [0.5, 0.5]);
      },
    });

    zoomTlRef.current = tl;
  }, [killActiveAnimations, prefersReducedMotion, setMachineState]);

  // Hero "Explore Layers" / "Reassemble" toggle
  const handleToggleExplore = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (stateRef.current === 'EXPLODED_INTERACTIVE') {
      handleReturnToCore();
      return;
    }

    killActiveAnimations();
    reassembledIdleRef.current = false;
    setMachineState('EXPLODING');

    const proxy = { frame: SEQUENCE_CONFIG.explodeStartFrame };
    const tl = gsap.timeline({
      onComplete: () => {
        setMachineState('EXPLODED_INTERACTIVE');
      },
    });

    tl.to(proxy, {
      frame: SEQUENCE_CONFIG.explodeEndFrame,
      duration: prefersReducedMotion ? 0.05 : 1.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        stage.setFrame(proxy.frame, true);
        stage.setZoom(SEQUENCE_CONFIG.ambientLoopZoom, [0.5, 0.5]);
      },
    });

    introTlRef.current = tl;
  }, [handleReturnToCore, killActiveAnimations, prefersReducedMotion, setMachineState]);

  // Direct Navbar / Chapter Jump
  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (sectionId === 'hero') {
        handleReturnToCore();
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [handleReturnToCore, prefersReducedMotion]
  );

  const handleFocusContactForm = useCallback((noticeText = '') => {
    setSocialNotice(noticeText);
    const input = document.getElementById('contact-name');
    if (input) input.focus({ preventScroll: true });
  }, []);

  const showInteractiveHotspots =
    appState === 'EXPLODED_INTERACTIVE' && !hideHotspotsByScroll;

  const showSocialHologram =
    socialHolo.active &&
    (activeChapterId === 'contact' || appState === 'SECTION_ACTIVE') &&
    appState !== 'EXPLODED_INTERACTIVE';

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <AnimatePresence>
        {!sequenceReady && <LoadingScreen progress={loadProgress} />}
      </AnimatePresence>

      {/* Single Unified 3D Frame-Sequence Engine */}
      <FrameSequenceStage
        ref={stageRef}
        appState={appState}
        hoveredHotspotId={hoveredHotspotId}
        onHoverHotspot={setHoveredHotspotId}
        onSelectHotspot={handleSelectHotspot}
        onLoadProgress={setRawLoadProgress}
        onSequenceReady={setSheetsReady}
        onHotspotsLayout={setHotspots}
        onSocialHotspotsLayout={setSocialHolo}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Transparent Hotspot Hit Zones Directly Over Building Texts in Frame 1204 */}
      <HotspotOverlay
        hotspots={hotspots}
        visible={showInteractiveHotspots}
        hoveredId={hoveredHotspotId}
        onHover={setHoveredHotspotId}
        onSelect={handleSelectHotspot}
      />

      {/* Clickable Floating Hologram Social Icons (GITHUB, LINKEDIN, EMAIL, INSTAGRAM) */}
      <SocialHologramOverlay
        hotspots={socialHolo.items}
        visible={showSocialHologram}
        onEmailClick={() =>
          handleFocusContactForm('Opening mail client — or send a message directly here.')
        }
        onInstagramClick={() =>
          handleFocusContactForm(
            'Instagram link not supplied — connect with Rishi here or via GitHub / LinkedIn.'
          )
        }
      />

      <Navbar
        isScrolled={isScrolled}
        onReturnToCore={handleReturnToCore}
        onNavigateSection={handleNavigateSection}
      />

      <ChapterHud
        activeChapterId={activeChapterId}
        appState={appState}
        visible={isScrolled}
        onNavigateSection={handleNavigateSection}
      />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection
          appState={appState}
          onToggleExplore={handleToggleExplore}
          onNavigateSection={handleNavigateSection}
        />
        <AboutSection onReturnToCore={handleReturnToCore} />
        <SkillsSection onReturnToCore={handleReturnToCore} />
        <ProjectsSection onReturnToCore={handleReturnToCore} />
        <ExperienceSection onReturnToCore={handleReturnToCore} />
        <ContactSection onReturnToCore={handleReturnToCore} socialNotice={socialNotice} />
        <footer
          aria-label="Sunset Skyline Finale"
          className="float-type"
          style={{
            minHeight: '38vh',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            padding: '2rem clamp(1.25rem, 4vw, 3.5rem)',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.64rem',
            letterSpacing: '0.18em',
            color: 'rgba(248, 250, 252, 0.72)',
          }}
        >
          <span>RISHI PANDEY • VICE BAY METROPOLIS</span>
          <span>BUILD • CODE • INNOVATE</span>
        </footer>
      </main>
    </div>
  );
}
