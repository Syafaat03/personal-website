import React from "react";
import { GraduationCap, Award, BookOpen, ShieldCheck } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";

const iconMap = {
  education: GraduationCap,
  certification: ShieldCheck,
  training: BookOpen,
  publication: Award,
};

/* Credential BOXES (round 14, 4 Dec 2026 · user: "kok manjang
   gituu sih, buat kotak2 ajaa gapapa tapi informasi dibuat padat
   dan to the point"): the round-13 full-width rows stretched too
   long across the screen, so each credential is now a compact BOX
   in a grid — 5 columns x 2 rows on desktop. Each box is dense and
   to the point: icon + badge, title (max 2 lines), issuer, period
   at the bottom. The long detail paragraphs stay dropped (round
   13) and the theme is unchanged (Royal Classic placeholder — the
   user will decide the theme later). All 10 boxes fit on ONE screen
   with no scrolling.
   ROUND 24 (4 Dec 2026): extracted as the shared EducationBoxes
   component so the combined Credentials page can render a filtered
   subset per tab — education + publication / certification /
   training — with zero duplicated box logic. `types` omitted =
   all 10 boxes. Every box appears exactly once across the three
   credential tabs (types read from portfolioData, no invented
   grouping).
 * ROUND 30 (5 Dec 2026 · area 3): CENTRING RULE — when a tab
 * holds THREE OR FEWER boxes, the boxes sit CENTRED in the
 * panel (the 2-box Education / Certifications tabs read as lost
 * in the wide panel); with MORE THAN THREE items the standard
 * 2/3/5-column grid stays left-aligned (Training 6, standalone
 * Education 10). It is a rule on the count, not a one-off for
 * the current tabs. Mechanism: the centred template is
 * repeat(N, minmax(0, 256px)) with justify-center — the tracks
 * span only the N items, so the group centres; below the 256px
 * cap the tracks share the panel like the normal grid, so sm/lg
 * keep the same box widths as before, and mobile stays a
 * full-width single column (base grid-cols-1, the sm: template
 * only applies from sm up). 256px is the natural box width at
 * the 1360px PageShell (xl 5-column: (1328 - 4*12) / 5). */
const CENTRED_COLS: Record<number, string> = {
  1: "sm:grid-cols-[repeat(1,minmax(0,256px))]",
  2: "sm:grid-cols-[repeat(2,minmax(0,256px))]",
  3: "sm:grid-cols-[repeat(3,minmax(0,256px))]",
};
export const EducationBoxes: React.FC<{ types?: string[] }> = ({
  types,
}) => {
  const { educationAndCertifications } = portfolioData;
  const items = types
    ? educationAndCertifications.filter((item) => types.includes(item.type))
    : educationAndCertifications;
  const centred = items.length > 0 && items.length <= 3;

  return (
    <div
      className={
        centred
          ? `grid grid-cols-1 gap-3 justify-center ${CENTRED_COLS[items.length] ?? ""}`
          : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3"
      }
    >
      {items.map((item, idx) => {
        const Icon = iconMap[item.type] || Award;

        return (
          <div
            key={item.id}
            className="reveal flex flex-col rounded-xl border border-white/10 bg-[#1c1712] p-3 hover:border-white/20 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200"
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
  );
};

/* Standalone Education page (#/education): the thin wrapper —
   section + PageShell + header — around the shared box grid above
   (all 10 boxes). Filtered subsets of the same grid render inside
   the combined Credentials page (#/credentials) as its Education /
   Certifications / Training tabs. */
export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="pt-[88px] md:pt-[96px] pb-6">
      {/* ROUND 23 (4 Dec 2026 · seam fix): NO background on this
          section — only the global .parchment-bg paints the page.
          The old bg-[#16120c]/80 was the pasted dark block.
          The embedded About-tab branch is GONE (round 23: About
          no longer has tabs), so this is standalone-only inside
          the shared <PageShell> (max-w 1360px, left-aligned). */}
      <PageShell>
        {/* Section Header — ROUND 13 (4 Dec 2026 · user: make About
            as simple as possible, like items, no scrolling): slimmed
            heading + one-line intro. */}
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

        <EducationBoxes />
      </PageShell>
    </section>
  );
};
