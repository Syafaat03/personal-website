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
      className="py-28 md:py-36 border-t border-slate-800/40"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase font-mono">
          Connect
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-2 mb-4">
          Get in Touch
        </h2>

        <p className="text-base sm:text-lg text-slate-300 font-sans max-w-lg mx-auto mb-12 leading-relaxed">
          Open for AI &amp; Computer Vision research, data analytics, and
          software engineering opportunities.
        </p>

        {/* Action Center */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#090E18]/40 border border-slate-800/60 max-w-lg mx-auto mb-16 space-y-5 shadow-2xl">
          {/* Email row with Copy & Send */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#060910] border border-slate-800/50">
            <span className="font-sans text-xs sm:text-sm text-slate-200 truncate px-1">
              {contact.email}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-sans font-medium flex items-center gap-1.5 transition-all cursor-pointer"
                title="Copy email"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-sans font-semibold flex items-center gap-1 transition-all"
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
              className="py-3 px-4 rounded-xl bg-[#060910] hover:bg-slate-800 text-slate-200 hover:text-white font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-4 rounded-xl bg-[#060910] hover:bg-slate-800 text-slate-200 hover:text-white font-sans text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-8 border-t border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-500">
          <span>
            © {new Date().getFullYear()} Syafaat Muhammad Bahril Huda, S.Kom.
            All rights reserved.
          </span>
          <a href="#hero" className="hover:text-cyan-400 transition-colors">
            Back to Top ↑
          </a>
        </div>
      </div>
    </section>
  );
};
