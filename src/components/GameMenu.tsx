import React, { useState } from "react";
import {
  Briefcase,
  Crown,
  FolderKanban,
  Home,
  Mail,
  User,
} from "lucide-react";
import { PAGE_LABELS, type PageId } from "../pages";
import { ArmillarySphere } from "./ArmillarySphere";

/**
 * GameMenu: navigation.
 *
 * ROYAL CLASSIC / AAA MEDIEVAL (3 Dec 2026, supersedes the metal gear
 * and the compass rose): DESKTOP (lg and up) has a large 3D BRASS
 * COMPASS photo (compass-3d.jpg) at the centre of the orbit
 * (3 Dec 2026: the user asked for a 3D version of his antique brass
 * compass photo to replace the spinning armillary sphere, like the
 * gear before it). The brass CASE stays STATIC, tilted slightly
 * (diagonal offset + -10deg); only the ROSE + NEEDLE inside turn,
 * slowly at 120s per turn — felt but not distracting ("harus
 * terasa tapi tidak mengganggu dan dapat dinikmati"), like a real
 * compass — with the menu buttons FIXED in place, orbiting right
 * on the compass's outer edge. Buttons never move (the user decided this 3 Dec 2026:
 * moving buttons are hard to chase and click). The active button is
 * highlighted (champagne-gold ring + obsidian fill) and its label
 * sits anchored to the button itself. If compass-3d.jpg has not
 * been uploaded yet, the SVG armillary sphere (ArmillarySphere.tsx)
 * is the centrepiece instead. The armillary sphere now lives as
 * the SOFT FULL-PAGE BACKGROUND (App.tsx). Pure SVG/CSS for the
 * sphere, no Three.js.
 *
 * The orbit geometry: 5 items, STEP degrees apart, item radius
 * 310px from a centre on the left screen edge, so only the
 * compass's right half is visible. The disc was ENLARGED
 * 3 Dec 2026 (user: "kompasnya aja yang besarin sampe menutupi
 * yang hitam itu" — enlarge the compass itself until it covers
 * the black area): 450px / 210px to 650px / 310px, centre still
 * on the left edge, so the bigger disc covers the black empty
 * area instead of leaving a large black space around it. The
 * buttons moved outward with it (same 15px inset from the rim),
 * and the Home hero's left padding grew with it (lg:pl-36) so
 * the buttons clear the first letter of the name by ~30px
 * instead of sitting on it. Buttons sit at fixed screen angles;
 * the compass
 * case stays still behind them and only its rose + needle turn.
 * The compass is a soft disc (circular mask + radial edge fade), a
 * subtle accent that never competes with the main content. There is NO divider line between the
 * compass and the page: the disc sinks into the dark space, and
 * the page has no frame around it (App.tsx dropped the
 * hud-frame). Menu labels appear ONLY on hover or focus, never
 * permanently visible.
 *
 * 5 MAIN MENUS ONLY (3 Dec 2026 slimming): Home, About, Projects,
 * Experience, Contact. Skills and Education are NOT in the orbit:
 * they live as sub-tabs on the About page (AboutSection), and the
 * #/skills and #/education hash routes still work — those pages
 * were not deleted, only taken out of the main orbit.
 *
 * MOBILE (below lg): the fixed bottom arc bar from the game home
 * screen reference (Home raised in the middle). Tapping an icon
 * spins it once and switches to that page. The small armillary
 * mark at the bar's top-left spins on every tap and goes back to Home.
 *
 * When motion is paused (Navbar "Pause motion" control) or
 * prefers-reduced-motion is set, the rings do not turn and the
 * page swaps instantly.
 */

const STEP = 22; // degrees between neighbouring items on the wheel:
  // widened 3 Dec 2026 (was 14 with 7 items) so the 5 main icons
  // are not crowded on the orbit arc
const RADIUS = 310; // px from the wheel centre to each menu button
  // (was 210 on the 450px disc; enlarged 3 Dec 2026 when the disc
  // grew to 650px, so the buttons stay on the new outer edge with
  // the same 15px inset from the rim instead of being buried
  // inside the bigger disc; the Home hero's left padding grew
  // with it so the buttons still clear the name by ~30px)

interface MenuItem {
  id: PageId;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "projects", icon: FolderKanban },
  { id: "experience", icon: Briefcase },
  { id: "contact", icon: Mail },
];

/** Mobile bottom arc: the same pages with Home in the middle, raised
 *  highest, so the row bends into a smile-shaped curve like the
 *  reference mobile game home screen. arcY is the vertical lift. */
const MOBILE_ITEMS: (MenuItem & { arcY: number })[] = [
  // arcY is only ever 0 or negative (lifted up): a positive lift
  // pushed the side items' labels below the viewport, clipping them.
  // 5 items only, like the desktop orbit: Skills and Education live
  // as sub-tabs on the About page.
  { id: "about", icon: User, arcY: 0 },
  { id: "projects", icon: FolderKanban, arcY: -6 },
  { id: "home", icon: Home, arcY: -20 },
  { id: "experience", icon: Briefcase, arcY: -6 },
  { id: "contact", icon: Mail, arcY: 0 },
];

const MID = (MENU_ITEMS.length - 1) / 2; // 2, the middle item index

interface GameMenuProps {
  motionPaused: boolean;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({
  motionPaused,
  currentPage,
  onNavigate,
}) => {
  /** Last tapped item + a counter that re-triggers its one-shot spin. */
  const [tappedId, setTappedId] = useState("");
  const [tapKey, setTapKey] = useState(0);

  /** Compass photo present? True until its img onError fires (the
      user uploads compass-3d.jpg himself; until then the SVG
      armillary sphere is the centrepiece instead). */
  const [compassOk, setCompassOk] = useState(true);

  /** 3D inner layer present? True until its img onError fires
      (the user uploads compass-inner-3d.png himself; until then
      the layer is simply hidden and the plain-dial compass
      shows on its own). */
  const [innerOk, setInnerOk] = useState(true);

  const goTo = (id: PageId) => {
    setTappedId(id);
    setTapKey((k) => k + 1);
    onNavigate(id);
  };

  return (
    <>
    {/* Desktop: the 3D brass compass, fixed on the left edge. The
        wrapper is 650px wide, centred on the left screen edge
        (left: -325px), so only its right half is visible — enlarged
        3 Dec 2026 (was 450px) so it covers the black empty area
        instead of leaving a large black space around it. The
        compass case stays still; the buttons below are placed
        at FIXED screen positions on its outer edge and never move. */}
    <nav
      aria-label="Section menu"
      className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-325px] top-1/2 -mt-[325px] h-[650px] w-[650px]"
      >
        {/* Sharp pale cold-gold light (#FFF0D4) from the top-right of
            the sphere, almost no ambient light (AAA lighting,
            translated to CSS): a tight radial glow at the sphere's
            top-right, the rest of the scene much darker. It sits
            outside the rotating rings (a radial glow is
            rotation-invariant, and it must not spin with them). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 68% 26%, rgba(255,240,212,0.18) 0%, rgba(255,240,212,0.05) 34%, transparent 62%)",
          }}
        />
        {/* Warm dim centre glow (#1A1510) behind the compass. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(26,21,16,0.5) 0%, rgba(26,21,16,0.2) 55%, transparent 75%)",
          }}
        />
        {/* THE CENTREPIECE: 3D BRASS COMPASS (3 Dec 2026 · replaces
            the armillary sphere, like the gear before it): the
            user's antique brass compass photo (compass-3d.jpg, a
            clean render with no watermark, 1600x1600) — but the
            CASE DOES NOT TURN. Correction 3 Dec 2026 (user:
            "bukan berputar gitu, tapi isi kompasnya yang muter"):
            like a real compass, the brass case stays STATIC and
            only the NEEDLE inside turns, slowly at 120s per turn
            (needle-spin in index.css; felt but not distracting,
            per the user's "harus terasa tapi tidak mengganggu
            dan dapat dinikmati"). The rotating part is the
            multi-pointed STAR ROSE plus the needle, together in
            ONE 3D image layer (compass-inner-3d.png, 1600x1600
            transparent PNG: a 3D eight-pointed star rose with
            metallic highlights, the 3D-rendered black needle
            lying diagonally across it, and a brass centre pin —
            background already removed), layered on top of the
            static photo at exactly the same size and position
            and turning with it — NOT a flat SVG drawing (the
            user: "ga 3d dong"). The inner PNG is the same size
            as the case image, so it overlays exactly: the rose
            points reach the degree ring, the needle sits
            diagonally across it, and the brass pin sits exactly
            on the photo's own centre pin. A subtle CSS
            drop-shadow grounds the rose and needle on the dial.
            The photo itself is the NEW plain-dial render
            (compass-3d-no-rose.jpg uploaded by the user as
            compass-3d.jpg): brass case, plain dial with only
            the degree ring and the centre brass pin — no rose,
            no needle — so nothing is doubled. The photo is
            square on a dark background, so it sits inside a
            circular mask (rounded-full + overflow-hidden) with
            a soft radial edge fade, and the disc reads as a
            real brass object, not a pasted square. The menu
            buttons below stay FIXED on the disc's outer edge and
            never move. The warm glows above stay outside the
            disc (a radial glow is rotation-invariant and must
            not spin with the inner layer).
            PIVOT (measured, not guessed): the rose is a
            symmetric 8-pointed star, so its centre is its
            alpha-bbox centre — (800, 776) in the 1600px frame,
            i.e. 48.5% down the frame, not 50%: the dial centre
            sits slightly above the image centre. The rotating
            layer therefore uses transform-origin "50% 48.5%",
            so the rose turns around its own centre instead of
            wobbling around the image centre (verified by
            compositing the two images: the rose reaches the
            degree ring symmetrically on all four sides).
            FALLBACKS: the user uploads both images himself to
            public/images/ (binaries cannot be pushed by snapshot)
            — compass-3d.jpg and compass-inner-3d.png. Until the
            compass exists, the img's onError flips to the SVG
            armillary sphere (ArmillarySphere.tsx, idPrefix "menu")
            and the site never shows a broken image; the inner
            layer only renders with the photo, never over the
            fallback sphere. Until the inner PNG exists, its img's
            onError hides just that layer and the plain-dial
            compass shows on its own (it still looks fine).
            The intermediate compass-rose-3d.png and
            compass-needle-3d.png are NOT used on the site.
            TILTED PLACEMENT (3 Dec 2026 · user: "buat dia agak
            miring gitu penempatannya"): the whole disc wrapper is
            shifted slightly diagonally (up-right) and rotated -10deg
            — now that the case is static, the tilt is genuinely
            visible on the case itself (its ring and crown sit at a
            slant), not just a phase shift. The tilt lives on this
            wrapper, NOT on the spinning needle inside, so the
            needle still turns around the disc's own centre. */}
        <div
          className="absolute inset-0"
          style={{ transform: "translate(14px, -10px) rotate(-10deg)" }}
        >
          {compassOk ? (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden rounded-full"
                style={{
                  filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.8))",
                  maskImage:
                    "radial-gradient(circle at 50% 50%, #000 86%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at 50% 50%, #000 86%, transparent 98%)",
                }}
              >
                <img
                  src="/images/compass-3d.jpg"
                  alt=""
                  draggable={false}
                  onError={() => setCompassOk(false)}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* THE INNER LAYER: the 3D star rose + needle in ONE
                  transparent PNG (compass-inner-3d.png, 1600x1600
                  — the same size as the case image, so it overlays
                  exactly), turning slowly (120s/turn) around the
                  rose's own centre (transform-origin 50% 48.5%:
                  the dial centre sits slightly above the image
                  centre, measured from the rose's alpha bbox).
                  A subtle drop-shadow grounds the rose and needle
                  on the dial. If the PNG has not been uploaded
                  yet, onError hides just this layer and the
                  plain-dial compass shows on its own. */}
              {innerOk && (
                <div
                  aria-hidden="true"
                  className="needle-spin absolute inset-0"
                  style={{ transformOrigin: "50% 48.5%" }}
                >
                  <img
                    src="/images/compass-inner-3d.png"
                    alt=""
                    draggable={false}
                    onError={() => setInnerOk(false)}
                    className="h-full w-full object-cover"
                    style={{
                      filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.55))",
                    }}
                  />
                </div>
              )}
            </>
          ) : (
            <ArmillarySphere idPrefix="menu" />
          )}
        </div>

        {/* Menu buttons, FIXED in place, orbiting right on the
            compass's outer edge. Each button sits at its fixed
            orbit angle; unlike the old bring-to-centre wheel,
            nothing here rotates, so every button is always in the
            same place and always clickable. */}
        {MENU_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const wheelAngle = (i - MID) * STEP;
          return (
            <div
              key={item.id}
              className="absolute left-1/2 top-1/2 group"
              style={{
                transform: `translate(-50%, -50%) rotate(${wheelAngle}deg) translate(${RADIUS}px) rotate(${-wheelAngle}deg)`,
              }}
            >
              <button
                type="button"
                onClick={() => goTo(item.id)}
                aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
                aria-current={isActive ? "page" : undefined}
                title={PAGE_LABELS[item.id]}
                className={`pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  isActive
                    ? "sphere-btn-active border-[#B59E72] bg-[#0b0a09] shadow-lg shadow-black/30"
                    : "border-[#5c4928] bg-[#14100b] text-[#CFC6B4] shadow-md hover:border-[#B59E72]"
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${isActive ? "text-[#B59E72]" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {/* Page label, anchored to its own fixed button: a small
                  plaque immediately to the right of the circle, so
                  label and button are always together. It appears
                  ONLY on hover or keyboard focus (final polish,
                  3 Dec 2026): a permanently visible "Home" tag next
                  to the active button was visual noise competing
                  with the name. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0b0a09]/90 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#B59E72] shadow-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {PAGE_LABELS[item.id]}
              </span>
            </div>
          );
        })}
      </div>
    </nav>

    {/* Mobile game-home bar (below lg): a curved bottom arc like the
        reference mobile game home screen. Home sits in the middle,
        raised highest; the other pages bend down to the sides.
        Tapping an icon spins it once and switches to that page.
        The small armillary mark at the top-left of the bar spins on
        every tap and goes back to the Home page when tapped itself. */}
    <nav
      aria-label="Section menu"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#14100b]/95 backdrop-blur-md border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Smile-shaped curve the buttons sit on. */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-4 w-full h-7 text-[#5c4928]"
        viewBox="0 0 360 28"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M 4 24 Q 180 -16 356 24"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      {/* Armillary button: top-LEFT of the bar. It spins on every tap
          and goes back to the Home page when tapped itself. */}
      <button
        type="button"
        onClick={() => goTo("home")}
        aria-label="Back to Home page"
        title="Back to Home"
        className="absolute -top-5 left-3 w-10 h-10 rounded-full bg-[#0b0a09] border-2 border-[#5c4928] flex items-center justify-center shadow-md cursor-pointer overflow-hidden"
      >
        <svg
          key={tapKey}
          viewBox="0 0 24 24"
          className={`w-5 h-5 ${tappedId === "home" ? "game-tap-spin" : ""}`}
          aria-hidden="true"
          fill="none"
          stroke="#b59e72"
          strokeWidth="1.4"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" />
          <circle cx="12" cy="12" r="2" fill="#b59e72" stroke="none" />
        </svg>
      </button>
      <div className="flex items-end px-1 pt-4 pb-3">
        {MOBILE_ITEMS.map((item) => {
          // Mobile Home is the crown button in the centre of the arc,
          // like image 2 (a gold crown, not a house).
          const Icon = item.id === "home" ? Crown : item.icon;
          const isActive = currentPage === item.id;
          const isHome = item.id === "home";
          const isTapped = tappedId === item.id;
          return (
            <div
              key={item.id}
              className="flex-1 min-w-0 flex flex-col items-center gap-1"
              style={{ transform: `translateY(${item.arcY}px)` }}
            >
              <button
                type="button"
                onClick={() => goTo(item.id)}
                aria-label={`Go to ${PAGE_LABELS[item.id]} page`}
                aria-current={isActive ? "page" : undefined}
                title={PAGE_LABELS[item.id]}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${
                  isHome ? "w-14 h-14" : "w-11 h-11"
                } ${
                  isActive
                    ? "bg-[#0b0a09] border-[#B59E72] shadow-lg shadow-black/20"
                    : "bg-[#1c1712] border-[#5c4928] text-[#CFC6B4] shadow-md"
                }`}
              >
                <Icon
                  key={isTapped ? `${item.id}-${tapKey}` : item.id}
                  className={`${isHome ? "w-7 h-7" : "w-6 h-6"} ${
                    isActive ? "text-[#B59E72]" : ""
                  } ${isTapped ? "game-tap-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <span
                className={`whitespace-nowrap text-[9px] font-semibold leading-none tracking-tight ${
                  isActive ? "text-[#B59E72]" : "text-[#CFC6B4]"
                }`}
              >
                {PAGE_LABELS[item.id]}
              </span>
            </div>
          );
        })}
      </div>
    </nav>
    </>
  );
};
