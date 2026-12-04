import React from "react";
import { GraduationCap, Award, BookOpen, ShieldCheck } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";

/* ROUND 21 — PageShell (4 Dec 2026): same pattern as Skills —
   standalone renders inside the shared <PageShell> (max-w 1280px,
   centred); the embedded About-tab branch renders in a plain
   w-full div so the wrapper is not doubled. */
const EducationShell: React.FC<{
  embedded: boolean;
  children: React.ReactNode;
}> = ({ embedded, children }) =>
  embedded ? (
    <div className="w-full">{children}</div>
  ) : (
    <PageShell>{children}</PageShell>
  );

export const EducationSection: React.FC<{ embedded?: boolean }> = ({
  embedded = false,
}) => {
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
      className={
        embedded
          ? "pb-4"
          : "pt-[88px] md:pt-[96px] pb-6 bg-[#16120c]/80"
      }
    >
      <EducationShell embedded={embedded}>
        {/* Section Header — ROUND 13 (4 Dec 2026 · user: make About
            as simple as possible, like items, no scrolling): slimmed
            heading + one-line intro. Hidden when embedded as an
            About tab — the tab label already says "Education". */}
        {!embedded && (
          <div className="mb-5">
            <div className="reveal reveal--slide">
              <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2">
                <ContourMark className="w-5 h-5" />
                Credentials
              </span>

              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
                Education &amp; Credentials
              </h2>
            </div>
            <p className="text-sm text-[#CFC6B4] leading-relaxed font-sans max-w-2xl mt-2 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
              Academic degree, professional certifications, AI training, and publications.
            </p>
          </div>
        )}

        {/* Credential BOXES (round 14, 4 Dec 2026 · user: "kok
            manjang gituu sih, buat kotak2 ajaa gapapa tapi
            informasi dibuat padat dan to the point"): the round-13
            full-width rows stretched too long across the screen, so
            each credential is now a compact BOX in a grid — 5
            columns x 2 rows on desktop. Each box is dense and
            to the point: icon + badge, title (max 2 lines),
            issuer, period at the bottom. The long detail
            paragraphs stay dropped (round 13) and the theme is
            unchanged (Royal Classic placeholder — the user will
            decide the theme later). All 10 boxes fit on ONE screen
            with no scrolling. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {educationAndCertifications.map((item, idx) => {
            const Icon = iconMap[item.type] || Award;

            return (
              <div
                key={item.id}
                className="reveal flex flex-col rounded-xl border border-white/10 bg-[#1c1712] p-3 hover:border-white/20 transition-all"
                style={{ "--reveal-delay": `${idx * 40}ms` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 shrink-0 rounded-full border border-white/10 bg-[#B59E72]/15 flex items-center justify-center text-[#B59E72]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#B59E72]/15 text-[11px] font-medium text-[#B59E72] font-sans">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#F2EBDD] font-sans leading-snug line-clamp-2">
                  {item.title}
                </h3>

                <div className="text-xs font-medium text-[#B59E72] font-sans mt-1">
                  {item.issuer}
                </div>

                <div className="mt-auto pt-2 text-xs text-[#F2EBDD] font-semibold font-sans">
                  {item.periodOrYear}
                </div>
              </div>
            );
          })}
        </div>
      </EducationShell>
    </section>
  );
};
