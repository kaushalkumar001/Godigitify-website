"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ProductLifecycleCanvasProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function setGroupOpacity(group: THREE.Object3D, opacity: number) {
  const clamped = THREE.MathUtils.clamp(opacity, 0, 1);
  group.visible = clamped > 0.01;
  if (!group.visible) return;
  group.traverse((child) => {
    const mesh = child as THREE.Mesh | THREE.Line | THREE.LineSegments | THREE.Points;
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        const base = (m.userData.baseOpacity as number | undefined) ?? 1;
        m.opacity = base * clamped;
      });
    }
  });
}

function bandWeight(scenePos: number, center: number, width = 0.85): number {
  const d = Math.abs(scenePos - center);
  if (d >= width) return 0;
  const t = 1 - d / width;
  return t * t * (3 - 2 * t);
}

export default function ProductLifecycleCanvas({
  progressRef,
  reducedMotion,
}: ProductLifecycleCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(0, 0, 9.5);

    scene.add(new THREE.AmbientLight(0xffffff, 1.25));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const purpleLight = new THREE.PointLight(0x5b2d90, 4.0, 26);
    purpleLight.position.set(-4, 2, 5);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 2.8, 22);
    blueLight.position.set(4, -2, 4);
    scene.add(blueLight);

    const root = new THREE.Group();
    scene.add(root);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T, baseOpacity = 1): T => {
      m.transparent = true;
      m.userData.baseOpacity = baseOpacity;
      materials.push(m);
      return m;
    };

    // =========================================================================
    // 0. STARFIELD (Dark beats: 1, 5, 6, 7)
    // =========================================================================
    const isMobInit = window.innerWidth < 768;
    const starCount = isMobInit ? 220 : 520;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      trackMat(new THREE.PointsMaterial({ color: 0xffffff, size: 0.04 }), 0.75)
    );
    scene.add(stars);

    // =========================================================================
    // 2. LAUNCHPAD TOWER & ROCKET (Beat 2 & 3: 6s-12s)
    // =========================================================================
    const launchGroup = new THREE.Group();
    root.add(launchGroup);

    // Lattice Launch Tower
    const towerGroup = new THREE.Group();
    const towerBoxGeo = trackGeo(new THREE.BoxGeometry(0.75, 4.2, 0.75, 2, 10, 2));
    const towerWire = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(towerBoxGeo)),
      trackMat(new THREE.LineBasicMaterial({ color: 0x4b5563 }), 0.85)
    );
    const padBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 0.25, 1.8)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.6 }), 0.95)
    );
    padBase.position.set(0.35, -2.15, 0);
    towerGroup.add(towerWire, padBase);
    towerGroup.position.set(-0.65, 0, 0);
    launchGroup.add(towerGroup);

    // 3D Rocket Assembly (Godigitify White + #5B2D90 Purple + #0B1F3A Navy)
    const rocketGroup = new THREE.Group();
    const bodyWhiteMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.2 }),
      0.98
    );
    const bodyPurpleMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x5b2d90, roughness: 0.25, metalness: 0.35 }),
      0.98
    );
    const bodyNavyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0b1f3a, roughness: 0.3, metalness: 0.5 }),
      0.98
    );

    const stage1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.3, 1.4, 24)), bodyWhiteMat);
    stage1.position.y = -1.1;
    const band1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.285, 0.285, 0.45, 24)), bodyPurpleMat);
    band1.position.y = -0.35;
    const stage2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 1.1, 24)), bodyWhiteMat);
    stage2.position.y = 0.42;
    const band2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.245, 0.245, 0.28, 24)), bodyNavyMat);
    band2.position.y = 0.95;
    const nose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.24, 0.72, 24)), bodyWhiteMat);
    nose.position.y = 1.45;
    const exhaust = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.26, 1.1, 16)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0xfbbf24 }), 0.9)
    );
    exhaust.rotation.x = Math.PI;
    exhaust.position.y = -2.35;

    rocketGroup.add(stage1, band1, stage2, band2, nose, exhaust);
    rocketGroup.position.set(0.25, 0, 0);
    launchGroup.add(rocketGroup);

    // =========================================================================
    // 4. WIREFRAME ENGINE CLUSTER (Beat 4: 15s-18s)
    // =========================================================================
    const engineGroup = new THREE.Group();
    root.add(engineGroup);
    const nozzleGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.38, 0.75, 16, 2, true));
    const nozzleWireGeo = trackGeo(new THREE.EdgesGeometry(nozzleGeo));
    [
      [0, 0],
      [-0.7, 0.4],
      [0.7, 0.4],
      [-0.7, -0.4],
      [0.7, -0.4],
    ].forEach(([x, y]) => {
      const n = new THREE.LineSegments(
        nozzleWireGeo,
        trackMat(new THREE.LineBasicMaterial({ color: 0x374151 }), 0.85)
      );
      n.position.set(x, y, 0);
      n.rotation.x = Math.PI / 2;
      engineGroup.add(n);
    });
    engineGroup.rotation.set(0.35, -0.45, 0.2);

    // =========================================================================
    // 5. ORBITING CAPSULE + PLANET LIMB + ECLIPSE RING (Beat 5, 6, 7: 21s-45s)
    // =========================================================================
    const spaceGroup = new THREE.Group();
    root.add(spaceGroup);

    const capsule = new THREE.Group();
    const capBody = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 1.1, 20)), bodyWhiteMat);
    capBody.rotation.z = -Math.PI / 2;
    const capCone = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.18, 0.45, 20)), bodyPurpleMat);
    capCone.rotation.z = -Math.PI / 2;
    capCone.position.x = 0.76;
    const capGlow = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.16, 12, 12)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0x60a5fa }), 0.9)
    );
    capGlow.position.x = -0.62;
    capsule.add(capBody, capCone, capGlow);
    spaceGroup.add(capsule);

    const planet = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(7.5, 48, 32)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x0b1f3a,
          roughness: 0.7,
          metalness: 0.2,
          emissive: 0x1e1b4b,
          emissiveIntensity: 0.45,
        }),
        0.95
      )
    );
    planet.position.set(1.5, -5.8, -4.5);
    spaceGroup.add(planet);

    // Glowing Eclipse / Singularity Ring (Beat 6 -> 7)
    const eclipseGroup = new THREE.Group();
    root.add(eclipseGroup);
    const blackCore = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.55, 36, 36)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0x020205 }), 1)
    );
    const haloRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.72, 0.06, 16, 120)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0xfde68a }), 0.92)
    );
    const outerAccretion = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.55, 0.38, 12, 120)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0x7c3aed }), 0.38)
    );
    outerAccretion.rotation.x = Math.PI * 0.44;
    eclipseGroup.add(blackCore, haloRing, outerAccretion);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    let smoothedProgress = progressRef.current;

    const renderFrame = () => {
      const elapsed = reducedMotion ? 0 : clock.getElapsedTime();
      const targetProgress = progressRef.current;
      smoothedProgress = reducedMotion
        ? targetProgress
        : THREE.MathUtils.lerp(smoothedProgress, targetProgress, 0.14);

      const s = smoothedProgress * 7;
      const isMobile = window.innerWidth < 768;
      camera.position.set(0, 0, isMobile ? 12.4 : 9.5);
      camera.lookAt(0, 0, 0);

      // Starfield on dark beats (1, 5, 6, 7)
      const wStars =
        bandWeight(s, 1, 0.85) +
        bandWeight(s, 5.4, 0.7) +
        bandWeight(s, 6, 0.95) +
        bandWeight(s, 7, 1.1);
      setGroupOpacity(stars, Math.min(1, wStars));
      if (stars.visible) stars.rotation.y = elapsed * 0.025;

      // Beat 2 & 3: Launchpad + Rocket Ignition & Diagonal Liftoff
      const wLaunch = bandWeight(s, 2, 0.95) + bandWeight(s, 3, 0.95);
      setGroupOpacity(launchGroup, wLaunch);
      if (launchGroup.visible) {
        const liftoff = THREE.MathUtils.clamp((s - 2.35) * 1.15, 0, 1.6);
        launchGroup.position.set(isMobile ? 0 : -2.65, -0.15, 0);
        rocketGroup.position.set(0.25 + liftoff * 3.8, liftoff * 3.4, 0);
        rocketGroup.rotation.z = -liftoff * 0.65;
        exhaust.visible = liftoff > 0.05;
        exhaust.scale.y = 0.8 + Math.sin(elapsed * 24) * 0.25;
      }

      // Beat 4: Wireframe Thruster Engine
      const wEngine = bandWeight(s, 4, 0.85);
      setGroupOpacity(engineGroup, wEngine);
      if (engineGroup.visible) {
        engineGroup.position.set(isMobile ? 0 : -1.8, -0.45, 0);
        engineGroup.rotation.y = -0.45 + Math.sin(elapsed * 0.6) * 0.15;
      }

      // Beat 5 & 6: Capsule + Planet Limb
      const wSpace = bandWeight(s, 5.4, 0.75) + bandWeight(s, 6, 0.9);
      setGroupOpacity(spaceGroup, wSpace);
      if (spaceGroup.visible) {
        capsule.position.set(
          -1.2 + Math.sin(elapsed * 0.4) * 0.25,
          0.35 + Math.cos(elapsed * 0.6) * 0.08,
          1.2
        );
      }

      // Beat 6.5 -> 7: Glowing Eclipse Ring
      const wEclipse = bandWeight(s, 6.45, 0.65);
      setGroupOpacity(eclipseGroup, wEclipse);
      if (eclipseGroup.visible) {
        outerAccretion.rotation.z = elapsed * 0.35;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    let lastP = progressRef.current;
    const reducedInterval = reducedMotion
      ? window.setInterval(() => {
          if (Math.abs(progressRef.current - lastP) > 0.001) {
            lastP = progressRef.current;
            renderFrame();
          }
        }, 100)
      : 0;

    return () => {
      cancelAnimationFrame(rafId);
      if (reducedInterval) clearInterval(reducedInterval);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, reducedMotion]);

  if (!webglSupported) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-xs uppercase tracking-[0.2em] text-[#5B2D90] font-semibold">
          Godigitify 3D
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
