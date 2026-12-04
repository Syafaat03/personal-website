import React from "react";
import { Eye, LineChart, Cpu } from "lucide-react";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolioData";

/* ROUND 23 (4 Dec 2026 · item 2): About = Character Select.
   The Profile/Skills/Education tabs are GONE entirely — About is
   profile only. Skills and Education live on their own #/skills
   and #/education routes (see pages.ts); nothing here links to
   them anymore. No section background either (item 1 seam rule:
   only the global .parchment-bg paints the page; panels/cards
   keep their own backgrounds).
   Layout: header (same ornamental pattern as Skills/Experience),
   then a grid — LEFT portrait photo card (~4:5, max ~400px, the
   same studio portrait and edge-fade mask Hero uses), RIGHT a
   "Grovekeeper"-style stat panel (label left, value right) above
   the bio as "lore" in a parchment panel. Below, a full-width
   row of 3 small focus slots. Mobile: single column, portrait
   on top, then stat panel, lore, focus slots stacked. */
export const AboutSection: React.FC = () => {
  const { about, hero } = portfolioData;
  useScrollReveal();

  /* Stat rows — REAL values only, all from portfolioData.ts:
     Role = hero.role; Fokus = hero.tags (AI, Computer Vision,
     Data — Systems is the fourth tag and is covered by the Role
     line); Kampus = edu-1 issuer; GPA = edu-1 detail
     ("Graduated with a GPA of 3.81"); Status = the site's own
     Contact copy ("Open for … opportunities"). */
  const stats = [
    { label: "Role", value: hero.role },
    { label: "Fokus", value: "AI, Computer Vision & Data" },
    { label: "Kampus", value: "Universitas Sriwijaya (UNSRI)" },
    { label: "GPA", value: "3.81" },
    { label: "Status", value: "Open for opportunities" },
  ];

  const pillars = [
    {
      icon: Eye,
      title: "AI & Computer Vision",
      desc: "Building computer vision solutions for image detection, segmentation, classification, and medical imaging.",
    },
    {
      icon: LineChart,
      title: "Data & Machine Learning",
      desc: "Applying machine learning, feature engineering, statistical analysis, and time-series forecasting to real-world data.",
    },
    {
      icon: Cpu,
      title: "Systems & Software",
      desc: "Working across computer systems, networking, IoT, and software development to build practical technical solutions.",
    },
  ];

  return (
    <section id="about" className="pt-[88px] md:pt-[96px] pb-6">
      {/* ROUND 22 (4 Dec 2026): PageShell — the shared wrapper for
          all pages (max-w-[1360px], left-aligned, content starts
          x=320). The old w-full px-5 sm:px-10 lg:px-16 xl:px-24
          outer div is gone; the padding now lives in PageShell. */}
      <PageShell>
        {/* Section Header — same pattern as Skills/Experience:
            ornamental hairline divider with ✦, small mono label,
            title. No description line under the title: the bio
            lives in the lore panel below and is not duplicated. */}
        <div className="mb-5">
          <div className="reveal reveal--slide">
            {/* Ornamental title divider */}
            <div className="flex items-center gap-3 max-w-2xl" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
              <span className="text-[#B59E72] text-xs leading-none">✦</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
            </div>

            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2 mt-3">
              <ContourMark className="w-5 h-5" />
              About Me
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              AI, Data &amp; Computer Systems
            </h2>
          </div>
        </div>

        {/* Character Select — portrait left, stats + lore right. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Portrait photo card — the same studio portrait Hero
              uses, same 4:5 window and edge-fade mask: the mask
              melts the card into the background on all four sides,
              so no hard rectangle shows. Max ~400px wide. */}
          <div className="reveal lg:col-span-4 w-full max-w-[400px] mx-auto lg:mx-0">
            <div
              className="photo-card relative w-full overflow-hidden"
              style={{
                aspectRatio: "4 / 5",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0, #000 2.5%, #000 96%, transparent 100%), linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0, #000 2.5%, #000 96%, transparent 100%), linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskComposite: "intersect",
              }}
            >
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={960}
                height={1280}
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-[50%_100%]"
                style={{
                  filter: "saturate(0.9) contrast(1.05)",
                  transform: "scale(1.26)",
                  transformOrigin: "50% 100%",
                }}
              />
              {/* Warm colour grade so the photo reads as part of
                  the same dark-gold canvas instead of pasted on. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(181,158,114,0.16) 0%, rgba(181,158,114,0.04) 32%, transparent 62%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.62)_100%)]" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 42px rgba(181,158,114,0.28), inset 0 0 120px rgba(0,0,0,0.35)" }}
              />
            </div>
          </div>

          {/* Right column — stat panel above the lore panel. */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Stat panel — "Grovekeeper"-style: one row per stat,
                label left, value right. Same gold-bordered panel
                as the Skills inventory panel. */}
            <div className="reveal relative rounded-lg border border-[#B59E72]/50 bg-[#221b13]/90 px-4 py-4 sm:px-5" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#B59E72] rounded-tl-lg" />
              <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#B59E72] rounded-tr-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#B59E72] rounded-bl-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#B59E72] rounded-br-lg" />

              <div className="flex items-center gap-3 mb-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
                  ✦&nbsp; CHARACTER &nbsp;✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
              </div>

              <h3 className="sr-only">Character stats</h3>
              <dl>
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[#B59E72]/15 last:border-b-0"
                  >
                    <dt className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono shrink-0">
                      {stat.label}
                    </dt>
                    <dd className="text-sm sm:text-base text-[#F2EBDD] text-right leading-snug">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Lore panel — the bio, verbatim from
                portfolioData.ts (about.paragraph), in a parchment
                panel with the hud-frame corner brackets. */}
            <div className="reveal hud-frame hud-panel px-5 py-5 sm:px-6" style={{ "--reveal-delay": "140ms" } as React.CSSProperties}>
              <div className="flex items-center gap-3 mb-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
                  ✦&nbsp; LORE &nbsp;✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
              </div>

              <h3 className="sr-only">About</h3>
              <p className="font-serif text-base sm:text-lg text-[#EDE6D6] leading-relaxed">
                {about.paragraph}
              </p>
            </div>
          </div>
        </div>

        {/* Focus slots — the three pillars, titles and
            descriptions unchanged, as small boxes in a 3-column
            row below the character grid. */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="reveal rounded-xl border border-white/10 bg-[#1c1712] p-4 hover:border-white/20 transition-all"
                style={{ "--reveal-delay": `${idx * 40}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-1.5 rounded-full bg-[#B59E72]/15 text-[#B59E72]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <h3 className="text-sm font-bold text-[#F2EBDD] tracking-wide font-sans">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-sm text-[#CFC6B4] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </PageShell>
    </section>
  );
};
