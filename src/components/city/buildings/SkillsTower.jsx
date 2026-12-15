import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';

const ORBIT_LABELS = ['REACT', 'PYTHON', 'JAVA', 'SQL', 'MERN', 'AI/ML'];

export default function SkillsTower({ isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef();
  const orbitRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) ringRef.current.rotation.z = t * 0.45;
    if (orbitRef.current) orbitRef.current.rotation.y = t * 0.25;
  });

  const active = hovered || isSelected;

  return (
    <group
      position={[-8, 0, -10]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect('skills');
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
      {/* Futuristic base */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[4.4, 5.2, 1.6, 8]} />
        <meshStandardMaterial color="#121633" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Tapered glass tech spire */}
      <mesh position={[0, 10.5, 0]} castShadow>
        <cylinderGeometry args={[1.6, 3.6, 18.5, 8]} />
        <meshPhysicalMaterial
          color="#17143a"
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
        />
      </mesh>

      {/* Glowing spire tip */}
      <mesh position={[0, 21.8, 0]}>
        <coneGeometry args={[0.9, 4.5, 8]} />
        <meshStandardMaterial
          color="#9B4DFF"
          emissive="#9B4DFF"
          emissiveIntensity={active ? 2.4 : 1.2}
        />
      </mesh>

      {/* Rotating energy halo */}
      <mesh ref={ringRef} position={[0, 13.5, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[4.5, 0.14, 12, 48]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={active ? 2.5 : 1.3}
        />
      </mesh>

      {/* Floating glass skill panels inside/around tower */}
      <group ref={orbitRef} position={[0, 10.5, 0]}>
        {ORBIT_LABELS.map((tech, index) => {
          const angle = (index / ORBIT_LABELS.length) * Math.PI * 2;
          const radius = 4.6;
          return (
            <Float key={tech} speed={1.8} floatIntensity={0.5} rotationIntensity={0.15}>
              <group
                position={[Math.cos(angle) * radius, (index % 2 === 0 ? 1.5 : -1.2), Math.sin(angle) * radius]}
                rotation={[0, -angle + Math.PI / 2, 0]}
              >
                <mesh>
                  <boxGeometry args={[1.6, 0.9, 0.08]} />
                  <meshStandardMaterial
                    color="#0b1838"
                    emissive="#9B4DFF"
                    emissiveIntensity={active ? 1.1 : 0.45}
                    transparent
                    opacity={0.86}
                  />
                </mesh>
              </group>
            </Float>
          );
        })}
      </group>

      <Html position={[0, 24.8, 0]} center distanceFactor={38}>
        <button
          type="button"
          onClick={() => onSelect('skills')}
          className={`hud-pill-btn ${isSelected ? 'active' : ''}`}
          style={{
            borderColor: active ? '#9B4DFF' : 'rgba(245,245,250,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
          }}
        >
          <span style={{ color: '#9B4DFF' }}>02</span> SKILLS UNIVERSE
        </button>
      </Html>
    </group>
  );
}
