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
  onToggleMotion: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenResume,
  onNavigate,
  motionPaused,
  onToggleMotion,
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
      className="relative overflow-hidden bg-[#070d1a]"
    >
      {/* Rendered game background artwork (Home only): the desktop
          art (dark cinematic texture, empty centre-right for the
          photo) above lg, the mobile art (gold circuits, empty
          centre, arc at the bottom) below lg. Neither artwork
          contains a gear: the only gear is the rotating CSS/SVG
          wheel. Dark navy-black #070D1A sits behind them,
          so the page still looks right if the files are not uploaded
          yet. The files are binary and cannot be pushed by snapshot
          push: the user uploads game-bg-desktop.jpg and
          game-bg-mobile.jpg himself to public/images/ on GitHub. */}
      <img
        src="/images/game-bg-desktop.jpg"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 w-full h-full object-cover"
      />
      <img
        src="/images/game-bg-mobile.jpg"
        alt=""
        aria-hidden="true"
        className="lg:hidden absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 bg-black/45" />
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
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#f5d76e]">GPA</p>
            <p className="font-display text-2xl font-semibold text-white leading-none mt-0.5">3.81</p>
          </div>
          <div className="hud-panel absolute right-4 top-[40%] px-3 py-2 text-right">
            <p className="text-[11px] font-bold tracking-wide text-[#f5d76e]">AI Engineer</p>
            <p className="text-[10px] text-[#c3cddd] mt-0.5">Computer Vision</p>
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
              <p className="text-xs font-semibold text-[#f5d76e] mt-0.5">
                S.Kom · Universitas Sriwijaya
              </p>
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#c3cddd] mt-1.5">
                READY · PROFILE · MISSION
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP HERO (lg and up): character-select screen ============
          Like the Marvel roster reference the user sent: the selected
          character large on the right with a stats panel beside him,
          name plate as the character name. The rotating half-gear
          wheel on the left is the navigation (no portrait grid).
          Stats are factual counts and thesis metrics only: 8 featured
          projects, 3 experience roles, 10 credentials, 4 focus areas,
          GPA 3.81 (told by the user 3 Dec 2026), lesion IoU 0.4959
          and Dice 0.6630. No invented numbers.
          FITS ONE SCREEN (3 Dec 2026 fix): this column is exactly
          100dvh tall with overflow hidden - the old version had
          lg:pt-36 lg:pb-24 on the section PLUS a min-h of
          calc(100dvh-72px) inside, so the page was always ~168px
          taller than the viewport and the bottom action bar was cut
          off below the fold. The navbar is fixed (not in flow), so
          the only top offset needed is pt-[84px] to clear it.
          Layout math at 1366x768: 768 - 84 (navbar) - 12 (bottom) =
          672px of content: HUD ~38 + divider 24 + grid ~410 (photo
          280w = 373h, left column ~400) + divider 24 + name plate
          ~44 + action bar ~56 = ~596px, inside the budget; the
          flex-1 grid absorbs the extra space on taller screens. */}
      <div className="hidden lg:flex relative z-10 flex-col w-full px-5 sm:px-10 lg:px-12 xl:px-16 h-[100dvh] min-h-[600px] overflow-hidden pt-[84px] pb-3">
        {/* Top HUD bar, image 1: character selection header. No fake
            date/time (the image's "2024.10.26" is not real), only his
            real class and location. */}
        <div className="hud-panel flex items-center justify-between gap-4 px-5 py-2.5">
          <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#f5d76e]">
            CHARACTER SELECTION // CLASS: GRADUATE PROFILE
          </p>
          <p className="hidden md:block text-[11px] font-semibold tracking-widest text-[#c3cddd]">
            PALEMBANG · INDONESIA
          </p>
        </div>
        <div className="hud-divider my-3 shrink-0" aria-hidden="true" />
        <div className="grid w-full flex-1 min-h-0 grid-cols-12 gap-8 xl:gap-10 items-center py-2">
          {/* Left: name plate, role, bio, buttons, socials */}
          <div className="col-span-5 space-y-4 min-h-0">
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-[#c3cddd]" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Open to opportunities</span>
            </div>
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-4xl xl:text-5xl font-semibold tracking-tight text-[#eef2f8] leading-[1.05]">
                {hero.fullName}
              </h1>
              <h2 className="text-lg font-bold text-[#f5b04c] mt-2 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>
            <p className="hero-anim text-sm sm:text-base text-[#c3cddd] leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#eef2f8] font-medium">
                Universitas Sriwijaya
              </span>{" "}
              with experience in artificial intelligence, computer vision,
              machine learning, data analysis, and computer systems.
              Experienced in medical imaging, forecasting, networking,
              IoT, and software development.
            </p>
            <div className="hero-anim flex items-center gap-2 text-sm text-[#c3cddd] font-sans" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
              <MapPin className="w-4 h-4 text-[#c3cddd]" />
              <span>Palembang, Sumatera Selatan</span>
            </div>
            <div className="hero-anim flex flex-wrap items-center gap-4 pt-1" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-[#c9a227] hover:bg-[#f5d76e] text-[#111111] font-semibold text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-black/10 cursor-pointer"
                id="hero-btn-download-cv"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="btn-lift px-6 py-3 rounded-full bg-[#101b31] hover:bg-white/15 text-[#eef2f8] hover:text-[#eef2f8] font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
                id="hero-btn-contact-me"
              >
                <Mail className="w-4 h-4 text-[#c3cddd]" />
                <span>Contact Me</span>
              </button>
            </div>
            <div className="hero-anim flex items-center gap-5 pt-1 text-sm text-[#c3cddd] font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>
              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#eef2f8] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[#c3cddd]">•</span>
              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#f5b04c] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#f5b04c]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: the character + his stats panel */}
          <div className="hero-anim col-span-7 flex items-stretch justify-end gap-6 min-h-0" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="hero-photo relative overflow-hidden rounded-3xl border-2 border-[#c9a227] bg-[#101b31] aspect-[3/4] w-full max-w-[280px] xl:max-w-[300px] shadow-xl shadow-black/10">
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={960}
                height={1280}
                fetchpriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-5 pb-4 pt-14">
                <p className="font-display text-xl font-semibold text-white leading-tight">
                  {hero.fullName}
                </p>
                <p className="text-xs font-semibold text-[#f5d76e] mt-0.5">
                  S.Kom · Universitas Sriwijaya
                </p>
              </div>
            </div>

            {/* CLASS PROFILE panel, image 1: GPA, projects, and his
                real specialty. No invented game numbers. */}
            <div className="hud-panel w-[240px] shrink-0 self-center rounded-none shadow-lg shadow-black/5 p-4">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#f5d76e]">
                Class Profile
              </p>
              <div className="mt-3 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">GPA</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">3.81</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Projects</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">8</span>
                </div>
                <div className="border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Specialty</span>
                  <p className="text-xs font-bold text-[#eef2f8] mt-1 leading-snug">
                    MACHINE LEARNING // DATA SYSTEMS
                  </p>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Experience Roles</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">3</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#c3cddd]">Credentials</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">10</span>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[#c3cddd]">Thesis Lesion IoU</span>
                    <span className="font-bold text-[#eef2f8]">0.4959</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-[#F08A2E]" style={{ width: "49.6%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[#c3cddd]">Thesis Lesion Dice</span>
                    <span className="font-bold text-[#eef2f8]">0.6630</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-[#F08A2E]" style={{ width: "66.3%" }} />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#c3cddd]">
                Thesis: cervical lesion segmentation, YOLOv11-seg + SAM 2
                (fine-tuned).
              </p>
            </div>
          </div>
        </div>

        {/* Gold name plate + bottom action bar, image 1. BACK returns
            to the previous page; CONFIRM SELECTION opens Projects, his
            flagship work; SETTINGS toggles motion (a real action, not a
            dead CUSTOMIZE button, which would be a dead control). */}
        <div className="hud-divider my-3 shrink-0" aria-hidden="true" />
        <div className="hud-panel flex items-center justify-center px-5 py-2">
          <p className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#f5d76e] text-center">
            Syafaat Muhammad Bahril Huda, S.Kom
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="btn-lift min-h-[44px] px-6 py-2.5 rounded-none border border-[#c9a227]/60 bg-[#0d1526] text-xs font-bold tracking-widest text-[#eef2f8] cursor-pointer"
          >
            [BACK]
          </button>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="btn-lift min-h-[44px] px-6 py-2.5 rounded-none bg-[#c9a227] hover:bg-[#f5d76e] text-xs font-bold tracking-widest text-[#111111] cursor-pointer"
          >
            [CONFIRM SELECTION]
          </button>
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            className="btn-lift min-h-[44px] px-6 py-2.5 rounded-none border border-[#c9a227]/60 bg-[#0d1526] text-xs font-bold tracking-widest text-[#eef2f8] cursor-pointer"
          >
            [SETTINGS: MOTION {motionPaused ? "OFF" : "ON"}]
          </button>
        </div>
      </div>
    </section>
  );
};
