import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Cog,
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
 * GameMenu: game-style navigation.
 *
 * DESKTOP (lg and up): a large HALF-GEAR WHEEL on the left, and the
 * menu buttons FIXED in place along its rim. This is the behaviour the
 * user decided on 3 Dec 2026: the gear itself spins when a menu is
 * pressed, but the buttons DO NOT move with it. Moving buttons are
 * hard to chase and click and confusing to aim at; a gear spinning
 * behind fixed, predictable buttons keeps the game feel without the
 * confusion. The active button is highlighted (gold ring + black fill)
 * and its label sits anchored to the button itself.
 *
 * The wheel geometry: 7 items, STEP degrees apart, item radius 280px
 * from a centre on the left screen edge, so only the gear's right half
 * is visible. Buttons sit at fixed screen angles; the gear SVG alone
 * rotates (spin state, +180deg per navigation) behind them.
 *
 * MOBILE (below lg): the fixed bottom arc bar from the game home
 * screen reference (Home raised in the middle). Tapping an icon
 * spins it once and switches to that page. The small gear at the
 * bar's top-left spins on every tap and goes back to Home.
 *
 * When motion is paused (App.tsx "Pause motion" control) or
 * prefers-reduced-motion is set, the gear does not spin and the
 * page swaps instantly.
 */

const STEP = 14; // degrees between neighbouring items on the wheel
const RADIUS = 280; // px from the wheel centre to each menu button
const TEETH = 16;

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
  /** Gear spin (degrees, CSS clockwise positive). The gear alone
   *  rotates in place; the buttons never move. Each navigation adds
   *  180deg, so the spin is always visible and always in the same
   *  direction. */
  const [spin, setSpin] = useState(0);
  /** The rendered 3D gear image (public/images/gear-3d.jpg) is a
   *  binary the user uploads himself; until it exists, the <img>
   *  errors and we fall back to the SVG gear underneath it. */
  const [gearImgFailed, setGearImgFailed] = useState(false);
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);
  const spinTimer = useRef<number | null>(null);
  const lastPageRef = useRef<PageId>(currentPage);

  // Hash changes without a click (back/forward, deep links) also spin
  // the gear once, so the gear always turns when the page changes.
  useEffect(() => {
    if (lastPageRef.current !== currentPage) {
      lastPageRef.current = currentPage;
      if (!motionPaused) {
        setSpin((s) => s + 180);
      }
    }
  }, [currentPage, motionPaused]);

  useEffect(() => {
    return () => {
      if (spinTimer.current !== null) {
        window.clearTimeout(spinTimer.current);
      }
    };
  }, []);

  const goTo = (id: PageId) => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const instant = motionPaused || reduced;
    setTappedId(id);
    setTapKey((k) => k + 1);

    if (!instant) {
      // The gear spins in place behind the fixed buttons; the page
      // changes after the spin starts (App.tsx waits ~340ms).
      setSpin((s) => s + 180);
      lastPageRef.current = id;
    }
    onNavigate(id);
  };

  const gearTransition = motionPaused
    ? "none"
    : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <>
    {/* Desktop: the half-gear wheel, fixed on the left edge. The
        wrapper is 600px wide, centred on the left screen edge
        (left: -300px), so only its right half is visible. The gear
        SVG rotates on its own; the buttons below are placed at FIXED
        screen positions and never move. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-300px] top-1/2 -mt-[300px] h-[600px] w-[600px]"
      >
        {/* The gear itself, rotating in place behind the buttons.
            Rendered 3D gear image on top of the SVG gear: the image
            has a very dark navy-black background, so it is cropped
            circular (rounded-full, object-cover) to blend into the
            dark page and hide its square edges. If the file is not
            uploaded yet the <img> errors and the SVG gear underneath
            stays visible, so the menu still works. */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ transform: `rotate(${spin}deg)`, transition: gearTransition }}
        >
          <svg
            viewBox="0 0 600 600"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="gearGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5d76e" />
                <stop offset="35%" stopColor="#c9a227" />
                <stop offset="65%" stopColor="#7a5f14" />
                <stop offset="100%" stopColor="#f5d76e" />
              </linearGradient>
              <radialGradient id="gearCore" cx="0.5" cy="0.4" r="0.7">
                <stop offset="0%" stopColor="#1c2f55" />
                <stop offset="100%" stopColor="#0d1526" />
              </radialGradient>
            </defs>
            {Array.from({ length: TEETH }).map((_, k) => (
              <rect
                key={k}
                x={287}
                y={2}
                width={26}
                height={42}
                rx={4}
                fill="url(#gearGold)"
                stroke="#5c4a10"
                strokeWidth={1.5}
                transform={`rotate(${(k * 360) / TEETH} 300 300)`}
              />
            ))}
            <circle cx={300} cy={300} r={284} fill="url(#gearCore)" stroke="url(#gearGold)" strokeWidth={3} />
            <circle cx={300} cy={300} r={262} fill="none" stroke="#c9a227" strokeWidth={2} />
            <circle cx={300} cy={300} r={196} fill="none" stroke="#c9a227" strokeOpacity={0.25} strokeWidth={2} />
            <circle cx={300} cy={300} r={46} fill="#111111" stroke="url(#gearGold)" strokeWidth={3} />
          </svg>
          {!gearImgFailed && (
            <img
              src="/images/gear-3d.jpg"
              alt=""
              aria-hidden="true"
              draggable={false}
              onError={() => setGearImgFailed(true)}
              className="absolute inset-0 h-full w-full rounded-full object-cover"
            />
          )}
        </div>

        {/* Menu buttons, FIXED in place along the gear's rim. Each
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
                    ? "gear-btn-active border-[#c9a227] bg-black shadow-lg shadow-black/30"
                    : "border-white/20 bg-[#101b31] text-[#c3cddd] shadow-md hover:border-[#c9a227]"
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${isActive ? "text-[#f5d76e]" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {/* Active page label, anchored to its own fixed button:
                  a small plaque immediately to the right of the active
                  circle, so label and button are always together. */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#f5d76e] shadow-lg"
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
        The small gear at the top-left of the bar spins on every tap
        and goes back to the Home page when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0d1526]/95 backdrop-blur-md border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Smile-shaped curve the buttons sit on. */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-4 w-full h-7 text-[#c9a227]/60"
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
      {/* Gear button: top-LEFT of the bar. It spins on every tap and
          goes back to the Home page when tapped itself. */}
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-5 left-3 w-10 h-10 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md cursor-pointer overflow-hidden"
      >
        {gearImgFailed ? (
          <Cog
            className="w-5 h-5 text-[#f5d76e] game-gear"
            style={{ transform: `rotate(${spin}deg)` }}
            aria-hidden="true"
          />
        ) : (
          <img
            src="/images/gear-3d.jpg"
            alt=""
            aria-hidden="true"
            draggable={false}
            onError={() => setGearImgFailed(true)}
            className="w-full h-full rounded-full object-cover"
            style={{ transform: `rotate(${spin}deg)`, transition: gearTransition }}
          />
        )}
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
                    ? "bg-black border-[#c9a227] shadow-lg shadow-black/20"
                    : "bg-[#101b31] border-white/20 text-[#c3cddd] shadow-md"
                }`}
              >
                <Icon
                  key={isTapped ? `${item.id}-${tapKey}` : item.id}
                  className={`${isHome ? "w-7 h-7" : "w-6 h-6"} ${
                    isActive ? "text-[#f5d76e]" : ""
                  } ${isTapped ? "game-tap-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <span
                className={`whitespace-nowrap text-[9px] font-semibold leading-none tracking-tight ${
                  isActive ? "text-[#f5d76e]" : "text-[#c3cddd]"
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
