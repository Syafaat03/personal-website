import React, { useRef, useState } from "react";
import {
  BrainCircuit,
  GraduationCap,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";
import { SkillsInventoryPanel } from "./SkillsSection";
import { EducationBoxes } from "./EducationSection";

/**
 * ROUND 24 (4 Dec 2026 · user: after round 23 removed the About
 * tabs, #/skills and #/education lost their only navigation — the
 * orbit had 5 items only. The user vetoed buttons in About and
 * chose ONE combined page over a submenu): one page holding
 * Skills + Education, reached from ONE new orbit item
 * ("Credentials", Award icon, #/credentials, after About).
 * ONE header + PageShell, then 4 tab buttons, then ONE panel area
 * showing the active tab. Default tab: Skills.
 * Tabs: Skills → the full inventory panel (the same component as
 * #/skills); Education → the degree + the publication (ARS 2025,
 * academic work, grouped here); Certifications → the 2 OCNA
 * certs; Training → the 6 Zapier Academy items. Every credential
 * box appears exactly once across the three credential tabs
 * (types read from portfolioData, no invented grouping).
 * Tabs use full tab semantics (role=tablist/tab/tabpanel,
 * aria-selected, roving tabindex + arrow-key navigation, like
 * the Experience quest log). Standalone #/skills and #/education
 * keep working as deep links — the menu just points here instead.
 * AboutSection is NOT touched (no buttons, no links — the user
 * explicitly vetoed that).
 * ROUND 30 (5 Dec 2026 · area 3): the page still scrolled a
 * little on desktop, so the chrome is compacted — section top
 * padding 96px → 88px (the fixed navbar is 84px tall: py-5 40px
 * + 44px buttons, so 88px still clears it), header tightened
 * (label mt-3 → mt-2, h2 leading 1.5 → 1.15, intro
 * leading-relaxed → leading-snug + mt-1, header mb-4 → mb-3),
 * tab buttons 40px → 36px on lg (40px kept below lg for touch)
 * + tab row mb-4 → mb-3, credential panel py-3.5 → py-2.5.
 * The Skills tab is compacted WITHOUT touching
 * SkillsSection.tsx (SkillsInventoryPanel takes no props): the
 * panel is wrapped in a div whose [&>div]:py-2.5 trims the
 * panel's own py-3.5 to py-2.5. The standalone #/skills page
 * is untouched — the wrapper lives only in this file. The
 * description's em dash is also gone (round 30: no em dashes
 * in rendered text).
 */

type CredTabId = "skills" | "education" | "certifications" | "training";

type CredTabIcon = React.ComponentType<{ className?: string }>;

const TABS: { id: CredTabId; label: string; icon: CredTabIcon }[] = [
  { id: "skills", label: "Skills", icon: BrainCircuit },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: ShieldCheck },
  { id: "training", label: "Training", icon: BookOpen },
];

/* Panel divider titles for the credential tabs (the Skills tab
   shows the inventory panel, which carries its own
   "✦ INVENTORY ✦" divider). */
const PANEL_TITLE: Record<Exclude<CredTabId, "skills">, string> = {
  education: "EDUCATION",
  certifications: "CERTIFICATIONS",
  training: "TRAINING",
};

/* Type filter per credential tab — read from the data, no invented
   grouping. Education also takes the publication (academic work). */
const PANEL_TYPES: Record<Exclude<CredTabId, "skills">, string[]> = {
  education: ["education", "publication"],
  certifications: ["certification"],
  training: ["training"],
};

export const CredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CredTabId>("skills");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  /* Tab switches remount the panel (key={activeTab}), so its
     .reveal elements are fresh — App's page-level
     useScrollReveal(page) never sees them and they would stay
     invisible. Re-run the hook per tab, same reason App re-runs
     it per page. */
  useScrollReveal(activeTab);

  const { skills, educationAndCertifications } = portfolioData;
  const totalSkills = skills.reduce((n, c) => n + c.skills.length, 0);
  const tabCount: Record<CredTabId, number> = {
    skills: totalSkills,
    education: educationAndCertifications.filter((i) =>
      PANEL_TYPES.education.includes(i.type)
    ).length,
    certifications: educationAndCertifications.filter((i) =>
      PANEL_TYPES.certifications.includes(i.type)
    ).length,
    training: educationAndCertifications.filter((i) =>
      PANEL_TYPES.training.includes(i.type)
    ).length,
  };

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const dir =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!dir) return;
    e.preventDefault();
    const next = TABS[(idx + dir + TABS.length) % TABS.length];
    setActiveTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <section id="credentials" className="pt-[88px] pb-6">
      <PageShell>
        {/* Section Header — same left-aligned style as the other
            pages: ornamental divider, small label, title,
            one-line description. */}
        <div className="mb-3">
          <div className="reveal reveal--slide">
            {/* Ornamental title divider */}
            <div className="flex items-center gap-3 max-w-2xl" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
              <span className="text-[#B59E72] text-xs leading-none">✦</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B59E72]/70 to-[#B59E72]/70" />
            </div>

            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2 mt-2">
              <ContourMark className="w-5 h-5" />
              Credentials
            </span>

            <h2 className="text-[27px] sm:text-[32px] font-semibold text-[#F2EBDD] tracking-tight leading-[1.15] mt-2">
              Education &amp; Skills
            </h2>
          </div>
          <p className="text-[13px] text-[#CFC6B4] leading-snug font-sans max-w-2xl mt-1 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            Skills inventory, academic degree, certifications, and training, all in one place.
          </p>
        </div>

        {/* Tab buttons — one row, same gold-tab style as the
            Skills category tabs (active = solid gold). Counts
            computed from the data, like the inventory tabs. */}
        <div
          className="flex flex-wrap gap-2 mb-3 reveal"
          role="tablist"
          aria-label="Credentials"
        >
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={`cred-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls="cred-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => onKeyDown(e, idx)}
                className={`min-h-[40px] lg:min-h-[36px] px-3 py-2 rounded-md font-display text-[11px] font-bold tracking-[0.12em] cursor-pointer transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                  isActive
                    ? "bg-[#B59E72] text-[#1a1510] border border-[#B59E72]"
                    : "bg-transparent border border-[#5c4928] text-[#F2EBDD] hover:bg-white/5 hover:border-[#B59E72]/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label.toUpperCase()}
                <span
                  className={`text-[10px] font-sans font-semibold ${
                    isActive ? "text-[#1a1510]/70" : "text-[#B59E72]"
                  }`}
                >
                  {tabCount[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel area — ONE panel showing the active tab's content.
            key remounts on tab switch so the enter animation
            replays (same pattern as the Experience quest log). */}
        <div
          key={activeTab}
          role="tabpanel"
          id="cred-panel"
          aria-labelledby={`cred-tab-${activeTab}`}
          className="[animation:page-enter_0.3s_ease_both] motion-reduce:[animation:none]"
        >
          {activeTab === "skills" ? (
            /* ROUND 30: SkillsInventoryPanel takes no props and
               SkillsSection.tsx is off-limits, so the panel is
               compacted from here with a wrapper class — the
               [&>div] override trims the panel root's own
               py-3.5 to py-2.5. Standalone #/skills is
               untouched: this wrapper exists only on this page. */
            <div className="[&>div]:py-2.5">
              <SkillsInventoryPanel />
            </div>
          ) : (
            <div className="reveal relative rounded-lg border border-[#B59E72]/50 bg-[#221b13]/90 px-3.5 py-2.5 sm:px-4">
              {/* Ornamental corners */}
              <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#B59E72] rounded-tl-lg" />
              <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#B59E72] rounded-tr-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#B59E72] rounded-bl-lg" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#B59E72] rounded-br-lg" />

              {/* Panel header — the screen label for this tab */}
              <div className="flex items-center gap-3 mb-3.5" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B59E72]/60" />
                <span className="font-display text-[11px] sm:text-[13px] font-bold tracking-[0.3em] text-[#B59E72] whitespace-nowrap">
                  ✦&nbsp; {PANEL_TITLE[activeTab]} &nbsp;✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B59E72]/60" />
              </div>

              <EducationBoxes types={PANEL_TYPES[activeTab]} />
            </div>
          )}
        </div>
      </PageShell>
    </section>
  );
};
