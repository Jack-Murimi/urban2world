'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { LandmarkChapter } from '@/data/tours';

interface NairobiRoute3DProps {
  chapters: LandmarkChapter[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function NairobiRoute3D({
  chapters,
  activeId,
  onSelect,
  className = '',
}: NairobiRoute3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef(activeId);
  const onSelectRef = useRef(onSelect);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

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

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'pointer';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.4, 6.2);
    camera.lookAt(0, 0.2, 0);

    const ambient = new THREE.AmbientLight(0xf6f1e7, 0.85);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xffd27d, 2.0);
    sunLight.position.set(4, 7, 5);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x1f6b52, 0.9);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const mapGroup = new THREE.Group();
    scene.add(mapGroup);

    // Nairobi Relief Plateau
    const baseGeo = track(new THREE.BoxGeometry(6.6, 0.22, 5.2));
    const baseMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x1a1714,
        metalness: 0.2,
        roughness: 0.8,
      })
    );
    const basePlate = new THREE.Mesh(baseGeo, baseMat);
    basePlate.position.y = -0.14;
    mapGroup.add(basePlate);

    // Subtle Grid Overlay
    const grid = new THREE.GridHelper(6.4, 16, 0x5c4723, 0x2c261f);
    grid.position.y = -0.02;
    mapGroup.add(grid);

    // Uhuru Park green oasis pad
    const parkGeo = track(new THREE.CylinderGeometry(0.75, 0.8, 0.06, 24));
    const parkMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x1f6b52,
        roughness: 0.7,
      })
    );
    const parkPad = new THREE.Mesh(parkGeo, parkMat);
    parkPad.position.set(-2.05, 0.0, 0.55);
    mapGroup.add(parkPad);

    // Glowing Golden Route Curve connecting all stops
    const points = chapters.map((ch) => new THREE.Vector3(ch.mapPosition[0], 0.08, ch.mapPosition[2]));
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.4);
    const tubeGeo = track(new THREE.TubeGeometry(curve, 96, 0.032, 8, false));
    const tubeMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd99b26,
        emissive: 0x996510,
        emissiveIntensity: 0.6,
        metalness: 0.4,
        roughness: 0.3,
      })
    );
    const routeTube = new THREE.Mesh(tubeGeo, tubeMat);
    mapGroup.add(routeTube);

    // Landmark Totems
    const goldMat = track(
      new THREE.MeshStandardMaterial({ color: 0xd99b26, metalness: 0.5, roughness: 0.3 })
    );
    const terracottaMat = track(
      new THREE.MeshStandardMaterial({ color: 0xc85a32, metalness: 0.25, roughness: 0.5 })
    );
    const emeraldMat = track(
      new THREE.MeshStandardMaterial({ color: 0x2c946e, metalness: 0.2, roughness: 0.55 })
    );
    const stoneMat = track(
      new THREE.MeshStandardMaterial({ color: 0xdfd3be, metalness: 0.15, roughness: 0.6 })
    );

    const interactiveMeshes: THREE.Object3D[] = [];
    const totemGroups = new Map<string, THREE.Group>();

    chapters.forEach((ch) => {
      const g = new THREE.Group();
      g.position.set(ch.mapPosition[0], 0, ch.mapPosition[2]);
      g.userData = { id: ch.id };

      // Invisible hit target cylinder for easy clicking
      const hitGeo = track(new THREE.CylinderGeometry(0.32, 0.32, 1.0, 12));
      const hitMat = track(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.45;
      hitMesh.userData = { id: ch.id };
      g.add(hitMesh);
      interactiveMeshes.push(hitMesh);

      if (ch.totemType === 'spire') {
        const cyl = new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.2, 0.85, 16)), goldMat);
        cyl.position.y = 0.42;
        const cap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.28, 0.22, 0.1, 16)), terracottaMat);
        cap.position.y = 0.88;
        g.add(cyl, cap);
      } else if (ch.totemType === 'canopy') {
        const trunk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.05, 0.07, 0.32, 8)), terracottaMat);
        trunk.position.y = 0.16;
        const crown = new THREE.Mesh(track(new THREE.DodecahedronGeometry(0.26, 1)), emeraldMat);
        crown.position.y = 0.46;
        g.add(trunk, crown);
      } else if (ch.totemType === 'museum') {
        const base = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.24, 0.34)), stoneMat);
        base.position.y = 0.12;
        const dome = new THREE.Mesh(track(new THREE.SphereGeometry(0.18, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2)), goldMat);
        dome.position.y = 0.24;
        g.add(base, dome);
      } else if (ch.totemType === 'matatu') {
        const body = new THREE.Mesh(track(new THREE.BoxGeometry(0.44, 0.24, 0.24)), terracottaMat);
        body.position.y = 0.18;
        const stripe = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.07, 0.26)), goldMat);
        stripe.position.y = 0.2;
        g.add(body, stripe);
      } else if (ch.totemType === 'rail') {
        const hall = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.22, 0.26)), stoneMat);
        hall.position.y = 0.11;
        const roof = new THREE.Mesh(track(new THREE.ConeGeometry(0.32, 0.16, 4)), terracottaMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 0.29;
        g.add(hall, roof);
      } else {
        const plinth = new THREE.Mesh(track(new THREE.BoxGeometry(0.26, 0.14, 0.26)), stoneMat);
        plinth.position.y = 0.07;
        const obelisk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.1, 0.52, 6)), goldMat);
        obelisk.position.y = 0.4;
        g.add(plinth, obelisk);
      }

      mapGroup.add(g);
      totemGroups.set(ch.id, g);
    });

    // Active Beacon Ring
    const beaconGeo = track(new THREE.TorusGeometry(0.36, 0.032, 10, 32));
    const beaconMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xffcf70,
        transparent: true,
        opacity: 0.95,
      })
    );
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.rotation.x = Math.PI / 2;
    beacon.position.y = 0.08;
    mapGroup.add(beacon);

    // Raycaster for direct 3D landmark selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.id) {
        onSelectRef.current(hits[0].object.userData.id);
      }
    };
    renderer.domElement.addEventListener('click', handleClick);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const targetPos = new THREE.Vector3(0, 0.2, 0);
    const currentLook = new THREE.Vector3(0, 0.2, 0);
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const activeChapter = chapters.find((c) => c.id === activeIdRef.current) || chapters[0];
      const activeGroup = totemGroups.get(activeChapter.id);

      if (activeGroup) {
        beacon.position.x += (activeGroup.position.x - beacon.position.x) * 0.12;
        beacon.position.z += (activeGroup.position.z - beacon.position.z) * 0.12;
        if (!prefersReduced) {
          const pulse = 1 + Math.sin(t * 3.5) * 0.12;
          beacon.scale.set(pulse, pulse, 1);
        }
        targetPos.set(activeGroup.position.x * 0.45, 0.15, activeGroup.position.z * 0.45);
      }

      if (!prefersReduced) {
        mapGroup.rotation.y = Math.sin(t * 0.22) * 0.14;
      }

      currentLook.lerp(targetPos, 0.06);
      camera.position.x += (currentLook.x * 0.9 - camera.position.x) * 0.05;
      camera.position.z += (5.8 + currentLook.z * 0.45 - camera.position.z) * 0.05;
      camera.lookAt(currentLook);

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      const activeChapter = chapters.find((c) => c.id === activeIdRef.current) || chapters[0];
      beacon.position.set(activeChapter.mapPosition[0], 0.08, activeChapter.mapPosition[2]);
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleClick);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [chapters]);

  if (fallback) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-amber-500/20 bg-[#12100e] p-4 ${className}`}
        role="img"
        aria-label="Interactive Nairobi CBD route overview connecting all 9 walking tour stops"
      >
        <svg viewBox="0 0 420 260" className="h-full w-full max-w-lg">
          <defs>
            <linearGradient id="u2w-route-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d99b26" />
              <stop offset="100%" stopColor="#c85a32" />
            </linearGradient>
          </defs>
          <polygon
            points="35,215 110,55 385,55 320,215"
            fill="#1a1714"
            stroke="#3a3228"
            strokeWidth="1.5"
          />
          <ellipse cx="115" cy="160" rx="46" ry="24" fill="#1f6b52" fillOpacity="0.45" />
          <path
            d="M 210 135 Q 150 180 115 160 T 165 95 T 275 185 T 240 105 T 140 70 T 325 140"
            fill="none"
            stroke="url(#u2w-route-grad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {chapters.map((ch) => {
            const cx = Math.round(210 + ch.mapPosition[0] * 55);
            const cy = Math.round(135 + ch.mapPosition[2] * 35);
            const isSelected = ch.id === activeId;
            return (
              <g
                key={ch.id}
                onClick={() => onSelect(ch.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="15"
                    fill="none"
                    stroke="#ffcf70"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? '#d99b26' : '#c85a32'}
                  stroke="#0e0d0b"
                  strokeWidth="1.5"
                />
                <text
                  x={cx}
                  y={cy - 10}
                  textAnchor="middle"
                  fill={isSelected ? '#ffcf70' : '#d6cfc4'}
                  fontSize="9"
                  fontWeight={isSelected ? '700' : '500'}
                >
                  {ch.stepNumber}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      role="img"
      aria-label="Interactive 3D Nairobi walking route map connecting KICC, Uhuru Park, downtown monuments, Museum, and Matatu hubs"
    />
  );
}
