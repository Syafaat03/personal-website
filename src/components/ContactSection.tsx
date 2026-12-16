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
import { ContourMark } from "./ContourMark";

interface ContactSectionProps {
  onOpenResume: () => void;
}

/**
 * ROUND 23 (4 Dec 2026) — Contact = Select Faction.
 * The old centred layout is gone: no centred header, no single
 * generic card, no bg on the <section> (item 1 seam rule — only the
 * global .parchment-bg paints the page), no dark footer block.
 * Left-aligned header like Skills/Experience, three big faction
 * cards (Email / LinkedIn / GitHub), and Download CV as the main
 * full-width gold "Select" button below the cards.
 * Shared wrapper: PageShell (max-w-[1360px], left-aligned).
 * ROUND 30 (5 Dec 2026 · area 5): the footer credit moved to
 * App.tsx (site-wide footer, every page) — nothing footer-like
 * lives here anymore. Compacted so Contact fits one screen at
 * 1920x900 and 1920x1080: divider mb-6 to mb-4, description
 * mt-3 to mt-2, cards mt-8 to mt-6, card padding sm:p-8 to p-6,
 * Download CV mt-6 to mt-5, section pb-6 to pb-4.
 */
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

  // Gold glow shared by the three faction cards on hover and focus,
  // same as the Skills inventory slots.
  const factionGlow =
    "hover:border-[#B59E72] hover:shadow-[0_0_18px_rgba(181,158,114,0.45)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:border-[#B59E72] focus-visible:shadow-[0_0_18px_rgba(181,158,114,0.45)]";

  // ROUND 23 fix: the old pb-32 (128px) bottom padding pushed the
  // page 20px past 907px (scrollH 927). Same pt as the other pages
  // now (clears the fixed navbar), pb-6 like About/Skills.
  // ROUND 30 (5 Dec 2026 · area 5): pb-6 to pb-4 — the site-wide
  // footer now lives in App.tsx below the section, so the section
  // keeps only a small bottom gap of its own.
  return (
    <section id="contact" className="pt-[88px] md:pt-[96px] pb-4">
      <PageShell>
        {/* Header — same structure as Skills/Experience so the pages
            line up: ornamental hairline divider, mono label with
            ContourMark, title, description. */}
        <div className="reveal reveal--slide">
          <div className="mb-4 flex items-center gap-4" aria-hidden="true">
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-transparent to-[#B59E72]/50" />
            <span className="text-[10px] text-[#B59E72]">✦</span>
            <span className="h-px w-[300px] max-w-[40%] bg-gradient-to-r from-[#B59E72]/50 to-transparent" />
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B59E72]">
            <ContourMark className="h-5 w-5" />
            Connect
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2EBDD]">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-[60ch] font-sans text-[15px] leading-relaxed text-[#CFC6B4]">
            Open for AI &amp; Computer Vision research, data analytics, and
            software engineering opportunities.
          </p>
        </div>

        {/* Faction cards — 3 cols on lg, stacked on mobile. */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Email faction — the card copies the address. The copy
              action is the card's main button (full-width, text-left);
              the Mail mailto link sits below it as its own button, so
              no interactive element is nested inside another. */}
          <div
            className={`reveal card-lift flex flex-col items-center rounded-xl border border-[#5c4928] bg-[#1c1712]/70 p-6 text-center transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 ${factionGlow}`}
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${contact.email}`}
              className="flex w-full min-h-[44px] cursor-pointer flex-col items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59E72]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B59E72]/60 bg-[#B59E72]/10">
                <Mail className="h-7 w-7 text-[#B59E72]" />
              </span>
              <span className="mt-4 font-display text-xl font-semibold tracking-wide text-[#F2EBDD]">
                Email
              </span>
              <span className="mt-1 break-all font-sans text-sm text-[#B59E72]">
                {contact.email}
              </span>
              <span className="mt-2 font-sans text-sm leading-relaxed text-[#CFC6B4]">
                Send a message directly to my inbox.
              </span>
              <span className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2.5 font-sans text-xs font-medium text-[#F2EBDD]">
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#CFC6B4]" />
                )}
                {copied ? "Copied" : "Copy email"}
              </span>
            </button>
            <a
              href={`mailto:${contact.email}`}
              aria-label={`Send an email to ${contact.email}`}
              className="btn-lift mt-3 inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#B59E72] px-4 py-2.5 font-sans text-xs font-semibold text-[#111111] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EBDD]"
            >
              <span>Mail</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* LinkedIn faction */}
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn profile in a new tab"
            className={`reveal card-lift flex flex-col items-center rounded-xl border border-[#5c4928] bg-[#1c1712]/70 p-6 text-center transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 ${factionGlow}`}
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B59E72]/60 bg-[#B59E72]/10">
              <Linkedin className="h-7 w-7 text-[#B59E72]" />
            </span>
            <span className="mt-4 font-display text-xl font-semibold tracking-wide text-[#F2EBDD]">
              LinkedIn
            </span>
            <span className="mt-1 break-all font-sans text-sm text-[#B59E72]">
              in/syafaat-muhammad
            </span>
            <span className="mt-2 font-sans text-sm leading-relaxed text-[#CFC6B4]">
              Connect and view my professional profile.
            </span>
            <span className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2.5 font-sans text-xs font-medium text-[#F2EBDD]">
              Visit profile
              <ArrowUpRight className="h-3.5 w-3.5 text-[#CFC6B4]" />
            </span>
          </a>

          {/* GitHub faction */}
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Open GitHub profile in a new tab"
            className={`reveal card-lift flex flex-col items-center rounded-xl border border-[#5c4928] bg-[#1c1712]/70 p-6 text-center transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 ${factionGlow}`}
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B59E72]/60 bg-[#B59E72]/10">
              <Github className="h-7 w-7 text-[#B59E72]" />
            </span>
            <span className="mt-4 font-display text-xl font-semibold tracking-wide text-[#F2EBDD]">
              GitHub
            </span>
            <span className="mt-1 break-all font-sans text-sm text-[#B59E72]">
              Syafaat03
            </span>
            <span className="mt-2 font-sans text-sm leading-relaxed text-[#CFC6B4]">
              Explore my code and projects.
            </span>
            <span className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2.5 font-sans text-xs font-medium text-[#F2EBDD]">
              Visit profile
              <ArrowUpRight className="h-3.5 w-3.5 text-[#CFC6B4]" />
            </span>
          </a>
        </div>

        {/* Download CV — the main button, like a game's "Select"
            button. Moved off Home 3 Dec 2026 at the user's request:
            Home was too crowded, and the CV belongs at the end of
            the site. Opens the same resume modal as the old Home
            button did. */}
        <button
          type="button"
          onClick={onOpenResume}
          className="btn-lift mt-5 flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B59E72] px-4 py-4 font-sans text-sm font-semibold text-[#1a1510] transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EBDD]"
        >
          <Download className="h-4 w-4" />
          <span>Download CV</span>
        </button>

        {/* ROUND 30 (5 Dec 2026 · area 5): the footer lived here
            (credit + Back to Top) — it moved to App.tsx as the
            site-wide footer, so it renders once on every page. */}
      </PageShell>
    </section>
  );
};
