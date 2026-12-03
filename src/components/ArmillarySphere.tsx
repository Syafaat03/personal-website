import React from "react";

/**
 * ArmillarySphere: the AAA medieval armillary sphere (3 Dec 2026),
 * extracted from GameMenu.tsx into a shared component (3 Dec 2026)
 * so it can be used in two places at once:
 *
 * 1. The orbit-menu centrepiece FALLBACK (GameMenu.tsx): shown only
 *    when the 3D brass compass photo (/images/compass-3d.jpg) has
 *    not been uploaded yet — the user uploads that JPG himself,
 *    so the site must never break before it exists.
 * 2. The SOFT FULL-PAGE BACKGROUND (App.tsx): the same sphere,
 *    very faint, rotating very slowly behind all content on every
 *    page.
 *
 * Pure SVG/CSS, no Three.js. Tiered brass rings rotating
 * independently on different axes, hollow parts and raised
 * engravings, a glowing warm core. WET FORGED METAL: dark
 * #2B2318 base, sharp pale-gold rim highlight (#FFF0D4) on the
 * top-right edges only: 80% of the object sunk in wet dark black,
 * 20% of the engraved edges reflecting a super-sharp white-gold
 * line. The rings are OPEN (no filled disc), hairline and dim
 * (stroke ~5px, opacity 0.25-0.35), so the sphere sinks into the
 * dark space with no hard edge.
 *
 * idPrefix keeps the SVG gradient IDs unique when the sphere is
 * rendered twice on the same page (centrepiece + background):
 * duplicate url(#...) IDs would otherwise resolve to the first
 * instance in the DOM. animateRings=false freezes the inner gyro
 * rings (used by the background, whose whole disc already turns
 * slowly on its own); the centrepiece keeps them turning.
 */

interface ArmillarySphereProps {
  /** Prefix for the SVG gradient IDs (must differ per instance). */
  idPrefix?: string;
  /** Whether the inner rings turn on their own axes. Default true. */
  animateRings?: boolean;
}

export const ArmillarySphere: React.FC<ArmillarySphereProps> = ({
  idPrefix = "sphere",
  animateRings = true,
}) => {
  const ringBrass = `${idPrefix}-ringBrass`;
  const axleBrass = `${idPrefix}-axleBrass`;
  const coreGlow = `${idPrefix}-coreGlow`;
  const orbGrad = `${idPrefix}-orbGrad`;
  const noAnim = animateRings ? undefined : ({ animation: "none" } as React.CSSProperties);

  return (
    <svg
      viewBox="0 0 600 600"
      className="absolute inset-0 h-full w-full"
      style={{ filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.8))" }}
      aria-hidden="true"
    >
      <defs>
        {/* Wet forged metal: dark old-iron brown base with a
            sharp pale-gold band, the wet/oily sheen. */}
        <linearGradient id={ringBrass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6e5630" />
          <stop offset="42%" stopColor="#b59e72" />
          <stop offset="50%" stopColor="#fff0d4" />
          <stop offset="58%" stopColor="#6e5630" />
          <stop offset="100%" stopColor="#2b2318" />
        </linearGradient>
        <linearGradient id={axleBrass} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2b2318" />
          <stop offset="50%" stopColor="#b59e72" />
          <stop offset="100%" stopColor="#2b2318" />
        </linearGradient>
        {/* Warm glowing core. */}
        <radialGradient id={coreGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff0d4" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#b59e72" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#b59e72" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={orbGrad} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff0d4" />
          <stop offset="55%" stopColor="#6e5630" />
          <stop offset="100%" stopColor="#171208" />
        </radialGradient>
      </defs>
      {/* Axle through the centre, tilted, drawn first so the
          rings cross over it. */}
      <g transform="rotate(24 300 300)">
        <line x1={300} y1={16} x2={300} y2={584} stroke={`url(#${axleBrass})`} strokeWidth={3} strokeOpacity={0.35} />
        <circle cx={300} cy={16} r={9} fill="#2b2318" stroke="#b59e72" strokeWidth={1.5} />
        <circle cx={300} cy={584} r={9} fill="#2b2318" stroke="#b59e72" strokeWidth={1.5} />
      </g>
      {/* Ring A · equatorial, horizontal. HAIRLINE + DIM: ~5px
          stroke at 0.3 opacity, so the rings are a subtle accent,
          not a wall. The rim highlight is a short pale-gold arc on
          the top-right edge only (dasharray 150 of ~1130
          circumference, starting at 3 o'clock so it sits on the
          top-right quadrant). */}
      <g className="sphere-ring-a" style={noAnim}>
        <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke={`url(#${ringBrass})`} strokeWidth={5} strokeOpacity={0.3} />
        <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.35} strokeDasharray="150 980" />
        {/* Engraved beads riding on the ring. */}
        {Array.from({ length: 18 }).map((_, k) => {
          const a = (k * 20 * Math.PI) / 180;
          return (
            <circle
              key={`bead-a-${k}`}
              cx={300 + 272 * Math.sin(a)}
              cy={300 - 86 * Math.cos(a)}
              r={1.8}
              fill="#b59e72"
              fillOpacity={0.3}
            />
          );
        })}
      </g>
      {/* Ring B · same band tilted 62deg, turning the other way. */}
      <g className="sphere-ring-b" style={noAnim}>
        <g transform="rotate(62 300 300)">
          <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke={`url(#${ringBrass})`} strokeWidth={5} strokeOpacity={0.3} />
          <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="150 980" />
        </g>
      </g>
      {/* Ring C · tilted 118deg, slowest. */}
      <g className="sphere-ring-c" style={noAnim}>
        <g transform="rotate(118 300 300)">
          <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke={`url(#${ringBrass})`} strokeWidth={5} strokeOpacity={0.3} />
          <ellipse cx={300} cy={300} rx={272} ry={86} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="120 1010" />
        </g>
      </g>
      {/* Ring D · meridian, vertical. */}
      <g className="sphere-ring-d" style={noAnim}>
        <ellipse cx={300} cy={300} rx={86} ry={272} fill="none" stroke={`url(#${ringBrass})`} strokeWidth={5} strokeOpacity={0.3} />
        <ellipse cx={300} cy={300} rx={86} ry={272} fill="none" stroke="#fff0d4" strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="120 1010" />
      </g>
      {/* Outer engraved ring with brass studs, turning slowest. */}
      <g className="sphere-ring-e" style={noAnim}>
        <circle cx={300} cy={300} r={284} fill="none" stroke="#5c4928" strokeWidth={1} strokeOpacity={0.3} />
        {Array.from({ length: 24 }).map((_, k) => {
          const a = (k * 15 * Math.PI) / 180;
          return (
            <circle
              key={`stud-${k}`}
              cx={300 + 284 * Math.sin(a)}
              cy={300 - 284 * Math.cos(a)}
              r={2}
              fill="#b59e72"
              fillOpacity={0.3}
            />
          );
        })}
      </g>
      {/* Glowing warm core and the central orb. */}
      <circle cx={300} cy={300} r={54} fill={`url(#${coreGlow})`} />
      <circle cx={300} cy={300} r={20} fill={`url(#${orbGrad})`} stroke="#fff0d4" strokeOpacity={0.35} strokeWidth={1} />
      <circle cx={293} cy={292} r={4} fill="#fff0d4" fillOpacity={0.6} />
    </svg>
  );
};
