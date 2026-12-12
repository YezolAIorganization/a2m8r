"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Set to false while testing if your Windows has animations switched off
const RESPECT_REDUCED_MOTION = false;

const COLS = 110;
const ROWS = 56;
const GAP = 0.42;

export default function HeroParticles() {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;

    const reduce =
      RESPECT_REDUCED_MOTION &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return; // no WebGL support: the page still works without it
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 6.2, 16);
    camera.lookAt(0, 0.6, 0);

    // 1. Existing interactive particle wave floor
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const fade = new Float32Array(count);
    const halfW = ((COLS - 1) * GAP) / 2;
    const halfD = ((ROWS - 1) * GAP) / 2;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const x = c * GAP - halfW;
        const z = r * GAP - halfD;
        positions[idx * 3] = x;
        positions[idx * 3 + 2] = z;
        const d = Math.hypot(x / halfW, z / halfD);
        fade[idx] = Math.max(0, 1 - Math.pow(d, 2.2));
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // 2. Interactive 3D Architectural Core Object (positioned in right-side hero space)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(5.4, 2.55, 2.2);
    scene.add(coreGroup);

    // Outer geodesic wireframe shell
    const outerIcoGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerIcoGeo);
    const outerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x13d8f8,
      transparent: true,
      opacity: 0.38,
    });
    const outerWireframe = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
    coreGroup.add(outerWireframe);

    // Vertex nodes on the outer geodesic shell
    const outerNodesMat = new THREE.PointsMaterial({
      color: 0x13d8f8,
      size: 0.14,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerNodes = new THREE.Points(outerIcoGeo, outerNodesMat);
    coreGroup.add(outerNodes);

    // Inner counter-rotating octahedron core
    const innerOctGeo = new THREE.OctahedronGeometry(1.05, 0);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerOctGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0xe2f8fc,
      transparent: true,
      opacity: 0.55,
    });
    const innerCore = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    coreGroup.add(innerCore);

    // Translucent cyan energy core glow
    const coreGlowGeo = new THREE.OctahedronGeometry(0.62, 1);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      color: 0x13d8f8,
      transparent: true,
      opacity: 0.16,
      wireframe: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGroup.add(coreGlowMesh);

    // Tilted orbital ring + orbiting satellite pulse
    const ringGeo = new THREE.TorusGeometry(2.85, 0.018, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x13d8f8,
      transparent: true,
      opacity: 0.28,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.36;
    orbitRing.rotation.y = -Math.PI * 0.16;
    coreGroup.add(orbitRing);

    const satGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });
    const satellite = new THREE.Mesh(satGeo, satMat);
    orbitRing.add(satellite);

    const mouse = {
      x: 0,
      z: 0,
      active: 0,
      tx: 0,
      tz: 0,
      ta: 0,
      nx: 0,
      ny: 0,
      tnx: 0,
      tny: 0,
    };

    const draw = (t: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.z += (mouse.tz - mouse.z) * 0.08;
      mouse.active += (mouse.ta - mouse.active) * 0.06;
      mouse.nx += (mouse.tnx - mouse.nx) * 0.05;
      mouse.ny += (mouse.tny - mouse.ny) * 0.05;

      const time = t * 0.0004;

      // Update particle sea
      for (let idx = 0; idx < count; idx++) {
        const x = positions[idx * 3];
        const z = positions[idx * 3 + 2];

        let y =
          Math.sin(x * 0.32 + time * 2.0) * 0.55 +
          Math.cos(z * 0.45 + time * 1.6) * 0.45 +
          Math.sin((x + z) * 0.2 + time) * 0.35;

        const dx = x - mouse.x;
        const dz = z - mouse.z;
        y += Math.exp(-(dx * dx + dz * dz) / 9) * 1.8 * mouse.active;

        positions[idx * 3 + 1] = y;

        const h = Math.min(1, Math.max(0, (y + 1.4) / 3.4));
        const b = fade[idx] * (0.2 + 0.8 * h);
        colors[idx * 3] = 0.075 * b;
        colors[idx * 3 + 1] = 0.847 * b;
        colors[idx * 3 + 2] = 0.973 * b;
      }

      geometry.getAttribute("position").needsUpdate = true;
      geometry.getAttribute("color").needsUpdate = true;

      // Update interactive 3D core object (responds to cursor tilt + gentle float)
      const spin = t * 0.00035;
      coreGroup.position.y = 2.55 + Math.sin(t * 0.0014) * 0.18;
      coreGroup.rotation.y = spin + mouse.nx * 0.65;
      coreGroup.rotation.x = Math.sin(spin * 0.7) * 0.18 + mouse.ny * 0.45;

      innerCore.rotation.y = -spin * 1.8;
      innerCore.rotation.z = spin * 1.2;

      const pulse = 1 + Math.sin(t * 0.0024) * 0.08;
      coreGlowMesh.scale.setScalar(pulse);

      const satAngle = t * 0.0016;
      satellite.position.set(
        Math.cos(satAngle) * 2.85,
        Math.sin(satAngle) * 2.85,
        0
      );

      camera.position.x = mouse.nx * 1.5;
      camera.lookAt(0, 0.6, 0);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      // Scale core position smoothly on narrower desktop widths (1024px - 1280px)
      const aspectScale = Math.min(1, Math.max(0.76, w / 1360));
      coreGroup.position.x = 5.4 * aspectScale;
      coreGroup.scale.setScalar(aspectScale);

      if (reduce) draw(0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0;
    let visible = true;

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const inside = nx >= -1 && nx <= 1 && ny >= -1 && ny <= 1;
      mouse.ta = inside ? 1 : 0;
      mouse.tx = nx * halfW * 0.55;
      mouse.tz = ny * halfD * 0.5 + 2;
      mouse.tnx = inside ? nx : 0;
      mouse.tny = inside ? ny : 0;
    };

    if (reduce) {
      draw(0);
    } else {
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geometry.dispose();
      material.dispose();
      outerIcoGeo.dispose();
      outerEdgesGeo.dispose();
      outerEdgesMat.dispose();
      outerNodesMat.dispose();
      innerOctGeo.dispose();
      innerEdgesGeo.dispose();
      innerEdgesMat.dispose();
      coreGlowGeo.dispose();
      coreGlowMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={holder} className="absolute inset-0" />;
}