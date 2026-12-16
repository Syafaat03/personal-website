import React, { useState } from "react";
import {
  Layers,
  Target,
  Cpu,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Info,
  Sparkles,
  Sliders,
  Scan,
  Maximize2,
  X,
} from "lucide-react";

interface ThesisPipelineVisualizerProps {
  onClose?: () => void;
}

export const ThesisPipelineVisualizer: React.FC<
  ThesisPipelineVisualizerProps
> = ({ onClose }) => {
  // 4 Main Pipeline Steps requested by user:
  // 1. YOLO Seg -> 2. Prompt Generation -> 3. SAM 2 / SAM 3 -> 4. Metrics Evaluation
  const [activeStep, setActiveStep] = useState<number>(0);

  // Sub-stage state for Step 2 (Adaptive Prompt Generation 8-stage breakdown)
  const [promptSubStage, setPromptSubStage] = useState<number>(0);

  const pipelineSteps = [
    {
      id: 1,
      key: "yolo_seg",
      number: "01",
      title: "YOLO Seg",
      subtitle: "Lesion Localization & Masking",
      icon: Scan,
      badge: "Step 1: Detection",
      summary:
        "YOLOv11-seg performs candidate region-of-interest detection and initial lesion masking on cervical colposcopy imagery.",
    },
    {
      id: 2,
      key: "prompt_gen",
      number: "02",
      title: "Prompt Generation",
      subtitle: "Adaptive Geometric Prompting",
      icon: Sliders,
      badge: "Step 2: Adaptive Prompts",
      summary:
        "Extracts 13 positive and 7 negative spatial coordinates via contour sampling, normal inward shifting, morphological erosion, and background boundary rings.",
    },
    {
      id: 3,
      key: "sam_seg",
      number: "03",
      title: "SAM 2 / SAM 3",
      subtitle: "Dual Fine-Tuned Segmentation",
      icon: Cpu,
      badge: "Step 3: Foundation Models",
      summary:
        "Both SAM 2 and SAM 3 process identical prompt sets independently to delineate fine-grained acetowhite lesion contours.",
    },
    {
      id: 4,
      key: "metrics_eval",
      number: "04",
      title: "Metrics Evaluation",
      subtitle: "IoU & Dice Benchmark",
      icon: BarChart3,
      badge: "Step 4: Quantitative Evaluation",
      summary:
        "Rigorous benchmarking against Pathologist Ground Truth across IoU and Dice Similarity Coefficient metrics.",
    },
  ];

  // 8 Stages of the Adaptive Prompt Generation
  const promptStages = [
    {
      id: 1,
      name: "(1) Original Image",
      shortLabel: "Original",
      desc: "Raw cervical colposcopy image (RGB) prior to bounding box candidate detection.",
      stats: "Dimension: 1024×1024 · Color Space: RGB",
    },
    {
      id: 2,
      name: "(2) YOLO Mask",
      shortLabel: "YOLO Mask",
      desc: "YOLOv11-seg initial lesion mask / acetowhite epithelium candidate detection.",
      stats: "Category: LARGE · Area: 43,657 px² · Conf: 0.94",
    },
    {
      id: 3,
      name: "(3) Contour Sampling → Inward Shift",
      shortLabel: "Contour Shift",
      desc: "YOLO contour extraction with normal vector inward shifting to guarantee positive interior points.",
      stats: "Raw Contour (Yellow) → Inward Shift (Green)",
    },
    {
      id: 4,
      name: "(4) Eroded Mask + Interior Pts",
      shortLabel: "Eroded Mask",
      desc: "Morphological erosion extracts confident lesion core, computing Centroid and interior anchors.",
      stats: "Centroid (Orange) + Eroded Interior (Purple)",
    },
    {
      id: 5,
      name: "(5) Boundary Ring → Neg Pts",
      shortLabel: "Boundary Neg",
      desc: "Outer perimeter ring places negative prompt points adjacent to the lesion boundary to prevent over-segmentation.",
      stats: "Boundary Negative Points (Red)",
    },
    {
      id: 6,
      name: "(6) Far Region → Far Neg Pts",
      shortLabel: "Far Neg",
      desc: "Negative prompt placement across outer background tissue and medical speculum instruments.",
      stats: "Far Negative Points (Light Blue)",
    },
    {
      id: 7,
      name: "(7) ALL Positive Prompts (Pos: 13)",
      shortLabel: "Pos Prompts (13)",
      desc: "Combined 13 positive prompt points (Centroid, Inward Contour, Eroded Interior) fed into SAM 2 & SAM 3.",
      stats: "Total Positive: 13 Points (Foreground)",
    },
    {
      id: 8,
      name: "(8) ALL Negative Prompts (Neg: 7)",
      shortLabel: "Neg Prompts (7)",
      desc: "Combined 7 negative prompt points (Boundary Neg & Far Neg) delineating background constraints.",
      stats: "Total Negative: 7 Points (Background)",
    },
  ];

  return (
    <div className="rounded-[24px] bg-[#1c1712] border border-white/10 overflow-hidden shadow-2xl font-sans">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#16120c] to-[#241a10] border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-md bg-[#B59E72]/15 text-[#B59E72] font-semibold text-xs">
              Research Pipeline Architecture
            </span>
            <span className="text-[#CFC6B4] text-xs">•</span>
            <span className="text-[#CFC6B4] text-xs">
              Cervical Colposcopy Specimen Case
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-[#F2EBDD]">
            YOLO Seg → Prompt Generation → SAM 2 / SAM 3 → Metrics Evaluation
          </h4>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="self-end md:self-center px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[#CFC6B4] hover:text-[#F2EBDD] border border-white/20 text-xs font-medium flex items-center gap-1.5 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Hide Visualizer</span>
          </button>
        )}
      </div>

      {/* 4-Step Interactive Pipeline Navigator */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 p-2 bg-[#1c1712] border-b border-white/10 text-xs">
        {pipelineSteps.map((step, index) => {
          const Icon = step.icon;
          const isActive = activeStep === index;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`p-3 rounded-xl border text-left transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer flex flex-col justify-between gap-2 relative ${
                isActive
                  ? "bg-black/15 border-white/20 text-[#B59E72] shadow-md shadow-black/10"
                  : "bg-[#1c1712]/90 border-white/10 text-[#CFC6B4] hover:border-white/20 hover:text-[#F2EBDD]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                    isActive
                      ? "bg-[#B59E72] text-[#111111]"
                      : "bg-white/10 text-[#CFC6B4]"
                  }`}
                >
                  STEP {step.number}
                </span>
                <Icon
                  className={`w-4 h-4 ${isActive ? "text-[#B59E72]" : "text-[#CFC6B4]"}`}
                />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#F2EBDD] truncate">
                  {step.title}
                </div>
                <div className="text-[10px] text-[#CFC6B4] truncate">
                  {step.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Step Context / Summary Bar */}
      <div className="p-3.5 sm:p-4 bg-[#1c1712]/70 border-b border-white/10 flex items-start gap-3">
        <div className="p-1.5 rounded bg-[#B59E72]/15 text-[#B59E72] shrink-0 mt-0.5">
          <Info className="w-4 h-4" />
        </div>
        <div className="text-xs sm:text-sm text-[#CFC6B4] leading-relaxed font-sans flex-1">
          <span className="font-semibold text-[#B59E72]">
            {pipelineSteps[activeStep].badge}:{" "}
          </span>
          {pipelineSteps[activeStep].summary}
        </div>
      </div>

      {/* ================= STEP 1: YOLO SEG ================= */}
      {activeStep === 0 && (
        <div className="p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Specimen Visual Canvas */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full max-w-[420px] aspect-square rounded-[24px] bg-[#B59E72]/15 border border-white/10 p-3 shadow-inner flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full rounded-xl"
                  style={{ background: "#080C12" }}
                >
                  <defs>
                    <radialGradient id="tissueGrad1" cx="50%" cy="45%" r="45%">
                      <stop offset="0%" stopColor="#C44D58" />
                      <stop offset="45%" stopColor="#9B2C3B" />
                      <stop offset="80%" stopColor="#5E1B27" />
                      <stop offset="100%" stopColor="#3B0F18" />
                    </radialGradient>
                    <linearGradient
                      id="lesionGrad1"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#E2A1A8" stopOpacity="0.9" />
                      <stop
                        offset="50%"
                        stopColor="#F3D1D5"
                        stopOpacity="0.95"
                      />
                      <stop
                        offset="100%"
                        stopColor="#D9828C"
                        stopOpacity="0.9"
                      />
                    </linearGradient>
                    <linearGradient
                      id="yoloMaskGrad1"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#38BDF8"
                        stopOpacity="0.65"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0284C7"
                        stopOpacity="0.75"
                      />
                    </linearGradient>
                  </defs>

                  {/* Tissue & Os */}
                  <circle cx="200" cy="200" r="160" fill="url(#tissueGrad1)" />
                  <ellipse cx="200" cy="170" rx="36" ry="24" fill="#3D0B14" />
                  <ellipse cx="200" cy="170" rx="20" ry="12" fill="#1C0308" />

                  {/* Lesion & YOLO Mask */}
                  <path
                    d="M 125 185 C 140 180, 175 190, 200 185 C 230 180, 260 175, 275 195 C 290 230, 270 280, 240 310 C 210 330, 180 325, 155 305 C 130 275, 115 220, 125 185 Z"
                    fill="url(#yoloMaskGrad1)"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                  />

                  {/* YOLO Bounding Box */}
                  <rect
                    x="115"
                    y="170"
                    width="170"
                    height="160"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                  />

                  {/* Bounding Box Label */}
                  <rect
                    x="115"
                    y="152"
                    width="130"
                    height="18"
                    fill="#38BDF8"
                    rx="3"
                  />
                  <text
                    x="120"
                    y="165"
                    fill="#000"
                    fontSize="10"
                    fontFamily="sans-serif"
                    fontWeight="bold"
                  >
                    lesion: 0.94 (LARGE)
                  </text>

                  {/* Outer Frame */}
                  <circle
                    cx="200"
                    cy="200"
                    r="175"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                </svg>

                <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#1c1712]/90 border border-white/10 text-[11px] text-[#B59E72] font-medium">
                  Step 1: YOLO Segmentation
                </div>
              </div>
            </div>

            {/* Step 1 Specs */}
            <div className="lg:col-span-5 space-y-4 font-sans">
              <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 space-y-3">
                <div className="text-xs text-[#B59E72] font-bold uppercase tracking-wider">
                  Initial Localization Characteristics
                </div>
                <div className="space-y-2 text-xs text-[#CFC6B4]">
                  <p className="">
                    The YOLOv11-seg detector generates rapid candidate region
                    localization. While robust at predicting bounding box
                    coordinates, standalone single-stage detection yields coarse
                    boundaries with an IoU of <strong>0.4602</strong> and Dice
                    of <strong>0.6303</strong>.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-[#CFC6B4]">
                    <span>Detector Architecture:</span>
                    <span className="text-[#F2EBDD]">YOLOv11-seg</span>
                  </div>
                  <div className="flex justify-between text-[#CFC6B4]">
                    <span>Lesion Area Detected:</span>
                    <span className="text-[#B59E72] font-bold">
                      43,657 px² (LARGE)
                    </span>
                  </div>
                  <div className="flex justify-between text-[#CFC6B4]">
                    <span>Confidence Score:</span>
                    <span className="text-emerald-400 font-bold">0.94</span>
                  </div>
                  <div className="flex justify-between text-[#CFC6B4]">
                    <span>Baseline IoU / Dice:</span>
                    <span className="text-[#F2EBDD]">0.4602 / 0.6303</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveStep(1)}
                className="w-full py-2.5 rounded-xl bg-[#B59E72] hover:brightness-110 text-[#111111] font-semibold text-xs flex items-center justify-center gap-2 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer"
              >
                <span>Proceed to Step 2: Prompt Generation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 2: PROMPT GENERATION (8 SUB-STAGES) ================= */}
      {activeStep === 1 && (
        <div className="p-4 sm:p-6 space-y-6 font-sans">
          {/* Sub-Stage Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {promptStages.map((stg, idx) => (
              <button
                key={stg.id}
                onClick={() => setPromptSubStage(idx)}
                className={`p-2.5 rounded-lg border text-left transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer ${
                  promptSubStage === idx
                    ? "bg-black/15 border-white/20 text-[#B59E72] shadow-md shadow-black/10"
                    : "bg-[#1c1712] border-white/10 text-[#CFC6B4] hover:border-white/20 hover:text-[#F2EBDD]"
                }`}
              >
                <div className="text-[10px] opacity-70">2.{stg.id}</div>
                <div className="text-xs font-semibold truncate">
                  {stg.shortLabel}
                </div>
              </button>
            ))}
          </div>

          {/* Canvas Simulation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full max-w-[420px] aspect-square rounded-[24px] bg-[#B59E72]/15 border border-white/10 p-3 shadow-inner flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full rounded-xl"
                  style={{ background: "#080C12" }}
                >
                  <defs>
                    <radialGradient id="tissueGrad2" cx="50%" cy="45%" r="45%">
                      <stop offset="0%" stopColor="#C44D58" />
                      <stop offset="45%" stopColor="#9B2C3B" />
                      <stop offset="80%" stopColor="#5E1B27" />
                      <stop offset="100%" stopColor="#3B0F18" />
                    </radialGradient>
                    <linearGradient
                      id="lesionGrad2"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#E2A1A8" stopOpacity="0.9" />
                      <stop
                        offset="50%"
                        stopColor="#F3D1D5"
                        stopOpacity="0.95"
                      />
                      <stop
                        offset="100%"
                        stopColor="#D9828C"
                        stopOpacity="0.9"
                      />
                    </linearGradient>
                    <linearGradient
                      id="yoloMaskGrad2"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#38BDF8"
                        stopOpacity="0.65"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0284C7"
                        stopOpacity="0.75"
                      />
                    </linearGradient>
                  </defs>

                  {/* Tissue & Os */}
                  <circle cx="200" cy="200" r="160" fill="url(#tissueGrad2)" />
                  <ellipse cx="200" cy="170" rx="36" ry="24" fill="#3D0B14" />
                  <ellipse cx="200" cy="170" rx="20" ry="12" fill="#1C0308" />

                  {/* Base Lesion */}
                  <path
                    d="M 125 185 C 140 180, 175 190, 200 185 C 230 180, 260 175, 275 195 C 290 230, 270 280, 240 310 C 210 330, 180 325, 155 305 C 130 275, 115 220, 125 185 Z"
                    fill="url(#lesionGrad2)"
                    stroke="#F1F5F9"
                    strokeWidth="0.8"
                  />

                  {/* Sub-stages Overlays */}
                  {(promptSubStage === 1 ||
                    promptSubStage === 2 ||
                    promptSubStage === 3) && (
                    <path
                      d="M 125 185 C 140 180, 175 190, 200 185 C 230 180, 260 175, 275 195 C 290 230, 270 280, 240 310 C 210 330, 180 325, 155 305 C 130 275, 115 220, 125 185 Z"
                      fill="url(#yoloMaskGrad2)"
                      stroke="#38BDF8"
                      strokeWidth="2"
                    />
                  )}

                  {/* Sub-stage 3: Contour Inward */}
                  {promptSubStage === 2 && (
                    <g>
                      {[
                        [125, 185],
                        [160, 182],
                        [200, 185],
                        [245, 178],
                        [275, 195],
                        [270, 250],
                        [240, 310],
                        [195, 320],
                        [155, 305],
                        [125, 240],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#B59E72"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                      {[
                        [140, 200],
                        [170, 198],
                        [200, 200],
                        [235, 195],
                        [255, 210],
                        [250, 245],
                        [225, 290],
                        [190, 298],
                        [165, 285],
                        [140, 245],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#22C55E"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  )}

                  {/* Sub-stage 4: Eroded + Centroid */}
                  {promptSubStage === 3 && (
                    <g>
                      <path
                        d="M 145 205 C 160 200, 185 205, 200 203 C 220 200, 240 195, 250 210 C 260 235, 245 270, 225 290 C 205 305, 185 300, 168 285 C 150 260, 140 230, 145 205 Z"
                        fill="#22C55E"
                        fillOpacity="0.4"
                        stroke="#22C55E"
                        strokeWidth="2"
                      />
                      <circle
                        cx="198"
                        cy="245"
                        r="5.5"
                        fill="#F97316"
                        stroke="#000"
                        strokeWidth="1.5"
                      />
                      {[
                        [175, 230],
                        [220, 235],
                        [185, 270],
                        [215, 275],
                        [198, 220],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#A855F7"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  )}

                  {/* Sub-stage 5: Boundary Neg */}
                  {promptSubStage === 4 && (
                    <g>
                      {[
                        [118, 182],
                        [145, 172],
                        [200, 175],
                        [260, 172],
                        [285, 205],
                        [275, 285],
                        [245, 320],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#EF4444"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  )}

                  {/* Sub-stage 6: Far Neg */}
                  {promptSubStage === 5 && (
                    <g>
                      {[
                        [75, 95],
                        [60, 270],
                        [330, 110],
                        [340, 290],
                        [200, 60],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="5"
                          fill="#38BDF8"
                          stroke="#000"
                          strokeWidth="1.5"
                        />
                      ))}
                    </g>
                  )}

                  {/* Sub-stage 7+: ALL POSITIVE (13) */}
                  {(promptSubStage === 6 || promptSubStage === 7) && (
                    <g>
                      <circle
                        cx="198"
                        cy="245"
                        r="5"
                        fill="#F97316"
                        stroke="#000"
                        strokeWidth="1.5"
                      />
                      {[
                        [140, 200],
                        [170, 198],
                        [235, 195],
                        [255, 210],
                        [245, 255],
                        [225, 290],
                        [165, 285],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#22C55E"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                      {[
                        [175, 230],
                        [220, 235],
                        [185, 270],
                        [215, 275],
                        [198, 220],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#A855F7"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  )}

                  {/* Sub-stage 8: ALL NEGATIVE (7) */}
                  {promptSubStage === 7 && (
                    <g>
                      {[
                        [118, 182],
                        [200, 172],
                        [285, 205],
                        [245, 320],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4.5"
                          fill="#EF4444"
                          stroke="#000"
                          strokeWidth="1"
                        />
                      ))}
                      {[
                        [75, 95],
                        [60, 270],
                        [330, 110],
                      ].map(([x, y], i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="5"
                          fill="#38BDF8"
                          stroke="#000"
                          strokeWidth="1.5"
                        />
                      ))}
                    </g>
                  )}

                  <circle
                    cx="200"
                    cy="200"
                    r="175"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                </svg>

                <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#1c1712]/90 border border-white/10 text-[11px] text-[#B59E72] font-medium">
                  Sub-step 2.{promptSubStage + 1}
                </div>
              </div>

              {/* Sub-step navigation */}
              <div className="flex items-center gap-3 mt-3">
                <button
                  disabled={promptSubStage === 0}
                  onClick={() =>
                    setPromptSubStage(Math.max(0, promptSubStage - 1))
                  }
                  className="px-3 py-1 rounded bg-[#1c1712] border border-white/10 text-xs text-[#CFC6B4] disabled:opacity-30 hover:text-[#B59E72] cursor-pointer"
                >
                  ← Prev
                </button>
                <span className="text-xs text-[#CFC6B4]">
                  {promptSubStage + 1} of 8
                </span>
                <button
                  disabled={promptSubStage === 7}
                  onClick={() =>
                    setPromptSubStage(Math.min(7, promptSubStage + 1))
                  }
                  className="px-3 py-1 rounded bg-[#B59E72] text-xs font-semibold text-[#111111] disabled:opacity-30 hover:brightness-110 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>

            {/* Prompt details & Legend */}
            <div className="lg:col-span-5 space-y-4 font-sans">
              <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 space-y-2">
                <div className="text-xs text-[#B59E72] font-bold uppercase">
                  {promptStages[promptSubStage].name}
                </div>
                <p className="text-xs text-[#F2EBDD] leading-relaxed">
                  {promptStages[promptSubStage].desc}
                </p>
                <div className="pt-2 border-t border-white/10 text-[11px] text-[#CFC6B4]">
                  {promptStages[promptSubStage].stats}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 space-y-2 text-xs">
                <div className="text-[11px] text-[#CFC6B4] uppercase tracking-wider pb-1 border-b border-white/10 font-semibold">
                  Prompt Point Schema
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                    <span className="text-[#CFC6B4]">Centroid (pos)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                    <span className="text-[#CFC6B4]">Contour inward (pos)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A855F7]" />
                    <span className="text-[#CFC6B4]">
                      Interior eroded (pos)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <span className="text-[#CFC6B4]">Boundary neg</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                    <span className="text-[#CFC6B4]">Far neg</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-emerald-400">
                    <span>Total: 13 Pos · 7 Neg</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveStep(2)}
                className="w-full py-2.5 rounded-xl bg-[#B59E72] hover:brightness-110 text-[#111111] font-semibold text-xs flex items-center justify-center gap-2 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer"
              >
                <span>Proceed to Step 3: SAM 2 / SAM 3</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 3: SAM 2 / SAM 3 ================= */}
      {activeStep === 2 && (
        <div className="p-4 sm:p-6 space-y-6 font-sans">
          <div className="text-xs text-[#CFC6B4] leading-relaxed max-w-2xl">
            SAM 2 and SAM 3 process the identical prompt coordinate set (13
            positive, 7 negative points) in a fine-tuned inference pipeline.
            Below is the comparative mask prediction delineation:
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Ground Truth */}
            <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 space-y-3 text-center">
              <div className="text-xs text-[#CFC6B4] uppercase tracking-wider font-semibold">
                Reference Ground Truth
              </div>
              <div className="w-full aspect-square rounded-lg bg-[#1c1712] border border-white/10 flex items-center justify-center p-2">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="85" fill="#3B0F18" />
                  <path
                    d="M 60 90 C 70 85, 90 90, 100 88 C 115 85, 130 82, 140 92 C 148 110, 138 140, 120 155 C 105 165, 90 160, 78 150 C 65 135, 55 108, 60 90 Z"
                    fill="#F1F5F9"
                    fillOpacity="0.85"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="text-[11px] text-[#CFC6B4]">
                Manual Pathologist Annotation
              </div>
            </div>

            {/* SAM 2 (Champion) */}
            <div className="p-4 rounded-xl bg-[#1c1712] border border-emerald-500/50 space-y-3 text-center shadow-lg shadow-emerald-500/10">
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-emerald-400 uppercase tracking-wider font-bold">
                  YOLO + SAM 2 Contour
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[10px] text-emerald-400 font-bold">
                  ★ BEST (IoU: 0.4959)
                </span>
              </div>
              <div className="w-full aspect-square rounded-lg bg-[#1c1712] border border-emerald-500/30 flex items-center justify-center p-2">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="85" fill="#3B0F18" />
                  <path
                    d="M 60 90 C 70 85, 90 90, 100 88 C 115 85, 130 82, 140 92 C 148 110, 138 140, 120 155 C 105 165, 90 160, 78 150 C 65 135, 55 108, 60 90 Z"
                    fill="#22C55E"
                    fillOpacity="0.8"
                    stroke="#22C55E"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="text-[11px] text-emerald-400 font-semibold">
                Dice: 0.6630 · Highest Precision Contour
              </div>
            </div>

            {/* SAM 3 */}
            <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 space-y-3 text-center">
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-[#B59E72] uppercase tracking-wider font-semibold">
                  YOLO + SAM 3 Contour
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#B59E72]/15 text-[10px] text-[#B59E72] font-medium">
                  IoU: 0.4591
                </span>
              </div>
              <div className="w-full aspect-square rounded-lg bg-[#1c1712] border border-white/10 flex items-center justify-center p-2">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="85" fill="#3B0F18" />
                  <path
                    d="M 58 92 C 72 82, 88 88, 100 86 C 118 83, 132 80, 142 90 C 150 115, 140 145, 118 158 C 102 168, 88 162, 75 148 C 62 132, 54 110, 58 92 Z"
                    fill="#38BDF8"
                    fillOpacity="0.7"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="text-[11px] text-[#CFC6B4]">
                Dice: 0.6294 · Comparative Run
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setActiveStep(3)}
              className="px-5 py-2.5 rounded-xl bg-[#B59E72] hover:brightness-110 text-[#111111] font-semibold text-xs flex items-center gap-2 transition-[transform,opacity,box-shadow,border-color,background-color,color,filter] duration-200 cursor-pointer"
            >
              <span>Proceed to Step 4: Metrics Evaluation</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 4: METRICS EVALUATION ================= */}
      {activeStep === 3 && (
        <div className="p-4 sm:p-6 space-y-6 font-sans">
          <div className="text-xs text-[#CFC6B4] leading-relaxed max-w-2xl">
            Quantitative benchmark comparison against expert Pathologist Ground
            Truth across the two thesis metrics:{" "}
            <strong className="text-[#B59E72]">IoU</strong> and{" "}
            <strong className="text-[#B59E72]">
              Dice Similarity Coefficient
            </strong>
            .
          </div>

          {/* Metrics Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[#CFC6B4] text-[11px] uppercase">
                  <th className="py-2.5 px-3">Method</th>
                  <th className="py-2.5 px-3 text-right">IoU</th>
                  <th className="py-2.5 px-3 text-right">Dice</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                <tr className="hover:bg-white/10 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-semibold text-[#CFC6B4]">
                      YOLO Only
                    </div>
                    <div className="text-[10px] text-[#CFC6B4]">
                      Baseline localization bounding box detection
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-[#F2EBDD]">
                    0.4602
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-[#F2EBDD]">
                    0.6303
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[#CFC6B4] text-[10px]">
                      Baseline
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-emerald-100 bg-emerald-100 transition-colors border-l-2 border-emerald-500">
                  <td className="py-3 px-3">
                    <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <span>YOLO + SAM2 Contour</span>
                      <span className="px-1.5 py-0.2 text-[9px] rounded bg-emerald-100 text-emerald-800">
                        BEST
                      </span>
                    </div>
                    <div className="text-[10px] text-emerald-800">
                      SAM 2 adaptive contour prompt methodology
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-emerald-400 text-sm">
                    0.4959
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-emerald-400 text-sm">
                    0.6630
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold text-[11px]">
                      ★ Highest Score
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-white/10 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-semibold text-[#CFC6B4]">
                      YOLO + SAM3 Contour
                    </div>
                    <div className="text-[10px] text-[#CFC6B4]">
                      SAM 3 adaptive contour prompt methodology
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right text-[#CFC6B4]">
                    0.4591
                  </td>
                  <td className="py-3 px-3 text-right text-[#CFC6B4]">
                    0.6294
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[#CFC6B4] text-[10px]">
                      Comparative
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary takeaway */}
          <div className="p-4 rounded-xl bg-[#1c1712] border border-white/10 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs text-[#CFC6B4] leading-relaxed">
              <strong className="text-[#F2EBDD]">
                Thesis Research Finding:{" "}
              </strong>
              The <strong>YOLO + SAM2 Contour</strong> methodology demonstrates
              superior segmentation accuracy with an{" "}
              <strong>IoU of 0.4959</strong> and a{" "}
              <strong>Dice score of 0.6630</strong>, outperforming both{" "}
              <strong>YOLO Only (IoU: 0.4602, Dice: 0.6303)</strong> and{" "}
              <strong>YOLO + SAM3 Contour (IoU: 0.4591, Dice: 0.6294)</strong>.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
