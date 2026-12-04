import React, { useEffect, useRef, useState } from "react";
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
   - Shared wrapper: PageShell (max-w-[1360px], left-aligned). */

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

export const ProjectsSection: React.FC = () => {
  const { featuredProjects } = portfolioData;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    featuredProjects.find((p) => p.id === selectedId) ?? null;

  // Refs to the card buttons, so focus can return to the card
  // that opened the detail when the detail is closed.
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const detailRef = useRef<HTMLDivElement | null>(null);
  const prevSelectedRef = useRef<string | null>(null);

  // Focus mode: when the detail opens, move focus into it and
  // return to the top of the page; when it closes, return focus
  // to the card that opened it. The list is replaced by the detail
  // while it is open, so the detail is the only project content
  // on screen. ROUND 23 fix: scrollIntoView used to slide the
  // header description under the FIXED transparent navbar, so the
  // text overlapped the brand. The detail is a new screen, so it
  // starts at the top like every page change.
  useEffect(() => {
    if (selectedId) {
      detailRef.current?.focus();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    } else if (prevSelectedRef.current) {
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
            /* ============ STAGE 2 — Enhancement detail ============ */
            <div
              key={selected.id}
              ref={detailRef}
              id="project-detail"
              role="region"
              aria-label={`${selected.title} details`}
              tabIndex={-1}
              className="rounded-md border border-white/10 bg-black/15 p-5 [animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none] focus-visible:outline-none sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#B59E72]/60 bg-[#B59E72]/12 px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#E3D6BA] transition-all hover:border-[#B59E72] hover:bg-[#B59E72]/20 hover:text-[#F2EBDD] hover:shadow-[0_0_18px_rgba(181,158,114,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1712]"
              >
                <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
                Back to projects
              </button>

              <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-2xl font-semibold leading-tight text-[#F2EBDD]">
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B59E72]">
                    {selected.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B59E72]/60 bg-[#B59E72]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E3D6BA]">
                  {selected.badge}
                </span>
              </div>

              <div className="hud-divider my-5" />

              {/* Three big slots — Problem / Approach / Result,
                  each rendered VERBATIM from the data fields. */}
              <div className="grid gap-4 md:grid-cols-3">
                {(
                  [
                    ["Problem", selected.problem],
                    ["Approach", selected.approach],
                    ["Result", selected.result],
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
                {selected.technologies.map((tech) => (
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
              {selected.keyMetrics && selected.keyMetrics.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                  {selected.keyMetrics.map((metric) => (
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

              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#B59E72]/20 bg-[#B59E72]/10 px-4 py-2 text-sm font-medium text-[#B59E72] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Visit Web App
                </a>
              )}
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
                    aria-controls="project-detail"
                    onClick={() => setSelectedId(project.id)}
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
      </PageShell>
    </section>
  );
};
