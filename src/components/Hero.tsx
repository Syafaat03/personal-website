import React, { useRef, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import type { PageId } from "../pages";

interface HeroProps {
  motionPaused: boolean;
}

export const Hero: React.FC<HeroProps> = ({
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
            Contact) and Download CV lives on the Contact page. The name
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

      {/* ============ DESKTOP HERO (lg and up): 3 columns ============
          LEFT: the armillary sphere orbit menu (GameMenu.tsx).
          CENTRE: name + short tagline only, no buttons at all.
          RIGHT: photo + the 4 selling stats beside it.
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
        <div className="grid w-full flex-1 min-h-0 grid-cols-12 gap-10 xl:gap-14 items-center py-2">
          {/* Centre: name + short tagline ONLY (3 Dec 2026
              restructure, 4 columns to 3). No buttons at all here:
              no EXPLORE WORKS, no Download CV, no Contact Me —
              navigation already lives on the side orbit menu, and
              Download CV / Contact live at the end of the site
              (Contact page). The "Open to opportunities" pill and
              the location line are gone too: the stats panel is
              the single stats source and the centre stays quiet. */}
          <div className="col-span-5 space-y-5 min-h-0">
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-5xl xl:text-6xl font-semibold tracking-tight text-[#F2EBDD] leading-[1.18]">
                {hero.fullName}
              </h1>
              {/* Role subtitle, clearly larger and warmer than the
                  description below it (final polish, 3 Dec 2026):
                  text-xl semibold champagne vs text-sm muted grey,
                  so the reading flow is name -> role -> tagline. */}
              <h2 className="text-xl font-semibold tracking-wide text-[#B59E72] mt-3 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>
            <p className="hero-anim text-sm text-[#CFC6B4] leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#F2EBDD] font-medium">
                Universitas Sriwijaya
              </span>
              , focused on AI and computer vision.
            </p>
          </div>

          {/* Right: ONE WIDE CARD (3 Dec 2026, user request:
              "card atribut itu terapkan ke card foto atau jadiin
              satu saja cardnya tapi lebar, terus potong aja atas
              kepala saya yang sisa itu jadi ga kek persegi panjang
              gitu"): the photo and the Attributes panel share ONE
              landscape frame, photo on the left, the 4 selling
              stats on the right inside the same wet-obsidian
              card. No separate photo frame, no separate panel
              frame. The card is vertically centred in the column
              (the grid has items-center; this column no longer
              stretches), so Home still fits exactly 100dvh. */}
          <div className="hero-anim col-span-7 min-h-0 self-center" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="wet-obsidian-panel relative flex w-full items-stretch overflow-hidden rounded-none">
            {/* Photo, left inside the shared card. The window is
                landscape (aspect 15/14): with a 3:4 photo that
                window cuts 30% of the image height, and
                object-position 50% 85% puts 25.5 points of that
                cut at the top, so the empty dark space above his
                head (hair top at ~30% of the photo, measured from
                the real file on GitHub, 1792x2390) is cropped out,
                leaving only a small margin above his hair. The old
                50% 68% could not do this: the old tall portrait
                window showed the full image height, so there was
                nothing to crop. Grade, vignette, glint and bottom
                fade stay; the corner ornaments moved to the card's
                corners. */}
            <div className="hero-photo photo-card relative aspect-[15/14] w-[46%] shrink-0 overflow-hidden border-r border-[#5C4928]/50">
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={1792}
                height={2390}
                fetchpriority="high"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: "50% 85%" }}
              />
              {/* Warm colour grade so the photo reads as part of the
                  same dark-gold canvas instead of pasted on: a warm
                  champagne wash from the top, melting into shadow at
                  the bottom (final polish, 3 Dec 2026). */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(181,158,114,0.16) 0%, rgba(181,158,114,0.04) 32%, transparent 55%, rgba(0,0,0,0.30) 100%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.62)_100%)]" />
              {/* Thin gold inner glow. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 42px rgba(181,158,114,0.28), inset 0 0 120px rgba(0,0,0,0.35)" }}
              />
              {/* Light-reflection glint: sweeps across the card on
                  hover (index.css .photo-glint); off when motion is
                  paused or reduced. */}
              <span aria-hidden="true" className="photo-glint" />
              {/* Soft bottom fade so the photo edge melts into the
                  dark background (no text sits on it anymore). */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
            </div>

            {/* ATTRIBUTES & RECORD, right inside the same card
                (3 Dec 2026): only the 4 selling stats — GPA,
                Projects, Experience Roles, Credentials. The
                technical IoU 0.4959 / Dice 0.6630 metrics and the
                thesis note live on the Projects page
                (ThesisPipelineVisualizer / ProjectsSection, where
                the thesis is explained). No divider lines between
                rows: the numbers show clean. Stat numbers are
                Cormorant Garamond (.font-stat) with tabular
                numerals, so the values align vertically. The stats
                are vertically centred beside the photo, with no
                large empty area above or below them. */}
            <div className="flex min-h-0 flex-1 flex-col justify-center px-7 py-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B59E72]">
                Attributes &amp; Record
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">GPA</span>
                  <span className="font-stat tabular-nums text-2xl font-semibold text-[#F2EBDD]">3.81</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Projects</span>
                  <span className="font-stat tabular-nums text-2xl font-semibold text-[#F2EBDD]">8</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Experience Roles</span>
                  <span className="font-stat tabular-nums text-2xl font-semibold text-[#F2EBDD]">3</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Credentials</span>
                  <span className="font-stat tabular-nums text-2xl font-semibold text-[#F2EBDD]">10</span>
                </div>
              </div>
            </div>

            {/* Corner ornaments on the CARD's corners (moved off
                the photo: there is one frame now, so the ornaments
                mark it, not a second frame around the photo). */}
            <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-t-2 border-l-2 border-[#B59E72]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-t-2 border-r-2 border-[#B59E72]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#B59E72]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#B59E72]" />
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
