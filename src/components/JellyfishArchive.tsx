import { motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { ARCHIVE_COLUMNS } from "../constants";

interface Particle {
  ox: number;
  oy: number;
  oz: number;
  x: number;
  y: number;
  tzz: number;
  vx: number;
  vy: number;
  type: string;
  size: number;
  u?: number;
  speed?: number;
  offset_r?: number;
  offset_theta?: number;
  spawnTime?: number;
}

const archiveButtonEnglish: Record<string, string> = {
  学院概况: "Overview",
  专业介绍: "Majors",
  教学团队: "Faculty",
  教学课程: "Curriculum",
  教学改革: "Teaching Reform",
  科研成果: "Research",
  具身智能设计: "Embodied AI Design",
  智能交互设计: "Interaction Design",
  智能穿戴设计: "Wearable Design",
  智能空间设计: "Spatial Design",
  查看更多: "View More",
  作品一览: "Works Archive",
  开始探索: "Explore",
};

export default function JellyfishArchive({
  onOpenOverlay,
  isDarkMode = false,
}: {
  onOpenOverlay: (overlay: any) => void;
  isDarkMode?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredIndexRef = useRef<number | null>(null);
  const themeRef = useRef({
    particleColor: isDarkMode ? "#ffffff" : "#0047FF",
    strandColor: isDarkMode ? "255, 255, 255" : "0, 71, 255",
  });

  const [hoveredCol, setHoveredCol] = useState<string | null>(null);

  useEffect(() => {
    themeRef.current = {
      particleColor: isDarkMode ? "#ffffff" : "#0047FF",
      strandColor: isDarkMode ? "255, 255, 255" : "0, 71, 255",
    };
  }, [isDarkMode]);

  // Position elements in a circle around the center
  const radius = 280; // Distance from center
  const numItems = ARCHIVE_COLUMNS.length;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = containerRef.current;
    if (!container) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    let particles: Particle[] = [];
    let strands: Particle[][] = [];

    const initParticles = () => {
      particles = [];
      strands = [];

      // 1. Create flowing ribbon strands (woven lines for infinity loop)
      const numStrands = 4; // Increased from 3 for richer strands
      const particlesPerStrand = 120; // High density continuous weaves
      for (let s = 0; s < numStrands; s++) {
        const strandArr: Particle[] = [];
        for (let i = 0; i < particlesPerStrand; i++) {
          const u = i / particlesPerStrand;
          const speed = 0.0004; // Consistent flow rate
          const offset_r = 6; // slightly wider tube structure
          const offset_theta = (s * Math.PI) / 2 + u * Math.PI * 6;

          const p: Particle = {
            ox: 0,
            oy: 0,
            oz: 0,
            x: 0,
            y: 0,
            tzz: 0,
            vx: 0,
            vy: 0,
            type: "strand",
            size: 1.4, // slightly larger strand size
            u,
            speed,
            offset_r,
            offset_theta,
            spawnTime: Math.random() * 800,
          };
          particles.push(p);
          strandArr.push(p);
        }
        strands.push(strandArr);
      }

      // 2. Create organic glowing stardust particles
      const numStardust = 950; // Richer, luminous premium style density
      for (let i = 0; i < numStardust; i++) {
        const u = Math.random();
        const speed = 0.0006 + Math.random() * 0.0012; // Natural drifting rate
        const offset_r = Math.random() < 0.25 ? Math.random() * 5 : 4 + Math.random() * 20;
        const offset_theta = Math.random() * Math.PI * 2;

        const p: Particle = {
          ox: 0,
          oy: 0,
          oz: 0,
          x: 0,
          y: 0,
          tzz: 0,
          vx: 0,
          vy: 0,
          type: "stardust",
          size: Math.random() * 2.2 + 0.6, // Richer visual profile
          u,
          speed,
          offset_r,
          offset_theta,
          spawnTime: Math.random() * 1200,
        };
        particles.push(p);
      }
    };
    initParticles();

    // Set initial canvas positions instantly
    const initPositionsRange = () => {
      particles.forEach((p) => {
        const tValue = (p.u || 0) * Math.PI * 2;
        // Large, elegant Infinity loop
        const A = 220;
        const B = 90;
        const C = 75;

        const denom = 1 + Math.sin(tValue) * Math.sin(tValue);
        const xc = (A * Math.cos(tValue)) / denom;
        const yc = (B * Math.sin(tValue) * Math.cos(tValue)) / denom;
        const zc = C * Math.sin(2 * tValue);

        const twistAngle = (p.offset_theta || 0) + tValue * 4;
        const x_off = (p.offset_r || 0) * Math.cos(twistAngle);
        const y_off = (p.offset_r || 0) * Math.sin(twistAngle);
        const z_off = (p.offset_r || 0) * Math.sin(twistAngle * 0.5);

        const target_ox = xc + x_off;
        const target_oy = yc + y_off;
        const target_oz = zc + z_off;

        const angleX0 = -0.15;
        const angleY0 = 0;
        const angleZ0 = 0.1;

        const cosY = Math.cos(angleY0);
        const sinY = Math.sin(angleY0);
        const cosX = Math.cos(angleX0);
        const sinX = Math.sin(angleX0);
        const cosZ = Math.cos(angleZ0);
        const sinZ = Math.sin(angleZ0);

        const tx = target_ox * cosY - target_oz * sinY;
        const tz = target_ox * sinY + target_oz * cosY;
        const ty = target_oy * cosX - tz * sinX;

        const ftx = tx * cosZ - ty * sinZ;
        const fty = tx * sinZ + ty * cosZ;

        p.x = width / 2 + ftx;
        p.y = height / 2 + fty;
      });
    };
    initPositionsRange();

    let jx = width / 2;
    let jy = height / 2;

    let hoverFactor = 0; // 0 to 1 for smooth transitions
    let hoverX = 0;
    let hoverY = 0;

    const mouse = { x: -1000, y: -1000, isHovering: false };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.isHovering = true;
    };
    const handleMouseLeave = () => {
      mouse.isHovering = false;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 16.666;
      ctx.clearRect(0, 0, width, height);

      jx = width / 2;
      jy = height / 2;

      const T = time * 0.0015; // Ambient spin time tracking
      const angleX = -0.15;
      const angleY = T * 0.12; // Beautiful elegant vertical axis rotation
      const angleZ = 0.08; // Serene tilt angle

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      // Smooth transition factor
      const isHoveringCol = hoveredIndexRef.current !== null;
      hoverFactor += ((isHoveringCol ? 1.0 : 0.0) - hoverFactor) * 0.04;

      if (isHoveringCol) {
        const angle = (hoveredIndexRef.current! / numItems) * Math.PI * 2 - Math.PI / 2;
        const target_hx = Math.cos(angle) * radius;
        const target_hy = Math.sin(angle) * radius;
        hoverX += (target_hx - hoverX) * 0.04; // soft movement transition
        hoverY += (target_hy - hoverY) * 0.04;
      } else {
        hoverX += (0 - hoverX) * 0.04;
        hoverY += (0 - hoverY) * 0.04;
      }

      particles.forEach((p, pIdx) => {
        p.u = ((p.u || 0) + (p.speed || 0.0005)) % 1; // Ambient loop velocity
        const tValue = p.u * Math.PI * 2;

        // Base shape coordinates (enlarged elegant size)
        const A = 215;
        const B = 88;
        const C = 70;

        const denom = 1 + Math.sin(tValue) * Math.sin(tValue);
        const xc = (A * Math.cos(tValue)) / denom;
        const yc = (B * Math.sin(tValue) * Math.cos(tValue)) / denom;
        const zc = C * Math.sin(2 * tValue);

        const twistAngle = (p.offset_theta || 0) + tValue * 4;
        const x_off = (p.offset_r || 0) * Math.cos(twistAngle);
        const y_off = (p.offset_r || 0) * Math.sin(twistAngle);
        const z_off = (p.offset_r || 0) * Math.sin(twistAngle * 0.5);

        const target_ox = xc + x_off;
        const target_oy = yc + y_off;
        const target_oz = zc + z_off;

        const tx = target_ox * cosY - target_oz * sinY;
        const tz = target_ox * sinY + target_oz * cosY;
        const ty = target_oy * cosX - tz * sinX;
        const tzz = target_oy * sinX + tz * cosX;

        const ftx = tx * cosZ - ty * sinZ;
        const fty = tx * sinZ + ty * cosZ;

        p.tzz = tzz;

        // Calculate original center coordinates
        const final_target_x = jx + ftx;
        const final_target_y = jy + fty;

        // Decoupled slow revolving orbit for hovered menu item
        const swarmTime = time * 0.0006;
        const orbitAngle = (pIdx / particles.length) * Math.PI * 2 + swarmTime * 0.06;

        // Calm vibration noise
        const radiusNoise = Math.sin(pIdx * 0.45) * 3 + Math.cos(pIdx * 1.5) * 1.0;
        // Tight orbit envelope
        const miniRadius = 40 + (p.offset_r || 0) * 1.0 + radiusNoise;

        const swarm_target_x = jx + hoverX + Math.cos(orbitAngle) * miniRadius;
        const swarm_target_y = jy + hoverY + Math.sin(orbitAngle) * miniRadius;

        // Interpolate between center infinity loop and the option spin orbit
        const target_x = final_target_x + (swarm_target_x - final_target_x) * hoverFactor;
        const target_y = final_target_y + (swarm_target_y - final_target_y) * hoverFactor;

        // Mouse interaction (gentle, dampened push)
        if (mouse.isHovering) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 150 * 150 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (150 - dist) / 150;
            p.vx += (dx / dist) * force * 3.0;
            p.vy += (dy / dist) * force * 3.0;
          }
        }

        // NO BOUNCE CRITICAL DAMPING:
        // Decelerates smoothly back home without overshooting or bouncing!
        p.vx += (target_x - p.x) * 0.015;
        p.vy += (target_y - p.y) * 0.015;
        p.vx *= 0.72;
        p.vy *= 0.72;

        p.x += p.vx;
        p.y += p.vy;
      });

      const spawnAlpha = Math.min(1, time / 1500);

      particles.sort((a, b) => a.tzz - b.tzz);
      const { particleColor, strandColor } = themeRef.current;

      // Render ribbon strands
      strands.forEach((strandParticles, sIdx) => {
        ctx.beginPath();
        let first = true;

        // Blue stroke matching theme (increased base opacity to 0.22, making the loop significantly more obvious!)
        ctx.strokeStyle = `rgba(${strandColor}, ${
          (0.22 + Math.sin(T * 0.5 + sIdx) * 0.04) * (1 - hoverFactor * 0.5)
        })`;
        ctx.lineWidth = 1.6; // slightly thicker strands

        for (let i = 0; i < strandParticles.length; i++) {
          const p = strandParticles[i];
          if (p.spawnTime !== undefined && time < p.spawnTime) continue;

          if (first) {
            ctx.moveTo(p.x, p.y);
            first = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.globalAlpha = 1.0;
        ctx.stroke();
      });

      // Render stardust particles
      particles.forEach((p) => {
        if (p.spawnTime !== undefined && time < p.spawnTime) return;

        let depthFactor = 0.35 + ((p.tzz + 100) / 200) * 0.65;
        depthFactor = Math.max(0.1, Math.min(1.2, depthFactor));

        const spawnAlphaVal = Math.min(1, Math.max(0, (time - p.spawnTime!) / 1500));

        // Increased base opacity factor to 0.88 for richer definition and brightness
        ctx.globalAlpha = 0.88 * depthFactor * spawnAlphaVal * spawnAlpha;

        let s = p.size * depthFactor * (0.6 + 0.4 * spawnAlphaVal);

        if (hoverFactor > 0.1) {
          ctx.fillStyle = particleColor;
          ctx.globalAlpha = (0.85 + 0.15 * hoverFactor) * depthFactor * spawnAlphaVal;
          s *= 0.95 + hoverFactor * 0.1;
        } else {
          ctx.fillStyle = particleColor;
        }

        if (s >= 0.2) {
          ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [numItems]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isDarkMode ? "bg-black" : "bg-white"
      }`}
      ref={containerRef}
    >
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full animate-fade-in ${
          isDarkMode ? "" : "mix-blend-multiply"
        }`}
      />

      {/* Circular Menu */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        {ARCHIVE_COLUMNS.map((col, idx) => {
          const angle = (idx / numItems) * Math.PI * 2 - Math.PI / 2; // start from top
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isHovered = hoveredCol === col.id;

          return (
            <motion.div
              key={col.id}
              className="absolute flex flex-col items-center pointer-events-auto"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                x: "-50%",
                y: "-50%",
              }}
              onMouseEnter={() => {
                setHoveredCol(col.id);
                hoveredIndexRef.current = idx;
              }}
              onMouseLeave={() => {
                setHoveredCol(null);
                hoveredIndexRef.current = null;
              }}
              initial={{ opacity: 0, scale: 0.5, y: "-30%" }}
              animate={{ opacity: 1, scale: 1, y: "-50%" }}
              transition={{
                duration: 0.8,
                delay: 0.5 + idx * 0.1,
                ease: "easeOut",
              }}
            >
              <motion.div
                className={`flex flex-col items-center cursor-pointer transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isDarkMode ? "hover:text-white" : "hover:text-[#0047ff]"
                }`}
                animate={{ scale: isHovered ? 1.05 : 1 }}
              >
                {!isDarkMode && (
                  <span className="font-bold text-xs tracking-widest mb-1 text-black/60 transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    {col.labelZh}
                  </span>
                )}
                <span
                  className={`font-black tracking-widest text-lg md:text-2xl uppercase select-none transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isDarkMode ? "text-white" : "text-black"
                  }`}
                >
                  {col.labelEn}
                </span>
              </motion.div>

              {/* Sub titles appear on hover */}
              <motion.div
                className="absolute top-[100%] pt-4 flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -10 }}
                transition={{ duration: 0.2 }}
                style={{ pointerEvents: isHovered ? "auto" : "none" }}
              >
                {col.buttons.map((btn, i) => (
                  <button
                    key={i}
                    onClick={() => onOpenOverlay(btn.action)}
                    className={`text-xs md:text-sm font-medium whitespace-nowrap px-4 py-1.5 border rounded-full transition-all duration-300 ${
                      isDarkMode
                        ? "text-white/75 hover:text-white hover:border-white/55 border-white/25 bg-black hover:bg-white/10"
                        : "text-black/70 hover:text-black hover:border-black/50 border-black/20 bg-white hover:bg-black/5"
                    }`}
                  >
                    {isDarkMode ? archiveButtonEnglish[btn.label] || btn.label : btn.label}
                  </button>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
