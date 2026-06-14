import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 5.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1.35, 1);
    const material = new THREE.MeshStandardMaterial({
      color: 0x5e6d7b,
      roughness: 0.38,
      metalness: 0.28,
      transparent: true,
      opacity: 0.82,
      emissive: 0x121923,
      emissiveIntensity: 0.25,
    });
    const core = new THREE.Mesh(geometry, material);
    group.add(core);

    const wire = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({
        color: 0xa9b6c2,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      }),
    );
    wire.scale.setScalar(1.012);
    group.add(wire);

    const ringMaterial = new THREE.LineBasicMaterial({
      color: 0x8798aa,
      transparent: true,
      opacity: 0.42,
    });

    const createRing = (radius, rotateX, rotateY) => {
      const curve = new THREE.EllipseCurve(0, 0, radius, radius * 0.36, 0, Math.PI * 2);
      const points = curve.getPoints(160);
      const ringGeometry = new THREE.BufferGeometry().setFromPoints(
        points.map((point) => new THREE.Vector3(point.x, point.y, 0)),
      );
      const ring = new THREE.LineLoop(ringGeometry, ringMaterial.clone());
      ring.rotation.x = rotateX;
      ring.rotation.y = rotateY;
      return ring;
    };

    const rings = [
      createRing(1.95, 0.95, 0.18),
      createRing(2.18, -0.58, 0.52),
      createRing(2.42, 0.35, -0.72),
    ];
    rings.forEach((ring) => group.add(ring));

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const angle = (index / particleCount) * Math.PI * 2;
      const radius = 2.1 + Math.random() * 1.45;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 2.25;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xa9b6c2,
        size: 0.025,
        transparent: true,
        opacity: 0.62,
      }),
    );
    group.add(particles);

    const keyLight = new THREE.PointLight(0xa9b6c2, 4.5, 8);
    keyLight.position.set(2.6, 2.1, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x2f4a67, 3.4, 8);
    fillLight.position.set(-2.8, -1.4, 2.5);
    scene.add(fillLight);

    scene.add(new THREE.AmbientLight(0x465665, 1.8));

    const mouse = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouse.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };
    mount.addEventListener('pointermove', handlePointerMove);

    const resize = () => {
      const width = mount.clientWidth || 420;
      const height = mount.clientHeight || 420;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let frameId = 0;
    let time = 0;
    const animate = () => {
      time += 0.01;
      group.rotation.y += 0.006;
      group.rotation.x += (mouse.y * 0.22 - group.rotation.x) * 0.025;
      group.rotation.z += (mouse.x * 0.14 - group.rotation.z) * 0.025;
      core.rotation.x += 0.004;
      core.rotation.y += 0.003;
      wire.rotation.x -= 0.002;
      wire.rotation.y += 0.004;
      particles.rotation.y -= 0.0018;

      rings.forEach((ring, index) => {
        ring.rotation.z += 0.004 + index * 0.0015;
        ring.material.opacity = 0.24 + Math.sin(time + index) * 0.08;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      mount.removeEventListener('pointermove', handlePointerMove);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      wire.material.dispose();
      particleGeometry.dispose();
      particles.material.dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        ring.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-scene" aria-hidden="true" ref={mountRef}>
      <div className="scene-glow" />
    </div>
  );
}

export default HeroScene;
