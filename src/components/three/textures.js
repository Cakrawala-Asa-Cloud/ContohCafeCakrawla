import * as THREE from "three";

/** Tekstur biji kopi: gradasi sangrai + alur tengah + bintik halus. */
export function createBeanTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0, "#9a5c31");
  base.addColorStop(0.45, "#7b4322");
  base.addColorStop(0.72, "#5c2f17");
  base.addColorStop(1, "#3b1d0e");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Bintik pori kopi
  for (let i = 0; i < 2600; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const alpha = Math.random() * 0.12;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255, 214, 170, ${alpha})` : `rgba(20, 8, 2, ${alpha})`;
    ctx.fillRect(x, y, 1.4, 1.4);
  }

  // Alur tengah biji
  ctx.strokeStyle = "rgba(28, 12, 4, 0.85)";
  ctx.lineWidth = 26;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.02);
  ctx.bezierCurveTo(size * 0.34, size * 0.3, size * 0.66, size * 0.62, size * 0.5, size * 0.98);
  ctx.stroke();

  ctx.strokeStyle = "rgba(236, 186, 132, 0.28)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(size * 0.52, size * 0.03);
  ctx.bezierCurveTo(size * 0.36, size * 0.3, size * 0.68, size * 0.62, size * 0.52, size * 0.97);
  ctx.stroke();

  // Kilau samping
  const sheen = ctx.createLinearGradient(size * 0.2, 0, size * 0.8, 0);
  sheen.addColorStop(0, "rgba(255, 226, 188, 0)");
  sheen.addColorStop(0.55, "rgba(255, 226, 188, 0.22)");
  sheen.addColorStop(1, "rgba(255, 226, 188, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 2;
  return texture;
}

/** Sprite radial untuk uap dan glow. */
export function createRadialTexture(inner = "rgba(255, 240, 220, 0.9)", outer = "rgba(255, 240, 220, 0)") {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.45, inner.replace(/[\d.]+\)$/, "0.32)"));
  gradient.addColorStop(1, outer);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
