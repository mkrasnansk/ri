import { cn } from "@/libs/utils";
import React, { useCallback, useEffect, useState, useRef } from "react";

const CustomScrollbar = ({
  containerWidth,
  scrollbarWidth,
  scrollPosition,
  onScroll,
  isScrollbarHidden,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const scrollbarRef = useRef(null);
  const pointer = useRef(null);
  const [startOffsetToHandleLeft, setStartOffsetToHandleLeft] = useState(0);

  const handlePointerDown = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(true);
      if (pointer.current) {
        setStartOffsetToHandleLeft(
          e.clientX - pointer.current.getBoundingClientRect().left
        );
      }
    },
    [scrollPosition]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (!isDragging || !onScroll.current || !scrollbarRef.current) return;

      e.preventDefault();

      const scrollbarContainerLeft =
        scrollbarRef.current.getBoundingClientRect().left;
      const mouseXInContainer = e.clientX - scrollbarContainerLeft;

      const newHandleLeft = mouseXInContainer - startOffsetToHandleLeft;

      const maxHandleLeft = containerWidth - scrollbarWidth;
      const clampedHandleLeft = Math.max(
        0,
        Math.min(newHandleLeft, maxHandleLeft)
      );

      //maximálny možný posun obsahu
      const maxScrollLeft =
        onScroll.current.scrollWidth - onScroll.current.clientWidth;
      //maximálny možný posun úchytu
      const maxHandleMovement = containerWidth - scrollbarWidth;

      // Ak nie je zabráňte deleniu nulou.
      if (maxHandleMovement <= 0 || maxScrollLeft <= 0) {
        onScroll.current.scrollLeft = 0;
        return;
      }

      // scrollRatio
      const scrollRatio = maxScrollLeft / maxHandleMovement;

      onScroll.current.scrollLeft = clampedHandleLeft * scrollRatio;
    },
    [
      isDragging,
      startOffsetToHandleLeft,
      containerWidth,
      scrollbarWidth,
      onScroll,
    ]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("pointermove", handlePointerMove);
      document.addEventListener("pointerup", handlePointerUp);
    }
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);
  return (
    <div
      ref={scrollbarRef}
      style={{ width: `${containerWidth}px` }}
      className={cn(
        "fixed h-[50px] bg-gradient-to-t from-backgrounds-primary z-[2] bottom-0 transition-opacity opacity-100",
        {
          "opacity-0": isScrollbarHidden,
        }
      )}
    >
      <div
        ref={pointer}
        onPointerDown={handlePointerDown}
        style={{
          width: `${scrollbarWidth}px`,
          left: `${scrollPosition}px`,
          cursor: isDragging ? "grabbing" : "grab",
        }}
        className="absolute h-[6px] -translate-y-1/2 rounded-full top-1/2 bg-grey-400 dark:bg-grey-200"
      ></div>
    </div>
  );
};

export default CustomScrollbar;
