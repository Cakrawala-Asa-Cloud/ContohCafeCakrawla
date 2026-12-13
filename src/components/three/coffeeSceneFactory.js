import * as THREE from "three";
import { createBeanTexture, createRadialTexture } from "./textures";

/**
 * Scene Three.js hero: biji kopi melayang + uap hangat + glow caramel.
 * Dibuat imperative agar mudah di-dispose dan tidak bocor memori.
 */
export function createCoffeeScene(canvas, { reducedMotion = false } = {}) {
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const parent = canvas.parentElement;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1a1009, 0.052);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(0, 0, 13.5);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !isMobile,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.85));

  const world = new THREE.Group();
  scene.add(world);

  /* ----------------------------- Lighting ----------------------------- */
  const ambient = new THREE.AmbientLight(0x6a4230, 1.3);
  const key = new THREE.DirectionalLight(0xffd7a6, 3.1);
  key.position.set(5, 7, 8);
  const rim = new THREE.PointLight(0xc07a43, 55, 40, 2);
  rim.position.set(-5, 3, 5);
  const warm = new THREE.PointLight(0xff9c4a, 30, 28, 2);
  warm.position.set(5, -3, 2);
  scene.add(ambient, key, rim, warm);

  /* ----------------------------- Textures ----------------------------- */
  const beanTexture = createBeanTexture();
  const steamTexture = createRadialTexture("rgba(255, 238, 214, 0.85)");
  const glowTexture = createRadialTexture("rgba(216, 150, 84, 0.55)");
  const dustTexture = createRadialTexture("rgba(255, 214, 160, 0.8)");

  /* ------------------------------ Beans ------------------------------- */
  const beanGeometry = new THREE.SphereGeometry(0.5, 30, 22);
  beanGeometry.scale(1, 1.3, 0.54);

  const beanMaterial = new THREE.MeshStandardMaterial({
    map: beanTexture,
    color: 0xffffff,
    roughness: 0.48,
    metalness: 0.14,
    emissive: 0x2a1409,
    emissiveIntensity: 0.7,
  });

  const beanCount = isMobile ? 13 : 24;
  const beans = [];

  for (let i = 0; i < beanCount; i += 1) {
    const mesh = new THREE.Mesh(beanGeometry, beanMaterial);

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 3.4 + Math.random() * 4.6;

    const x = Math.cos(theta) * Math.sin(phi) * radius + (isMobile ? 0.6 : 2.4);
    const y = Math.cos(phi) * radius * 0.82;
    const z = Math.sin(theta) * Math.sin(phi) * radius * 0.9 - 1.5;

    mesh.position.set(x, y, z);
    const scale = 0.38 + Math.random() * 0.62;
    mesh.scale.setScalar(scale);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

    mesh.userData = {
      baseY: y,
      baseX: x,
      bobAmp: 0.12 + Math.random() * 0.24,
      bobSpeed: 0.22 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      spinX: (Math.random() - 0.5) * 0.22,
      spinY: (Math.random() - 0.5) * 0.3,
      spinZ: (Math.random() - 0.5) * 0.16,
      drift: (Math.random() - 0.5) * 0.12,
    };

    world.add(mesh);
    beans.push(mesh);
  }

  /* ------------------------------ Steam ------------------------------- */
  const steamCount = isMobile ? 42 : 88;
  const steamPositions = new Float32Array(steamCount * 3);
  const steamData = [];

  for (let i = 0; i < steamCount; i += 1) {
    const x = (Math.random() - 0.35) * 7;
    const y = (Math.random() - 0.5) * 9;
    const z = Math.random() * 5 - 1;
    steamPositions[i * 3] = x;
    steamPositions[i * 3 + 1] = y;
    steamPositions[i * 3 + 2] = z;
    steamData.push({
      speed: 0.22 + Math.random() * 0.45,
      sway: 0.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      baseX: x,
    });
  }

  const steamGeometry = new THREE.BufferGeometry();
  steamGeometry.setAttribute("position", new THREE.BufferAttribute(steamPositions, 3));
  const steamMaterial = new THREE.PointsMaterial({
    map: steamTexture,
    color: 0xf3d9b6,
    size: 1.5,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const steam = new THREE.Points(steamGeometry, steamMaterial);
  world.add(steam);

  /* ------------------------------ Dust -------------------------------- */
  const dustCount = isMobile ? 90 : 180;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    dustPositions[i * 3] = (Math.random() - 0.2) * 15;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    dustPositions[i * 3 + 2] = Math.random() * 8 - 4;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    map: dustTexture,
    color: 0xd9a26f,
    size: 0.09,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  world.add(dust);

  /* ------------------------------ Glow -------------------------------- */
  const glowMaterial = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0xd08a4a,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glow = new THREE.Sprite(glowMaterial);
  glow.scale.set(16, 16, 1);
  glow.position.set(3.5, 0.5, -4);
  world.add(glow);

  /* --------------------------- Interaction ---------------------------- */
  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };

  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  /* ----------------------------- Resize ------------------------------- */
  const resize = () => {
    const rect = parent?.getBoundingClientRect();
    const width = Math.max(1, rect?.width ?? window.innerWidth);
    const height = Math.max(1, rect?.height ?? window.innerHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width < 760 ? 52 : 42;
    camera.updateProjectionMatrix();
  };
  resize();

  const observer = new ResizeObserver(resize);
  if (parent) observer.observe(parent);

  /* ---------------------------- Animation ----------------------------- */
  const clock = new THREE.Clock();
  let frame = 0;
  let running = false;

  const renderFrame = (dt, elapsed) => {
    target.x += (pointer.x - target.x) * 0.04;
    target.y += (pointer.y - target.y) * 0.04;

    const scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

    camera.position.x = target.x * 0.75;
    camera.position.y = -target.y * 0.5 + scrollProgress * 0.6;
    camera.lookAt(0, 0, 0);

    world.rotation.y = target.x * 0.12;
    world.rotation.x = target.y * 0.05;
    world.position.y = scrollProgress * 1.6;

    beans.forEach((bean) => {
      const data = bean.userData;
      bean.position.y = data.baseY + Math.sin(elapsed * data.bobSpeed + data.phase) * data.bobAmp;
      bean.position.x = data.baseX + Math.cos(elapsed * data.bobSpeed * 0.6 + data.phase) * data.drift;
      bean.rotation.x += data.spinX * dt;
      bean.rotation.y += data.spinY * dt;
      bean.rotation.z += data.spinZ * dt;
    });

    const positions = steamGeometry.attributes.position.array;
    for (let i = 0; i < steamCount; i += 1) {
      const data = steamData[i];
      positions[i * 3 + 1] += data.speed * dt;
      positions[i * 3] += Math.sin(elapsed * 0.5 + data.phase) * data.sway * dt;
      if (positions[i * 3 + 1] > 4.8) {
        positions[i * 3 + 1] = -4.4;
        positions[i * 3] = data.baseX;
      }
    }
    steamGeometry.attributes.position.needsUpdate = true;
    steamMaterial.opacity = 0.13 + Math.sin(elapsed * 0.4) * 0.035;

    dust.rotation.y = elapsed * 0.02;
    dust.position.y = Math.sin(elapsed * 0.16) * 0.3;

    glowMaterial.opacity = 0.42 + Math.sin(elapsed * 0.5) * 0.08;

    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    renderFrame(dt, clock.elapsedTime);
    frame = requestAnimationFrame(loop);
  };

  const start = () => {
    if (running) return;
    running = true;
    clock.start();
    if (reducedMotion) {
      renderFrame(0.016, 0);
      running = false;
      return;
    }
    frame = requestAnimationFrame(loop);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start();
        else stop();
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);
    scene.userData.io = io;
  } else {
    start();
  }
  start();

  const dispose = () => {
    stop();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointerMove);
    observer.disconnect();
    scene.userData.io?.disconnect();

    beanGeometry.dispose();
    beanMaterial.dispose();
    steamGeometry.dispose();
    steamMaterial.dispose();
    dustGeometry.dispose();
    dustMaterial.dispose();
    glowMaterial.dispose();
    beanTexture.dispose();
    steamTexture.dispose();
    dustTexture.dispose();
    glowTexture.dispose();
    renderer.dispose();
  };

  return { start, stop, dispose, resize };
}
