import React, { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { PageShell } from "./PageShell";

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenResume,
}) => {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = contact.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      className="pt-24 pb-16 md:pt-32 md:pb-32 bg-[#191410]/80"
    >
      {/* ROUND 21 (4 Dec 2026): PageShell — the shared wrapper for
          all pages (max-w 1280px, centred). The old w-full px-5
          sm:px-10 lg:px-16 xl:px-24 outer div is gone; the padding
          now lives in PageShell. The text-center moves to an inner
          div so the centred header stays centred. */}
      <PageShell>
        <div className="text-center">
        {/* Section Header */}
        <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono">
          Connect
        </span>
        <h2 className="reveal text-5xl sm:text-6xl md:text-7xl font-semibold text-[#F2EBDD] tracking-tight mt-2 mb-4">
          Get in Touch
        </h2>

        <p className="reveal text-base sm:text-lg text-[#CFC6B4] font-sans max-w-lg mx-auto mb-12 leading-relaxed" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          Open for AI &amp; Computer Vision research, data analytics, and
          software engineering opportunities.
        </p>

        {/* Action Center */}
        <div className="reveal card-lift p-8 sm:p-10 rounded-3xl bg-[#1c1712] border border-white/10 max-w-lg mx-auto mb-16 space-y-5 shadow-2xl" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
          {/* Email row with Copy & Send */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#1c1712] border border-white/10">
            <span className="font-sans text-xs sm:text-sm text-[#F2EBDD] truncate px-1">
              {contact.email}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="btn-lift min-h-[44px] px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-[#F2EBDD] text-xs font-sans font-medium flex items-center gap-1.5 transition-all cursor-pointer"
                title="Copy email"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#CFC6B4]" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="btn-lift min-h-[44px] px-4 py-2.5 rounded-lg bg-[#B59E72] hover:brightness-110 text-[#111111] text-xs font-sans font-semibold flex items-center gap-1 transition-all"
              >
                <span>Mail</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-4 rounded-xl bg-[#1c1712] hover:bg-white/15 text-[#F2EBDD] hover:text-[#F2EBDD] font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Linkedin className="w-4 h-4 text-[#B59E72]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-4 rounded-xl bg-[#1c1712] hover:bg-white/15 text-[#F2EBDD] hover:text-[#F2EBDD] font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Download CV lives here now (moved off Home 3 Dec 2026 at
              the user's request: Home was too crowded, and the CV
              belongs at the end of the site). Opens the same resume
              modal as the old Home button did. */}
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-lift w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#B59E72] hover:brightness-110 text-[#1a1510] text-xs font-sans font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Footer info */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#CFC6B4]">
          <span>
            © {new Date().getFullYear()} Syafaat Muhammad Bahril Huda, S.Kom.
            All rights reserved.
          </span>
          <a href="#hero" className="hover:text-[#B59E72] transition-colors">
            Back to Top ↑
          </a>
        </div>
        </div>
      </PageShell>
    </section>
  );
};
