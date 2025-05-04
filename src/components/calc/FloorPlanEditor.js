'use client';

import { useState, useRef } from "react";
import {
  TrashIcon,
  ArrowDownTrayIcon,
  MinusCircleIcon,
} from "@heroicons/react/24/outline";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

/**
 * Floor‑plan editor – 90° walls, soft‑snap radius, one wall per cell+dir, on‑canvas labels.
 *
 * ▸ Draw horizontal/vertical walls by two clicks (anywhere in cell). Second point soft‑snaps to
 *   nearest existing wall endpoint within SNAP_RADIUS.
 * ▸ Each wall is labelled #N + length (m) directly on the canvas near its mid‑point.
 * ▸ Walls touching/overlapping in same cell+direction are merged; only one wall per cell+dir.
 * ▸ Erase‑mode removes the nearest wall.
 */
export default function FloorPlanEditor({ rows = 20, cols = 30, cellSize = 100 }) {
  const SNAP_RADIUS = 10; // px
  const thickness = Math.max(2, Math.round(cellSize * 0.15));

  const [walls, setWalls] = useState([]); // {dir:'h'|'v', x1,y1,x2,y2,id,len}
  const [start, setStart] = useState(null);
  const [erase, setErase] = useState(false);
  const [hover, setHover] = useState(null);

  const ref = useRef(null);

  // ---------------- helpers ---------------------------------------------
  const rel = (e) => {
    const r = ref.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);

  /** Soft‑snap to closest existing endpoint within radius */
  const snap = (pt) => {
    let best = pt;
    let dBest = SNAP_RADIUS + 1;
    walls.forEach((w) => {
      [
        { x: w.x1, y: w.y1 },
        { x: w.x2, y: w.y2 },
      ].forEach((c) => {
        const d = dist(pt.x, pt.y, c.x, c.y);
        if (d < dBest) {
          best = c;
          dBest = d;
        }
      });
    });
    return best;
  };

  /** Merge new wall with existing list */
  const merge = (prev, nw) => {
    const gap = 1;
    const keep = [];
    const merged = { ...nw };

    for (const w of prev) {
      if (w.dir !== merged.dir) {
        keep.push(w);
        continue;
      }
      if (w.dir === 'h') {
        if (Math.floor(w.y1 / cellSize) !== Math.floor(merged.y1 / cellSize)) {
          keep.push(w);
          continue;
        }
        const [a1, a2] = [Math.min(w.x1, w.x2), Math.max(w.x1, w.x2)];
        const [b1, b2] = [Math.min(merged.x1, merged.x2), Math.max(merged.x1, merged.x2)];
        if (a2 + gap < b1 || b2 + gap < a1) {
          keep.push(w);
        } else {
          merged.x1 = Math.min(a1, b1);
          merged.x2 = Math.max(a2, b2);
        }
      } else {
        if (Math.floor(w.x1 / cellSize) !== Math.floor(merged.x1 / cellSize)) {
          keep.push(w);
          continue;
        }
        const [a1, a2] = [Math.min(w.y1, w.y2), Math.max(w.y1, w.y2)];
        const [b1, b2] = [Math.min(merged.y1, merged.y2), Math.max(merged.y1, merged.y2)];
        if (a2 + gap < b1 || b2 + gap < a1) {
          keep.push(w);
        } else {
          merged.y1 = Math.min(a1, b1);
          merged.y2 = Math.max(a2, b2);
        }
      }
    }

    merged.len =
      merged.dir === 'h'
        ? Math.abs(merged.x2 - merged.x1) / cellSize
        : Math.abs(merged.y2 - merged.y1) / cellSize;

    return [...keep, merged];
  };

  // ---------------- handlers -------------------------------------------
  const handleClick = (e) => {
    const raw = rel(e);
    const { x, y } = snap(raw);

    if (erase) {
      const th = thickness + 2;
      setWalls((prev) =>
        prev.filter((w) => {
          const A = x - w.x1,
            B = y - w.y1,
            C = w.x2 - w.x1,
            D = w.y2 - w.y1;
          const dot = A * C + B * D;
          const lenSq = C * C + D * D;
          const t = lenSq ? Math.max(0, Math.min(1, dot / lenSq)) : 0;
          const xx = w.x1 + t * C;
          const yy = w.y1 + t * D;
          return Math.hypot(x - xx, y - yy) > th;
        })
      );
      return;
    }

    if (!start) {
      setStart({ x, y });
    } else {
      const dx = Math.abs(x - start.x);
      const dy = Math.abs(y - start.y);
      if (dx === 0 && dy === 0) {
        setStart(null);
        return;
      }
      let nx1 = start.x,
        ny1 = start.y,
        nx2 = x,
        ny2 = y;
      const dir = dx >= dy ? 'h' : 'v';
      if (dir === 'h') ny2 = ny1;
      else nx2 = nx1;
      const newWall = { dir, x1: nx1, y1: ny1, x2: nx2, y2: ny2, id: crypto.randomUUID(), len: 0 };
      setWalls((prev) => merge(prev, newWall));
      setStart(null);
    }
  };

  const handleMove = (e) => {
    if (!start) return;
    setHover(rel(e));
  };

  // ---------------- misc -------------------------------------------------
  const reset = () => {
    setWalls([]);
    setStart(null);
  };

  const exportPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { backgroundColor: '#fff' });
    new jsPDF({
      orientation: canvas.width >= canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height],
    })
      .addImage(canvas, 'PNG', 0, 0)
      .save('floorplan.pdf');
  };

  const totalLen = walls.reduce((sum, w) => sum + w.len, 0);
  const W = cols * cellSize;
  const H = rows * cellSize;
  const btn = 'px-3 py-2 rounded flex items-center gap-1 text-sm font-medium';

  const preview = (() => {
    if (!start || !hover) return null;
    const s = snap(hover);
    const dx = Math.abs(s.x - start.x);
    const dy = Math.abs(s.y - start.y);
    return dx >= dy
      ? { x1: start.x, y1: start.y, x2: s.x, y2: start.y }
      : { x1: start.x, y1: start.y, x2: start.x, y2: s.y };
  })();

  // ---------------- render ----------------------------------------------
  return (
    <div className="p-4 space-y-4 shadow-xl rounded-2xl border border-gray-300">
      {/* toolbar */}
      <div className="flex gap-2 items-center flex-wrap">
        <button type="button" onClick={reset} className={`${btn} bg-red-600 text-white`}>
          <TrashIcon className="h-4 w-4" /> Reset
        </button>
        <button type="button" onClick={exportPDF} className={`${btn} bg-blue-600 text-white`}>
          <ArrowDownTrayIcon className="h-4 w-4" /> Export PDF
        </button>
        <button
          type="button"
          onClick={() => {
            setErase(!erase);
            setStart(null);
          }}
          className={`${btn} ${erase ? 'bg-gray-800 text-white' : 'border border-gray-400 text-gray-800'}`}
        >
          <MinusCircleIcon className="h-4 w-4" /> Erase
        </button>
        <span className="ml-auto text-sm text-gray-700">
          Walls: {walls.length} | Total: {totalLen.toFixed(2)} m
        </span>
      </div>

      {/* list */}
      {walls.length > 0 && (
        <div className="text-sm text-gray-700 space-x-2 overflow-x-auto">
          {walls.map((w, i) => (
            <span key={w.id} className="inline-block px-2">
              #{i + 1}: {w.len.toFixed(2)} m
            </span>
          ))}
        </div>
      )}

      {/* canvas */}
      <div className="overflow-auto">
        <div
          ref={ref}
          onClick={handleClick}
          onMouseMove={handleMove}
          style={{
            width: W,
            height: H,
            position: 'relative',
            backgroundImage: `repeating-linear-gradient(to right, #d1d5db 0 1px, transparent 1px ${cellSize}px), repeating-linear-gradient(to bottom, #d1d5db 0 1px, transparent 1px ${cellSize}px)`,
            cursor: erase ? 'not-allowed' : 'crosshair',
          }}
        >
          <svg width={W} height={H} style={{ position: 'absolute', top: 0, left: 0 }}>
            {walls.map((w, idx) => {
              const line = (
                <line
                  x1={w.x1}
                  y1={w.y1}
                  x2={w.x2}
                  y2={w.y2}
                  stroke="#000"
                  strokeWidth={thickness}
                  strokeLinecap="square"
                />
              );

              // label position
              const midX = (w.x1 + w.x2) / 2;
              const midY = (w.y1 + w.y2) / 2;
              const label = (
                <text
                  x={w.dir === 'h' ? midX : midX + thickness + 6}
                  y={w.dir === 'h' ? midY - thickness - 6 : midY + 4}
                  fontSize="12"
                  fill="#000"
                  textAnchor={w.dir === 'h' ? 'middle' : 'start'}
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  #{idx + 1} {w.len.toFixed(2)} m
                </text>
              );

              return <g key={w.id}>{line}{label}</g>;
            })}

            {preview && !erase && (
              <line
                x1={preview.x1}
                y1={preview.y1}
                x2={preview.x2}
                y2={preview.y2}
                stroke="#999"
                strokeWidth={thickness}
                strokeDasharray="4 4"
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
