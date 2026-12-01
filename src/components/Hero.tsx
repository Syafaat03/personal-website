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
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">

            {/* Availability */}
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50" />
              <span>Open to opportunities</span>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
                {hero.fullName}
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-cyan-500 mt-2 font-sans">
                AI &amp; Computer Vision | Computer Systems Graduate
              </h2>
            </div>

            {/* Bio */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-sans">
              Computer Systems graduate from{" "}
              <span className="text-white font-medium">
                Universitas Sriwijaya
              </span>{" "}
              with experience in artificial intelligence, computer vision,
              machine learning, data analysis, and computer systems.
              Experienced in medical imaging, forecasting, networking,
              IoT, and software development.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-slate-400 font-sans">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>Palembang, Sumatera Selatan</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">

              {/* Download CV */}
              <button
                type="button"
                onClick={onOpenResume}
                className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-sm flex items-center gap-2.5 transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
                id="hero-btn-download-cv"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              {/* Contact */}
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
                id="hero-btn-contact-me"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </button>

            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-3 text-sm text-slate-400 font-sans">

              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <span className="text-slate-600">•</span>

              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-500" />
                <span>LinkedIn</span>
              </a>

            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[340px] space-y-4">

              {/* Photo */}
              <div className="relative overflow-hidden rounded-3xl bg-[#0C1220] aspect-[3/4] w-full shadow-2xl shadow-black/50">
                <img
                  src="/images/syafaat_photo.jpg"
                  alt={`${hero.fullName}, S.Kom`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Degree Badge */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0C1220]/80 shadow-md">

                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />

                  <span className="text-sm font-bold text-white tracking-wide font-sans">
                    S.Kom
                  </span>

                  <span className="text-slate-600 text-xs">
                    •
                  </span>

                  <span className="text-xs text-slate-400 font-sans">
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