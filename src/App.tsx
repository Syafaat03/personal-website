import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { GameMenu } from "./components/GameMenu";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { ContactSection } from "./components/ContactSection";
import { ResumeModal } from "./components/ResumeModal";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { parseHash, pageHash, type PageId } from "./pages";

/**
 * True page navigation (game-style screens, not one long scroll):
 * only the selected page is rendered. Menu clicks spin the gear first
 * (GameMenu), then this component plays the leave transition, swaps the
 * page via the hash (#/about, ...), and the new page enters. Hash
 * routing keeps deep links, refresh, and the browser back button working.
 * When motion is paused or reduced, the swap is instant with no spin.
 */
export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [page, setPage] = useState<PageId>(() => parseHash());
  const [phase, setPhase] = useState<"enter" | "leaving">("enter");
  const pageRef = useRef<PageId>(page);
  const navTimer = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  // Re-run scroll-reveal for every new page: each page mounts fresh
  // .reveal elements that the mount-once hook would never see.
  useScrollReveal(page);

  // R-39: the two endless animations (hero gradient drift, badge float) get
  // a pause control; prefers-reduced-motion is handled in CSS as well.
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", motionPaused);
  }, [motionPaused]);

  // Hash changes (back/forward buttons, deep links, manual edits) swap
  // the page. navigate() below changes the hash, so this is the single
  // place a page actually changes.
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      if (next === pageRef.current) {
        return;
      }
      pageRef.current = next;
      setPage(next);
      setPhase("enter");
      window.scrollTo(0, 0);
      // Focus the new page so screen-reader and keyboard users land on it.
      window.requestAnimationFrame(() => {
        mainRef.current?.focus();
      });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (navTimer.current !== null) {
        window.clearTimeout(navTimer.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (target: PageId) => {
      if (target === pageRef.current) {
        window.scrollTo(0, 0);
        return;
      }
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (motionPaused || reduced) {
        // Motion off: instant swap, no gear wait, no transition.
        window.location.hash = pageHash(target);
        return;
      }
      // Gear spins first (GameMenu, ~320ms), then the hash swaps the page.
      setPhase("leaving");
      if (navTimer.current !== null) {
        window.clearTimeout(navTimer.current);
      }
      navTimer.current = window.setTimeout(() => {
        window.location.hash = pageHash(target);
      }, 340);
    },
    [motionPaused]
  );

  return (
    <div className="min-h-screen bg-[#070d1a] text-[#eef2f8] relative selection:bg-[#F08A2E] selection:text-[#111111] font-sans overflow-x-hidden">
      {/* HUD circuit/grid texture over the dark page (decorative only). */}
      <div aria-hidden="true" className="circuit-bg pointer-events-none fixed inset-0 z-0 opacity-60" />
      {/* R-32: skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      {/* Content Wrapper: on desktop it sits to the right of the
          half-gear wheel (its visible half reaches ~300px from the
          left edge), so nothing hides under the gear. */}
      <div className="relative z-10 lg:pl-72">
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          currentPage={page}
          onNavigate={navigate}
        />
        <GameMenu
          motionPaused={motionPaused}
          currentPage={page}
          onNavigate={navigate}
        />

        <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
          {/* key remounts the page, so the enter animation replays on
              every page change; the leaving class fades the old page out
              during the gear spin before the swap. */}
          <div
            key={page}
            className={`page-view hud-frame min-h-[calc(100dvh-72px)] ${
              phase === "leaving" ? "page-leaving" : ""
            }`}
          >
            {page === "home" && (
              <Hero onOpenResume={() => setResumeOpen(true)} onNavigate={navigate} motionPaused={motionPaused} onToggleMotion={() => setMotionPaused((v) => !v)} />
            )}
            {page === "about" && <AboutSection />}
            {page === "projects" && <ProjectsSection />}
            {page === "skills" && <SkillsSection />}
            {page === "experience" && <ExperienceSection />}
            {page === "education" && <EducationSection />}
            {page === "contact" && <ContactSection />}
          </div>
        </main>

        {/* Spacer so the fixed mobile arc bar never covers content. */}
        <div aria-hidden="true" className="h-32 lg:hidden" />
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Motion pause control (R-39). Mobile: top-right just under the
          header (was bottom-32 right-5, where it overlapped the name
          plate and sat directly above the gear button). Desktop: kept
          at bottom-right as before. */}
      <button
        type="button"
        onClick={() => setMotionPaused((v) => !v)}
        aria-pressed={motionPaused}
        aria-label={motionPaused ? "Resume motion" : "Pause motion"}
        title={motionPaused ? "Resume motion" : "Pause motion"}
        className="fixed top-20 lg:top-auto lg:bottom-5 right-4 lg:right-5 z-50 min-h-[44px] min-w-[44px] rounded-full bg-[#101b31] border border-white/10 shadow-lg flex items-center justify-center gap-2 px-3 text-xs font-medium text-[#c3cddd] hover:text-[#eef2f8]"
      >
        {motionPaused ? (
          <Play className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Pause className="w-4 h-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {motionPaused ? "Resume motion" : "Pause motion"}
        </span>
      </button>
    </div>
  );
}
