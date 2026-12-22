import * as THREE from "three";

/**
 * Generates a realistic 1024x1024 Monocrystalline Half-Cut Solar Panel texture
 * with chamfered dark-silicon cells, fine silver finger lines, busbars, and subtle cell sheen.
 */
export function buildSolarPanelCellTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;

  // White Tedlar backsheet (shows through thin gaps and diamond corners)
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 0, 512, 768);

  const cols = 6;
  const rows = 10;
  const pad = 10;
  const gap = 4;
  const cellW = (512 - pad * 2 - gap * (cols - 1)) / cols;
  const cellH = (768 - pad * 2 - gap * (rows - 1)) / rows;
  const chamfer = 7;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * (cellW + gap);
      const y = pad + r * (cellH + gap);

      // Subtle silicon color variation per cell for photorealism
      const grad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
      const shade = ((r * 7 + c * 13) % 3) * 4;
      grad.addColorStop(0, `rgb(${10 + shade}, ${24 + shade}, ${64 + shade})`);
      grad.addColorStop(1, `rgb(${15 + shade}, ${36 + shade}, ${92 + shade})`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x + chamfer, y);
      ctx.lineTo(x + cellW - chamfer, y);
      ctx.lineTo(x + cellW, y + chamfer);
      ctx.lineTo(x + cellW, y + cellH - chamfer);
      ctx.lineTo(x + cellW - chamfer, y + cellH);
      ctx.lineTo(x + chamfer, y + cellH);
      ctx.lineTo(x, y + cellH - chamfer);
      ctx.lineTo(x, y + chamfer);
      ctx.closePath();
      ctx.fill();

      // Fine horizontal silver collector fingers
      ctx.strokeStyle = "rgba(203, 213, 225, 0.16)";
      ctx.lineWidth = 1;
      for (let f = 1; f < 6; f++) {
        const fy = y + (cellH / 6) * f;
        ctx.beginPath();
        ctx.moveTo(x + 2, fy);
        ctx.lineTo(x + cellW - 2, fy);
        ctx.stroke();
      }

      // 3 vertical silver busbars per cell
      ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
      [0.24, 0.5, 0.76].forEach((ratio) => {
        ctx.fillRect(x + cellW * ratio - 0.75, y, 1.5, cellH);
      });
    }
  }

  // Half-cut center divider ribbon
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(pad, 382, 512 - pad * 2, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle architectural terrazzo / micro-grain studio floor texture
 * so the showroom pedestal feels tactile rather than flat plastic.
 */
export function buildShowroomFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f4f2ec";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric architectural rings
  ctx.strokeStyle = "rgba(120, 113, 108, 0.08)";
  ctx.lineWidth = 1.5;
  [90, 170, 235].forEach((rad) => {
    ctx.beginPath();
    ctx.arc(256, 256, rad, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Fine mineral grain speckles
  for (let i = 0; i < 1800; i++) {
    const x = (i * 197) % 512;
    const y = (i * 353) % 512;
    const alpha = 0.025 + ((i % 5) * 0.008);
    ctx.fillStyle = i % 2 === 0 ? `rgba(68,64,60,${alpha})` : `rgba(255,255,255,${alpha * 2})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
