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
      className="relative overflow-hidden bg-white lg:pt-36 lg:pb-24"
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

        {/* Overlay content, above the photo. */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-20 pb-32">
          <div>
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-white" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Open to opportunities</span>
            </div>
            <h1 className="hero-anim font-display text-5xl font-semibold tracking-tight text-white leading-[1.05] mt-3" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              {hero.fullName}
            </h1>
            <h2 className="hero-anim text-lg font-bold text-[#F9B87A] mt-2 font-sans" style={{ "--hero-delay": "200ms" } as React.CSSProperties}>
              AI &amp; Computer Vision | Computer Systems Graduate
            </h2>
            <div className="hero-anim flex items-center gap-2 text-sm text-white/90 font-sans mt-3" style={{ "--hero-delay": "280ms" } as React.CSSProperties}>
              <MapPin className="w-4 h-4 text-white/90" />
              <span>Palembang, Sumatera Selatan</span>
            </div>
          </div>

          <div>
            <p className="hero-anim text-sm text-white/90 leading-relaxed font-sans" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
              Computer Systems graduate from Universitas Sriwijaya with
              experience in artificial intelligence, computer vision, machine
              learning, data analysis, and computer systems.
            </p>
            <div className="hero-anim flex flex-wrap items-center gap-3 pt-4" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-black hover:bg-[#2a2a2a] text-white font-semibold text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-black/10 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-800 hover:text-[#111111] font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Contact Me</span>
              </button>
            </div>
            <div className="hero-anim flex items-center gap-5 pt-4 text-sm text-white/90 font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>
              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-white/70">•</span>
              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
            <p className="pt-3 text-[11px] text-white/70 font-sans">
              Drag the photo to move it
            </p>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP HERO (lg and up): unchanged banner ============ */}
      <div className="hidden lg:block w-full px-5 sm:px-10 lg:px-16 xl:px-24">
        <div className="hero-gradient rounded-[24px] bg-gradient-to-br from-[#FDE8D3] via-[#FDEBD7] to-[#F9B87A] px-6 py-10 sm:px-10 md:px-14 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 max-lg:order-2">

            {/* Availability */}
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-slate-700" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Open to opportunities</span>
            </div>

            {/* Main Heading */}
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#111111] leading-[1.05]">
                {hero.fullName}
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-[#B45309] mt-2 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>

            {/* Bio */}
            <p className="hero-anim text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#111111] font-medium">
                Universitas Sriwijaya
              </span>{" "}
              with experience in artificial intelligence, computer vision,
              machine learning, data analysis, and computer systems.
              Experienced in medical imaging, forecasting, networking,
              IoT, and software development.
            </p>

            {/* Location */}
            <div className="hero-anim flex items-center gap-2 text-sm text-slate-600 font-sans" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
              <MapPin className="w-4 h-4 text-slate-600" />
              <span>Palembang, Sumatera Selatan</span>
            </div>

            {/* Buttons */}
            <div className="hero-anim flex flex-wrap items-center gap-4 pt-2" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>

              {/* Download CV */}
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-black hover:bg-[#2a2a2a] text-white font-semibold text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-black/10 cursor-pointer"
                id="hero-btn-download-cv"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              {/* Contact: opens the Contact page, not a scroll. */}
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="btn-lift px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-800 hover:text-[#111111] font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
                id="hero-btn-contact-me"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Contact Me</span>
              </button>

            </div>

            {/* Social Links */}
            <div className="hero-anim flex items-center gap-5 pt-3 text-sm text-slate-600 font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>

              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#111111] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <span className="text-slate-600">•</span>

              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#B45309] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#B45309]" />
                <span>LinkedIn</span>
              </a>

            </div>
          </div>

          {/* Right Column: photo in the peach banner. */}
          <div className="hero-anim lg:col-span-5 flex flex-col items-center lg:items-end" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="w-full max-w-[300px] sm:max-w-[340px] space-y-4">

              {/* Photo */}
              <div className="hero-photo relative overflow-hidden rounded-3xl bg-white aspect-[3/4] w-full shadow-xl shadow-black/10">
                <img
                  src="/images/syafaat_photo.jpg"
                  alt={`${hero.fullName}, S.Kom`}
                  width={960}
                  height={1280}
                  fetchpriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Degree Badge */}
              <div className="flex justify-center">
                <div className="float-soft inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 shadow-md">

                  <div className="w-2 h-2 rounded-full bg-[#F08A2E]" />

                  <span className="text-sm font-bold text-[#111111] tracking-wide font-sans">
                    S.Kom
                  </span>

                  <span className="text-slate-600 text-xs">
                    •
                  </span>

                  <span className="text-xs text-slate-600 font-sans">
                    UNSRI
                  </span>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
