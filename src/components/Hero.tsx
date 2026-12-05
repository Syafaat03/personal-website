import React, { useEffect, useRef, useState } from "react";
import {
  BrainCircuit,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Mail,
  User,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import type { PageId } from "../pages";

interface HeroProps {
  motionPaused: boolean;
  onNavigate: (page: PageId) => void;
}

/** Mobile home menu: the 6 pages reachable from Home, in reference
    order. No Credentials item — Credentials lives on the desktop
    orbit only. */
const MOBILE_MENU: {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  title: string;
  subtitle: string;
}[] = [
  { id: "about", icon: User, title: "About", subtitle: "Profile & focus" },
  { id: "skills", icon: BrainCircuit, title: "Skills", subtitle: "Tools & competencies" },
  { id: "projects", icon: FolderKanban, title: "Projects", subtitle: "Selected work" },
  { id: "experience", icon: Briefcase, title: "Experience", subtitle: "Internships & roles" },
  { id: "education", icon: GraduationCap, title: "Education", subtitle: "Degree & credentials" },
  { id: "contact", icon: Mail, title: "Contact", subtitle: "Get in touch" },
];

export const Hero: React.FC<HeroProps> = ({
  motionPaused,
  onNavigate,
}) => {
  const { hero } = portfolioData;

  /* Mobile character drag: the full-screen photo moves with the finger
     and eases back to centre on release, with a slight tilt while
     dragging. Vertical scrolling still works (touch-action: pan-y), the
     photo is scaled up so its edges never show while it moves, and the
     drag is off entirely when motion is paused or reduced. */
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
  });

  const canDrag =
    !motionPaused &&
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));

  const onDragStart = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!canDrag || e.pointerType === "mouse") {
      return;
    }
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX - drag.x,
      startY: e.clientY - drag.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onDragMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) {
      return;
    }
    setDrag({
      x: clamp(e.clientX - dragRef.current.startX, -48, 48),
      y: clamp(e.clientY - dragRef.current.startY, -36, 36),
    });
  };

  const onDragEnd = (e: React.PointerEvent<HTMLImageElement>) => {
    if (e.pointerId !== dragRef.current.pointerId) {
      return;
    }
    dragRef.current.active = false;
    setDragging(false);
    // Ease back to centre.
    setDrag({ x: 0, y: 0 });
  };

  const dragTilt = dragging ? clamp(drag.x * 0.08, -6, 6) : 0;

  // ROUND 35 (5 Dec 2026) — MOBILE HOME FIT HOOK + SCROLL LOCK.
  // Same spirit as the Projects fit logic (ProjectsSection rounds
  // 33–34), adapted to the mobile home: the bottom block is
  // mt-auto inside a 100dvh column, so the page only overflows on
  // very short viewports or late font growth — but a transient few
  // px (page-enter translate, font swap) could still let a
  // wheel/trackpad nudge the page. The hook measures real overflow
  // and lowers --hero-fit (button heights + gaps + the menu's top
  // margin only — text sizes NEVER shrink), the lock effect below
  // then hides documentElement overflow only while Home is mounted
  // AND the viewport is < lg AND the page actually fits. If the
  // page genuinely does not fit, the lock is NOT applied (and is
  // released), so content stays reachable by scrolling instead of
  // being clipped with no recourse. Hero mounts only on Home
  // (App.tsx renders it under page === "home"), so unmounting
  // restores overflow. Only documentElement is touched, never
  // body, so this cannot clobber the Projects mobile overlay's
  // body lock. Declared BEFORE the lock effect on purpose, so
  // the lock's fit check reads the ADAPTED page height.
  // FLOOR 0.8: buttons stay >= 38px tall. Reducible spacing is
  // 340px (6 x 48px buttons + 5 x 8px gaps + 12px menu margin),
  // so the floor can absorb ~68px of overflow — far more than
  // any real phone needs (the block is ~466px tall after the
  // round-35b footer clearance; overflow only starts below a
  // ~466px viewport).
  const HERO_FIT_FLOOR = 0.8;
  const HERO_FIT_MAX_PASSES = 3;
  const HERO_FIT_REDUCIBLE_PX = 340;
  const [heroFit, setHeroFit] = useState(1);
  const heroFitRef = useRef(1);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    let cancelled = false;
    const timers: number[] = [];
    let resizeTimer: number | undefined;
    let resizeSettleTimer: number | undefined;

    const overflowPx = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const setFactor = (f: number) => {
      const next = Math.min(1, Math.max(HERO_FIT_FLOOR, f));
      heroFitRef.current = next;
      setHeroFit(next);
    };
    const afterPaint = (fn: () => void) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) fn();
        });
      });
    };
    // Wait for the reset render to COMMIT before measuring:
    // setFactor(1) only schedules a React render, so measure
    // only once the <div> exposes the committed factor as
    // data-hero-fit (bounded — 10 frames, then measure anyway).
    const waitForFactorCommit = (
      target: number,
      framesLeft: number,
      fn: () => void
    ) => {
      if (cancelled) return;
      const el = document.querySelector("#hero .lg\\:hidden");
      const committed = el
        ? parseFloat(el.getAttribute("data-hero-fit") || "1")
        : 1;
      if (Math.abs(committed - target) < 0.001 || framesLeft <= 0) {
        fn();
        return;
      }
      requestAnimationFrame(() =>
        waitForFactorCommit(target, framesLeft - 1, fn)
      );
    };
    const runPasses = (pass: number) => {
      if (cancelled || !mq.matches) return;
      const over = overflowPx();
      if (over <= 0 || pass >= HERO_FIT_MAX_PASSES) return;
      setFactor(
        heroFitRef.current - over / HERO_FIT_REDUCIBLE_PX
      );
      afterPaint(() => runPasses(pass + 1));
    };
    const refitFromOne = () => {
      if (cancelled || !mq.matches) return;
      heroFitRef.current = 1;
      setHeroFit(1);
      waitForFactorCommit(1, 10, () => runPasses(0));
    };

    if (!mq.matches) return;
    refitFromOne();
    // Settle re-check: a factor measured before webfonts land
    // is corrected once they arrive.
    timers.push(window.setTimeout(() => refitFromOne(), 900));
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) refitFromOne();
      });
    }
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      window.clearTimeout(resizeSettleTimer);
      resizeTimer = window.setTimeout(() => {
        if (!cancelled) refitFromOne();
        resizeSettleTimer = window.setTimeout(() => {
          if (!cancelled) refitFromOne();
        }, 900);
      }, 150);
    };
    window.addEventListener("resize", onResize);
    // ROUND 36 (5 Dec 2026): the Chrome Android toolbar showing /
    // hiding fires visualViewport resize, NOT window resize — so a
    // toolbar change must re-fit too, or the hero keeps the old
    // viewport's height. The window load event covers late image
    // loads (the photo is absolute, so it cannot move layout, but
    // the re-fit is free and keeps the hook honest).
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onResize);
    }
    window.addEventListener("load", onResize);
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(resizeTimer);
      window.clearTimeout(resizeSettleTimer);
      window.removeEventListener("resize", onResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", onResize);
      }
      window.removeEventListener("load", onResize);
    };
    // Mount-only: the resize listener + settle timers cover
    // later changes; re-running on heroFit would loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ROUND 35 (5 Dec 2026) — MOBILE HOME SCROLL LOCK (round-33
  // pattern). While Home is mounted AND the viewport is < lg AND
  // the page fits one screen, documentElement overflow is hidden,
  // so wheel, touch, keyboard and programmatic scrolls all stay
  // at scrollY 0. Depends on heroFit, so every time the fit hook
  // settles on a new factor this re-runs and the fit check reads
  // the ADAPTED page. Cleanup restores the previous value.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const prev = document.documentElement.style.overflow;
    const apply = () => {
      if (!mq.matches) {
        document.documentElement.style.overflow = prev;
        return;
      }
      const fits =
        document.documentElement.scrollHeight <= window.innerHeight;
      document.documentElement.style.overflow = fits ? "hidden" : prev;
    };
    apply();
    const onResize = () => apply();
    window.addEventListener("resize", onResize);
    // ROUND 36: toolbar show/hide is a visualViewport resize.
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onResize);
    }
    return () => {
      window.removeEventListener("resize", onResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", onResize);
      }
      document.documentElement.style.overflow = prev;
    };
  }, [heroFit]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden"
    >
      {/* The site-wide main background lives in App.tsx (fixed,
          full-viewport parchment texture, every page), so Home no
          longer paints its own copy here: this section is transparent
          and the App layer shows through, with the lighter 0.45
          overlay on Home. The old game-bg JPGs are no longer used. */}
      {/* ============ MOBILE HOME (below lg): full-screen character ============
          ROUND 27 (4 Dec 2026 · mobile main-menu redesign, from the
          user's reference image 2): the photo fills the whole
          viewport edge-to-edge (no empty strip above it), a small
          player card sits top-right below the fixed header, the
          name sits directly on the photo fade above 6 vertical
          gold-framed menu buttons, and the whole Home fits one
          screen without scroll (stacked content ~440px at 360px
          wide: name ~60px + 12px gap + 6 x 52px buttons + 5 x 8px
          gaps + 16px bottom padding). The old floating GPA / AI
          Engineer / S.Kom chips, the black name-plate box and the
          "READY · PROFILE · MISSION" line are gone; the fixed
          mobile arc bar (GameMenu) is gone too, so the buttons
          live here in normal flow at the bottom (mt-auto).
          ROUND 36 (5 Dec 2026): min-h was 100svh — the hero alone
          fit, but the App root's 100vh still forced the document
          ~56px taller than the phone's visible viewport. Now
          100dvh minus the safe-area inset: the hero plus <main>'s
          safe-area bottom padding is exactly one dynamic viewport
          tall (in the sandbox env() is 0, so it is just 100dvh).
          The photo is full-bleed, so there is no dead band to grow
          into — no grow step here, unlike About. */}
      <div
        className="lg:hidden relative z-10 min-h-[calc(100dvh-env(safe-area-inset-bottom))] flex flex-col"
        data-hero-fit={heroFit}
        style={{ "--hero-fit": heroFit } as React.CSSProperties}
      >
        {/* Character photo, draggable. Full-bleed: absolute inset-0,
            so no strip of background art shows above him.
            ROUND 28 (fix 3): the photo sits on the RIGHT — the
            face is at the centre of the studio image, so showing
            its left portion (object-position 0% x) puts the face
            and shoulders on the right of the screen, beside the
            left-aligned menu buttons instead of behind them.
            (10% x was tried first — the name's first line still
            grazed the hair, so 0% moves the face ~20px further
            right. A literal object-position right would do the
            opposite: it would show the image's right portion and
            push the face to the left, under the buttons.)
            Slightly up (0% y) so the head stays high. */}
        <img
          src="/images/syafaat_photo.jpg"
          alt={`${hero.fullName}, S.Kom`}
          width={960}
          height={1280}
          fetchpriority="high"
          referrerPolicy="no-referrer"
          draggable={false}
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
          className="absolute inset-0 h-full w-full object-cover object-[0%_0%] select-none"
          style={{
            transform: `translate(${drag.x}px, ${drag.y}px) rotate(${dragTilt}deg) scale(1.08)`,
            transition: dragging
              ? "none"
              : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            touchAction: "pan-y",
            cursor: canDrag ? (dragging ? "grabbing" : "grab") : undefined,
          }}
        />
        {/* Scrims so white text stays readable over the photo.
            ROUND 28 (fix 3): the fade is ONLY on the left (behind
            the name + menu) and at the bottom — no full-screen
            black wash and no top fade, so the face on the right
            stays clear and bright. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[72%] bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/85 via-black/50 to-transparent" />

        {/* Player card, top-right below the fixed header (reference
            image 2): small round photo, name, roles, GPA — thin gold
            frame, dark translucent glass. Replaces the old floating
            GPA / AI Engineer / S.Kom chips.
            ROUND 35 (5 Dec 2026): ALL THREE roles, as the desktop
            hero already shows ("AI Engineer · Data Analyst · IT
            Support") — the old card said only "AI Engineer". The
            roles wrap to two lines at 10px so the card keeps its
            width (the name stays the widest line).
            ROUND PHOTO (same round): the 48px circle showed the
            whole body with a ~8px face lost in empty space above
            his hair. The circle is now 56px and the photo inside
            is cropped to his face.
            ROUND 35b (5 Dec 2026): STILL sunk — the round-35
            scale(1.9) only made the face ~36% of the circle wide.
            Measured the face in the 1792x2390 studio photo
            (visual grounding): x 765–1109px (344 wide, centre
            52.3%), y 774–1214px (440 tall, centre 41.6%). The
            img is object-cover in the 56px square, so the
            rendered image is 56 x 74.7px and scale(s) shows a
            1792/s px square window centred on transform-origin.
            scale(3.6) shows a 498px window: face width 344/498
            ≈ 69% of the circle, face height 440/498 ≈ 88% with
            hair and chin inside (~6% margins). Origin 52.3%
            44.8% centres the window on the face centre (element
            y = 994/32 − 5.98 = 25.1px given object-position 32%
            shifts the image up 5.98px). The scale lives on the
            img inside an overflow-hidden round wrapper so the
            enlarged photo cannot spill over the name text. */}
        <div className="absolute right-4 top-[84px] z-10 flex items-center gap-3 rounded-xl border border-[#B59E72]/60 bg-black/55 px-3 py-2 backdrop-blur-sm">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#B59E72]/70">
            <img
              src="/images/syafaat_photo.jpg"
              alt=""
              width={96}
              height={96}
              draggable={false}
              className="h-full w-full object-cover"
              style={{
                objectPosition: "50% 32%",
                transform: "scale(3.6)",
                transformOrigin: "52.3% 44.8%",
              }}
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-display font-semibold leading-tight text-white">
              {hero.fullName}
            </p>
            <p className="text-[10px] leading-[1.4] text-[#CFC6B4] mt-0.5">
              AI Engineer · Data Analyst · IT Support
            </p>
            <p className="text-[11px] font-sans font-semibold tabular-nums leading-tight text-[#B59E72] mt-0.5">
              GPA 3.81
            </p>
          </div>
        </div>

        {/* Bottom block, in normal flow (mt-auto): name directly on
            the photo fade — NO black box — then the 6 vertical menu
            buttons. No bio, no badge pill, no social links: those
            live on their own pages (About, Contact) and Download
            CV lives on the Contact page. ROUND 28 (fix 3): the
            name block shares the buttons' 68% / 260px column so
            its first line can never reach the face on the right. */}
        <div className="relative z-10 mt-auto px-5 pb-[calc(3rem+env(safe-area-inset-bottom))]">
          {/* ROUND 35b (5 Dec 2026): bottom padding 1rem → 3rem.
              The site-wide footer is absolute at bottom 20px on
              Home, ~10px tall, so its top sits at H−30 — but the
              menu buttons used to end at H−16 (pb 1rem), so the
              credit text crossed the Contact button's lower edge.
              Buttons now end at H−48, leaving an 18px clear gap
              above the footer. The extra 32px is absorbed by the
              fit hook on short viewports (it shrinks button
              heights/gaps, never text). */}          <p className="w-[68%] max-w-[260px] font-display text-2xl font-semibold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {hero.fullName}
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#B59E72] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            Open to work
          </p>
          {/* ROUND 28 (fix 3): buttons are NOT full-width — 68%
              (max 260px), left-aligned, 48px tall, bg-black/75 so
              the photo never shows through, with a small gold
              diamond (◆) at the right end like the game reference.
              6 × 48px + gaps still fits one screen without scroll
              (see the round-27 note above); the 48px height is the
              shrink-before-scroll step the user asked for.
              ROUND 35 (5 Dec 2026): heights/gaps/margin scale with
              --hero-fit (see the fit hook above) so a short
              viewport shrinks spacing instead of scrolling; text
              sizes never change. */}
          <nav aria-label="Section menu" className="mt-[calc(12px*var(--hero-fit,1))] flex flex-col items-start gap-[calc(8px*var(--hero-fit,1))]">
            {MOBILE_MENU.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="flex h-[calc(48px*var(--hero-fit,1))] min-h-[calc(48px*var(--hero-fit,1))] w-[68%] max-w-[260px] items-center gap-3 rounded-lg border border-[#B59E72]/50 bg-black/75 px-3 text-left transition-colors active:border-[#B59E72] active:bg-[#B59E72]/15 active:shadow-[0_0_18px_rgba(181,158,114,0.35)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B59E72]/60 bg-black/40">
                    <Icon className="h-5 w-5 text-[#B59E72]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-semibold leading-tight text-[#F2EBDD]">
                      {item.title}
                    </span>
                    <span className="block text-xs leading-tight text-[#CFC6B4] mt-0.5">
                      {item.subtitle}
                    </span>
                  </span>
                  <span aria-hidden="true" className="ml-auto shrink-0 text-[10px] leading-none text-[#B59E72]">
                    ◆
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ============ DESKTOP HERO (lg and up): 3 columns ============
          LEFT: the armillary sphere orbit menu (GameMenu.tsx).
          CENTRE: name + short tagline only, no buttons at all.
          RIGHT: standalone portrait photo card, taller than the
          centre text column, with the 4 selling stats in a small
          glass card overlapping its bottom-left corner.
          Stats are factual counts only: 8 featured projects, 3
          experience roles, 10 credentials, GPA 3.81 (told by the
          user 3 Dec 2026). The thesis IoU 0.4959 / Dice 0.6630
          metrics live on the Projects page. No invented numbers.
          FITS ONE SCREEN: this column is exactly 100dvh tall with
          overflow hidden. Decluttered 3 Dec 2026 at the user's
          request ("terlalu banyak informasi"): the Download CV /
          Contact Me buttons, the GitHub / LinkedIn row, the HUD
          bar, the repeated name on the photo and the bottom Action
          Bar are all gone from Home. Download CV lives on the
          Contact page; Contact is reached via the orbit menu.
          Motion is toggled by the small icon in the top bar
          (Navbar). */}
      <div className="hidden lg:flex relative z-10 flex-col w-full px-5 sm:px-10 lg:px-12 xl:px-16 h-[100dvh] min-h-[600px] overflow-hidden pt-[76px] pb-3">
        <div className="grid w-full flex-1 min-h-0 grid-cols-12 gap-8 xl:gap-10 items-center py-2">
          {/* Centre: name + short tagline ONLY (3 Dec 2026
              restructure, 4 columns to 3). No buttons at all here:
              no EXPLORE WORKS, no Download CV, no Contact Me —
              navigation already lives on the side orbit menu, and
              Download CV / Contact live at the end of the site
              (Contact page). The "Open to opportunities" pill and
              the location line are gone too: the stats panel is
              the single stats source and the centre stays quiet. */}
          <div className="col-span-5 space-y-5 min-h-0">
            {/* Anchor label above the name (staggered layout, 3 Dec
                2026): a small "PORTFOLIO · 2026" mark sits outside
                the centre line so the eye has an anchor; no CTA
                button in the centre — the user removed all centre
                action buttons, the label is the anchor, not a
                button. */}
            <div className="hero-anim flex items-center gap-3" style={{ "--hero-delay": "60ms" } as React.CSSProperties}>
              <span aria-hidden="true" className="h-px w-8 bg-[#B59E72]" />
              <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#B59E72]">
                Portfolio · 2026
              </p>
            </div>
            {/* Name is far more dominant now (staggered layout):
                clamp(2.75rem, 4.2vw, 4.5rem) grows it to 72px on
                wide screens while staying narrow enough at lg that
                "MUHAMMAD" still fits the column. */}
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display font-semibold tracking-tight text-[#F2EBDD] leading-[1.18]" style={{ fontSize: "clamp(2.75rem, 4.2vw, 4.5rem)" }}>
                {hero.fullName}
              </h1>
              {/* Role subtitle, clearly larger and warmer than the
                  description below it (final polish, 3 Dec 2026):
                  text-xl semibold champagne vs text-sm muted grey,
                  so the reading flow is name -> role -> tagline.
                  ROUND 30 (5 Dec 2026): all THREE job targets,
                  ordered by proficiency — AI Engineer, Data
                  Analyst, IT Support — separated by middots, so
                  an HR hiring for Data Analyst or IT Support no
                  longer skips him as "AI only". A <p>, not an
                  <h2>: the global h1/h2 rule in index.css forces
                  every h2 into Cinzel, and the role line must
                  render in clean sans. */}
              <p className="text-xl font-semibold tracking-wide text-[#B59E72] mt-3 font-sans">
                AI Engineer · Data Analyst · IT Support
              </p>
            </div>
            <p className="hero-anim text-sm text-[#CFC6B4] leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#F2EBDD] font-medium">
                Universitas Sriwijaya
              </span>
              , focused on AI and computer vision.
            </p>
          </div>

          {/* Right: STANDALONE PORTRAIT CARD + OVERLAPPING GLASS
              STATS PANEL (3 Dec 2026, user request: split photo and
              stats — the wide landscape card felt like a banner).
              The photo is a portrait card on its own (about 4:5,
              400px at lg / 440px at xl / 460px at 2xl, so there is
              breathing room on the right and it never reads as a
              long horizontal strip), slightly taller than the
              centre text column and prominent, not aligned with
              it. The 4 selling stats (GPA 3.81, Projects 8,
              Experience Roles 3, Credentials 10) live in a small
              glass card CENTRED on the photo's bottom edge,
              straddling it (32px below the edge, equal margins
              on both sides) — not hanging off one corner. The
              panel was first placed at the bottom-left corner,
              but the user corrected ("maksud saya itu posisinya"):
              hanging off the left made it lopsided against the
              photo, so it is centred (left-1/2, -translate-x-1/2)
              and sits balanced and symmetrical under the photo.
              Not aligned, but balanced and modern.
              SOFT EDGES (user: "hapus tepi tegas foto"): the
              photo wrapper has NO border and NO hard edge — a
              four-sided edge-fade mask melts all four sides into
              the dark background, so the photo never looks like a
              pasted rectangle. Corner ornaments stay on the
              unit's outer corners as light accents only.
              CROP, re-measured from the real studio photo
              (1792x2390, hair top ~30%, face top ~33%, medal disc
              ~78-86%, sash x ~29-61%): a 4:5 window alone would
              show 93.75% of the image height, so it cannot crop
              the empty space above his head — the img is scaled
              1.26x about its bottom centre (transform-origin
              50% 100%, object-position 50% 100%), so the window
              shows 23.2-100% of the image: ~9% of the window
              above his hair, face large, medal fully visible at
              70-82% of the window, and the glass panel's top edge
              sits below the medal (clearance ~20px at lg, ~29px
              at xl, ~34px at 2xl). Colour grade saturate(0.9)
              contrast(1.05) and the warm champagne overlay stay.
              Home still fits exactly 100dvh. */}
          <div className="hero-anim col-span-7 flex min-h-0 items-center justify-center" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="relative -translate-y-4 xl:-translate-y-6 xl:translate-x-2">
              {/* Portrait photo card, standalone. The wrapper
                  carries the edge-fade mask (not the img): the
                  mask melts the whole card — photo, warm grade,
                  vignette — into the background on all four
                  sides, so no hard rectangle shows. */}
              <div
                className="photo-card relative w-[400px] overflow-hidden xl:w-[440px] 2xl:w-[460px]"
                style={{
                  aspectRatio: "4 / 5",
                  /* Four-sided edge fade: top 2.5%, sides 3%,
                     bottom 4% dissolve into the dark background.
                     The top fade stays above his hair (hair top
                     is ~9% of the window) and the bottom fade
                     starts below the medal (medal ends ~82% of
                     the window), so neither touches him. */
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
                  width={1792}
                  height={2390}
                  fetchpriority="high"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_100%]"
                  style={{
                    /* Colour grade: slightly muted saturation and
                       a touch more contrast so skin tones and the
                       yellow sash sit in the gold-black palette
                       without looking orange; the warm champagne
                       overlay below is the thin warm tint.
                       TOP CROP via scale (see block comment): the
                       4:5 window alone cannot crop the empty
                       space above his head, so the img is scaled
                       1.26x about its bottom centre — the window
                       shows 23.2-100% of the image height. */
                    filter: "saturate(0.9) contrast(1.05)",
                    transform: "scale(1.26)",
                    transformOrigin: "50% 100%",
                  }}
                />
                {/* Warm colour grade so the photo reads as part of
                    the same dark-gold canvas instead of pasted on:
                    a warm champagne wash from the top, melting
                    into shadow at the bottom (final polish, 3 Dec
                    2026). */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(165deg, rgba(181,158,114,0.16) 0%, rgba(181,158,114,0.04) 32%, transparent 62%)",
                  }}
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.62)_100%)]" />
                {/* Thin gold inner glow. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ boxShadow: "inset 0 0 42px rgba(181,158,114,0.28), inset 0 0 120px rgba(0,0,0,0.35)" }}
                />
                {/* Light-reflection glint: sweeps across the card
                    on hover (index.css .photo-glint); off when
                    motion is paused or reduced. */}
                <span aria-hidden="true" className="photo-glint" />
              </div>

              {/* Corner ornaments on the unit's outer corners
                  (light accents only — the photo itself has no
                  frame and no hard edge). All four again: the
                  glass panel is centred on the photo's bottom
                  edge now (3 Dec 2026, user: "maksud saya itu
                  posisinya"), so it no longer covers the
                  bottom-left corner and the ornament there is
                  clear of it. */}
              <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-t-2 border-l-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-t-2 border-r-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#B59E72]" />

              {/* GLASS STATS PANEL, overlapping the photo's
                  bottom-left corner (3 Dec 2026): only the 4
                  selling stats — GPA, Projects, Experience Roles,
                  Credentials. The technical IoU 0.4959 / Dice
                  0.6630 metrics and the thesis note live on the
                  Projects page (ThesisPipelineVisualizer /
                  ProjectsSection, where the thesis is explained).
                  Translucent dark glass with backdrop blur, so
                  the photo shows through faintly behind it; stat
                  numbers are a clean sans (Montserrat, .font-stat)
                  with tabular numerals — ROUND 30 (5 Dec 2026):
                  Cormorant/Cinzel digits read ambiguously
                  ("3.81" as "3.8I", "10" as "IO"), so the serif
                  stat font is gone. The panel is CENTRED on
                  the photo's bottom edge (left-1/2,
                  -translate-x-1/2, 32px below the edge) with
                  equal margins on both sides — it hangs off no
                  corner (corrected 3 Dec 2026, user: "maksud saya
                  itu posisinya"). Its top edge stays below the
                  graduation medal at every breakpoint.
                  SYMMETRY (fixed 3 Dec 2026, user: "stats nya kok
                  ga simetris"): the old layout put value + label
                  side by side in each cell, so the different value
                  widths ("3.81" vs "8") pushed every label to a
                  different x position and the grid read lopsided.
                  Now every cell is identical — value on its own
                  line above the label, both left-aligned — inside
                  a grid-cols-2 with equal column widths, equal
                  row heights and equal gaps (gap-x-6, gap-y-4),
                  labels forced to one line (whitespace-nowrap, so
                  "Experience Roles" cannot wrap and unbalance a
                  row), and equal p-5 padding on all four sides.
                  All four values line up in their columns and all
                  four labels line up too. */}
              <div className="absolute -bottom-8 left-1/2 w-[300px] -translate-x-1/2 rounded-2xl border border-[#B59E72]/35 bg-[#14100C]/55 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
                <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-stat tabular-nums text-2xl font-semibold leading-none text-[#F2EBDD]">3.81</span>
                    <span className="whitespace-nowrap text-[10px] font-medium leading-none tracking-wide text-[#CFC6B4]">GPA</span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-stat tabular-nums text-2xl font-semibold leading-none text-[#F2EBDD]">8</span>
                    <span className="whitespace-nowrap text-[10px] font-medium leading-none tracking-wide text-[#CFC6B4]">Projects</span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-stat tabular-nums text-2xl font-semibold leading-none text-[#F2EBDD]">3</span>
                    <span className="whitespace-nowrap text-[10px] font-medium leading-none tracking-wide text-[#CFC6B4]">Experience Roles</span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-stat tabular-nums text-2xl font-semibold leading-none text-[#F2EBDD]">10</span>
                    <span className="whitespace-nowrap text-[10px] font-medium leading-none tracking-wide text-[#CFC6B4]">Credentials</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* No bottom Action Bar (removed 3 Dec 2026 at the user's
            request: "enter archive next dll itu hapus" — too much
            information on Home). Navigation stays via the armillary
            sphere menu; ENTER ARCHIVES / PREVIOUS / NEXT were
            shortcuts only. The grid above is flex-1, so it absorbs
            the freed space and Home still fits exactly 100dvh. */}
      </div>
    </section>
  );
};
