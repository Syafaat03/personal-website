import React, { useState, useEffect } from "react";
import {
  Terminal,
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
          ? "bg-[#060910]/95 backdrop-blur-md border-b border-slate-800/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <div className="w-8 h-8 rounded-lg bg-cyan-600/10 flex items-center justify-center text-cyan-500 font-bold text-sm">
              S
            </div>
            <span className="font-sans font-bold text-sm text-[#F1F5F9] tracking-tight group-hover:text-cyan-400 transition-colors">
              Syafaat Muhammad
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-slate-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="hover:text-white transition-colors py-1 cursor-pointer"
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
              className="p-2 rounded-xl bg-[#090E18]/80 text-slate-400 hover:text-white transition-all text-xs"
              title="GitHub"
              id="nav-github-link"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.hero.actions.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-[#090E18]/80 text-slate-400 hover:text-cyan-400 transition-all text-xs"
              title="LinkedIn"
              id="nav-linkedin-link"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-sans font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-blue-600/20 cursor-pointer"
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
              className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-sans font-semibold text-xs flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>CV</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg bg-[#0C1220] text-[#F1F5F9]"
              aria-label="Toggle menu"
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
          <div className="md:hidden mt-3 p-4 rounded-xl bg-[#0C1220] shadow-2xl flex flex-col gap-3 font-sans text-sm text-[#94A3B8]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="py-1.5 px-2 rounded hover:bg-slate-800/50 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
              <a
                href={portfolioData.hero.actions.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-[#060910] text-slate-300 text-xs font-sans"
              >
                GitHub
              </a>
              <a
                href={portfolioData.hero.actions.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-[#060910] text-cyan-400 text-xs font-sans"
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
