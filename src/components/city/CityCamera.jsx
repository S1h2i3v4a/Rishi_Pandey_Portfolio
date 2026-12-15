import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { CITY_DESTINATIONS } from '../../data/portfolioData';

export default function CityCamera({
  activeDestination,
  hasEnteredCity,
  resetSignal,
  isPanelOpen,
  prefersReducedMotion,
}) {
  const { camera, size } = useThree();
  const basePos = useRef(new THREE.Vector3(0, 44, 78));
  const lookAtTarget = useRef(new THREE.Vector3(0, 5, 0));
  const scrollZoom = useRef(0);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const tweenRef = useRef(null);

  // Adjust FOV on narrow portrait viewports so the coastal skyline remains well-framed
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    camera.fov = aspect < 0.85 ? 62 : 50;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }, [size.width, size.height, camera]);

  // Aerial descent when entering the city from IntroSequence
  useEffect(() => {
    if (!hasEnteredCity) {
      camera.position.set(0, 44, 78);
      lookAtTarget.current.set(0, 5, 0);
      camera.lookAt(lookAtTarget.current);
      return;
    }

    const dest =
      CITY_DESTINATIONS.find((d) => d.id === activeDestination) || CITY_DESTINATIONS[0];

    scrollZoom.current = 0;
    if (tweenRef.current) tweenRef.current.kill();

    const duration = prefersReducedMotion ? 0.05 : activeDestination === 'overview' ? 2.1 : 1.55;

    const tl = gsap.timeline();
    tl.to(
      basePos.current,
      {
        x: dest.cameraPos[0],
        y: dest.cameraPos[1],
        z: dest.cameraPos[2],
        duration,
        ease: 'power3.inOut',
      },
      0
    ).to(
      lookAtTarget.current,
      {
        x: dest.targetPos[0],
        y: dest.targetPos[1],
        z: dest.targetPos[2],
        duration,
        ease: 'power3.inOut',
      },
      0
    );

    tweenRef.current = tl;
    return () => tl.kill();
  }, [activeDestination, hasEnteredCity, resetSignal, camera, prefersReducedMotion]);

  // Desktop mouse parallax & wheel zoom
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerOffset.current.x = nx * 1.35;
      pointerOffset.current.y = -ny * 0.75;
    };

    const handleWheel = (e) => {
      if (isPanelOpen || !hasEnteredCity) return;
      scrollZoom.current = THREE.MathUtils.clamp(
        scrollZoom.current + e.deltaY * 0.008,
        -7,
        9
      );
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isPanelOpen, hasEnteredCity, prefersReducedMotion]);

  useFrame((_, delta) => {
    const dir = new THREE.Vector3()
      .subVectors(lookAtTarget.current, basePos.current)
      .normalize();

    const desiredX = basePos.current.x + pointerOffset.current.x - dir.x * scrollZoom.current;
    const desiredY = Math.max(
      3.2,
      basePos.current.y + pointerOffset.current.y - dir.y * scrollZoom.current
    );
    const desiredZ = basePos.current.z - dir.z * scrollZoom.current;

    const lerpAlpha = 1 - Math.exp(-delta * 6.5);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredX, lerpAlpha);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredY, lerpAlpha);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredZ, lerpAlpha);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
