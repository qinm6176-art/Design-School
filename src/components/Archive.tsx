import { motion } from "motion/react";
import React, { useEffect } from "react";
import JellyfishArchive from "./JellyfishArchive";

interface ArchiveProps {
  onBack: () => void;
  isDarkMode?: boolean;
  isOverlayOpen?: boolean;
  onOpenOverlay: (
    overlay:
      | "majors"
      | "gallery"
      | "about"
      | "teaching"
      | "research"
      | "service"
      | "global"
      | "news"
      | "contact"
      | "graph",
  ) => void;
}

export default function Archive({
  onBack,
  onOpenOverlay,
  isOverlayOpen,
  isDarkMode = false,
}: ArchiveProps) {
  useEffect(() => {
    let isGoingBack = false;
    let isActive = false;
    let scrollUpCount = 0;
    let resetTimer: ReturnType<typeof setTimeout>;

    // add small delay so trackpad inertia/bounce doesn't immediately send us back
    const timeout = setTimeout(() => {
      isActive = true;
    }, 500); // 500ms delay to ignore inertia

    const handleWheel = (e: WheelEvent) => {
      if (!isActive || isOverlayOpen) return;
      clearTimeout(resetTimer);
      if (e.deltaY < -4) {
        scrollUpCount += Math.abs(e.deltaY);
        // require a significant scroll up accumulation
        if (scrollUpCount > 60 && !isGoingBack) {
          isGoingBack = true;
          onBack();
        }
      } else if (e.deltaY > 4) {
        scrollUpCount = 0;
      }

      resetTimer = setTimeout(() => {
        scrollUpCount = 0;
      }, 150);
    };
    window.addEventListener("wheel", handleWheel);
    return () => {
      clearTimeout(timeout);
      clearTimeout(resetTimer);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [onBack, isOverlayOpen]);

  return (
    <motion.section
      className={`fixed inset-0 w-full h-full z-[200] flex overflow-hidden transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isDarkMode ? "bg-black" : "bg-white"
      }`}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)", pointerEvents: "none" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex h-full w-full overflow-hidden relative">
        <JellyfishArchive isDarkMode={isDarkMode} onOpenOverlay={onOpenOverlay} />
      </div>
    </motion.section>
  );
}
