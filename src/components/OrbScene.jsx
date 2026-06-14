import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';

function OrbMesh({ hoverRef }) {
  const mesh = useRef(null);
  const speed = useRef(0);

  useFrame((state) => {
    if (!mesh.current) return;
    const targetSpeed = hoverRef.current ? 0.012 : 0.0015;
    speed.current += (targetSpeed - speed.current) * 0.055;
    mesh.current.rotation.x += speed.current * 0.42;
    mesh.current.rotation.y += speed.current;
    mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.035;
  });

  return (
    <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.32}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.32, 18]} />
        <MeshTransmissionMaterial
          backside
          thickness={0.45}
          roughness={0.08}
          transmission={0.92}
          chromaticAberration={0.08}
          anisotropy={0.2}
          distortion={0.22}
          distortionScale={0.2}
          temporalDistortion={0.08}
          color="#6d5dfc"
        />
      </mesh>
    </Float>
  );
}

function OrbScene() {
  const hoverRef = useRef(false);

  return (
    <div
      className="orb-stage"
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
      }}
    >
      <Canvas camera={{ position: [0, 0, 4.3], fov: 42 }} dpr={[1, 1.7]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[3, 2, 3]} intensity={5} color="#7c3aed" />
        <pointLight position={[-3, -2, 2]} intensity={3} color="#0ea5e9" />
        <Suspense fallback={null}>
          <Sparkles count={44} scale={4.1} size={2} speed={0.14} color="#6d5dfc" />
          <OrbMesh hoverRef={hoverRef} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default OrbScene;
