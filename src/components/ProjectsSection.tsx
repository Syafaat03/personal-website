import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AppWindow,
  ArrowLeft,
  Brain,
  ChartLine,
  Cpu,
  Crosshair,
  Database,
  ExternalLink,
  Network,
  Wrench,
} from "lucide-react";
import { portfolioData, type ProjectDetail } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";

/* ROUND 23 (4 Dec 2026) — Projects = World Map + Enhancement,
   two stages, DATA-DRIVEN rewrite. The old layout (centred
   header, staggered upright cards, 8 hand-written cards +
   8 hand-written detail panels with per-project SVGs, bar
   charts and invented step rows) is GONE entirely.
   - STAGE 1 (World Map): ALL 8 projects from
     portfolioData.featuredProjects as map-style cards in one
     grid — no hand-written cards, no stagger, upright cards.
   - STAGE 2 (Enhancement): clicking a card REPLACES the list
     with a detail view inside the same hud-frame panel: title +
     badge, then three big slots (Problem / Approach / Result),
     Technologies as small icon slots, keyMetrics as a stat row,
     a "Visit Web App" link when the data has one, and a Back
     button that returns to the list and returns focus to the
     card that opened it.
   - Problem / Approach / Result / Technologies / keyMetrics /
     link are read DIRECTLY from the ProjectDetail fields — no
     content is invented here.
   - The thesis (id "project-01") gets the gold "legendary"
     frame: thicker gold border + "★ Legendary" badge.
   - Section has NO background (item 1 seam rule): only the
     global .parchment-bg paints the page; the panel and the
     cards keep their own backgrounds.
   - Shared wrapper: PageShell (max-w-[1360px], left-aligned).

   ROUND 27 (4 Dec 2026) — MOBILE detail becomes FULL-SCREEN.
   The detail JSX is extracted into ProjectDetailView (props:
   project, onBack, detailRef, id) and rendered twice: the
   existing in-flow detail for lg+ (wrapped in hidden lg:block),
   and a mobile-only fixed overlay (lg:hidden fixed inset-0
   z-50 overflow-y-auto, pt-[88px] to clear the fixed navbar,
   bottom padding honours the safe area) with its own
   "✦ ENHANCEMENT ✦" divider at the top. The overlay is
   portalled to document.body: .page-view keeps an animation-fill
   transform (page-enter … both ends at translateY(0) scale(1))
   and the hud-frame panel keeps .reveal--fade.is-visible's
   translateY(0px), and any non-none transform on an ancestor
   makes `fixed` position relative to that ancestor instead of
   the viewport — a nested fixed overlay would be contained by
   the page/panel and scroll away with it. The portal keeps
   `fixed inset-0` truly viewport-fixed. Body scroll is locked
   while the mobile overlay is open. Desktop rendering is
   untouched: same in-flow detail, same panel, same list.
   ROUND 28 (4 Dec 2026): the selection is CONTROLLED by App via
   the hash — selectedId/onSelect props, no local state. A card
   tap pushes #/projects/<id> (its own history entry, so the
   phone back button returns to the list); "Back to Projects"
   mirrors it (history.back() when this session pushed the
   entry, otherwise pushes #/projects — deep links must never
   exit the site). The overlay also carries the parchment-bg
   class now (was solid #0b0a09, i.e. plain black with no
   texture). The detail title is serif 22px leading-snug,
   normal case like the other page titles — the old all-caps
   came from the stored title string itself, corrected to
   normal case in portfolioData.ts (wording unchanged).
   ROUND 29 (4 Dec 2026): desktop open/back SCROLL. The old
   effect did window.scrollTo(top: 0) on open, which lands on
   the page HEADER ("Selected Engineering Work"), not on the
   detail panel below it — the user had to scroll down to the
   detail by hand. Desktop now scrollIntoView's the detail
   panel top (Back button + title visible immediately) and, on
   Back, the WORLD MAP panel top. scroll-mt-24 on both targets
   clears the fixed navbar. Mobile is unchanged: the overlay
   already fills the screen, so no viewport scrolling is added
   there (the old scrollTo(top: 0) on mobile open is gone too —
   it was invisible under the overlay, and dropping it means
   closing returns the user to the card they tapped instead of
   the page top).
   ROUND 30 (5 Dec 2026) — LIST FITS ONE SCREEN + DETAIL LOWERED.
   (a) The 8-card list overflowed at 1920x900: header + panel +
   two card rows ran about 70px past the viewport. Compacted at
   lg+ ONLY (mobile one-column cards untouched): card padding
   p-5 to lg:p-4, card gaps gap-3 to lg:gap-2, type icon 36px to
   lg:h-8/w-8, title 15px to lg:text-sm, subtitle
   leading-relaxed to lg:leading-snug, CTA mt-1 to lg:mt-0;
   grid gap 16px to lg:gap-3; panel padding 21px to lg:p-4,
   panel mt-8 to lg:mt-6, panel divider mb-5 to lg:mb-4;
   header divider mb-6 to lg:mb-4, title mt-2 to lg:mt-1,
   description mt-3 to lg:mt-2, text-[15px] to lg:text-sm and
   max-w-[60ch] to lg:max-w-[90ch] (description drops from
   4 lines to 3). Tallest card (4-line title) about 240px;
   two rows + 12px gap = about 471px; whole section about
   844px at a 900px viewport (about 55px spare) and about
   235px spare at 1080px. Layout math only, no browser
   measurement in this pass (no build runs here).
   CORRECTION (coordinator, browser-measured 5 Dec 2026):
   the estimate missed the section's pb-32 (128px) bottom
   padding — the real page was 1011px at a 900px viewport
   (section 974px: panel ends 846 + 128 bottom padding).
   Second pass, lg+ only: section pt-28 to lg:pt-24 (-16),
   pb-32 to lg:pb-8 (-96), panel lg:mt-6 to lg:mt-4 (-8),
   grid lg:gap-3 to lg:gap-2 (-4), card lg:p-4 to lg:p-3
   (-16 over two rows) = -140px, page about 871px at 900px
   (about 29px spare). Verified in the round-30 preview run.
   (b) Detail scroll offset raised from scroll-mt-24 (96px) to
   scroll-mt-32 (128px) so the detail clears the top header
   area. Detail height is about 693px, so 128 + 693 = 821px
   still fits inside a 900px viewport with Back + title +
   slots visible on open. The list panel stays scroll-mt-24.
   (c) Difficulty order is NOT reordered here — proposed in
   the round-30 report only; portfolioData.ts untouched.

   ROUND 31 (5 Dec 2026) — DETAIL HIDES LIST HEADER. While a
   detail is open the list page header (eyebrow + "Selected
   Engineering Work" + description) is hidden with a `hidden`
   class toggle, so the desktop detail reads as its own page.
   Back scrolls to the header top (not the panel top as in
   round 29) so the returned header is actually in view; the
   open scroll is unchanged (detail scroll-mt-32, measured
   post-hide). Mobile overlay untouched.

   ROUND 32 (5 Dec 2026) — DETAIL FITS ONE SCREEN (lg+ only).
   BASELINE measured in a real browser on the 4a7d2f31 code:
   the LIST already fits at every viewport (900=900, 907=907,
   1080=1080 — all 8 cards + header + footer visible), so the
   list is NOT re-compacted. The THESIS detail also fits
   (900=900, top 165 bottom 702). Only the DIGITANAH detail
   overflows: scrollHeight 932 vs 900 (32px over) and 932 vs
   907 (25px over); detail top 133 / bottom 815 at 900px, top
   140 / bottom 822 at 907px. It is the tallest detail (long
   Approach text + a Visit link the thesis lacks: mt-8 + 44px
   button). Compaction is detail-INTERNAL only, lg+ only, no
   text cut, no wording/data change, body text stays 14px:
   detail padding sm:p-6 to lg:p-4 (-16), title mt-2 to
   lg:mt-1 (-4), divider my-5 to lg:my-4 (-8), slot padding
   p-5 to lg:p-4 (-8), Technologies mt-6 to lg:mt-5 (-4),
   metrics mt-6 to lg:mt-5 (-4), Visit mt-8 to lg:mt-6 (-8)
   = -52px, so DigiTanah lands at about 880px at a 900px
   viewport (about 20px spare). Mobile overlay untouched.

   ROUND 33 (5 Dec 2026) — HEADER-BACK BUG + DESKTOP SCROLL
   LOCK. (a) After "Back to Projects" the list header was
   INVISIBLE on desktop (empty header zone, measured opacity 0
   at all four viewports on the round-32 code): the round-31
   `hidden` class toggle made React rewrite the header's whole
   class attribute on open/close, wiping the `is-visible` the
   reveal observer had added imperatively — and the observer
   had already unobserved the header, so nothing re-added it.
   Fixed by hiding the header with an inline `display: none`
   style toggle instead of a class toggle, so the className
   string never changes after mount and `is-visible` survives;
   the Back branch also re-adds `is-visible` as a guard. The
   header is still hidden WHILE a detail is open. (b) Desktop
   Projects page is now scroll-LOCKED (fit-gated, lg+ only):
   while mounted and the page fits one screen,
   documentElement overflow is hidden, so wheel / touch /
   keyboard / programmatic scrolls cannot move the page;
   the lock releases whenever the page does not fit (short
   viewport, zoomed text) so content stays reachable, and
   mobile is never locked (list scrolls by design, detail is
   a full-screen overlay). No compaction was needed: list and
   both details already fit exactly at 900/907/981/1080.

   ROUND 34 (5 Dec 2026) — FLUID SIZING + FIT HOOK. Why: the
   assistant kept measuring "already fits" while the user's
   live check differed — his live site was a stale deploy,
   AND his real viewport height varies (browser chrome,
   window size) while previews used exact heights, so a few
   dozen px is enough to cut the bottom row. Hand-tuning
   pixels per viewport is done: the page now ADAPTS to the
   user's actual viewport height, in two layers, lg+ only.
   (1) FLUID: every lg+ vertical spacing on this page is
   `calc(clamp(min, Xvh, base) * var(--pj-fit, 1))` — a
   viewport-relative value that equals the round-33 base
   EXACTLY at 900px height and above (e.g. section pt is
   clamp(48px, 10.7vh, 96px): 10.7vh of 900 = 96.3, capped
   to 96; the H2 title is clamp(26px, 4vh, 36px): 4vh of 900
   = 36), and shrinks smoothly below it. At 900/907/981/
   1080 the geometry is byte-identical to round 33, so the
   verified fits are preserved untouched. The section is a
   100dvh flex column (lg:min-h-[calc(100dvh-72px)] — the
   same 72px navbar allowance App's page-view uses — header
   shrink-0, panel shrink-0) so the page shares the real
   viewport height; the panel is deliberately NOT flex-1 —
   stretching the gold hud-frame to fill tall viewports
   would change the verified look, so slack stays below the
   panel exactly as before. (2) FIT HOOK (the effect below
   the scroll effect): on mount, on resize, and on detail
   open/close it measures documentElement.scrollHeight vs
   innerHeight; if the page still overflows after the fluid
   layer, it lowers the --pj-fit variable (set on the
   <section>, inherited by every calc() above), re-measures,
   and repeats — at most 3 passes, factor only ever
   decreases within a cycle, so it converges and cannot
   oscillate. It stops only at ZERO overflow (a 1px residue
   would still let the page scroll 1px under the lock's +1
   tolerance), and the 900ms settle re-check is a full refit
   (reset to 1, re-measure): the first passes can measure
   before webfonts settle, and fallback-font metrics wrap
   text differently, which would otherwise leave a stale
   over-shrunk factor. Each pass shrinks by overflow / reducible
   (reducible = 330px list / 350px detail, the summed
   var-driven spacing at factor 1), so the first pass lands
   close and the second closes the gap. FLOOR: --pj-fit
   never goes below 0.45 (lowered from 0.5 in the round-34
   fix-up — see below), and TEXT NEVER SHRINKS — body text
   stays 14px (text-sm), card titles 14px, only the H2
   title (36→26px) moves, and only spacing / padding / gaps
   are reduced. If even the floor cannot fit an extremely
   short viewport, the factor stays at the floor and the
   round-33 safety gate still applies: the lock releases and
   the page scrolls, so content stays reachable instead of
   being cut off. The lock effect depends on the fit factor,
   so it re-runs when the hook settles and the lock engages
   on the ADAPTED page. Mobile is untouched: the hook
   returns early below lg, the variable stays 1, the mobile
   list still scrolls by design and the detail is still the
   full-screen portalled overlay.
   ROUND 34 FIX-UP (5 Dec 2026, two defects found by the
   independent verifier): (1) FLOOR 0.5 -> 0.45 — at 1366x768
   the list's overflow at factor 1 is ~168px, just beyond
   the 0.5 floor's 165px max shrink, leaving a 3px residue;
   at 0.45 the max shrink is 181.5px. (2) RESIZE RACE — the
   debounced resize refit measured before the factor-1
   render committed, read overflow <= 0 on the old shrunk
   layout and stopped, stranding an in-place resize at
   factor 1 with overflow; refitFromOne now waits for the
   committed data-fit-factor before measuring, and the
   resize path gets its own 600ms shrink-only settle
   re-check (the mount backstops cannot rescue a resize). */

type TypeIcon = React.ComponentType<{ className?: string }>;

/* One small icon per project TYPE (lucide, already a dependency). */
const TYPE_ICONS: Record<ProjectDetail["type"], TypeIcon> = {
  cv_pipeline: Crosshair,
  time_series: ChartLine,
  iot_embedded: Cpu,
  web_app: AppWindow,
  ml_classification: Brain,
  networking: Network,
  data_analysis: Database,
};

/* The thesis project — the legendary frame is keyed on this id,
   not on position in the array or on the title text. */
const LEGENDARY_ID = "project-01";

/* ROUND 27 — the Enhancement detail, written once and rendered
   twice: in-flow for lg+ and inside the mobile full-screen
   overlay (below lg). Content is read VERBATIM from the
   ProjectDetail fields, exactly as the old in-flow detail did:
   Back button, title + badge, Problem / Approach / Result slots,
   Technologies as small icon slots, keyMetrics stat row, and a
   "Visit Web App" link when the data has one. `detailRef` is the
   ref the focus effect targets; `id` differs per branch so the
   two rendered copies never share one DOM id. */
const ProjectDetailView: React.FC<{
  project: ProjectDetail;
  onBack: () => void;
  detailRef: React.RefObject<HTMLDivElement | null>;
  id: string;
}> = ({ project, onBack, detailRef, id }) => (
  <div
    ref={detailRef}
    id={id}
    role="region"
    aria-label={`${project.title} details`}
    tabIndex={-1}
    className="scroll-mt-32 rounded-md border border-white/10 bg-black/15 p-5 [animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none] focus-visible:outline-none sm:p-6 lg:p-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]"
  >
    <button
      type="button"
      onClick={onBack}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#B59E72]/60 bg-[#B59E72]/12 px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#E3D6BA] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 hover:border-[#B59E72] hover:bg-[#B59E72]/20 hover:text-[#F2EBDD] hover:shadow-[0_0_18px_rgba(181,158,114,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1712]"
    >
      <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
      Back to projects
    </button>

    <div className="mt-2 flex flex-wrap items-start justify-between gap-3 lg:mt-1">
      <div className="min-w-0">
        {/* ROUND 28 (fix 7): serif title like the other pages,
            normal case, ±22px, leading-snug — was bold sans in
            full capitals. */}
        <h3 className="font-display text-[22px] font-semibold leading-snug text-[#F2EBDD]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-[#B59E72]">{project.subtitle}</p>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B59E72]/60 bg-[#B59E72]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E3D6BA]">
        {project.badge}
      </span>
    </div>

    <div className="hud-divider my-5 lg:my-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]" />

    {/* Three big slots — Problem / Approach / Result,
        each rendered VERBATIM from the data fields. */}
    <div className="grid gap-4 md:grid-cols-3 lg:gap-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]">
      {(
        [
          ["Problem", project.problem],
          ["Approach", project.approach],
          ["Result", project.result],
        ] as const
      ).map(([label, text]) => (
        <div
          key={label}
          className="rounded-md border border-white/10 bg-black/15 p-5 lg:p-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]"
        >
          <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59E72]">
            {label}
          </h4>
          <p className="font-sans text-sm leading-relaxed text-[#CFC6B4]">
            {text}
          </p>
        </div>
      ))}
    </div>

    {/* Technologies — one small icon slot per technology
        string from the data (generic Wrench icon; the
        SLOT is the icon treatment, the label is the real
        technology name). */}
    <h4 className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59E72] lg:mt-[calc(clamp(10px,2.23vh,20px)*var(--pj-fit,1))]">
      Technologies
    </h4>
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {project.technologies.map((tech) => (
        <li
          key={tech}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#B59E72]/35 bg-[#B59E72]/10 px-2.5 py-1.5 font-mono text-[11.5px] text-[#E3D6BA]"
        >
          <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {tech}
        </li>
      ))}
    </ul>

    {/* Key metrics — compact stat row, real data. */}
    {project.keyMetrics && project.keyMetrics.length > 0 && (
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 lg:mt-[calc(clamp(10px,2.23vh,20px)*var(--pj-fit,1))]">
        {project.keyMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="font-mono text-2xl font-bold leading-none text-[#B59E72]">
              {metric.value}
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#CFC6B4]">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    )}

    {project.link && (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#B59E72]/20 bg-[#B59E72]/10 px-4 py-2 text-sm font-medium text-[#B59E72] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] lg:mt-[calc(clamp(12px,2.7vh,24px)*var(--pj-fit,1))]"
      >
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        {project.link.includes("github.com") ? "View GitHub Repo" : "Visit Web App"}
      </a>
    )}
  </div>
);

interface ProjectsSectionProps {
  /** ROUND 28: controlled by App via the hash (#/projects/<id>).
      null = the list. Unknown ids resolve to null below. */
  selectedId: string | null;
  /** Pushes #/projects/<id> (open) or #/projects (close) — a
      history entry each way; App's hashchange handler applies it. */
  onSelect: (id: string | null) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedId,
  onSelect,
}) => {
  const { featuredProjects } = portfolioData;
  const selected =
    featuredProjects.find((p) => p.id === selectedId) ?? null;

  // ROUND 28 — "Back to Projects" mirrors the phone back button.
  // A card tap pushes the detail hash entry, so history.back()
  // pops back to the list entry. But a detail landed on directly
  // (deep link / refresh) has no list entry behind it — there
  // Back pushes #/projects instead, so it never exits the site.
  const openedInSessionRef = useRef(false);
  useEffect(() => {
    if (!selectedId) openedInSessionRef.current = false;
  }, [selectedId]);

  const handleCardClick = (id: string) => {
    openedInSessionRef.current = true;
    onSelect(id);
  };

  const handleBack = () => {
    if (openedInSessionRef.current) {
      window.history.back();
    } else {
      onSelect(null);
    }
  };

  // ROUND 28 — the stale aria-controls wart: cards pointed at the
  // desktop detail id even on mobile, where the detail lives in
  // the portalled overlay as project-detail-mobile.
  const isMobileView =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 1023px)").matches;
  const detailAriaId = isMobileView
    ? "project-detail-mobile"
    : "project-detail";

  // Refs to the card buttons, so focus can return to the card
  // that opened the detail when the detail is closed.
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  // Two detail refs: the detail is rendered twice (in-flow for
  // lg+, portalled overlay for mobile) and a single ref object
  // can only point at one element, so each branch has its own.
  const detailRef = useRef<HTMLDivElement | null>(null);
  const mobileDetailRef = useRef<HTMLDivElement | null>(null);
  // ROUND 31 — the list page HEADER (eyebrow + H1 + description):
  // the scroll target for "Back to Projects" on desktop. The
  // header is hidden while a detail is open (round 31), so Back
  // must land on the header itself — scrolling to the panel top
  // (round 29) would leave the returned header above the
  // viewport. scroll-mt-24 on the header clears the fixed navbar.
  const headerRef = useRef<HTMLDivElement | null>(null);
  const prevSelectedRef = useRef<string | null>(null);

  // ROUND 29 — the browser's automatic scroll restoration would
  // fight the Back scroll: on history.back() from a detail it
  // restores the list entry's saved scroll position (usually 0,
  // the page top) AFTER the hashchange, cancelling the smooth
  // scroll to the list top (measured: Back settled at scrollY 0
  // instead of 261). While this page is mounted the app manages
  // scrolling itself — App scrolls to 0 on every page change —
  // so restoration is manual here, and the previous value is
  // restored on unmount.
  useEffect(() => {
    const prev = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = prev;
    };
  }, []);

  // Focus + scroll mode. ROUND 29 (4 Dec 2026 · user: clicking
  // "View enhancement" did NOT jump to the detail — he had to
  // scroll down to it by hand): the old code did
  // window.scrollTo(top: 0) on open, which lands on the page
  // HEADER ("Selected Engineering Work"), NOT on the detail panel
  // below it. Desktop now scrolls the viewport to the DETAIL
  // panel top (Back button + title visible immediately); "Back to
  // Projects" scrolls back to the page HEADER (ROUND 31: the
  // header is hidden while the detail is open, so the Back
  // target moved from the panel top to the header top — the
  // header must be visible again when it returns, not scrolled
  // off above the viewport).
  // scroll-mt-32 on the detail (ROUND 30: raised from 24 so the
  // detail clears the top header area) and scroll-mt-24 on the
  // header clear the fixed navbar (the round-23 overlap
  // problem: a bare scrollIntoView used to slide the header text
  // under it). Focus uses preventScroll so the
  // focus call never fights the scroll. ROUND 27: focus the
  // branch that is actually visible (mobile overlay below lg,
  // in-flow detail at lg+), and lock body scroll while the mobile
  // overlay is open so the page cannot scroll away underneath it.
  // Mobile is UNCHANGED in round 29 — the overlay already fills
  // the screen, so no viewport scrolling is added there.
  // ROUND 31 (5 Dec 2026): desktop detail hides the list page
  // header (see the header div below). The open scroll is
  // unaffected: the effect runs after the render that hides the
  // header, so detailRef.scrollIntoView measures the post-hide
  // geometry — the panel has moved up by the header's height,
  // but the detail's own scroll-mt-32 (128px) still lands its
  // top (Back button) clear of the fixed navbar; no offset
  // change needed. The mobile overlay is untouched: it is
  // portalled and full-screen, so the in-flow header behind it
  // is invisible either way.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    if (selectedId) {
      const isMobile = window.matchMedia("(max-width: 1023px)").matches;
      if (isMobile) {
        mobileDetailRef.current?.focus();
        document.body.style.overflow = "hidden";
        prevSelectedRef.current = selectedId;
        return () => {
          document.body.style.overflow = "";
        };
      }
      detailRef.current?.focus({ preventScroll: true });
      detailRef.current?.scrollIntoView({ behavior, block: "start" });
      prevSelectedRef.current = selectedId;
      return;
    }
    if (prevSelectedRef.current) {
      // ROUND 33 — belt-and-braces for the round-31 header bug
      // (see the header div below): the header's `is-visible`
      // is owned imperatively by the reveal observer, and a
      // React className rewrite can wipe it. The style toggle
      // above is the real fix (the className string never
      // changes now); re-adding the class here as well makes
      // the return path robust even if the toggle is ever
      // changed back — it is a no-op when already present.
      headerRef.current?.classList.add("is-visible");
      headerRef.current?.scrollIntoView({ behavior, block: "start" });
      cardRefs.current[prevSelectedRef.current]?.focus({
        preventScroll: true,
      });
    }
    prevSelectedRef.current = selectedId;
  }, [selectedId]);

  // ROUND 33 (5 Dec 2026) — DESKTOP SCROLL LOCK. The user asked
  // for the desktop Projects page to be locked ("dikunci gausa
  // scroll"): list and desktop inline detail already fit one
  // screen exactly at 900/907/981/1080 (measured on the
  // round-32 code), so there is nothing to scroll to — but a
  // transient few px of overflow (page-enter translate, font
  // swap) could still let a wheel/trackpad nudge the page.
  // While this page is mounted AND the viewport is lg+ AND the
  // page actually fits, documentElement overflow is hidden, so
  // wheel, touch, keyboard and programmatic scrolls all stay
  // at scrollY 0. The fit gate matters: at a shorter desktop
  // viewport (or zoomed text) where content genuinely does
  // NOT fit, the lock is NOT applied (and is released), so
  // content stays reachable by scrolling instead of being
  // clipped with no recourse. Mobile is never locked: the
  // matchMedia gate keeps the mobile list scrolling by design
  // (2767px) and the mobile detail is a full-screen overlay
  // with its own body lock (see the selectedId effect above);
  // only documentElement is touched here, never body, so the
  // two locks cannot clobber each other's saved value.
  // Declared AFTER the scroll effect above on purpose: on a
  // selectedId change React runs this effect's cleanup
  // (restoring overflow) BEFORE the scroll effect's
  // scrollIntoView, so the round-29 auto-scroll still works
  // whenever the lock is off, and this effect then re-locks
  // only if the new view fits. Cleanup on unmount (leaving
  // the Projects page) restores the previous overflow value.
  // ROUND 34 (5 Dec 2026): this effect now also depends on
  // the fit factor (see the ROUND 34 fit-hook effect, declared
  // between the scroll effect and this one). Every time the
  // hook settles on a new factor, this effect re-runs, so the
  // lock's fit check reads the ADAPTED page height — the lock
  // engages on the shrunk-to-fit page, not on the pre-fit one.
  // ROUND 34 (5 Dec 2026) — FIT HOOK. Runs BEFORE the
  // round-33 lock effect (declared after this one), so the
  // lock's fit check reads the ADAPTED page. On mount, on
  // detail open/close ([selectedId]), and on resize, it
  // resets --pj-fit to 1 and re-measures from the un-shrunk
  // layout; if documentElement still overflows the viewport
  // it lowers the factor one linear step (overflow /
  // reducible spacing: 330px on the list, 350px on a detail)
  // and re-measures after paint, at most 3 passes. Height is
  // near-linear in the factor — text sizes never change, so
  // nothing rewraps — and the factor only ever decreases
  // inside a cycle, so the loop converges and cannot
  // oscillate. FLOOR 0.45: if the page still overflows at the
  // floor, the factor stays there and the round-33 safety
  // gate releases the lock instead of cutting content. The
  // 900ms settle re-check is a full refit (see below), so a
  // factor measured before webfonts settle is corrected once
  // they land; a shrink-only pass at 2500ms plus a
  // document.fonts.ready refit guard against 1-2px of late
  // growth after that. Below lg the hook is a no-op: the mobile list scrolls by design
  // and the detail is a full-screen overlay. The factor lives
  // in state (mirrored in fitFactorRef for the pass loop) so
  // the lock effect re-runs on every settled value; it is
  // exposed as data-fit-factor on the <section> for probing.
  // FLOOR 0.45 (was 0.5 — ROUND 34 FIX-UP, BUG 1, 5 Dec 2026):
  // at 1366x768 the xl 4-column cards are narrower, titles wrap
  // to more lines and the cards grow taller, so the list's
  // overflow at factor 1 is ~168px — just beyond the 0.5
  // floor's 165px max shrink (330px reducible x 0.5), leaving
  // a 3px residue the hook could never close. At 0.45 the max
  // shrink is 330 x 0.55 = 181.5px, so the last 3px close.
  // If the page still overflows at the floor, the factor stays
  // there and the round-33 safety gate releases the lock instead
  // of cutting content. Text is unaffected by the floor — body
  // text stays 14px at any factor; only spacing shrinks.
  const FIT_FLOOR = 0.45;
  const FIT_MAX_PASSES = 3;
  const [fitFactor, setFitFactor] = useState(1);
  const fitFactorRef = useRef(1);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let cancelled = false;
    const timers: number[] = [];
    let resizeTimer: number | undefined;
    let resizeSettleTimer: number | undefined;

    const overflowPx = () =>
      document.documentElement.scrollHeight - window.innerHeight;
    const reduciblePx = selectedId ? 350 : 330;

    const setFactor = (f: number) => {
      const next = Math.min(1, Math.max(FIT_FLOOR, f));
      fitFactorRef.current = next;
      setFitFactor(next);
    };
    const afterPaint = (fn: () => void) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) fn();
        });
      });
    };
    // ROUND 34 FIX-UP (BUG 2, 5 Dec 2026) — wait for the reset
    // render to COMMIT before measuring. setFactor(1) only
    // schedules a React render; a double rAF can fire BEFORE
    // React commits it, so runPasses would measure the OLD
    // shrunk layout, read overflow <= 0, and stop — leaving
    // state at 1 while the factor-1 render then lands tall
    // (measured: in-place resize 700 -> 800 stuck at factor
    // 1.000, scrollH 815 vs 800, lock off, still stuck 3.5s
    // later — the mount backstops fired long ago and the
    // resize path had no backstop of its own). The <section>
    // exposes the COMMITTED factor as data-fit-factor, so
    // poll it each frame (bounded — 10 frames, then measure
    // anyway) and only then run the passes. Used by every
    // refitFromOne call, so the mount / settle / fonts paths
    // get the same protection.
    const waitForFactorCommit = (
      target: number,
      framesLeft: number,
      fn: () => void
    ) => {
      if (cancelled) return;
      const el = document.querySelector("#projects");
      const committed = el
        ? parseFloat(el.getAttribute("data-fit-factor") || "1")
        : 1;
      if (Math.abs(committed - target) < 0.001 || framesLeft <= 0) {
        fn();
        return;
      }
      requestAnimationFrame(() =>
        waitForFactorCommit(target, framesLeft - 1, fn)
      );
    };
    // After the final pass, if the adapted page fits, put the
    // viewport back at the top: the round-29 scrollIntoView
    // ran on the taller pre-fit geometry and can leave
    // scrollY > 0 with the top of the page cut off under the
    // fixed navbar. (A no-op whenever scrollY is already 0,
    // which is the case on every already-fitting view.)
    const finish = () => {
      if (!cancelled && overflowPx() <= 1 && window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    const runPasses = (pass: number) => {
      if (cancelled || pass > FIT_MAX_PASSES) {
        finish();
        return;
      }
      const over = overflowPx();
      // Stop only at ZERO overflow, not <= 1: a 1px residue is
      // still a scrollable page (the round-33 lock's +1
      // tolerance would engage over it and let scrollY reach 1).
      // Sub-pixel rounding can leave 1px behind after a pass;
      // the next pass removes it (1 / reducible), bounded by
      // FIT_MAX_PASSES.
      if (over <= 0 || fitFactorRef.current <= FIT_FLOOR + 0.001) {
        finish();
        return;
      }
      setFactor(fitFactorRef.current - over / reduciblePx);
      afterPaint(() => runPasses(pass + 1));
    };
    const refitFromOne = () => {
      if (!mq.matches) return;
      setFactor(1);
      // ROUND 34 FIX-UP (BUG 2): measure only after the
      // factor-1 render has committed (see waitForFactorCommit
      // above) — measuring the pre-commit shrunk layout would
      // read overflow <= 0 and strand the page at factor 1.
      waitForFactorCommit(1, 10, () => runPasses(1));
    };

    refitFromOne();
    // Settle re-check as a FULL refit (reset to 1, re-measure):
    // the first passes can measure before webfonts settle, and
    // fallback-font metrics can wrap text differently, leaving
    // a factor smaller than the settled page needs — a
    // shrink-only re-check could never correct that. Resetting
    // to 1 is a no-op render when the factor is already 1 (all
    // viewports >= 900px), and at short viewports the tall
    // frame lasts a single paint before the passes re-shrink.
    timers.push(
      window.setTimeout(() => {
        if (!cancelled && mq.matches) refitFromOne();
      }, 900)
    );
    // Late-growth guard (shrink-only): a late font swap or a
    // scrollbar rewrap can add 1-2px AFTER the 900ms refit
    // (measured: DigiTanah at 700px read 701 after settling at
    // 700; the thesis at 600px read 602 on a second run after
    // 600 on the first). This only ever shrinks from the
    // current factor, so it cannot oscillate or flash the
    // layout, and finish() only scrolls to the top when the
    // page actually fits.
    timers.push(
      window.setTimeout(() => {
        if (!cancelled && mq.matches) runPasses(1);
      }, 2500)
    );
    // Font-settling refit: webfont arrival (or failure) can
    // rewrap text after every timer above has run;
    // document.fonts.ready fires exactly once when the initial
    // fonts settle, failed loads included.
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!cancelled && mq.matches) refitFromOne();
      });
    }

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      window.clearTimeout(resizeSettleTimer);
      resizeTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (!mq.matches) {
          setFactor(1);
          return;
        }
        refitFromOne();
        // ROUND 34 FIX-UP (BUG 2) — resize backstop: the mount
        // path's 900ms / 2500ms / fonts.ready timers fired long
        // ago, so a resize refit that strands the page (factor
        // 1 with overflow) would otherwise never heal without
        // an open/close or a reload. A shrink-only pass 600ms
        // after the refit re-measures the settled layout and
        // closes any residue; it can only shrink from the
        // current factor, so it cannot oscillate or flash the
        // layout, and finish() only scrolls to the top when the
        // page actually fits.
        resizeSettleTimer = window.setTimeout(() => {
          if (!cancelled && mq.matches) runPasses(1);
        }, 600);
      }, 150);
    };
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onResize);
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(resizeTimer);
      window.clearTimeout(resizeSettleTimer);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onResize);
    };
  }, [selectedId]);

  const lockPrevOverflowRef = useRef<string | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const applyLock = () => {
      const fits =
        document.documentElement.scrollHeight <= window.innerHeight + 1;
      if (mq.matches && fits && lockPrevOverflowRef.current === null) {
        lockPrevOverflowRef.current =
          document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
      } else if (
        (!mq.matches || !fits) &&
        lockPrevOverflowRef.current !== null
      ) {
        document.documentElement.style.overflow =
          lockPrevOverflowRef.current;
        lockPrevOverflowRef.current = null;
      }
    };
    applyLock();
    // Re-check after the page-enter / reveal transitions settle
    // (a translate mid-animation can briefly report overflow).
    const settleTimer = window.setTimeout(applyLock, 900);
    window.addEventListener("resize", applyLock);
    mq.addEventListener("change", applyLock);
    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", applyLock);
      mq.removeEventListener("change", applyLock);
      if (lockPrevOverflowRef.current !== null) {
        document.documentElement.style.overflow =
          lockPrevOverflowRef.current;
        lockPrevOverflowRef.current = null;
      }
    };
    // ROUND 34: depends on fitFactor too — every time the
    // fit hook settles on a new factor this effect re-runs,
    // so the lock engages on the ADAPTED page height.
  }, [selectedId, fitFactor]);

  return (
    <section
      id="projects"
      data-fit-factor={fitFactor.toFixed(3)}
      style={{ "--pj-fit": String(fitFactor) } as React.CSSProperties}
      className="pt-24 md:pt-28 lg:flex lg:min-h-[calc(100dvh-72px)] lg:flex-col lg:pt-[calc(clamp(48px,10.7vh,96px)*var(--pj-fit,1))] pb-16 md:pb-32 lg:pb-[calc(clamp(16px,3.6vh,32px)*var(--pj-fit,1))]"
    >
      <PageShell>
        {/* Header: same left-aligned structure as Skills /
            Experience — ornamental divider, mono label, title,
            description. NOT centred.
            ROUND 31 (5 Dec 2026): hidden while a detail is open
            (desktop AND mobile — on mobile the portalled overlay
            covers it anyway), so the detail view shows ONLY the
            selected project's own title and content, like a new
            page. scroll-mt-24 makes it the Back scroll target.
            ROUND 33 (5 Dec 2026): the round-31 hide was a CLASS
            toggle (`hidden` appended to className) — and that is
            exactly what broke the header on Back. The `.reveal`
            entrance is owned by the IntersectionObserver hook
            (useScrollReveal), which adds `is-visible` to the
            element IMPERATIVELY via classList, outside React.
            React only writes className when the string changes —
            and opening a detail changes it (adds " hidden"), so
            React rewrote the whole class attribute WITHOUT the
            observer's `is-visible`; closing the detail rewrote it
            again, still without it. The observer had already
            unobserved the header after its first reveal and never
            re-runs (its dep is the page, which does not change on
            open/close), so nothing ever re-added `is-visible`:
            the header came back display:block, in flow, at
            opacity 0 with translateX(-20px) — an empty header
            zone, measured in the browser on the round-32 code at
            all four desktop viewports. The hide is therefore a
            STYLE toggle now (`display: none` inline), not a
            class toggle: the className string never changes after
            mount, React never rewrites it, and the observer's
            `is-visible` survives open and Back untouched. The
            Back branch of the focus/scroll effect also re-adds
            `is-visible` imperatively as a belt-and-braces guard.
            Behaviour is unchanged: hidden WHILE the detail is
            open, visible on the list on every return path. */}
        <div
          ref={headerRef}
          style={selected ? { display: "none" } : undefined}
          className="reveal reveal--slide scroll-mt-24 lg:shrink-0"
        >
          <div className="mb-6 flex items-center gap-4 lg:mb-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]" aria-hidden="true">
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-transparent to-[#B59E72]/50" />
            <span className="text-[10px] text-[#B59E72]">✦</span>
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-[#B59E72]/50 to-transparent" />
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B59E72]">
            <ContourMark className="h-5 w-5" />
            Featured Projects
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2EBDD] lg:mt-1 lg:text-[clamp(26px,4vh,36px)]">
            Selected Engineering Work
          </h2>
          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-relaxed text-[#CFC6B4] lg:mt-2 lg:max-w-[90ch] lg:text-sm">
            Applied technical research and engineering projects across
            biomedical computer vision, forecasting, healthcare ML, IoT
            systems, SQL data analysis, and land-surveying tools.
          </p>
        </div>

        {/* World Map / Enhancement panel — one hud-frame panel for
            both stages; the list is replaced by the detail. */}
        <div
          className="hud-frame reveal reveal--fade mt-8 scroll-mt-24 bg-[#1c1712]/70 p-5 sm:p-[21px] lg:mt-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))] lg:p-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))] lg:shrink-0"
        >
          <div className="mb-5 flex items-center gap-4 lg:mb-[calc(clamp(8px,1.8vh,16px)*var(--pj-fit,1))]" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/40" />
            <span className="font-display text-[13px] tracking-[0.32em] text-[#B59E72]">
              {selected ? "✦ ENHANCEMENT ✦" : "✦ WORLD MAP ✦"}
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/40" />
          </div>

          {selected ? (
            /* ============ STAGE 2 — Enhancement detail (lg+) ============
               The mobile overlay below renders the SAME component;
               this branch is the existing in-flow detail, unchanged
               in appearance, hidden below lg. */
            <div className="hidden lg:block">
              <ProjectDetailView
                key={selected.id}
                project={selected}
                onBack={handleBack}
                detailRef={detailRef}
                id="project-detail"
              />
            </div>
          ) : (
            /* ============ STAGE 1 — World Map list ============ */
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[calc(clamp(4px,0.9vh,8px)*var(--pj-fit,1))] xl:grid-cols-5">
              {featuredProjects.map((project) => {
                const isLegendary = project.id === LEGENDARY_ID;
                const TypeIcon = TYPE_ICONS[project.type];
                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[project.id] = el;
                    }}
                    type="button"
                    aria-expanded={selectedId === project.id}
                    aria-controls={detailAriaId}
                    onClick={() => handleCardClick(project.id)}
                    className={`group flex min-h-[44px] cursor-pointer flex-col gap-3 rounded-lg border bg-[#1c1712] p-5 text-left transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(181,158,114,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] focus-visible:shadow-[0_0_18px_rgba(181,158,114,0.45)] lg:gap-[calc(clamp(4px,0.9vh,8px)*var(--pj-fit,1))] lg:p-[calc(clamp(8px,1.34vh,12px)*var(--pj-fit,1))] ${
                      isLegendary
                        ? "border-2 border-[#D4AF6A] bg-[#D4AF6A]/[0.08]"
                        : "border-white/10 hover:border-[#B59E72]/60"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#B59E72]">
                        {project.number}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border lg:h-8 lg:w-8 ${
                          isLegendary
                            ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#E8C97A]"
                            : "border-white/15 text-[#CFC6B4] group-hover:border-[#B59E72]/60 group-hover:text-[#B59E72]"
                        }`}
                      >
                        <TypeIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                    </span>

                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B59E72]">
                        {project.badge}
                      </span>
                      {isLegendary && (
                        <span className="rounded border border-[#D4AF6A]/70 bg-[#D4AF6A]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
                          ★ Legendary
                        </span>
                      )}
                    </span>

                    <span className="text-[15px] font-semibold leading-snug text-[#F2EBDD] lg:text-sm lg:leading-tight">
                      {project.title}
                    </span>
                    <span className="flex-1 text-xs leading-relaxed text-[#CFC6B4] lg:leading-snug">
                      {project.subtitle}
                    </span>

                    <span className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B59E72] transition-colors group-hover:text-[#E8C97A] lg:mt-0">
                      View enhancement →
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ROUND 27 — Mobile only: the SAME Enhancement detail as a
            full-screen overlay. Portalled to document.body so
            `fixed inset-0` is truly viewport-fixed (see the note at
            the top of this file): the page/panel ancestors carry
            non-none transforms that would otherwise contain it.
            z-50 sits above the fixed navbar (z-40); pt-[88px]
            clears that header, and the bottom padding honours the
            safe area. Back closes the overlay (see handleBack),
            and the focus effect returns focus to the card. */}
        {selected &&
          createPortal(
            <div className="parchment-bg fixed inset-0 z-50 overflow-y-auto pt-[88px] pb-[calc(1.5rem+env(safe-area-inset-bottom))] lg:hidden">
              <div className="px-5">
                <div className="mb-5 flex items-center gap-4" aria-hidden="true">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/40" />
                  <span className="font-display text-[13px] tracking-[0.32em] text-[#B59E72]">
                    ✦ ENHANCEMENT ✦
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/40" />
                </div>
                <ProjectDetailView
                  key={selected.id}
                  project={selected}
                  onBack={handleBack}
                  detailRef={mobileDetailRef}
                  id="project-detail-mobile"
                />
              </div>
            </div>,
            document.body
          )}
      </PageShell>
    </section>
  );
};
