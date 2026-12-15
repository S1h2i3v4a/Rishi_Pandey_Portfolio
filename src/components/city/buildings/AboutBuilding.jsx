import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export default function AboutBuilding({ isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const beaconRef = useRef();

  useFrame((state) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  const active = hovered || isSelected;

  return (
    <group
      position={[-16, 0, 4]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect('about');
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
      {/* Plinth & illuminated entrance lobby */}
      <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 1.4, 7.4]} />
        <meshStandardMaterial color="#11172f" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.1, 3.62]}>
        <boxGeometry args={[3.4, 1.6, 0.2]} />
        <meshStandardMaterial
          color="#FF7955"
          emissive="#FF7955"
          emissiveIntensity={active ? 2.4 : 0.9}
        />
      </mesh>

      {/* Main glass skyscraper shaft */}
      <mesh position={[0, 8.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 14, 5.8]} />
        <meshPhysicalMaterial
          color="#131c3d"
          metalness={0.75}
          roughness={0.16}
          clearcoat={0.8}
        />
      </mesh>

      {/* Neon vertical identity ribs */}
      {[-2.92, 2.92].map((x, idx) => (
        <mesh key={idx} position={[x, 8.2, 2.92]}>
          <boxGeometry args={[0.14, 13.8, 0.14]} />
          <meshStandardMaterial
            color="#FF7955"
            emissive="#FF7955"
            emissiveIntensity={active ? 2.2 : 1.1}
          />
        </mesh>
      ))}

      {/* Crown terrace & rotating R-beacon */}
      <mesh position={[0, 15.5, 0]}>
        <boxGeometry args={[6.3, 0.55, 6.3]} />
        <meshStandardMaterial
          color="#0e142a"
          emissive="#00D9FF"
          emissiveIntensity={active ? 0.6 : 0.2}
        />
      </mesh>
      <mesh ref={beaconRef} position={[0, 17.2, 0]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#FF7955"
          emissive="#FF7955"
          emissiveIntensity={active ? 2.5 : 1.4}
          wireframe
        />
      </mesh>

      <Html position={[0, 18.8, 0]} center distanceFactor={36} occlude={false}>
        <button
          type="button"
          onClick={() => onSelect('about')}
          className={`hud-pill-btn ${isSelected ? 'active' : ''}`}
          style={{
            borderColor: active ? '#FF7955' : 'rgba(245,245,250,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
          }}
        >
          <span style={{ color: '#FF7955' }}>01</span> ABOUT ME
        </button>
      </Html>
    </group>
  );
}
