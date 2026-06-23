import React, { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import Hero from "./components/Hero";
import Archive from "./components/Archive";

const AboutOverlay = lazy(() => import("./components/AboutOverlay"));
const ContactOverlay = lazy(() => import("./components/ContactOverlay"));
const GalleryOverlay = lazy(() => import("./components/GalleryOverlay"));
const GlobalOverlay = lazy(() => import("./components/GlobalOverlay"));
const GraphOverlay = lazy(() => import("./components/GraphOverlay"));
const MajorsOverlay = lazy(() => import("./components/MajorsOverlay"));
const NewsOverlay = lazy(() => import("./components/NewsOverlay"));
const ResearchOverlay = lazy(() => import("./components/ResearchOverlay"));
const ServiceOverlay = lazy(() => import("./components/ServiceOverlay"));
const TeachingOverlay = lazy(() => import("./components/TeachingOverlay"));

type ViewState = "hero" | "archive";
type OverlayState =
  | "none"
  | "majors"
  | "gallery"
  | "about"
  | "teaching"
  | "research"
  | "service"
  | "global"
  | "news"
  | "contact"
  | "graph";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>("hero");
  const [activeOverlay, setActiveOverlay] = useState<OverlayState>("none");
  const [isDarkHome, setIsDarkHome] = useState(false);
  const isHomeSurfaceDark = isDarkHome && activeOverlay === "none";

  useEffect(() => {
    document.documentElement.classList.toggle("home-dark-cursor", isHomeSurfaceDark);

    return () => {
      document.documentElement.classList.remove("home-dark-cursor");
    };
  }, [isHomeSurfaceDark]);

  return (
    <div
      className={`w-full h-screen overflow-hidden font-sans antialiased selection:bg-brand-blue selection:text-white relative transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isHomeSurfaceDark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <AnimatePresence>
        {currentView === "hero" && (
          <Hero
            isDarkMode={isDarkHome}
            onToggleTheme={() => setIsDarkHome((value) => !value)}
            onEnter={() => {
              setCurrentView("archive");
            }}
          />
        )}

        {currentView === "archive" && (
          <Archive
            isDarkMode={isDarkHome}
            onBack={() => setCurrentView("hero")}
            onOpenOverlay={(overlay) => setActiveOverlay(overlay)}
            isOverlayOpen={activeOverlay !== "none"}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        <Suspense fallback={null}>
          {activeOverlay === "gallery" && (
            <GalleryOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "majors" && (
            <MajorsOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "about" && (
            <AboutOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "teaching" && (
            <TeachingOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "research" && (
            <ResearchOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "service" && (
            <ServiceOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "global" && (
            <GlobalOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "news" && (
            <NewsOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "contact" && (
            <ContactOverlay onClose={() => setActiveOverlay("none")} />
          )}
          {activeOverlay === "graph" && (
            <GraphOverlay onClose={() => setActiveOverlay("none")} />
          )}
        </Suspense>
      </AnimatePresence>
    </div>
  );
}
