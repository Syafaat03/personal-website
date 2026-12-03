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
              frame. Staggered layout (3 Dec 2026): the card is
              shifted up (-16px, -24px at xl) and slightly right,
              so the composition runs on a gentle diagonal — name
              block left-centre, card up-right — instead of a flat
              horizontal line; the 4/3 photo window also makes the
              card more compact than the old 15/14 one. The card is
              vertically centred in the column (the grid has
              items-center; this column no longer stretches), so
              Home still fits exactly 100dvh. */}
          <div className="hero-anim col-span-7 min-h-0 self-center -translate-y-4 xl:-translate-y-6 xl:translate-x-2" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="wet-obsidian-panel relative flex w-full items-stretch overflow-hidden rounded-none">
            {/* Photo, left inside the shared card. ENLARGED CARD
                (3 Dec 2026, user: "kartunya aja yang digedein" —
                enlarge ONLY the card, not a separate zoom/crop of
                the photo): the whole wide card itself is bigger —
                the photo scales with it (object-fit cover, same
                crop) and the stats stay beside it inside the same
                bigger card. The photo is NOT zoomed/cropped
                further. Size changes: photo cap 360px -> 440px,
                stats text-2xl -> text-3xl, stats padding py-4 ->
                py-6 (2xl:py-8 -> 2xl:py-10), row gaps space-y-3 ->
                space-y-5, and the grid gaps narrowed (gap-10 ->
                gap-8, xl:gap-14 -> xl:gap-10) so the card gets
                more width from the centre column. Card height is
                still driven by the stats column, so the photo
                fills the taller card.
                THE SEAM (3 Dec 2026, user: "ini mah masih dua
                kartu yang digabung"): the divider border was
                already gone, but the seam stayed visible because
                the photo's dark studio background ended in a hard
                vertical edge where the panel's wet-obsidian
                background began. Fixed two ways: (a) the stats
                zone has NO background of its own now
                (bg-transparent — it inherits the single card
                background), and (b) the photo's RIGHT edge fades
                horizontally into the card (mask composite of the
                right-edge fade + the bottom fade, plus a gradient
                overlay), so there is no hard vertical edge where
                the photo ends. Photo and stats read as one
                continuous surface. Corner ornaments stay only on
                the card's outer corners.
                Crop math, measured from the real studio photo
                (1792x2390, hair top ~33%, face top ~38%, medal
                ~74-82%): object-position 50% 75% (50% 66% at
                2xl) keeps a small margin above his hair with the
                medal fully visible. The img fills the window
                (width/height 100%, object-fit cover). Grade,
                vignette and glint stay. The bottom fade is only a
                whisper at the very bottom edge (mask starts at
                97%) because the medal sits low in the window. */}
            <div className="hero-photo photo-card relative w-[46%] max-w-[440px] shrink-0 overflow-hidden">
              <img
                src="/images/syafaat_photo.jpg"
                alt={`${hero.fullName}, S.Kom`}
                width={1792}
                height={2390}
                fetchpriority="high"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-[50%_75%] 2xl:object-[50%_66%]"
                style={{
                  /* Colour grade: slightly muted saturation and a
                     touch more contrast so skin tones and the
                     yellow sash sit in the gold-black palette
                     without looking orange; the warm champagne
                     overlay below is the thin warm tint. */
                  filter: "saturate(0.9) contrast(1.05)",
                  /* Bottom fade so he blends into the card instead
                     of looking pasted: only a whisper at the very
                     bottom edge now (starts at 97%). No
                     transparent PNG cut-out (no background-removal
                     tool here, and binaries cannot be pushed by
                     snapshot) — the JPG + this mask + the vignette
                     is the alternative. The old 85% fade is gone
                     because the graduation medal sits low in the
                     cropped window (about 78-94% of the window
                     height) and an 85% fade washed its lower
                     half; only the waist below the medal
                     dissolves now.
                     RIGHT-EDGE FADE (3 Dec 2026, the seam fix):
                     the mask is the intersection of the right-edge
                     fade (photo dissolves into the stats zone
                     from 78% across) and the bottom fade, so the
                     photo has no hard vertical edge where it
                     meets the stats — one continuous surface. */
                  WebkitMaskImage:
                    "linear-gradient(to right, #000 78%, transparent 100%), linear-gradient(to bottom, #000 97%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to right, #000 78%, transparent 100%), linear-gradient(to bottom, #000 97%, transparent 100%)",
                  WebkitMaskComposite: "source-in",
                  maskComposite: "intersect",
                }}
              />
              {/* Right-edge blend overlay: reinforces the mask by
                  washing the photo's right edge into the card's
                  dark tone, so the studio background cannot end
                  in a visible vertical line. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-[rgba(12,11,10,0.92)]"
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
              {/* Light-reflection glint: sweeps across the card on
                  hover (index.css .photo-glint); off when motion is
                  paused or reduced. */}
              <span aria-hidden="true" className="photo-glint" />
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
            <div className="flex min-h-0 flex-1 flex-col justify-center bg-transparent px-7 py-6 2xl:py-10">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B59E72]">
                Attributes &amp; Record
              </p>
              <div className="mt-4 space-y-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">GPA</span>
                  <span className="font-stat tabular-nums text-3xl font-semibold text-[#F2EBDD]">3.81</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Projects</span>
                  <span className="font-stat tabular-nums text-3xl font-semibold text-[#F2EBDD]">8</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Experience Roles</span>
                  <span className="font-stat tabular-nums text-3xl font-semibold text-[#F2EBDD]">3</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#CFC6B4]">Credentials</span>
                  <span className="font-stat tabular-nums text-3xl font-semibold text-[#F2EBDD]">10</span>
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
