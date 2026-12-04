import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Menu,
  Pause,
  Play,
  X,
  Mail,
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Desktop header carries NO section links: the full-height left
  // armillary sphere is the site.s navigation. The mobile dropdown below keeps
  // the same pages, because the bottom arc bar is small and the dropdown is
  // the readable fallback.
  const navLinks: { label: string; page: PageId }[] = [
    { label: PAGE_LABELS.about, page: "about" },
    { label: PAGE_LABELS.projects, page: "projects" },
    { label: PAGE_LABELS.skills, page: "skills" },
    { label: PAGE_LABELS.experience, page: "experience" },
    { label: PAGE_LABELS.education, page: "education" },
    { label: PAGE_LABELS.contact, page: "contact" },
  ];

  const goTo = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? /* ROUND 13 (4 Dec 2026 · user: "header yang tetiba
               muncul menutupi kompas"): when scrolled the header
               used to switch to a solid bg-[#16120c]/95 bar with
               blur + border + py-3, which suddenly appeared over
               the top ~90px of the compass disc (disc z-[5],
               header z-40). On DESKTOP the header now NEVER gets
               a solid background, blur, or border — transparent
               in both states, same lg:py-5, so nothing jumps or
               covers the compass when scrolling. The logo and the
               icon buttons already carry their own background
               chips (bg-white/10, bg-[#16120c]/80), so they stay
               readable over the brass. MOBILE is unchanged (no
               compass there; the bar stays over the full-screen
               photo). */
            "bg-[#16120c]/95 backdrop-blur-md border-b border-white/10 py-3 lg:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:py-5"
          : /* Mobile Home is a full-screen photo, so the header needs a
              light bar over it to stay readable; on desktop it stays
              transparent over the dark hero. Full-width (3 Dec 2026):
              the bar stretches edge to edge — the old lg:left-72
              offset left the header's left end empty, and the wide
              lg:px-16 xl:px-24 padding left both ends empty. ROUND 4
              (4 Dec 2026): the compass disc now sits at the very top
              of the viewport, so its top-right rim passes behind the
              header strip — the logo is therefore pushed right on
              desktop (lg:pl-60 on the container below) to start
              clear of the disc. ROUND 8 (4 Dec 2026): NO backdrop
              blur on desktop (lg:backdrop-blur-none) — after the
              round-7 layer split the disc sits BELOW the header in
              z-order (z-[5] vs z-40), so the header's backdrop-blur
              was smearing the top ~84px of the corner-placed disc
              into a brown blur band; in rounds 4-6 the disc lived
              inside the z-40 nav above the header, so the blur never
              touched it. Mobile keeps the blur (the full-screen
              photo needs it for header readability). */
            "bg-[#16120c]/85 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none py-5"
      }`}
    >
      <div className="w-full px-5 sm:px-10 lg:pl-60">
        <div className="flex items-center justify-between">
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
              goTo("home");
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

          {/* No desktop section links here: the left armillary sphere is the
              navigation on desktop. Only logo, social links, and the
              motion icon. The GPA badge and Download CV button were
              removed 3 Dec 2026 (Royal Classic): that info already
              lives in the main area. */}

          {/* Desktop Actions: social links and the motion icon only. */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={portfolioData.hero.actions.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#F2EBDD] transition-all text-xs flex items-center justify-center"
              title="GitHub"
              id="nav-github-link"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.hero.actions.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#B59E72] transition-all text-xs flex items-center justify-center"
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
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#16120c]/80 text-[#CFC6B4] hover:text-[#F2EBDD] transition-all text-xs flex items-center justify-center cursor-pointer"
              id="nav-motion-btn"
            >
              {motionPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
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
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-lg bg-[#1c1712] text-[#F2EBDD] flex items-center justify-center"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden mt-3 p-4 rounded-xl bg-[#1c1712] shadow-2xl flex flex-col gap-3 font-sans text-sm text-[#CFC6B4]">
            {navLinks.map((link) => (
              <a
                key={link.page}
                href={`#/${link.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(link.page);
                }}
                aria-current={currentPage === link.page ? "page" : undefined}
                className="py-1.5 px-2 rounded hover:bg-white/10 hover:text-[#F2EBDD] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10 flex items-center gap-2">
              <a
                href={portfolioData.hero.actions.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-[#1c1712] text-[#CFC6B4] text-xs font-sans"
              >
                GitHub
              </a>
              <a
                href={portfolioData.hero.actions.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-[#1c1712] text-[#B59E72] text-xs font-sans"
              >
                LinkedIn
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
