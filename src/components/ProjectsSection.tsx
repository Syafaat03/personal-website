import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  AppWindow,
  ArrowLeft,
  Brain,
  ChartLine,
  Cpu,
  Crosshair,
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
   normal case in portfolioData.ts (wording unchanged). */

type TypeIcon = React.ComponentType<{ className?: string }>;

/* One small icon per project TYPE (lucide, already a dependency). */
const TYPE_ICONS: Record<ProjectDetail["type"], TypeIcon> = {
  cv_pipeline: Crosshair,
  time_series: ChartLine,
  iot_embedded: Cpu,
  web_app: AppWindow,
  ml_classification: Brain,
  networking: Network,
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
    className="rounded-md border border-white/10 bg-black/15 p-5 [animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none] focus-visible:outline-none sm:p-6"
  >
    <button
      type="button"
      onClick={onBack}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#B59E72]/60 bg-[#B59E72]/12 px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#E3D6BA] transition-all hover:border-[#B59E72] hover:bg-[#B59E72]/20 hover:text-[#F2EBDD] hover:shadow-[0_0_18px_rgba(181,158,114,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1712]"
    >
      <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
      Back to projects
    </button>

    <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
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

    <div className="hud-divider my-5" />

    {/* Three big slots — Problem / Approach / Result,
        each rendered VERBATIM from the data fields. */}
    <div className="grid gap-4 md:grid-cols-3">
      {(
        [
          ["Problem", project.problem],
          ["Approach", project.approach],
          ["Result", project.result],
        ] as const
      ).map(([label, text]) => (
        <div
          key={label}
          className="rounded-md border border-white/10 bg-black/15 p-5"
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
    <h4 className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59E72]">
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
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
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
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#B59E72]/20 bg-[#B59E72]/10 px-4 py-2 text-sm font-medium text-[#B59E72] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72]"
      >
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        Visit Web App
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
  const prevSelectedRef = useRef<string | null>(null);

  // Focus mode: when the detail opens, move focus into it and
  // return to the top of the page; when it closes, return focus
  // to the card that opened it. The list is replaced by the detail
  // while it is open, so the detail is the only project content
  // on screen. ROUND 23 fix: scrollIntoView used to slide the
  // header description under the FIXED transparent navbar, so the
  // text overlapped the brand. The detail is a new screen, so it
  // starts at the top like every page change.
  // ROUND 27: focus the branch that is actually visible (mobile
  // overlay below lg, in-flow detail at lg+), and lock body scroll
  // while the mobile overlay is open so the page cannot scroll
  // away underneath it.
  useEffect(() => {
    if (selectedId) {
      const isMobile = window.matchMedia("(max-width: 1023px)").matches;
      (isMobile ? mobileDetailRef.current : detailRef.current)?.focus();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      prevSelectedRef.current = selectedId;
      if (isMobile) {
        document.body.style.overflow = "hidden";
        return () => {
          document.body.style.overflow = "";
        };
      }
      return;
    }
    if (prevSelectedRef.current) {
      cardRefs.current[prevSelectedRef.current]?.focus();
    }
    prevSelectedRef.current = selectedId;
  }, [selectedId]);

  return (
    <section id="projects" className="pt-24 md:pt-28 pb-16 md:pb-32">
      <PageShell>
        {/* Header: same left-aligned structure as Skills /
            Experience — ornamental divider, mono label, title,
            description. NOT centred. */}
        <div className="reveal reveal--slide">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-transparent to-[#B59E72]/50" />
            <span className="text-[10px] text-[#B59E72]">✦</span>
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-[#B59E72]/50 to-transparent" />
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B59E72]">
            <ContourMark className="h-5 w-5" />
            Featured Projects
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2EBDD]">
            Selected Engineering Work
          </h2>
          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-relaxed text-[#CFC6B4]">
            Applied technical research and engineering projects specializing in
            biomedical computer vision, statistical time-series forecasting,
            healthcare &amp; applied machine learning, embedded IoT systems,
            and browser-based tools for land surveying.
          </p>
        </div>

        {/* World Map / Enhancement panel — one hud-frame panel for
            both stages; the list is replaced by the detail. */}
        <div className="hud-frame reveal reveal--fade mt-8 bg-[#1c1712]/70 p-5 sm:p-[21px]">
          <div className="mb-5 flex items-center gap-4" aria-hidden="true">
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                    className={`group flex min-h-[44px] cursor-pointer flex-col gap-3 rounded-lg border bg-[#1c1712] p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(181,158,114,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] focus-visible:shadow-[0_0_18px_rgba(181,158,114,0.45)] ${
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
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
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

                    <span className="text-[15px] font-semibold leading-snug text-[#F2EBDD]">
                      {project.title}
                    </span>
                    <span className="flex-1 text-xs leading-relaxed text-[#CFC6B4]">
                      {project.subtitle}
                    </span>

                    <span className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B59E72] transition-colors group-hover:text-[#E8C97A]">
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
