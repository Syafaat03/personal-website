import React, { useState, useEffect } from "react";
import {
  Download,
  Github,
  Linkedin,
  Menu,
  X,
  Mail,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-black/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            className="flex items-center gap-2 group cursor-pointer"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-lg bg-black/10 flex items-center justify-center text-[#7C2D12] font-bold text-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              S
            </div>
            <span className="font-sans font-bold text-sm text-[#111111] tracking-tight group-hover:text-[#B45309] transition-colors">
              Syafaat Muhammad
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-sans font-semibold text-slate-600 ">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="nav-link hover:text-[#111111] transition-colors py-1 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={portfolioData.hero.actions.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-white/80 text-slate-600 hover:text-[#111111] transition-all text-xs flex items-center justify-center"
              title="GitHub"
              id="nav-github-link"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.hero.actions.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn" className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-white/80 text-slate-600 hover:text-[#B45309] transition-all text-xs flex items-center justify-center"
              title="LinkedIn"
              id="nav-linkedin-link"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="btn-lift min-h-[44px] px-4 py-2 rounded-full bg-black hover:bg-[#2a2a2a] text-white font-sans font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-black/10 cursor-pointer"
              id="nav-resume-btn"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenResume}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-black text-white font-sans font-semibold text-xs flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>CV</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-lg bg-white text-[#111111] flex items-center justify-center"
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
          <div id="mobile-menu" className="md:hidden mt-3 p-4 rounded-xl bg-white shadow-2xl flex flex-col gap-3 font-sans text-sm text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="py-1.5 px-2 rounded hover:bg-black/10 hover:text-[#111111] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-black/10 flex items-center gap-2">
              <a
                href={portfolioData.hero.actions.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-white text-slate-700 text-xs font-sans"
              >
                GitHub
              </a>
              <a
                href={portfolioData.hero.actions.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-white text-[#B45309] text-xs font-sans"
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
