import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Printer,
  Loader2,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    hero,
    educationAndCertifications,
    experiences,
    featuredProjects,
  } = portfolioData;

  const cvRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  /* Prevent background scrolling */
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  /* Escape key + focus trap (R-32/R-39): focus moves into the modal on open
     and Tab cycles inside it until it closes. */
  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable: HTMLElement[] = (
        Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ) as HTMLElement[]
      ).filter(
        (el: HTMLElement) =>
          !el.hasAttribute("disabled") && el.offsetParent !== null
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  /* Download as actual PDF file (not the OS print dialog) */
  const handleDownloadPdf = async () => {
    if (!cvRef.current || isGenerating) return;

    setIsGenerating(true);
    setPdfError(null);

    // Clone the CV node into an offscreen, unclipped container.
    // Capturing the original directly freezes the tab because it lives
    // inside an `overflow-y-auto` element nested in a `max-h-[92vh]`
    // modal, html2canvas mis-measures that clipped/scrollable box.
    const original = cvRef.current;
    const clone = original.cloneNode(true) as HTMLDivElement;

    const CLONE_WIDTH_PX = 816; // ~8.5in @ 96dpi (matches jsPDF "letter" width)
    const PAGE_HEIGHT_PX = 1056; // 11in @ 96dpi (matches jsPDF "letter" height)

    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.top = "0";
    wrapper.style.left = "-99999px";
    wrapper.style.width = `${CLONE_WIDTH_PX}px`;
    wrapper.style.zIndex = "-1";
    wrapper.style.pointerEvents = "none";

    clone.style.overflow = "visible";
    clone.style.maxHeight = "none";
    clone.style.height = "auto";
    clone.style.width = `${CLONE_WIDTH_PX}px`;

    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    try {
      // html2canvas-pro (unlike the classic html2canvas bundled inside
      // html2pdf.js) natively understands oklch()/lab()/lch()/color(),
      // which is what Tailwind v4's default palette is built on.
      const { default: html2canvas } = await import("html2canvas-pro");
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(clone, {
        scale: 1.5,
        useCORS: true,
        backgroundColor: "#ffffff",
        windowWidth: CLONE_WIDTH_PX,
      });

      // Canvas pixels are `scale`x the clone's real DOM pixels.
      const scaleFactor = canvas.width / clone.getBoundingClientRect().width;

      // Every entry we don't want sliced in half by a page break is
      // marked with `.cv-avoid-break` in the JSX below. Measure each
      // one's vertical span (in real DOM px, relative to the clone)
      // so page breaks can be nudged to fall between entries instead
      // of through them.
      const cloneTop = clone.getBoundingClientRect().top;
      const blocks = Array.from(
        clone.querySelectorAll<HTMLElement>(".cv-avoid-break")
      )
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            top: rect.top - cloneTop,
            bottom: rect.bottom - cloneTop,
          };
        })
        .sort((a, b) => a.top - b.top);

      const totalHeightPx = clone.scrollHeight;
      const breakpoints: number[] = [0];
      let pageStart = 0;
      let pageEnd = PAGE_HEIGHT_PX;

      blocks.forEach(({ top, bottom }) => {
        // Advance through empty pages if this block starts beyond
        // the current page's bottom edge.
        while (top >= pageEnd) {
          pageStart = pageEnd;
          pageEnd = pageStart + PAGE_HEIGHT_PX;
          breakpoints.push(pageStart);
        }
        // If this block would straddle the current page boundary,
        // and it fits within a single page on its own, push the
        // break up to its top instead of slicing through it.
        const blockHeight = bottom - top;
        if (
          bottom > pageEnd &&
          top > pageStart &&
          blockHeight <= PAGE_HEIGHT_PX
        ) {
          pageStart = top;
          pageEnd = pageStart + PAGE_HEIGHT_PX;
          breakpoints.push(pageStart);
        }
      });

      breakpoints.push(totalHeightPx);

      const pdf = new jsPDF({
        unit: "in",
        format: "letter",
        orientation: "portrait",
      });
      const pageWidthIn = pdf.internal.pageSize.getWidth();

      const sliceCanvas = document.createElement("canvas");
      const sliceCtx = sliceCanvas.getContext("2d");

      for (let i = 0; i < breakpoints.length - 1; i += 1) {
        const sliceTopPx = breakpoints[i];
        const sliceBottomPx = breakpoints[i + 1];
        const sliceHeightPx = sliceBottomPx - sliceTopPx;
        if (sliceHeightPx <= 0) continue;

        const sliceTopCanvas = Math.round(sliceTopPx * scaleFactor);
        const sliceHeightCanvas = Math.round(sliceHeightPx * scaleFactor);

        sliceCanvas.width = canvas.width;
        sliceCanvas.height = sliceHeightCanvas;

        if (sliceCtx) {
          sliceCtx.clearRect(0, 0, sliceCanvas.width, sliceCanvas.height);
          sliceCtx.drawImage(
            canvas,
            0,
            sliceTopCanvas,
            canvas.width,
            sliceHeightCanvas,
            0,
            0,
            canvas.width,
            sliceHeightCanvas
          );
        }

        const imgData = sliceCanvas.toDataURL("image/jpeg", 0.95);
        const imgHeightIn = sliceHeightPx / 96;

        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, 0, pageWidthIn, imgHeightIn);
      }

      const fileName = `${hero.fullName.replace(/\s+/g, "_")}_CV.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      // R-27: a failed PDF must be visible to the user, not only in the console.
      setPdfError(
        "PDF generation failed. Please try again, or use your browser print (Ctrl+P) instead."
      );
    } finally {
      document.body.removeChild(wrapper);
      setIsGenerating(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae"
        className="modal-enter relative w-full max-w-4xl max-h-[92vh] bg-[#1c1712] border border-white/10 rounded-xl shadow-2xl flex flex-col my-auto overflow-hidden"
      >

        {/* =====================================================
            MODAL HEADER
        ====================================================== */}
        <div className="no-print flex items-center justify-between px-6 py-3.5 border-b border-white/10 bg-[#1c1712]">

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#B59E72]">
              CURRICULUM VITAE
            </span>

            <span className="text-xs text-[#CFC6B4]">
              • Professional Resume
            </span>
          </div>

          <div className="flex items-center gap-3">

            {/* Download PDF */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGenerating}
              className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#B59E72] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed text-[#111111] font-semibold text-xs flex items-center gap-1.5 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer shadow-sm"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Printer className="w-3.5 h-3.5" />
              )}
              <span>{isGenerating ? "Generating..." : "Download PDF"}</span>
            </button>

            {/* Close */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-lg bg-[#1c1712] hover:bg-white/15 text-[#CFC6B4] hover:text-[#F2EBDD] transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>

          </div>
        </div>

        {/* R-27: visible PDF error state */}
        {pdfError && (
          <div
            role="alert"
            className="no-print mx-6 mt-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800"
          >
            {pdfError}
          </div>
        )}

        {/* =====================================================
            CV DOCUMENT
        ====================================================== */}
        <div
          ref={cvRef}
          className="print-cv p-8 sm:p-12 overflow-y-auto bg-white text-black text-[13px] leading-normal select-text"
          style={{
            fontFamily:
              "Calibri, 'Segoe UI', Candara, Arial, sans-serif",
          }}
        >

          {/* ===================================================
              HEADER
          ==================================================== */}
          <div className="text-center pb-3">

            <h1 className="text-lg sm:text-xl font-bold text-black mb-1.5">
              {hero.fullName}
            </h1>

            <div className="text-xs text-gray-800 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">

              <span>
                Palembang, Indonesia
              </span>

              <span>•</span>

              <a
                href={`mailto:${hero.actions.email}`}
                className="hover:underline text-gray-900 font-medium"
              >
                {hero.actions.email}
              </a>

              <span>•</span>

              <a
                href={hero.actions.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-gray-900 font-medium"
              >
                LinkedIn
              </a>

              <span>•</span>

              <a
                href={hero.actions.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-gray-900 font-medium"
              >
                GitHub
              </a>

            </div>
          </div>

          {/* ===================================================
              EDUCATION
          ==================================================== */}
          <div className="mt-4">

            <h2 className="text-[13px] font-bold text-black text-left border-b border-black pb-0.5 mb-2">
              Education
            </h2>

            {educationAndCertifications
              .filter((item) => item.type === "education")
              .map((education) => (
                <div
                  key={education.id}
                  className="cv-avoid-break mb-2"
                >

                  <div className="flex justify-between items-baseline font-bold text-black text-[13px]">

                    <span>
                      {education.issuer}
                    </span>

                    <span className="font-normal text-xs text-gray-800">
                      Indralaya, Indonesia
                    </span>

                  </div>

                  <div className="flex justify-between items-baseline italic text-xs text-gray-900">

                    <span>
                      {education.title}
                    </span>

                    <span>
                      {education.periodOrYear}
                    </span>

                  </div>

                  {education.title.includes("S.Kom") && (
                    <div className="text-xs text-gray-800 mt-1 pl-3">

                      <span className="font-semibold not-italic">
                        Undergraduate Thesis:{" "}
                      </span>

                      Comparative Analysis of YOLOv11-seg Prompting SAM 2
                      and SAM 3 for Cervical Colposcopy Image Segmentation
                      (IoU: 0.4959, Dice: 0.6630).

                    </div>
                  )}

                </div>
              ))}
          </div>

          {/* ===================================================
              TECHNICAL SKILLS
          ==================================================== */}
          <div className="mt-4 cv-avoid-break">

            <h2 className="text-[13px] font-bold text-black text-left border-b border-black pb-0.5 mb-2">
              Technical &amp; Core Competencies
            </h2>

            <div className="text-xs text-gray-800 space-y-1 pl-1">

              <div>
                <strong className="text-black font-semibold">
                  Programming &amp; AI / ML:{" "}
                </strong>
                Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3, OpenCV,
                Scikit-Learn, CUDA, Git.
              </div>

              <div>
                <strong className="text-black font-semibold">
                  Data Science &amp; Statistical Analysis:{" "}
                </strong>
                Time Series Analysis, ARIMA, Holt-Winters,
                Pandas, NumPy, Statsmodels, Matplotlib, Seaborn.
              </div>

              <div>
                <strong className="text-black font-semibold">
                  Computer Systems &amp; Networking:{" "}
                </strong>
                Ruijie Certified (RCNA/OCNA), VLAN Configuration,
                Static/Dynamic Routing, Hardware Diagnostics,
                Network Topology Design.
              </div>

              <div>
                <strong className="text-black font-semibold">
                  Languages:{" "}
                </strong>
                Indonesian (Native), English (Professional Working
                Proficiency).
              </div>

            </div>
          </div>

          {/* ===================================================
              EXPERIENCE
          ==================================================== */}
          <div className="mt-4">

            <h2 className="text-[13px] font-bold text-black text-left border-b border-black pb-0.5 mb-2">
              Professional &amp; Internship Experience
            </h2>

            <div className="space-y-3.5">

              {experiences.map((experience) => (
                <div key={experience.id} className="cv-avoid-break">

                  <div className="flex justify-between items-baseline font-bold text-black text-[13px]">

                    <span>
                      {experience.institution}
                    </span>

                    <span className="font-normal text-xs text-gray-800">
                      {experience.location || "Indonesia"}
                    </span>

                  </div>

                  <div className="flex justify-between items-baseline italic text-xs text-gray-900 mb-1">

                    <span>
                      {experience.role}
                    </span>

                    <span>
                      {experience.period}
                    </span>

                  </div>

                  <ul className="list-disc ml-5 text-xs text-gray-800 space-y-1">

                    {experience.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="pl-0.5 leading-snug"
                      >
                        {bullet}
                      </li>
                    ))}

                  </ul>

                </div>
              ))}

            </div>
          </div>

          {/* ===================================================
              PROJECTS
          ==================================================== */}
          <div className="mt-4">

            <h2 className="text-[13px] font-bold text-black text-left border-b border-black pb-0.5 mb-2">
              Selected Research &amp; Engineering Projects
            </h2>

            <div className="space-y-3">

              {featuredProjects.map((project) => (
                <div key={project.id} className="cv-avoid-break">

                  <div className="flex justify-between items-baseline font-bold text-black text-[13px]">

                    <span>
                      {project.title}
                    </span>

                    <span className="font-normal text-xs italic text-gray-700">
                      {project.subtitle}
                    </span>

                  </div>

                  <ul className="list-disc ml-5 text-xs text-gray-800 space-y-0.5 mt-1">

                    <li className="pl-0.5 leading-snug">

                      <span className="font-semibold text-black">
                        Approach:{" "}
                      </span>

                      {project.approach}

                    </li>

                    <li className="pl-0.5 leading-snug">

                      <span className="font-semibold text-black">
                        Technologies &amp; Tools:{" "}
                      </span>

                      {project.technologies.join(", ")}

                    </li>

                  </ul>

                </div>
              ))}

            </div>
          </div>

          {/* ===================================================
              CERTIFICATIONS
          ==================================================== */}
          <div className="mt-4">

            <h2 className="text-[13px] font-bold text-black text-left border-b border-black pb-0.5 mb-2">
              Certifications &amp; Honors
            </h2>

            <ul className="list-disc ml-5 text-xs text-gray-800 space-y-1">

              {educationAndCertifications
                .filter((item) => item.type !== "education")
                .map((certification) => (
                  <li
                    key={certification.id}
                    className="cv-avoid-break pl-0.5 leading-snug"
                  >

                    <span className="font-semibold text-black">
                      {certification.title}
                    </span>

                    {", "}

                    {certification.issuer}

                    {" ("}

                    {certification.periodOrYear}

                    {")"}

                  </li>
                ))}

            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};