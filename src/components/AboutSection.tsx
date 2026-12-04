import React, { useRef, useState } from "react";
import { Eye, LineChart, Cpu, User, GraduationCap, Award, CheckCircle2, Crosshair, MousePointerClick } from "lucide-react";
import { PythonLogo, PyTorchLogo } from "./BrandLogos";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";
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
   lg:grid, and the mobile block is lg:hidden.
   ROUND 30 (5 Dec 2026 · area 2): desktop About is split with
   MENU BUTTONS (tabs) for its OWN content only — Profile (the
   CHARACTER stat panel, default), Lore (the paragraph), Focus
   (the 3 focus slots). The portrait stays visible on the left
   in ALL tabs; only the right column switches. This is not the
   round-24 veto: that veto was about EXTERNAL navigation buttons
   to the orphaned Skills/Education pages, and nothing here links
   to any other page. Tabs use the same pattern as the
   Credentials page tabs (role=tablist/tab/tabpanel,
   aria-selected, roving tabindex, Arrow keys with wrap).
   The old stacked layout (stat panel + lore panel + full-width
   focus row below the grid) is gone: it needed scrolling and its
   .reveal classes left content STUCK invisible on desktop until
   the user scrolled. There are now NO .reveal classes anywhere
   in this file and no useScrollReveal call — every About element
   renders immediately on load. Paddings/gaps are tightened so
   every tab fits one screen at 1920x900 and 1920x1080 with no
   scrolling (see the height budget in the tab-panel comment).
   Labels are English throughout: "Fokus" is now "Focus" and
   "Kampus" is now "Campus" (desktop stats and the mobile slot).
   ROUND 31 (5 Dec 2026 · item 2): Profile and Lore are merged
   into ONE tab — the Profile tab now holds the CHARACTER stat
   panel AND the lore paragraph together; only Focus stays
   separate. Exactly TWO tabs remain. No text was cut; the
   merged tab is kept compact with the same tight paddings so
   it still fits one screen (see the height budget in the
   tab-panel comment). */
export const AboutSection: React.FC = () => {
  const { about, hero } = portfolioData;

  /* Stat rows — REAL values only, all from portfolioData.ts:
     Role = hero.role; Focus = hero.tags (AI, Computer Vision,
     Data — Systems is the fourth tag and is covered by the Role
     line); Campus = edu-1 issuer; GPA = edu-1 detail
     ("Graduated with a GPA of 3.81"); Status = the site's own
     Contact copy ("Open for … opportunities"). */
  const stats = [
    { label: "Role", value: hero.role },
    { label: "Focus", value: "AI, Computer Vision & Data" },
    { label: "Campus", value: "Universitas Sriwijaya (UNSRI)" },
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
    { id: "campus", label: "Campus", icon: GraduationCap, value: "Universitas Sriwijaya (UNSRI)" },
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

  /* ROUND 30 — desktop tabs for About's OWN content. Same tab
     semantics as the Credentials page: roving tabindex, Arrow
     keys with wrap, focus follows the newly selected tab.
     ROUND 31: exactly TWO tabs — Profile (stat panel + lore
     paragraph together) and Focus. The old Lore tab is gone;
     its paragraph moved into the Profile tab, verbatim. */
  type AboutTabId = "profile" | "focus";

  type AboutTabIcon = React.ComponentType<{ className?: string }>;

  const ABOUT_TABS: { id: AboutTabId; label: string; icon: AboutTabIcon }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "focus", label: "Focus", icon: Crosshair },
  ];

  const [activeTab, setActiveTab] = useState<AboutTabId>("profile");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const dir =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!dir) return;
    e.preventDefault();
    const next = ABOUT_TABS[(idx + dir + ABOUT_TABS.length) % ABOUT_TABS.length];
    setActiveTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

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
            lives in the Profile tab below and is not duplicated.
            ROUND 30: no .reveal class — the header renders
            immediately on load instead of waiting for a scroll. */}
        <div className="mb-4">
          <div>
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
            info panel — no hover-only behaviour.
            ROUND 30: untouched except the "Kampus" slot label,
            which is now "Campus" (English labels, task c). */}
        <div className="lg:hidden">
          {/* Equipment row: 56px slots · portrait · 56px slots */}
          <div className="grid grid-cols-[56px_1fr_56px] gap-2 items-center">
            {/* Left slots — Role, Campus, GPA, Status */}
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

        {/* ROUND 30 — Character Select with tabs. Desktop only:
            hidden below lg. Portrait left, visible in ALL tabs;
            right column is the tab row + ONE panel showing the
            active tab. The old full-width focus row below the
            grid is gone — the 3 focus slots now live in the
            Focus tab, so the page never needs scrolling.
            Height budget at 1920px wide (content 1360px):
            section top pad 96 + header ~104 + grid + bottom
            pad 24. Portrait caps at 400px wide = 500px tall,
            so the grid is 500px and the page totals ~724px —
            inside 900px with ~175px spare, inside 1080px with
            ~355px spare. Right column per tab: Profile ~465px
            (40px tabs + 12px gap + ~254px stat panel + 12px gap
            + ~147px lore panel, paragraph ~3 lines at text-lg
            in the ~900px-wide panel) and Focus ~350px (tabs +
            3 stacked cards ~294px). Both tabs are shorter than
            the portrait, so the portrait sets the page height
            in both tabs. */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-start">
          {/* Portrait photo card — the same studio portrait Hero
              uses, same 4:5 window and edge-fade mask: the mask
              melts the card into the background on all four sides,
              so no hard rectangle shows. Max ~400px wide.
              ROUND 30: no .reveal class — renders immediately. */}
          <div className="lg:col-span-4 w-full max-w-[400px] mx-auto lg:mx-0">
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

          {/* Right column — tab buttons above ONE panel showing
              the active tab's content. */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {/* Tab buttons — small gold-framed buttons in the
                game-UI style, same pattern as the Credentials
                page tabs (active = solid gold). No links to any
                other page: these switch About's own content. */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="About sections"
            >
              {ABOUT_TABS.map((tab, idx) => {
                const TabIcon = tab.icon;
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`about-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="about-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                    className={`min-h-[40px] px-3 py-2 rounded-md font-display text-[11px] font-bold tracking-[0.12em] cursor-pointer transition-all inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                      isActive
                        ? "bg-[#B59E72] text-[#1a1510] border border-[#B59E72]"
                        : "bg-transparent border border-[#5c4928] text-[#F2EBDD] hover:bg-white/5 hover:border-[#B59E72]/60"
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    {tab.label.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Panel area — ONE panel showing the active tab.
                key remounts on tab switch so the enter animation
                replays (same pattern as the Credentials page).
                No .reveal classes inside: content is visible
                immediately, in every tab. */}
            <div
              key={activeTab}
              role="tabpanel"
              id="about-panel"
              aria-labelledby={`about-tab-${activeTab}`}
              className="[animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none]"
            >
              {activeTab === "profile" ? (
                /* ROUND 31 — Profile tab = CHARACTER stat panel
                    + lore paragraph together, stacked with a
                    12px gap. Both panels are unchanged in
                    content; only the lore panel's vertical
                    padding is tightened (py-4 → py-3) so the
                    merged tab stays compact. */
                <div className="flex flex-col gap-3">
                {/* Stat panel — "Grovekeeper"-style: one row per
                    stat, label left, value right. Same
                    gold-bordered panel as the Skills inventory
                    panel. Paddings tightened for round 30
                    (py-3, py-2 rows) so it fits one screen. */}
                <div className="relative rounded-lg border border-[#B59E72]/50 bg-[#221b13]/90 px-4 py-3 sm:px-5">
                  <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#B59E72] rounded-tl-lg" />
                  <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#B59E72] rounded-tr-lg" />
                  <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#B59E72] rounded-bl-lg" />
                  <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#B59E72] rounded-br-lg" />

                  <div className="flex items-center gap-3 mb-2.5" aria-hidden="true">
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
                        className="flex items-baseline justify-between gap-4 py-2 border-b border-[#B59E72]/15 last:border-b-0"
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
                    portfolioData.ts (about.paragraph), in a
                    parchment panel with the hud-frame corner
                    brackets. ROUND 31: moved here from the old
                    Lore tab; py-3 instead of py-4 to keep the
                    merged tab compact. */}
                <div className="hud-frame hud-panel px-5 py-3 sm:px-6">
                  <div className="flex items-center gap-3 mb-2.5" aria-hidden="true">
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
              ) : (
                /* Focus tab — the three pillars, titles and
                    descriptions unchanged, as a vertical stack
                    of compact horizontal cards inside the right
                    column (no longer a full-width row below the
                    grid, so the page never needs scrolling). */
                <div className="flex flex-col gap-3">
                  {pillars.map((pillar) => {
                    const Icon = pillar.icon;

                    return (
                      <div
                        key={pillar.title}
                        className="rounded-xl border border-white/10 bg-[#1c1712] px-4 py-3.5 flex items-start gap-3 hover:border-white/20 transition-all"
                      >
                        <div className="p-1.5 rounded-full bg-[#B59E72]/15 text-[#B59E72] shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-[#F2EBDD] tracking-wide font-sans">
                            {pillar.title}
                          </h3>

                          <p className="text-sm text-[#CFC6B4] leading-relaxed mt-0.5">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </PageShell>
    </section>
  );
};
