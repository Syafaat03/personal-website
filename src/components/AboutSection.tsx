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
     carry the same "Flagship" detail.
     ROUND 35 (5 Dec 2026 · item 5) — per-slot descriptions: each
     slot now carries its own `desc`, written ONLY from verified
     facts (thesis results, graduation facts). NO slot is
     pre-selected: selectedSlotId starts null and the info panel
     shows the "Lore" default (about.paragraph verbatim) until
     the user taps a slot. The old `sub` field is gone — the GPA
     slot's detail is now its `desc`. */
  type EquipmentSlot = {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    value: string;
    desc: string;
  };

  const leftSlots: EquipmentSlot[] = [
    {
      id: "role",
      label: "Role",
      icon: User,
      value: hero.role,
      desc: "AI & Computer Vision graduate in Computer Systems — builds practical solutions across AI, computer vision, data, and computer systems.",
    },
    {
      id: "campus",
      label: "Campus",
      icon: GraduationCap,
      value: "Universitas Sriwijaya (UNSRI)",
      desc: "Computer Systems (S.Kom) at Universitas Sriwijaya — started August 2022, graduated 21 May 2026 with a GPA of 3.81, predicate Very Satisfactory.",
    },
    {
      id: "gpa",
      label: "GPA",
      icon: Award,
      value: "3.81",
      desc: "Graduated 21 May 2026 from Universitas Sriwijaya with a GPA of 3.81.",
    },
    {
      id: "status",
      label: "Status",
      icon: CheckCircle2,
      value: "Open for opportunities",
      desc: "Available immediately for AI Engineer, Data Analyst, or IT Support roles.",
    },
  ];

  const rightSlots: EquipmentSlot[] = [
    {
      id: "python",
      label: "Python",
      icon: PythonLogo,
      value: "AI & Computer Vision · Flagship",
      desc: "The working language across the thesis (cervical lesion segmentation with YOLO + SAM 2), the poultry CNN/ResNet50 classifier, the hospital readmission model, and the Tirta Musi forecasting work.",
    },
    {
      id: "pytorch",
      label: "PyTorch",
      icon: PyTorchLogo,
      value: "AI & Computer Vision · Flagship",
      desc: "Trains the thesis two-stage pipeline — YOLOv11-seg for region proposal, fine-tuned SAM 2 / SAM 3 for boundary refinement — and the poultry disease CNN/ResNet50 classifier.",
    },
    {
      id: "yolo",
      label: "YOLOv11",
      icon: Crosshair,
      value: "AI & Computer Vision · Flagship",
      desc: "YOLOv11-seg proposes the regions in the cervical lesion thesis — best lesion IoU 0.4959, Dice 0.6630 with contour-based prompting.",
    },
    {
      id: "sam2",
      label: "SAM 2",
      icon: MousePointerClick,
      value: "AI & Computer Vision · Flagship",
      desc: "SAM 2 refines lesion boundaries in the thesis, fine-tuned (not zero-shot) with contour prompts — best lesion IoU 0.4959, Dice 0.6630; SAM 3 was also evaluated and scored lower (lesion IoU 0.4591).",
    },
  ];

  const allSlots = [...leftSlots, ...rightSlots];
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const selectedSlot = selectedSlotId
    ? allSlots.find((slot) => slot.id === selectedSlotId) ?? null
    : null;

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
    <section id="about" className="pt-[80px] md:pt-[96px] pb-4 md:pb-6">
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
            side, info panel below the row. The portrait markup
            is the same studio photo, 4:5 window, edge-fade mask
            and scale(1.26) crop as the desktop card below. Tap
            drives the info panel — no hover-only behaviour.
            ROUND 30: untouched except the "Kampus" slot label,
            which is now "Campus" (English labels, task c).
            ROUND 35 (5 Dec 2026 · items 4–5): (a) the info panel
            is now the description area — no slot pre-selected,
            default shows "Lore" + about.paragraph VERBATIM, and
            tapping a slot shows its label + value + its own
            `desc`; the standalone bio paragraph below the panel
            is REMOVED (it would duplicate the default lore).
            (b) The page is fit-LOCKED on mobile: the ref
            callback below measures documentElement.scrollHeight
            vs innerHeight and, same spirit as the Projects fit
            hook (round 34), shrinks the --ab-fit variable
            (slot buttons / gaps / portrait cap / panel padding
            only — TEXT NEVER SHRINKS) until the page fits, then
            locks documentElement + body overflow. If even the
            0.7 floor cannot fit a viewport, the lock stays OFF
            and the page scrolls, so content stays reachable.
            ROUND 36 (5 Dec 2026 · GROW TO FILL): the user
            reported the page still scrolled on his phone even
            though the content was already small — "mending agak
            di gedein dan kunci supaya gabisa scroll" — and the
            screenshots showed a ~200px dead band below the info
            panel. Two fixes. (1) The scroll itself shared the
            Home root cause: App.tsx's root was 100vh
            (large viewport), now min-h-dvh — see
            App.tsx. (2) The fit logic now GROWS as well as
            shrinks: when the page fits but the footer (in flow
            after the content) ends well above the viewport
            bottom, --ab-fit rises above 1 (cap 1.45) so the
            portrait, slots, panel padding AND panel text grow
            to fill the screen — text grows only, never shrinks
            below its base size (all text sizes use
            max(var(--ab-fit, 1), 1)). The shrink side still
            exists for short viewports and the longest descs
            (Campus, Python): floor 0.65, and the section's
            mobile top/bottom padding is trimmed 88→80 /
            24→16 (navbar is really 64px, so 80px still clears
            it by 16px) so even the Lore view fits 360×740.
            The loop reads the CURRENT factor from the element
            (round 35 always restarted from 1 and could un-set
            a good factor) and runs in two phases — shrink while
            scrollHeight exceeds innerHeight, then grow while the
            true dead band (innerHeight - footer height - panel
            bottom; the footer bottom itself is pinned by the
            .page-view min-height and does not move as the content
            grows, so it cannot measure the band) is over 16px —
            and a grow step that overflows is reverted, so the
            loop can never end overflowing. It locks only if the
            page fits. The logic lives in this ref callback (not a useEffect) because round 35 may only
            change the mobile block: React 19 re-invokes an
            inline ref callback on every commit, so slot taps
            re-fit, and the returned cleanup restores overflow +
            removes the listener on detach/unmount. All passes
            run synchronously (style write + scrollHeight read
            forces layout), so there is no flash between the
            factor-1 measure and the adapted layout; the 900ms
            settle re-check + document.fonts.ready re-fit from
            factor 1 in case webfonts change line wrapping.
            visualViewport resize is listened to as well as
            window resize, so the Chrome Android toolbar
            showing/hiding re-fits too. */}
        <div
          className="lg:hidden"
          ref={(el) => {
            if (!el) return;
            const root = document.documentElement;
            const body = document.body;
            // ROUND 36: floor 0.65 (was 0.7) + the mobile pt/pb
            // trim above, so even the longest text (Lore) fits
            // 360x740; CAP 1.45 for the grow side. GROWABLE is
            // the --ab-fit-driven height at factor 1 (slots 232
            // + portrait ~263 + panel mt/padding 36 ≈ 530) — it
            // only sizes the grow step; every pass re-measures
            // the real geometry, so the constant cannot mis-fit.
            const FLOOR = 0.65;
            const CAP = 1.45;
            const REDUCIBLE = 260;
            const GROWABLE = 530;
            const GROW_STEP_MAX = 0.12;
            const FILL_MARGIN = 16;
            const lock = () => {
              root.style.overflow = "hidden";
              body.style.overflow = "hidden";
            };
            const unlock = () => {
              root.style.overflow = "";
              body.style.overflow = "";
            };
            // ROUND 36: read the CURRENT factor off the element
            // instead of restarting from 1 — round 35's
            // `let f = 1` measured at the old factor but then
            // removed the variable whenever the first measure
            // fit, un-setting a good adapted factor until the
            // 900ms settle re-shrank it.
            const readF = () => {
              const v = parseFloat(
                getComputedStyle(el).getPropertyValue("--ab-fit")
              );
              return Number.isFinite(v) && v > 0 ? v : 1;
            };
            const setF = (f: number) => {
              if (f === 1) el.style.removeProperty("--ab-fit");
              else el.style.setProperty("--ab-fit", String(f));
            };
            const applyFit = (fromOne = false) => {
              if (window.innerWidth >= 1024) {
                el.style.removeProperty("--ab-fit");
                unlock();
                return;
              }
              if (fromOne) el.style.removeProperty("--ab-fit");
              unlock();
              let f = fromOne ? 1 : readF();
              // Phase 1 — shrink until the page fits (or the floor).
              for (let pass = 0; pass < 6; pass++) {
                const overflow = root.scrollHeight - window.innerHeight;
                if (overflow <= 0) break;
                const next = Math.max(FLOOR, f - overflow / REDUCIBLE);
                if (next >= f - 0.001) break;
                f = next;
                setF(f);
              }
              // Phase 2 — grow until the screen is filled. The dead
              // band is NOT innerHeight - footerBottom: the
              // .page-view min-height (100dvh - 72px) pins the
              // footer in place while the section is shorter than
              // it, so the footer bottom does not move as the
              // content grows (measured: footerBottom stuck at 820
              // while f went 1 -> 1.18, and the loop oscillated
              // grow/shrink and ended overflowing). The true dead
              // band is innerHeight - footerHeight - panelBottom:
              // the space between the info panel's bottom edge and
              // where the footer would end at the viewport bottom.
              // A grow step that overflows is REVERTED and the
              // step is HALVED and retried — reverting outright
              // left the factor one whole step short of the
              // boundary (measured: 390 Lore stuck at f=1 with a
              // 58px band because the +0.12 step overflowed).
              // Halving converges to within a few px of the
              // boundary instead.
              let lastGood = f;
              let stepCap = GROW_STEP_MAX;
              for (let pass = 0; pass < 12; pass++) {
                if (root.scrollHeight - window.innerHeight > 0) break;
                const footerEl = document.querySelector("footer");
                const panelEl = document.querySelector('[aria-live="polite"]');
                const footerH = footerEl
                  ? footerEl.getBoundingClientRect().height
                  : 48;
                const panelBottom = panelEl
                  ? panelEl.getBoundingClientRect().bottom
                  : window.innerHeight;
                const slack = window.innerHeight - footerH - panelBottom;
                if (slack <= FILL_MARGIN) break;
                if (f >= CAP - 0.001) break;
                const next = Math.min(
                  CAP,
                  f + Math.min(slack / GROWABLE, stepCap)
                );
                if (next <= f + 0.001) break;
                f = next;
                setF(f);
                if (root.scrollHeight - window.innerHeight > 0) {
                  f = lastGood;
                  setF(f);
                  stepCap /= 2;
                  if (stepCap < 0.01) break;
                  continue;
                }
                lastGood = f;
              }
              if (root.scrollHeight - window.innerHeight <= 0) lock();
              else unlock();
            };
            let resizeTimer: number | undefined;
            const onResize = () => {
              window.clearTimeout(resizeTimer);
              resizeTimer = window.setTimeout(() => applyFit(), 150);
            };
            applyFit();
            window.addEventListener("resize", onResize);
            // ROUND 36: the Chrome Android toolbar showing /
            // hiding fires visualViewport resize, not window
            // resize — listen to both, or a toolbar change
            // leaves the old factor in place.
            if (window.visualViewport) {
              window.visualViewport.addEventListener("resize", onResize);
            }
            const settleTimer = window.setTimeout(() => applyFit(true), 900);
            if (document.fonts?.ready) {
              document.fonts.ready.then(() => {
                if (el.isConnected) applyFit(true);
              });
            }
            return () => {
              window.removeEventListener("resize", onResize);
              if (window.visualViewport) {
                window.visualViewport.removeEventListener("resize", onResize);
              }
              window.clearTimeout(resizeTimer);
              window.clearTimeout(settleTimer);
              el.style.removeProperty("--ab-fit");
              unlock();
            };
          }}
        >
          {/* Equipment row: 48px slots · portrait · 48px slots.
              ROUND 35: slots tightened 56px → 48px and the column
              gap 12px → 8px; both are --ab-fit driven so the fit
              hook can shrink them further on short viewports.
              ROUND 36: the slot COLUMNS grow with --ab-fit too
              (max(f, 1) — they never shrink below 48px, so the
              labels never wrap at small factors), and the slot
              labels + panel text grow with max(f, 1) as well:
              text grows to fill, never shrinks below its base
              size. The buttons themselves still use the raw
              factor, so they shrink below 48px on short
              viewports. */}
          <div
            className="grid gap-2 items-center"
            style={{
              gridTemplateColumns:
                "calc(48px * max(var(--ab-fit, 1), 1)) 1fr calc(48px * max(var(--ab-fit, 1), 1))",
            }}
          >
            {/* Left slots — Role, Campus, GPA, Status */}
            <div
              className="flex flex-col"
              style={{ gap: "calc(8px * var(--ab-fit, 1))" }}
            >
              {leftSlots.map((slot) => {
                const SlotIcon = slot.icon;
                const isSelected = selectedSlotId === slot.id;

                return (
                  <div
                    key={slot.id}
                    className="flex flex-col items-center"
                    style={{ gap: "calc(4px * var(--ab-fit, 1))" }}
                  >
                    <span className="font-semibold tracking-wider uppercase text-[#B59E72] text-center leading-none" style={{ fontSize: "calc(10px * max(var(--ab-fit, 1), 1))" }}>
                      {slot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      aria-pressed={isSelected}
                      aria-label={slot.label}
                      style={{
                        width: "calc(48px * var(--ab-fit, 1))",
                        height: "calc(48px * var(--ab-fit, 1))",
                      }}
                      className={`rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                        isSelected
                          ? "border-[#B59E72] bg-[#B59E72]/25 text-[#F2EBDD]"
                          : "border-[#B59E72]/40 bg-[#1c1712] text-[#B59E72]"
                      }`}
                    >
                      <SlotIcon className="w-5 h-5" aria-hidden="true" />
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
                portrait below is untouched.
                ROUND 35: max-width capped at 210px (was 400px —
                the grid column is only ~222px at 390px wide, so
                the cap barely changes the look) and --ab-fit
                driven, so the fit hook can shrink the portrait
                on short viewports instead of letting it push
                the panel off-screen. */}
            <div
              className="w-full mx-auto"
              style={{ maxWidth: "calc(210px * var(--ab-fit, 1))" }}
            >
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

            {/* Right slots — Python, PyTorch, YOLOv11, SAM 2 (labels use the short YOLOv11 form so the 48px slot label stays on one line; the full YOLOv11-seg name lives in Skills/Projects) */}
            <div
              className="flex flex-col"
              style={{ gap: "calc(8px * var(--ab-fit, 1))" }}
            >
              {rightSlots.map((slot) => {
                const SlotIcon = slot.icon;
                const isSelected = selectedSlotId === slot.id;

                return (
                  <div
                    key={slot.id}
                    className="flex flex-col items-center"
                    style={{ gap: "calc(4px * var(--ab-fit, 1))" }}
                  >
                    <span className="font-semibold tracking-wider uppercase text-[#B59E72] text-center leading-none" style={{ fontSize: "calc(10px * max(var(--ab-fit, 1), 1))" }}>
                      {slot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      aria-pressed={isSelected}
                      aria-label={slot.label}
                      style={{
                        width: "calc(48px * var(--ab-fit, 1))",
                        height: "calc(48px * var(--ab-fit, 1))",
                      }}
                      className={`rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
                        isSelected
                          ? "border-[#B59E72] bg-[#B59E72]/25 text-[#F2EBDD]"
                          : "border-[#B59E72]/40 bg-[#1c1712] text-[#B59E72]"
                      }`}
                    >
                      <SlotIcon className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info panel — the description area. ROUND 35: no slot
              is pre-selected, so the default shows label "Lore"
              + about.paragraph VERBATIM (same serif styling the
              old standalone bio had); tapping a slot shows its
              label + value + its own description. The standalone
              bio paragraph below the panel is gone — it would
              duplicate the default lore. No reveal class: its
              content updates on tap and must not depend on a
              scroll animation. */}
          <div
            className="hud-frame hud-panel px-4"
            style={{
              marginTop: "calc(12px * var(--ab-fit, 1))",
              paddingTop: "calc(12px * var(--ab-fit, 1))",
              paddingBottom: "calc(12px * var(--ab-fit, 1))",
            }}
            aria-live="polite"
          >
            {/* ROUND 36: panel text grows with --ab-fit (max(f, 1)
                — never below its base size) so the panel fills the
                screen together with the portrait and slots. */}
            <span
              className="font-semibold text-[#B59E72] tracking-wider uppercase font-mono"
              style={{ fontSize: "calc(12px * max(var(--ab-fit, 1), 1))" }}
            >
              {selectedSlot ? selectedSlot.label : "Lore"}
            </span>
            {selectedSlot ? (
              <p
                className="text-[#F2EBDD] leading-snug mt-1"
                style={{ fontSize: "calc(16px * max(var(--ab-fit, 1), 1))" }}
              >
                {selectedSlot.value}
              </p>
            ) : null}
            <p
              className={
                selectedSlot
                  ? "text-[#CFC6B4] leading-relaxed mt-1"
                  : "font-serif text-[#EDE6D6] leading-relaxed mt-1"
              }
              style={{
                fontSize: selectedSlot
                  ? "calc(14px * max(var(--ab-fit, 1), 1))"
                  : "calc(16px * max(var(--ab-fit, 1), 1))",
              }}
            >
              {selectedSlot ? selectedSlot.desc : about.paragraph}
            </p>
          </div>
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
                    className={`min-h-[40px] px-3 py-2 rounded-md font-display text-[11px] font-bold tracking-[0.12em] cursor-pointer transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72] ${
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
                        className="rounded-xl border border-white/10 bg-[#1c1712] px-4 py-3.5 flex items-start gap-3 hover:border-white/20 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200"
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
