import React, { useCallback, useEffect, useRef, useState } from "react";
import { Navbar } from "./components/Navbar";
import { GameMenu } from "./components/GameMenu";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { CredentialsSection } from "./components/CredentialsSection";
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
  const [phase, setPhase] = useState<"enter" | "leaving">("enter");
  const navTimer = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  // ROUND 28 (4 Dec 2026 · phone back button): the project detail
  // gets its OWN hash entry, e.g. #/projects/digitanah, so the
  // phone back button from a detail returns to the project list
  // instead of jumping to the previous page. pages.ts is NOT
  // touched — the "/<id>" suffix is parsed here, before the
  // pages.ts lookup. NOTE: parseHash() does an exact lookup of
  // the whole hash, so "#/projects/<id>" would fall through to
  // "home" — parsePage() below strips the detail suffix first,
  // and parseProjectDetail() reads the id. An unknown id is
  // treated as no detail (ProjectsSection's find returns null
  // and the list shows).
  const parsePage = (): PageId => {
    if (typeof window === "undefined") return "home";
    const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0];
    if (/^projects\/[\w-]+$/.test(raw)) return "projects";
    return parseHash();
  };
  const parseProjectDetail = (): string | null => {
    if (typeof window === "undefined") return null;
    const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0];
    const m = /^projects\/([\w-]+)$/.exec(raw);
    return m ? m[1] : null;
  };
  const [page, setPage] = useState<PageId>(() => parsePage());
  const pageRef = useRef<PageId>(page);
  const [projectDetailId, setProjectDetailId] = useState<string | null>(() =>
    parseProjectDetail()
  );
  const projectDetailRef = useRef<string | null>(projectDetailId);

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
  // place a page actually changes. ROUND 28: the project detail id
  // is tracked here too — it can change while the page stays
  // "projects" (card click pushes #/projects/<id>, phone Back pops
  // it back to #/projects), so it is updated even when the page
  // itself does not change.
  useEffect(() => {
    const onHashChange = () => {
      const nextDetail = parseProjectDetail();
      if (nextDetail !== projectDetailRef.current) {
        projectDetailRef.current = nextDetail;
        setProjectDetailId(nextDetail);
      }
      const next = parsePage();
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

  // ROUND 28: opening a project pushes #/projects/<id> (a history
  // entry of its own — phone Back returns to the list); closing
  // pushes #/projects. The hashchange handler above picks both up
  // and updates projectDetailId. This is NOT navigate(): the page
  // stays "projects", so there is no leave transition.
  const handleProjectSelect = useCallback((id: string | null) => {
    window.location.hash = id ? `#/projects/${id}` : "#/projects";
  }, []);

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
      {/* Dark overlay for readability — REMOVED ENTIRELY in round 16
          (4 Dec 2026 · user: "Ada seam di background ... Hapus
          background di wrapper lg:pl-56"): it used to be transparent
          on Home and bg-[#0b0a09]/80 on content pages (round 9).
          That 80% black layer was doing two bad things at once.
          (1) It dimmed the compass on every content page: the disc
          is z-[5] and its case uses mix-blend-mode: lighten, so it
          blends against the darkened backdrop — same dial patch
          measured 65.1 on About vs 112.4 on Home (~58%). With the
          overlay gone, content pages share Home's full-strength
          background and the disc brightens toward Home's value.
          (2) Together with the per-section backgrounds (e.g.
          bg-[#1c1712]/80 on the Skills section, removed the same
          round) it made the content area read as a lighter BOX
          with visible edges at x≈224 (the wrapper's left edge)
          and y≈720 (the section's bottom edge). Text contrast
          still holds without it: cream #F2EBDD on the dark warm
          background (brightest ~#2e241a), and the panels keep
          their own backgrounds where they have them. If a future
          page ever struggles for contrast, add background to that
          page's own panel — never a full-screen layer again. */}
      {/* ROUND 23 (4 Dec 2026 · seam fix): the bg-transparent
          placeholder div that used to sit here is gone too — no
          full-screen layer of any kind between .parchment-bg and
          the content. */}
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
            className={`page-view min-h-[calc(100svh-72px)] lg:min-h-[calc(100dvh-72px)] ${
              phase === "leaving" ? "page-leaving" : ""
            }`}
          >
            {page === "home" && (
              <Hero motionPaused={motionPaused} onNavigate={navigate} />
            )}
            {page === "about" && <AboutSection />}
            {page === "credentials" && <CredentialsSection />}
            {page === "projects" && (
              <ProjectsSection
                selectedId={projectDetailId}
                onSelect={handleProjectSelect}
              />
            )}
            {page === "skills" && <SkillsSection />}
            {page === "experience" && <ExperienceSection />}
            {page === "education" && <EducationSection />}
            {page === "contact" && <ContactSection onOpenResume={() => setResumeOpen(true)} />}
          </div>
        </main>

        {/* ROUND 27 (4 Dec 2026): the h-32 spacer is gone entirely —
            the fixed mobile arc bar it protected was removed with
            it this round; inner pages use a small header and no
            fixed bottom element, so nothing needs clearing. */}
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* No fixed motion pill anymore (Royal Classic, 3 Dec 2026):
          the motion toggle lives in the top bar (Navbar), as a small
          corner icon next to the social links. */}
    </div>
  );
}
