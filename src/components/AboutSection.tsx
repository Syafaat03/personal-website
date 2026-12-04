import React, { useState } from "react";
import { Eye, LineChart, Cpu, User, GraduationCap, Award, CheckCircle2, Crosshair, MousePointerClick } from "lucide-react";
import { PythonLogo, PyTorchLogo } from "./BrandLogos";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolioData";

/* ROUND 23 (4 Dec 2026 · item 2): About = Character Select.
   The Profile/Skills/Education tabs are GONE entirely — About is
   profile only. Skills and Education live on their own #/skills
   and #/education routes (see pages.ts); nothing here links to
   them anymore. No section background either (item 1 seam rule:
   only the global .parchment-bg paints the page; panels/cards
   keep their own backgrounds).
   Layout: header (same ornamental pattern as Skills/Experience),
   then a grid — LEFT portrait photo card (~4:5, max ~400px, the
   same studio portrait and edge-fade mask Hero uses), RIGHT a
   "Grovekeeper"-style stat panel (label left, value right) above
   the bio as "lore" in a parchment panel. Below, a full-width
   row of 3 small focus slots. Mobile: single column, portrait
   on top, then stat panel, lore, focus slots stacked.
   ROUND 27 (4 Dec 2026): mobile (< lg) is an equipment screen
   instead — portrait in the centre with 4 tappable slots on
   each side and an info panel below the row that fills with
   the tapped slot's detail; the bio follows as plain text.
   Desktop (lg+) is untouched: the grid below is hidden
   lg:grid, and the mobile block is lg:hidden. */
export const AboutSection: React.FC = () => {
  const { about, hero } = portfolioData;
  useScrollReveal();

  /* Stat rows — REAL values only, all from portfolioData.ts:
     Role = hero.role; Fokus = hero.tags (AI, Computer Vision,
     Data — Systems is the fourth tag and is covered by the Role
     line); Kampus = edu-1 issuer; GPA = edu-1 detail
     ("Graduated with a GPA of 3.81"); Status = the site's own
     Contact copy ("Open for … opportunities"). */
  const stats = [
    { label: "Role", value: hero.role },
    { label: "Fokus", value: "AI, Computer Vision & Data" },
    { label: "Kampus", value: "Universitas Sriwijaya (UNSRI)" },
    { label: "GPA", value: "3.81" },
    { label: "Status", value: "Open for opportunities" },
  ];

  /* ROUND 27 — mobile equipment slots. Values are verbatim from
     the stat rows above / portfolioData; the four tech slots all
     carry the same "Flagship" detail. Default selected = Role. */
  type EquipmentSlot = {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    value: string;
    sub?: string;
  };

  const leftSlots: EquipmentSlot[] = [
    { id: "role", label: "Role", icon: User, value: hero.role },
    { id: "kampus", label: "Kampus", icon: GraduationCap, value: "Universitas Sriwijaya (UNSRI)" },
    { id: "gpa", label: "GPA", icon: Award, value: "3.81", sub: "Graduated with a GPA of 3.81" },
    { id: "status", label: "Status", icon: CheckCircle2, value: "Open for opportunities" },
  ];

  const rightSlots: EquipmentSlot[] = [
    { id: "python", label: "Python", icon: PythonLogo, value: "AI & Computer Vision · Flagship" },
    { id: "pytorch", label: "PyTorch", icon: PyTorchLogo, value: "AI & Computer Vision · Flagship" },
    { id: "yolo", label: "YOLOv11", icon: Crosshair, value: "AI & Computer Vision · Flagship" },
    { id: "sam2", label: "SAM 2", icon: MousePointerClick, value: "AI & Computer Vision · Flagship" },
  ];

  const allSlots = [...leftSlots, ...rightSlots];
  const [selectedSlotId, setSelectedSlotId] = useState("role");
  const selectedSlot = allSlots.find((slot) => slot.id === selectedSlotId) ?? leftSlots[0];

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
    <section id="about" className="pt-[88px] md:pt-[96px] pb-6">
      {/* ROUND 22 (4 Dec 2026): PageShell — the shared wrapper for
          all pages (max-w-[1360px], left-aligned, content starts
          x=320). The old w-full px-5 sm:px-10 lg:px-16 xl:px-24
          outer div is gone; the padding now lives in PageShell. */}
      <PageShell>
        {/* Section Header — same pattern as Skills/Experience:
            ornamental hairline divider with ✦, small mono label,
            title. No description line under the title: the bio
            lives in the lore panel below and is not duplicated. */}
        <div className="mb-5">
          <div className="reveal reveal--slide">
            {/* Ornamental title divider */}
            <div className="flex items-center gap-3 max-w-2xl" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
              <span className="text-[#B59E72] text-xs leading-none">✦</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
            </div>

            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2 mt-3">
              <ContourMark className="w-5 h-5" />
              About Me
            </span>

            <h2 className="text-2xl lg:text-4xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              AI, Data &amp; Computer Systems
            </h2>
          </div>
        </div>

        {/* ROUND 27 — Mobile equipment screen (below lg only).
            Portrait in the centre, 4 tappable slots on each
            side, info panel below the row, then the bio as
            plain text. The portrait markup is the same studio
            photo, 4:5 window, edge-fade mask and scale(1.26)
            crop as the desktop card below. Tap drives the
            info panel — no hover-only behaviour. */}
        <div className="lg:hidden">
          {/* Equipment row: 56px slots · portrait · 56px slots */}
          <div className="grid grid-cols-[56px_1fr_56px] gap-2 items-center">
            {/* Left slots — Role, Kampus, GPA, Status */}
            <div className="flex flex-col gap-3">
              {leftSlots.map((slot) => {
                const SlotIcon = slot.icon;
                const isSelected = selectedSlotId === slot.id;

                return (
                  <div key={slot.id} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-[#B59E72] text-center leading-none">
                      {slot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      aria-pressed={isSelected}
                      aria-label={slot.label}
                      className={`w-14 h-14 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                        isSelected
                          ? "border-[#B59E72] bg-[#B59E72]/25 text-[#F2EBDD]"
                          : "border-[#B59E72]/40 bg-[#1c1712] text-[#B59E72]"
                      }`}
                    >
                      <SlotIcon className="w-6 h-6" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Centre portrait — same photo markup as desktop.
                ROUND 28 (fix 4): the portrait read as a darker
                box than the page — the old 2.5–4% linear edge
                fade was too thin, and the radial vignette +
                inset shadow darkened the edges into a rectangle.
                Now a RADIAL mask melts all four edges into the
                background (solid only in the central ~58% of the
                ray, so the hair, face, sash and medal stay fully
                opaque), and the inner darkening layers are gone
                on mobile — only the warm grade stays. Desktop
                portrait below is untouched. */}
            <div className="w-full max-w-[400px] mx-auto">
              <div
                className="photo-card relative w-full overflow-hidden"
                style={{
                  aspectRatio: "4 / 5",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 78% 78% at 50% 50%, #000 58%, transparent 96%)",
                  maskImage:
                    "radial-gradient(ellipse 78% 78% at 50% 50%, #000 58%, transparent 96%)",
                }}
              >
                <img
                  src="/images/syafaat_photo.jpg"
                  alt={`${hero.fullName}, S.Kom`}
                  width={960}
                  height={1280}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_100%]"
                  style={{
                    filter: "saturate(0.9) contrast(1.05)",
                    transform: "scale(1.26)",
                    transformOrigin: "50% 100%",
                  }}
                />
                {/* Warm colour grade so the photo reads as part of
                    the same dark-gold canvas instead of pasted on. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(165deg, rgba(181,158,114,0.16) 0%, rgba(181,158,114,0.04) 32%, transparent 62%)",
                  }}
                />
              </div>
            </div>

            {/* Right slots — Python, PyTorch, YOLOv11, SAM 2 (labels use the short YOLOv11 form so the 56px slot label stays on one line; the full YOLOv11-seg name lives in Skills/Projects) */}
            <div className="flex flex-col gap-3">
              {rightSlots.map((slot) => {
                const SlotIcon = slot.icon;
                const isSelected = selectedSlotId === slot.id;

                return (
                  <div key={slot.id} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-[#B59E72] text-center leading-none">
                      {slot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      aria-pressed={isSelected}
                      aria-label={slot.label}
                      className={`w-14 h-14 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                        isSelected
                          ? "border-[#B59E72] bg-[#B59E72]/25 text-[#F2EBDD]"
                          : "border-[#B59E72]/40 bg-[#1c1712] text-[#B59E72]"
                      }`}
                    >
                      <SlotIcon className="w-6 h-6" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info panel — fills with the tapped slot's detail.
              No reveal class: its content updates on tap and
              must not depend on a scroll animation. */}
          <div className="hud-frame hud-panel px-5 py-4 mt-4" aria-live="polite">
            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono">
              {selectedSlot.label}
            </span>
            <p className="text-base text-[#F2EBDD] leading-snug mt-1">
              {selectedSlot.value}
            </p>
            {selectedSlot.sub ? (
              <p className="text-sm text-[#CFC6B4] leading-relaxed mt-1">
                {selectedSlot.sub}
              </p>
            ) : null}
          </div>

          {/* Bio — plain text, no panel box around it. */}
          <p className="font-serif text-base text-[#EDE6D6] leading-relaxed mt-5">
            {about.paragraph}
          </p>
        </div>

        {/* Character Select — portrait left, stats + lore right.
            Desktop only: hidden below lg. */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-start">
          {/* Portrait photo card — the same studio portrait Hero
              uses, same 4:5 window and edge-fade mask: the mask
              melts the card into the background on all four sides,
              so no hard rectangle shows. Max ~400px wide. */}
          <div className="reveal lg:col-span-4 w-full max-w-[400px] mx-auto lg:mx-0">
            <div
              className="photo-card relative w-full overflow-hidden"
              style={{
                aspectRatio: "4 / 5",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0, #000 2.5%, #000 96%, transparent 100%), linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0, #000 2.5%, #000 96%, transparent 100%), linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskComposite: "intersect",
              }}
            >
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={960}
                height={1280}
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-[50%_100%]"
                style={{
                  filter: "saturate(0.9) contrast(1.05)",
                  transform: "scale(1.26)",
                  transformOrigin: "50% 100%",
                }}
              />
              {/* Warm colour grade so the photo reads as part of
                  the same dark-gold canvas instead of pasted on. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(181,158,114,0.16) 0%, rgba(181,158,114,0.04) 32%, transparent 62%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.62)_100%)]" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 42px rgba(181,158,114,0.28), inset 0 0 120px rgba(0,0,0,0.35)" }}
              />
            </div>
          </div>

          {/* Right column — stat panel above the lore panel. */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Stat panel — "Grovekeeper"-style: one row per stat,
                label left, value right. Same gold-bordered panel
                as the Skills inventory panel. */}
            <div className="reveal relative rounded-lg border border-[#B59E72]/50 bg-[#221b13]/90 px-4 py-4 sm:px-5" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#B59E72] rounded-tl-lg" />
              <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#B59E72] rounded-tr-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#B59E72] rounded-bl-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#B59E72] rounded-br-lg" />

              <div className="flex items-center gap-3 mb-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
                  ✦&nbsp; CHARACTER &nbsp;✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
              </div>

              <h3 className="sr-only">Character stats</h3>
              <dl>
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[#B59E72]/15 last:border-b-0"
                  >
                    <dt className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono shrink-0">
                      {stat.label}
                    </dt>
                    <dd className="text-sm sm:text-base text-[#F2EBDD] text-right leading-snug">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Lore panel — the bio, verbatim from
                portfolioData.ts (about.paragraph), in a parchment
                panel with the hud-frame corner brackets. */}
            <div className="reveal hud-frame hud-panel px-5 py-5 sm:px-6" style={{ "--reveal-delay": "140ms" } as React.CSSProperties}>
              <div className="flex items-center gap-3 mb-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
                  ✦&nbsp; LORE &nbsp;✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
              </div>

              <h3 className="sr-only">About</h3>
              <p className="font-serif text-base sm:text-lg text-[#EDE6D6] leading-relaxed">
                {about.paragraph}
              </p>
            </div>
          </div>
        </div>

        {/* Focus slots — the three pillars, titles and
            descriptions unchanged, as small boxes in a 3-column
            row below the character grid. */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="reveal rounded-xl border border-white/10 bg-[#1c1712] p-4 hover:border-white/20 transition-all"
                style={{ "--reveal-delay": `${idx * 40}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-1.5 rounded-full bg-[#B59E72]/15 text-[#B59E72]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <h3 className="text-sm font-bold text-[#F2EBDD] tracking-wide font-sans">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-sm text-[#CFC6B4] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </PageShell>
    </section>
  );
};
