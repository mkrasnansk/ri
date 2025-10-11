"use client";

import { cn } from "@/libs/utils";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import { addLocalPlan } from "@/store/features/plans/localPlansSlice";
import {
  ArrowDownTrayIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  CloudArrowUpIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useMediaQuery } from "react-responsive";
import {
  eraserSvg,
  moveSvg,
  selectSvg,
} from "../../../public/img/icons/eraser";
import { ExportPlanEmail } from "./modal/ExportPlanEmail";

/**
 * Floor‑plan editor – perimeter walls predrawn, 90° interior walls, labels, soft‑snap,
 * a teraz aj **Undo/Redo** (krok dozadu/dopredu).
 */

const SNAP_RADIUS = 10; // px
/* ---------- helpers ---------- */
const eraserCursor = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  eraserSvg
)}") 8 8, crosshair`;

const selectorCursor = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  selectSvg
)}") 8 8, crosshair`;
const moveCursor = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  moveSvg
)}") 8 8, crosshair`;

const rel = (e, ref) => {
  const r = ref.current.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
};
const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);

const snap = (pt, walls) => {
  let best = pt,
    bestD = SNAP_RADIUS + 1;
  walls.forEach((w) => {
    [
      { x: w.x1, y: w.y1 },
      { x: w.x2, y: w.y2 },
    ].forEach((c) => {
      const d = dist(pt.x, pt.y, c.x, c.y);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    });
  });
  return best;
};
const merge = (prev, nw, cellSize) => {
  const gap = 1;
  const keep = [];
  const m = { ...nw };
  for (const w of prev) {
    if (w.dir !== m.dir) {
      keep.push(w);
      continue;
    }
    if (w.dir === "h") {
      if (Math.floor(w.y1 / cellSize) !== Math.floor(m.y1 / cellSize)) {
        keep.push(w);
        continue;
      }
      const [a1, a2] = [Math.min(w.x1, w.x2), Math.max(w.x1, w.x2)];
      const [b1, b2] = [Math.min(m.x1, m.x2), Math.max(m.x1, m.x2)];
      if (a2 + gap < b1 || b2 + gap < a1) keep.push(w);
      else {
        m.x1 = Math.min(a1, b1);
        m.x2 = Math.max(a2, b2);
      }
    } else {
      if (Math.floor(w.x1 / cellSize) !== Math.floor(m.x1 / cellSize)) {
        keep.push(w);
        continue;
      }
      const [a1, a2] = [Math.min(w.y1, w.y2), Math.max(w.y1, w.y2)];
      const [b1, b2] = [Math.min(m.y1, m.y2), Math.max(m.y1, m.y2)];
      if (a2 + gap < b1 || b2 + gap < a1) keep.push(w);
      else {
        m.y1 = Math.min(a1, b1);
        m.y2 = Math.max(a2, b2);
      }
    }
  }
  m.len =
    m.dir === "h"
      ? Math.abs(m.x2 - m.x1) / cellSize
      : Math.abs(m.y2 - m.y1) / cellSize;
  return [...keep, m];
};

export default function FloorPlanEditor({ r = 20, c = 30, cs = 100 }) {
  const local = useSelector((state) => state.localPlans);
  const active = useSelector((state) => state.localPlans.active);

  const isDesktopOrLaptop = useMediaQuery({
    query: "(min-width: 1224px)",
  });

  const [rows, setRows] = useState(
    !!active
      ? active.height_m
      : !!local.activeIndex || local.activeIndex === 0
      ? local.plans[local.activeIndex].rows
      : r
  );

  const [cols, setCols] = useState(
    !!active
      ? active.width_m
      : !!local.activeIndex || local.activeIndex === 0
      ? local.plans[local.activeIndex].cols
      : c
  );
  const [cellSize, setCellSize] = useState(
    !!active
      ? active.cell_size
      : !!local.activeIndex || local.activeIndex === 0
      ? local.plans[local.activeIndex].cellSize
      : cs
  );
  /* ---------- ďalšie state ---------- */
  const [start, setStart] = useState(null);
  const [erase, setErase] = useState(false);
  const [hover, setHover] = useState(null);
  const ref = useRef(null);

  const dispatch = useDispatch();
  const thickness = Math.max(
    2,
    Math.round(cellSize < 30 ? 30 * 0.15 : cellSize * 0.15)
  );

  /* ---------- default perimeter ---------- */
  const perimeter = useMemo(() => {
    if (!!active) {
      return active.walls;
    }
    if (!!local.activeIndex || local.activeIndex === 0) {
      return local.plans[local.activeIndex].walls;
    }

    const W = cols * cellSize;
    const H = rows * cellSize;
    return [
      {
        dir: "h",
        x1: 0,
        y1: 0,
        x2: W,
        y2: 0,
        id: crypto.randomUUID(),
        len: cols,
      },
      {
        dir: "h",
        x1: 0,
        y1: H,
        x2: W,
        y2: H,
        id: crypto.randomUUID(),
        len: cols,
      },
      {
        dir: "v",
        x1: 0,
        y1: 0,
        x2: 0,
        y2: H,
        id: crypto.randomUUID(),
        len: rows,
      },
      {
        dir: "v",
        x1: W,
        y1: 0,
        x2: W,
        y2: H,
        id: crypto.randomUUID(),
        len: rows,
      },
    ];
  }, [rows, cols, cellSize]);

  const [cursor, setCursor] = useState(0); // index v history
  const [history, setHistory] = useState([perimeter]); // array of wall arrays
  const walls = history[cursor];

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        if (!!start) {
          setStart(null);
          return;
        }
        setErase(!erase); // vypne/zapne erase mód
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [erase, start]);

  useEffect(() => {
    if (!local.activeIndex && local.activeIndex !== 0 && !active) {
      return;
    }
    setCursor(0);
    setRows(!!active ? active.height_m : local.plans[local.activeIndex].rows);
    setCols(!!active ? active.width_m : local.plans[local.activeIndex].cols);
    setCellSize(
      !!active ? active.cell_size : local.plans[local.activeIndex].cellSize
    );
    setHistory(
      !!active ? [active.walls] : [local.plans[local.activeIndex].walls]
    );
  }, [local, active]);

  /* ---------- history (undo/redo) ---------- */

  // helper na push noveho stavu
  const push = (next) => {
    const newHist = history.slice(0, cursor + 1); // zahodí redo vetvu
    newHist.push(next);
    setHistory(newHist);
    setCursor(newHist.length - 1);
  };

  /* ---------- events ---------- */
  const handleClick = (e) => {
    const raw = rel(e, ref);
    const { x, y } = snap(raw, walls);

    if (erase) {
      const th = thickness + 2;
      const next = walls.filter((w) => {
        const A = x - w.x1,
          B = y - w.y1,
          C = w.x2 - w.x1,
          D = w.y2 - w.y1;
        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        const t = lenSq ? Math.max(0, Math.min(1, dot / lenSq)) : 0;
        const xx = w.x1 + t * C,
          yy = w.y1 + t * D;
        return Math.hypot(x - xx, y - yy) > th;
      });
      if (next.length !== walls.length) push(next);
      return;
    }

    if (!start) {
      setStart({ x, y });
      return;
    }

    const dx = Math.abs(x - start.x),
      dy = Math.abs(y - start.y);
    if (dx === 0 && dy === 0) {
      setStart(null);
      return;
    }
    const dir = dx >= dy ? "h" : "v";
    const newWall =
      dir === "h"
        ? {
            dir,
            x1: start.x,
            y1: start.y,
            x2: x,
            y2: start.y,
            id: crypto.randomUUID(),
            len: 0,
          }
        : {
            dir,
            x1: start.x,
            y1: start.y,
            x2: start.x,
            y2: y,
            id: crypto.randomUUID(),
            len: 0,
          };
    const merged = merge(walls, newWall, cellSize);
    push(merged);
    setStart(null);
  };

  const handleMove = (e) => {
    if (start) setHover(rel(e, ref));
  };

  /* ---------- undo / redo ---------- */
  const undo = () => {
    if (cursor > 0) setCursor(cursor - 1);
  };
  const redo = () => {
    if (cursor < history.length - 1) setCursor(cursor + 1);
  };

  /* ---------- misc ---------- */
  const reset = () => {
    setHistory([perimeter]);
    setCursor(0);
    setStart(null);
  };

  const handleOpenExportModal = () => {
    dispatch(
      handleTemplateModal(() => (
        <div className="w-full md:w-[888px] p-4 ">
          <ExportPlanEmail exportPDF={exportPDF} />
        </div>
      ))
    );
    dispatch(handleOpenModal(true));
  };
  const handleSend = async (base64, recipients) => {
    const res = await fetch("/api/send", {
      method: "POST",
      body: JSON.stringify({
        recipients: [recipients],
        subject: "modernydom.com - floorplan",
        cc: ["modernydom.com@gmail.com"],
        template: `
                  <section id="services" class="services container">
                    <h2>Dobrý deň, posielame vám váš pôdorys.</h2>
                  </section>
        `,
        attachments: [
          {
            filename: "floorplan.pdf",
            content: base64.split(",")[1], // odstrániš prefix "data:application/pdf;base64,"
            encoding: "base64",
          },
        ],
      }),
    });

    const data = await res.json();
    if (data.status !== 200) {
      dispatch(handleOpenModal(false));
      return { status: data.status };
    } else {
      dispatch(handleOpenModal(false));
      return { status: data.status };
    }
  };

  const exportPDF = async (e) => {
    if (!ref.current) return;

    /* 1️⃣ – snapshot plátna */
    const canvas = await html2canvas(ref.current, { backgroundColor: "#fff" });
    const imgData = canvas.toDataURL("image/png");

    /* 2️⃣ – A4 strana (na šírku / výšku podľa pomeru) */
    const orient = canvas.width >= canvas.height ? "landscape" : "portrait";
    const doc = new jsPDF({ orientation: orient, unit: "px", format: "a4" });

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();

    /* 3️⃣ – výpočet mierky + centrovacia pozícia */
    const margin = 20; // biely okraj
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;
    const scale = Math.min(maxW / canvas.width, maxH / canvas.height);
    const imgW = canvas.width * scale;
    const imgH = canvas.height * scale;
    const offsetX = (pageW - imgW) / 2;
    const offsetY = (pageH - imgH) / 2;

    /* 4️⃣ – prvá strana: obrázok pôdorysu, vycentrovaný */
    doc.addImage(imgData, "PNG", offsetX, offsetY, imgW, imgH);

    /* 5️⃣ – druhá strana: zoznam stien + súhrn */
    doc.addPage();
    doc.setFontSize(16);
    doc.text("Zoznam stien", margin, 40);

    doc.setFontSize(12);
    // Use a default font that supports Central European characters, e.g., "helvetica"
    // Use a font that supports Slovak (SK) characters
    // doc.setFont("dejavusans", "normal"); // Removed due to missing SK characters in default fonts
    // Optionally, you can use a built-in font like "helvetica" which supports most Central European characters
    doc.text(`${walls.length} ks / ${totalLen.toFixed(2)} m`, margin, 90);

    const startY = 120;
    const lineH = 18;
    // Render wall list, add new pages if needed
    let y = startY;
    const maxY = pageH - margin;
    walls.forEach((w, idx) => {
      if (y > maxY) {
        doc.addPage();
        y = margin + 20;
      }
      doc.text(`# ${idx + 1}: ${w.len.toFixed(2)} m`, margin, y);
      y += lineH;
    });

    toast.promise(
      handleSend(doc.output("datauristring"), e).then((a) => {
        if (a?.status !== 200) {
          throw new Error("Chyba");
        }
      }),
      {
        loading: "Odosielanie...",
        success: <b>Odoslané!</b>,
        error: <b>Odoslanie zlyhalo.</b>,
      },
      {
        // 🧩 Tu sú štýly:
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
          fontSize: "14px",
          padding: "12px 16px",
        },
        iconTheme: {
          success: "#bcff00", // zelená pre success ikonku
          error: "#ef4444",

          secondary: "#fff",
        },
        // Môžeš pridať aj iné:
        duration: 15000,
        position: "top-left",
      }
    );
    /* 6️⃣ – uložiť PDF */
    // doc.save("floorplan.pdf");
  };

  const saveToRedux = () => {
    const payload = {
      /* všetko, čo potrebuješ neskôr zrekonštruovať */
      rows,
      cols,
      cellSize,
      walls, // aktuálny zoznam stien = history[cursor]
      createdAt: Date.now(), // voliteľné – timestamp
    };
    dispatch(addLocalPlan(payload));
  };

  const totalLen = walls.reduce((s, w) => s + w.len, 0);
  const W = cols * cellSize,
    H = rows * cellSize;
  const btn = "px-3 py-2 rounded flex items-center gap-1 text-sm font-medium";

  const preview =
    !start || !hover
      ? null
      : (() => {
          const s = snap(hover, walls);
          const dx = Math.abs(s.x - start.x),
            dy = Math.abs(s.y - start.y);
          return dx >= dy
            ? { x1: start.x, y1: start.y, x2: s.x, y2: start.y }
            : { x1: start.x, y1: start.y, x2: start.x, y2: s.y };
        })();

  /* ---------- render ---------- */

  if (!isDesktopOrLaptop) {
    return (
      <div className="flex justify-center">
        <div className="text-lg/loose  mil-up w-5/6  sm:w-1/3">
          Ospravedlňujeme sa, editor je dostupný iba na väčších obrazovkách, aby
          sme vám vedeli poskytnúť čo najlepšie používateľské prostredie.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col xl:flex-row gap-8 justify-center min-w-1/2">
      {/* Canvas */}
      <div className="">
        <div
          ref={ref}
          onClick={handleClick}
          onMouseMove={handleMove}
          className="inline-block"
          style={{
            width: W,
            height: H,
            position: "relative",
            backgroundImage: `repeating-linear-gradient(to right,#d1d5db 0 1px,transparent 1px ${cellSize}px),repeating-linear-gradient(to bottom,#d1d5db 0 1px,transparent 1px ${cellSize}px)`,
            cursor: erase ? eraserCursor : start ? moveCursor : selectorCursor,
          }}
        >
          <svg
            width={W}
            height={H}
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {walls.map((w, i) => {
              const midX = (w.x1 + w.x2) / 2,
                midY = (w.y1 + w.y2) / 2;
              return (
                <g key={w.id}>
                  <line
                    x1={w.x1}
                    y1={w.y1}
                    x2={w.x2}
                    y2={w.y2}
                    stroke="#000"
                    strokeWidth={thickness - 4}
                    strokeLinecap="square"
                  />
                  <text
                    x={w.dir === "h" ? midX : midX + thickness + 6}
                    y={w.dir === "h" ? midY - thickness - 6 : midY + 4}
                    fontSize="12"
                    fill="#000"
                    textAnchor={w.dir === "h" ? "middle" : "start"}
                    style={{ pointerEvents: "none", userSelect: "none" }}
                  >
                    #{i + 1}
                  </text>
                </g>
              );
            })}
            {preview && !erase && (
              <line
                x1={preview.x1}
                y1={preview.y1}
                x2={preview.x2}
                y2={preview.y2}
                stroke="#999"
                strokeWidth={thickness - 6}
                strokeDasharray="4 4"
              />
            )}
          </svg>
        </div>
      </div>

      {/* Panel */}
      <div className="xl:w-1/5 flex justify-center">
        <div className="flex xl:flex-col  w-2/3 gap-4 ">
          {/* Toolbar */}
          <div className="flex flex-col gap-2  flex-wrap">
            <div className="w-full flex gap-2">
              <button
                type="button"
                onClick={undo}
                disabled={cursor === 0}
                className={cn(
                  btn,
                  "mil-mini-button w-1/2",
                  cursor === 0 && "opacity-40 cursor-default"
                )}
              >
                {" "}
                <ArrowUturnLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={redo}
                disabled={cursor === history.length - 1}
                className={cn(
                  btn,
                  "mil-mini-button w-1/2",
                  cursor === history.length - 1 && "opacity-40 cursor-default"
                )}
              >
                {" "}
                <ArrowUturnRightIcon className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={reset}
              className={cn(btn, "mil-mini-button text-gray-800")}
            >
              {" "}
              <TrashIcon className="h-4 w-4" /> Reset
            </button>

            <button
              type="button"
              onClick={() => {
                setErase(!erase);
                setStart(null);
              }}
              className={cn(
                btn,
                "mil-mini-button",
                erase
                  ? "bg-gray-800 text-[#df0000]"
                  : "border border-gray-400 text-[#bdbdbd]"
              )}
            >
              {" "}
              <XMarkIcon className="h-4 w-4" /> Mazanie
              <span className="border px-1">esc</span>
            </button>
            <button
              type="button"
              onClick={handleOpenExportModal}
              className={cn(btn, "mil-mini-button text-gray-800")}
            >
              {" "}
              <ArrowDownTrayIcon className="h-4 w-4" /> Export PDF
            </button>
            <button
              type="button"
              onClick={saveToRedux}
              className={cn(btn, "mil-mini-button text-gray-800")}
            >
              <CloudArrowUpIcon className="h-4 w-4" /> Uložiť plán
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <div>
              <span className="ml-auto font-semibold text-sm text-neutral-700">
                Steny: {walls.length} | Spolu: {totalLen.toFixed(2)} m
              </span>
            </div>
            {/* List */}
            {walls.length > 0 && (
              <div className="text-sm text-gray-700 space-y-1   flex flex-wrap xl:flex-col gap-1 max-h-[300px] overflow-y-auto">
                {walls.map((w, i) => (
                  <div key={w.id} className="px-2 py-1 bg-neutral-200 rounded">
                    #{i + 1}: {w.len.toFixed(2)} m
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
