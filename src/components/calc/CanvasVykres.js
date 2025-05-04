"use client";
import { ArrowDownIcon, TrashIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useEffect, useRef, useState } from "react";

export const CanvasVykres = ({ rows = 20, cols = 30, cellSize = 40 }) => {
  const [grid, setGrid] = useState(
    Array.from({ length: rows }, () => Array(cols).fill(false))
  );

  const [isDrawing, setIsDrawing] = useState(false);
  const [drawValue, setDrawValue] = useState(true); // true → draw wall, false → erase

  const gridRef = useRef(null);
  /** Toggle a single cell */
  const toggleCell = (r, c, value) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = value;
      return next;
    });
  };

  const handleMouseDown = (r, c) => {
    setIsDrawing(true);
    const newVal = !grid[r][c];
    setDrawValue(newVal);
    toggleCell(r, c, newVal);
  };

  const handleMouseEnter = (r, c) => {
    if (!isDrawing) return;
    toggleCell(r, c, drawValue);
  };

  const handleMouseUp = () => setIsDrawing(false);

  const clearGrid = () =>
    setGrid(Array.from({ length: rows }, () => Array(cols).fill(false)));

  const exportPdf = async () => {
    if (!gridRef.current) return;
    // screenshot the grid
    const canvas = await html2canvas(gridRef.current, {
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");

    // Create PDF with same pixel dimensions, landscape for wider grids
    const pdf = new jsPDF({
      orientation: canvas.width >= canvas.height ? "landscape" : "portrait",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save("floorplan.pdf");
  };

  return (
    <div>
      <div className="flex gap-2 items-center justify-between">
        <div>
          <button type="button" variant="destructive" onClick={clearGrid}>
            <TrashIcon className="mr-2 h-4 w-4" /> Reset
          </button>
          <button type="button" onClick={exportPdf}>
            <ArrowDownIcon className="mr-2 h-4 w-4" /> Export
          </button>
        </div>
      </div>
      <motion.div
        className="grid select-none"
        ref={gridRef}
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {grid.map((row, rIdx) =>
          row.map((isWall, cIdx) => {
            const bg = isWall ? "#1f2937" /* fixed hex, no oklch */ : "#ffffff";
            return (
              <div
                key={`${rIdx}-${cIdx}`}
                // onMouseDown={() => handleMouseDown(rIdx, cIdx)}
                // onMouseEnter={() => handleMouseEnter(rIdx, cIdx)}
                // onMouseUp={handleMouseUp}
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: bg,
                  border: "1px solid #ededed",
                  transition: "background-color 150ms",
                }}
              />
            );
          })
        )}
      </motion.div>
    </div>
  );
};
