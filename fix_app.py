import re

content = """import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#060910] text-[#F1F5F9] relative selection:bg-cyan-500 selection:text-slate-950 font-sans overflow-x-hidden">
      
      {/* Global Ambient Background Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-900/15 blur-[120px] pointer-events-none rounded-full z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-amber-900/10 blur-[120px] pointer-events-none rounded-full z-0" />
      <div className="fixed top-[30%] left-[20%] w-[40vw] h-[40vw] bg-cyan-900/5 blur-[100px] pointer-events-none rounded-full z-0" />

      {/* Content Wrapper */}
      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
"""

with open('src/App.tsx', 'w') as f:
    f.write(content)

