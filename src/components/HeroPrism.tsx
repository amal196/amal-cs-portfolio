import React, { useEffect, useRef, useState } from 'react';
import { PRISM_LAYERS, PrismLayerConfig, PrismModeId } from '../data/portfolio';

const OUTER_VERTICES: [number, number, number][] = [
  [0, -1.22, 0],
  [1.06, 0, 0],
  [0, 0, 1.06],
  [-1.06, 0, 0],
  [0, 0, -1.06],
  [0, 1.22, 0],
];

const INNER_VERTICES: [number, number, number][] = OUTER_VERTICES.map(([x, y, z]) => [
  x * 0.44,
  y * 0.44,
  z * 0.44,
]);

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [5, 1],
  [5, 2],
  [5, 3],
  [5, 4],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 1],
];

const FACES: [number, number, number][] = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Interactive 3D Full-Stack Architecture Prism.
 * Maps Amal's engineering stack onto 3D vertices with depth-sorted crystal faces,
 * counter-rotating inner core, edge data-flow pulses, and pointer drag inertia.
 */
export const HeroPrism: React.FC = () => {
  const [modeId, setModeId] = useState<PrismModeId>('fullstack');
  const activeLayer: PrismLayerConfig =
    PRISM_LAYERS.find((l) => l.id === modeId) ?? PRISM_LAYERS[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<PrismLayerConfig>(activeLayer);
  const impulseRef = useRef(0);

  useEffect(() => {
    layerRef.current = activeLayer;
    impulseRef.current = 0.065;
  }, [activeLayer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 330;
    const height = 250;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    let ax = 0.36;
    let ay = 0.58;
    let vx = 0.002;
    let vy = 0.0085;
    let innerAngle = 0;
    let orbitAngle = 0;
    let pulsePhase = 0;
    let drag = false;
    let lx = 0;
    let ly = 0;
    let rafId = 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointerDown = (e: PointerEvent) => {
      drag = true;
      lx = e.clientX;
      ly = e.clientY;
      vx = 0;
      vy = 0;
    };

    const onPointerUp = () => {
      drag = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      vy = dx * 0.011;
      vx = dy * 0.011;
      ay += vy;
      ax += vx;
      lx = e.clientX;
      ly = e.clientY;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);

    const project = (
      p: [number, number, number],
      rotX: number,
      rotY: number
    ): [number, number, number] => {
      const [x, y, z] = p;
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const x1 = x * cy - z * sy;
      const z1 = z * cy + x * sy;

      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const y2 = y * cx - z1 * sx;
      const z2 = z1 * cx + y * sx;

      const s = 215 / (3.85 + z2);
      return [width / 2 + x1 * s, height / 2 - 4 + y2 * s, z2];
    };

    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const renderFrame = () => {
      const layer = layerRef.current;

      if (!drag && !prefersReducedMotion) {
        if (impulseRef.current > 0.001) {
          vy += impulseRef.current * 0.22;
          impulseRef.current *= 0.85;
        }
        vx = vx * 0.94 + 0.0018 * 0.06;
        vy = vy * 0.94 + 0.008 * 0.06;
        ax += vx;
        ay += vy;
        innerAngle -= 0.014;
        orbitAngle += 0.015;
        pulsePhase = (pulsePhase + 0.016) % 1;
      }

      ctx.clearRect(0, 0, width, height);

      // Ambient porcelain-indigo shadow base
      const shadowGrad = ctx.createRadialGradient(
        width / 2,
        height - 14,
        4,
        width / 2,
        height - 14,
        74
      );
      shadowGrad.addColorStop(0, hexToRgba(layer.accentHex, 0.24));
      shadowGrad.addColorStop(1, hexToRgba(layer.accentHex, 0));
      ctx.beginPath();
      ctx.ellipse(width / 2, height - 14, 72, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = shadowGrad;
      ctx.fill();

      // Tilted 3D Orbital Ring
      const ringSegments = 52;
      ctx.beginPath();
      for (let i = 0; i <= ringSegments; i++) {
        const t = (i / ringSegments) * Math.PI * 2;
        const [rx, ry] = project(
          [Math.cos(t) * 1.48, Math.sin(t) * 0.28, Math.sin(t) * 1.48],
          ax * 0.3 + 0.2,
          ay * 0.3
        );
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.strokeStyle = hexToRgba(layer.accentHex, 0.18);
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting 3D accent satellites
      [0, Math.PI].forEach((offset, idx) => {
        const t = orbitAngle + offset;
        const [sx, sy, sz] = project(
          [Math.cos(t) * 1.48, Math.sin(t) * 0.28, Math.sin(t) * 1.48],
          ax * 0.3 + 0.2,
          ay * 0.3
        );
        ctx.beginPath();
        ctx.arc(sx, sy, sz < 0 ? 3.5 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? layer.accentHex : '#ec4899';
        ctx.fill();
      });

      const projOuter = OUTER_VERTICES.map((v) => project(v, ax, ay));
      const projInner = INNER_VERTICES.map((v) => project(v, -ax * 0.7, innerAngle));

      // Depth-sort crystal faces
      const sortedFaces = FACES.map((face) => {
        const pts = face.map((i) => projOuter[i]);
        const avgZ = (pts[0][2] + pts[1][2] + pts[2][2]) / 3;
        return { pts, avgZ };
      }).sort((a, b) => b.avgZ - a.avgZ);

      // Back faces
      sortedFaces
        .filter((f) => f.avgZ >= 0)
        .forEach(({ pts }) => {
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          ctx.lineTo(pts[1][0], pts[1][1]);
          ctx.lineTo(pts[2][0], pts[2][1]);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
          ctx.fill();
        });

      // Counter-rotating Inner Architectural Core
      EDGES.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(projInner[i][0], projInner[i][1]);
        ctx.lineTo(projInner[j][0], projInner[j][1]);
        ctx.strokeStyle = hexToRgba(layer.accentHex, 0.55);
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      // Front crystal faces
      sortedFaces
        .filter((f) => f.avgZ < 0)
        .forEach(({ pts, avgZ }) => {
          const alpha = Math.min(0.28, Math.max(0.11, 0.2 - avgZ * 0.12));
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          ctx.lineTo(pts[1][0], pts[1][1]);
          ctx.lineTo(pts[2][0], pts[2][1]);
          ctx.closePath();
          ctx.fillStyle = hexToRgba(layer.accentHex, alpha);
          ctx.fill();
        });

      // Outer prism edges + animated data-flow pulses on selected edges
      EDGES.forEach(([i, j], edgeIdx) => {
        const pA = projOuter[i];
        const pB = projOuter[j];
        const front = pA[2] + pB[2] < 0;

        ctx.beginPath();
        ctx.moveTo(pA[0], pA[1]);
        ctx.lineTo(pB[0], pB[1]);
        ctx.strokeStyle = front ? layer.accentHex : hexToRgba(layer.accentHex, 0.38);
        ctx.lineWidth = front ? 1.7 : 1.05;
        ctx.stroke();

        // Data packet flowing along every 3rd edge
        if (edgeIdx % 3 === 0 && !prefersReducedMotion) {
          const t = (pulsePhase + edgeIdx * 0.21) % 1;
          const px = pA[0] + (pB[0] - pA[0]) * t;
          const py = pA[1] + (pB[1] - pA[1]) * t;
          ctx.beginPath();
          ctx.arc(px, py, front ? 2.8 : 1.9, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.strokeStyle = layer.accentHex;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });

      // Depth-sorted 3D vertex skill pills
      const sortedNodes = projOuter
        .map((p, idx) => ({
          x: p[0],
          y: p[1],
          z: p[2],
          label: layer.vertexLabels[idx],
        }))
        .sort((a, b) => b.z - a.z);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      sortedNodes.forEach((node) => {
        const isFront = node.z < 0.15;
        const depthScale = isFront ? 1 : 0.88;
        const fontSize = Math.round(10 * depthScale);
        ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;

        const textW = ctx.measureText(node.label).width;
        const pillW = textW + 14;
        const pillH = 20 * depthScale;
        const rx = node.x - pillW / 2;
        const ry = node.y - pillH / 2;

        ctx.save();
        ctx.globalAlpha = isFront ? 0.96 : 0.62;

        drawRoundRect(rx, ry, pillW, pillH, 9);
        ctx.fillStyle = isFront ? '#ffffff' : '#f5f5f4';
        ctx.fill();
        ctx.lineWidth = isFront ? 1.2 : 0.9;
        ctx.strokeStyle = isFront
          ? hexToRgba(layer.accentHex, 0.55)
          : hexToRgba(layer.accentHex, 0.25);
        ctx.stroke();

        ctx.fillStyle = isFront ? '#1c1917' : '#57534e';
        ctx.fillText(node.label, node.x, node.y + 0.5);
        ctx.restore();
      });

      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Architecture Layer Switcher */}
      <div className="depth-layer-1 flex flex-wrap items-center justify-center gap-1.5">
        {PRISM_LAYERS.map((layer) => {
          const active = layer.id === modeId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setModeId(layer.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white/90 border border-stone-200 text-stone-600 hover:border-indigo-300 hover:text-indigo-600'
              }`}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      {/* 3D Canvas */}
      <div className="depth-layer-2 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          aria-label={`Interactive 3D Architecture Prism showing ${activeLayer.coreTitle}`}
          className="cursor-grab active:cursor-grabbing max-w-full touch-none"
        />
      </div>

      {/* Live Layer Description */}
      <div className="depth-layer-1 w-full rounded-2xl bg-white/80 border border-stone-200/80 px-3.5 py-2.5 text-center space-y-0.5">
        <div className="text-xs font-semibold text-stone-900">{activeLayer.coreTitle}</div>
        <div className="text-[11px] text-stone-500">{activeLayer.summary}</div>
      </div>
    </div>
  );
};
