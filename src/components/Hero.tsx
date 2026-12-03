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
      className="relative overflow-hidden bg-[#101b31] lg:pt-36 lg:pb-24"
    >
      {/* ============ MOBILE HOME (below lg): full-screen character ============
          The photo fills the whole viewport edge-to-edge, no frame, no
          peach card, no white margins. Name at the top, role/buttons over
          the photo, bottom arc menu floats over the bottom of the photo.
          A dark scrim top and bottom keeps the white text readable, and
          the content sits clear of the arc bar (pb-32). */}
      <div className="lg:hidden relative min-h-[100dvh] flex flex-col">
        {/* Character photo, draggable. */}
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
          className="absolute inset-0 w-full h-full object-cover object-top select-none"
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
          {/* Small factual chips beside him, in ONE neat left-aligned
              column with consistent spacing (was three spans scattered
              at 32% / 42% / 52% on alternating sides, at uneven
              heights). GPA 3.81 (told by the user 3 Dec 2026). */}
          <div className="absolute left-4 top-[24%] flex flex-col items-start gap-2">
            <span className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              GPA 3.81
            </span>
            <span className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              AI Engineer
            </span>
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
          and Dice 0.6630. No invented numbers. */}
      <div className="hidden lg:flex w-full px-5 sm:px-10 lg:px-12 xl:px-16 min-h-[calc(100dvh-72px)] items-center">
        <div className="grid w-full grid-cols-12 gap-10 xl:gap-14 items-center py-10">
          {/* Left: name plate, role, bio, buttons, socials */}
          <div className="col-span-5 space-y-6">
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-[#c3cddd]" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Open to opportunities</span>
            </div>
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-5xl xl:text-6xl font-semibold tracking-tight text-[#eef2f8] leading-[1.05]">
                {hero.fullName}
              </h1>
              <h2 className="text-xl font-bold text-[#f5b04c] mt-2 font-sans">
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
            <div className="hero-anim flex flex-wrap items-center gap-4 pt-2" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>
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
            <div className="hero-anim flex items-center gap-5 pt-3 text-sm text-[#c3cddd] font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>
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
          <div className="hero-anim col-span-7 flex items-stretch justify-end gap-6" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="hero-photo relative overflow-hidden rounded-3xl border-2 border-[#c9a227] bg-[#101b31] aspect-[3/4] w-full max-w-[360px] shadow-xl shadow-black/10">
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

            {/* Stats panel: real counts and thesis metrics only. */}
            <div className="w-[248px] shrink-0 self-center rounded-3xl bg-[#0d1526] border border-[#c9a227]/30 shadow-lg shadow-black/5 p-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#f5d76e]">
                Character Stats
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">GPA</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">3.81</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Featured Projects</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">8</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Experience Roles</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">3</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Credentials</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">10</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-[#c3cddd]">Focus Areas</span>
                  <span className="font-display text-2xl font-semibold text-[#eef2f8]">4</span>
                </div>
              </div>
              <div className="mt-4 space-y-3">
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
              <p className="mt-4 text-[11px] leading-relaxed text-[#c3cddd]">
                Thesis: cervical lesion segmentation, YOLOv11-seg + SAM 2
                (fine-tuned).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
