import React, { useState } from "react";
import {
  Award,
  Briefcase,
  Crown,
  FolderKanban,
  Home,
  Mail,
  User,
} from "lucide-react";
import { PAGE_LABELS, type PageId } from "../pages";
import { ArmillarySphere } from "./ArmillarySphere";

/**
 * GameMenu: navigation.
 *
 * ROYAL CLASSIC / AAA MEDIEVAL (3 Dec 2026, supersedes the metal gear
 * and the compass rose): DESKTOP (lg and up) has a large 3D BRASS
 * COMPASS photo (compass-3d.jpg) at the centre of the orbit
 * (3 Dec 2026: the user asked for a 3D version of his antique brass
 * compass photo to replace the spinning armillary sphere, like the
 * gear before it). The brass CASE stays STATIC and UPRIGHT (the
 * -10deg tilt + diagonal offset from 3 Dec 2026 were removed in
 * round 10, 4 Dec 2026 — user: "coba kalau kompasnya jangan
 * dimiringkan"); only the ROSE + NEEDLE inside turn,
 * slowly at 120s per turn — felt but not distracting ("harus
 * terasa tapi tidak mengganggu dan dapat dinikmati"), like a real
 * compass — with the menu buttons FIXED in place, orbiting right
 * on the compass's outer edge. Buttons never move (the user decided this 3 Dec 2026:
 * moving buttons are hard to chase and click). The active button is
 * highlighted (champagne-gold ring + translucent gold tint) and its label
 * sits anchored to the button itself; the buttons are transparent
 * (round 7: no solid black fill, no shadow behind the icons). If compass-3d.jpg has not
 * been uploaded yet, the SVG armillary sphere (ArmillarySphere.tsx)
 * is the centrepiece instead. The armillary sphere now lives as
 * the SOFT FULL-PAGE BACKGROUND (App.tsx). Pure SVG/CSS for the
 * sphere, no Three.js.
 *
 * The orbit geometry: 6 items, STEP degrees apart, item radius
 * 185px from a centre at (+40, hero centre), so only the
 * compass's right half is visible and its right edge stops at
 * x=260 — clear of the name and the logo. The disc is 440px
 * (round 7, 4 Dec 2026: shrunk from 580px, vertically centred in
 * the hero, opacity 0.85) and the content sits clear of it. The
 * disc lives in its own fixed layer at z-[5], BELOW the hero
 * content (z-10), so the title can never be cut off by it; the
 * buttons stay in the z-40 nav in a container with identical
 * geometry. Buttons sit at fixed screen angles; the compass
 * case stays still behind them and only its rose + needle turn.
 * The compass is a soft disc (circular mask + radial edge fade), a
 * subtle accent that never competes with the main content. There is NO divider line between the
 * compass and the page: the disc sinks into the dark space, and
 * the page has no frame around it (App.tsx dropped the
 * hud-frame). Menu labels appear ONLY on hover or focus, never
 * permanently visible.
 *
 * 6 MAIN MENUS (round 24, 4 Dec 2026): Home, About,
 * Credentials, Projects, Experience, Contact. Credentials is
 * the ONE combined page for education + skills + certification
 * (Skills inventory + Education/Certification/Training tabs) —
 * added because round 23 removed the About tabs, which were the
 * only way into #/skills and #/education. The user vetoed
 * buttons in About and chose one combined page over a submenu.
 * #/skills and #/education still work as deep links.
 *
 * MOBILE (below lg): the fixed bottom arc bar from the game home
 * screen reference (Home raised in the middle). Tapping an icon
 * spins it once and switches to that page. The small armillary
 * mark at the bar's top-left spins on every tap and goes back to Home.
 *
 * When motion is paused (Navbar "Pause motion" control) or
 * prefers-reduced-motion is set, the rings do not turn and the
 * page swaps instantly.
 */

const STEP = 18; // degrees between neighbouring items on the wheel:
  // 18° x 5 gaps = 90° span for 6 items (round 24, 4 Dec 2026),
  // the same arc as the old 22° x 4 = 88° for 5 items — widened
  // 3 Dec 2026 (was 14 with 7 items) so the 5 main icons were
  // not crowded on the orbit arc
const RADIUS = 185; // px from the wheel centre to each menu button
  // (was 265; shrunk in round 7, 4 Dec 2026, with the 440px disc
  // so the orbit stays on the brass near the rim)

interface MenuItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "credentials", icon: Award },
  { id: "projects", icon: FolderKanban },
  { id: "experience", icon: Briefcase },
  { id: "contact", icon: Mail },
];

/** Mobile bottom arc: the same pages with Home in the middle, raised
 *  highest, so the row bends into a smile-shaped curve like the
 *  reference mobile game home screen. arcY is the vertical lift. */
const MOBILE_ITEMS: (MenuItem & { arcY: number })[] = [
  // arcY is only ever 0 or negative (lifted up): a positive lift
  // pushed the side items' labels below the viewport, clipping them.
  // 6 items (round 24): Credentials joins after About, on the
  // left of Home — the arc steps up toward Home (0, -6, -12, -20)
  // and back down on the right (-6, 0).
  { id: "about", icon: User, arcY: 0 },
  { id: "credentials", icon: Award, arcY: -6 },
  { id: "projects", icon: FolderKanban, arcY: -12 },
  { id: "home", icon: Home, arcY: -20 },
  { id: "experience", icon: Briefcase, arcY: -6 },
  { id: "contact", icon: Mail, arcY: 0 },
];

const MID = (MENU_ITEMS.length - 1) / 2; // 2.5, the middle of 6 items

interface GameMenuProps {
  motionPaused: boolean;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({
  motionPaused,
  currentPage,
  onNavigate,
}) => {
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);

  /** Compass photo present? True until its img onError fires (the
      user uploads compass-3d.jpg himself; until then the SVG
      armillary sphere is the centrepiece instead). */
  const [compassOk, setCompassOk] = useState(true);

  /** 3D inner layer present? True until its img onError fires
      (the user uploads compass-inner-3d.png himself; until then
      the layer is simply hidden and the plain-dial compass
      shows on its own). */
  const [innerOk, setInnerOk] = useState(true);

  const goTo = (id: PageId) => {
    setTappedId(id);
    setTapKey((k) => k + 1);
    onNavigate(id);
  };

  return (
    <>
    {/* Desktop: the 3D brass compass, fixed on the left edge. The
        wrapper is 580px wide, centred on the left screen edge
        (left: -290px), so only its right half is visible. ROUND 4
        (4 Dec 2026 · user marked the spot with a yellow arrow):
        the black the user wants gone is the page space ABOVE the
        compass in the top-left corner — so the disc now sits at the
        very top of the viewport (top: 0, centre y=290, disc spans
        y=0-580) instead of being vertically centred. ROUND 5
        (4 Dec 2026 · user on preview 4: "itu menarik, coba agak
        diperbesar sedikit, kompas dan menu nya"): the disc grows a
        touch, 450px → 500px, and the menu buttons grow with it
        (56px → 62px, orbit radius 210px → 230px) so they stay ON
        the brass near the rim. ROUND 6 (4 Dec 2026 · user on
        preview 5: "COBA AGAK DIBESARIN LAGI supaya lebih ke
        notice"): one more step up, 500px → 580px, buttons 62px →
        70px, orbit radius 230px → 265px, so the compass + menu
        stand out more. The orbit buttons move WITH the
        disc (same angles relative to the disc centre) — they are
        NOT moved relative to the compass. The compass turns slowly
        in place; the buttons below are placed at FIXED screen
        positions on its outer edge and never move.
        ROUND 7 (4 Dec 2026 · user spec, 4 points — the live site at
        his ~110% zoom / 981px viewport collided the name with the
        buttons, and he wants the compass smaller and tidier):
        (1) disc shrinks 580px → 440px, centred vertically in the
        hero (top 50% + translateY(-50%)), centre x=+40 so its
        right edge stops at x=260, opacity 0.85; (2) black removed:
        no drop-shadow on the rose/needle layer, buttons are
        transparent with only the gold ring (active: gold ring +
        translucent gold tint, hover: translucent gold tint);
        (3) LAYERS SPLIT — the disc lives in its own fixed layer
        at z-[5], BELOW the hero content (z-10), so the title/logo
        can never be cut off by it; the buttons stay in the z-40
        nav in a separate container with IDENTICAL geometry to the
        disc wrapper, so their orbit positions do not change;
        (4) buttons 70px → 56px, icons 30px → 24px, orbit radius
        265px → 185px, same 22° step and angles, uniform size and
        even spacing, still on the brass near the rim.
        ROUND 8 (4 Dec 2026 · user redirect, before the round-8
        preview: "kompasnya buat di pojok kek tadi juga bagus" and
        "menunya jangan transparan, supaya kelihatan"): the disc
        goes BACK in the top-left corner (top-0, like rounds 4-6),
        NOT vertically centred — 440px, centre x=+40, right edge
        x=260, opacity 0.85. The round-8 background fill (index.css
        .parchment-bg: softened corner vignette, larger warm glow
        behind the compass, lifted bottom-left glow and left
        contour rings) still applies, so the black void under the
        corner-placed disc is filled with the same main-page
        background. The menu buttons go back to SOLID fills
        (active bg-[#0b0a09], inactive bg-[#14100b], with shadows)
        so they are clearly visible against the brass — the round-7
        transparent buttons were too faint. Same 56px size, 24px
        icons, 185px radius, same angles. */}
    {/* DISC LAYER — the 3D brass compass only, NO buttons. Two fixed
        layers, both BELOW the hero content (z-10) and the navbar
        (z-40), so the title, the logo and the name can never be
        covered by it. Geometry (both layers): 440px square,
        left -180px (centre x=+40, right edge x=260), top-0 so the
        disc sits in the top-left corner (round 8, 4 Dec 2026).
        ROUND 12 (4 Dec 2026 · the user's diagnosis, applied
        verbatim): the black / "small" compass survived rounds
        9-11 because GameMenu lived inside App.tsx's `relative
        z-10` content wrapper — a stacking context that isolated
        the case's mix-blend-mode: lighten from the page
        background. GameMenu is now a direct child of App's root
        div (sibling of Atmosphere), so lighten finally blends
        into the z-0 background. Alignment re-measured by the
        user: the case photo is off-centre (brass ring ~12px
        low), so the case img is now translate(1.31%, -2.8%)
        scale(1.4); the rose PNG ball sits ~58px above the dial
        centre, so the inner layer is now pivot 51.05% / 49.8%
        with the img at translate(1.23%, 2.05%) scale(1.26) —
        and the PNG needle (~493px reach) no longer sweeps the
        bezel past the dial glass (~460px). No contrast() filter
        anywhere (checked — none existed, none added). The tilt
        stays REMOVED (round 10): the case sits
        straight/upright, centred exactly on the button orbit.
        Engineering facts kept from earlier rounds: the case DOES
        NOT turn — only the rose + needle turn, 120s/turn around
        the rose's own centre. Both image layers are scaled
        inside the mask so the brass (only ~84% of the square
        photo) fills the whole disc and reaches past the buttons
        (rounds 1-2). Rim fade is a hairline (#000 98% →
        transparent 100%, ~4px, round 9) so bright brass reaches
        the very rim. NO drop-shadow on the disc (round 3) or on
        the rose/needle layer (round 7). FALLBACKS: the user
        uploads both images himself to public/images/ (binaries
        cannot be pushed by snapshot) — until compass-3d.jpg
        exists, its img onError flips layer 1 to the SVG armillary
        sphere (ArmillarySphere.tsx, idPrefix "menu"); the inner
        PNG only renders with the photo, never over the fallback
        sphere, and its onError hides just that layer. Full
        round-by-round history: DESIGN.md. */}
    {/* LAYER 1: case (JPG) — blend langsung ke background halaman */}
    <div
      aria-hidden="true"
      className="hidden lg:block fixed z-[5] pointer-events-none"
      style={{ left: -180, top: 0, width: 440, height: 440, mixBlendMode: "lighten" }}
    >
      {compassOk ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{
            maskImage: "radial-gradient(circle at 50% 50%, #000 98%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 98%, transparent 100%)",
          }}
        >
          <img
            src="/images/compass-3d.jpg"
            alt=""
            draggable={false}
            onError={() => setCompassOk(false)}
            className="h-full w-full object-cover"
            style={{ transform: "translate(1.31%, -2.8%) scale(1.4)", opacity: 0.85 }}
          />
        </div>
      ) : (
        <ArmillarySphere idPrefix="menu" />
      )}
    </div>

    {/* LAYER 2: sheen + inner (PNG), tanpa blend */}
    <div
      aria-hidden="true"
      className="hidden lg:block fixed z-[6] pointer-events-none"
      style={{ left: -180, top: 0, width: 440, height: 440, opacity: 0.85 }}
    >
      {/* Sheen: the same pale cold-gold radial-gradient as before
          (circle at 68% 26%, rgba(255,240,212,0.18) 0%,
          rgba(255,240,212,0.05) 34%, transparent 62%). It used
          to sit UNDER the opaque case image in the single layer,
          so it was invisible; in layer 2 it finally lies ON TOP
          of the case — a soft light sheen over the brass. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 68% 26%, rgba(255,240,212,0.18) 0%, rgba(255,240,212,0.05) 34%, transparent 62%)",
        }}
      />
      {/* THE INNER LAYER: the 3D star rose + needle in ONE
          transparent PNG (compass-inner-3d.png, 1600x1600 — the
          same size as the case image, so it overlays exactly),
          turning slowly (120s/turn) around the rose's own centre
          (transform-origin 51.05% 49.8%, round 12). NO drop-shadow (round 7),
          NO blend (round 11) — lighten would wash out the black
          needle. Renders only with the photo, never over the
          fallback sphere; if the PNG has not been uploaded yet,
          onError hides just this layer and the plain-dial
          compass shows on its own. */}
      {compassOk && innerOk && (
        <div
          aria-hidden="true"
          className="needle-spin absolute inset-0"
          style={{ transformOrigin: "51.05% 49.8%" }}
        >
          <img
            src="/images/compass-inner-3d.png"
            alt=""
            draggable={false}
            onError={() => setInnerOk(false)}
            className="h-full w-full object-cover"
            style={{ transform: "translate(1.23%, 2.05%) scale(1.26)" }}
          />
        </div>
      )}
    </div>

    {/* BUTTONS NAV — the 6 orbit menu buttons only, in the z-40 nav
        ABOVE the hero content (z-10), so they stay clickable and
        visible. The container has IDENTICAL geometry to the disc
        layer above (440px, left -180px, top-0), so the buttons'
        orbit positions do not change at all — the split is purely
        a z-index split, not a move. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        className="absolute"
        style={{
          left: -180,
          top: 0,
          width: 440,
          height: 440,
        }}
      >
        {/* Menu buttons, FIXED in place, orbiting right on the
            compass's outer edge. Each button sits at its fixed
            orbit angle; unlike the old bring-to-centre wheel,
            nothing here rotates, so every button is always in the
            same place and always clickable. ROUND 8 (4 Dec 2026):
            SOLID fills are back (the user: "menunya jangan
            transparan, supaya kelihatan") — active bg-[#0b0a09],
            inactive bg-[#14100b], with shadows, so the buttons
            read clearly against the brass. The round-7 transparent
            buttons were too faint on the bright dial.
            ROUND 9 (4 Dec 2026 · user: "masih ada itu hitam2nya"):
            the five SOLID BLACK circles on the brass were the most
            prominent black on the compass itself — so the fills are
            now dark BRONZE #3a2f1e (warm, clearly darker than the
            bright brass dial so the icons stay readable, but NOT
            black), gold ring kept, active keeps its gold ring. */}
        {MENU_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const wheelAngle = (i - MID) * STEP;
          return (
            <div
              key={item.id}
              className="absolute left-1/2 top-1/2 group"
              style={{
                transform: `translate(-50%, -50%) rotate(${wheelAngle}deg) translate(${RADIUS}px) rotate(${-wheelAngle}deg)`,
              }}
            >
              <button
                type="button"
                onClick={() => goTo(item.id)}
                aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
                aria-current={isActive ? "page" : undefined}
                title={PAGE_LABELS[item.id]}
                className={`pointer-events-auto flex h-[56px] w-[56px] items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  isActive
                    ? "border-[#B59E72] bg-[#3a2f1e] text-[#B59E72]"
                    : "border-[#5c4928] bg-[#3a2f1e] text-[#CFC6B4] hover:border-[#B59E72]"
                }`}
              >
                <Icon
                  className={`h-[24px] w-[24px] ${isActive ? "text-[#B59E72]" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {/* Page label, anchored to its own fixed button: a small
                  plaque immediately to the right of the circle, so
                  label and button are always together. It appears
                  ONLY on hover or keyboard focus (final polish,
                  3 Dec 2026): a permanently visible "Home" tag next
                  to the active button was visual noise competing
                  with the name. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0b0a09]/90 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#B59E72] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {PAGE_LABELS[item.id]}
              </span>
            </div>
          );
        })}
      </div>
    </nav>

    {/* Mobile game-home bar (below lg): a curved bottom arc like the
        reference mobile game home screen. Home sits in the middle,
        raised highest; the other pages bend down to the sides.
        Tapping an icon spins it once and switches to that page.
        The small armillary mark at the top-left of the bar spins on
        every tap and goes back to the Home page when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#14100b]/95 backdrop-blur-md border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Smile-shaped curve the buttons sit on. */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-4 w-full h-7 text-[#5c4928]"
        viewBox="0 0 360 28"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M 4 24 Q 180 -16 356 24"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      {/* Armillary button: top-LEFT of the bar. It spins on every tap
          and goes back to the Home page when tapped itself. */}
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-5 left-3 w-10 h-10 rounded-full bg-[#0b0a09] border-2 border-[#5c4928] flex items-center justify-center shadow-md cursor-pointer overflow-hidden"
      >
        <svg
          key={tapKey}
          viewBox="0 0 24 24"
          className={`w-5 h-5 ${tappedId === "home" ? "game-tap-spin" : ""}`}
          aria-hidden="true"
          fill="none"
          stroke="#b59e72"
          strokeWidth="1.4"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" />
          <circle cx="12" cy="12" r="2" fill="#b59e72" stroke="none" />
        </svg>
      </button>
      <div className="flex items-end px-1 pt-4 pb-3">
        {MOBILE_ITEMS.map((item) => {
          // Mobile Home is the crown button in the centre of the arc,
          // like image 2 (a gold crown, not a house).
          const Icon = item.id === "home" ? Crown : item.icon;
          const isActive = currentPage === item.id;
          const isHome = item.id === "home";
          const isTapped = tappedId === item.id;
          return (
            <div
              key={item.id}
              className="flex-1 min-w-0 flex flex-col items-center gap-1"
              style={{ transform: `translateY(${item.arcY}px)` }}
            >
              <button
                type="button"
                onClick={() => goTo(item.id)}
                aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
                aria-current={isActive ? "page" : undefined}
                title={PAGE_LABELS[item.id]}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${
                  isHome ? "w-14 h-14" : "w-11 h-11"
                } ${
                  isActive
                    ? "bg-[#0b0a09] border-[#B59E72] shadow-lg shadow-black/20"
                    : "bg-[#1c1712] border-[#5c4928] text-[#CFC6B4] shadow-md"
                }`}
              >
                <Icon
                  key={isTapped ? `${item.id}-${tapKey}` : item.id}
                  className={`${isHome ? "w-7 h-7" : "w-6 h-6"} ${
                    isActive ? "text-[#B59E72]" : ""
                  } ${isTapped ? "game-tap-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <span
                className={`whitespace-nowrap text-[9px] font-semibold leading-none tracking-tight ${
                  isActive ? "text-[#B59E72]" : "text-[#CFC6B4]"
                }`}
              >
                {PAGE_LABELS[item.id]}
              </span>
            </div>
          );
        })}
      </div>
    </nav>
    </>
  );
};
