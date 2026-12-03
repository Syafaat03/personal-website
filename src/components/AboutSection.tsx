import React, { useState } from "react";
import { Eye, LineChart, Cpu } from "lucide-react";
import { ContourMark } from "./ContourMark";
import { SkillsSection } from "./SkillsSection";
import { EducationSection } from "./EducationSection";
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
      className="pt-24 md:pt-28 pb-16 md:pb-32 bg-[#191410]/80"
    >
      <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">
        {/* Section Header, asymmetric: big geometric heading low-left, intro top-right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 md:mb-14">
          <div className="lg:col-span-5 reveal reveal--slide">
            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              About Me
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              AI, Data &amp; Computer Systems
            </h2>
          </div>
          <p className="lg:col-span-7 text-base sm:text-lg text-[#CFC6B4] leading-relaxed font-sans lg:pb-2 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            {about.paragraph}
          </p>
        </div>

        {/* Sub-tabs: Profile (this page), Skills, Education. Skills
            and Education are no longer in the orbit menu; they live
            here. */}
        <div className="flex flex-wrap gap-2 mb-10 md:mb-12" role="tablist" aria-label="About sections">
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
        /* Focus Pillars */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="reveal reveal--zoom card-lift p-6 rounded-[20px] bg-[#1c1712] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                style={{ "--offset": idx === 1 ? "24px" : idx === 2 ? "12px" : "0px", "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
              >
                <div>
                  {/* Pillar Header */}
                  <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
                    <div className="p-2 rounded-full bg-[#B59E72]/15 text-[#B59E72]">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h3 className="text-sm font-bold text-[#F2EBDD] tracking-wide font-sans">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* Skills and Education render embedded (no outer page
            padding/background of their own) when opened as tabs. */}
        {tab === "skills" && <SkillsSection embedded />}
        {tab === "education" && <EducationSection embedded />}
      </div>
    </section>
  );
};