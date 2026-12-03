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

export const SkillsSection: React.FC = () => {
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
      className="pt-12 md:pt-20 pb-16 md:pb-32 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — stacked: heading first, intro underneath (R-05). */}
        <div className="mb-10 md:mb-14">
          <div className="reveal reveal--slide">
            <span className="text-xs font-semibold text-[#7C2D12] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              Expertise
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#111111] tracking-tight mt-2">
              Skills &amp; Competencies
            </h2>
          </div>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-2xl mt-4 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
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
                className={`reveal reveal--fade card-lift p-6 rounded-2xl bg-white border border-black/10 hover:border-black/20 transition-all flex flex-col ${
                  idx === 3 ? "lg:col-span-1" : ""
                }`}
                style={{ "--offset": idx % 3 === 1 ? "20px" : idx % 3 === 2 ? "10px" : "0px", "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-black/10">
                  <div className="p-2 rounded-lg border border-black/10 bg-[#FDEBD7] text-[#B45309]">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-sm font-bold text-[#111111] tracking-wide font-sans">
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
                            ? "bg-[#FDEBD7] text-[#7C2D12] border-black/10 shadow-none"
                            : "bg-white text-slate-700 border-transparent hover:border-black/10"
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