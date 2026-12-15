import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';

export default function ProjectsHeadquarters({ isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const holoRef = useRef();

  useFrame((state) => {
    if (holoRef.current) {
      holoRef.current.position.y = 8.4 + Math.sin(state.clock.elapsedTime * 1.4) * 0.25;
    }
  });

  const active = hovered || isSelected;

  return (
    <group
      position={[13, 0, -6]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect('projects');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Sweeping chrome & glass HQ base */}
      <mesh position={[0, 2.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.5, 4.8, 7.6]} />
        <meshPhysicalMaterial
          color="#101f3d"
          metalness={0.85}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>

      {/* Upper futuristic wing */}
      <mesh position={[0, 6.2, -0.4]} castShadow>
        <boxGeometry args={[9.2, 3.2, 5.4]} />
        <meshPhysicalMaterial
          color="#16284d"
          metalness={0.8}
          roughness={0.18}
        />
      </mesh>

      {/* Cyan neon architectural trims */}
      <mesh position={[0, 4.85, 3.85]}>
        <boxGeometry args={[12.6, 0.22, 0.16]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={active ? 2.6 : 1.4}
        />
      </mesh>

      {/* Holographic project showcase screens floating above HQ */}
      <group ref={holoRef} position={[0, 8.4, 2.2]}>
        {[-3.1, 0, 3.1].map((x, idx) => (
          <Float key={idx} speed={1.5 + idx * 0.3} floatIntensity={0.35}>
            <mesh position={[x, idx === 1 ? 0.6 : 0, 0]}>
              <boxGeometry args={[2.3, 1.45, 0.1]} />
              <meshStandardMaterial
                color="#092138"
                emissive={idx === 1 ? '#00D9FF' : '#9B4DFF'}
                emissiveIntensity={active ? 1.8 : 0.85}
                transparent
                opacity={0.85}
              />
            </mesh>
          </Float>
        ))}
      </group>

      <Html position={[0, 12.6, 0]} center distanceFactor={38}>
        <button
          type="button"
          onClick={() => onSelect('projects')}
          className={`hud-pill-btn ${isSelected ? 'active' : ''}`}
          style={{
            borderColor: active ? '#00D9FF' : 'rgba(245,245,250,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
          }}
        >
          <span style={{ color: '#00D9FF' }}>03</span> PROJECTS HQ
        </button>
      </Html>
    </group>
  );
}
