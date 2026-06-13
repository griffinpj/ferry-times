'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createWater } from './water';
import { createFerry } from './ferry';

export function SeaScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#dcefff', 8, 24);

    const camera = new THREE.PerspectiveCamera(38, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.set(0, 1.55, 6.2);
    camera.lookAt(0, 0.35, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL — CSS gradient fallback stays visible
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xbfd9ff, 0.7));
    const sun = new THREE.DirectionalLight(0xfff0c8, 1.3);
    sun.position.set(-3, 4, 2);
    scene.add(sun);

    const water = createWater();
    const waterMat = water.userData.material as THREE.ShaderMaterial;
    scene.add(water);

    const ferry = createFerry();
    ferry.position.set(-9, 0.18, -0.6);
    ferry.scale.setScalar(0.85);
    scene.add(ferry);

    let raf = 0;
    const start = performance.now();

    const animate = () => {
      const t = (performance.now() - start) / 1000;
      waterMat.uniforms.uTime.value = t;

      // ferry travels well past the visible frustum so it slides in/out,
      // never popping into view. Range covers ~16 world units across z = -0.6.
      const cycle = 34;
      const k = (t % cycle) / cycle;
      ferry.position.x = -9 + k * 18;
      ferry.position.y = 0.16 + 0.05 * Math.sin(t * 1.6);
      ferry.rotation.z = 0.05 * Math.sin(t * 1.2);
      ferry.rotation.y = 0.02 * Math.sin(t * 0.6);

      renderer.render(scene, camera);
      if (!reduceMotion) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else if (m) m.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" aria-hidden />;
}
