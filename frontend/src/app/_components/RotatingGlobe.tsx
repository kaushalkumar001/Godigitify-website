"use client";

import React, { useEffect, useRef } from "react";
import worldDotsData from "./worldDots.json";

interface RotatingGlobeProps {
  targetLat: number;
  targetLon: number;
  locationName?: string;
  highlightRegion: string;
  size?: number;
  accentColor?: string;
}

type DotData = [number, number, string]; // [lat, lon, region]

export default function RotatingGlobe({
  targetLat,
  targetLon,
  locationName = "",
  highlightRegion,
  size = 280,
  accentColor = "#47216B",
}: RotatingGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth rotation angles
  const currentYawRef = useRef<number>(-targetLon);
  const currentPitchRef = useRef<number>(targetLat * 0.4);
  const targetYawRef = useRef<number>(-targetLon);
  const targetPitchRef = useRef<number>(targetLat * 0.4);

  // Ripple phase animation
  const rippleTimeRef = useRef<number>(0);
  const animFrameIdRef = useRef<number>(0);

  // Mouse drag interaction
  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update target coordinates when props change
  useEffect(() => {
    targetYawRef.current = -targetLon;
    targetPitchRef.current = targetLat * 0.35;
  }, [targetLat, targetLon]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 2 : 2;

    const render = () => {
      // Step rotation with smooth spring easing
      let diffYaw = (targetYawRef.current - currentYawRef.current) % 360;
      if (diffYaw > 180) diffYaw -= 360;
      if (diffYaw < -180) diffYaw -= 360;

      const diffPitch = targetPitchRef.current - currentPitchRef.current;

      currentYawRef.current += diffYaw * 0.07;
      currentPitchRef.current += diffPitch * 0.07;

      rippleTimeRef.current += 0.035;

      const width = size;
      const height = size;

      // Set canvas display and buffer size for Retina clarity
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.42;

      // 1. Atmosphere / Outer Soft Halo
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.95,
        cx,
        cy,
        radius * 1.15
      );
      haloGrad.addColorStop(0, "rgba(71, 33, 107, 0.08)");
      haloGrad.addColorStop(1, "rgba(71, 33, 107, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // 2. 3D Globe Base Sphere with Light Shading
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Sphere Base Gradient
      const baseGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.35,
        radius * 0.1,
        cx,
        cy,
        radius * 1.05
      );
      baseGrad.addColorStop(0, "#ffffff");
      baseGrad.addColorStop(0.45, "#f3f3f6");
      baseGrad.addColorStop(0.85, "#e3e3e8");
      baseGrad.addColorStop(1, "#ceced6");
      ctx.fillStyle = baseGrad;
      ctx.fill();

      // 3. Faint Orthographic Grid Latitude / Longitude Lines
      ctx.strokeStyle = "rgba(180, 180, 195, 0.28)";
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 4]);

      // Latitude Parallels (Equator, ±30°, ±60°)
      const yawRad = (currentYawRef.current * Math.PI) / 180;
      const pitchRad = (currentPitchRef.current * Math.PI) / 180;

      const project = (lat: number, lon: number) => {
        const phi = (lat * Math.PI) / 180;
        const lambda = (lon * Math.PI) / 180;
        const lambdaDiff = lambda + yawRad;

        const x = Math.cos(phi) * Math.sin(lambdaDiff);
        const y =
          Math.cos(pitchRad) * Math.sin(phi) -
          Math.sin(pitchRad) * Math.cos(phi) * Math.cos(lambdaDiff);
        const z =
          Math.sin(pitchRad) * Math.sin(phi) +
          Math.cos(pitchRad) * Math.cos(phi) * Math.cos(lambdaDiff);

        return {
          x: cx + x * radius,
          y: cy - y * radius,
          z,
          visible: z > -0.02,
        };
      };

      [-60, -30, 0, 30, 60].forEach((lat) => {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const pt = project(lat, lon);
          if (pt.visible) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      });

      // Longitude Meridians
      for (let lon = -180; lon < 180; lon += 45) {
        ctx.beginPath();
        let started = false;
        for (let lat = -80; lat <= 80; lat += 4) {
          const pt = project(lat, lon);
          if (pt.visible) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      ctx.setLineDash([]); // Reset line dash

      // 4. Render Dotted Land Matrix with Depth Scaling
      const dots = worldDotsData as DotData[];
      for (let i = 0; i < dots.length; i++) {
        const [lat, lon, region] = dots[i];
        const pt = project(lat, lon);
        if (!pt.visible) continue;

        const isHighlighted =
          region === highlightRegion ||
          (highlightRegion === "india" && region === "india") ||
          (highlightRegion === "usa" && region === "usa") ||
          (highlightRegion === "europe" && (region === "europe" || region === "uk")) ||
          (highlightRegion === "uk" && (region === "uk" || region === "europe")) ||
          (highlightRegion === "australia" && region === "australia");

        const zNorm = Math.max(0.1, (pt.z + 0.05) / 1.05);

        if (isHighlighted) {
          // Highlighted Country Dot (Vibrant Purple with Glow)
          const dotRadius = 1.6 + zNorm * 1.0;
          ctx.fillStyle = accentColor;
          ctx.globalAlpha = Math.min(1, 0.75 + zNorm * 0.25);

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Rest of World (Modern Neutral Charcoal/Slate Dots)
          const dotRadius = 1.0 + zNorm * 0.7;
          ctx.fillStyle = "#8a8d9a";
          ctx.globalAlpha = 0.25 + zNorm * 0.55;

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      // Inner Ambient Sphere Edge Shadow (Sphere 3D Curvature)
      const innerEdgeShadow = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.75,
        cx,
        cy,
        radius
      );
      innerEdgeShadow.addColorStop(0, "rgba(0, 0, 0, 0)");
      innerEdgeShadow.addColorStop(0.85, "rgba(50, 50, 75, 0.08)");
      innerEdgeShadow.addColorStop(1, "rgba(30, 30, 50, 0.28)");
      ctx.fillStyle = innerEdgeShadow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // Restore sphere clip

      // 5. Sphere Rim Border
      ctx.strokeStyle = "rgba(180, 180, 195, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 6. Active Location Target Pin & Multi-Stage Pulse Beacon
      const targetPt = project(targetLat, targetLon);
      if (targetPt.visible && targetPt.z > 0.05) {
        const tx = targetPt.x;
        const ty = targetPt.y;
        const phase = rippleTimeRef.current % 2; // 0 to 2 seconds

        // Radar Ripple Wave 1
        const r1 = 5 + phase * 12;
        const alpha1 = Math.max(0, 0.8 * (1 - phase / 2));
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = alpha1;
        ctx.beginPath();
        ctx.arc(tx, ty, r1, 0, Math.PI * 2);
        ctx.stroke();

        // Radar Ripple Wave 2 (offset)
        const phase2 = (phase + 1) % 2;
        const r2 = 5 + phase2 * 12;
        const alpha2 = Math.max(0, 0.8 * (1 - phase2 / 2));
        ctx.globalAlpha = alpha2;
        ctx.beginPath();
        ctx.arc(tx, ty, r2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = 1;

        // Pin Beacon Base
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
        ctx.stroke();

        // Glowing Center Core
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(tx, ty, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // 7. Modern Elevated Pin Stem & Marker Dot
        const stemHeight = 16;
        const headY = ty - stemHeight;

        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty - 4);
        ctx.lineTo(tx, headY);
        ctx.stroke();

        // Marker Pin Tip Ring
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(tx, headY, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(tx, headY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [targetLat, targetLon, highlightRegion, size, accentColor]);

  // Interactive mouse drag to rotate globe
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;

    targetYawRef.current += dx * 0.4;
    targetPitchRef.current = Math.max(-50, Math.min(50, targetPitchRef.current - dy * 0.4));

    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none group cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <canvas
        ref={canvasRef}
        className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />

      {/* Floating Modern Pill Badge */}
      {locationName && (
        <div className="absolute -bottom-2 sm:-bottom-3 px-3 py-1 bg-white/95 backdrop-blur-md border border-neutral-200/90 rounded-full shadow-sm flex items-center gap-1.5 pointer-events-none transition-all duration-300">
          <span className="w-2 h-2 rounded-full bg-[#47216B] animate-pulse" />
          <span className="text-[11px] font-medium text-neutral-800 tracking-tight">
            {locationName}
          </span>
        </div>
      )}
    </div>
  );
}
