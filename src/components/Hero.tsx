import React, { useRef, useState } from "react";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import type { PageId } from "../pages";

interface HeroProps {
  onOpenResume: () => void;
  onNavigate: (page: PageId) => void;
  motionPaused: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenResume,
  onNavigate,
  motionPaused,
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
          The photo fills the whole viewport edge-to-edge, no frame, no
          peach card, no white margins. Name at the top, role/buttons over
          the photo, bottom arc menu floats over the bottom of the photo.
          A dark scrim top and bottom keeps the white text readable, and
          the content sits clear of the arc bar (pb-32). */}
      <div className="lg:hidden relative z-10 min-h-[100dvh] flex flex-col">
        {/* Character photo, draggable. It fills the lower 88dvh so the
            top strip of the rendered mobile background art (gold
            circuits) stays visible above him, like image 2. */}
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
          className="absolute inset-x-0 bottom-0 h-[88dvh] w-full object-cover object-top select-none"
          style={{
            transform: `translate(${drag.x}px, ${drag.y}px) rotate(${dragTilt}deg) scale(1.08)`,
            transition: dragging
              ? "none"
              : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            touchAction: "pan-y",
            cursor: canDrag ? (dragging ? "grabbing" : "grab") : undefined,
          }}
        />
        {/* Scrims so white text stays readable over the photo. */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/70 via-black/35 to-transparent" />

        {/* Overlay content, above the photo: ONLY the name plate and
            two small factual chips. No bio, no buttons, no badge pill,
            no "Open to opportunities" line, no social links on the
            mobile home screen: those live on their own pages (About,
            Contact) and Download CV stays in the top header. The name
            sits below his feet like a character-select name plate. */}
        <div className="relative z-10 flex-1">
          {/* HUD plaques, image 2: GPA on the left, AI Engineer on
              the right, each in a gold-framed plaque (not a plain pill).
              S.Kom stays as a small chip under the GPA plaque. */}
          <div className="hud-panel absolute left-4 top-[28%] px-3 py-2">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B59E72]">GPA</p>
            <p className="font-display text-2xl font-semibold text-white leading-none mt-0.5">3.81</p>
          </div>
          <div className="hud-panel absolute right-4 top-[40%] px-3 py-2 text-right">
            <p className="text-[11px] font-bold tracking-wide text-[#B59E72]">AI Engineer</p>
            <p className="text-[10px] text-[#CFC6B4] mt-0.5">Computer Vision</p>
          </div>
          <div className="absolute left-4 top-[38%]">
            <span className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              S.Kom · UNSRI
            </span>
          </div>

          {/* Character-select name plate, below his feet. Capped width
              so the full name always fits, and the Pause motion button
              no longer sits over it (it moved to the top-right, App.tsx). */}
          <div className="absolute inset-x-0 bottom-28 flex justify-center px-5">
            <div className="max-w-[calc(100vw-2.5rem)] rounded-2xl bg-black/70 px-5 py-3 text-center backdrop-blur-sm">
              <p className="font-display text-lg font-semibold text-white leading-tight">
                {hero.fullName}
              </p>
              <p className="text-xs font-semibold text-[#B59E72] mt-0.5">
                S.Kom · Universitas Sriwijaya
              </p>
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#CFC6B4] mt-1.5">
                READY · PROFILE · MISSION
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP HERO (lg and up): character-select screen ============
          Like the Marvel roster reference the user sent: the selected
          character large on the right with a stats panel beside him,
          name plate as the character name. The rotating armillary sphere
          wheel on the left is the navigation (no portrait grid).
          Stats are factual counts and thesis metrics only: 8 featured
          projects, 3 experience roles, 10 credentials, 4 focus areas,
          GPA 3.81 (told by the user 3 Dec 2026), lesion IoU 0.4959
          and Dice 0.6630. No invented numbers.
          FITS ONE SCREEN (3 Dec 2026 fix, kept with the restored
          action bar): this column is exactly 100dvh tall with
          overflow hidden. The bottom name bar + action bar were
          deleted 3 Dec 2026 at the user's request ("ini hapus saja
          bkin penuh"), then the classic Action Bar was brought back
          the same day (deleting it left the bottom hanging and
          empty): a dim-gold divider with a diamond, then PREVIOUS /
          ENTER ARCHIVES / NEXT buttons. To make room, the top offset
          is pt-[76px], the photo is 300px wide (320px on xl) and the
          gaps are tighter. Layout math at 1366x768: 768 - 76 (navbar)
          - 36 (HUD) - 16 (divider) - ~440 (grid: photo 320w = 427h)
          - ~76 (action bar) - 12 (bottom) = ~112px slack, inside
          the budget; the flex-1 grid absorbs the extra space on
          taller screens. The name still appears on the photo itself
          and in the heading; motion is toggled by the small icon in
          the top bar (Navbar). */}
      <div className="hidden lg:flex relative z-10 flex-col w-full px-5 sm:px-10 lg:px-12 xl:px-16 h-[100dvh] min-h-[600px] overflow-hidden pt-[76px] pb-3">
        {/* Top HUD bar — Royal Classic: archives header. No fake
            date/time, only his real class and location. No "//"
            separators (removed 3 Dec 2026): the middot joins the
            two halves. */}
        <div className="hud-panel flex items-center justify-between gap-4 px-5 py-2">
          <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#B59E72]">
            ARCHIVES OF THE REALM · SCHOLAR &amp; ENGINEER
          </p>
          <p className="hidden md:block text-[11px] font-semibold tracking-widest text-[#CFC6B4]">
            PALEMBANG · INDONESIA
          </p>
        </div>
        <div className="hud-divider my-2 shrink-0" aria-hidden="true" />
        <div className="grid w-full flex-1 min-h-0 grid-cols-12 gap-6 xl:gap-10 items-center py-2">
          {/* Left: name plate, role, bio, buttons, socials */}
          <div className="col-span-5 space-y-4 min-h-0">
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-[#CFC6B4]" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Open to opportunities</span>
            </div>
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-5xl xl:text-6xl font-semibold tracking-tight text-[#F2EBDD] leading-[1.05]">
                {hero.fullName}
              </h1>
              <h2 className="text-lg font-bold text-[#B59E72] mt-2 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>
            <p className="hero-anim text-sm sm:text-base text-[#CFC6B4] leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#F2EBDD] font-medium">
                Universitas Sriwijaya
              </span>{" "}
              with experience in artificial intelligence, computer vision,
              machine learning, data analysis, and computer systems.
              Experienced in medical imaging, forecasting, networking,
              IoT, and software development.
            </p>
            <div className="hero-anim flex items-center gap-2 text-sm text-[#CFC6B4] font-sans" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
              <MapPin className="w-4 h-4 text-[#CFC6B4]" />
              <span>Palembang, Sumatera Selatan</span>
            </div>
            <div className="hero-anim flex flex-wrap items-center gap-4 pt-1" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-[#B59E72] hover:brightness-110 text-[#1a1510] font-semibold text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-black/10 cursor-pointer"
                id="hero-btn-download-cv"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="btn-lift px-6 py-3 rounded-full bg-transparent border border-[#5c4928] hover:bg-white/5 text-[#F2EBDD] font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
                id="hero-btn-contact-me"
              >
                <Mail className="w-4 h-4 text-[#CFC6B4]" />
                <span>Contact Me</span>
              </button>
            </div>
            <div className="hero-anim flex items-center gap-5 pt-1 text-sm text-[#CFC6B4] font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>
              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#F2EBDD] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[#CFC6B4]">•</span>
              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#B59E72] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#B59E72]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: the character + his stats panel */}
          <div className="hero-anim col-span-7 flex items-stretch justify-end gap-6 min-h-0" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            {/* Portrait card — Royal Classic, cinematic (3 Dec 2026
                refinement): straight (no tilt), double hairline
                border in antique gold, classic corner ornaments on
                all four corners, a thin gold inner glow, and a
                strong black bottom-to-top gradient so the name text
                reads sharp over his black suit instead of colliding
                with it. */}
            <div className="hero-photo photo-card wet-obsidian-panel relative overflow-hidden rounded-none border-[3px] border-double border-[#B59E72] aspect-[3/4] w-full max-w-[300px] xl:max-w-[320px]">
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={960}
                height={1280}
                fetchpriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(0,0,0,0.5)_100%)]" />
              {/* Thin gold inner glow + inner hairline frame. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 42px rgba(181,158,114,0.28), inset 0 0 120px rgba(0,0,0,0.35)" }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-[#B59E72]/40" />
              {/* Light-reflection glint: sweeps across the card on
                  hover (index.css .photo-glint); off when motion is
                  paused or reduced. */}
              <span aria-hidden="true" className="photo-glint" />
              {/* Classic corner ornaments, one per corner. */}
              <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-t-2 border-l-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-t-2 border-r-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#B59E72]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#B59E72]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent px-5 pb-5 pt-20">
                <p
                  className="font-display text-xl font-semibold text-white leading-tight"
                  style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
                >
                  {hero.fullName}
                </p>
                <p
                  className="text-xs font-semibold text-[#B59E72] mt-0.5"
                  style={{ textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}
                >
                  S.Kom · Universitas Sriwijaya
                </p>
              </div>
            </div>

            {/* ATTRIBUTES & RECORD panel: GPA, projects, and his real
                discipline. No invented game numbers. Stat numbers are
                Cormorant Garamond (.font-stat). */}
            <div className="wet-obsidian-panel w-[260px] shrink-0 self-center rounded-none border border-white/10 border-t-[#e2c894]/45 p-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B59E72]">
                Attributes &amp; Record
              </p>
              <div className="mt-3 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#CFC6B4]">GPA</span>
                  <span className="font-stat text-2xl font-semibold text-[#F2EBDD]">3.81</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#CFC6B4]">Projects</span>
                  <span className="font-stat text-2xl font-semibold text-[#F2EBDD]">8</span>
                </div>
                <div className="border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#CFC6B4]">Discipline</span>
                  <p className="text-xs font-bold text-[#F2EBDD] mt-1 leading-snug">
                    ARTIFICIAL INTELLIGENCE &amp; DATA SYSTEMS
                  </p>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#CFC6B4]">Experience Roles</span>
                  <span className="font-stat text-2xl font-semibold text-[#F2EBDD]">3</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Credentials</span>
                  <span className="font-stat text-2xl font-semibold text-[#F2EBDD]">10</span>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[#CFC6B4]">Thesis Lesion IoU</span>
                    <span className="font-stat font-bold text-[#F2EBDD]">0.4959</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-[#B59E72]" style={{ width: "49.6%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[#CFC6B4]">Thesis Lesion Dice</span>
                    <span className="font-stat font-bold text-[#F2EBDD]">0.6630</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-[#B59E72]" style={{ width: "66.3%" }} />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#CFC6B4]">
                Thesis: cervical lesion segmentation, YOLOv11-seg + SAM 2
                (fine-tuned).
              </p>
            </div>
          </div>
        </div>

        {/* Classic Action Bar (brought back 3 Dec 2026: deleting it
            left the bottom of the screen hanging and empty). A thin
            dim-gold divider with a diamond in the middle, then real
            navigation buttons aligned with the main content width:
            PREVIOUS wraps to the last page (Contact) from Home,
            ENTER ARCHIVES opens Projects (his flagship work), NEXT
            goes to the next page (About from Home). All three work;
            no dead buttons. */}
        <div className="shrink-0 pt-2">
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#5c4928] to-[#5c4928]" />
            <span className="text-xs text-[#B59E72]">◆</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#5c4928] to-[#5c4928]" />
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="btn-lift min-h-[44px] px-5 py-2.5 rounded-sm bg-transparent border border-[#5c4928] hover:bg-white/5 text-[#F2EBDD] font-display text-xs font-bold tracking-[0.18em] cursor-pointer"
            >
              ← PREVIOUS
            </button>
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="btn-lift min-h-[44px] px-7 py-2.5 rounded-sm bg-[#B59E72] hover:brightness-110 text-[#1a1510] font-display text-xs font-bold tracking-[0.18em] shadow-lg shadow-black/20 cursor-pointer"
            >
              ENTER ARCHIVES
            </button>
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="btn-lift min-h-[44px] px-5 py-2.5 rounded-sm bg-transparent border border-[#5c4928] hover:bg-white/5 text-[#F2EBDD] font-display text-xs font-bold tracking-[0.18em] cursor-pointer"
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
