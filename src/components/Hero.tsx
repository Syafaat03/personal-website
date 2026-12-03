import React from "react";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { hero } = portfolioData;

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 md:pt-36 md:pb-24 overflow-hidden bg-white"
    >
      <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">
        <div className="hero-gradient rounded-[24px] bg-gradient-to-br from-[#FDE8D3] via-[#FDEBD7] to-[#F9B87A] px-6 py-10 sm:px-10 md:px-14 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 max-lg:order-2">

            {/* Availability */}
            <div className="hero-anim inline-flex items-center gap-2.5 text-sm font-medium text-slate-700" style={{ "--hero-delay": "0ms" } as React.CSSProperties}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Open to opportunities</span>
            </div>

            {/* Main Heading */}
            <div className="hero-anim" style={{ "--hero-delay": "120ms" } as React.CSSProperties}>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#111111] leading-[1.05]">
                {hero.fullName}
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-[#B45309] mt-2 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>

            {/* Bio */}
            <p className="hero-anim text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl font-sans" style={{ "--hero-delay": "240ms" } as React.CSSProperties}>
              Computer Systems graduate from{" "}
              <span className="text-[#111111] font-medium">
                Universitas Sriwijaya
              </span>{" "}
              with experience in artificial intelligence, computer vision,
              machine learning, data analysis, and computer systems.
              Experienced in medical imaging, forecasting, networking,
              IoT, and software development.
            </p>

            {/* Location */}
            <div className="hero-anim flex items-center gap-2 text-sm text-slate-600 font-sans" style={{ "--hero-delay": "340ms" } as React.CSSProperties}>
              <MapPin className="w-4 h-4 text-slate-600" />
              <span>Palembang, Sumatera Selatan</span>
            </div>

            {/* Buttons */}
            <div className="hero-anim flex flex-wrap items-center gap-4 pt-2" style={{ "--hero-delay": "420ms" } as React.CSSProperties}>

              {/* Download CV */}
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-lift min-h-[44px] px-6 py-3 rounded-full bg-black hover:bg-[#2a2a2a] text-white font-semibold text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-black/10 cursor-pointer"
                id="hero-btn-download-cv"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              {/* Contact */}
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="btn-lift px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-800 hover:text-[#111111] font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
                id="hero-btn-contact-me"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Contact Me</span>
              </button>

            </div>

            {/* Social Links */}
            <div className="hero-anim flex items-center gap-5 pt-3 text-sm text-slate-600 font-sans" style={{ "--hero-delay": "520ms" } as React.CSSProperties}>

              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#111111] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <span className="text-slate-600">•</span>

              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#B45309] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#B45309]" />
                <span>LinkedIn</span>
              </a>

            </div>
          </div>

          {/* Right Column: on mobile the photo leads, centred like a
              game character, with a gold ring; the text follows below. */}
          <div className="hero-anim lg:col-span-5 flex flex-col items-center lg:items-end max-lg:order-1" style={{ "--hero-delay": "300ms" } as React.CSSProperties}>
            <div className="w-full max-w-[300px] sm:max-w-[340px] space-y-4">

              {/* Photo */}
              <div className="hero-photo relative overflow-hidden rounded-3xl bg-white aspect-[3/4] w-full shadow-xl shadow-black/10 max-lg:border-2 max-lg:border-[#c9a227]/70">
                <img
                  src="/images/syafaat_photo.jpg"
                  alt={`${hero.fullName}, S.Kom`}
                  width={960}
                  height={1280}
                  fetchpriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Degree Badge */}
              <div className="flex justify-center">
                <div className="float-soft inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 shadow-md">

                  <div className="w-2 h-2 rounded-full bg-[#F08A2E]" />

                  <span className="text-sm font-bold text-[#111111] tracking-wide font-sans">
                    S.Kom
                  </span>

                  <span className="text-slate-600 text-xs">
                    •
                  </span>

                  <span className="text-xs text-slate-600 font-sans">
                    UNSRI
                  </span>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};