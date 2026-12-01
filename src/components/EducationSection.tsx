import React from "react";
import { GraduationCap, Award, BookOpen, ShieldCheck } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export const EducationSection: React.FC = () => {
  const { educationAndCertifications } = portfolioData;

  const iconMap = {
    education: GraduationCap,
    certification: ShieldCheck,
    training: BookOpen,
    publication: Award,
  };

  return (
    <section
      id="education"
      className="pt-16 md:pt-20 pb-28 md:pb-36 border-t border-slate-800/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 md:mb-10">
          <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase font-mono">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Education &amp; Credentials
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans mt-4">
            Academic degree, professional network certifications, specialized
            AI and automation training, and scientific publications.
          </p>
        </div>

        {/* Credential cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {educationAndCertifications.map((item) => {
            const Icon = iconMap[item.type] || Award;

            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-[#090E18]/40 border border-slate-800/60 hover:border-slate-700/80 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#060910] text-xs font-medium text-slate-400 font-sans">
                      {item.badge}
                    </span>
                  </div>

                  {/* Fixed 2-line slot: keeps 1-line and 2-line titles ending at the same Y */}
                  <h3 className="text-base font-bold text-white mb-1.5 font-sans line-clamp-2 min-h-[2.6rem] leading-[1.3]">
                    {item.title}
                  </h3>

                  {/* Fixed 1-line slot for issuer/org */}
                  <div className="text-xs font-medium text-cyan-400 mb-3 font-sans line-clamp-1 min-h-[1rem]">
                    {item.issuer}
                  </div>

                  {/* Fixed 3-line slot for the description, regardless of actual length */}
                  {item.detail && (
                    <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3 min-h-[3.75rem]">
                      {item.detail}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/40 font-sans text-xs text-slate-400 flex items-center justify-between">
                  <span>Period:</span>
                  <span className="text-slate-200 font-semibold">
                    {item.periodOrYear}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};