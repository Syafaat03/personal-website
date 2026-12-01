import React from "react";
import { Eye, LineChart, Cpu } from "lucide-react";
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
      className="pt-16 md:pt-20 pb-28 md:pb-36 border-t border-slate-800/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 md:mb-10">
          <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase font-mono">
            About Me
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            AI, Data &amp; Computer Systems
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans mt-6">
            {about.paragraph}
          </p>
        </div>

        {/* Focus Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-[#090E18]/40 border border-slate-800/60 hover:border-slate-700/80 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Pillar Header */}
                  <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-800/40">
                    <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h3 className="text-sm font-bold text-white tracking-wide font-sans">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed">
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