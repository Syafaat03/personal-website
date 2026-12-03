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

/**
 * GameMenu: game-style side navigation, inspired by the Settings screen
 * in the reference image the user sent (circular icon buttons on a ring,
 * gold-ringed selected item, panel on the right).
 *
 * Adapted to this site's light pastel editorial theme: the site stays
 * light, the menu keeps the reference's gold ring + black circular
 * buttons as an accent, and it holds the site's own sections (no game
 * content: no Difficulty / Game Mode / Language options).
 *
 * Behaviour the user asked for: click a menu item, the gear spins,
 * then the page glides to that section ("drag to that menu"). The
 * active item is ringed in gold and follows the scroll (scroll-spy).
 *
 * Desktop only (lg and up): below that it is hidden and the existing
 * top Navbar / mobile menu is the only navigation, so it can never
 * overlap content or cause horizontal overflow. When motion is paused
 * (App.tsx "Pause motion" control) or prefers-reduced-motion is set,
 * the gear does not rotate and the scroll is instant.
 */

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  /** Horizontal offset that bends the column into an arc (middle items sit further right). */
  arcX: number;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "about", label: "About", icon: User, arcX: 0 },
  { id: "projects", label: "Projects", icon: FolderKanban, arcX: 10 },
  { id: "skills", label: "Skills", icon: Layers, arcX: 16 },
  { id: "experience", label: "Experience", icon: Briefcase, arcX: 16 },
  { id: "education", label: "Education", icon: GraduationCap, arcX: 10 },
  { id: "contact", label: "Contact", icon: Mail, arcX: 0 },
];

/** Mobile bottom arc: the same sections with Home in the middle, raised
 *  highest, so the row bends into a smile-shaped curve like the
 *  reference mobile game home screen. arcY is the vertical lift. */
const MOBILE_ITEMS: (MenuItem & { arcY: number })[] = [
  { id: "about", label: "About", icon: User, arcX: 0, arcY: 12 },
  { id: "projects", label: "Projects", icon: FolderKanban, arcX: 0, arcY: 6 },
  { id: "skills", label: "Skills", icon: Layers, arcX: 0, arcY: 0 },
  { id: "hero", label: "Home", icon: Home, arcX: 0, arcY: -14 },
  { id: "experience", label: "Experience", icon: Briefcase, arcX: 0, arcY: 0 },
  { id: "education", label: "Education", icon: GraduationCap, arcX: 0, arcY: 6 },
  { id: "contact", label: "Contact", icon: Mail, arcX: 0, arcY: 12 },
];

interface GameMenuProps {
  motionPaused: boolean;
}

export const GameMenu: React.FC<GameMenuProps> = ({ motionPaused }) => {
  const [activeId, setActiveId] = useState<string>("");
  const [gearDeg, setGearDeg] = useState(0);
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);
  const scrollTimer = useRef<number | null>(null);

  // Scroll-spy: the section crossing the middle of the viewport is active.
  // The hero is observed too, so Home lights up at the top of the page.
  useEffect(() => {
    const ids = [...MENU_ITEMS.map((item) => item.id), "hero"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimer.current !== null) {
        window.clearTimeout(scrollTimer.current);
      }
    };
  }, []);

  const goTo = (id: string) => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const instant = motionPaused || reduced;
    setActiveId(id);
    setTappedId(id);
    setTapKey((k) => k + 1);

    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    if (instant) {
      // Motion off: no gear spin, jump straight to the section.
      target.scrollIntoView({ behavior: "auto" });
      return;
    }

    // Gear spins first, then the page glides to the section.
    setGearDeg((deg) => deg + 180);
    if (scrollTimer.current !== null) {
      window.clearTimeout(scrollTimer.current);
    }
    scrollTimer.current = window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <>
    <nav
      aria-label="Section menu"
      className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1 pointer-events-none"
    >
      {/* Decorative arc ring the buttons sit on (gold, like the reference). */}
      <svg
        aria-hidden="true"
        className="absolute -left-24 top-1/2 -translate-y-1/2 w-[340px] h-[420px] text-[#c9a227]/50"
        viewBox="0 0 340 420"
        fill="none"
      >
        <path
          d="M 250 8 Q 305 210 250 412"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      {/* Gear hub: spins on every click, then the page follows. */}
      <div
        className="relative mb-2 pointer-events-auto"
        style={{ transform: "translateX(6px)" }}
      >
        <div
          className="w-11 h-11 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md"
          aria-hidden="true"
        >
          <Cog
            className="w-5 h-5 text-[#f5d76e] game-gear"
            style={{ transform: `rotate(${gearDeg}deg)` }}
          />
        </div>
      </div>

      {/* Arc of section buttons. */}
      {MENU_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <div
            key={item.id}
            className="relative pointer-events-auto group"
            style={{ transform: `translateX(${item.arcX}px)` }}
          >
            <button
              type="button"
              onClick={() => goTo(item.id)}
              aria-label={`Go to ${item.label}`}
              aria-current={isActive ? "true" : undefined}
              title={item.label}
              className={`min-h-[44px] min-w-[44px] w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-black border-[#c9a227] shadow-lg shadow-black/20 scale-110"
                  : "bg-white border-black/15 text-slate-600 hover:border-[#c9a227] hover:text-[#111111] shadow-md"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-[#f5d76e]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {/* Label: always shown for the active item, on hover/focus otherwise. */}
            <span
              className={`absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-full bg-white border border-black/10 px-3 py-1.5 text-xs font-semibold text-[#111111] shadow-lg pointer-events-none transition-opacity duration-200 ${
                isActive
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
              }`}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </nav>

    {/* Mobile game-home bar (below lg): a curved bottom arc like the
        reference mobile game home screen. Home sits in the middle,
        raised highest; the other sections bend down to the sides.
        Tapping an icon spins it once and glides to that section.
        The small gear at the top-right of the bar spins on every tap
        and scrolls back to the top when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-black/10 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Smile-shaped curve the buttons sit on. */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-3 w-full h-6 text-[#c9a227]/60"
        viewBox="0 0 360 24"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M 4 20 Q 180 -14 356 20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <button
        type="button"
        onClick={() => goTo("hero")}
        aria-label="Back to top"
        title="Back to top"
        className="absolute -top-5 right-3 w-9 h-9 rounded-full bg-black border-2 border-[#c9a227] flex items-center justify-center shadow-md cursor-pointer"
      >
        <Cog
          className="w-4 h-4 text-[#f5d76e] game-gear"
          style={{ transform: `rotate(${gearDeg}deg)` }}
          aria-hidden="true"
        />
      </button>
      <div className="flex items-end px-1 pt-2 pb-2">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          const isHome = item.id === "hero";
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
                aria-label={`Go to ${item.label}`}
                aria-current={isActive ? "true" : undefined}
                title={item.label}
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
                  className={`${isHome ? "w-6 h-6" : "w-5 h-5"} ${
                    isActive ? "text-[#f5d76e]" : ""
                  } ${isTapped ? "game-tap-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <span
                className={`text-[9px] font-semibold leading-none ${
                  isActive ? "text-[#7c2d12]" : "text-slate-600"
                }`}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </nav>
    </>
  );
};
