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
      className="pt-16 md:pt-20 pb-28 md:pb-36 bg-[#EDE7F3]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — asymmetric editorial: big serif heading low-left, intro top-right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 md:mb-14">
          <div className="lg:col-span-5 reveal">
            <span className="text-xs font-semibold text-[#B45309] tracking-wider uppercase font-mono">
              Credentials
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#111111] tracking-tight mt-2">
              Education &amp; Credentials
            </h2>
          </div>
          <p className="lg:col-span-7 text-base sm:text-lg text-slate-600 leading-relaxed font-sans lg:pb-2 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            Academic degree, professional network certifications, specialized
            AI and automation training, and scientific publications.
          </p>
        </div>

        {/* Credential cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {educationAndCertifications.map((item, idx) => {
            const Icon = iconMap[item.type] || Award;

            return (
              <div
                key={item.id}
                className="reveal card-lift p-6 rounded-[24px] bg-white border border-black/10 hover:border-black/20 transition-all flex flex-col justify-between"
                style={{ "--offset": idx % 4 === 1 ? "16px" : idx % 4 === 2 ? "32px" : idx % 4 === 3 ? "16px" : "0px", "--reveal-delay": `${(idx % 4) * 80}ms` } as React.CSSProperties}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FDEBD7] flex items-center justify-center text-[#B45309]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-white text-xs font-medium text-slate-600 font-sans">
                      {item.badge}
                    </span>
                  </div>

                  {/* Fixed 2-line slot: keeps 1-line and 2-line titles ending at the same Y */}
                  <h3 className="text-base font-bold text-[#111111] mb-1.5 font-sans line-clamp-2 min-h-[2.6rem] leading-[1.3]">
                    {item.title}
                  </h3>

                  {/* Fixed 1-line slot for issuer/org */}
                  <div className="text-xs font-medium text-[#B45309] mb-3 font-sans line-clamp-1 min-h-[1rem]">
                    {item.issuer}
                  </div>

                  {/* Fixed 3-line slot for the description, regardless of actual length */}
                  {item.detail && (
                    <p className="text-xs text-slate-600 leading-relaxed font-sans line-clamp-3 min-h-[3.75rem]">
                      {item.detail}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-black/10 font-sans text-xs text-slate-600 flex items-center justify-between">
                  <span>Period:</span>
                  <span className="text-slate-800 font-semibold">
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