import re

content = """import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-28 md:py-36 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase font-mono">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Professional Experience &amp; Internships
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans mt-4">
            Practical domain experience across municipal utility data analytics, enterprise IT support, and hardware systems.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-[800px]">
          {/* Vertical Line */}
          <div className="absolute left-[19px] top-3 bottom-8 w-[1px] bg-gradient-to-b from-slate-800 via-slate-800/50 to-transparent" />
          
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-14 mb-8 last:mb-0">
              
              {/* Entry Dot */}
              <div className="absolute left-[11px] top-[22px] w-[17px] h-[17px] rounded-full bg-[#060910] border border-cyan-500/60 flex items-center justify-center z-10 shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>

              {/* Split Card */}
              <div className="border border-slate-800/60 rounded-xl bg-[#090E18]/40 hover:border-slate-700/80 transition-all flex flex-col md:flex-row overflow-hidden">
                
                {/* Card Meta (Left) */}
                <div className="p-5 md:p-[22px_20px] border-b md:border-b-0 md:border-r border-slate-800/60 flex flex-row md:flex-col items-center md:items-start flex-wrap md:flex-nowrap gap-3 md:w-[220px] shrink-0 bg-[#0C1220]/20">
                  <div className="w-[34px] h-[34px] rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Briefcase className="w-[16px] h-[16px]" />
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <h3 className="font-bold text-[15.5px] text-white leading-snug font-sans">
                      {exp.role}
                    </h3>
                    <div className="text-[12.5px] text-cyan-400 mt-1 font-sans">
                      {exp.institution}
                    </div>
                  </div>
                  <div className="mt-auto md:mt-4 font-mono text-[11px] text-slate-500 flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-800/60 rounded-md ml-auto md:ml-0 bg-[#060910]">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Card Body (Right) */}
                <div className="p-5 md:p-[22px_24px] flex-1">
                  <ul className="flex flex-col gap-3 m-0 p-0 list-none">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="relative pl-4 text-[13.5px] text-slate-300 leading-relaxed max-w-[55ch] font-sans">
                        <div className="absolute left-0 top-2 w-1 h-1 rounded-full bg-slate-600" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
"""

with open('src/components/ExperienceSection.tsx', 'w') as f:
    f.write(content)

