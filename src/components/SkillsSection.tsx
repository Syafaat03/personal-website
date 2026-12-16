import React, { useState } from "react";
import {
  BrainCircuit,
  BarChart3,
  Network,
  Code2,
  Users,
  Brain,
  Eye,
  Crosshair,
  MousePointerClick,
  WandSparkles,
  ScanSearch,
  Slice,
  Tags,
  Image as ImageIcon,
  Bot,
  SlidersHorizontal,
  Trees,
  TreePine,
  Cat,
  ChartLine,
  Waves,
  Table,
  TrendingUp,
  FlaskConical,
  Sheet,
  Sigma,
  Calculator,
  ChartPie,
  Database,
  Route,
  Split,
  Wifi,
  Wrench,
  LifeBuoy,
  CircuitBoard,
  Cpu,
  Radio,
  LayoutDashboard,
  Terminal,
  Braces,
  Flame,
  KeyRound,
  AppWindow,
  Workflow,
  Rocket,
  Crown,
  Handshake,
  Microscope,
  Beaker,
  Lightbulb,
  Presentation,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ContourMark } from "./ContourMark";
import {
  PythonLogo,
  PyTorchLogo,
  TensorFlowLogo,
  OpenCVLogo,
} from "./BrandLogos";
import { PageShell } from "./PageShell";

/* REAL ICONS (round 16, 4 Dec 2026 · user: "Ikon huruf kurang
   membedakan" — three slots showed "I", two showed "O"). The
   first-letter Cinzel glyph is GONE. Every skill gets a distinct
   icon: OFFICIAL BRAND LOGOS (Simple Icons path data, CC0, in the
   official brand colours — see BrandLogos.tsx) for Python, PyTorch,
   TensorFlow and OpenCV, and LUCIDE icons (lucide-react, already a
   project dependency) for everything else. No two skills in the
   SAME category share an icon — the three "I" skills are Slice /
   Tags / Image and the two "O" skills are ScanSearch / the OpenCV
   logo. Full per-skill mapping is documented in DESIGN.md. */
type SkillIcon = React.ComponentType<{ className?: string }>;

const SKILL_ICONS: Record<string, SkillIcon> = {
  // AI & Computer Vision
  Python: PythonLogo,
  "Deep Learning": Brain,
  "Computer Vision": Eye,
  "YOLOv11-seg": Crosshair,
  "SAM 2": MousePointerClick,
  "SAM 3": WandSparkles,
  "Object Detection": ScanSearch,
  "Image Segmentation": Slice,
  "Image Classification": Tags,
  "Image Processing": ImageIcon,
  PyTorch: PyTorchLogo,
  TensorFlow: TensorFlowLogo,
  OpenCV: OpenCVLogo,
  // Machine Learning & Data
  "Machine Learning": Bot,
  "Feature Engineering": SlidersHorizontal,
  XGBoost: Trees,
  "Random Forest": TreePine,
  CatBoost: Cat,
  ARIMA: ChartLine,
  "Holt-Winters": Waves,
  "Data Analysis": Table,
  "SQL (SQLite)": Database,
  "Time Series Forecasting": TrendingUp,
  "Scikit-learn": FlaskConical,
  Pandas: Sheet,
  NumPy: Sigma,
  Statsmodels: Calculator,
  "Data Visualization": ChartPie,
  // Systems, Networking & IoT
  "Computer Networking": Network,
  "Routing & Switching": Route,
  VLAN: Split,
  "Wireless Networking": Wifi,
  "Network Troubleshooting": Wrench,
  "IT Support": LifeBuoy,
  "Hardware Troubleshooting": CircuitBoard,
  ESP32: Cpu,
  "MQTT / HTTP": Radio,
  ThingsBoard: LayoutDashboard,
  Linux: Terminal,
  // Web & Software
  JavaScript: Braces,
  Firebase: Flame,
  "Firebase Authentication": KeyRound,
  "Web Application Development": AppWindow,
  "Application Logic": Workflow,
  Deployment: Rocket,
  // Professional Skills
  "Team Leadership": Crown,
  "Team Collaboration": Handshake,
  "Research Methodology": Microscope,
  "Experimental Analysis": Beaker,
  "Data-Driven Problem Solving": Lightbulb,
  "Technical Presentation": Presentation,
};

/* RARITY TIERS — by skill TYPE (round 16, 4 Dec 2026 · user:
   "Warna rarity belum bermakna" — the old legend said colour =
   list order, so almost every slot was green and carried no
   information). Gold now means FLAGSHIP: exactly the 5 core skills
   the user named (Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3).
   Purple = Core (the existing first-3-per-category "core" flag,
   excluding the gold ones). Blue = named tools & frameworks
   (concrete technologies: TensorFlow, OpenCV, Scikit-learn,
   Pandas, NumPy, ARIMA, Holt-Winters, ESP32, MQTT/HTTP,
   ThingsBoard, Linux, Firebase is core, etc. — see TOOL_SKILLS).
   Green = concepts, methods & practices (everything else, incl.
   soft skills). The tiers describe the skill TYPE, verifiable
   from the data — they are NOT a proficiency claim (no
   proficiency data exists in portfolioData.ts). Full per-skill
   tier mapping is documented in DESIGN.md. */
type Rarity = "gold" | "purple" | "blue" | "green";

const FLAGSHIP = new Set([
  "Python",
  "PyTorch",
  "YOLOv11-seg",
  "SAM 2",
  "SAM 3",
]);

const TOOL_SKILLS = new Set([
  "TensorFlow",
  "OpenCV",
  "Random Forest",
  "CatBoost",
  "ARIMA",
  "Holt-Winters",
  "Scikit-learn",
  "Pandas",
  "NumPy",
  "Statsmodels",
  "SQL (SQLite)",
  "ESP32",
  "MQTT / HTTP",
  "ThingsBoard",
  "Linux",
]);

const RARITY_STYLE: Record<
  Rarity,
  { border: string; bg: string; glyph: string; dot: string; tier: string }
> = {
  gold: {
    border: "border-[#D4AF6A]",
    bg: "bg-[#D4AF6A]/[0.13]",
    glyph: "text-[#E8C97A]",
    dot: "text-[#E8C97A]",
    tier: "Flagship",
  },
  purple: {
    border: "border-[#A78BFA]",
    bg: "bg-[#A78BFA]/[0.11]",
    glyph: "text-[#C4B5FD]",
    dot: "text-[#A78BFA]",
    tier: "Core",
  },
  blue: {
    border: "border-[#60A5FA]",
    bg: "bg-[#60A5FA]/[0.11]",
    glyph: "text-[#93C5FD]",
    dot: "text-[#60A5FA]",
    tier: "Tool",
  },
  green: {
    border: "border-[#4ADE80]",
    bg: "bg-[#4ADE80]/[0.09]",
    glyph: "text-[#86EFAC]",
    dot: "text-[#4ADE80]",
    tier: "Concept",
  },
};

const tierFor = (skill: string, skillIdx: number): Rarity =>
  FLAGSHIP.has(skill)
    ? "gold"
    : skillIdx < 3
      ? "purple"
      : TOOL_SKILLS.has(skill)
        ? "blue"
        : "green";

/* SHORT TAB LABELS (round 18, 4 Dec 2026 · user: "Tab pecah jadi
   dua baris" — after the panel narrowed to 1120px, "Web &
   Software" and "Professional Skills" dropped to a second row).
   Short labels + tracking-[0.12em] px-3 so all 5 tabs fit ONE
   row inside the panel. The LONG category name stays in
   each tab's aria-label for screen readers. */
const TAB_SHORT: Record<string, string> = {
  "AI & Computer Vision": "AI & Vision",
  "Machine Learning & Data": "ML & Data",
  "Systems, Networking & IoT": "Systems & IoT",
  "Web & Software": "Web & Software",
  "Professional Skills": "Professional",
};

/* ROUND 23 (4 Dec 2026): every size in this file ×0.9 (real sizes,
   never CSS zoom) — the page only looked right at 90% browser
   zoom. Slots 132px → 120px, tabs 44px → 40px min-height, title
   30/36px → 27/32px, and so on (see the class names). The
   component is STANDALONE-ONLY: the `embedded` prop and the
   SkillsShell helper are GONE (round 23) — About no longer
   renders SkillsSection as a tab, so the page always renders
   inside the shared <PageShell> (max-w 1360px, left-aligned).
   ROUND 24 (4 Dec 2026): the inventory panel is its own exported
   component (SkillsInventoryPanel) so the combined Credentials
   page can render the exact same panel inside its Skills tab —
   no duplicated grid logic. SkillsSection below is the thin
   standalone page wrapper (section + PageShell + header). */
export const SkillsInventoryPanel: React.FC = () => {
  const { skills } = portfolioData;
  const [activeCat, setActiveCat] = useState(0);
  const active = skills[activeCat];
  /* ROUND 35 (5 Dec 2026 · mobile lock): the 13/14-skill
     categories get SHORTER slots below sm (aspect-[5/4] instead
     of square) so four rows + panel chrome fit 390x844 — and
     360x740 — with no scrolling. Smaller categories keep square
     slots; the icon / gap / padding trims below apply to every
     category. Every size change in this file is max-sm: (below
     640px) — the lg+ desktop layout is untouched. */
  const compactSlots = active.skills.length >= 13;
  /* Selected skill for the FIXED INFO PANEL (round 18) — default is
     the first skill of the active category, so the panel is never
     empty; resets to 0 whenever the tab switches. Updated on hover,
     keyboard focus, and click/tap. */
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedSkill = active.skills[selectedIdx] ?? active.skills[0];
  const selectedRarity = tierFor(selectedSkill, selectedIdx);
  const selectedStyle = RARITY_STYLE[selectedRarity];
  const selectedIsCore = selectedIdx < 3;
  const SelectedIcon = SKILL_ICONS[selectedSkill] ?? ImageIcon;

  const categoryIcons = [
    BrainCircuit,
    BarChart3,
    Network,
    Code2,
    Users,
  ];

  return (
    <>
      {/* INVENTORY PANEL (round 15, 4 Dec 2026 · user: Skills =
            game Inventory — slot grid per skill, category tabs,
            rarity borders green/blue/purple/gold, fixed info panel
            below the grid (round 18).
            Gold-bordered parchment panel with ornamental corners.
            Only the ACTIVE category's slots show, so the page still
            fits one screen with no scrolling. Every skill name is
            kept. ROUND 16 (4 Dec 2026): real icons instead of
            letter glyphs (see SKILL_ICONS above), rarity by skill
            type (see tierFor above), grid left-aligned with the
            tabs (no more max-w centring). ROUND 18 (4 Dec 2026):
            the floating tooltip is REMOVED entirely (it covered
            slots on hover) — a FIXED info panel below the grid
            shows the hovered / focused / clicked skill instead.
            ROUND 17 (4 Dec 2026 · user: "terlalu melebar kesamping
            gasi"): the panel was NARROWER then — it filled a shared
            max-w-[1026px] container (round 19), LEFT-ALIGNED at the
            same x as the section header. ROUND 21: that container is
            GONE — the panel now fills the shared PageShell column
            (max-w 1360px, left-aligned). ROUND 23: all sizes ×0.9 —
            the slot grid uses square 120px slots on
            repeat(auto-fill, minmax(120px, 1fr)) — 10 per row at
            1360px — so the second row no longer leaves a big empty
            space.
            The 5 category tabs fit ONE row inside the panel
            (round 18 short labels, see TAB_SHORT above) — they
            never overflow the panel or stretch it wider. ROUND 27
            (mobile): the tab row scrolls horizontally instead
            (flex-nowrap overflow-x-auto, hidden scrollbar,
            shrink-0 tabs, 44px touch targets) — lg:flex-wrap
            restores the one-row desktop layout.
            Theme: the new game-UI theme (brown-black + gold,
            serif titles, sans body); compass + GameMenu untouched. */}
        <div className="reveal relative rounded-lg border border-[#B59E72]/50 bg-[#221b13]/90 px-3.5 py-3.5 max-sm:py-2 sm:px-4">
          {/* Ornamental corners */}
          <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#B59E72] rounded-tl-lg" />
          <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#B59E72] rounded-tr-lg" />
          <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#B59E72] rounded-bl-lg" />
          <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#B59E72] rounded-br-lg" />

          {/* Panel header — the screen label, like the reference
              strip's "✦ INVENTORY ✦" divider */}
          <div className="flex items-center gap-3 mb-3.5 max-sm:mb-2.5" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
            <span className="font-display text-[11px] sm:text-[13px] font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
              ✦&nbsp; INVENTORY &nbsp;✦
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
          </div>

          {/* Category tabs — one per skill category (inventory tabs) */}
          <div
            className="flex flex-nowrap overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden gap-2 mb-3.5 max-sm:mb-2.5 lg:flex-wrap lg:overflow-visible"
            role="tablist"
            aria-label="Skill categories"
          >
            {skills.map((category, idx) => {
              const Icon = categoryIcons[idx % categoryIcons.length];
              const isActive = idx === activeCat;

              return (
                <button
                  key={category.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={category.title}
                  onClick={() => {
                    setActiveCat(idx);
                    setSelectedIdx(0);
                  }}
                  className={`min-h-[44px] max-sm:min-h-[38px] lg:min-h-[40px] shrink-0 px-3 py-2 rounded-md font-display text-[11px] font-bold tracking-[0.12em] cursor-pointer transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 inline-flex items-center gap-2 ${
                    isActive
                      ? "bg-[#B59E72] text-[#1a1510] border border-[#B59E72]"
                      : "bg-transparent border border-[#5c4928] text-[#F2EBDD] hover:bg-white/5 hover:border-[#B59E72]/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {(TAB_SHORT[category.title] ?? category.title).toUpperCase()}
                  <span
                    className={`text-[10px] font-sans font-semibold ${
                      isActive ? "text-[#1a1510]/70" : "text-[#B59E72]"
                    }`}
                  >
                    {category.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Slot grid — one slot per skill of the ACTIVE category.
              ROUND 16: the grid is NOT centred anymore (the old
              max-w-[1120px] mx-auto pushed it right of the tabs) —
              it spans the panel's full width, so its left edge
              coincides with the tab row's left edge. ROUND 23
              (user's spec): repeat(auto-fill, minmax(120px, 1fr)),
              justify-start — SQUARE 120px slots, 10 per row at
              1360px (10×120 + 9×10 gap = 1290px + panel padding),
              so the second row no longer leaves a big empty space.
              On mobile (round 27) the grid is exactly 4 columns
              (repeat(4, 1fr)) — the slots are ~75px at 360px wide,
              so the icon shrinks to w-5 h-5 there (lg:w-6) to keep
              icon + 2-line name inside the square; the slots are
              w-full there (sm:w-[120px] from sm up). Slot: real icon (brand
              logo in its official colour, or a lucide icon in the
              tier colour) + skill name below (max 2 lines). Border
              colour = rarity tier by skill type. */}
          <div
            className="grid gap-2.5 max-sm:gap-2 justify-start grid-cols-[repeat(4,minmax(0,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(120px,1fr))]"
          >
            {active.skills.map((skill, skillIdx) => {
              const rarity = tierFor(skill, skillIdx);
              const style = RARITY_STYLE[rarity];
              const isCore = skillIdx < 3;
              const Icon = SKILL_ICONS[skill] ?? ImageIcon;
              const isSelected = skillIdx === selectedIdx;

              return (
                <div
                  key={skill}
                  tabIndex={0}
                  role="button"
                  aria-label={`${skill}, ${active.title}, ${style.tier}${isCore ? ", core skill" : ""}`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setSelectedIdx(skillIdx)}
                  onFocus={() => setSelectedIdx(skillIdx)}
                  onClick={() => setSelectedIdx(skillIdx)}
                  className={`relative aspect-square ${compactSlots ? "max-sm:aspect-[5/4]" : ""} w-full min-w-0 sm:w-[120px] rounded-md border-2 ${style.border} ${style.bg} flex flex-col items-center justify-center gap-1.5 max-sm:gap-1 px-1 sm:px-2 py-[7px] max-sm:py-1 cursor-pointer transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 hover:shadow-[0_0_18px_rgba(181,158,114,0.45)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:shadow-[0_0_18px_rgba(181,158,114,0.45)] ${
                    isSelected
                      ? "shadow-[0_0_18px_rgba(181,158,114,0.45)] -translate-y-0.5"
                      : ""
                  }`}
                >
                  {/* Rarity diamond, top-right corner of the slot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 right-2 text-[9px] leading-none ${style.dot}`}
                  >
                    ◆
                  </span>

                  {/* Real icon — brand logo (official colour) or a
                      lucide icon (tier colour). No letter glyphs. */}
                  <Icon
                    aria-hidden="true"
                    className={`w-5 h-5 max-sm:w-4 max-sm:h-4 lg:w-6 lg:h-6 ${style.glyph}`}
                  />

                  {/* ROUND 28 (fix 5): at 360px the slots are ~65px
                      wide and long labels ("Image Segmentation")
                      touched the slot edges — 9.5px + break-words
                      + 4px side padding on mobile (10px / px-2
                      from sm up). The full name stays in the info
                      panel below. */}
                  <span className="text-[9.5px] sm:text-[10px] leading-tight font-medium font-sans text-[#F2EBDD] text-center line-clamp-2 break-words">
                    {skill}
                  </span>

                </div>
              );
            })}
          </div>

          {/* FIXED INFO PANEL (round 18, 4 Dec 2026 · user: "panel
              info tetap di bawah grid belum kelihatan di screenshot.
              Kalau memang belum dipasang, tooltip melayang akan
              menutupi slot lagi saat hover"). It was NOT installed —
              only the legend line was below the grid. This panel
              sits directly below the slot grid, inside the
              inventory panel, above the legend, and shows the
              currently hovered / focused / clicked skill — icon,
              name, category · tier name, and a "Core skill" badge
              when it is a core skill. Default = the first skill of
              the active category, so it is never empty; it resets
              on tab switch. The floating tooltip is GONE entirely
              (removed from the slots above) — nothing covers slots
              on hover anymore. The selected slot keeps the gold
              glow so the panel and the grid agree. */}
          <div
            id="skill-info"
            aria-live="polite"
            className={`mt-3.5 max-sm:mt-2.5 rounded-md border-2 ${selectedStyle.border} ${selectedStyle.bg} px-3.5 py-2.5 max-sm:py-2 flex items-center gap-3`}
          >
            <SelectedIcon
              aria-hidden="true"
              className={`w-7 h-7 shrink-0 ${selectedStyle.glyph}`}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[13px] font-bold font-sans text-[#F2EBDD] leading-tight">
                  {selectedSkill}
                </span>
                {selectedIsCore && (
                  <span className="text-[10px] font-sans font-semibold text-[#E8C97A] border border-[#E8C97A]/60 rounded px-1.5 py-0.5 leading-tight">
                    Core skill
                  </span>
                )}
              </div>
              <span className="block text-[10px] font-sans text-[#CFC6B4] mt-0.5">
                {active.title} · {selectedStyle.tier}
              </span>
            </div>
          </div>

          {/* Rarity legend — the tiers, stated by MEANING (round 16:
              never "order in the list"). ROUND 28 (fix 5): shortened
              to one short line — the flagship name list and the
              trailing clause made it wrap to four lines at 360px. */}
          <p className="text-[10px] font-sans text-[#CFC6B4]/80 text-center mt-3.5 max-sm:mt-1.5">
            <span className="text-[#E8C97A] font-semibold">Gold</span> = Flagship
            {" · "}
            <span className="text-[#A78BFA] font-semibold">Purple</span> = Core
            {" · "}
            <span className="text-[#60A5FA] font-semibold">Blue</span> = Tool
            {" · "}
            <span className="text-[#4ADE80] font-semibold">Green</span> = Concept
            {", "}skill type, not proficiency.
          </p>
        </div>
    </>
  );
};

/* Standalone Skills page (#/skills): the thin wrapper — section +
   PageShell + header — around the shared inventory panel above.
   The panel is also rendered inside the combined Credentials page
   (#/credentials) as its Skills tab. */
export const SkillsSection: React.FC = () => (
  <section id="skills" className="pt-[88px] md:pt-[96px] pb-6 max-sm:pb-2">
    {/* ROUND 21 (4 Dec 2026 · user: one shared PageShell for ALL
        pages — the 1026px left-aligned column left ±570px empty
        on the right of a 1920 screen): the page renders inside
        <PageShell> (max-w 1360px, left-aligned). The old
        max-w-[1026px] wrapper is GONE. The slot grid now gets
        10 columns per row at 1360px (repeat(auto-fill,
        minmax(120px, 1fr)), round 23) — 13 skills = 10 + 3. */}
    <PageShell>
      {/* Section Header — ROUND 13/14 (slim heading + one-line
          intro). ROUND 15 adds the ornamental title divider
          above it (shared game-UI element: hairline — ✦ —
          hairline). */}
      <div className="mb-4 max-sm:mb-3">
        <div className="reveal reveal--slide">
          {/* Ornamental title divider */}
          <div className="flex items-center gap-3 max-w-2xl" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
            <span className="text-[#B59E72] text-xs leading-none">✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
          </div>

          <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2 mt-3 max-sm:mt-2">
            <ContourMark className="w-5 h-5" />
            Expertise
          </span>

          <h2 className="text-[27px] max-sm:text-[24px] sm:text-[32px] font-semibold text-[#F2EBDD] tracking-tight mt-2">
            Skills &amp; Competencies
          </h2>
        </div>
        <p className="text-[13px] text-[#CFC6B4] leading-relaxed font-sans max-w-2xl mt-2 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          AI, data, computer systems, software, and collaborative problem-solving.
        </p>
      </div>

      <SkillsInventoryPanel />
    </PageShell>
  </section>
);
