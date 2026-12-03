import React, { useState } from "react";
import {
  Briefcase,
  Crown,
  FolderKanban,
  Home,
  Mail,
  User,
} from "lucide-react";
import { PAGE_LABELS, type PageId } from "../pages";

/**
 * GameMenu: navigation.
 *
 * ROYAL CLASSIC / AAA MEDIEVAL (3 Dec 2026, supersedes the metal gear
 * and the compass rose): DESKTOP (lg and up) has a large ARMILLARY
 * SPHERE on the left · tiered wet-forged brass rings turning
 * independently on different axes around a glowing warm core · with
 * the menu buttons FIXED in place, orbiting right on the sphere's
 * outer edge. Buttons never move (the user decided this 3 Dec 2026:
 * moving buttons are hard to chase and click). The active button is
 * highlighted (champagne-gold ring + obsidian fill) and its label
 * sits anchored to the button itself. Pure SVG/CSS, no Three.js.
 *
 * The sphere geometry: 5 items, STEP degrees apart, item radius
 * 210px from a centre on the left screen edge, so only the sphere's
 * right half is visible. The orbit was shrunk 25% (3 Dec 2026 final
 * polish: was 600px wide / 280px radius) and the content offset
 * narrowed with it, so the outermost curve sits 32-48px clear of
 * the first letter of the name instead of crowding it. Buttons sit
 * at fixed screen angles; the rings alone turn behind them. The
 * rings are HAIRLINE and dim (stroke ~5px, opacity 0.25-0.35), a
 * subtle accent that never competes with the main content. There
 * is NO divider line between the sphere and the page: the rings
 * are open (no filled disc), the sphere sinks into the dark space,
 * and the page has no frame around it (App.tsx dropped the
 * hud-frame). Menu labels appear ONLY on hover or focus, never
 * permanently visible.
 *
 * 5 MAIN MENUS ONLY (3 Dec 2026 slimming): Home, About, Projects,
 * Experience, Contact. Skills and Education are NOT in the orbit:
 * they live as sub-tabs on the About page (AboutSection), and the
 * #/skills and #/education hash routes still work — those pages
 * were not deleted, only taken out of the main orbit.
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

const STEP = 22; // degrees between neighbouring items on the wheel:
  // widened 3 Dec 2026 (was 14 with 7 items) so the 5 main icons
  // are not crowded on the orbit arc
const RADIUS = 210; // px from the wheel centre to each menu button
  // (was 280; shrunk 25% in the 3 Dec 2026 final polish so the
  // orbit is a subtle arc, not a wall, and clears the name by
  // 32-48px together with the narrowed lg:pl-56 content offset)

interface MenuItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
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
  // 5 items only, like the desktop orbit: Skills and Education live
  // as sub-tabs on the About page.
  { id: "about", icon: User, arcY: 0 },
  { id: "projects", icon: FolderKanban, arcY: -6 },
  { id: "home", icon: Home, arcY: -20 },
  { id: "experience", icon: Briefcase, arcY: -6 },
  { id: "contact", icon: Mail, arcY: 0 },
];

const MID = (MENU_ITEMS.length - 1) / 2; // 2, the middle item index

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

  const goTo = (id: PageId) => {
    setTappedId(id);
    setTapKey((k) => k + 1);
    onNavigate(id);
  };

  return (
    <>
    {/* Desktop: the armillary sphere, fixed on the left edge. The
        wrapper is 450px wide, centred on the left screen edge
        (left: -225px), so only its right half is visible. The rings
        turn on their own axes; the buttons below are placed at FIXED
        screen positions on the sphere's outer edge and never move. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-225px] top-1/2 -mt-[225px] h-[450px] w-[450px]"
      >
        {/* Sharp pale cold-gold light (#FFF0D4) from the top-right of
            the sphere, almost no ambient light (AAA lighting,
            translated to CSS): a tight radial glow at the sphere's
            top-right, the rest of the scene much darker. It sits
            outside the rotating rings (a radial glow is
            rotation-invariant, and it must not spin with them). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 68% 26%, rgba(255,240,212,0.18) 0%, rgba(255,240,212,0.05) 34%, transparent 62%)",
          }}
        />
        {/* Warm dim centre glow (#1A1510) behind the sphere. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(26,21,16,0.5) 0%, rgba(26,21,16,0.2) 55%, transparent 75%)",
          }}
        />
        {/* THE ARMILLARY SPHERE (AAA medieval, 3 Dec 2026 · replaces
            the compass rose): tiered brass rings rotating
            independently on different axes, hollow parts and raised
            engravings, a glowing warm core, mechanical complexity
            like the first gear, but royal-classic. Pure SVG/CSS, no
            Three.js and no new dependency: each ring group gets its
            own gyro animation (in-plane rotation + scaleY flip, so a
            ring reads as turning on its own axis), at a different
            speed and direction. WET FORGED METAL (the user's
            Three.js values translated to CSS: roughness 0.16,
            clearcoat 1.0, envMapIntensity 1.8): dark #2B2318 base,
            sharp pale-gold rim highlight (#FFF0D4) on the top-right
            edges only: 80% of the object sunk in wet dark black,
            20% of the engraved edges reflecting a super-sharp
            white-gold line like a sword's edge. No flat bright gold,
            no even lighting. The rings are OPEN (no filled disc, no
            overflow-hidden circle), so the sphere sinks into the
            dark space with no hard edge, and there is NO divider
            line between the sphere and the page (the old hud-frame
            around the page was removed in App.tsx). Motion-paused
            and prefers-reduced-motion stop every ring
            (index.css .sphere-ring-*). */}
        <div className="absolute inset-0">
          <svg
            viewBox="0 0 600 600"
            className="absolute inset-0 h-full w-full"
            style={{ filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.8))" }}
          >
            <defs>
              {/* Wet forged metal: dark old-iron brown base with a
                  sharp pale-gold band, the wet/oily sheen. */}
              <linearGradient id="ringBrass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6e5630" />
                <stop offset="42%" stopColor="#b59e72" />
                <stop offset="50%" stopColor="#fff0d4" />
                <stop offset="58%" stopColor="#6e5630" />
                <stop offset="100%" stopColor="#2b2318" />
              </linearGradient>
              <linearGradient id="axleBrass" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2b2318" />
                <stop offset="50%" stopColor="#b59e72" />
                <stop offset="100%" stopColor="#2b2318" />
              </linearGradient>
              {/* Warm glowing core. */}
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff0d4" stopOpacity="0.5" />
                <stop offset="45%" stopColor="#b59e72" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#b59e72" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="orbGrad" cx="38%" cy="32%" r="75%">
                <stop offset="0%" stopColor="#fff0d4" />
                <stop offset="55%" stopColor="#6e5630" />
                <stop offset="100%" stopColor="#171208" />
              </radialGradient>
            </defs>
            {/* Axle through the centre, tilted, drawn first so the
                rings cross over it. */}
            <g transform="rotate(24 300 300)">
              <line x1={300} y1={16} x2={300} y2={584} stroke="url(#axleBrass)" strokeWidth={3} strokeOpacity={0.35} />
              <circle cx={300} cy={16} r={9} fill="#2b2318" stroke="#b59e72" strokeWidth={1.5} />
              <circle cx={300} cy={584} r={9} fill="#2b2318" stroke="#b59e72" strokeWidth={1.5} />
            </g>
            {/* Ring A · equatorial, horizontal. HAIRLINE + DIM (final
                polish, 3 Dec 2026): ~5px stroke at 0.3 opacity, so
                the rings are a subtle accent, not a wall competing
                with the name. The rim highlight is a short pale-gold
                arc on the top-right edge only (dasharray 150 of
                ~1130 circumference, starting at 3 o'clock so it sits
                on the top-right quadrant). */}
            <g className="sphere-ring-a">
              <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="url(#ringBrass)" strokeWidth={5} strokeOpacity={0.3} />
              <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.35} strokeDasharray="150 980" />
              {/* Engraved beads riding on the ring. */}
              {Array.from({ length: 18 }).map((_, k) => {
                const a = (k * 20 * Math.PI) / 180;
                return (
                  <circle
                    key={`bead-a-${k}`}
                    cx={300 + 272 * Math.sin(a)}
                    cy={300 - 86 * Math.cos(a)}
                    r={1.8}
                    fill="#b59e72"
                    fillOpacity={0.3}
                  />
                );
              })}
            </g>
            {/* Ring B · same band tilted 62deg, turning the other way. */}
            <g className="sphere-ring-b">
              <g transform="rotate(62 300 300)">
                <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="url(#ringBrass)" strokeWidth={5} strokeOpacity={0.3} />
                <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="150 980" />
              </g>
            </g>
            {/* Ring C · tilted 118deg, slowest. */}
            <g className="sphere-ring-c">
              <g transform="rotate(118 300 300)">
                <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="url(#ringBrass)" strokeWidth={5} strokeOpacity={0.3} />
                <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="120 1010" />
              </g>
            </g>
            {/* Ring D · meridian, vertical. */}
            <g className="sphere-ring-d">
              <ellipse cx={300} cy={300} rx={86} ry={272} fill="none" stroke="url(#ringBrass)" strokeWidth={5} strokeOpacity={0.3} />
              <ellipse cx={300} cy={300} rx={86} ry={272} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="120 1010" />
            </g>
            {/* Outer engraved ring with brass studs, turning slowest. */}
            <g className="sphere-ring-e">
              <circle cx={300} cy={300} r={284} fill="none" stroke="#5c4928" strokeWidth={1} strokeOpacity={0.3} />
              {Array.from({ length: 24 }).map((_, k) => {
                const a = (k * 15 * Math.PI) / 180;
                return (
                  <circle
                    key={`stud-${k}`}
                    cx={300 + 284 * Math.sin(a)}
                    cy={300 - 284 * Math.cos(a)}
                    r={2}
                    fill="#b59e72"
                    fillOpacity={0.3}
                  />
                );
              })}
            </g>
            {/* Glowing warm core and the central orb. */}
            <circle cx={300} cy={300} r={54} fill="url(#coreGlow)" />
            <circle cx={300} cy={300} r={20} fill="url(#orbGrad)" stroke="#fff0d4" strokeOpacity={0.35} strokeWidth={1} />
            <circle cx={293} cy={292} r={4} fill="#fff0d4" fillOpacity={0.6} />
          </svg>
        </div>

        {/* Menu buttons, FIXED in place, orbiting right on the
            sphere's outer edge. Each button sits at its fixed
            sphere angle; unlike the old bring-to-centre wheel,
            nothing here rotates, so every button is always in the
            same place and always clickable. */}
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
                className={`pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  isActive
                    ? "sphere-btn-active border-[#B59E72] bg-[#0b0a09] shadow-lg shadow-black/30"
                    : "border-[#5c4928] bg-[#14100b] text-[#CFC6B4] shadow-md hover:border-[#B59E72]"
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${isActive ? "text-[#B59E72]" : ""}`}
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
                className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0b0a09]/90 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#B59E72] shadow-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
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
