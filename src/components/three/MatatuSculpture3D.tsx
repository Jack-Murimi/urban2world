'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createSceneRuntime,
  type SceneRuntime,
} from './sceneRuntime';

interface MatatuSculpture3DProps {
  className?: string;
}

export function MatatuSculpture3D({ className = '' }: MatatuSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const fallbackFrame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(fallbackFrame);
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(3.4, 2.2, 4.4);
    camera.lookAt(0, 0.35, 0);

    scene.add(new THREE.AmbientLight(0xf8f7f4, 0.95));
    const key = new THREE.DirectionalLight(0xe5cfa9, 2.0);
    key.position.set(4, 6, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x2d6a5c, 1.4);
    rim.position.set(-5, 2, -4);
    scene.add(rim);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const rig = new THREE.Group();
    scene.add(rig);

    const matObsidian = track(new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.48, metalness: 0.28 }));
    const matGold = track(new THREE.MeshStandardMaterial({ color: 0xb89b72, roughness: 0.28, metalness: 0.6 }));
    const matTerracotta = track(new THREE.MeshStandardMaterial({ color: 0x183d35, roughness: 0.42, metalness: 0.22 }));
    const matEmerald = track(new THREE.MeshStandardMaterial({ color: 0xe8e2d8, roughness: 0.38, metalness: 0.18 }));
    const matGlow = track(new THREE.MeshStandardMaterial({ color: 0xf8f7f4, emissive: 0xb89b72, emissiveIntensity: 0.7 }));

    // Lower Matatu Chassis
    const chassis = new THREE.Mesh(track(new THREE.BoxGeometry(2.35, 0.58, 1.08)), matObsidian);
    chassis.position.y = 0.48;
    rig.add(chassis);

    // Upper Cabin
    const cabin = new THREE.Mesh(track(new THREE.BoxGeometry(2.15, 0.54, 1.02)), matTerracotta);
    cabin.position.set(-0.08, 0.98, 0);
    rig.add(cabin);

    // Bold Graffiti Accent Stripes
    const stripeLeft = new THREE.Mesh(track(new THREE.BoxGeometry(1.9, 0.2, 1.11)), matGold);
    stripeLeft.position.set(-0.04, 0.52, 0);
    rig.add(stripeLeft);

    const accentPanel = new THREE.Mesh(track(new THREE.BoxGeometry(0.9, 0.26, 1.05)), matEmerald);
    accentPanel.position.set(0.35, 0.98, 0);
    rig.add(accentPanel);

    // Headlight Glow Strip
    const headlight = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 0.14, 0.86)), matGlow);
    headlight.position.set(1.18, 0.42, 0);
    rig.add(headlight);

    // Rooftop Sound-Wave Fin
    const roofRack = new THREE.Mesh(track(new THREE.BoxGeometry(1.5, 0.08, 0.82)), matGold);
    roofRack.position.set(-0.1, 1.3, 0);
    rig.add(roofRack);

    // 4 Stylized Wheels
    const wheelGeo = track(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 20));
    const wheelPositions: Array<[number, number, number]> = [
      [0.72, 0.24, 0.54],
      [0.72, 0.24, -0.54],
      [-0.72, 0.24, 0.54],
      [-0.72, 0.24, -0.54],
    ];
    wheelPositions.forEach(([wx, wy, wz]) => {
      const wheel = new THREE.Mesh(wheelGeo, matObsidian);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      const hub = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12)), matGold);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, wy, wz);
      rig.add(wheel, hub);
    });

    // Kinetic Street-Art Orbit Rings
    const ring1 = new THREE.Mesh(track(new THREE.TorusGeometry(1.85, 0.018, 8, 64)), matGold);
    ring1.rotation.set(Math.PI / 2.2, 0.2, 0);
    ring1.position.y = 0.55;
    rig.add(ring1);

    const ring2 = new THREE.Mesh(track(new THREE.TorusGeometry(1.55, 0.014, 8, 56)), matEmerald);
    ring2.rotation.set(-Math.PI / 2.7, -0.3, 0.2);
    ring2.position.y = 0.65;
    rig.add(ring2);

    let pointerX = 0;
    let runtime: SceneRuntime | null = null;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.75;
    };
    container.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    const handleResize = () => {
      const width = container.clientWidth || 420;
      const height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      runtime?.renderAfterResize();
    };
    window.addEventListener('resize', handleResize);

    function renderStaticFrame() {
      rig.rotation.y = 0.45;
      rig.position.y = 0;
      renderer.render(scene, camera);
    }

    function renderAnimatedFrame(elapsedSeconds: number) {
      rig.rotation.y +=
        (elapsedSeconds * 0.32 + pointerX - rig.rotation.y) * 0.05;
      rig.position.y = Math.sin(elapsedSeconds * 2) * 0.06;
      ring1.rotation.z = elapsedSeconds * 0.25;
      ring2.rotation.z = -elapsedSeconds * 0.2;
      renderer.render(scene, camera);
    }

    runtime = createSceneRuntime({
      container,
      renderAnimatedFrame,
      renderStaticFrame,
    });

    return () => {
      runtime?.destroy();
      runtime = null;
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      disposables.forEach((disposable) => disposable.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center rounded-[4px] border border-[#B89B72]/20 bg-[#1A1A1A] p-4 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 320 180" className="h-full w-full max-w-xs">
          <ellipse cx="160" cy="112" rx="125" ry="38" fill="none" stroke="#B89B72" strokeOpacity="0.35" strokeWidth="1.5" />
          <ellipse cx="160" cy="108" rx="102" ry="28" fill="none" stroke="#E8E2D8" strokeOpacity="0.3" strokeWidth="1.25" strokeDasharray="5 5" />
          <polygon points="75,92 105,52 225,52 248,92" fill="#183D35" stroke="#B89B72" strokeWidth="1.75" />
          <rect x="70" y="90" width="182" height="36" rx="6" fill="#1A1A1A" stroke="#B89B72" strokeWidth="1.75" />
          <rect x="85" y="98" width="140" height="10" rx="2" fill="#B89B72" />
          <rect x="135" y="60" width="68" height="22" rx="3" fill="#E8E2D8" />
          <circle cx="108" cy="128" r="14" fill="#1A1A1A" stroke="#B89B72" strokeWidth="2.5" />
          <circle cx="212" cy="128" r="14" fill="#1A1A1A" stroke="#B89B72" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      role="img"
      aria-label="Stylized 3D Nairobi matatu street-art sketch"
    />
  );
}
