import React, { useRef, useState } from "react";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";

const isCurrent = (period: string) => /present/i.test(period);

const StatusPill: React.FC<{ current: boolean }> = ({ current }) =>
  current ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B59E72]/60 bg-[#B59E72]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E3D6BA]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#B59E72]" />
      Active
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CFC6B4]/80">
      <CheckCircle2 className="h-3.5 w-3.5" />
      Completed
    </span>
  );

export const ExperienceSection: React.FC = () => {
  const { experiences } = portfolioData;
  const [activeId, setActiveId] = useState(experiences[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = experiences.find((e) => e.id === activeId) ?? experiences[0];

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const dir =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!dir) return;
    e.preventDefault();
    const next = experiences[(idx + dir + experiences.length) % experiences.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  // ROUND 23 fix: the section top padding MUST clear the FIXED
  // navbar (~72px) — the first no-scroll pass used pt-4, which put
  // the divider + "Experience" label UNDER the navbar, overlapping
  // the brand. pt-[88px]/[96px] matches the other pages; the page
  // still fits 900px (section ~667px < 828px page-view floor), so
  // no scrollbar appears.
  return (
    <section id="experience" className="pt-[88px] md:pt-[96px] pb-4">
      <PageShell>
        <div>
          {/* Header: same structure as Skills so both pages line up */}
          <div className="reveal reveal--slide">
            <div className="mb-3 flex items-center gap-4" aria-hidden="true">
              <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-transparent to-[#B59E72]/50" />
              <span className="text-[10px] text-[#B59E72]">✦</span>
              <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-[#B59E72]/50 to-transparent" />
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B59E72]">
              <ContourMark className="h-5 w-5" />
              Experience
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F2EBDD]">
              Professional Experience
            </h2>
            <p className="mt-2 max-w-[60ch] font-sans text-[13px] leading-relaxed text-[#CFC6B4]">
              Internships in AI research, spatial data mapping, and utility analytics.
            </p>
          </div>

          {/* Quest log panel */}
          <div className="hud-frame reveal reveal--fade mt-5 bg-[#1c1712]/70 p-4 sm:p-4">
            <div className="mb-3.5 flex items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/40" />
              <span className="font-display text-[13px] tracking-[0.32em] text-[#B59E72]">
                ✦ QUEST LOG ✦
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/40" />
            </div>

            <div className="grid gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
              {/* Quest list */}
              <div
                role="tablist"
                aria-label="Experience"
                className="flex flex-row gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
              >
                {experiences.map((exp, idx) => {
                  const selected = exp.id === active.id;
                  return (
                    <button
                      key={exp.id}
                      ref={(el) => {
                        tabRefs.current[exp.id] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`exp-tab-${exp.id}`}
                      aria-selected={selected}
                      aria-controls="exp-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveId(exp.id)}
                      onKeyDown={(e) => onKeyDown(e, idx)}
                      className={`relative flex w-auto shrink-0 gap-3 rounded-full border px-4 py-2 text-left transition-colors max-lg:min-h-[44px] lg:w-full lg:rounded-md lg:p-2.5 ${
                        selected
                          ? "border-[#B59E72] bg-[#B59E72]/12"
                          : "border-white/10 bg-black/10 hover:border-[#B59E72]/50"
                      }`}
                    >
                      {selected && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-[#B59E72] max-lg:hidden"
                        />
                      )}
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border max-lg:hidden ${
                          selected
                            ? "border-[#B59E72] bg-[#B59E72]/15 text-[#B59E72]"
                            : "border-white/15 text-[#CFC6B4]"
                        }`}
                      >
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-semibold leading-snug text-[#F2EBDD] max-lg:whitespace-nowrap">
                          {exp.role}
                        </span>
                        <span className="mt-0.5 line-clamp-3 block text-[11px] leading-snug text-[#B59E72] max-lg:hidden">
                          {exp.institution}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-[#CFC6B4] max-lg:hidden">
                          {exp.period}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quest detail. ROUND 28 (fix 6): on mobile the
                  outer Quest Log panel AND this card each had a
                  border + background + padding, so the text column
                  narrowed inside a double frame. Below lg the card
                  is bare (no border, background, or padding) and
                  the outer panel's 16px padding is the only frame;
                  lg+ keeps the card as it was. */}
              <div
                key={active.id}
                role="tabpanel"
                id="exp-panel"
                aria-labelledby={`exp-tab-${active.id}`}
                className="rounded-none border-0 bg-transparent p-0 [animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none] lg:rounded-md lg:border lg:border-white/10 lg:bg-black/15 lg:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-tight text-[#F2EBDD]">
                      {active.role}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#B59E72]">{active.institution}</p>
                  </div>
                  <StatusPill current={isCurrent(active.period)} />
                </div>

                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#CFC6B4]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {active.period}
                  </span>
                  {active.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {active.location}
                    </span>
                  )}
                </div>

                <div className="hud-divider my-3.5" />

                <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_230px]">
                  <div>
                    <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59E72]">
                      Contributions
                    </h4>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                      {active.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="relative max-w-[72ch] pl-5 font-sans text-[13px] leading-snug text-[#CFC6B4]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[9px] h-1.5 w-1.5 rotate-45 bg-[#B59E72]"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {active.technologies && active.technologies.length > 0 && (
                    <aside className="xl:border-l xl:border-white/10 xl:pl-6">
                      <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59E72]">
                        Toolkit
                      </h4>
                      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                        {active.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[#B59E72]/35 bg-[#B59E72]/10 px-2 py-0.5 font-mono text-[11px] text-[#E3D6BA]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </aside>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </section>
  );
};
