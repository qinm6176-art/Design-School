import { motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface HeroProps {
  onEnter: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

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

export default function Hero({ onEnter, isDarkMode, onToggleTheme }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isScatteringRef = useRef(false);
  const themeRef = useRef({
    particleColor: isDarkMode ? "#ffffff" : "#0047FF",
    strandColor: isDarkMode ? "255, 255, 255" : "0, 71, 255",
  });
  const [isScattering, setIsScattering] = useState(false);
  const navItems = isDarkMode
    ? ["Home", "Social Service", "Party Work", "Admissions", "About Us"]
    : ["首页", "社会服务", "党群工作", "招生信息", "关于我们"];
  const schoolName = isDarkMode ? "ECNU Design School" : "华东师范大学设计学院";

  useEffect(() => {
    themeRef.current = {
      particleColor: isDarkMode ? "#ffffff" : "#0047FF",
      strandColor: isDarkMode ? "255, 255, 255" : "0, 71, 255",
    };
  }, [isDarkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles: Particle[] = [];
    let strands: Particle[][] = [];

    const initParticles = () => {
      particles = [];
      strands = [];

      // 1. Create flowing ribbon strands (woven lines)
      const numStrands = 4;
      const particlesPerStrand = 280;
      for (let s = 0; s < numStrands; s++) {
        const strandArr: Particle[] = [];
        for (let i = 0; i < particlesPerStrand; i++) {
          const u = i / particlesPerStrand;
          const speed = 0.0004; // uniform continuous flow
          const offset_r = 10; // tight tube structure
          // helical phase offset
          const offset_theta = (s * Math.PI) / 2 + u * Math.PI * 10;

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
            size: 1.5,
            u,
            speed,
            offset_r,
            offset_theta,
            spawnTime: Math.random() * 2000,
          };
          particles.push(p);
          strandArr.push(p);
        }
        strands.push(strandArr);
      }

      // 2. Create organic glowing stardust particles
      const numStardust = 2000;
      for (let i = 0; i < numStardust; i++) {
        const u = Math.random();
        const speed = 0.0006 + Math.random() * 0.0012; // variable flowing rates
        // distance from core axis
        const offset_r = Math.random() < 0.2 ? Math.random() * 6 : 5 + Math.random() * 22;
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
          size: Math.random() * 2.2 + 0.6,
          u,
          speed,
          offset_r,
          offset_theta,
          spawnTime: Math.random() * 3000,
        };
        particles.push(p);
      }
    };
    initParticles();

    // Set initial canvas positions instantly to avoid centering dispersion jump
    const initPositionsRange = () => {
      particles.forEach((p) => {
        const tValue = (p.u || 0) * Math.PI * 2;
        const A = 490;
        const B = 200;
        const C = 160;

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

        // Static rotation at Time = 0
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

    const mouse = { x: -1000, y: -1000, isHovering: false };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isHovering = true;
    };
    const handleMouseLeave = () => {
      mouse.isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 16.666;
      ctx.clearRect(0, 0, width, height);

      jx = width / 2;
      jy = height / 2;

      const T = time * 0.0015;

      const angleX = -0.15; // slight forward tilt
      const angleY = T * 0.12; // slow elegant spin around vertical axis
      const angleZ = 0.08;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      particles.forEach((p) => {
        // Increment coordinate values along the mathematical loop
        p.u = ((p.u || 0) + (p.speed || 0.0005)) % 1;
        const tValue = p.u * Math.PI * 2;

        const A = 480;
        const B = 195;
        const C = 150;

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

        // Rotate Y
        const tx = target_ox * cosY - target_oz * sinY;
        const tz = target_ox * sinY + target_oz * cosY;

        // Rotate X
        const ty = target_oy * cosX - tz * sinX;
        const tzz = target_oy * sinX + tz * cosX;

        // Rotate Z
        const ftx = tx * cosZ - ty * sinZ;
        const fty = tx * sinZ + ty * cosZ;

        p.tzz = tzz;

        const final_target_x = jx + ftx;
        const final_target_y = jy + fty;

        // Mouse interaction (repulsion)
        if (mouse.isHovering) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 380 * 380 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (380 - dist) / 380;
            p.vx += (dx / dist) * force * 11.0;
            p.vy += (dy / dist) * force * 11.0;
          }
        }

        // Dispersion of particles upon scrolling down or entering
        if (isScatteringRef.current) {
          let dx = p.x - jx;
          let dy = p.y - jy;
          let dist = Math.hypot(dx, dy);
          if (dist < 1) dist = 1;
          p.vx += (dx / dist) * 16.0;
          p.vy += (dy / dist) * 16.0;
          p.vx *= 0.99;
          p.vy *= 0.99;

          // Introduce elegant spinning vortex
          p.vx += (dy / dist) * 2.5;
          p.vy -= (dx / dist) * 2.5;
        } else {
          p.vx += (final_target_x - p.x) * 0.055;
          p.vy += (final_target_y - p.y) * 0.055;
          p.vx *= 0.85;
          p.vy *= 0.85;
        }

        p.x += p.vx;
        p.y += p.vy;
      });

      // Z-depth order sorting
      particles.sort((a, b) => a.tzz - b.tzz);
      const { particleColor, strandColor } = themeRef.current;

      // Render wireframe strands first
      strands.forEach((strandParticles, sIdx) => {
        ctx.beginPath();
        let first = true;

        // Increased opacity from 0.16 to 0.28 and line width adjusted to 1.4 for delicate, elegant lines
        ctx.strokeStyle = `rgba(${strandColor}, ${0.28 + Math.sin(T * 0.5 + sIdx) * 0.06})`;
        ctx.lineWidth = 1.4;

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

        let depthFactor = 0.35 + ((p.tzz + 150) / 300) * 0.65;
        depthFactor = Math.max(0.1, Math.min(1.2, depthFactor));

        const spawnAlpha = Math.min(1, Math.max(0, (time - p.spawnTime!) / 2000));
        // Increased base opacity factor from 0.6 to 0.85 for a richer glow feel
        ctx.globalAlpha = 0.85 * depthFactor * spawnAlpha;

        const s = p.size * depthFactor * (0.6 + 0.4 * spawnAlpha);
        ctx.fillStyle = particleColor;
        if (s >= 0.2) {
          ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    let isActive = false;
    let scrollDownCount = 0;
    let resetTimer: ReturnType<typeof setTimeout>;
    const timeout = setTimeout(() => {
      isActive = true;
    }, 400);

    const handleWheel = (e: WheelEvent) => {
      if (!isActive) return;
      clearTimeout(resetTimer);
      if (e.deltaY > 4) {
        scrollDownCount += e.deltaY;
        if (scrollDownCount > 60 && !isScatteringRef.current) {
          isScatteringRef.current = true;
          setIsScattering(true);
          setTimeout(() => {
            onEnter();
          }, 400);
        }
      } else if (e.deltaY < -4) {
        scrollDownCount = 0;
      }
      resetTimer = setTimeout(() => {
        scrollDownCount = 0;
      }, 150);
    };
    window.addEventListener("wheel", handleWheel);

    return () => {
      clearTimeout(resetTimer);
      clearTimeout(timeout);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [onEnter]);

  const handleEnter = () => {
    if (isScatteringRef.current) return;
    isScatteringRef.current = true;
    setIsScattering(true);
    setTimeout(() => {
      onEnter();
    }, 400);
  };

  return (
    <motion.section
      className={`fixed inset-0 w-full h-full z-[100] overflow-hidden transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isDarkMode ? "bg-black" : "bg-white"
      }`}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{
        opacity: 0,
        scale: 0.95,
        filter: "blur(10px)",
        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
      }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      <motion.div
        className={`absolute inset-0 pointer-events-none p-6 md:p-12 flex flex-col justify-between font-sans z-10 transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDarkMode ? "text-white" : "text-black"
        }`}
        animate={{
          scale: isScattering ? 1.5 : 1,
          opacity: isScattering ? 0 : 1,
          filter: isScattering ? "blur(20px)" : "blur(0px)",
        }}
        transition={{ duration: 0.4, ease: "easeIn" }}
      >
        {/* TOP LAYOUT */}
        <div className="flex justify-between items-start md:items-center w-full">
          <div className="flex items-center">
            <img
              src="/微信图片_20260513222911_1570_111.png"
              alt="ECNU Design School Logo"
              className={`h-8 md:h-12 object-contain transition-[filter] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isDarkMode ? "invert" : ""}`}
            />
          </div>

          <div
            className={`hidden md:flex items-center gap-12 text-sm font-medium absolute left-1/2 -translate-x-1/2 transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isDarkMode ? "text-white/70" : "text-gray-600"
            }`}
          >
            {navItems.map((item) => (
              <span key={item} className="hover:opacity-100 cursor-pointer pointer-events-auto transition-opacity">
                {item}
              </span>
            ))}
          </div>

          <div className="pointer-events-auto hidden md:flex items-center">
            <button
              className={`px-5 py-2.5 rounded-full font-bold transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] text-sm ${
                isDarkMode ? "bg-white text-black hover:bg-white/85" : "bg-black text-white hover:bg-gray-800"
              }`}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggleTheme();
              }}
            >
              中/En
            </button>
          </div>
        </div>

        {/* CENTER TEXT */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-full max-w-3xl flex flex-col px-8 md:px-0">
            <div className="flex flex-col text-5xl md:text-[5.5rem] font-bold tracking-tighter leading-[0.9] text-left w-fit">
              <span>ECNU</span>
              <span className="self-end mr-1 md:mr-3">&amp;</span>
            </div>

            <div className="flex flex-col text-right text-5xl md:text-[5rem] font-bold tracking-tighter leading-[0.9] mt-2 md:mt-4 translate-x-4 md:translate-x-12">
              <span>DESIGN</span>
              <span>SCHOOL</span>
            </div>
          </div>
        </div>

        {/* BOTTOM LAYOUT */}
        <div className="flex justify-between items-end w-full">
          <div
            className={`flex items-start gap-3 md:gap-6 max-w-[200px] md:max-w-xs transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isDarkMode ? "text-white/55" : "text-gray-500"
            }`}
          >
            <div className="mt-1 flex-shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d="M4 14v6h6" />
                <path d="M20 10V4h-6" />
                <path d="M14 10l6-6" />
                <path d="M4 20l6-6" />
              </svg>
            </div>
            <p className="text-[10px] md:text-xs font-medium leading-[1.6]">
              It can be used in banner designs related to technology and 3D rendering, and supports scaling to any size
              without losing clarity.
            </p>
          </div>

          <div className="pointer-events-auto pb-1 flex flex-col items-end gap-1">
            <button
              className={`text-xs hover:underline transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] tracking-wide uppercase ${
                isDarkMode ? "text-white/55 hover:text-white" : "text-gray-400 hover:text-black"
              }`}
            >
              Contact Us
            </button>
            <span className="text-xs md:text-sm font-bold tracking-widest text-right">
              {schoolName}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
