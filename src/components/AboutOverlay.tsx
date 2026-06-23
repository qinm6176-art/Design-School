import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { asset } from "../utils/assets";

interface AboutOverlayProps {
  onClose: () => void;
}

type AboutItem = {
  title: string;
  kicker: string;
  body: string;
  image: string;
};

const BLUE = "#0A33FF";

const aboutItems: AboutItem[] = [
  {
    title: "学院简介",
    kicker: "School Profile",
    body: "华东师范大学设计学院以设计教育、创新研究与社会实践为核心，构建面向未来的跨学科设计生态。",
    image: asset("images/yearbook/work-02.jpg"),
  },
  {
    title: "学科建设",
    kicker: "Discipline",
    body: "学院围绕视觉传达、产品设计、环境设计、公共艺术等方向，形成研究、教学与产业协同的学科结构。",
    image: asset("images/about/discipline-archive.jpg"),
  },
  {
    title: "教学体系",
    kicker: "Curriculum",
    body: "通过基础训练、专题工作坊、真实项目和毕业设计，建立从方法认知到综合实践的渐进式教学路径。",
    image: asset("images/about/curriculum-library.jpg"),
  },
  {
    title: "师资力量",
    kicker: "Faculty",
    body: "教师团队兼具学术研究、设计实践和行业经验，持续推动设计教育与社会议题之间的连接。",
    image: asset("images/about/faculty-team.png"),
  },
  {
    title: "国际交流",
    kicker: "Global",
    body: "学院通过国际合作课程、联合工作坊与学术交流，拓展学生的跨文化视野和全球设计语境。",
    image: asset("images/yearbook/work-23.jpg"),
  },
  {
    title: "社会服务",
    kicker: "Social Service",
    body: "面向城市更新、公共文化、产业创新与社区实践，学院以设计方法回应真实社会需求。",
    image: asset("images/about/social-service-isometric.jpg"),
  },
  {
    title: "研究方向",
    kicker: "Research",
    body: "研究关注智能设计、可持续系统、公共艺术、空间叙事与设计方法论，持续形成开放的学术档案。",
    image: asset("images/yearbook/work-31.jpg"),
  },
  {
    title: "设计实践",
    kicker: "Practice",
    body: "从课程实验到展览现场，学生在材料、图像、空间和交互之间建立自己的设计语言与判断力。",
    image: asset("images/yearbook/work-34.jpg"),
  },
];

const wrapIndex = (value: number, length: number) => ((value % length) + length) % length;

const shortestOffset = (index: number, activeIndex: number, length: number) => {
  const raw = index - activeIndex;
  const half = Math.floor(length / 2);
  if (raw > half) return raw - length;
  if (raw < -half) return raw + length;
  return raw;
};

function getTrackPoint(
  offset: number,
  side: "left" | "right",
  viewport: { width: number; height: number },
) {
  const distance = Math.abs(offset);
  const step = side === "left" ? 25 : 22;
  const activeAngle = side === "left" ? 0 : 180;
  const angle = (activeAngle + offset * step) * (Math.PI / 180);
  const radius = side === "left" ? viewport.width * 0.4 : viewport.width * 0.4;
  const centerX = side === "left" ? -viewport.width * 0.345 : viewport.width * 1.18;
  const centerY = side === "left" ? 98 + (viewport.height - 98) * 0.43 : viewport.height * 0.43;
  const x = centerX + Math.cos(angle) * radius;
  const y = centerY + Math.sin(angle) * radius;

  return {
    x,
    y,
    rotation: side === "left" ? offset * 13 : offset * -9,
    scale: Math.max(0.48, 1.04 - distance * 0.14),
    opacity: Math.max(0.08, 1 - distance * 0.24),
    zIndex: 100 - distance,
  };
}

export default function AboutOverlay({ onClose }: AboutOverlayProps) {
  const rootRef = useRef<HTMLElement>(null);
  const textRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const imageRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lockRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = aboutItems[activeIndex];

  const viewport = useMemo(
    () => ({
      width: typeof window === "undefined" ? 1440 : window.innerWidth,
      height: typeof window === "undefined" ? 810 : window.innerHeight,
    }),
    [activeIndex],
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduceMotion ? 0 : 0.95;

    textRefs.current.forEach((node, index) => {
      if (!node) return;
      const offset = shortestOffset(index, activeIndex, aboutItems.length);
      const point = getTrackPoint(offset, "left", viewport);
      const isActive = offset === 0;

      gsap.to(node, {
        x: point.x,
        y: point.y,
        rotation: point.rotation,
        scale: point.scale,
        autoAlpha: point.opacity,
        color: isActive ? "#111111" : "rgba(17, 24, 39, 0.38)",
        duration,
        ease: "power3.inOut",
        overwrite: "auto",
      });
      node.style.zIndex = String(point.zIndex);
    });

    imageRefs.current.forEach((node, index) => {
      if (!node) return;
      const offset = shortestOffset(index, activeIndex, aboutItems.length);
      const point = getTrackPoint(offset, "right", viewport);
      const isActive = offset === 0;

      gsap.to(node, {
        x: point.x,
        y: point.y,
        rotation: point.rotation,
        scale: isActive ? 1.55 : point.scale * 0.66,
        autoAlpha: isActive ? 1 : point.opacity * 0.42,
        filter: isActive ? "grayscale(0%) contrast(1.02) brightness(1)" : "grayscale(18%) contrast(0.9) brightness(1.08)",
        duration,
        ease: "power3.inOut",
        overwrite: "auto",
      });
      node.style.zIndex = String(point.zIndex);
    });

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reduceMotion ? 0 : 0.55, ease: "expo.out", overwrite: "auto" },
      );
    }

    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { y: 8, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          delay: reduceMotion ? 0 : 0.16,
          duration: reduceMotion ? 0 : 0.42,
          ease: "power3.out",
          overwrite: "auto",
        },
      );
    }
  }, [activeIndex, viewport]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (lockRef.current || Math.abs(event.deltaY) < 8) return;

      lockRef.current = true;
      setActiveIndex((current) => wrapIndex(current + (event.deltaY > 0 ? 1 : -1), aboutItems.length));

      window.setTimeout(() => {
        lockRef.current = false;
      }, 980);
    };

    root.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      root.removeEventListener("wheel", handleWheel);
      gsap.killTweensOf([contentRef.current, buttonRef.current, ...textRefs.current, ...imageRefs.current]);
    };
  }, []);

  return (
    <motion.section
      ref={rootRef}
      className="fixed inset-0 z-[5000] min-h-[100dvh] overflow-hidden bg-[#F7F7F5] text-black"
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: "0%", opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ duration: 0.82, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="absolute left-0 top-0 z-[5200] flex w-full flex-col bg-white">
        <div className="flex h-14 items-center justify-between border-b border-gray-100 px-4 md:px-8">
          <div className="flex items-center gap-6">
            <button
              onClick={onClose}
              className="flex cursor-pointer items-center gap-2 transition-opacity hover:opacity-60"
              aria-label="返回"
            >
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <span className="text-xl font-extrabold uppercase tracking-tight">ECNU.DESIGN</span>
            <span className="ml-4 hidden cursor-pointer text-sm text-gray-500 hover:text-black md:inline">
              About
            </span>
          </div>
          <div className="hidden items-center gap-6 text-[13px] font-medium tracking-[0.05em] text-gray-800 md:flex">
            {aboutItems.slice(0, 5).map((item, index) => (
              <button
                key={item.title}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer transition-colors ${
                  activeIndex === index ? "text-[#0041ff]" : "hover:text-[#0041ff]"
                }`}
                style={{ fontFamily: "'Google Sans', sans-serif" }}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div className="w-full bg-[#0041ff] px-4 py-2.5 md:px-8">
          <span className="text-xs font-medium tracking-wide text-white">
            About / School Profile Overview
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[132px] z-20 -translate-x-1/2 text-center">
        <p className="text-[13px] font-black uppercase tracking-[-0.03em] text-black/18 md:text-[46px]">
          About
        </p>
        <p className="-mt-2 hidden text-[11px] font-bold uppercase tracking-[0.24em] text-black/22 md:block">
          School Profile
        </p>
      </div>

      <div className="absolute inset-0 z-[230]">
        {aboutItems.map((item, index) => (
          <button
            key={item.title}
            ref={(node) => {
              textRefs.current[index] = node;
            }}
            onClick={() => setActiveIndex(index)}
            className="absolute left-0 top-0 flex origin-center -translate-x-1/2 -translate-y-1/2 flex-col whitespace-nowrap text-left font-black text-black/40 will-change-transform"
            style={{ transform: "translate(-50%, -50%)" }}
          >
            <span className="mb-6 w-fit bg-[#0A33FF] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.02em] text-white">
              {item.kicker}.
            </span>
            <span className="text-[24px] font-black uppercase leading-[0.94] tracking-[-0.04em] md:text-[36px]">
              {item.kicker}
            </span>
            <span className="mt-2.5 text-[17px] leading-none tracking-[-0.04em] md:text-[20px]">
              {item.title}
            </span>
          </button>
        ))}
      </div>

      <main className="absolute left-[49%] top-[calc(50%+46px)] z-[180] grid w-[min(940px,65vw)] -translate-x-1/2 -translate-y-1/2 grid-cols-[minmax(0,1fr)_150px] border-y border-black/75 bg-[#F7F7F5]/90 backdrop-blur-sm">
        <div className="pointer-events-none absolute -left-14 -top-px h-px w-14 bg-black/45" />
        <div className="pointer-events-none absolute -bottom-px -left-14 h-px w-14 bg-black/45" />
        <div ref={contentRef} className="grid min-h-[188px] grid-cols-[132px_minmax(0,1fr)] grid-rows-[auto_1fr_auto]">
          <p className="col-start-1 row-start-1 row-span-3 border-r border-black/15 px-5 pt-8 text-[10px] font-medium uppercase tracking-[0.08em] text-black/45">
            {activeItem.kicker}
          </p>
          <p className="col-start-2 row-start-1 row-span-2 max-w-[62ch] pl-28 pr-8 pt-8 text-[15px] font-bold leading-[1.72] text-black/72">
            {activeItem.body}
          </p>
          <button
            ref={buttonRef}
            className="col-start-2 row-start-3 mb-8 ml-28 w-fit bg-[#0A33FF] px-5 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-black"
          >
            查看详情
          </button>
        </div>
        <div className="relative min-h-[188px] border-l border-black/15">
          <div className="absolute left-6 top-1/2 h-px w-[72%] bg-black/25" />
          <p className="absolute bottom-6 right-6 text-right text-[9px] font-black uppercase tracking-[0.26em] text-black/22">
            Image Archive
          </p>
        </div>
      </main>

      <div className="absolute inset-0 z-[210]">
        {aboutItems.map((item, index) => (
          <button
            key={item.image}
            ref={(node) => {
              imageRefs.current[index] = node;
            }}
            onClick={() => setActiveIndex(index)}
            className="absolute left-0 top-0 h-[164px] w-[164px] origin-center -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[#F7F7F5] will-change-transform md:h-[220px] md:w-[220px]"
            style={{ transform: "translate(-50%, -50%)" }}
          >
            <img
              src={item.image}
              alt={item.title}
              decoding="async"
              draggable={false}
              className="h-full w-full bg-[#F7F7F5] object-cover"
            />
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center">
        <div className="mx-auto mb-2 h-8 w-px bg-black/15" />
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-black/28">
          Mouse wheel navigates profile archive
        </p>
      </div>

      <div className="pointer-events-none absolute right-8 top-1/2 z-20 -translate-y-1/2 rotate-90 text-[12px] font-black uppercase tracking-[0.34em] text-black/24">
        Catalogue
      </div>
    </motion.section>
  );
}
