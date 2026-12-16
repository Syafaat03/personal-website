import React from "react";
import {
  ChevronLeft,
  Github,
  Linkedin,
  Pause,
  Play,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { PAGE_LABELS, type PageId } from "../pages";

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  motionPaused,
  onToggleMotion,
}) => {
  /* ROUND 27 (4 Dec 2026): the header is split in two. DESKTOP
     (lg+) is unchanged: logo, social links, and the motion icon,
     always transparent when scrolled (ROUND 13: a solid bar used
     to appear over the top ~90px of the compass disc). MOBILE
     (below lg) is a small transparent header: on inner pages a
     "Menu" button back home + the page title + the pause button;
     on Home only the pause button, since the hero's player card
     carries the identity and the logo is hidden on mobile. The
     hamburger menu and its dropdown are gone: Home is now the
     menu, so the hamburger was a duplicate. The scrolled-state
     solid background is gone on mobile too — the header is
     transparent in both states, with only a light blur. */

  const pauseButton = (
    <button
      type="button"
      onClick={onToggleMotion}
      aria-pressed={motionPaused}
      aria-label={motionPaused ? "Resume motion" : "Pause motion"}
      title={motionPaused ? "Resume motion" : "Pause motion"}
      className="min-h-[44px] min-w-[44px] p-2.5 rounded-lg bg-[#1c1712] text-[#F2EBDD] flex items-center justify-center cursor-pointer"
    >
      {motionPaused ? (
        <Play className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Pause className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );

  return (
    <header
      id="main-nav"
      className="fixed top-0 left-0 right-0 z-40 bg-transparent backdrop-blur-md lg:backdrop-blur-none py-5"
    >
      <div className="w-full px-5 sm:px-10 lg:pl-60">
        {/* Desktop header: logo, social links, motion icon. No
            section links here: the left armillary sphere is the
            navigation on desktop. The GPA badge and Download CV
            button were removed 3 Dec 2026 (Royal Classic): that
            info already lives in the main area. ROUND 8 (4 Dec
            2026): NO backdrop blur on desktop
            (lg:backdrop-blur-none) — after the round-7 layer
            split the disc sits BELOW the header in z-order
            (z-[5] vs z-40), so the header's backdrop-blur was
            smearing the top ~84px of the corner-placed disc
            into a brown blur band. */}
        <div className="hidden lg:flex items-center justify-between">
          {/* Logo: goes to the Home page. ROUND 4 (4 Dec 2026): the
              compass disc now sits at the very top of the viewport,
              so on desktop the logo is pushed right (pl-60 = 240px)
              to start clear of the disc's right edge (≈225px) —
              otherwise the disc covers the "S" badge and the start
              of "Syafaat Muhammad". Right-side icons stay at the
              right edge (justify-between). */}
          <a
            href="#/home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
            className="flex items-center gap-2 group cursor-pointer"
            id="nav-logo"
            aria-current={currentPage === "home" ? "page" : undefined}
          >
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#B59E72] font-bold text-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              S
            </div>
            <span className="font-sans font-bold text-sm text-[#F2EBDD] tracking-tight group-hover:text-[#B59E72] transition-colors">
              Syafaat Muhammad
            </span>
          </a>

          {/* Desktop Actions: social links and the motion icon only. */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={portfolioData.hero.actions.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#F2EBDD] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 text-xs flex items-center justify-center"
              title="GitHub"
              id="nav-github-link"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.hero.actions.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#B59E72] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 text-xs flex items-center justify-center"
              title="LinkedIn"
              id="nav-linkedin-link"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* Motion / ambience toggle: small corner icon in the top
                bar (Royal Classic, 3 Dec 2026), replacing the fixed
                Pause/Resume pill that used to sit bottom-right. */}
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionPaused}
              aria-label={motionPaused ? "Resume motion" : "Pause motion"}
              title={motionPaused ? "Resume motion" : "Pause motion"}
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#F2EBDD] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 text-xs flex items-center justify-center cursor-pointer"
              id="nav-motion-btn"
            >
              {motionPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile header (below lg). Inner pages: "Menu" back home
            on the left, the page title in the middle, pause on the
            right. Home: pause only, right-aligned. Transparent
            with a light blur; no solid bar when scrolled. */}
        <div className="lg:hidden">
          {currentPage === "home" ? (
            <div className="flex items-center justify-end">{pauseButton}</div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                aria-label="Back to menu"
                className="min-h-[44px] px-3 rounded-lg bg-[#1c1712] text-[#F2EBDD] flex items-center gap-1 font-sans text-sm font-semibold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Menu
              </button>
              <span className="flex-1 min-w-0 truncate font-display font-semibold text-base text-[#F2EBDD]">
                {PAGE_LABELS[currentPage]}
              </span>
              {pauseButton}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
