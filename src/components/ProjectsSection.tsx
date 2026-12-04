import React, { useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { ExternalLink } from "lucide-react";
import { ContourMark } from "./ContourMark";
import { PageShell } from "./PageShell";

export const ProjectsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  // Refs to the per-card toggle buttons, so focus can return to the
  // card that opened a panel when that panel is closed.
  const toggleRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevExpandedRef = useRef<string | null>(null);

  const toggleDetail = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Focus mode: when a panel opens, move focus into it and bring it
  // into view; when it closes, return focus to the toggle that opened it.
  // The other cards are hidden (see the card classNames), so the panel
  // is the only project content on screen while it is open.
  useEffect(() => {
    if (expandedId) {
      const panel = document.getElementById(`panel-${expandedId}`);
      if (panel) {
        panel.focus();
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        panel.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    } else if (prevExpandedRef.current) {
      toggleRefs.current[prevExpandedRef.current]?.focus();
    }
    prevExpandedRef.current = expandedId;
  }, [expandedId]);

  const p0 = portfolioData.featuredProjects[0];
  const p1 = portfolioData.featuredProjects[1];
  const p2 = portfolioData.featuredProjects[2];
  const p3 = portfolioData.featuredProjects[3];
  const p4 = portfolioData.featuredProjects[4];
  const p5 = portfolioData.featuredProjects[5];
  const p6 = portfolioData.featuredProjects[6];
  const p7 = portfolioData.featuredProjects[7];

  return (
    <section
      id="projects"
      className="pt-24 md:pt-28 pb-16 md:pb-32 bg-[#1c1712]/80"
    >
      {/* ROUND 21 (4 Dec 2026): PageShell — the shared wrapper for
          all pages (max-w 1280px, centred). The old w-full px-5
          sm:px-10 lg:px-16 xl:px-24 outer div is gone; the padding
          now lives in PageShell. Inner content unchanged. */}
      <PageShell>
        {/* Section Header, centred: the flagship section gets the centred
            composition, unlike the asymmetric headers elsewhere (R-05). */}
        <div className="text-center mb-10 md:mb-14">
          <div className="reveal reveal--slide">
            <span className="text-xs font-semibold text-[#B59E72] tracking-wider uppercase font-mono inline-flex items-center gap-2">
              <ContourMark className="w-5 h-5" />
              Featured Projects
            </span>

            <h2 className="text-5xl sm:text-6xl font-semibold text-[#F2EBDD] tracking-tight mt-2">
              Selected Engineering Work
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#CFC6B4] leading-relaxed font-sans max-w-2xl mx-auto mt-4 reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            Applied technical research and engineering projects specializing in
            biomedical computer vision, statistical time-series forecasting,
            healthcare &amp; applied machine learning, embedded IoT systems,
            and browser-based tools for land surveying.
          </p>
        </div>

        {/* Single continuous grid: cards fill left-to-right before wrapping,
            and each expanded panel spans the full row width right after its card.
            Focus mode: while a panel is open the other cards are hidden
            (see each card's className), so the open project and its panel
            are the only project content on screen; closing restores the grid. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Card 0: DigiTanah (current ATR/BPN work, most recent first) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p0" ? " hidden" : ""}`} style={{ "--offset": "0px", "--reveal-delay": "0ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* land parcel boundary */}
                  <polygon
                    points="45,30 150,22 168,78 140,118 60,112 38,70"
                    fill="rgba(240,138,46,0.06)"
                    stroke="#B59E72"
                    strokeWidth="1.5"
                    strokeDasharray="5 3"
                  />
                  {/* inner parcel division */}
                  <line x1="100" y1="26" x2="104" y2="115" stroke="#B59E72" strokeWidth="1" opacity="0.6" />
                  {/* corner points */}
                  <circle cx="45" cy="30" r="3.5" fill="#B59E72" />
                  <circle cx="150" cy="22" r="3.5" fill="#B59E72" />
                  <circle cx="168" cy="78" r="3.5" fill="#B59E72" />
                  <circle cx="140" cy="118" r="3.5" fill="#B59E72" />
                  <circle cx="60" cy="112" r="3.5" fill="#B59E72" />
                  <circle cx="38" cy="70" r="3.5" fill="#B59E72" />
                  {/* road */}
                  <line x1="20" y1="128" x2="185" y2="126" stroke="#64748b" strokeWidth="2" />
                  <line x1="20" y1="132" x2="185" y2="130" stroke="#64748b" strokeWidth="1" opacity="0.5" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p0.title}
                >
                  {p0.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p0.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-[#B59E72] font-bold">2</span>
                    <span className="text-[#CFC6B4] ml-1">Modes</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-[#B59E72] font-bold">1:2500</span>
                    <span className="text-[#CFC6B4] ml-1">Scale</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    JavaScript
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    PDF.js
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Tesseract.js
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p0"] = el; }} aria-expanded={expandedId === "p0"} aria-controls="panel-p0" onClick={() => toggleDetail("p0")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-[#B59E72] cursor-pointer text-left underline decoration-transparent hover:decoration-[#B59E72] transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

          {/* Card 1: Thesis Project */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p1" ? " hidden" : ""}`} style={{ "--offset": "0px", "--reveal-delay": "0ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  <circle
                    cx="100"
                    cy="70"
                    r="62"
                    fill="rgba(6, 182, 212, 0.05)"
                  />
                  <path
                    d="M100 32 C 126 35, 136 60, 130 84 C 125 104, 110 120, 99 118 C 82 116, 68 98, 70 78 C 71 54, 80 33, 100 32 Z"
                    fill="rgba(34, 211, 238, 0.15)"
                    stroke="#22d3ee"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p1.title}
                >
                  {p1.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p1.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-[#B59E72] font-bold">.4959</span>
                    <span className="text-[#CFC6B4] ml-1">IoU</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-[#B59E72] font-bold">.6630</span>
                    <span className="text-[#CFC6B4] ml-1">Dice</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    YOLOv11-seg
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    SAM 2/3
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    PyTorch
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p1"] = el; }} aria-expanded={expandedId === "p1"} aria-controls="panel-p1" onClick={() => toggleDetail("p1")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-[#B59E72] cursor-pointer text-left underline decoration-transparent hover:decoration-[#B59E72] transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

            {/* Card 2: Time Series */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p2" ? " hidden" : ""}`} style={{ "--offset": "28px", "--tilt": "-1.5deg", "--reveal-delay": "80ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  <line
                    x1="20"
                    y1="100"
                    x2="180"
                    y2="100"
                    stroke="#1e293b"
                    strokeWidth="1"
                  />
                  <line
                    x1="20"
                    y1="70"
                    x2="180"
                    y2="70"
                    stroke="#1e293b"
                    strokeWidth="1"
                  />
                  <line
                    x1="20"
                    y1="40"
                    x2="180"
                    y2="40"
                    stroke="#1e293b"
                    strokeWidth="1"
                  />
                  <path
                    d="M20 90 Q 60 80, 100 75 T 180 50"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M20 95 Q 60 85, 100 65 T 180 40"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />
                  <circle cx="180" cy="40" r="4" fill="#f59e0b" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p2.title}
                >
                  {p2.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p2.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-amber-700 font-bold">5.59</span>
                    <span className="text-[#CFC6B4] ml-1">MAE</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-emerald-400 font-bold">12</span>
                    <span className="text-[#CFC6B4] ml-1">Months</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    ARIMA
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Holt-Winters
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p2"] = el; }} aria-expanded={expandedId === "p2"} aria-controls="panel-p2" onClick={() => toggleDetail("p2")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-amber-700 cursor-pointer text-left underline decoration-transparent hover:decoration-amber-400 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

            {/* Card 3: Water Level Monitoring System (IoT) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p3" ? " hidden" : ""}`} style={{ "--offset": "14px", "--reveal-delay": "160ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* tank outline */}
                  <rect
                    x="60"
                    y="24"
                    width="80"
                    height="96"
                    rx="6"
                    fill="rgba(16, 185, 129, 0.05)"
                    stroke="#10b981"
                    strokeWidth="1.2"
                  />
                  {/* water fill */}
                  <rect
                    x="63"
                    y="70"
                    width="74"
                    height="47"
                    rx="3"
                    fill="rgba(16, 185, 129, 0.25)"
                  />
                  <path
                    d="M63 70 Q 80 64, 100 70 T 137 70"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.5"
                  />
                  {/* ultrasonic sensor pulses */}
                  <circle cx="100" cy="16" r="3" fill="#34d399" />
                  <path
                    d="M90 20 Q 100 10, 110 20"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1"
                    opacity="0.6"
                  />
                  <path
                    d="M84 24 Q 100 6, 116 24"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1"
                    opacity="0.35"
                  />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p3.title}
                >
                  {p3.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p3.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-emerald-400 font-bold">≤5%</span>
                    <span className="text-[#CFC6B4] ml-1">Alarm</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-emerald-400 font-bold">≥90%</span>
                    <span className="text-[#CFC6B4] ml-1">Cutoff</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-emerald-400 font-bold">3</span>
                    <span className="text-[#CFC6B4] ml-1">Team</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    ESP32
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    HC-SR04
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    ThingsBoard
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p3"] = el; }} aria-expanded={expandedId === "p3"} aria-controls="panel-p3" onClick={() => toggleDetail("p3")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-emerald-400 cursor-pointer text-left underline decoration-transparent hover:decoration-emerald-400 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

          {/* Expanded Detail Panel (DigiTanah), spans the full grid row width */}
          {expandedId === "p0" && (
            <div id="panel-p0" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p0.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p0.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p0.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#B59E72] leading-none">
                      2
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Tools
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#B59E72] leading-none">
                      1:2500
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Scale
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  Upload Data
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  OCR / Match
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  Digitise to DXF
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  Download DXF / ZIP
                </div>
              </div>

              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Surat Ukur
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Excel or CSV parcel data matched with a scanned Surat Ukur PDF, digitised to layered DXF
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#B59E72]">
                      DXF + ZIP
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Titik EGStar
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      CSV or DXF GNSS points converted to DXF points and labels, TM-3 zone 48.1
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#B59E72]">
                      DXF + CSV
                    </div>
                  </div>
                </div>
              </div>

              {p0.link && (
                <a
                  href={p0.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] bg-[#B59E72]/10 hover:brightness-110 text-[#B59E72] border border-[#B59E72]/20 rounded-lg text-sm font-medium transition-colors mb-6 mt-8"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Web App
                </a>
              )}

              <div className="pt-2">
                <button
                  onClick={() => setExpandedId(null)}
                  className="bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
                >
                  Close details
                </button>
              </div>
            </div>
          )}

          {/* Expanded Detail Panel (Thesis), spans the full grid row width */}
          {expandedId === "p1" && (
            <div id="panel-p1" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p1.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p1.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p1.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#B59E72] leading-none">
                      0.4959
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Best IoU
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#B59E72] leading-none">
                      0.6630
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Best Dice
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  YOLO Detection
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  Prompt Generation
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  SAM 2/3 Segmentation
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59E72] shrink-0" />{" "}
                  IoU/Dice Evaluation
                </div>
              </div>

              <div className="flex flex-col gap-3 max-w-xl">
                <div className="grid grid-cols-[180px_1fr_60px] items-center gap-4">
                  <div className="text-xs text-[#CFC6B4]">
                    YOLO Only (Baseline)
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-600 rounded-full"
                      style={{ width: "46.02%" }}
                    />
                  </div>
                  <div className="font-mono text-xs text-[#CFC6B4] text-right">
                    0.4602
                  </div>
                </div>
                <div className="grid grid-cols-[180px_1fr_60px] items-center gap-4">
                  <div className="text-xs text-[#CFC6B4]">
                    YOLO + SAM 3 (Contour)
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-500 rounded-full"
                      style={{ width: "45.91%" }}
                    />
                  </div>
                  <div className="font-mono text-xs text-[#CFC6B4] text-right">
                    0.4591
                  </div>
                </div>
                <div className="grid grid-cols-[180px_1fr_60px] items-center gap-4">
                  <div className="text-xs font-bold text-[#F2EBDD]">
                    YOLO + SAM 2 (Contour)
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B59E72] rounded-full shadow-none"
                      style={{ width: "49.59%" }}
                    />
                  </div>
                  <div className="font-mono text-xs font-bold text-[#B59E72] text-right">
                    0.4959
                  </div>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(null)}
                className="mt-8 bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
              >
                Close details
              </button>
            </div>
          )}

          {/* Expanded Detail Panel (Time Series), spans the full grid row width */}
          {expandedId === "p2" && (
            <div id="panel-p2" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p2.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p2.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p2.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-amber-700 leading-none">
                      5.59
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Best MAE
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-emerald-400 leading-none">
                      12
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Months Data
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />{" "}
                  Data Preparation
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />{" "}
                  ADF Stationarity Test
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />{" "}
                  ARIMA & Holt-Winters Fitting
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />{" "}
                  MAE / RMSE Evaluation
                </div>
              </div>

              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Customer_Count
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      ARIMA(1,1,1) lower error
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#B59E72]">
                      MAE 5.59
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      RMSE 5.80
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Reconnect
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      ARIMA lower error
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-amber-700">
                      MAE 1.71
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      RMSE 1.93
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      New_Connections
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Holt-Winters lower error
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#B59E72]">
                      MAE 8.91
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      RMSE 9.03
                    </div>
                  </div>
                </div>
              </div>

              {p2.link && (
                <a
                  href={p2.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 border border-amber-500/20 rounded-lg text-sm font-medium transition-colors mb-6"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Web App
                </a>
              )}

              <div className="pt-2">
                <button
                  onClick={() => setExpandedId(null)}
                  className="bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
                >
                  Close details
                </button>
              </div>
            </div>
          )}

          {/* Expanded Detail Panel (Water Level Monitoring), spans the full grid row width */}
          {expandedId === "p3" && (
            <div id="panel-p3" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p3.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p3.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p3.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-emerald-400 leading-none">
                      ≤5%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Critical Alarm
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-emerald-400 leading-none">
                      ≥90%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Overflow Cutoff
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-emerald-400 leading-none">
                      3
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Team Members
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{" "}
                  Ultrasonic Sensing
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{" "}
                  ESP32 Processing
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{" "}
                  Relay/Buzzer Actuation
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{" "}
                  ThingsBoard Dashboard
                </div>
              </div>

              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Critical Low (≤5%)
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Pump + buzzer auto-activate
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-emerald-400">
                      PUMP: ON
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      ALARM: ON
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Normal Range (&gt;5% – &lt;90%)
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Buzzer deactivated, monitoring continues
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#CFC6B4]">
                      ALARM: OFF
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Overflow Risk (≥90%)
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Relay cuts pump to prevent overfill
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-amber-700">
                      PUMP: OFF
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(null)}
                className="mt-8 bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
              >
                Close details
              </button>
            </div>
          )}

            {/* Card 4: TaskToDo (Web App / Logic & Firebase) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p4" ? " hidden" : ""}`} style={{ "--offset": "0px", "--reveal-delay": "240ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* checklist card */}
                  <rect
                    x="45"
                    y="22"
                    width="110"
                    height="96"
                    rx="8"
                    fill="rgba(167, 139, 250, 0.05)"
                    stroke="#a78bfa"
                    strokeWidth="1.2"
                  />
                  {/* checklist rows */}
                  <rect x="58" y="38" width="12" height="12" rx="3" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" strokeWidth="1" />
                  <path d="M61 44 L64 47 L69 40" fill="none" stroke="#a78bfa" strokeWidth="1.4" />
                  <line x1="78" y1="44" x2="140" y2="44" stroke="#4c1d95" strokeWidth="2" />

                  <rect x="58" y="62" width="12" height="12" rx="3" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" strokeWidth="1" />
                  <path d="M61 68 L64 71 L69 64" fill="none" stroke="#a78bfa" strokeWidth="1.4" />
                  <line x1="78" y1="68" x2="130" y2="68" stroke="#4c1d95" strokeWidth="2" />

                  <rect x="58" y="86" width="12" height="12" rx="3" fill="none" stroke="#a78bfa" strokeWidth="1" />
                  <line x1="78" y1="92" x2="135" y2="92" stroke="#4c1d95" strokeWidth="2" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p4.title}
                >
                  {p4.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p4.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-violet-700 font-bold">4</span>
                    <span className="text-[#CFC6B4] ml-1">Team</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Firebase
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Task Logic
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Deployment
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p4"] = el; }} aria-expanded={expandedId === "p4"} aria-controls="panel-p4" onClick={() => toggleDetail("p4")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-violet-700 cursor-pointer text-left underline decoration-transparent hover:decoration-violet-400 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

            {/* Card 5: Cervical Precancer Lesion Classification (LAB × CatBoost) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p5" ? " hidden" : ""}`} style={{ "--offset": "28px", "--reveal-delay": "320ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* a-b chromaticity plane with three class clusters */}
                  <line x1="20" y1="70" x2="180" y2="70" stroke="#1e293b" strokeWidth="1" />
                  <line x1="100" y1="20" x2="100" y2="120" stroke="#1e293b" strokeWidth="1" />

                  {/* milky cluster */}
                  <circle cx="70" cy="45" r="3" fill="#fb7185" />
                  <circle cx="78" cy="52" r="3" fill="#fb7185" />
                  <circle cx="65" cy="55" r="3" fill="#fb7185" />

                  {/* opaque cluster */}
                  <circle cx="130" cy="90" r="3" fill="#fbbf24" />
                  <circle cx="138" cy="82" r="3" fill="#fbbf24" />
                  <circle cx="125" cy="98" r="3" fill="#fbbf24" />

                  {/* transparent cluster */}
                  <circle cx="95" cy="95" r="3" fill="#60a5fa" />
                  <circle cx="105" cy="102" r="3" fill="#60a5fa" />
                  <circle cx="90" cy="105" r="3" fill="#60a5fa" />

                  {/* reference centroid markers */}
                  <circle cx="72" cy="50" r="9" fill="none" stroke="#fb7185" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                  <circle cx="131" cy="90" r="9" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                  <circle cx="97" cy="101" r="9" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p5.title}
                >
                  {p5.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p5.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-rose-700 font-bold">5</span>
                    <span className="text-[#CFC6B4] ml-1">Team</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-rose-700 font-bold">Lead</span>
                    <span className="text-[#CFC6B4] ml-1">Role</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-rose-700 font-bold">44%</span>
                    <span className="text-[#CFC6B4] ml-1">Test</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    CatBoost
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    LAB Color Space
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Feature Engineering
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p5"] = el; }} aria-expanded={expandedId === "p5"} aria-controls="panel-p5" onClick={() => toggleDetail("p5")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-rose-700 cursor-pointer text-left underline decoration-transparent hover:decoration-rose-400 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

            {/* Card 6: Diabetes Readmission Prediction (XGBoost × Random Forest) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p6" ? " hidden" : ""}`} style={{ "--offset": "14px", "--reveal-delay": "400ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* two overlapping ROC-style curves */}
                  <line x1="30" y1="115" x2="180" y2="115" stroke="#1e293b" strokeWidth="1" />
                  <line x1="30" y1="20" x2="30" y2="115" stroke="#1e293b" strokeWidth="1" />
                  <path
                    d="M30 115 Q 60 40, 180 22"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <path
                    d="M30 115 Q 70 60, 180 30"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <line x1="30" y1="115" x2="180" y2="22" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p6.title}
                >
                  {p6.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p6.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-sky-700 font-bold">64.7%</span>
                    <span className="text-[#CFC6B4] ml-1">XGB Acc</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-indigo-700 font-bold">.9999</span>
                    <span className="text-[#CFC6B4] ml-1">RF AUC</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    XGBoost
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    Random Forest
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    SMOTE
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p6"] = el; }} aria-expanded={expandedId === "p6"} aria-controls="panel-p6" onClick={() => toggleDetail("p6")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-sky-700 cursor-pointer text-left underline decoration-transparent hover:decoration-sky-400 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

          {/* Expanded Detail Panel (TaskToDo), spans the full grid row width */}
          {expandedId === "p4" && (
            <div id="panel-p4" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p4.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p4.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p4.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-violet-700 leading-none">
                      4
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Team Members
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />{" "}
                  Login & Auth
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />{" "}
                  Task Dashboard
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />{" "}
                  Task Checklist
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />{" "}
                  Schedule Import
                </div>
              </div>

              <p className="text-sm text-[#CFC6B4] leading-relaxed max-w-xl mb-6">
                {p4.result}
              </p>

              {p4.link && (
                <a
                  href={p4.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 hover:bg-violet-500/20 text-violet-700 border border-violet-500/20 rounded-lg text-sm font-medium transition-colors mb-6"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Web App
                </a>
              )}

              <div className="pt-2">
                <button
                  onClick={() => setExpandedId(null)}
                  className="bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
                >
                  Close details
                </button>
              </div>
            </div>
          )}

          {/* Expanded Detail Panel (Cervical Precancer Lesion Classification), spans the full grid row width */}
          {expandedId === "p5" && (
            <div id="panel-p5" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p5.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p5.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p5.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-rose-700 leading-none">
                      5
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Team Members
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-rose-700 leading-none">
                      Lead
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      My Role
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#CFC6B4] leading-none">
                      44%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Test Acc.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />{" "}
                  RGB → LAB Conversion
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />{" "}
                  Luminance Normalization
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />{" "}
                  40-Feature Extraction
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />{" "}
                  CatBoost Classification
                </div>
              </div>

              {/* Train / Valid / Test accuracy comparison bars */}
              <div className="flex flex-col gap-3 max-w-xl mb-8">
                <div className="grid grid-cols-[100px_1fr_50px] items-center gap-4">
                  <div className="text-xs text-[#CFC6B4]">Train (n=93)</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-500 rounded-full"
                      style={{ width: "97%" }}
                    />
                  </div>
                  <div className="font-mono text-xs text-[#CFC6B4] text-right">
                    97%
                  </div>
                </div>
                <div className="grid grid-cols-[100px_1fr_50px] items-center gap-4">
                  <div className="text-xs text-[#CFC6B4]">Valid (n=24)</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: "71%" }}
                    />
                  </div>
                  <div className="font-mono text-xs text-amber-700 text-right">
                    71%
                  </div>
                </div>
                <div className="grid grid-cols-[100px_1fr_50px] items-center gap-4">
                  <div className="text-xs font-bold text-[#F2EBDD]">Test (n=34)</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full shadow-[0_0_10px_rgba(251,113,133,0.3)]"
                      style={{ width: "44%" }}
                    />
                  </div>
                  <div className="font-mono text-xs font-bold text-rose-700 text-right">
                    44%
                  </div>
                </div>
              </div>

              {/* Per-class feature-extraction accuracy */}
              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">Milky</div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Most homogeneous, easiest to separate
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-rose-700">
                      66.65%
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      Feature Accuracy
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">Opaque</div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Moderate texture/intensity variation
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-amber-700">
                      61.47%
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      Feature Accuracy
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Transparent
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      Most gradient-heavy, hardest to separate
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-[#CFC6B4]">
                      59.57%
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      Feature Accuracy
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(null)}
                className="mt-8 bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
              >
                Close details
              </button>
            </div>
          )}

          {/* Expanded Detail Panel (Diabetes Readmission), spans the full grid row width */}
          {expandedId === "p6" && (
            <div id="panel-p6" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p6.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p6.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p6.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-sky-700 leading-none">
                      64.7%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Best Accuracy
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-indigo-700 leading-none">
                      0.9999
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      Best ROC-AUC
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />{" "}
                  EDA & Imputation
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />{" "}
                  SMOTE Balancing
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />{" "}
                  GridSearchCV Tuning
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />{" "}
                  Metric Evaluation
                </div>
              </div>

              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">XGBoost</div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      200 estimators, depth 6, best F1 & recall
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-sky-700">
                      Acc 64.7%
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      F1 0.59 · AUC 0.78
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#F2EBDD]">
                      Random Forest
                    </div>
                    <div className="text-xs text-[#CFC6B4] mt-0.5">
                      200 estimators, best AUC, more precision-stable
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-indigo-700">
                      Acc 64.1%
                    </div>
                    <div className="font-mono text-[11px] text-[#CFC6B4] mt-0.5">
                      F1 0.57 · AUC 0.9999
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(null)}
                className="mt-8 bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
              >
                Close details
              </button>
            </div>
          )}

            {/* Card 7: Poultry Disease Classification (CNN × ResNet50) */}
            <div className={`reveal card-lift group col-span-1 border border-white/10 rounded-[24px] bg-[#1c1712] overflow-hidden flex flex-col transition-colors duration-200 hover:border-white/20${expandedId && expandedId !== "p7" ? " hidden" : ""}`} style={{ "--offset": "0px", "--reveal-delay": "480ms" } as React.CSSProperties}>
              <div className="h-32 bg-[#B59E72]/15 border-b border-white/10 relative flex items-center justify-center">
                <svg
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                  className="project-visual w-[60%] opacity-90"
                >
                  {/* stylized conv-net layers */}
                  <rect x="25" y="35" width="18" height="70" rx="2" fill="rgba(163,230,53,0.12)" stroke="#a3e635" strokeWidth="1" />
                  <rect x="55" y="45" width="14" height="50" rx="2" fill="rgba(163,230,53,0.12)" stroke="#a3e635" strokeWidth="1" />
                  <rect x="80" y="55" width="10" height="30" rx="2" fill="rgba(163,230,53,0.15)" stroke="#a3e635" strokeWidth="1" />
                  <circle cx="115" cy="55" r="4" fill="#a3e635" />
                  <circle cx="115" cy="70" r="4" fill="#a3e635" />
                  <circle cx="115" cy="85" r="4" fill="#a3e635" />
                  <circle cx="150" cy="62" r="4" fill="#4ade80" />
                  <circle cx="150" cy="78" r="4" fill="#4ade80" />
                  <line x1="90" y1="55" x2="111" y2="55" stroke="#a3e635" strokeWidth="1" opacity="0.5" />
                  <line x1="90" y1="70" x2="111" y2="70" stroke="#a3e635" strokeWidth="1" opacity="0.5" />
                  <line x1="90" y1="85" x2="111" y2="85" stroke="#a3e635" strokeWidth="1" opacity="0.5" />
                  <line x1="119" y1="55" x2="146" y2="62" stroke="#a3e635" strokeWidth="1" opacity="0.4" />
                  <line x1="119" y1="70" x2="146" y2="62" stroke="#a3e635" strokeWidth="1" opacity="0.4" />
                  <line x1="119" y1="85" x2="146" y2="78" stroke="#a3e635" strokeWidth="1" opacity="0.4" />
                </svg>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3
                  className="font-bold text-base text-[#F2EBDD] leading-snug"
                  title={p7.title}
                >
                  {p7.title}
                </h3>
                <div className="text-xs text-[#CFC6B4] flex-1">
                  {p7.summary}
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-xs">
                    <span className="text-lime-700 font-bold">90.09%</span>
                    <span className="text-[#CFC6B4] ml-1">CNN Acc</span>
                  </span>
                  <span className="font-mono text-xs">
                    <span className="text-[#CFC6B4] font-bold">67.41%</span>
                    <span className="text-[#CFC6B4] ml-1">ResNet</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    CNN
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    ResNet50
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 border border-white/10 rounded bg-[#B59E72]/15 text-[#CFC6B4]">
                    TensorFlow
                  </span>
                </div>
                <button
                  ref={(el) => { toggleRefs.current["p7"] = el; }} aria-expanded={expandedId === "p7"} aria-controls="panel-p7" onClick={() => toggleDetail("p7")}
                  className="mt-1 bg-transparent border-none p-0 text-xs font-medium text-lime-700 cursor-pointer text-left underline decoration-transparent hover:decoration-lime-700 transition-colors"
                >
                  View pipeline details
                </button>
              </div>
            </div>

          {/* Expanded Detail Panel (Poultry Disease Classification), spans the full grid row width */}
          {expandedId === "p7" && (
            <div id="panel-p7" role="region" aria-label="Project details" tabIndex={-1} className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4 border border-white/10 rounded-xl bg-[#1c1712] p-6 sm:p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start gap-6 mb-8 flex-wrap">
                <div className="max-w-2xl">
                  <h4 className="font-bold text-lg text-[#F2EBDD] mb-2">
                    {p7.title}
                  </h4>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed mb-4">
                    {p7.summary}
                  </p>
                  <p className="text-sm text-[#CFC6B4] leading-relaxed">
                    {p7.approach}
                  </p>
                </div>
                <div className="flex gap-8 shrink-0">
                  <div>
                    <div className="font-mono text-3xl font-bold text-lime-700 leading-none">
                      90.09%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      CNN Accuracy
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-[#CFC6B4] leading-none">
                      67.41%
                    </div>
                    <div className="text-xs font-mono text-[#CFC6B4] mt-2 uppercase tracking-wider">
                      ResNet50 Accuracy
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8 flex-wrap font-mono text-xs">
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />{" "}
                  Resize & Normalize
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />{" "}
                  80/10/10 Split
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />{" "}
                  CNN / ResNet50 Training
                </div>
                <span aria-hidden="true" className="text-slate-400">›</span>
                <div className="flex items-center gap-2 text-[#CFC6B4] px-3 py-1.5 border border-white/10 rounded-full bg-[#1c1712]">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />{" "}
                  Confusion Matrix Analysis
                </div>
              </div>

              <div className="flex flex-col gap-3 max-w-xl">
                <div className="grid grid-cols-[110px_1fr_60px] items-center gap-4">
                  <div className="text-xs font-bold text-[#F2EBDD]">CNN</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-lime-400 rounded-full"
                      style={{ width: "90.09%" }}
                    />
                  </div>
                  <div className="font-mono text-xs font-bold text-lime-700 text-right">
                    90.09%
                  </div>
                </div>
                <div className="grid grid-cols-[110px_1fr_60px] items-center gap-4">
                  <div className="text-xs text-[#CFC6B4]">ResNet50</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-500 rounded-full"
                      style={{ width: "67.41%" }}
                    />
                  </div>
                  <div className="font-mono text-xs text-[#CFC6B4] text-right">
                    67.41%
                  </div>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(null)}
                className="mt-8 bg-transparent border-none p-0 text-xs text-[#CFC6B4] cursor-pointer underline hover:text-[#CFC6B4] transition-colors"
              >
                Close details
              </button>
            </div>
          )}
        </div>
      </PageShell>
    </section>
  );
};