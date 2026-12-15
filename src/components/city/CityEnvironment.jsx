import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import AboutBuilding from './buildings/AboutBuilding';
import SkillsTower from './buildings/SkillsTower';
import ProjectsHeadquarters from './buildings/ProjectsHeadquarters';
import ExperienceCenter from './buildings/ExperienceCenter';
import ContactRooftop from './buildings/ContactRooftop';

function SunsetSkyDome() {
  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTopColor: { value: new THREE.Color('#080B18') },
          uMidColor: { value: new THREE.Color('#42195E') },
          uHorizonColor: { value: new THREE.Color('#FF7955') },
        },
        vertexShader: `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uTopColor;
          uniform vec3 uMidColor;
          uniform vec3 uHorizonColor;
          varying vec3 vWorldPosition;
          void main() {
            float h = normalize(vWorldPosition).y;
            vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.24, h));
            col = mix(col, uTopColor, smoothstep(0.24, 0.72, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  return (
    <mesh>
      <sphereGeometry args={[170, 32, 24]} />
      <primitive object={skyMaterial} attach="material" />
    </mesh>
  );
}

function PalmTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.8, 0]} rotation={[0.08, 0, 0.04]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 3.8, 7]} />
        <meshStandardMaterial color="#2a1d1f" roughness={0.9} />
      </mesh>
      <group position={[0.12, 3.7, 0.14]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.85, -0.15, Math.sin(angle) * 0.85]}
              rotation={[0.45, -angle, 0]}
            >
              <coneGeometry args={[0.35, 2.0, 4]} />
              <meshStandardMaterial color="#144034" roughness={0.75} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function MovingSportsCar({ laneZ, speed, startX, color, direction = 1, reducedMotion }) {
  const carRef = useRef();

  useFrame((state) => {
    if (!carRef.current || reducedMotion) return;
    const span = 120;
    const offset = ((state.clock.elapsedTime * speed + startX) % span) - span / 2;
    carRef.current.position.x = offset * direction;
  });

  return (
    <group ref={carRef} position={[startX, 0.38, laneZ]} rotation={[0, direction > 0 ? 0 : Math.PI, 0]}>
      <mesh castShadow>
        <boxGeometry args={[2.3, 0.48, 1.05]} />
        <meshStandardMaterial color={color} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[-0.1, 0.34, 0]}>
        <boxGeometry args={[1.15, 0.34, 0.9]} />
        <meshStandardMaterial color="#0b1020" metalness={0.85} roughness={0.15} />
      </mesh>
      {/* Headlights */}
      <mesh position={[1.16, 0.04, 0.34]}>
        <boxGeometry args={[0.06, 0.12, 0.22]} />
        <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={[1.16, 0.04, -0.34]}>
        <boxGeometry args={[0.06, 0.12, 0.22]} />
        <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={2.6} />
      </mesh>
      {/* Taillights */}
      <mesh position={[-1.16, 0.06, 0]}>
        <boxGeometry args={[0.06, 0.12, 0.92]} />
        <meshStandardMaterial color="#FF38B8" emissive="#ff2965" emissiveIntensity={2.4} />
      </mesh>
    </group>
  );
}

function DistantHelicopter({ reducedMotion }) {
  const heliRef = useRef();
  const rotorRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (rotorRef.current && !reducedMotion) {
      rotorRef.current.rotation.y = t * 18;
    }
    if (heliRef.current && !reducedMotion) {
      heliRef.current.position.x = Math.cos(t * 0.14) * 34;
      heliRef.current.position.z = -18 + Math.sin(t * 0.14) * 18;
      heliRef.current.rotation.y = -t * 0.14;
    }
  });

  return (
    <group ref={heliRef} position={[22, 24, -18]}>
      <mesh>
        <boxGeometry args={[2.2, 0.75, 0.8]} />
        <meshStandardMaterial color="#101528" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-1.9, 0.12, 0]}>
        <boxGeometry args={[1.8, 0.18, 0.18]} />
        <meshStandardMaterial color="#1a223d" />
      </mesh>
      <mesh ref={rotorRef} position={[0, 0.52, 0]}>
        <boxGeometry args={[4.4, 0.05, 0.16]} />
        <meshStandardMaterial color="#9B4DFF" emissive="#9B4DFF" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#FF7955" emissive="#FF7955" emissiveIntensity={2.5} />
      </mesh>
    </group>
  );
}

export default function CityEnvironment({
  activeDestination,
  onSelectDestination,
  quality,
  prefersReducedMotion,
}) {
  const oceanRef = useRef();

  const skylineTowers = useMemo(
    () => [
      { pos: [-34, 9, -20], size: [6, 18, 6], accent: '#9B4DFF' },
      { pos: [-26, 12, -24], size: [5.5, 24, 5.5], accent: '#00D9FF' },
      { pos: [-18, 7.5, -22], size: [5, 15, 5], accent: '#FF38B8' },
      { pos: [2, 13, -24], size: [6.5, 26, 6.5], accent: '#00D9FF' },
      { pos: [26, 10, -20], size: [6, 20, 6], accent: '#9B4DFF' },
      { pos: [34, 8, -14], size: [5.5, 16, 5.5], accent: '#FF7955' },
      { pos: [-32, 6.5, 4], size: [5.5, 13, 5.5], accent: '#00D9FF' },
      { pos: [31, 7, 16], size: [5.5, 14, 5.5], accent: '#FF38B8' },
    ],
    []
  );

  const palmPositions = useMemo(
    () => [
      [-24, 0, 22],
      [-15, 0, 22],
      [-6, 0, 22],
      [6, 0, 22],
      [15, 0, 22],
      [24, 0, 22],
      [-28, 0, 14],
      [28, 0, 14],
    ],
    []
  );

  useFrame((state) => {
    if (oceanRef.current && !prefersReducedMotion) {
      oceanRef.current.position.y = -0.35 + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#140d28', 38, 145]} />
      <SunsetSkyDome />
      <Stars radius={110} depth={30} count={quality.tier === 'low' ? 350 : 950} factor={2.5} fade />

      {/* Warm sunset key light + neon coastal rim lights */}
      <ambientLight intensity={0.45} color="#8a74b8" />
      <directionalLight
        position={[-45, 26, -55]}
        intensity={1.9}
        color="#FF7955"
        castShadow={quality.shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-12, 16, 10]} intensity={35} distance={45} color="#9B4DFF" />
      <pointLight position={[14, 14, -2]} intensity={35} distance={45} color="#00D9FF" />
      <pointLight position={[0, 14, 18]} intensity={25} distance={38} color="#FF38B8" />

      {/* Low sunset sun disc on horizon */}
      <mesh position={[-38, 12, -108]}>
        <circleGeometry args={[10, 32]} />
        <meshBasicMaterial color="#FF7955" />
      </mesh>

      {/* Ocean bay */}
      <mesh ref={oceanRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 58]}>
        <planeGeometry args={[280, 110]} />
        <meshStandardMaterial color="#071833" metalness={0.85} roughness={0.18} />
      </mesh>

      {/* City Island Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -6]} receiveShadow>
        <planeGeometry args={[180, 62]} />
        <meshStandardMaterial color="#0b0f22" roughness={0.75} metalness={0.25} />
      </mesh>

      {/* Wet Reflective Coastal Boulevard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 20]} receiveShadow>
        <planeGeometry args={[160, 7.5]} />
        {quality.enableReflector ? (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={22}
            roughness={0.28}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0e1428"
            metalness={0.75}
          />
        ) : (
          <meshStandardMaterial color="#101830" metalness={0.8} roughness={0.22} />
        )}
      </mesh>

      {/* Coastal promenade seawall */}
      <mesh position={[0, 0.25, 24.4]}>
        <boxGeometry args={[160, 0.65, 1.2]} />
        <meshStandardMaterial color="#192140" roughness={0.5} />
      </mesh>

      {/* Palm trees */}
      {palmPositions.map((pos, idx) => (
        <PalmTree key={idx} position={pos} scale={0.95 + (idx % 3) * 0.12} />
      ))}

      {/* Background skyline & luxury hotels */}
      {skylineTowers.map((b, idx) => (
        <group key={idx} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshPhysicalMaterial
              color="#0e142d"
              metalness={0.78}
              roughness={0.22}
              clearcoat={0.6}
            />
          </mesh>
          <mesh position={[0, b.size[1] / 2 + 0.15, 0]}>
            <boxGeometry args={[b.size[0] * 0.85, 0.2, b.size[2] * 0.85]} />
            <meshStandardMaterial color={b.accent} emissive={b.accent} emissiveIntensity={1.5} />
          </mesh>
        </group>
      ))}

      {/* Moving coastal sports cars */}
      <MovingSportsCar
        laneZ={18.6}
        speed={8.5}
        startX={0}
        color="#c4193f"
        direction={1}
        reducedMotion={prefersReducedMotion}
      />
      <MovingSportsCar
        laneZ={21.4}
        speed={7.2}
        startX={35}
        color="#0d1324"
        direction={-1}
        reducedMotion={prefersReducedMotion}
      />
      <MovingSportsCar
        laneZ={18.6}
        speed={9.8}
        startX={60}
        color="#18499e"
        direction={1}
        reducedMotion={prefersReducedMotion}
      />

      {/* Distant helicopter */}
      <DistantHelicopter reducedMotion={prefersReducedMotion} />

      {/* Subtle atmospheric coastal particles */}
      {!prefersReducedMotion && (
        <Sparkles
          count={quality.particleCount}
          scale={[65, 22, 55]}
          size={2.2}
          speed={0.25}
          opacity={0.45}
          color="#00D9FF"
        />
      )}

      {/* Five Interactive City Destinations */}
      <AboutBuilding
        isSelected={activeDestination === 'about'}
        onSelect={onSelectDestination}
      />
      <SkillsTower
        isSelected={activeDestination === 'skills'}
        onSelect={onSelectDestination}
      />
      <ProjectsHeadquarters
        isSelected={activeDestination === 'projects'}
        onSelect={onSelectDestination}
      />
      <ExperienceCenter
        isSelected={activeDestination === 'experience'}
        onSelect={onSelectDestination}
      />
      <ContactRooftop
        isSelected={activeDestination === 'contact'}
        onSelect={onSelectDestination}
      />
    </>
  );
}
