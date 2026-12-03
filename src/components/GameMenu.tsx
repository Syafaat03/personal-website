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
 * GameMenu: game-style navigation, inspired by the Settings screen in
 * the reference image the user sent (circular icon buttons, gold-ringed
 * selected item) and the mobile game home screen (curved bottom arc,
 * character photo in the centre).
 *
 * Adapted to this site's light pastel editorial theme: the site stays
 * light, the menu keeps the reference's gold ring + black circular
 * buttons as an accent, and it holds the site's own pages (no game
 * content: no levels, gems, gacha, missions, or shop).
 *
 * True page navigation: clicking a menu item switches to a NEW PAGE
 * (App.tsx swaps the rendered page via the hash), it does not scroll
 * down a long page. The gear spins first, then the page changes with
 * a fade/slide transition. The active page is ringed in gold.
 *
 * Desktop (lg and up): a full-height left panel, the site's only
 * navigation (the top header has no section links). Below lg the panel
 * is hidden and the fixed bottom arc bar is the navigation. When motion
 * is paused (App.tsx "Pause motion" control) or prefers-reduced-motion
 * is set, the gear does not rotate and the page swaps instantly.
 */

interface MenuItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  /** Desktop arc offset (kept small; the panel is a straight list). */
  arcX: number;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", icon: Home, arcX: 0 },
  { id: "about", icon: User, arcX: 0 },
  { id: "projects", icon: FolderKanban, arcX: 0 },
  { id: "skills", icon: Layers, arcX: 0 },
  { id: "experience", icon: Briefcase, arcX: 0 },
  { id: "education", icon: GraduationCap, arcX: 0 },
  { id: "contact", icon: Mail, arcX: 0 },
];

/** Mobile bottom arc: the same pages with Home in the middle, raised
 *  highest, so the row bends into a smile-shaped curve like the
 *  reference mobile game home screen. arcY is the vertical lift. */
const MOBILE_ITEMS: (MenuItem & { arcY: number })[] = [
  { id: "about", icon: User, arcX: 0, arcY: 16 },
  { id: "projects", icon: FolderKanban, arcX: 0, arcY: 10 },
  { id: "skills", icon: Layers, arcX: 0, arcY: 2 },
  { id: "home", icon: Home, arcX: 0, arcY: -20 },
  { id: "experience", icon: Briefcase, arcX: 0, arcY: 2 },
  { id: "education", icon: GraduationCap, arcX: 0, arcY: 10 },
  { id: "contact", icon: Mail, arcX: 0, arcY: 16 },
];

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
  const [gearDeg, setGearDeg] = useState(0);
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);
  const spinTimer = useRef<number | null>(null);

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

    // Gear spins first, then the page changes (App.tsx waits ~340ms).
    setGearDeg((deg) => deg + 180);
    onNavigate(id);
  };

  return (
    <>
    {/* Desktop: full-height left panel, the site's navigation. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 w-60 flex-col bg-white border-r border-black/10 shadow-[8px_0_30px_-18px_rgba(17,17,17,0.25)]"
    >
      {/* Gold edge, like the reference's gold ring. */}
      <div aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#c9a227]/70 via-[#c9a227]/30 to-[#c9a227]/70" />

      {/* Gear hub: spins on every click, then the page changes. */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <div
          className="w-14 h-14 shrink-0 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md"
          aria-hidden="true"
        >
          <Cog
            className="w-6 h-6 text-[#f5d76e] game-gear"
            style={{ transform: `rotate(${gearDeg}deg)` }}
          />
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#111111]">
            Menu
          </p>
          <p className="text-[11px] text-slate-600">
            {PAGE_LABELS[currentPage]}
          </p>
        </div>
      </div>

      {/* Page buttons: big circles (56px) with a readable label. */}
      <div className="flex-1 flex flex-col justify-center gap-2 px-4">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
              aria-current={isActive ? "page" : undefined}
              title={PAGE_LABELS[item.id]}
              className={`w-full min-h-[56px] flex items-center gap-3 rounded-2xl px-3 py-2 text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-black shadow-lg shadow-black/20"
                  : "hover:bg-[#FDEBD7]/70"
              }`}
            >
              <span
                className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive
                    ? "bg-black border-[#c9a227]"
                    : "bg-white border-black/15 text-slate-600 shadow-md"
                }`}
              >
                <Icon
                  className={`w-6 h-6 ${
                    isActive ? "text-[#f5d76e]" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
              <span
                className={`text-sm font-semibold ${
                  isActive ? "text-[#f5d76e]" : "text-[#111111]"
                }`}
              >
                {PAGE_LABELS[item.id]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="px-5 pb-6 text-[11px] leading-relaxed text-slate-600">
        Syafaat Muhammad
        <br />
        Bahril Huda
      </p>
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
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-6 right-3 w-10 h-10 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md cursor-pointer"
      >
        <Cog
          className="w-5 h-5 text-[#f5d76e] game-gear"
          style={{ transform: `rotate(${gearDeg}deg)` }}
          aria-hidden="true"
        />
      </button>
      <div className="flex items-end px-1 pt-3 pb-2">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const isHome = item.id === "home";
          const isTapped = tappedId === item.id;
          return (
            <div
              key={item.id}
              className="flex-1 flex flex-col items-center gap-0.5"
              style={{ transform: `translateY(${item.arcY}px)` }}
            >
              <button
                type="button"
                onClick={() => goTo(item.id)}
                aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
                aria-current={isActive ? "page" : undefined}
                title={PAGE_LABELS[item.id]}
                className={`min-h-[48px] min-w-[48px] rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${
                  isHome ? "w-16 h-16" : "w-12 h-12"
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
                className={`text-[10px] font-semibold leading-none ${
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
