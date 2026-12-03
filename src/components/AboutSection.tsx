import React from "react";
import { Eye, LineChart, Cpu } from "lucide-react";
import { ContourMark } from "./ContourMark";
import { portfolioData } from "../data/portfolioData";

export const AboutSection: React.FC = () => {
  const { about } = portfolioData;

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
      className="pt-24 md:pt-28 pb-16 md:pb-32 bg-[#0a1322]"
    >
      <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">
        {/* Section Header, asymmetric editorial: big serif heading low-left, intro top-right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 md:mb-14">
          <div className="lg:col-span-5 reveal reveal--slide">
            <span className="text-xs font-semibold text-[#f5d76e] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              About Me
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#eef2f8] tracking-tight mt-2">
              AI, Data &amp; Computer Systems
            </h2>
          </div>
          <p className="lg:col-span-7 text-base sm:text-lg text-[#c3cddd] leading-relaxed font-sans lg:pb-2 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            {about.paragraph}
          </p>
        </div>

        {/* Focus Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="reveal reveal--zoom card-lift p-6 rounded-[20px] bg-[#101b31] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                style={{ "--offset": idx === 1 ? "24px" : idx === 2 ? "12px" : "0px", "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
              >
                <div>
                  {/* Pillar Header */}
                  <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
                    <div className="p-2 rounded-full bg-[#c9a227]/15 text-[#f5b04c]">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h3 className="text-sm font-bold text-[#eef2f8] tracking-wide font-sans">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#c3cddd] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};