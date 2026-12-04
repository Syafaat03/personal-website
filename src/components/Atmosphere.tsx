import React from "react";

/**
 * Atmosphere: the AAA medieval night air around the armillary
 * sphere (3 Dec 2026). Three layers, all pointer-events-none and
 * all frozen when motion is paused or reduced:
 *
 * 1. GOLD DUST MOTES · 26 tiny gold particles (1-2px, 15-25%
 *    opacity) drifting slowly around the 3D object on the left,
 *    so the space reads as a real room caught in a shaft of light.
 * 2. FINE RAIN / DEW · 18 hairline particles falling very slowly
 *    across the whole screen (Narnia / White Witch cold snowy
 *    night feel).
 * 3. DARK FOG · two large, barely-there warm fog banks drifting
 *    sideways behind everything.
 *
 * Positions are deterministic (seeded pseudo-random), so every
 * render draws the same sky.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261203);

interface Mote {
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

/** Gold dust, concentrated in the left half where the sphere is. */
const DUST: Mote[] = Array.from({ length: 26 }).map(() => ({
  left: rand() * 46,
  top: 4 + rand() * 92,
  size: rand() < 0.6 ? 1 : 2,
  opacity: 0.15 + rand() * 0.1,
  duration: 16 + rand() * 18,
  delay: -rand() * 30,
}));

/** Fine rain / dew-light, across the whole screen. */
const RAIN: Mote[] = Array.from({ length: 18 }).map(() => ({
  left: rand() * 100,
  top: 0,
  size: 1,
  opacity: 0.1 + rand() * 0.08,
  duration: 9 + rand() * 7,
  delay: -rand() * 16,
}));

export const Atmosphere: React.FC = () => (
  <div
    aria-hidden="true"
    className="atmosphere pointer-events-none fixed inset-0 z-[1] overflow-hidden"
  >
    {/* Slow-moving dark fog banks. ROUND 9 (4 Dec 2026): the left
        fog bank is raised (0.045 → 0.08) — it is a PALE warm
        light, not dark, so it helps the left region under the
        compass read as the same warm background as the rest of
        the page instead of flat black. */}
    <div
      className="fog-blob absolute -left-[10vw] top-[8%] h-[42vh] w-[62vw] rounded-full"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(207,198,180,0.08) 0%, transparent 70%)",
      }}
    />
    <div
      className="fog-blob fog-blob--late absolute -right-[8vw] bottom-[4%] h-[38vh] w-[55vw] rounded-full"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(207,198,180,0.035) 0%, transparent 70%)",
      }}
    />
    {/* Fine rain / dew-light particles. */}
    {RAIN.map((m, i) => (
      <span
        key={`rain-${i}`}
        className="rain-drop absolute rounded-full bg-[#fff0d4]"
        style={{
          left: `${m.left}%`,
          top: "-2vh",
          width: m.size,
          height: m.size * 5,
          opacity: m.opacity,
          ["--rain-d" as string]: `${m.duration}s`,
          ["--rain-delay" as string]: `${m.delay}s`,
        } as React.CSSProperties}
      />
    ))}
    {/* Gold dust motes around the sphere. */}
    {DUST.map((m, i) => (
      <span
        key={`dust-${i}`}
        className="dust-mote absolute rounded-full bg-[#fff0d4]"
        style={{
          left: `${m.left}%`,
          top: `${m.top}%`,
          width: m.size,
          height: m.size,
          opacity: m.opacity,
          ["--mote-o" as string]: m.opacity,
          ["--mote-d" as string]: `${m.duration}s`,
          ["--mote-delay" as string]: `${m.delay}s`,
        } as React.CSSProperties}
      />
    ))}
  </div>
);
