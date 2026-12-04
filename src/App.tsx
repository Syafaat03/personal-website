import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { Atmosphere } from "./components/Atmosphere";
import { ArmillarySphere } from "./components/ArmillarySphere";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { parseHash, pageHash, type PageId } from "./pages";

/**
 * True page navigation (game-style screens, not one long scroll):
 * only the selected page is rendered. Menu clicks play the leave transition first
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
        // Motion off: instant swap, no sphere wait, no transition.
        window.location.hash = pageHash(target);
        return;
      }
      // The leave transition plays first (~320ms), then the hash swaps the page.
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
    <div className="min-h-screen bg-[#0b0a09] text-[#F2EBDD] relative selection:bg-[#B59E72] selection:text-[#111111] font-sans overflow-x-hidden">
      {/* Site-wide MAIN background · AAA MEDIEVAL (3 Dec 2026,
          supersedes the Royal Classic parchment): warm obsidian
          black #0B0A09, NOT navy · with a very dim warm centre glow
          (#1A1510) behind the 3D object on the left and a sharp pale
          cold-gold light from the object's top-right (see
          GameMenu.tsx), so the night / throne-room air feels thick
          and expensive. The background is fixed, inset-0, cover,
          edge to edge on EVERY page · including under the header and
          under the mobile arc menu. Warm dark #0B0A09 (this root
          div's bg) is the fallback. Faint antique-map contour rings
          (4-6% opacity) survive inside .parchment-bg in index.css. */}
      <div aria-hidden="true" className="parchment-bg pointer-events-none fixed inset-0 z-0" />
      {/* Dark overlay for readability: darker on content pages
          (0.80) so text keeps WCAG AA contrast over the texture.
          ROUND 9 (4 Dec 2026 · user: "pasang background penuh
          selayar, langsung taruh kompasnya di atas background itu,
          jadi gabakal ad hitam2"): there is NO overlay on Home
          anymore. The old 0.40 black overlay was a black layer
          sitting between the full-screen background and the
          compass — it muted the warm glow and the map contours by
          40%, which is why the round-8 fill barely showed. The
          background now goes down full-screen at full strength
          and the compass sits directly on it. Text contrast still
          holds: the background stays dark warm (brightest ~#2e241a),
          the text stays cream. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 ${page === "home" ? "bg-transparent" : "bg-[#0b0a09]/80"}`}
      />
      {/* SOFT ARMILLARY SPHERE BACKGROUND (3 Dec 2026 · the user
          asked the thing that used to spin in the menu to become
          the background of the whole webpage, but soft): the same
          SVG sphere, now behind all content on EVERY page. It is
          very faint (8% opacity, and its rings are already dim
          inside the SVG), very large (150vmin, centred), turning
          very slowly on its own (300s per turn, sphere-bg-spin in
          index.css), with its inner gyro rings frozen (the whole
          disc turning is movement enough at this faintness) and a
          radial mask fading its edges into the obsidian, so it
          never fights the text. It sits above the readability
          overlay above (same z-0, later in the DOM) so the overlay
          does not dim it further, and below the Atmosphere (z-1)
          and the content (z-10). The warm obsidian theme
          (#0B0A09) and the faint antique-map contours in
          .parchment-bg stay underneath it. Frozen when motion is
          paused or reduced. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        {/* The spin animation lives on this child (not on the
            centred wrapper): an animation's transform would
            override the centring translate. */}
        <div
          className="sphere-bg-spin relative h-[150vmin] w-[150vmin] shrink-0 opacity-[0.08]"
          style={{
            maskImage:
              "radial-gradient(circle at 50% 50%, #000 52%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, #000 52%, transparent 72%)",
          }}
        >
          <ArmillarySphere idPrefix="bg" animateRings={false} />
        </div>
      </div>
      {/* Atmosphere: gold dust motes around the sphere, fine
          rain/dew, slow dark fog (Atmosphere.tsx). Frozen when
          motion is paused or reduced. */}
      <Atmosphere />
      {/* ROUND 12 (4 Dec 2026 · the user's diagnosis): GameMenu
          used to live inside the relative z-10 content wrapper
          below, which is a stacking context — so the compass
          case's mix-blend-mode: lighten was isolated and never
          reached the page background (that is why the black /
          "small" compass survived rounds 9-11). It now sits here,
          a direct child of the root div (sibling of Atmosphere),
          so lighten blends straight into the z-0 page background
          beneath it. The root div is `relative` with NO z-index,
          so it creates no stacking context of its own. */}
      <GameMenu
        motionPaused={motionPaused}
        currentPage={page}
        onNavigate={navigate}
      />
      {/* R-32: skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      {/* Content Wrapper: on desktop it sits to the right of the
          armillary sphere (its visible half reaches ~213px from the
          left edge after the 25% shrink, buttons to ~238px), so
          nothing hides under the sphere — and the first letter of
          the name sits 32-48px clear of the outermost curve
          (lg:pl-56 = 224px + Hero px-12 = 272px at lg). */}
      <div className="relative z-10 lg:pl-56">
        <Navbar
          currentPage={page}
          onNavigate={navigate}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((v) => !v)}
        />

        <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
          {/* key remounts the page, so the enter animation replays on
              every page change; the leaving class fades the old page out
              during the leave transition before the swap. */}
          {/* No hud-frame here anymore (AAA, 3 Dec 2026): the page
              has NO box/frame around it and NO vertical divider
              line between the sphere and the page · the sphere
              sinks into the dark space and the content floats in
              it, seamless depth instead of a dashboard split. */}
          <div
            key={page}
            className={`page-view min-h-[calc(100dvh-72px)] ${
              phase === "leaving" ? "page-leaving" : ""
            }`}
          >
            {page === "home" && (
              <Hero motionPaused={motionPaused} />
            )}
            {page === "about" && <AboutSection />}
            {page === "projects" && <ProjectsSection />}
            {page === "skills" && <SkillsSection />}
            {page === "experience" && <ExperienceSection />}
            {page === "education" && <EducationSection />}
            {page === "contact" && <ContactSection onOpenResume={() => setResumeOpen(true)} />}
          </div>
        </main>

        {/* Spacer so the fixed mobile arc bar never covers content. */}
        <div aria-hidden="true" className="h-32 lg:hidden" />
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* No fixed motion pill anymore (Royal Classic, 3 Dec 2026):
          the motion toggle lives in the top bar (Navbar), as a small
          corner icon next to the social links. */}
    </div>
  );
}
