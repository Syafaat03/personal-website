import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Cog,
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
 * DESKTOP (lg and up): a large HALF-GEAR WHEEL on the left, not a
 * rectangular panel. The gear's centre sits on the left screen edge,
 * so only its right half is visible. Menu items are attached to the
 * gear's teeth/rim along the visible arc. Clicking a menu rotates the
 * whole wheel until the clicked item reaches the centre/active
 * position (gold ring + black fill), then the page changes with the
 * fade/slide transition (App.tsx). Clicking an item below the centre
 * turns the wheel so that item travels up to the centre; clicking one
 * above turns it down to the centre. The top header has no section
 * links: this wheel is the desktop navigation.
 *
 * The wheel geometry: 7 items, STEP degrees apart on the wheel, item
 * angles centred on the active page. STEP is 14 degrees and the item
 * radius is 280px, so the farthest item from the active page sits at
 * most 84 degrees away and stays visible at the screen edge, and the
 * vertical gap between neighbouring buttons is ~68px (buttons are
 * 56px, so they do not overlap). Labels are icon-only on the wheel;
 * the active page's name is shown in a small plaque at the top-left,
 * so labels never overlap the page content.
 *
 * MOBILE (below lg): the fixed bottom arc bar from the game home
 * screen reference (Home raised in the middle). Tapping an icon
 * spins it once and switches to that page. The small gear at the
 * bar's top-right spins on every tap and goes back to Home.
 *
 * When motion is paused (App.tsx "Pause motion" control) or
 * prefers-reduced-motion is set, the gear does not rotate and the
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
  const activeIndex = Math.max(
    0,
    MENU_ITEMS.findIndex((item) => item.id === currentPage)
  );
  /**
   * Wheel rotation (degrees, CSS clockwise positive). The active item
   * must sit at screen angle 0 (pointing right, at centre height):
   * rotation = -(activeIndex - MID) * STEP.
   */
  const [rotation, setRotation] = useState(
    () => -(activeIndex - MID) * STEP
  );
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);
  const spinTimer = useRef<number | null>(null);

  // Hash changes (back/forward, deep links) move the wheel too, so the
  // active item is always at the centre even without a click.
  useEffect(() => {
    setRotation(-(activeIndex - MID) * STEP);
  }, [activeIndex]);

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

    if (instant) {
      // Motion off: no gear spin, switch pages at once.
      onNavigate(id);
      return;
    }

    // The wheel turns first (its rotation is driven by currentPage via
    // the effect above, animating through the CSS transition), then the
    // page changes (App.tsx waits ~340ms).
    onNavigate(id);
  };

  const wheelTransition = motionPaused
    ? "none"
    : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <>
    {/* Desktop: the half-gear wheel, fixed on the left edge. The
        wrapper is 600px wide, centred on the left screen edge
        (left: -300px), so only its right half is visible. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-300px] top-1/2 -mt-[300px] h-[600px] w-[600px]"
      >
        <div
          className="relative h-full w-full"
          style={{ transform: `rotate(${rotation}deg)`, transition: wheelTransition }}
        >
          {/* The gear itself: teeth + disc, gold and black on white. */}
          <svg
            viewBox="0 0 600 600"
            className="absolute inset-0 h-full w-full"
          >
            {Array.from({ length: TEETH }).map((_, k) => (
              <rect
                key={k}
                x={287}
                y={2}
                width={26}
                height={42}
                rx={4}
                fill="#111111"
                stroke="#c9a227"
                strokeWidth={1.5}
                transform={`rotate(${(k * 360) / TEETH} 300 300)`}
              />
            ))}
            <circle cx={300} cy={300} r={284} fill="#ffffff" stroke="#111111" strokeWidth={2} />
            <circle cx={300} cy={300} r={262} fill="none" stroke="#c9a227" strokeWidth={2} />
            <circle cx={300} cy={300} r={196} fill="none" stroke="#111111" strokeOpacity={0.12} strokeWidth={2} />
            <circle cx={300} cy={300} r={46} fill="#111111" stroke="#c9a227" strokeWidth={3} />
          </svg>

          {/* Menu buttons, attached to the gear's rim. Each button is
              placed at its fixed wheel angle and counter-rotated so
              its icon stays upright on screen while the wheel turns. */}
          {MENU_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const wheelAngle = (i - MID) * STEP;
            return (
              <div
                key={item.id}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${wheelAngle}deg) translate(${RADIUS}px) rotate(${-wheelAngle - rotation}deg)`,
                  transition: wheelTransition,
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
                      ? "border-[#c9a227] bg-black shadow-lg shadow-black/30"
                      : "border-black/15 bg-white text-slate-600 shadow-md hover:border-[#c9a227]"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 ${isActive ? "text-[#f5d76e]" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {/* Active page label, anchored to its own button: a
                    small plaque immediately to the right of the active
                    circle, inside the counter-rotated wrapper, so it
                    follows the button as the wheel turns and never
                    sits detached at the top-left. */}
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
      </div>
    </nav>

    {/* Mobile game-home bar (below lg): a curved bottom arc like the
        reference mobile game home screen. Home sits in the middle,
        raised highest; the other pages bend down to the sides.
        Tapping an icon spins it once and switches to that page.
        The small gear at the top-right of the bar spins on every tap
        and goes back to the Home page when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-black/10 pb-[env(safe-area-inset-bottom)]"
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
      {/* Gear button: top-LEFT of the bar (was top-right, where it sat
          on the arc curve directly under the Pause motion button and
          looked crowded). The Pause button now lives at the top-right
          under the header (App.tsx), so the two never stack. */}
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-5 left-3 w-10 h-10 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md cursor-pointer"
      >
        <Cog
          className="w-5 h-5 text-[#f5d76e] game-gear"
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-hidden="true"
        />
      </button>
      <div className="flex items-end px-1 pt-4 pb-3">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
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
                    : "bg-white border-black/15 text-slate-600 shadow-md"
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
                  isActive ? "text-[#7c2d12]" : "text-slate-600"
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
