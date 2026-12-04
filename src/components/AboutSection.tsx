import React, { useState } from "react";
import { Eye, LineChart, Cpu } from "lucide-react";
import { ContourMark } from "./ContourMark";
import { SkillsSection } from "./SkillsSection";
import { EducationSection } from "./EducationSection";
import { PageShell } from "./PageShell";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolioData";

type AboutTab = "profile" | "skills" | "education";

export const AboutSection: React.FC = () => {
  const { about } = portfolioData;
  /* Sub-tabs (3 Dec 2026 slimming): Skills and Education left the
     main orbit menu, so they live here as tabs on the About page.
     The #/skills and #/education hash routes still render the full
     standalone pages — these tabs are an additional way in, not a
     replacement. Re-running the reveal hook per tab: tab content
     mounts after the page-level hook ran, so without this the new
     .reveal elements would stay invisible. */
  const [tab, setTab] = useState<AboutTab>("profile");
  useScrollReveal(tab);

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
    <section
      id="about"
      className="pt-[88px] md:pt-[96px] pb-6 bg-[#191410]/80"
    >
      {/* ROUND 21 (4 Dec 2026): PageShell — the shared wrapper for
          all pages (max-w 1280px, centred). The old w-full px-5
          sm:px-10 lg:px-16 xl:px-24 outer div is gone; the padding
          now lives in PageShell. Embedded Skills/Education tabs
          render without PageShell (their shell helpers use a plain
          w-full div), so the wrapper is never doubled. */}
      <PageShell>
        {/* Section Header, asymmetric: big geometric heading low-left, intro top-right.
            ROUND 13 (4 Dec 2026 · user: make About as simple as
            possible, like items, no scrolling): heading slimmed
            text-5xl/6xl → text-3xl/4xl, intro text-base/lg → text-sm,
            margins tightened, so the header + tabs + rows fit in
            ONE viewport with no scrolling. Intro text unchanged. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-6">
          <div className="lg:col-span-5 reveal reveal--slide">
            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              About Me
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              AI, Data &amp; Computer Systems
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm text-[#CFC6B4] leading-relaxed font-sans lg:pb-1 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            {about.paragraph}
          </p>
        </div>

        {/* Sub-tabs: Profile (this page), Skills, Education. Skills
            and Education are no longer in the orbit menu; they live
            here. */}
        <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="About sections">
          {(
            [
              { id: "profile", label: "Profile" },
              { id: "skills", label: "Skills" },
              { id: "education", label: "Education" },
            ] as { id: AboutTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`min-h-[44px] px-5 py-2.5 rounded-full font-display text-xs font-bold tracking-[0.18em] cursor-pointer transition-all ${
                tab === t.id
                  ? "bg-[#B59E72] text-[#1a1510]"
                  : "bg-transparent border border-[#5c4928] text-[#F2EBDD] hover:bg-white/5"
              }`}
            >
              {t.label.toUpperCase()}
            </button>
          ))}
        </div>

        {tab === "profile" && (
        /* Focus Pillars — ROUND 14 (4 Dec 2026 · user: "kok manjang
            gituu sih, buat kotak2 ajaa"): the round-13 full-width
            rows stretched too long, so the pillars are compact
            BOXES again in a 3-column grid (icon + title + one-line
            description, dense). Titles and descriptions unchanged.
            Theme unchanged (Royal Classic placeholder — the user
            will decide the theme later). */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                    <Icon className="w-4 h-4" />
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
        )}

        {/* Skills and Education render embedded (no outer page
            padding/background of their own) when opened as tabs. */}
        {tab === "skills" && <SkillsSection embedded />}
        {tab === "education" && <EducationSection embedded />}
      </PageShell>
    </section>
  );
};