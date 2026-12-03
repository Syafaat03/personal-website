import React, { useState } from "react";
import {
  Briefcase,
  Compass,
  Crown,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  Mail,
  User,
} from "lucide-react";
import { PAGE_LABELS, type PageId } from "../pages";

/**
 * GameMenu: navigation.
 *
 * ROYAL CLASSIC (3 Dec 2026 pivot, supersedes the metal gear):
 * DESKTOP (lg and up): a large HALF-COMPASS on the left — an ancient
 * engraved compass rose / astrolabe in antique gold — rotating very
 * slowly in place, with the menu buttons FIXED in place along its
 * rim. Buttons never move (the user decided this 3 Dec 2026: moving
 * buttons are hard to chase and click). The active button is
 * highlighted (antique-gold ring + black fill) and its label sits
 * anchored to the button itself. The gear-3d.jpg image is no longer
 * used (the file stays in the repo, unused).
 *
 * The wheel geometry: 7 items, STEP degrees apart, item radius 280px
 * from a centre on the left screen edge, so only the compass's right
 * half is visible. Buttons sit at fixed screen angles; the compass
 * SVG alone rotates slowly behind them.
 *
 * MOBILE (below lg): the fixed bottom arc bar from the game home
 * screen reference (Home raised in the middle). Tapping an icon
 * spins it once and switches to that page. The small compass at the
 * bar's top-left spins on every tap and goes back to Home.
 *
 * When motion is paused (Navbar "Pause motion" control) or
 * prefers-reduced-motion is set, the compass does not rotate and the
 * page swaps instantly.
 */

const STEP = 14; // degrees between neighbouring items on the wheel
const RADIUS = 280; // px from the wheel centre to each menu button

interface MenuItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "projects", icon: FolderKanban },
  { id: "skills", icon: Layers },
  { id: "experience", icon: Briefcase },
  { id: "education", icon: GraduationCap },
  { id: "contact", icon: Mail },
];

/** Mobile bottom arc: the same pages with Home in the middle, raised
 *  highest, so the row bends into a smile-shaped curve like the
 *  reference mobile game home screen. arcY is the vertical lift. */
const MOBILE_ITEMS: (MenuItem & { arcY: number })[] = [
  // arcY is only ever 0 or negative (lifted up): a positive lift
  // pushed the side items' labels below the viewport, clipping them.
  { id: "about", icon: User, arcY: 0 },
  { id: "projects", icon: FolderKanban, arcY: -4 },
  { id: "skills", icon: Layers, arcY: -10 },
  { id: "home", icon: Home, arcY: -20 },
  { id: "experience", icon: Briefcase, arcY: -10 },
  { id: "education", icon: GraduationCap, arcY: -4 },
  { id: "contact", icon: Mail, arcY: 0 },
];

const MID = (MENU_ITEMS.length - 1) / 2; // 3, the middle item index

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
    {/* Desktop: the half-compass, fixed on the left edge. The
        wrapper is 600px wide, centred on the left screen edge
        (left: -300px), so only its right half is visible. The compass
        SVG rotates very slowly on its own (.compass-slow); the buttons
        below are placed at FIXED screen positions and never move. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-300px] top-1/2 -mt-[300px] h-[600px] w-[600px]"
      >
        {/* Golden radial glow from the compass centre, so it reads
            as a glowing ancient artefact, not a flat outline. It
            sits outside the rotating div (a radial glow is
            rotation-invariant, and it must not spin with the wheel). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(245,214,110,0.30) 0%, rgba(197,160,89,0.12) 45%, transparent 70%)",
          }}
        />
        {/* The compass itself: 3D engraved brass, not thin flat
            lines — a radial brass face (lit from above, dark
            recesses), bevel highlight/shadow rings, a drop shadow
            under the whole wheel, engraved dot and dashed rings,
            and a soft golden glow at the centre. It rotates very
            slowly in place behind the buttons; motion-paused and
            prefers-reduced-motion stop it (index.css .compass-slow).
            No gear-3d.jpg image is used anymore. */}
        <div className="compass-slow absolute inset-0 overflow-hidden rounded-full">
          <svg
            viewBox="0 0 600 600"
            className="absolute inset-0 h-full w-full"
            style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.65))" }}
          >
            <defs>
              <linearGradient id="compassGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e8c87a" />
                <stop offset="50%" stopColor="#c5a059" />
                <stop offset="100%" stopColor="#8a6d2f" />
              </linearGradient>
              {/* Brass face: lit brass at the top, dark recesses at
                  the bottom — the bevel/emboss of the metal. */}
              <radialGradient id="brassFace" cx="50%" cy="38%" r="68%">
                <stop offset="0%" stopColor="#4a3a1c" />
                <stop offset="55%" stopColor="#241a0c" />
                <stop offset="100%" stopColor="#120d06" />
              </radialGradient>
              {/* Soft golden glow at the centre of the artefact. */}
              <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f5d76e" stopOpacity="0.5" />
                <stop offset="40%" stopColor="#c5a059" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#c5a059" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={300} cy={300} r={284} fill="url(#brassFace)" stroke="url(#compassGold)" strokeWidth={3} />
            {/* Bevel: a light edge top-left, a dark edge bottom-right. */}
            <circle cx={300} cy={300} r={280} fill="none" stroke="#f5d76e" strokeOpacity={0.45} strokeWidth={1} />
            <circle cx={300} cy={300} r={262} fill="none" stroke="#000000" strokeOpacity={0.55} strokeWidth={3} />
            <circle cx={300} cy={300} r={262} fill="none" stroke="#c5a059" strokeOpacity={0.6} strokeWidth={1} />
            <circle cx={300} cy={300} r={196} fill="none" stroke="#c5a059" strokeOpacity={0.25} strokeWidth={1} />
            <circle cx={300} cy={300} r={120} fill="none" stroke="#c5a059" strokeOpacity={0.18} strokeWidth={1} />
            {/* Engraved texture: a ring of small brass dots. */}
            {Array.from({ length: 36 }).map((_, k) => {
              const a = (k * 10 * Math.PI) / 180;
              return (
                <circle
                  key={`dot-${k}`}
                  cx={300 + 228 * Math.sin(a)}
                  cy={300 - 228 * Math.cos(a)}
                  r={1.6}
                  fill="#c5a059"
                  fillOpacity={0.4}
                />
              );
            })}
            {/* Engraved dashed ring. */}
            <circle cx={300} cy={300} r={150} fill="none" stroke="#c5a059" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="1 7" />
            {/* Tick marks around the rim: long every 30deg, short every 6deg. */}
            {Array.from({ length: 60 }).map((_, k) => {
              const a = (k * 6 * Math.PI) / 180;
              const long = k % 5 === 0;
              const r1 = long ? 246 : 254;
              const r2 = 262;
              return (
                <line
                  key={k}
                  x1={300 + r1 * Math.sin(a)}
                  y1={300 - r1 * Math.cos(a)}
                  x2={300 + r2 * Math.sin(a)}
                  y2={300 - r2 * Math.cos(a)}
                  stroke="#c5a059"
                  strokeOpacity={long ? 0.8 : 0.4}
                  strokeWidth={long ? 2 : 1}
                />
              );
            })}
            {/* Golden glow at the centre, under the star. */}
            <circle cx={300} cy={300} r={200} fill="url(#goldGlow)" />
            {/* Eight-point star: long cardinal points, shorter
                intercardinal points, engraved brass with a bright
                bevel edge so the metal catches the light. */}
            {[0, 90, 180, 270].map((deg) => (
              <polygon
                key={`card-${deg}`}
                points="300,52 312,300 300,300 288,300"
                fill="url(#compassGold)"
                fillOpacity={0.9}
                stroke="#e8c87a"
                strokeOpacity={0.5}
                strokeWidth={0.75}
                transform={`rotate(${deg} 300 300)`}
              />
            ))}
            {[45, 135, 225, 315].map((deg) => (
              <polygon
                key={`inter-${deg}`}
                points="300,118 308,300 300,300 292,300"
                fill="none"
                stroke="#c5a059"
                strokeOpacity={0.7}
                strokeWidth={1.5}
                transform={`rotate(${deg} 300 300)`}
              />
            ))}
            <circle cx={300} cy={300} r={46} fill="url(#brassFace)" stroke="url(#compassGold)" strokeWidth={2} />
            <circle cx={300} cy={300} r={42} fill="none" stroke="#f5d76e" strokeOpacity={0.4} strokeWidth={1} />
            <circle cx={300} cy={300} r={8} fill="#f5d76e" />
          </svg>
        </div>

        {/* Menu buttons, FIXED in place along the compass's rim. Each
            button sits at its fixed wheel angle; unlike the old
            bring-to-centre wheel, nothing here rotates, so every
            button is always in the same place and always clickable. */}
        {MENU_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const wheelAngle = (i - MID) * STEP;
          return (
            <div
              key={item.id}
              className="absolute left-1/2 top-1/2"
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
                    ? "compass-btn-active border-[#b8934a] bg-black shadow-lg shadow-black/30"
                    : "border-white/20 bg-[#1c1712] text-[#c3cddd] shadow-md hover:border-[#b8934a]"
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${isActive ? "text-[#c5a059]" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {/* Active page label, anchored to its own fixed button:
                  a small plaque immediately to the right of the active
                  circle, so label and button are always together. */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#c5a059] shadow-lg"
                >
                  {PAGE_LABELS[item.id]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </nav>

    {/* Mobile game-home bar (below lg): a curved bottom arc like the
        reference mobile game home screen. Home sits in the middle,
        raised highest; the other pages bend down to the sides.
        Tapping an icon spins it once and switches to that page.
        The small compass at the top-left of the bar spins on every tap
        and goes back to the Home page when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#16120c]/95 backdrop-blur-md border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Smile-shaped curve the buttons sit on. */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-4 w-full h-7 text-[#b8934a]/60"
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
      {/* Compass button: top-LEFT of the bar. It spins on every tap and
          goes back to the Home page when tapped itself. */}
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-5 left-3 w-10 h-10 rounded-full bg-black border-2 border-[#b8934a] flex items-center justify-center shadow-md cursor-pointer overflow-hidden"
      >
        <Compass
          key={tapKey}
          className={`w-5 h-5 text-[#c5a059] ${tappedId === "home" ? "game-tap-spin" : ""}`}
          aria-hidden="true"
        />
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
                    ? "bg-black border-[#b8934a] shadow-lg shadow-black/20"
                    : "bg-[#1c1712] border-white/20 text-[#c3cddd] shadow-md"
                }`}
              >
                <Icon
                  key={isTapped ? `${item.id}-${tapKey}` : item.id}
                  className={`${isHome ? "w-7 h-7" : "w-6 h-6"} ${
                    isActive ? "text-[#c5a059]" : ""
                  } ${isTapped ? "game-tap-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <span
                className={`whitespace-nowrap text-[9px] font-semibold leading-none tracking-tight ${
                  isActive ? "text-[#c5a059]" : "text-[#c3cddd]"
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
