import React, { useState } from 'react';
import { Html } from '@react-three/drei';

export default function ContactRooftop({ isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || isSelected;

  return (
    <group
      position={[0, 0, 12]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect('contact');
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
      {/* Luxury waterfront resort podium */}
      <mesh position={[0, 5.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[11, 10.4, 8]} />
        <meshPhysicalMaterial
          color="#131936"
          metalness={0.72}
          roughness={0.2}
          clearcoat={0.8}
        />
      </mesh>

      {/* Rooftop terrace deck */}
      <mesh position={[0, 10.6, 0]} receiveShadow>
        <boxGeometry args={[12.2, 0.45, 9.2]} />
        <meshStandardMaterial color="#1f2544" roughness={0.35} metalness={0.3} />
      </mesh>

      {/* Glowing infinity pool overlooking the ocean */}
      <mesh position={[-2.4, 10.86, 1.4]}>
        <boxGeometry args={[5.4, 0.14, 3.6]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={active ? 1.8 : 0.9}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>

      {/* Glass balustrade perimeter */}
      <mesh position={[0, 11.3, 4.5]}>
        <boxGeometry args={[12.1, 0.9, 0.08]} />
        <meshPhysicalMaterial
          color="#8de9ff"
          transparent
          opacity={0.35}
          roughness={0.05}
        />
      </mesh>

      {/* Rooftop lounge canopy */}
      <mesh position={[3.2, 12.1, -1.6]} castShadow>
        <boxGeometry args={[4.4, 2.5, 4]} />
        <meshPhysicalMaterial color="#1a183b" metalness={0.65} roughness={0.2} />
      </mesh>

      {/* Parked black sports car on the rooftop terrace */}
      <group position={[2.8, 11.15, 2.2]} rotation={[0, -0.45, 0]}>
        <mesh castShadow>
          <boxGeometry args={[2.3, 0.5, 1.1]} />
          <meshStandardMaterial color="#0b0d14" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[-0.1, 0.35, 0]}>
          <boxGeometry args={[1.2, 0.35, 0.95]} />
          <meshStandardMaterial color="#141824" metalness={0.8} roughness={0.15} />
        </mesh>
        <mesh position={[-1.16, 0.05, 0]}>
          <boxGeometry args={[0.06, 0.12, 0.95]} />
          <meshStandardMaterial color="#ff2d55" emissive="#ff2d55" emissiveIntensity={2.2} />
        </mesh>
      </group>

      <Html position={[0, 14.8, 0]} center distanceFactor={36}>
        <button
          type="button"
          onClick={() => onSelect('contact')}
          className={`hud-pill-btn ${isSelected ? 'active' : ''}`}
          style={{
            borderColor: active ? '#FF7955' : 'rgba(245,245,250,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
          }}
        >
          <span style={{ color: '#FF7955' }}>05</span> CONTACT ROOFTOP
        </button>
      </Html>
    </group>
  );
}
