"use client";

import { useEffect, useRef } from "react";

/**
 * WebGL hero: a 3D take on the WebWorry logo (the "W" ribbon, the arrow and its click sparks),
 * with orbit rings, floating shapes and a particle field.
 *
 * Performance & SEO:
 *  - three.js is imported lazily after the page is idle, so it never delays the headline (LCP).
 *  - The loop pauses when the hero is off-screen or the tab is hidden.
 *  - prefers-reduced-motion gets one still frame; no WebGL simply keeps the CSS glow fallback.
 */
export default function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = host.clientWidth < 520;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: CSS fallback stays
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 10.5);

      const root = new THREE.Group();
      scene.add(root);
      const logo = new THREE.Group();
      logo.position.set(-0.1, -0.3, 0);
      logo.scale.setScalar(0.92);
      root.add(logo);

      // ---- the "W" ribbon ----
      const pts: [number, number, number][] = [
        [-2.5, 1.25, 0], [-2.05, -0.2, 0.25], [-1.55, -1.3, 0.1], [-1.0, -0.2, -0.25], [-0.45, 0.75, 0],
        [0.05, -0.3, 0.3], [0.55, -1.3, 0.1], [1.15, -0.1, -0.2], [1.75, 1.05, 0],
      ];
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "catmullrom", 0.5);
      const TS = small ? 260 : 420;
      const RS = small ? 18 : 28;
      const tube = new THREE.TubeGeometry(curve, TS, 0.27, RS, false);
      const stops = ["#22d3ee", "#1e6bff", "#5b3cff", "#9b5cff", "#2f7bff"].map((h) => new THREE.Color(h));
      const colors = new Float32Array(tube.attributes.position.count * 3);
      const c = new THREE.Color();
      for (let i = 0; i <= TS; i++) {
        const f = (i / TS) * (stops.length - 1);
        const k = Math.min(Math.floor(f), stops.length - 2);
        c.copy(stops[k]).lerp(stops[k + 1], f - k);
        for (let j = 0; j <= RS; j++) {
          const idx = (i * (RS + 1) + j) * 3;
          colors[idx] = c.r;
          colors[idx + 1] = c.g;
          colors[idx + 2] = c.b;
        }
      }
      tube.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const ribbonMat = new THREE.MeshPhysicalMaterial({
        vertexColors: true, roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08,
        emissive: new THREE.Color("#2a3cff"), emissiveIntensity: 0.32, envMapIntensity: 0.7,
      });
      logo.add(new THREE.Mesh(tube, ribbonMat));

      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.27, 32, 16),
        new THREE.MeshPhysicalMaterial({ color: "#22d3ee", roughness: 0.22, clearcoat: 1, emissive: "#0ea5e9", emissiveIntensity: 0.15 }),
      );
      cap.position.copy(curve.getPoint(0));
      logo.add(cap);

      // ---- arrow + click sparks ----
      const end = curve.getPoint(1);
      const tan = curve.getTangentAt(1).normalize();
      const arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.62, 1.05, 3),
        new THREE.MeshPhysicalMaterial({ color: "#2f86ff", roughness: 0.2, metalness: 0.2, clearcoat: 1, emissive: "#1e5bff", emissiveIntensity: 0.25, flatShading: true }),
      );
      arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      arrow.position.copy(end).addScaledVector(tan, 0.42);
      logo.add(arrow);

      const tip = end.clone().addScaledVector(tan, 1.05);
      const sparkMat = new THREE.MeshBasicMaterial({ color: "#3b8cff", transparent: true });
      const sparkGeo = new THREE.CapsuleGeometry(0.055, 0.3, 4, 10);
      const sparks = [new THREE.Vector3(-0.75, 1, 0), new THREE.Vector3(0.05, 1, 0), new THREE.Vector3(0.85, 0.55, 0)].map((dir, i) => {
        dir.normalize();
        const m = new THREE.Mesh(sparkGeo, sparkMat.clone());
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        m.userData = { base: tip.clone().addScaledVector(dir, 0.62), dir, phase: i * 0.7 };
        m.position.copy(m.userData.base);
        logo.add(m);
        return m;
      });

      // ---- orbit rings with traveling dots ----
      const orbiters: { g: InstanceType<typeof THREE.Group>; dot: InstanceType<typeof THREE.Mesh>; r: number; speed: number; off: number }[] = [];
      [
        { r: 3.35, rx: 1.22, ry: 0.25, rz: 0.15, color: "#4f7dff", speed: 0.35 },
        { r: 3.9, rx: 1.35, ry: -0.35, rz: -0.4, color: "#8b5cf6", speed: -0.22 },
      ].forEach((o, i) => {
        const g = new THREE.Group();
        g.rotation.set(o.rx, o.ry, o.rz);
        g.add(new THREE.Mesh(new THREE.TorusGeometry(o.r, 0.009, 8, 220), new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: 0.4 })));
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshBasicMaterial({ color: i ? "#c4b5fd" : "#93c5fd" }));
        g.add(dot);
        root.add(g);
        orbiters.push({ g, dot, r: o.r, speed: o.speed, off: i * 2.4 });
      });

      // ---- floating shapes ----
      const shapeDefs = [
        { geo: new THREE.OctahedronGeometry(0.34), color: "#8b5cf6", pos: [-3.1, -1.6, 0.6] },
        { geo: new THREE.TorusGeometry(0.26, 0.1, 16, 40), color: "#22d3ee", pos: [2.9, -1.7, 0.9] },
        { geo: new THREE.BoxGeometry(0.42, 0.42, 0.42), color: "#2f7bff", pos: [-2.7, 2.1, -0.8] },
        { geo: new THREE.IcosahedronGeometry(0.22, 0), color: "#e0e7ff", pos: [3.2, 1.2, -1.2] },
      ];
      const shapes = shapeDefs.map((d, i) => {
        const m = new THREE.Mesh(d.geo, new THREE.MeshPhysicalMaterial({ color: d.color, roughness: 0.18, metalness: 0.35, clearcoat: 1, flatShading: true }));
        m.position.set(d.pos[0], d.pos[1], d.pos[2]);
        m.userData = { y: d.pos[1], phase: i * 1.3 };
        root.add(m);
        return m;
      });

      // ---- particles ----
      const N = small ? 650 : 1500;
      const pPos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const r = 4.5 + Math.random() * 9;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7;
        pPos[i * 3 + 2] = r * Math.cos(ph) - 4;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const particles = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ color: "#8fb4ff", size: 0.035, sizeAttenuation: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      scene.add(particles);

      // ---- lights ----
      scene.add(new THREE.AmbientLight("#ffffff", 0.35));
      const l1 = new THREE.PointLight("#22d3ee", 34);
      l1.position.set(-4, 3, 4);
      const l2 = new THREE.PointLight("#8b5cf6", 30);
      l2.position.set(4, -2, 3);
      const l3 = new THREE.DirectionalLight("#ffffff", 1.2);
      l3.position.set(2, 4, 5);
      scene.add(l1, l2, l3);

      // ---- sizing ----
      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = 12.2 / Math.pow(Math.min(camera.aspect, 1), 0.85);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // ---- interaction ----
      let tx = 0, ty = 0, mx = 0, my = 0, scrollP = 0;
      const onPointer = (e: PointerEvent) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
      };
      const onScroll = () => {
        // 0 while the visual is fully on screen, rising as it scrolls out of the top.
        const r = host.getBoundingClientRect();
        scrollP = Math.min(Math.max(-r.top / Math.max(r.height, 1), 0), 1.2);
      };
      if (!reduce) {
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
      }

      const clock = new THREE.Clock();
      const frame = () => {
        const t = clock.getElapsedTime();
        mx += (tx - mx) * 0.05;
        my += (ty - my) * 0.05;
        root.rotation.y = Math.sin(t * 0.25) * 0.28 + mx * 0.6 + scrollP * 0.7;
        root.rotation.x = Math.cos(t * 0.2) * 0.07 + my * 0.35 - scrollP * 0.15;
        root.position.y = scrollP * 1.2;
        logo.position.y = -0.45 + Math.sin(t * 0.9) * 0.08;
        sparks.forEach((s) => {
          const p = (Math.sin(t * 3 + s.userData.phase) + 1) / 2;
          s.position.copy(s.userData.base).addScaledVector(s.userData.dir, p * 0.12);
          s.scale.setScalar(0.8 + p * 0.35);
          (s.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.45 + p * 0.55;
        });
        orbiters.forEach((o) => {
          const a = t * o.speed + o.off;
          o.dot.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
        });
        shapes.forEach((m) => {
          m.rotation.x = t * 0.4 + m.userData.phase;
          m.rotation.y = t * 0.55 + m.userData.phase;
          m.position.y = m.userData.y + Math.sin(t * 0.8 + m.userData.phase) * 0.18;
        });
        particles.rotation.y = t * 0.02;
        renderer.render(scene, camera);
      };

      let visible = true;
      const sync = () => renderer.setAnimationLoop(!reduce && visible && !document.hidden ? frame : null);
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      });
      io.observe(host);
      document.addEventListener("visibilitychange", sync);

      frame();
      host.classList.add("is-ready");
      sync();

      cleanup = () => {
        renderer.setAnimationLoop(null);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Low-end phones and Data Saver keep the CSS glow: no 3D download, no battery drain.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const lowEnd = nav.connection?.saveData === true || (nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency || 8) < 4;
    if (lowEnd) return;

    // Only fetch three.js once the scene is (nearly) on screen, and give phones more breathing room first.
    const idle = "requestIdleCallback" in window;
    const wait = host.clientWidth < 520 ? 2500 : 1200;
    let handle: number | undefined;
    const schedule = () => {
      handle = idle ? window.requestIdleCallback(() => void start(), { timeout: wait }) : window.setTimeout(() => void start(), 200);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        schedule();
      },
      { rootMargin: "200px" },
    );
    near.observe(host);

    return () => {
      disposed = true;
      near.disconnect();
      if (handle !== undefined) {
        if (idle) window.cancelIdleCallback(handle);
        else window.clearTimeout(handle);
      }
      cleanup();
    };
  }, []);

  return (
    <div ref={ref} className="h7-canvas" aria-hidden="true">
      <span className="h7-fallback" />
    </div>
  );
}
