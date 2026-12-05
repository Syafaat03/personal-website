import React, { useRef, useState } from "react";
import { Briefcase, Calendar, CheckCircle2, ChevronRight, MapPin } from "lucide-react";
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
  const activeIdx = Math.max(
    0,
    experiences.findIndex((e) => e.id === activeId)
  );

  // ROUND 36b (5 Dec 2026): the ‹ › prev/next arrow buttons are
  // GONE — the user asked for ONE control, and the numbered chips
  // (01/02/03) are it. Keyboard users still move with the arrow
  // keys on the tablist itself (onKeyDown below), which is standard
  // tab behaviour, not a visible control.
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
            {/* ROUND 35, item 8 — discoverability: the quest-log
                header carries the "N / 3" counter next to the
                QUEST LOG title, so it is obvious there are 3
                roles. ROUND 36b (5 Dec 2026): the hint label and
                the ‹ › prev/next buttons are GONE — the user
                asked for ONE control (the numbered chips 01/02/03
                below) and no instructional text ("terkesan catatan
                ai banget"). The counter stays: it is a status
                display, not an instruction. This reuses the
                existing divider row, so it costs no extra
                vertical space. */}
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-px min-w-[12px] flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/40"
              />
              <span
                aria-hidden="true"
                className="whitespace-nowrap font-display text-[13px] tracking-[0.32em] text-[#B59E72] max-sm:text-[12px] max-sm:tracking-[0.22em]"
              >
                ✦ QUEST LOG ✦
              </span>
              <span
                aria-hidden="true"
                className="h-px min-w-[12px] flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/40"
              />
              <span className="shrink-0 whitespace-nowrap font-mono text-[11px] tracking-[0.08em] text-[#E3D6BA]">
                <span className="sm:hidden">
                  {activeIdx + 1} / {experiences.length}
                </span>
                <span className="hidden sm:inline">
                  Role {activeIdx + 1} of {experiences.length}
                </span>
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
              {/* Quest list. ROUND 36b (5 Dec 2026): no hint text
                  here — the numbered chips (01/02/03) are the only
                  switcher and speak for themselves. */}
              <div className="min-w-0">
                <div
                  role="tablist"
                  aria-label="Experience"
                  className="flex flex-row gap-2 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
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
                      className={`relative flex w-auto shrink-0 gap-3 rounded-full border px-4 py-2 text-left transition-colors max-lg:min-h-[44px] max-lg:flex-1 max-lg:justify-center max-lg:px-2 lg:w-full lg:rounded-md lg:p-2.5 ${
                        selected
                          ? "border-[#B59E72] bg-[#B59E72]/12"
                          : "border-white/25 bg-black/20 hover:border-[#B59E72]/60 hover:bg-[#B59E72]/5"
                      }`}
                    >
                      {/* ROUND 36 (5 Dec 2026): the swipeable chip
                          row is GONE. It was overflow-x-auto with
                          full role names, and it desynced: pressing
                          ‹ › changed the detail + counter, but the
                          row never scrolled the newly active chip
                          into view (user's screenshot: counter
                          3 / 3, Perumda detail, chip row still
                          showing 01). The row is now STATIC — 3
                          compact numbered chips, all visible at
                          once, no horizontal scrolling — driven by
                          the same single activeId state as the
                          counter and the detail, so they cannot
                          disagree. The number is the whole chip on
                          mobile: the role name already heads the
                          detail below, and the desktop list (lg+)
                          is untouched. */}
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
                      {/* ROUND 36: on mobile the number IS the chip
                          (role name hidden below) — larger + bolder
                          so the three numbers read as the switcher. */}
                      <span
                        aria-hidden="true"
                        className={`shrink-0 self-center font-mono tracking-[0.08em] lg:hidden ${
                          selected ? "text-[#E3D6BA] text-sm font-semibold" : "text-[#B59E72] text-[13px]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="min-w-0 flex-1 max-lg:hidden">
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
                      {/* ROUND 35, item 8: desktop numbering +
                          chevron — the number marks the role's place
                          in the set of 3, and the chevron on inactive
                          items marks them as tappable, not static
                          cards. The selected item has the gold bar
                          already, so it shows the number only. */}
                      <span
                        aria-hidden="true"
                        className="hidden shrink-0 flex-col items-end justify-between self-stretch py-0.5 lg:flex"
                      >
                        <span
                          className={`font-mono text-[11px] tracking-[0.08em] ${
                            selected ? "text-[#E3D6BA]" : "text-[#B59E72]/75"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        {!selected && (
                          <ChevronRight className="h-4 w-4 text-[#B59E72]" />
                        )}
                      </span>
                    </button>
                  );
                })}
                </div>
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
