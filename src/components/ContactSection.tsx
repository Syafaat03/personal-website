import React, { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export const ContactSection: React.FC = () => {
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
      className="hero-gradient pt-24 pb-16 md:pt-32 md:pb-32 bg-[#0a1322]"
    >
      <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24 text-center">
        {/* Section Header */}
        <span className="text-xs font-semibold text-[#f5d76e] tracking-wider uppercase font-mono">
          Connect
        </span>
        <h2 className="reveal text-5xl sm:text-6xl md:text-7xl font-semibold text-[#eef2f8] tracking-tight mt-2 mb-4">
          Get in Touch
        </h2>

        <p className="reveal text-base sm:text-lg text-[#c3cddd] font-sans max-w-lg mx-auto mb-12 leading-relaxed" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          Open for AI &amp; Computer Vision research, data analytics, and
          software engineering opportunities.
        </p>

        {/* Action Center */}
        <div className="reveal card-lift p-8 sm:p-10 rounded-3xl bg-[#101b31] border border-white/10 max-w-lg mx-auto mb-16 space-y-5 shadow-2xl" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
          {/* Email row with Copy & Send */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#101b31] border border-white/10">
            <span className="font-sans text-xs sm:text-sm text-[#eef2f8] truncate px-1">
              {contact.email}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="btn-lift min-h-[44px] px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-[#eef2f8] text-xs font-sans font-medium flex items-center gap-1.5 transition-all cursor-pointer"
                title="Copy email"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#c3cddd]" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="btn-lift min-h-[44px] px-4 py-2.5 rounded-lg bg-[#c9a227] hover:bg-[#f5d76e] text-[#111111] text-xs font-sans font-semibold flex items-center gap-1 transition-all"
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
              className="py-3 px-4 rounded-xl bg-[#101b31] hover:bg-white/15 text-[#eef2f8] hover:text-[#eef2f8] font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Linkedin className="w-4 h-4 text-[#f5b04c]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-4 rounded-xl bg-[#101b31] hover:bg-white/15 text-[#eef2f8] hover:text-[#eef2f8] font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#c3cddd]">
          <span>
            © {new Date().getFullYear()} Syafaat Muhammad Bahril Huda, S.Kom.
            All rights reserved.
          </span>
          <a href="#hero" className="hover:text-[#f5b04c] transition-colors">
            Back to Top ↑
          </a>
        </div>
      </div>
    </section>
  );
};
