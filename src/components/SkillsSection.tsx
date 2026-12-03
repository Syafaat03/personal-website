import React from "react";
import {
  BrainCircuit,
  BarChart3,
  Network,
  Code2,
  Users,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";

export const SkillsSection: React.FC<{ embedded?: boolean }> = ({
  embedded = false,
}) => {
  const { skills } = portfolioData;

  const categoryIcons = [
    BrainCircuit,
    BarChart3,
    Network,
    Code2,
    Users,
  ];

  return (
    <section
      id="skills"
      className={
        embedded
          ? "pb-8"
          : "pt-24 md:pt-28 pb-16 md:pb-32 bg-[#1c1712]/80"
      }
    >
      <div className={embedded ? "w-full" : "w-full px-5 sm:px-10 lg:px-16 xl:px-24"}>
        {/* Section Header, stacked: heading first, intro underneath (R-05). */}
        <div className="mb-10 md:mb-14">
          <div className="reveal reveal--slide">
            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              Expertise
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              Skills &amp; Competencies
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#CFC6B4] leading-relaxed font-sans max-w-2xl mt-4 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            A practical toolkit spanning artificial intelligence, data,
            computer systems, software, and collaborative problem-solving.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, idx) => {
            const Icon = categoryIcons[idx % categoryIcons.length];

            return (
              <div
                key={category.title}
                className={`reveal reveal--fade card-lift p-6 rounded-2xl bg-[#1c1712] border border-white/10 hover:border-white/20 transition-all flex flex-col ${
                  idx === 3 ? "lg:col-span-1" : ""
                }`}
                style={{ "--offset": idx % 3 === 1 ? "20px" : idx % 3 === 2 ? "10px" : "0px", "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
                  <div className="p-2 rounded-lg border border-white/10 bg-[#B59E72]/15 text-[#B59E72]">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-sm font-bold text-[#F2EBDD] tracking-wide font-sans">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => {
                    const isCore = skillIdx < 3;

                    return (
                      <span
                        key={skill}
                        className={`skill-badge px-3 py-1.5 rounded-lg text-xs font-medium font-sans border transition-colors ${
                          isCore
                            ? "bg-[#B59E72]/15 text-[#B59E72] border-white/10 shadow-none"
                            : "bg-[#1c1712] text-[#CFC6B4] border-transparent hover:border-white/10"
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};