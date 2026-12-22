import * as THREE from "three";

export type Panel = { slug: string; src: string };
export type Ring = {
  start(): void; stop(): void; dispose(): void;
  pointer(x: number, y: number): void; leave(): void;
  drag(dx: number): void; setScroll(p: number): void;
  setActive(on: (slug: string) => boolean, focus?: boolean): void;
  hit(): string | null;
};

// Proje kapaklarından eğri paneller: yavaş dönen 3D halka. İmlecin altındaki panel öne çıkar, filtre dışındakiler söner.
export function createRing(canvas: HTMLCanvasElement, panels: Panel[], opts: { still: boolean }): Ring {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x050606, 16, 34);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const ring = new THREE.Group();
  ring.rotation.set(0.16, 0, -0.07);
  scene.add(ring);

  // İki sıra: panel en/boy oranı kapak görselleriyle aynı (4:3) kalsın.
  const per = Math.ceil(panels.length / 2), R = 10, step = (Math.PI * 2) / per, theta = step * 0.92, H = R * theta * 0.75, GAP = 0.14;
  const loader = new THREE.TextureLoader();
  const meshes = panels.map((p, i) => {
    const geo = new THREE.CylinderGeometry(R, R, H, 12, 1, true, -theta / 2, theta);
    const tex = loader.load(p.src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    const m = new THREE.Mesh(geo, mat);
    const row = i % 2;
    m.rotation.y = Math.floor(i / 2) * step + row * step / 2;
    m.position.y = row ? -(H / 2 + GAP) : H / 2 + GAP;
    // Üstüne gelince yanan limon çerçeve
    const arc = (y: number, rev = false) => Array.from({ length: 13 }, (_, k) => { const a = -theta / 2 + (theta * (rev ? 12 - k : k)) / 12; return new THREE.Vector3(Math.sin(a) * (R + 0.02), y, Math.cos(a) * (R + 0.02)); });
    const frame = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([...arc(H / 2), ...arc(-H / 2, true)]), new THREE.LineBasicMaterial({ color: 0xc8f03c, transparent: true, opacity: 0 }));
    m.add(frame);
    m.userData = { slug: p.slug, lift: 0, dim: 1, target: 1, frame };
    ring.add(m);
    return m;
  });

  // Halkanın altında ve üstünde ince limon çizgiler + uzayda asılı noktalar.
  const lineMat = new THREE.LineBasicMaterial({ color: 0xc8f03c, transparent: true, opacity: 0.55 });
  for (const y of [-H - GAP - 0.35, H + GAP + 0.35]) {
    const pts = Array.from({ length: 129 }, (_, k) => new THREE.Vector3(Math.sin((k / 128) * Math.PI * 2) * R, y, Math.cos((k / 128) * Math.PI * 2) * R));
    ring.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }
  const dots = new THREE.BufferGeometry();
  dots.setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 900 }, () => (Math.random() - 0.5) * 40), 3));
  const stars = new THREE.Points(dots, new THREE.PointsMaterial({ color: 0xedede9, size: 0.035, transparent: true, opacity: 0.5 }));
  scene.add(stars);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9), tilt = new THREE.Vector2();
  let seek: number | null = null, angle = 0, vel = opts.still ? 0 : 0.0016, scroll = 0, raf = 0, running = false, hovered: THREE.Mesh | null = null;
  const fadeStart = performance.now();

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 58 : 34;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  const frame = () => {
    if (seek !== null) {
      // Seçilen sektörün ilk işi öne dönsün
      const d = Math.atan2(Math.sin(seek - angle), Math.cos(seek - angle));
      angle += d * 0.06; vel = 0;
      if (Math.abs(d) < 0.002) seek = null;
    } else {
      vel += ((opts.still ? 0 : 0.0016) - vel) * 0.03;
      angle += vel;
    }
    ring.rotation.y = angle;
    ring.rotation.x = 0.16 + tilt.y * 0.06;
    ring.rotation.z = -0.07 + tilt.x * 0.04;
    const portrait = camera.aspect < 1;
    camera.position.set(tilt.x * 0.6, 1.4 + scroll * 3, (portrait ? 27 : 24) - scroll * 6);
    camera.lookAt(0, (portrait ? -4.2 : -1.1) + scroll * 1.5, 0);
    stars.rotation.y = angle * 0.2;

    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, false)[0]?.object as THREE.Mesh | undefined;
    hovered = hit && hit.userData.target > 0.5 ? hit : null;
    canvas.style.cursor = hovered ? "pointer" : "";

    const fade = Math.min(1, (performance.now() - fadeStart) / 1400);
    for (const m of meshes) {
      const u = m.userData, mat = m.material as THREE.MeshBasicMaterial;
      u.lift += ((m === hovered ? 1 : 0) - u.lift) * 0.12;
      u.dim += (u.target - u.dim) * 0.08;
      m.scale.set(1 + u.lift * 0.04, 1 + u.lift * 0.04, 1 + u.lift * 0.04);
      (u.frame.material as THREE.LineBasicMaterial).opacity = u.lift;
      const c = 0.14 + u.dim * 0.86;
      mat.color.setRGB(c, c, c);
      mat.opacity = fade;
    }
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };

  return {
    start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } },
    stop() { running = false; cancelAnimationFrame(raf); },
    pointer(x, y) { ndc.set(x, y); tilt.set(x, y); },
    leave() { ndc.set(9, 9); tilt.set(0, 0); },
    drag(dx) { vel = dx * 0.004; },
    setScroll(p) { scroll = p; },
    setActive(on, focus = false) {
      for (const m of meshes) m.userData.target = on(m.userData.slug) ? 1 : 0;
      const first = meshes.find(m => m.userData.target);
      if (focus && first) seek = -first.rotation.y;
    },
    hit: () => (hovered ? hovered.userData.slug : null),
    dispose() {
      this.stop(); ro.disconnect();
      scene.traverse(o => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.MeshBasicMaterial | undefined;
        mat?.map?.dispose(); mat?.dispose();
      });
      renderer.dispose();
    },
  };
}
