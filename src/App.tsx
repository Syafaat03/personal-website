import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { GameMenu } from "./components/GameMenu";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { ContactSection } from "./components/ContactSection";
import { ResumeModal } from "./components/ResumeModal";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  useScrollReveal();

  // R-39: the two endless animations (hero gradient drift, badge float) get
  // a pause control; prefers-reduced-motion is handled in CSS as well.
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", motionPaused);
  }, [motionPaused]);

  return (
    <div className="min-h-screen bg-white text-[#111111] relative selection:bg-[#F08A2E] selection:text-[#111111] font-sans overflow-x-hidden">
      {/* R-32: skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      {/* Content Wrapper */}
      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <GameMenu motionPaused={motionPaused} />

        <main id="main">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>

        {/* Spacer so the fixed mobile arc bar never covers content. */}
        <div aria-hidden="true" className="h-28 lg:hidden" />
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Motion pause control (R-39) */}
      <button
        type="button"
        onClick={() => setMotionPaused((v) => !v)}
        aria-pressed={motionPaused}
        aria-label={motionPaused ? "Resume motion" : "Pause motion"}
        title={motionPaused ? "Resume motion" : "Pause motion"}
        className="fixed bottom-28 lg:bottom-5 right-5 z-50 min-h-[44px] min-w-[44px] rounded-full bg-white border border-black/10 shadow-lg flex items-center justify-center gap-2 px-3 text-xs font-medium text-slate-700 hover:text-[#111111]"
      >
        {motionPaused ? (
          <Play className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Pause className="w-4 h-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {motionPaused ? "Resume motion" : "Pause motion"}
        </span>
      </button>
    </div>
  );
}
