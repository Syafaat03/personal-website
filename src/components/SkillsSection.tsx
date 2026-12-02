import React from "react";
import {
  BrainCircuit,
  BarChart3,
  Network,
  Code2,
  Users,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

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
      className="pt-16 md:pt-20 pb-28 md:pb-36 bg-[#DCEAF7]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 md:mb-10">
          <span className="text-xs font-semibold text-[#B45309] tracking-wider uppercase font-mono">
            Expertise
          </span>

          <h2 className="text-4xl sm:text-5xl font-semibold text-[#111111] tracking-tight mt-2">
            Skills &amp; Competencies
          </h2>

          <p className="text-base text-slate-600 leading-relaxed font-sans mt-4">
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
                className={`p-6 rounded-[24px] bg-white border border-black/10 hover:border-black/20 transition-all flex flex-col ${
                  idx === 3 ? "lg:col-span-1" : ""
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-black/10">
                  <div className="p-2 rounded-xl bg-[#FDEBD7] text-[#B45309]">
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
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium font-sans border transition-colors ${
                          isCore
                            ? "bg-[#FDEBD7] text-[#B45309] border-black/10 shadow-none"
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