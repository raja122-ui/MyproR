import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function HackerCube() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh rotation-x={Math.PI / 4} rotation-y={Math.PI / 4}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color="#00ff41"
          transparent
          opacity={0.6}
          wireframe
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function GridLines() {
  const gridRef = useRef();
  
  return (
    <gridHelper
      ref={gridRef}
      args={[50, 50, '#00ff41', '#003300']}
      position={[0, -5, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

function Particles() {
  const particlesRef = useRef();
  const count = 500;
  
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
  }
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00ff41"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function TorusKnot() {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <MeshDistortMaterial
          color="#0abdc6"
          transparent
          opacity={0.4}
          wireframe
          distort={0.2}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function Octahedron() {
  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={3}>
      <mesh rotation-x={Math.PI / 6} rotation-z={Math.PI / 6}>
        <octahedronGeometry args={[1.5, 0]} />
        <MeshDistortMaterial
          color="#ff2a6d"
          transparent
          opacity={0.3}
          wireframe
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function HackerScene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <color attach="background" args={['#050508']} />
        <fog attach="fog" args={['#050508', 10, 50]} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0abdc6" />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <GridLines />
        <Particles />
        
        <group position={[0, 0, 0]}>
          <HackerCube />
        </group>
        
        <group position={[-8, 3, -5]}>
          <TorusKnot />
        </group>
        
        <group position={[10, -2, -8]}>
          <Octahedron />
        </group>
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}

export default HackerScene;
