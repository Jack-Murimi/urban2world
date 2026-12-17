'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface NairobiKicc3DProps {
  className?: string;
}

export function NairobiKicc3D({ className = '' }: NairobiKicc3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 2.1, 8.6);
    camera.lookAt(0, 0.7, 0);

    // Warm golden-hour studio lighting
    const ambient = new THREE.AmbientLight(0xf6e6c9, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffcf70, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc85a32, 1.4);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    const root = new THREE.Group();
    root.position.y = -0.35;
    scene.add(root);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Materials
    const goldMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd99b26,
        metalness: 0.55,
        roughness: 0.32,
      })
    );
    const terracottaMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xc85a32,
        metalness: 0.25,
        roughness: 0.55,
      })
    );
    const obsidianMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x201c17,
        metalness: 0.35,
        roughness: 0.48,
      })
    );
    const wireMat = track(
      new THREE.LineBasicMaterial({
        color: 0xf4c76b,
        transparent: true,
        opacity: 0.45,
      })
    );

    // 1. Base Plaza & Amphitheater Cone
    const plazaGeo = track(new THREE.CylinderGeometry(2.35, 2.5, 0.16, 32));
    const plaza = new THREE.Mesh(plazaGeo, obsidianMat);
    plaza.position.y = -0.9;
    root.add(plaza);

    const amphitheaterGeo = track(new THREE.CylinderGeometry(0.9, 1.45, 0.55, 16));
    const amphitheater = new THREE.Mesh(amphitheaterGeo, terracottaMat);
    amphitheater.position.set(1.35, -0.55, 0.35);
    root.add(amphitheater);

    // 2. KICC Cylindrical Core Tower + Vertical Architectural Fins
    const towerGeo = track(new THREE.CylinderGeometry(0.62, 0.72, 3.15, 24));
    const tower = new THREE.Mesh(towerGeo, obsidianMat);
    tower.position.y = 0.72;
    root.add(tower);

    const finGeo = track(new THREE.BoxGeometry(0.05, 3.05, 0.14));
    const finCount = 16;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      const fin = new THREE.Mesh(finGeo, i % 2 === 0 ? goldMat : terracottaMat);
      const radius = 0.69;
      fin.position.set(Math.cos(angle) * radius, 0.72, Math.sin(angle) * radius);
      fin.rotation.y = -angle;
      root.add(fin);
    }

    // 3. Iconic Circular Rooftop Helipad + Viewing Ring
    const helipadGeo = track(new THREE.CylinderGeometry(1.12, 0.88, 0.24, 32));
    const helipad = new THREE.Mesh(helipadGeo, terracottaMat);
    helipad.position.y = 2.38;
    root.add(helipad);

    const helipadRimGeo = track(new THREE.TorusGeometry(1.06, 0.045, 12, 48));
    const helipadRim = new THREE.Mesh(helipadRimGeo, goldMat);
    helipadRim.rotation.x = Math.PI / 2;
    helipadRim.position.y = 2.51;
    root.add(helipadRim);

    const spireGeo = track(new THREE.ConeGeometry(0.06, 0.8, 12));
    const spire = new THREE.Mesh(spireGeo, goldMat);
    spire.position.y = 2.85;
    root.add(spire);

    // 4. Orbital Golden Walking Route Rings
    const orbitGeo1 = track(new THREE.TorusGeometry(2.65, 0.018, 8, 80));
    const orbit1 = new THREE.Mesh(orbitGeo1, goldMat);
    orbit1.rotation.set(Math.PI / 2.4, 0.25, 0);
    orbit1.position.y = 0.75;
    root.add(orbit1);

    const orbitGeo2 = track(new THREE.TorusGeometry(2.15, 0.012, 8, 64));
    const orbit2 = new THREE.LineSegments(track(new THREE.EdgesGeometry(orbitGeo2)), wireMat);
    orbit2.rotation.set(-Math.PI / 3, -0.35, 0.2);
    orbit2.position.y = 1.05;
    root.add(orbit2);

    // 5. Warm Savannah Dusk Particles
    const particleCount = 110;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.8 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      posArray[i * 3] = Math.cos(theta) * r;
      posArray[i * 3 + 1] = -0.8 + Math.random() * 4.2;
      posArray[i * 3 + 2] = Math.sin(theta) * r;
    }
    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        color: 0xf6c453,
        size: 0.048,
        transparent: true,
        opacity: 0.75,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    // Pointer interaction + IntersectionObserver pause
    let targetPointerX = 0;
    let targetPointerY = 0;
    let isVisible = true;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        root.rotation.y += (t * 0.18 + targetPointerX - root.rotation.y) * 0.04;
        root.rotation.x += (targetPointerY * 0.6 - root.rotation.x) * 0.04;
        orbit1.rotation.z = t * 0.12;
        orbit2.rotation.z = -t * 0.09;
        particles.rotation.y = -t * 0.04;
      }

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      root.rotation.y = 0.45;
      renderer.render(scene, camera);
    } else {
      renderFrame();
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`flex items-center justify-center rounded-3xl border border-amber-400/20 bg-stone-950/60 p-8 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 240 260" className="h-72 w-72 text-amber-400">
          <circle cx="120" cy="130" r="95" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 6" />
          <ellipse cx="120" cy="64" rx="52" ry="14" fill="#c85a32" fillOpacity="0.85" stroke="currentColor" strokeWidth="2" />
          <rect x="92" y="70" width="56" height="125" rx="4" fill="#201c17" stroke="currentColor" strokeWidth="2" />
          <line x1="120" y1="26" x2="120" y2="54" stroke="currentColor" strokeWidth="3" />
          <ellipse cx="120" cy="198" rx="86" ry="18" fill="none" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      role="img"
      aria-label="Interactive 3D architectural sculpture of Nairobi's KICC Tower and rooftop helipad"
    />
  );
}
