import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export default function ExperienceCenter({ isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef();

  useFrame((state) => {
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.04;
      pulseRef.current.scale.set(s, 1, s);
    }
  });

  const active = hovered || isSelected;

  return (
    <group
      position={[20, 0, 9]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect('experience');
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
      {/* Elevated stepped innovation hub */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[4.8, 5.4, 5, 6]} />
        <meshStandardMaterial color="#181233" metalness={0.7} roughness={0.25} />
      </mesh>

      <mesh position={[0, 7, 0]} castShadow>
        <cylinderGeometry args={[3.4, 4.1, 4.2, 6]} />
        <meshPhysicalMaterial color="#211642" metalness={0.8} roughness={0.18} clearcoat={0.7} />
      </mesh>

      <mesh position={[0, 10.6, 0]} castShadow>
        <cylinderGeometry args={[2.2, 2.8, 3.2, 6]} />
        <meshPhysicalMaterial color="#161b3a" metalness={0.82} roughness={0.2} />
      </mesh>

      {/* Hot pink milestone halo */}
      <mesh ref={pulseRef} position={[0, 9.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.2, 0.14, 12, 36]} />
        <meshStandardMaterial
          color="#FF38B8"
          emissive="#FF38B8"
          emissiveIntensity={active ? 2.6 : 1.3}
        />
      </mesh>

      <Html position={[0, 14.5, 0]} center distanceFactor={38}>
        <button
          type="button"
          onClick={() => onSelect('experience')}
          className={`hud-pill-btn ${isSelected ? 'active' : ''}`}
          style={{
            borderColor: active ? '#FF38B8' : 'rgba(245,245,250,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
          }}
        >
          <span style={{ color: '#FF38B8' }}>04</span> EXPERIENCE & MILESTONES
        </button>
      </Html>
    </group>
  );
}
