# DESIGN.md: Syafaat Portfolio

Design direction: a personal portfolio for a fresh-graduate AI / computer-vision
job seeker, in a ROYAL CLASSIC style — Narnia / medieval archive (user-approved
pivot, 3 Dec 2026, supersedes the dark sci-fi game direction).
Design Read: a personal portfolio for a fresh graduate seeking AI / data roles,
in a Royal Classic archive style, dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.

## Palette (R-29: 2 core darks + 1 accent, neutrals free)
- Warm obsidian black `#0B0A09` is the page background (NOT navy — the
  last blue tint is gone), with a very dim warm centre glow `#1A1510`
  behind the 3D object, because a AAA medieval night is thick warm
  black with one dim warm light, not a flat dark blue.
- Pale / champagne gold `#B59E72` is the single accent for active text
  and icons, and aged bronze `#5C4928` is the thin border-line colour,
  because real old metal is dark with narrow pale highlights, not
  saturated bright yellow; gold buttons use dark `#1A1510` text, because
  light text on gold fails WCAG AA.
- Text `#F2EBDD` primary (warm off-white) and `#CFC6B4` secondary (warm
  grey) on the dark panels, because both pairs pass WCAG AA at 4.5:1
  (checked with the antislop-human checker) and neither carries the old
  blue-grey tint.

## Typography (R-06)
- Cinzel (classical carved-stone) for h1/h2 and section labels, because
  the Royal Classic archive needs carved-stone headings, not a game font.
- Cormorant Garamond for stat numbers, because a classical serif suits
  the archive's record panel.
- Montserrat (the Gotham-like body) for body, nav and labels, because a
  clean geometric sans stays readable at small sizes next to Cinzel.
- Uppercase wide-tracked labels are used only for section eyebrows, because
  eyebrows are the one place a small label must compete with a huge heading.

## Layout (R-05, RHYTHM 3)
- Projects are ordered most recent first, with DigiTanah (current ATR/BPN work) first, because a recruiter should see current work before older coursework.
- Sections vary on purpose: About keeps the asymmetric grid, Projects and
  Education are centred, Skills is stacked, Experience pairs its heading with
  a bordered side note, Contact is a centred peach footer.
- Cards vary by section, because identical cards make every section feel the
  same: About pillars are 20px rounded with round icon tiles, Skills cards
  are 16px rounded with bordered icon tiles, Education cards are 28px rounded
  with round icon tiles, project cards stay 24px rounded as the flagship shape.
- The hero is a rounded peach-gradient banner, because the gradient is the
  page's bookend and the hero is the one place it may be large.
- Mobile padding is smaller than desktop (`pb-16` vs `pb-32`), because
  desktop-scale whitespace wastes a phone screen; stagger and tilt apply on
  desktop only, because on a single column they read as uneven gaps.

## Motion (R-19, MOTION 2)
- Three reveal styles with distinct purposes: slide for headings (editorial
  entry), zoom for feature cards (matches their hover lift), fade for quiet
  lists (skills, timeline) that should not slide.
- Hero gradient drift and badge float are the only endless animations, and a
  "Pause motion" button stops them, because motion longer than 5 seconds must
  have a pause control.
- `prefers-reduced-motion` disables all motion, because the page must be
  usable without animation.

## Identity motif (R-20)
- The ContourMark (an irregular closed contour with a centre dot, from the
  thesis lesion-contour shape) appears next to section eyebrows, because it
  is Syafaat's own work made into a mark, and a portfolio needs one repeated
  gesture that is not the template's.

## Icons (R-04)
- Lucide icons are kept only where each icon matches its content (eye for
  vision, chart for forecasting, chip for systems), and icon tiles vary in
  shape per section, because one uniform icon look is the template tell.

## Accessibility (R-25, R-32, R-39)
- Eyebrow and badge text use `#7C2D12` on peach (8.05:1) and white (9.37:1),
  because the previous `#B45309` on peach failed WCAG AA at 4.31:1.
- All tap targets are at least 44px, because phone users must be able to hit
  every control.
- The CV modal traps focus and moves focus to its close button on open,
  because a modal that lets Tab escape into the background is unfinished.
- Every interactive element shows `cursor: pointer` from the base layer,
  because a clickable control that shows an arrow cursor lies about itself.

## Parchment background (Royal Classic, 3 Dec 2026 — supersedes the
rendered game-bg artwork)
- The main background on every page is a CSS parchment texture (dark
  parchment / black slate with faint antique-map contour rings at
  ~5% opacity and a dark vignette), because the sci-fi circuit lines
  and the game-bg JPGs belonged to the old direction; the JPGs are no
  longer referenced (files stay in the repo, unused). It is fixed,
  inset-0, cover, edge to edge, including under the header and the
  mobile arc menu. Content sections are translucent (/80) and a dark
  overlay sits over the texture (0.45 on Home, 0.80 on content pages)
  so text keeps WCAG AA contrast; warm dark #0D0A07 stays behind
  everything as the fallback.

## Archive framing (Royal Classic, 3 Dec 2026)
- Thin antique-gold frames with corner brackets, a top archive bar on
  Home ("ARCHIVES OF THE REALM · SCHOLAR & ENGINEER", real class only,
  no fake date, no "//" separators), gold divider lines, and the
  parchment texture on the dark page, because the archive framing is
  what makes the pages read as an old record, not a game screen.
- Desktop Home has an ATTRIBUTES & RECORD panel (GPA 3.81, PROJECTS 8,
  Discipline "ARTIFICIAL INTELLIGENCE & DATA SYSTEMS", thesis IoU/Dice)
  and a gold name plate, because the archive's record card belongs
  beside the portrait. The bottom name bar + action bar ([BACK],
  [CONFIRM SELECTION], [SETTINGS]) were deleted 3 Dec 2026 at the
  user's request ("ini hapus saja bkin penuh") and the grid was
  enlarged to fill the freed space instead; motion is toggled by the
  small icon in the top bar, and Projects is reached via the compass menu.
- Mobile Home has a GPA 3.81 plaque on the left and an AI Engineer
  plaque on the right, a name plate above the bottom arc, and a crown
  Home button in the centre of the arc; the photo stays full-screen
  and draggable.
- The portrait card is straight (no tilt), with a double hairline
  border in antique gold (#C5A059) and a dark vignette at its edges,
  because an archive portrait stands upright and blends into the
  parchment.
- The bottom name bar + action bar ([BACK], [CONFIRM SELECTION],
  [SETTINGS]) were deleted 3 Dec 2026 at the user's request ("ini
  hapus saja bkin penuh"), then the classic Action Bar was brought
  back the same day (deleting it left the bottom hanging and empty):
  a dim-gold divider with a diamond (◆) and PREVIOUS / ENTER
  ARCHIVES / NEXT buttons, because a bottom anchor is what makes
  the screen feel finished instead of floating.

## Royal Classic refinements (3 Dec 2026, user-approved, 4 fixes)
- Compass 3D: the compass rose now has a radial brass face (lit
  top, dark recesses), bevel highlight/shadow rings, a drop shadow,
  engraved dot and dashed rings, and a soft golden radial glow from
  its centre, because a thin flat line compass looked weightless
  next to the old 3D gear; the glow makes it read as a lit ancient
  artefact.
- Action Bar restored: a dim-gold divider with a diamond (◆) in the
  middle, then PREVIOUS (wraps to Contact from Home), ENTER
  ARCHIVES in full bronze gold (opens Projects, his flagship work),
  and NEXT (About from Home), because all three are real navigation
  and the empty bottom made the composition feel unfinished.
- Background depth: the parchment now has five ancient-map contour
  ring sets at 4-6% opacity at different centres and spacings, a
  warm ambient glow behind the photo card, and a warm vignette,
  because the plain black background felt too empty once the
  circuit lines were gone; the Home overlay was lightened to 0.40
  so the map shows through.
- Cinematic photo card: a strong black bottom-to-top gradient
  (95% to transparent) with a text shadow under the name, classic
  corner ornaments on all four corners, a thin gold inner glow and
  an inner hairline frame, because the name text collided with his
  black suit and the photo looked like a pasted rectangle instead
  of a legendary character card.
- Deliberately left out: "Lv. 42", gem/coin counts, the fake date
  "2024.10.26", and "LOADING MODEL... 100%", because every one of
  them is a fabricated number or claim (R-17/R-36/R-38).

## Royal Classic theme (user-approved pivot, 3 Dec 2026)
- The dark sci-fi game theme is replaced by Royal Classic, because the
  user asked for a Narnia / medieval archive instead: page `#0D0A07`,
  panels `#1C1712` / `#16120C`, antique gold `#C5A059` / muted bronze
  `#B8934A` as the single accent, text `#EEF2F8` primary and `#C3CDDD`
  secondary. All pairs were re-checked with the antislop-human contrast
  checker and pass WCAG AA; bronze buttons use dark `#111111` text,
  secondary buttons are transparent with a thin gold outline.
- The CV document inside ResumeModal stays a white paper sheet with
  black text, because a CV must read like a document, not a dark panel.
- The top bar keeps only the monogram/name, GitHub + LinkedIn icons,
  and the motion icon: the GPA badge and Download CV button were
  removed, because that info already lives in the main area.

## GameMenu: fixed buttons, slowly rotating compass (Royal Classic, 3 Dec 2026)
- The desktop menu is an ancient engraved compass rose / astrolabe in
  antique gold (CSS/SVG, no gear-3d.jpg image anymore), rotating very
  slowly in place (180s per turn) while the menu buttons stay FIXED
  in their arc positions, because the user decided moving buttons are
  hard to chase and confusing to click; a slow compass behind fixed
  buttons keeps the archive feel with predictable navigation.
- The active button keeps its antique-gold ring + black fill and its label
  anchored to the button itself, because a label detached from its
  button was the bug fixed in an earlier commit.
- Mobile bottom arc is unchanged (buttons were already fixed there);
  its small compass spins on every tap.

## Mobile game-home (user request, 3 Dec 2026)
- Below the lg breakpoint the desktop arc is replaced by a fixed bottom
  arc bar, because the user wanted the mobile view to feel like the game
  home screen he sent, with his own photo as the centre character.
- The hero photo fills the mobile screen edge-to-edge as the
  character, with only his name + degree as a name plate and two
  small factual chips (see "Mobile Home: photo + name only" below),
  because the reference puts its character in the centre of the
  screen and the user wanted the first screen uncrowded.
- The bottom bar bends into a smile-shaped curve with Home raised in the
  middle, because that is the reference layout and it keeps the thumb's
  home target biggest and easiest to reach.
- Tapping an icon spins it once and then scrolls, because the user asked
  for the compass to turn before the page moves; the small compass at the
  bar's top-left spins on every tap and goes back to Home, so it has
  a real destination instead of being decoration.
- A mobile-only spacer below the contact section keeps the fixed bar
  from covering content, and the motion toggle lives in the top bar,
  because a fixed bar must not hide anything.
- No game content was added (no levels, gems, gacha, missions, or shop),
  because the reference's game systems are not this site's content.

## True page navigation (user request, 3 Dec 2026)
- Each menu click opens a NEW PAGE (Home, About, Projects, Skills,
  Experience, Education, Contact), because the user said scrolling down
  the same page felt boring and not like a game; only the selected page
  is rendered, with a fade/slide/scale transition after the leave
  transition.
- Hash routing (#/about, ...) with legacy #about mapping, because deep
  links, refresh, and the browser back button must land on the right page.
- The desktop menu is the half-compass on the left (see GameMenu),
  because the user wanted the menu to be a real panel he uses, not a
  small floating arc; the top header's section links were removed for
  the same reason, and the content and header shift right by the
  wheel's visible half on lg screens.
- Menu buttons are bigger (56px desktop circles, 48px mobile, 64px Home),
  because the user asked for them to be bigger and easier to hit.
- Page changes focus the new page and scroll to top, because a new screen
  must announce itself to keyboard and screen-reader users.
- Pause motion / prefers-reduced-motion makes page swaps instant with no
  compass rotation, because motion that cannot be stopped is unfinished (R-39).

## Desktop Home: character-select screen (user request, 3 Dec 2026)
- Desktop Home is a character-selection screen (Marvel roster
  reference): Syafaat's photo large on the right with a stats panel
  beside it and his name + degree as the character name plate,
  because the user wanted the desktop to use his character and stats
  like the mobile one; the compass stays as the navigation and
  there is no portrait grid, because the compass is the menu he asked for.
- Stats are real counts and thesis metrics only (8 featured projects,
  3 experience roles, 10 credentials, 4 focus areas, GPA 3.81, lesion IoU
  0.4959, Dice 0.6630), because a stat that cannot be verified from
  his portfolio data is a fabricated claim (R-17/R-36).

## Mobile Home: photo + name only (user request, 3 Dec 2026)
- The mobile first screen shows only the full-screen photo, his name
  + degree in a modest name plate below his feet, and two small
  factual chips beside him ("AI Engineer", "S.Kom · UNSRI"), because
  the user said the first screen felt too crowded and should read
  like a character-select name plate; bio, buttons, badge pill,
  "Open to opportunities", and social links were removed from that
  screen only (the content still lives on About/Contact, and
  Download CV stays on the Home page as the hero button).
- The photo stays draggable, because the user asked for a character
  that can be moved; the drag is off when motion is paused or
  reduced, because motion that cannot be stopped is unfinished (R-39).

## Desktop Home fits one screen, no scroll (user request, 3 Dec 2026)
- The desktop Home column is exactly 100dvh tall with overflow hidden and only pt-[84px] to clear the fixed navbar, because the old section padding (lg:pt-36 lg:pb-24) plus a min-h of calc(100dvh-72px) made the page ~168px taller than the viewport; after the bottom name bar + action bar were deleted (3 Dec 2026, user request) the heading, photo (340px, 360px on xl), and panel (260px) were enlarged to fill the freed space and the full 1366x768 budget.

## AAA medieval: armillary sphere (3 Dec 2026, supersedes the compass)
- The left object is an Armillary Sphere, not a compass: tiered wet-forged
  brass rings turning independently on different axes around a glowing
  warm core, because a sphere has the mechanical complexity of the first
  gear with a royal-classic soul, and it fits an AI & Computer Systems
  profile (astronomy instruments are the old world's computers).
- Pure SVG/CSS, no Three.js and no new dependency: each ring group has its
  own gyro keyframe animation (in-plane rotation + scaleY flip, so a ring
  reads as turning on its own axis), because a 3D library would bloat the
  build and risk the snapshot-push flow for a decorative object.
- Wet forged metal (the user's Three.js values translated to CSS:
  roughness 0.16, clearcoat 1.0, clearcoatRoughness 0.1, envMapIntensity
  1.8): dark #2B2318 base, sharp pale-gold rim highlight (#FFF0D4) on the
  top-right edges only — 80% of the object sunk in wet dark black, 20% of
  the engraved edges reflecting a super-sharp white-gold line like a
  sword's edge — because even lighting and flat bright gold are what make
  a render read as cartoon.
- One sharp pale cold-gold light (#FFF0D4) from the sphere's top-right
  and almost no ambient light, because a single hard key light is what
  makes AAA metal look real; the glow is a tight radial gradient, the
  rest of the scene stays much darker.
- No divider line between the sphere and the page: the rings are open
  (no filled disc), the page lost its hud-frame box, and the sphere sinks
  into the dark space, because a vertical seam makes the screen read as
  an ordinary dashboard split in two. The nav buttons orbit fixed on
  the sphere's outer edge, because floating on the object's rim is more
  organic and luxurious than sitting in a panel.

## AAA medieval: wet panels, atmosphere (3 Dec 2026)
- `.wet-obsidian-panel` (user's CSS, adapted) on the ATTRIBUTES & RECORD
  panel and the photo card: linear-gradient(165deg, rgba(24,22,20,0.88),
  rgba(8,8,8,0.96)), sharp wet shine on the top edge only, absolute
  90-degree corners, 0 25px 50px black shadow, blur(12px), because wet
  black stone with one sharp top shine reads as expensive; border colours
  stay in Tailwind classes, because an unlayered rule would beat the
  layered utilities. The photo card keeps its corner ornaments on top
  of the wet panel (the double gold border was removed 3 Dec 2026).
- Atmosphere (Atmosphere.tsx): 26 gold dust motes (1-2px, 15-25% opacity)
  drifting around the sphere, 18 fine rain/dew particles falling slowly,
  two slow dark fog banks, because micro-particles in a shaft of light
  are what trick the eye into seeing a real room; all of it freezes when
  motion is paused or reduced.
- The photo card has a hover-only light-reflection glint sweeping across
  it (.photo-glint), because a single sheen crossing the portrait on
  hover is the AAA "legendary card" touch; it is off when motion is
  paused or reduced.

## Declutter & 3-column restructure (3 Dec 2026)
- Home is 3 columns now (was 4): LEFT orbit menu, CENTRE name + tagline only (no buttons at all — navigation already lives on the side), RIGHT photo + 4 selling stats. Because one quiet centre column reads as confident, not empty.
- The stats panel shows only GPA 3.81, Projects 8, Experience Roles 3, Credentials 10; IoU 0.4959 / Dice 0.6630 and the thesis note moved to the Projects page (ThesisPipelineVisualizer / ProjectsSection), because technical metrics belong where the thesis is explained.
- The photo lost its rigid double-gold box frame and inner hairline frame; only the small corner ornaments stay, as light accents, and the photo melts into the dark with a vignette and soft bottom fade. The repeated name plate on the photo is gone — the name appears once, in the centre heading.
- The HUD bar ("ARCHIVES OF THE REALM · SCHOLAR & ENGINEER") is deleted, because it was filler labelling what the visitor can already see.
- The orbit menu is 5 main icons (Home, About, Projects, Experience, Contact) at 22 degrees apart, because 7 crowded icons are harder to scan than 5 spaced ones; Skills and Education live as sub-tabs on the About page, and the #/skills and #/education routes still work.
- Background map contours halved to ~2-3% opacity and box borders softened (hud-panel 0.35, hud-frame 0.4, hud-divider 0.45), because quiet lines let the name, photo and numbers stand out.
- Download CV and Contact Me are off Home entirely: Download CV lives on the Contact page, Contact is reached via the orbit menu.

## Final polish: subtle orbit, blended photo, clearer hierarchy (3 Dec 2026)
- Orbit shrunk 25% (600px wrapper / 280px radius to 450px / 210px) and its centre pushed further past the left edge, because a 600px sphere crowded the name; content offset narrowed with it (lg:pl-72 to lg:pl-56) so the outermost curve clears the first letter of the name by 34px at lg (50px at xl). Layout choice: Subtle Orbital Arc (the orbit stays the navigation, just smaller and quieter).
- Rings are hairline now (~5px stroke at 0.25-0.35 opacity, glow dimmed with them), because a thick bright ring competes with the name for attention; a thin dim ring reads as an accent.
- Menu labels appear only on hover or keyboard focus (group-hover / group-focus-within), because a permanently visible "Home" tag next to the active button was visual noise.
- Photo blends into the canvas with a warm champagne colour grade (top) melting into shadow (bottom) plus a stronger vignette (transparent 45% to black 0.62) and a taller bottom fade, because a pasted-looking photo breaks the dark-gold scene; the frame stays frameless (wet-obsidian shadow only, corner ornaments as light accents).
- Name line-height loosened 1.05 to 1.18, because three tight Cinzel lines felt cramped; role subtitle is now text-xl semibold champagne while the description is text-sm muted grey, because a clear size/weight step is what makes the reading flow name, role, tagline.
- Attributes & Record panel stretches to the photo's height (self-stretch, content centred) and keeps one container padding from the right edge, because a shorter panel floating beside a tall photo looked unfinished; stat values use tabular-nums so 3.81, 8, 3, 10 align vertically.

## One wide card: photo + Attributes, cropped top (3 Dec 2026)
- The photo and the Attributes panel are ONE wide landscape card now (the user asked: apply the attributes card onto the photo card, or just make it one wide card): photo on the left (46%), the 4 stats on the right inside the same wet-obsidian frame, one hairline aged-bronze divider between them, corner ornaments on the card's corners. No separate photo frame, no separate panel frame, because two tall frames side by side read as empty rectangles.
- The photo window is landscape (aspect 15/14), which is what makes the top crop real: with the 3:4 studio photo (1792x2390, hair top at ~30% of the image, measured from the real file) that window cuts 30% of the image height, and object-position 50% 85% puts 25.5 points of the cut at the top, leaving only a small margin above his hair. The old 50% 68% could not do this, because the old tall portrait window showed the full image height, so there was nothing to crop.
- The card is vertically centred in the right column (grid items-center, column self-center) and does not stretch to full column height, because a landscape card must not be pulled tall again; Home still fits exactly 100dvh.

## Bust-up photo crop + staggered layout (3 Dec 2026)
- Photo window is now aspect 4/3 (was 15/14), object-position 50% 55%: with the 3:4 studio photo (hair top ~28%, face top 32.6%, sash 49-83%, medal ~72%, measured from the real file) the window shows 24-80% of the image — a small margin above his hair, face ~24% of the frame (was ~19%), chest, sash and medal fully visible, waist cropped: a real bust-up, because the face has to read bigger and bolder next to the stats.
- The prescribed object-position "center 20%" was NOT used as literal CSS: at 20% the window would sit at 6-76% of the image, leaving 31% of the frame as empty space above his head — the exact leftover the user asked to cut; 55% is the value that actually puts the window at 24-80%.
- No transparent PNG cut-out: no background-removal tool here, and binaries cannot be pushed by snapshot; instead the JPG keeps its background and blends via a bottom fade mask (mask-image linear-gradient to bottom, black 85%, transparent 100%) plus the vignette. The fade starts at 85% rather than the suggested 70% because the graduation medal sits at ~85% of the cropped window and a 70% fade would have washed it to ~50% opacity; only the waist below the medal dissolves.
- Colour grading on the photo: filter saturate(0.9) contrast(1.05) plus the existing warm champagne overlay, because slightly muted saturation and a touch more contrast make skin tones and the yellow sash sit in the gold-black palette without looking orange.
- Staggered layout: the name block is now the dominant focal point (name sized with clamp(2.75rem, 4.2vw, 4.5rem), up to 72px) with a small "PORTFOLIO · 2026" anchor label above it, and the photo + stats card is shifted up (-16px, -24px at xl) and slightly right so the composition runs on a gentle diagonal instead of a flat horizontal line; no CTA button was re-added in the centre (the user removed all centre action buttons — the label is the anchor, not a button). The card is more compact because the 4/3 photo window is shorter than the old 15/14 one; Home still fits exactly 100dvh.

## Seamless one-frame card: no boundary, no forced square (3 Dec 2026)
- The hairline aged-bronze divider (border-r) between the photo zone and the stats zone is gone, and the forced aspect-[4/3] photo window is gone too: the photo and the stats are one seamless unit inside the single outer card frame, with no line between them, because the user said they are one unit ("jangan ada batas karena mereka satu kesatuan, jangan paksa persegi, sesuaikan dengan ukuran foto").
- The photo's size now follows the card, not a forced ratio: its height is the card height (flex stretch, driven by the stats column) and its width is 46% of the card, capped at 360px so the crop window stays in range on very wide screens; the stats column is taller at 2xl (py-8) so the window stays wide enough there.
- Top crop, re-measured from the real studio photo (1792x2390: hair top ~33%, face top ~38%, medal ~74-82%): object-position is 50% 75% (50% 66% at 2xl) — at lg the window sits at about 29-90% of the image, at 2xl about 31-84%, so only a small margin sits above his hair and the medal stays fully visible at both sizes.
- The bottom fade no longer hides the medal: the mask now starts at 97% (was 85%), the old h-28 black gradient overlay is deleted, and the warm grade overlay no longer darkens toward the bottom — the medal sits low in the cropped window (about 78-94% of the window height), so any fade above it would wash it; only the last few pixels below the medal dissolve. Home still fits exactly 100dvh.

## Enlarged card, truly seamless (3 Dec 2026)
- The user said the card still looked like two cards joined and its size had not changed ("ini mah masih dua kartu yang digabung, terus ukurannya belum kamu ubah"). Diagnosis: the divider was gone, but the photo's dark studio background still ended in a hard vertical edge against the panel's wet-obsidian background, and the photo was capped at 360px so the card looked the same size.
- Seam removed two ways: the stats zone now has no background of its own (bg-transparent, inheriting the single card background), and the photo's right edge fades horizontally into the card (mask composite of a right-edge fade from 78% + the bottom fade, plus a gradient overlay) — one continuous surface, no hard vertical edge.
- Enlarged card, not a photo zoom (user clarification: "kartunya aja yang digedein"): the whole wide card is bigger — photo cap 360px -> 440px, stat numbers text-2xl -> text-3xl, stats padding py-4 -> py-6 (2xl:py-8 -> 2xl:py-10), row gaps space-y-3 -> space-y-5, grid gaps narrowed (gap-10 -> gap-8, xl:gap-14 -> xl:gap-10) so the card takes more width from the centre column. The photo scales with the card (object-fit cover, same 50% 75% / 50% 66% crop); it is not cropped/zoomed further. Home still fits exactly 100dvh.

## Portrait photo card + overlapping glass stats panel (3 Dec 2026)
- The wide landscape card is gone (user: portrait feels natural, the wide card felt like a banner). The photo is now a STANDALONE portrait card, about 4:5 (400px at lg / 440px at xl / 460px at 2xl), centred in the right column with breathing room on the right; it is taller than the centre text column (500/550/575px vs ~420px of name + role + tagline) and prominent, not aligned with it.
- The 4 stats (GPA 3.81, Projects 8, Experience Roles 3, Credentials 10) are a small glass card (translucent dark bg #14100C/55, backdrop-blur-md, rounded-2xl, thin gold border) CENTRED on the photo's bottom edge, straddling it 32px below with equal margins on both sides (left-1/2, -translate-x-1/2) — it hangs off no corner. It was first placed at the bottom-left corner, but the user corrected ("maksud saya itu posisinya"): hanging off the left made it lopsided against the photo, so it is centred and sits balanced and symmetrical under the photo. Not aligned but balanced, modern. Stats are a 2x2 grid of identical cells: value on its own line above the label, both left-aligned (Cormorant Garamond .font-stat, tabular-nums), equal column widths (grid-cols-2), equal gaps (gap-x-6, gap-y-4), labels forced to one line (whitespace-nowrap), equal p-5 padding on all four sides — so all four values and all four labels line up in their columns. Symmetry fix 3 Dec 2026 (user: "stats nya kok ga simetris"): the previous value + label on one baseline made the different value widths ("3.81" vs "8") push every label to a different x position. With the panel centred, the bottom-left corner ornament is clear of it again, so all four corner ornaments are back.
- No hard photo edges (user: "hapus tepi tegas foto"): the photo wrapper has no border and no frame — a four-sided edge-fade mask (top 2.5%, sides 3%, bottom 4%) melts the whole card into the dark background, so it never looks like a pasted rectangle. Corner ornaments stay on the unit's outer corners as light accents only.
- Top crop, re-measured from the real studio photo (1792x2390, hair top ~30%, face top ~33%, medal disc ~78-86%, sash x ~29-61%): a 4:5 window alone shows 93.75% of the image height, so it cannot crop the empty space above his head — the img is scaled 1.26x about its bottom centre (transform-origin 50% 100%, object-position 50% 100%), so the window shows 23.2-100% of the image: ~9% of the window above his hair, face large, medal fully visible at 70-82% of the window. The glass panel's top edge sits below the medal at every breakpoint (clearance ~20px at lg, ~29px at xl, ~34px at 2xl). Colour grade saturate(0.9) contrast(1.05) and the warm champagne overlay stay; staggered layout (card shifted up, slightly right) stays; Home still fits exactly 100dvh. Mobile Home untouched.

## 3D brass compass centrepiece + soft sphere background (3 Dec 2026)
- The user sent his antique brass compass photo and asked for a 3D version of it to replace the spinning thing (like the gear earlier), with the currently spinning thing becoming the background of the whole webpage, but soft.
- CENTREPIECE: the orbit menu centre is a 3D brass compass photo (compass-3d.jpg, clean render with no watermark, 1600x1600, top-down on a dark background) — menu buttons fixed on its outer edge as before. The square photo sits in a circular mask (rounded-full + overflow-hidden) with a soft radial edge fade (mask black 94% to transparent 99.5%, pushed late so the brass stays bright under the menu buttons — see the scale-up section below), so the disc reads as a real brass object, not a pasted square. The old SVG armillary sphere was extracted from GameMenu.tsx into a shared component (src/components/ArmillarySphere.tsx, with an idPrefix prop so the gradient IDs stay unique when the sphere renders twice on one page).
- FALLBACK: the user uploads compass-3d.jpg himself to public/images/ (binaries cannot be pushed by snapshot), so until it exists the img's onError flips the centrepiece to the SVG armillary sphere (idPrefix "menu") and the site never shows a broken image. The code references /images/compass-3d.jpg.
- BACKGROUND: the armillary sphere is now the soft full-page background (App.tsx): the same SVG, 150vmin centred on every page, 8% opacity, turning very slowly (300s per turn, sphere-bg-spin), inner gyro rings frozen (the whole disc turning is movement enough at this faintness), radial mask fading its edges into the obsidian (black 52% to transparent 72%). It sits above the readability overlay (same z-0, later in the DOM) so the overlay does not dim it further, below the Atmosphere (z-1) and the content (z-10). The warm obsidian theme (#0B0A09) and the faint antique-map contours in .parchment-bg stay underneath. Both new spins freeze under Pause motion and prefers-reduced-motion.
- Kept: portrait photo card 4:5 + centred glass stats panel, the 4 stats, tight top crop, medal fully visible, "PORTFOLIO · 2026" label, staggered diagonal layout, Home fits exactly 100dvh. Mobile Home untouched.
- ROTATION + TILT (3 Dec 2026 clarifications): the user first said the compass should spin like the gear ("muternya jangan terlalu kencang", then "harus terasa tapi tidak mengganggu dan dapat dinikmati"), so the speed was set to 120s per full turn — a calm, clearly perceptible drift, slow and relaxing, not a fast spin; 180s would be too slow to feel. The soft sphere background is even slower at 300s/turn. Placement is slightly tilted ("buat dia agak miring gitu penempatannya"): the whole disc wrapper is shifted diagonally (translate 14px, -10px) and rotated -10deg.
- ROSE + NEEDLE, ONE ROTATING LAYER (3 Dec 2026, final design — user: the rotating part is the multi-pointed star rose, not just the needle): the whole compass does NOT turn — like a real compass, the brass case stays STATIC (so the -10deg tilt is now genuinely visible on the case itself, its ring and crown sitting at a slant) and only the ROSE + NEEDLE inside turn, at 120s per turn (needle-spin in index.css). Both live in ONE 3D image layer: compass-inner-3d.png, a single 1600x1600 transparent PNG holding the 3D eight-pointed star rose with metallic highlights PLUS the 3D-rendered black needle lying diagonally across it, with a brass centre pin — background already removed, not a flat SVG drawing (user: "ga 3d dong"). The inner PNG is the same size as the case image, so it overlays exactly at the same size and position: the rose points reach the degree ring, the needle sits diagonally across it, and the brass pin sits exactly on the photo's own centre pin (verified by compositing the two images). (Note: the subtle CSS drop-shadow on the rose/needle layer mentioned in the original design was removed in round 7, 4 Dec 2026 — no black shadow around the compass or behind the nav icons.) The photo is the NEW plain-dial render (compass-3d-no-rose.jpg, uploaded by the user as public/images/compass-3d.jpg): brass case, plain dial with only the degree ring and the centre brass pin — no rose, no needle — so nothing is doubled. PIVOT (measured): the rose is a symmetric 8-pointed star, so its centre is its alpha-bbox centre — (800, 776) in the 1600px frame, i.e. 48.5% down — so the rotating layer uses transform-origin "50% 48.5%", and the rose turns around its own centre instead of wobbling around the image centre. Fallbacks: the user uploads BOTH images himself to public/images/ (binaries cannot be pushed by snapshot) — compass-3d.jpg and compass-inner-3d.png. Until the compass exists, the centrepiece falls back to the SVG armillary sphere; until the inner PNG exists, its onError hides just that layer and the plain-dial compass shows on its own (it still looks fine). The needle layer never renders over the fallback sphere. The intermediate compass-rose-3d.png and compass-needle-3d.png are NOT used on the site. The tilt lives on the wrapper, not on the rotating layer, so the layer still turns around the rose's own centre. Both spins freeze under Pause motion and prefers-reduced-motion.

## Compass image scaled up inside the disc, buttons on the brass (4 Dec 2026)
- REVERT: the 650px-disc enlargement (commit f75ea97f — disc 450 to 650px, buttons to 310px radius, Home hero padding lg:pl-36) was REVERTED in full by the user ("bukan gitu, batalkan semua perubahan tadi"). GameMenu.tsx, Hero.tsx, App.tsx and DESIGN.md were restored byte-identical to commit 9c5f8403 (450px disc, buttons at 210px radius, previous hero padding) before this fix.
- ROOT CAUSE of the black gap: the compass photo is square and the brass circle only occupies ~84% of its width, so inside the 450px circular mask the visible brass ended at ~189px radius while the menu buttons sit at 210px radius — a black ring of the photo's own dark background between the brass and the buttons. The compass was not too small; the photo inside it was.
- FIX (user: "kompasnya gedein aja biar menuhin gap hitam itu, jadinya menu itu ada di atas kompas, ngapain digeser lagi"): the compass IMAGE is scaled up inside the disc instead of enlarging the disc. Both image layers (case photo compass-3d.jpg and inner rose+needle compass-inner-3d.png) get transform scale(1.35) on the imgs themselves, so the brass radius becomes ~255px and fills the whole 450px disc, reaching well past the 210px buttons — the menu now sits ON TOP of bright brass. The buttons DO NOT MOVE (stay at 210px radius) and the hero padding does not change.
- ROUND 2 (4 Dec 2026, user on the preview: "ada gap hitam itu"): scale 1.2x was not enough — the buttons straddled the rim, half on brass, half hanging off into the dark halo. Two causes: the brass only just reached the buttons, and the radial edge fade (#000 86% → transparent 98%) was already dimming the brass exactly where the buttons sit (210px = 93% of the 225px disc radius). So the scale went 1.2x → 1.35x AND the fade was pushed later and shortened (#000 94% → transparent 99.5%): the brass stays bright under the buttons and only melts into the background at the very rim.
- ROUND 3 (4 Dec 2026, user: "masih ADA GAP. UDAH HAPUS AJA ITU HITAM-HITAM DI BAWAH KOMPAS BIAR GAPERLU DI ISI"): the black UNDER the compass is deleted, not filled. What read as a black patch pooling under the disc was the disc's own drop-shadow (0 18px 32px black, offset downward) plus the dark radial glow layer behind the disc (warm dim centre glow, rgba(26,21,16,0.5)). Both are removed: no drop-shadow on the disc, no dark glow behind it. The compass now sits cleanly on the page background — brass melts into the page at the rim, nothing black pooling beneath it. The pale cold-gold top-right light stays (it is light, not black). (Note: the small drop-shadow on the rose/needle layer mentioned here was later removed in round 7.)
- ROUND 4 (4 Dec 2026, user marked the exact spot with a yellow arrow on preview 3): the black he meant is the page space ABOVE the compass in the top-left corner (roughly y=0-315, x=0-230 at 1920x1080). The disc is therefore moved UP: it was vertically centred (centre y=540 at 1080px height) and now sits at the very top of the viewport (top: 0, centre y=225, disc spans y=0-450), so there is no black space above it. The orbit buttons move WITH the disc — same 210px radius and angles relative to the disc centre, NOT moved relative to the compass. Collision found in the first preview-4 screenshot: the disc covered the header logo ("S" badge and the start of "Syafaat Muhammad" hidden behind the brass). Fixed by pushing the desktop logo right (Navbar inner container lg:pl-60 = 240px, just past the disc's right edge at ≈225px); the right-side icons stay at the right edge. The top (Home) button lands at y≈79 (top edge ≈51px) and the bottom (Contact) button ends at y≈399, clear of the name block starting at y≈420.
- ROUND 5 (4 Dec 2026, user on preview 4: "itu menarik, coba agak diperbesar sedikit, kompas dan menu nya"): disc grows a touch, 450px → 500px (top edge still at y=0, centre y=250, spans y=0-500), and the menu buttons grow with it — 56px → 62px, orbit radius 210px → 230px — so they stay ON the brass near the rim, same angles relative to the disc centre, NOT moved relative to the compass. Measured clearances at 1920x1080: bottom (Contact) button centre y≈410 (bottom edge ≈441, but the name block starts at x≈290 while the button's right edge is ≈196, so no visual overlap); top (Home) button centre y≈90, clear of the header and horizontally clear of the logo (logo starts at 240px, button right edge ≈196px); the disc's right edge at header height is ≈136px, well clear of the logo at 240px, so Navbar lg:pl-60 needs no change. Image scale stays 1.35x, edge fade 94% → 99.5%, tilt -10deg, 120s rotation, pivot 50% / 48.5%.
- ROUND 6 (4 Dec 2026, user on preview 5: "COBA AGAK DIBESARIN LAGI supaya lebih ke notice"): one more step up, 500px → 580px (top edge still at y=0, centre y=290, spans y=0-580), buttons 62px → 70px (icons 27px → 30px), orbit radius 230px → 265px, so the compass + menu stand out more. Same angles relative to the disc centre, NOT moved relative to the compass. Measured clearances at 1920x1080 from the preview-6 screenshot (zoomed crop verified): bottom (Contact) button centre y≈474, right edge ≈226px vs the name block starting at x≈288 — ~62px horizontal clearance, no visual overlap; top (Home) button centre y≈106, top edge ≈71px, clear of the header and horizontally clear of the logo (button right edge ≈226px, logo starts at 240px); the disc's right edge at header height is ≈147px, well clear of the logo at 240px, so Navbar lg:pl-60 needs no change. Image scale stays 1.35x, edge fade 94% → 99.5%, tilt -10deg, 120s rotation, pivot 50% / 48.5%.
- The scale lives on the imgs, not on the animated div: the rotation animation owns the inner layer's transform, so scaling the div would be overwritten by the animation. The scale is centred, so rose/needle stay aligned with the dial and the pivot stays 50% / 48.5% (off by ~1px, no visible wobble). Disc size, tilt (-10deg), 120s rotation, soft sphere background, portrait photo card and glass stats panel are all unchanged.

## Compass smaller, tidier, layered (round 7, 4 Dec 2026)
- USER SPEC (4 points, exact): the live site at his 981px viewport (zoom 100% — correction 4 Dec 2026: the earlier "~110% zoom" claim was wrong, his zoom is 100%) collided the name with the buttons (the "S" of SYAFAAT hid behind the Projects button), and the black under the top-placed compass is empty page background. He wants the compass smaller and tidier — (1) shrink ~35-40% to a 440px disc, part off-screen left, right edge at x≈250-280px, vertically centred in the hero (top 50% + translateY(-50%)), opacity 0.85; (2) remove black overlay/vignette/shadow around the compass and behind the nav icons; (3) z-index: title, logo and nav icons above the compass, "S" never cut off; (4) icon arc follows the new size: uniform buttons, even spacing, still on the brass.
- (1) Disc 580px → 440px, wrapper left -180px (centre x=+40, right edge x=260), top 50% + translateY(-50%) so it is vertically centred in the hero instead of sitting at the top. Opacity 0.85 on the disc layer. At 1920x1080 the disc spans y≈320-760; at 1920x981 it spans y≈270-710 — it no longer reaches the header, so the logo is clear of it entirely.
- (2) Black removed: the drop-shadow on the rose/needle layer img is deleted (was drop-shadow(0 2px 6px rgba(0,0,0,0.55))); the buttons lose their solid near-black fills (bg-[#0b0a09] / bg-[#14100b]) and their box-shadows (Tailwind shadow-lg/shadow-md and the .sphere-btn-active ring-glow class) — buttons are now transparent with only the gold ring. Active: gold ring + translucent gold tint rgba(181,158,114,0.15); hover: translucent gold tint rgba(181,158,114,0.10). Kept: the pale cold-gold top-right light sheen (it is light, not black) and the 94% → 99.5% rim fade. The hover label plaque (bg-[#0b0a09]/90) is untouched — it appears only on hover/focus, offset to the right of its button, never behind an icon.
- (3) LAYERS SPLIT: the whole desktop nav used to be one z-40 layer above the hero content (z-10), which is why the compass could cover the name. Now the disc lives in its own fixed layer at z-[5] (below hero content z-10 and navbar z-40), while the buttons stay in the z-40 nav in a separate container with IDENTICAL geometry to the disc wrapper (440px, left -180px, top 50% + translateY(-50%)), so their orbit positions do not change at all — the split is purely a z-index split, not a move. Both layers render from GameMenu.tsx (which sits inside App's relative z-10 wrapper, so the fixed layers resolve inside that stacking context: disc z-5 < hero z-10 < navbar/buttons z-40).
- (4) Buttons 70px → 56px (icons 30px → 24px), orbit radius 265px → 185px, same 22° step and angles — uniform size, even spacing, still on the brass near the rim. Measured geometry: rightmost button (Projects, 0°) centre x=225, right edge ≈253; name starts at x≈272-290 — clear. At 981px viewport height the top (Home) button sits around y≈361, clear of the header logo (y≈20-60).
- Kept: 1.35x image scale, -10deg tilt, 120s rotation around the 50% / 48.5% pivot, soft Armillary Sphere full-page background, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed.

## Background filled in around the compass (round 8, 4 Dec 2026)
- USER CLARIFICATION (on the round-7 preview): "mksd saya itu hitamnya ilangin, isi aja background yang sama kek halaman utama" — remove the black; fill it with the SAME background as the main page. The black he means is the flat black void around and under the 440px disc: the left region above and below the disc rendered as plain flat black (measured luminance ~10-13, no visible texture), while the rest of the main page shows the warm obsidian background with faint antique-map contours, the soft sphere glow and gold dust.
- ROOT CAUSE (measured in preview-compass-small1-981.png): the background layers ARE full-page (fixed inset-0), so the left region was not missing the background — it was being blackened by it. The `.parchment-bg` corner vignette (transparent 55% → rgba(0,0,0,0.55) at the corners) darkened the top-left and bottom-left corners heavily, and the warm glows were concentrated at centre/right, so the corners read as a black hole. No black ring from the compass photo itself: a luminance profile across the disc rim at y=490 shows bright brass (lum 97-199) to x≈245, then the page background (~13-19) — the 1.35x scale + 94% → 99.5% fade already show brass right to the rim.
- FIX (index.css `.parchment-bg` only — same palette, no new colours, no new decoration, compass untouched): the corner vignette is softened a lot (transparent 62% → rgba(0,0,0,0.28) at the corners, was 55% → 0.55); the warm centre glow behind the compass is made a touch larger and warmer (ellipse 38% 55% → 46% 62% at 10% 50%, rgba(26,21,16,0.55) → 0.65) so its pool reaches above and below the disc; the bottom-left warm glow is lifted (rgba(120,90,40,0.05) → 0.08); the two left-centred contour ring sets are lifted slightly (0.02 → 0.028) so the old-map texture shows in the left region too. Nothing else changes: 440px disc, vertically centred, opacity 0.85, transparent buttons with gold rings (56px, 185px radius), disc z-[5] / buttons z-40, 1.35x scale, -10deg tilt, 120s rotation, 50% / 48.5% pivot. Mobile Home untouched. No content changed.
- ROUND 8 REDIRECT (4 Dec 2026, user, before the round-8 preview was screenshotted): "kompasnya buat di pojok kek tadi juga bagus" and "menunya jangan transparan, supaya kelihatan". So the disc goes BACK in the top-left corner (top-0, like rounds 4-6), NOT vertically centred — same 440px, centre x=+40, right edge x=260, opacity 0.85. The round-8 background fill still applies, so the black void under the corner-placed disc is filled with the same main-page background treatment. The menu buttons go back to SOLID fills (active bg-[#0b0a09], inactive bg-[#14100b], with shadows) so they read clearly against the brass — the round-7 transparent buttons were too faint on the bright dial. Same 56px size, 24px icons, 185px radius, same angles. At 981px height the disc spans y=0-440; the top (Home) button centre is y≈91 (top edge ≈63, horizontally clear of the logo which starts at x≈240) and the bottom (Contact) button stays clear of the name (starts x≈290).
- ROUND 8, HEADER BLUR (found while screenshotting the round-8 preview): the top ~84px of the corner-placed disc rendered as a brown blur band. Root cause: after the round-7 layer split the disc sits BELOW the header in z-order (z-[5] vs z-40), so the header's `backdrop-blur-md` (unscrolled variant, Navbar.tsx) smeared the disc top; in rounds 4-6 the disc lived inside the z-40 nav, painted above the header, so the blur never touched it. Fix: `lg:backdrop-blur-none` on the unscrolled header — no blur on desktop, where the disc sits in the corner. Mobile keeps the blur (the full-screen photo needs it for header readability); the scrolled variant (bg + blur + border) is unchanged.

## Background uniform full-screen + bronze buttons (round 9, 4 Dec 2026)
- USER (on the round-8 preview: "masih ada itu hitam2nya"): the black is STILL there — the round-8 fill barely moved anything (below-disc mean luminance ~15.5 vs ~24 centre). Then the user explained his own mental model: "pasang background penuh selayar, langsung taruh kompasnya di atas background itu, jadi gabakal ad hitam2" — lay the background down full-screen, then put the compass DIRECTLY on top of it, so there is no black. Guiding principle for this round: NO black layer between the full-screen background and the compass.
- LAYER AUDIT (the smoking gun): the background stack on Home was (1) root bg #0b0a09, (2) .parchment-bg (warm glow + contours + corner vignette), (3) a full-screen readability overlay bg-[#0b0a09]/40 on Home — a 40% BLACK layer over the whole background, muting the glow and contours by 40% (this is why round 8 barely showed), (4) sphere background 8% (above the overlay, not dimmed), (5) Atmosphere light fog/motes, (6) disc z-[5]. The overlay and the corner vignette (0.28 black at the corners, incl. the top-left where the compass sits) were the black between background and compass.
- FIX: (a) Home readability overlay REMOVED entirely on Home (bg-transparent; content pages keep /80) — the background now shows at full strength and the compass sits directly on it; text contrast still holds (background stays dark warm, brightest ~#2e241a, text stays cream). (b) Corner vignette in .parchment-bg REMOVED entirely (was softened to 0.28 in round 8, still darkening the corners). (c) Left warm glow strengthened a lot: ellipse 55% 78% at 10% 55%, #2e241a core at 0.8 (was 46% 62% at 10% 50%, #1a1510 at 0.65); bottom-left warm glow raised (rgba(120,90,40,0.08) → 0.18, larger ellipse); left contour rings raised to ~6% (was 0.028) plus a new ring set right behind the compass (10% 55%, 0.05). (d) Left fog bank in Atmosphere.tsx raised (0.045 → 0.08) — it is pale warm light, not dark. Same palette throughout, no new colours, no new decoration, no black overlays/vignettes anywhere near the compass.
- RIM FADE HAIRLINE: the disc mask fade goes 94% → 99.5% to #000 98% → transparent 100% (~4px) — the old ~12px band blended bright brass into the dark page and read as a dark ring around the compass. Bright brass now reaches the very rim and meets the page background directly. Image scale stays 1.35x (brass already covers the rim with ≥21px margin).
- BUTTONS BRONZE: the five solid BLACK button circles were the most prominent black on the compass itself — fills change from bg-[#0b0a09] / bg-[#14100b] to dark bronze bg-[#3a2f1e] (warm, clearly darker than the bright brass dial so icons stay readable, but NOT black). Gold ring kept; active keeps its gold ring. Buttons stay SOLID and clearly visible (user: "menunya jangan transparan, supaya kelihatan"), 56px, 185px radius, same angles.
- Kept: 440px disc in the top-left corner (top-0, centre x=+40, right edge x≈260, opacity 0.85), disc z-[5] / buttons z-40, -10deg tilt, 120s rotation, 50% / 48.5% pivot, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed.

## Compass straight, no tilt (round 10, 4 Dec 2026)
- USER (on the round-9 preview: "coba kalau kompasnya jangan dimiringkan"): try the compass WITHOUT the tilt.
- FIX (GameMenu.tsx only): the -10deg tilt + diagonal offset (translate(14px, -10px) rotate(-10deg)) on the compass image wrapper is removed ENTIRELY — both the rotate and the translate. The tilt and the offset were one "tilted placement" idea (3 Dec 2026); with the tilt gone the offset would have left the brass sitting off-centre from the buttons, so the case now sits straight/upright, centred exactly on the button orbit. The case image itself is unchanged (same compass-3d.jpg, same plain dial). The inner rose+needle layer KEEPS rotating at 120s/turn around the 50% / 48.5% pivot — only the static case tilt goes away; the rotation animation is untouched.
- Kept: 440px disc in the top-left corner (top-0, centre x=+40, right edge x≈260, opacity 0.85), bronze solid buttons 56px at 185px radius, disc z-[5] / buttons z-40, 1.35x image scale, rim fade hairline 98% → 100%, full-screen background with NO black readability overlay and NO corner vignette, warm glow + map contours, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed.

## Compass straight, no tilt — redirect: lighten blend + black-CSS audit (round 10, 4 Dec 2026)
- USER HYPOTHESIS (before the round-10 preview was shown): "apa jangan2 gegara file kompasnya tidak no bg" (maybe it's because the compass file is not transparent / has no transparent background) + "coba ini: .compass img { mix-blend-mode: lighten; }" + "Kalau hitamnya tetap ada, berarti itu bukan dari gambarnya, tapi dari CSS. Cek dan hapus box-shadow, filter: drop-shadow(...), atau overlay ::before/::after dengan radial-gradient / linear-gradient hitam di wrapper kompasnya."
- TRY THE USER'S FIX (GameMenu.tsx, case img only): the case photo compass-3d.jpg is a JPG, so its black background cannot be transparent — mix-blend-mode: lighten is applied to the case img only. Lighten keeps the brighter of the two pixels, so the photo's black drops out and the page background shows through, while the bright brass stays. NOT applied to the inner rose+needle PNG (already transparent; lighten on it would wash out its black needle). The needle is on the inner layer, so it stays solid — verified in the preview.
- CSS AUDIT (GameMenu.tsx, index.css, App.tsx, Atmosphere.tsx) for anything still painting black in/around the compass — file by file:
  - GameMenu.tsx REMOVED: button box-shadows — active `shadow-lg shadow-black/30` and inactive `shadow-md` (black shadows cast onto the brass dial); hover label plaque `shadow-lg` (bg-[#0b0a09]/90 kept — it is hover-only and needed so the gold label text stays readable). Buttons stay solid bronze bg-[#3a2f1e] with the gold ring.
  - GameMenu.tsx KEPT: pale cold-gold LIGHT radial sheen (light, not black); rim mask `#000 98% → transparent 100%` (a mask, not paint — #000 there means opaque); hover plaque bg (hover-only, readability).
  - App.tsx KEPT: sphere mask `#000 52% → transparent 72%` (a mask-image on the background sphere, fades it — does not paint black); root bg #0b0a09 (the page base colour itself); skip-link focus bg-black (keyboard-focus only, accessibility); Home overlay already transparent since round 9.
  - index.css KEPT: `.sphere-btn-active` gold glow (light, and unused by the current buttons); `.hud-frame::before/::after` gold corner borders (hud-frame is unused in components); `.wet-obsidian-panel` deep black shadow (class unused anywhere in components); `.card-lift` / `.btn-lift` hover shadows (other pages' cards, not the compass); `.nav-link::after` orange underline (not black, not compass); print styles (print only).
  - Atmosphere.tsx KEPT: pale warm light gradients only, no black.
  - Mobile nav (GameMenu.tsx bottom arc) untouched — its black fills/shadows are out of scope for this desktop compass audit.
- Kept: tilt removed entirely (no rotate, no translate), 440px disc in the top-left corner (top-0, centre x=+40, right edge x≈260, opacity 0.85), bronze solid buttons 56px at 185px radius, disc z-[5] / buttons z-40, 1.35x image scale, rim fade hairline 98% → 100%, full-screen background with NO black readability overlay and NO corner vignette, warm glow + map contours, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed.

## Two-layer compass: case blends, sheen + inner above it (round 11, 4 Dec 2026)
- USER (his own code, applied verbatim): the compass is SPLIT into two fixed layers. LAYER 1 (z-[5]) holds ONLY the case JPG, with `mixBlendMode: "lighten"` on the whole layer wrapper and opacity 0.85 moved from the wrapper onto the case img itself — the entire case layer blends directly into the page background. LAYER 2 (z-[6]) holds the sheen + the rotating inner rose+needle PNG, with NO blend and opacity 0.85 on its own wrapper — the sheen and inner layer sit ABOVE the case layer and are untouched by the blend.
- DIFFERENCES vs round 10: (1) lighten moves from the case IMG to the whole LAYER 1 wrapper, so the entire case layer blends into the page background. (2) Opacity 0.85 moves from the wrapper to the case IMG itself (layer 1); layer 2 keeps opacity 0.85 on its own wrapper. (3) The sheen (pale cold-gold radial-gradient, circle at 68% 26%) moves from layer 1 into layer 2 as its first child, below the needle-spin inner div — it used to sit UNDER the opaque case image in the single layer, so it was invisible; in layer 2 it finally lies ON TOP of the case, a soft light sheen over the brass. (4) The long inline round-by-round history comment in GameMenu.tsx is trimmed to a condensed engineering-facts block (pivot, scale, rim fade, fallbacks, tilt removal, blend) — the full history lives here in DESIGN.md.
- FALLBACKS PRESERVED: layer 1 keeps the compass-3d.jpg onError — if the JPG fails, the SVG armillary sphere (ArmillarySphere.tsx, idPrefix "menu") shows instead of the case. Layer 2 renders the inner PNG only when `compassOk && innerOk` (only with the photo, never over the fallback sphere); its onError hides just that layer. The tilt stays REMOVED (no rotate, no translate anywhere). The inner layer keeps rotating at 120s/turn around 50% / 48.5%.
- Kept: 440px disc geometry in both layers (left -180, top-0, centre x=+40, right edge x≈260), bronze solid buttons 56px at 185px radius (z-40, button shadows NOT restored), 1.35x image scale, rim fade hairline 98% → 100%, full-screen background with NO black readability overlay and NO corner vignette, warm glow + map contours, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed.

## Stacking-context fix + compass re-centring (round 12, 4 Dec 2026)
- USER'S DIAGNOSIS (verified in code): (1) the black / "small" compass survived rounds 9–11 because `<GameMenu>` was rendered INSIDE App.tsx's `relative z-10` content wrapper — a stacking context that isolated the case's `mix-blend-mode: lighten` from the page background, so lighten never reached it. (2) The compass photo is not centred in its box: the brass ring sits ~12px low, so there is a gap above and it is cut off below. (3) The rose PNG ball sits ~58px higher than the dial centre, so the original printed rose showed below it. (4) The PNG needle reaches ~493px, further than the dial glass (~460px), so it sweeps the bezel when rotating.
- FIX 1 — App.tsx: `<GameMenu ... />` moved OUT of `<div className="relative z-10 lg:pl-56">` to become a direct child of the root div, sibling of `<Atmosphere />`. ONLY the GameMenu element moved — everything else in that wrapper (Navbar, main, spacer) stays put. The root div is `relative` with NO z-index, so it creates no stacking context and the lighten blend on the case layer can finally reach the z-0 page background beneath it.
- FIX 2 — GameMenu.tsx Layer 1 (case JPG, `mixBlendMode: "lighten"` kept on the layer wrapper): case img style is now `transform: "translate(1.31%, -2.8%) scale(1.4)"`, opacity 0.85 (was `scale(1.35)` with no translate).
- FIX 3 — GameMenu.tsx Layer 2 (inner PNG): rotating div is now `transformOrigin: "51.05% 49.8%"` (was 50% / 48.5%) and the inner img style is now `transform: "translate(1.23%, 2.05%) scale(1.26)"` (was `scale(1.35)`).
- FIX 4 — `filter: contrast(...)`: checked GameMenu.tsx, index.css and App.tsx — no contrast() filter exists anywhere (only the word "contrast" in prose comments about text contrast), so there was nothing to remove and none was added.
- NEEDLE CLEARANCE: the user offers `translate(1.23%, 1.98%) scale(1.22)` on Layer 2 if the 1.26 scale still lets the needle tip touch the bezel — the preview round decides which one ships.
- Kept: 440px disc geometry (left -180, top-0, centre x=+40, right edge x≈260), two-layer structure (layer 1 z-[5] case with lighten, layer 2 z-[6] sheen + inner no blend, opacity 0.85), bronze solid buttons 56px at 185px radius (z-40, no shadows), rim fade hairline 98% → 100%, tilt REMOVED, inner rotation 120s/turn, full-screen background with NO black readability overlay and NO corner vignette, warm glow + map contours, portrait photo card, glass stats panel, typography, colours. Mobile Home untouched. No content changed. Fallbacks preserved (compass-3d.jpg onError → SVG sphere; inner PNG onError hides just that layer).

## About as compact item rows + header never covers the compass (round 13, 4 Dec 2026)
- USER (on the live About page screenshot, 1917x907, zoom 100%): make the About menu content (Education, Skills, etc.) as simple as possible, like items, so it needs NO scrolling — "kita buat sesimple mungkin seperti sebuah item sehingga tidak perlu di scroll". And fix the problem at the top of the web: "header yang tetiba muncul menutupi kompas" — the header that suddenly appears and covers the compass.
- ROOT CAUSE (header): Navbar.tsx switched the header to a solid bar when scrolled (scrollY > 20): `bg-[#16120c]/95 backdrop-blur-md border-b border-white/10 py-3`. The header is fixed z-40, the compass disc is z-[5], so the solid bar covered the top ~90px of the disc whenever the page was scrolled — and the backdrop-blur smeared it too.
- FIX (Navbar.tsx only): on DESKTOP (lg) the header NEVER gets a solid background, blur, or border — the scrolled branch now carries `lg:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:py-5` alongside the existing mobile solid bar, and the desktop vertical padding no longer jumps on scroll (lg:py-5 in both states). The logo and the icon buttons already carry their own background chips (bg-white/10, bg-[#16120c]/80), so they stay readable over the compass/background. MOBILE behaviour unchanged (mobile has no compass and needs the bar over the full-screen photo). Verified in preview: on the Projects page at scrollY=300 (1920x907) the header is transparent, the compass top (degree ring "001", brass loop) is fully visible, logo and icons readable. Tradeoff, noted honestly: page content scrolling under the transparent header can show through behind the header elements — moot on the About tabs, which no longer scroll at desktop sizes (see below).
- FIX (AboutSection.tsx, EducationSection.tsx, SkillsSection.tsx): the big cards are replaced by compact ITEM ROWS — one row per entry (small icon + title + issuer + badge chip + period right-aligned for Education; icon + category title + skills inline as chips for Skills; icon + title + one-line description for the 3 Profile pillars). Section headers slimmed (h2 text-5xl/6xl → text-3xl/4xl, intro text-base/lg → text-sm, tighter padding/margins: section pt-[88px] md:pt-[96px] pb-6, standalone Education/Skills headers hidden when embedded as About tabs). The 10 long Education `detail` paragraphs are DROPPED from the rows (generic text; the degree's GPA 3.81 already appears in the hero stats) — title, issuer, badge and period are all kept; every skill name is kept (first 3 per category still highlighted as core); pillar titles/descriptions unchanged. No data changed in portfolioData.ts. Same components render the standalone #/skills and #/education routes (embedded=false) — the compact rows apply there too, and the standalone Education page also fits 907px with no scroll.
- FIT (measured in preview, Playwright headless shell): Profile, Skills and Education tabs all have scrollHeight == clientHeight (NO vertical scrollbar) at BOTH 1920x907 (his viewport) and 1920x1080. First pass: Education overflowed 51px at 907px (scrollH 958), so rows went py-3 → py-2.5, gap-2 → gap-1.5, embedded pb-6 → pb-4 — after that all 10 rows fit with room to spare.
- KNOWN, NOT FIXED (user has not answered): the compass is dimmer on content pages than on Home — same dial patch measures mean luminance 65.1 on About vs 112.4 on Home (~58%), below-disc 15.3 vs 36.5. Cause: on content pages App.tsx paints an 80% black overlay (bg-[#0b0a09]/80, vs transparent on Home) and the section backgrounds (bg-[#191410]/80 etc.) sit in the z-10 wrapper above the z-[5] disc, so the disc's lighten blend blends against a much darker backdrop. Reported only, per the task.
- Kept: Royal Classic palette, tab behaviour, 440px compass disc, two-layer compass, bronze buttons, typography, colours. Content unchanged apart from the dropped Education detail paragraphs (see above). Mobile layout not broken (rows wrap; header bar kept on mobile).

## About as compact boxes, dense and to the point (round 14, 4 Dec 2026)
- USER (on the round-13 preview): "kok manjang gituu sih, buat kotak2 ajaa gapapa tapi informasi dibuat padat dan to the point, nnti tema nya kita tentukan" — the full-width rows stretch too long across the screen; make them BOXES instead (cards/grid is fine), but keep the information DENSE and TO THE POINT. The visual theme will be decided later — do NOT redesign the theme now; the current Royal Classic palette (champagne #B59E72, warm dark) stays as the placeholder.
- FIX (EducationSection.tsx): the 10 full-width rows become a grid of compact BOXES — 5 columns x 2 rows on desktop (xl:grid-cols-5, lg:grid-cols-3, sm:grid-cols-2, 1 column on mobile). Each box is dense: icon + badge chip on the top row, title (max 2 lines, line-clamp-2), issuer, period pinned to the bottom (mt-auto). Small padding (p-3), ~150px tall. Detail paragraphs stay dropped (round 13).
- FIX (SkillsSection.tsx): the 5 full-width rows become compact BOXES in a 3-column grid (3 + 2 rows; md:grid-cols-2, 1 column on mobile) — icon + category title, skills inline below as small chips (every skill name kept, first 3 per category still highlighted as core).
- FIX (AboutSection.tsx): the 3 Profile pillars go back to compact BOXES in a 3-column grid (icon + title + one-line description, text unchanged), small padding (p-4).
- Kept from round 13: slim section headers (h2 text-3xl/4xl, intro text-sm, tight padding/margins), tabs behaviour, standalone headers hidden when embedded, transparent desktop header (Navbar.tsx untouched — already correct), all items present with correct text, no data changes in portfolioData.ts, no invented data. Boxes are COMPACT (~120-170px tall), not the ~350px tall cards from before the round-13 slimming.
- FIT (to verify in preview): the whole tab content (header + tabs + all boxes) must fit in ONE viewport with NO vertical scrollbar at BOTH 1920x907 (his viewport) and 1920x1080.

## Skills as a game inventory (round 15, 4 Dec 2026)
- USER (game-UI theme, decided 4 Dec 2026 from his dark-fantasy reference strip — faction select / character select / customizing / HUD / inventory / enhancement / world map / shop): Skills = Inventory. Work order: Skills, Experience, Projects (biggest, two stages), About, Education, Contact. Shared game elements: ornamental title dividers, gold-bordered parchment panels, ornamental corners, subtle embers in the background (already global via Atmosphere.tsx), gold hover glow, game-menu-like page transitions. Do NOT change: compass + GameMenu layer, brown-black + gold palette, serif titles / sans body, hash routing + pages.ts, portfolioData content (presentation only), readability (large high-contrast main text), animations (compass + hover only), mobile stacks to one column.
- FIX (SkillsSection.tsx, replaces the round-14 boxes): an inventory panel — gold-bordered parchment panel with 4 ornamental corner brackets and an "✦ INVENTORY ✦" divider header. Category TABS across the top (one per category, with a real skill count; only the ACTIVE category's slots show, so the page still fits one screen with no scroll). SLOT GRID below — one square-ish slot per skill (max-w 1120px, centred; 7 columns on xl, 5 on lg, 4 on sm, 3 on mobile; ~132–140px tall): Cinzel glyph = first letter of the skill name, skill name below (max 2 lines, line-clamp-2). HOVER TOOLTIP above the slot (also on keyboard focus): skill name + category + tier + "Core skill" for the first 3.
- RARITY BORDERS — visual tier from the EXISTING list order, explicitly NOT a proficiency claim (no proficiency data exists in portfolioData.ts): rank 1 in each category = gold (#D4AF6A border, #E8C97A glyph), rank 2 = purple (#A78BFA), rank 3 = blue (#60A5FA), all remaining skills = green (#4ADE80). A legend line at the panel bottom states the mapping plainly ("Gold = 1st · Purple = 2nd · Blue = 3rd · Green = the rest — order in the list, not a proficiency rating"). Hover keeps the rarity border and adds a gold glow (box-shadow 0 0 18px rgba(181,158,114,0.45)) + slight lift. Every skill name kept; first 3 per category still distinguished as core (via the borders + the tooltip's "Core skill" line).
- Kept: slim section headers (h2 text-3xl/4xl, intro text-sm; standalone header hidden when embedded as an About tab), tab behaviour, transparent desktop header (Navbar.tsx untouched), all items present with correct text, no data changes in portfolioData.ts, no invented data or stats. Same component renders the standalone #/skills route and the About tab.
- FIT (to verify in preview): the active category's slot grid must fit in ONE viewport with NO vertical scrollbar at BOTH 1920x907 (his viewport) and 1920x1080. Largest category is Machine Learning & Data (14 skills = 2 rows of 7).

## Skills inventory fixes: real icons, meaningful rarity, aligned grid, no seam (round 16, 4 Dec 2026)
- USER (on the round-15 preview, 4 precise items): (1) "Ikon huruf kurang membedakan. Tiga slot berisi 'I' (Image Segmentation, Classification, Processing) dan dua 'O', jadi sulit dibedakan sekilas. Pakai ikon sungguhan: logo resmi untuk Python, PyTorch, TensorFlow, OpenCV, dan ikon lucide untuk konsep (segmentasi, klasifikasi, deteksi)." (2) "Warna rarity belum bermakna. Legenda bilang warna hanya urutan di list, jadi hampir semua slot hijau dan tidak ada informasi. Lebih kuat kalau emas dipakai untuk skill inti yang memang andalanmu (YOLOv11, SAM 2/3, Python, PyTorch), bukan urutan." (3) "Grid tidak sejajar dengan tab. Tab rata kiri di x≈340, sedangkan grid mulai di x≈512 (terpusat). Buat grid rata kiri dengan tab, atau pusatkan keduanya." (4) "Ada seam di background. Area konten punya warna sedikit lebih terang dari halaman, dengan tepi di x≈224 (kiri) dan y≈720 (bawah). Kelihatan sebagai kotak. Hapus background di wrapper lg:pl-56 atau pindahkan ke layer fixed yang menutup seluruh viewport."
- FIX 1 — REAL ICONS (SkillsSection.tsx + new src/components/BrandLogos.tsx): the Cinzel first-letter glyph is REMOVED entirely. Official brand logos for Python (#3776AB), PyTorch (#EE4C2C), TensorFlow (#FF6F00), OpenCV (#5C3EE8) are embedded as inline SVG path data from Simple Icons (CC0 1.0, public domain; path data copied out of the simple-icons npm package in a temp copy only — simple-icons is NOT a project dependency, nothing was added to package.json) and rendered in their official brand colours. Every other skill gets a lucide icon (lucide-react, already installed) in the tier colour. No two skills in the SAME category share an icon. Per-skill icon mapping (50 skills):
  - AI & Computer Vision (13): Python = Python logo, Deep Learning = Brain, Computer Vision = Eye, YOLOv11-seg = Crosshair, SAM 2 = MousePointerClick, SAM 3 = WandSparkles, Object Detection = ScanSearch, Image Segmentation = Slice, Image Classification = Tags, Image Processing = Image, PyTorch = PyTorch logo, TensorFlow = TensorFlow logo, OpenCV = OpenCV logo. (The three "I" skills are now Slice / Tags / Image; the two "O" skills are ScanSearch / OpenCV logo.)
  - Machine Learning & Data (14): Machine Learning = Bot, Feature Engineering = SlidersHorizontal, XGBoost = Trees, Random Forest = TreePine, CatBoost = Cat, ARIMA = ChartLine, Holt-Winters = Waves, Data Analysis = Table, Time Series Forecasting = TrendingUp, Scikit-learn = FlaskConical, Pandas = Sheet, NumPy = Sigma, Statsmodels = Calculator, Data Visualization = ChartPie.
  - Systems, Networking & IoT (11): Computer Networking = Network, Routing & Switching = Route, VLAN = Split, Wireless Networking = Wifi, Network Troubleshooting = Wrench, IT Support = LifeBuoy, Hardware Troubleshooting = CircuitBoard, ESP32 = Cpu, MQTT / HTTP = Radio, ThingsBoard = LayoutDashboard, Linux = Terminal.
  - Web & Software (6): JavaScript = Braces, Firebase = Flame, Firebase Authentication = KeyRound, Web Application Development = AppWindow, Application Logic = Workflow, Deployment = Rocket.
  - Professional Skills (6): Team Leadership = Crown, Team Collaboration = Handshake, Research Methodology = Microscope, Experimental Analysis = Beaker, Data-Driven Problem Solving = Lightbulb, Technical Presentation = Presentation.
- FIX 2 — MEANINGFUL RARITY (SkillsSection.tsx, tierFor): tiers now describe the skill TYPE, verifiable from the data — NOT a proficiency claim (no proficiency data exists). Gold = Flagship, exactly the 5 the user named: Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3. Purple = Core: the existing first-3-per-category "core" flag, excluding the gold ones (14 skills: Deep Learning, Computer Vision; Machine Learning, Feature Engineering, XGBoost; Computer Networking, Routing & Switching, VLAN; JavaScript, Firebase, Firebase Authentication; Team Leadership, Team Collaboration, Research Methodology). Blue = Tool: named tools & frameworks (14 skills: TensorFlow, OpenCV; Random Forest, CatBoost, ARIMA, Holt-Winters, Scikit-learn, Pandas, NumPy, Statsmodels; ESP32, MQTT / HTTP, ThingsBoard, Linux). Green = Concept: concepts, methods & practices, incl. soft skills (17 skills: Object Detection, Image Segmentation, Image Classification, Image Processing; Data Analysis, Time Series Forecasting, Data Visualization; Wireless Networking, Network Troubleshooting, IT Support, Hardware Troubleshooting; Web Application Development, Application Logic, Deployment; Experimental Analysis, Data-Driven Problem Solving, Technical Presentation). Counts: 5 gold + 14 purple + 14 blue + 17 green = 50. The tooltip shows the tier NAME (Flagship / Core / Tool / Concept), never "Tier I/II/III/IV", and the legend line states the meaning in those words ("Gold = Flagship (Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3) · Purple = Core · Blue = Tool · Green = Concept — tiers describe the skill type, not a proficiency rating"). The "Core skill" line is kept in the tooltip for the first 3 per category.
- FIX 3 — GRID ALIGNMENT (SkillsSection.tsx): the old `max-w-[1120px] mx-auto` on the slot grid is removed — the grid now spans the panel's full width, so its left edge coincides with the tab row's left edge (both sit in the panel's px-4/sm:px-5 padding). Left-aligned, not centred. Measured x positions to be verified in the preview.
- FIX 4 — BACKGROUND SEAM (App.tsx + SkillsSection.tsx): the seam's mechanism — the fixed 80% black overlay (bg-[#0b0a09]/80 on content pages) plus the Skills section's own bg-[#1c1712]/80 made the content area a lighter box whose left edge sat at x≈224 (the lg:pl-56 wrapper's left edge) and whose bottom edge sat at y≈720 (the section's bottom edge). BOTH are removed: App.tsx's overlay is now bg-transparent on EVERY page (was transparent on Home since round 9, /80 on content pages), and SkillsSection.tsx's standalone section no longer carries bg-[#1c1712]/80. This also resolves the known content-page compass dimming (dial 65.1 on About vs 112.4 on Home, ~58%) — the disc's lighten blend now meets the same full-strength background as on Home, so its luminance should rise toward Home's value. Text contrast still holds without the overlay (cream on dark warm, brightest ~#2e241a; panels keep their own backgrounds). If a future page ever struggles for contrast, add background to that page's own panel — never a full-screen layer again. NOTE: other sections (About, Education) still carry their own bg-[#191410]/80-style section backgrounds — their seams are their own rounds' work, not this one; only the App.tsx overlay removal affects them (their compasses brighten too).
- FIX 5 — TOOLTIP (SkillsSection.tsx, minor, same page): first-row slots used to float the tooltip ABOVE the slot, covering the category tab row. A small useGridCols hook (matchMedia for the grid's 3/4/5/7-column breakpoints) marks first-row slots, and those drop the tooltip BELOW the slot instead; other rows keep it above. Tooltip still shows on hover AND keyboard focus.
- Kept: category tabs with counts, one category visible at a time, all 50 skill names, slim section header, ornamental divider + gold-bordered parchment panel + corner brackets, Royal Classic palette, serif titles / sans body, hash routing + pages.ts untouched, portfolioData.ts untouched (presentation only), compass + GameMenu untouched, animations compass + hover only, mobile stacks to one column, no-scroll fit at both heights.
- FIT (to verify in preview): the active category's slot grid must fit in ONE viewport with NO vertical scrollbar at BOTH 1920x907 (his viewport) and 1920x1080; grid left edge = tab left edge (report both x values); no luminance step near x≈224 or y≈720; compass disc luminance on Skills reported vs Home (~112.4).

## Skills inventory narrower: panel too wide sideways (round 17, 4 Dec 2026)
- USER (on the round-16 preview): "terlalu melebar kesamping gasi" — the inventory panel stretched too wide horizontally, spanning nearly the whole 1920px screen. Make it clearly NARROWER, like a compact game inventory panel, not a full-width strip. He then sent his EXACT spec (recorded in MEMORY.md): panel ±1500px on a 1920 screen, title/description stuck left, right side empty, slots big 200×140 rectangles.
- FIX (SkillsSection.tsx only, user's exact spec): panel wrapper `max-w-[1120px]`, left-aligned at x≈341. Grid `className="grid gap-2.5 justify-start"` with `gridTemplateColumns: "repeat(auto-fill, 132px)"` (implemented as the equivalent Tailwind responsive classes `grid-cols-[repeat(auto-fill,minmax(88px,1fr))] sm:grid-cols-[repeat(auto-fill,132px)]` so the mobile switch needs no extra stylesheet or !important). Each slot `aspect-square w-[132px]` — SQUARE 132px slots (no longer 200×140 rectangles); in a 1120px panel that fits ~7 per row (7×132 + 6×10 gap = 984px + panel padding), so the second row no longer leaves a big empty space. Mobile: `minmax(88px, 1fr)` tracks, slots `w-full` there, giving 3–4 full columns. Title "Skills & Competencies" + intro and the panel sit in a shared `max-w-[1120px]` container starting at x≈341, left-aligned in the same column (the header carries the same px-4 sm:px-5 as the panel so the title text lines up with the tab row / slot grid). The 5 category tabs (~1350px total) do NOT fit in a 1120px panel — they WRAP to a second row inside the panel (flex-wrap); the panel is never stretched to fit them and the tab labels are never shortened. Slot content unchanged: icon + name inside the 132px square (name may wrap to 2 lines). The useGridCols hook now MEASURES the real computed grid tracks (getComputedStyle) instead of matchMedia breakpoints, because the auto-fill column count depends on the panel width, not the viewport — first-row tooltips still drop below the slot.
- Kept from round 16 exactly: real icons (official logos Python/PyTorch/TensorFlow/OpenCV in BrandLogos.tsx, lucide for concepts), tier mapping (Gold = Flagship: Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3; Purple = Core; Blue = Tool; Green = Concept), legend wording, hover tooltip behaviour, ornamental divider + gold-bordered parchment panel + corner brackets, slim section header. App.tsx, BrandLogos.tsx, Navbar, GameMenu, pages.ts, portfolioData.ts untouched. NOTE for later rounds: Experience and Projects will use max-w-[1120px] too, for site-wide consistency — do NOT change those pages yet.
- FIT (to verify in preview): the whole tab content must still fit in ONE viewport with NO vertical scrollbar at BOTH 1920x907 (his viewport) and 1920x1080 (2 rows of 132px squares now, so height is fine). Panel width to be measured in the preview (target 1120px); tab left edge = grid left edge ≈ 341. Mobile: panel + tabs + slots stack sensibly (3–4 full columns), no horizontal overflow.

## Skills inventory round 18: header/panel alignment, one-row tabs, fixed info panel (4 Dec 2026)
- USER (on the round-17 preview, 3 items): (1) "Header dan panel tidak sejajar. Judul, 'EXPERTISE', dan deskripsi mulai di x=340, sedangkan panel mulai di x=320, jadi selisih 20px. Letakkan header dan panel di satu wrapper yang sama dan hapus padding tambahan di header" — his exact snippet: `<div className="w-full max-w-[1070px]">` containing the header (divider, EXPERTISE, title, description, no px/ml of its own) + the inventory panel. (2) "Tab pecah jadi dua baris. Setelah panel dipersempit, 'Web & Software' dan 'Professional Skills' turun ke baris kedua. Pendekkan label dan rapatkan huruf, jadi muat satu baris" — his exact map TAB_SHORT (AI & Computer Vision → "AI & Vision", Machine Learning & Data → "ML & Data", Systems, Networking & IoT → "Systems & IoT", Web & Software → "Web & Software", Professional Skills → "Professional") and tab class tracking-[0.12em] px-3.5 (was ~0.2em); long names kept in aria-label for screen readers. "Dengan max-w-[1070px], panel pas membungkus 7 slot per baris (7×132 + gap = ±984px) dan sisa kosong di kanan (±95px) hilang." (3) "Satu lagi: panel info tetap di bawah grid belum kelihatan di screenshot. Kalau memang belum dipasang, tooltip melayang akan menutupi slot lagi saat hover."
- FIX 1 — ALIGNMENT (SkillsSection.tsx): the shared wrapper is now `w-full max-w-[1070px]` (was 1120px) and the header div lost its `px-4 sm:px-5` — the title/EXPERTISE/description now start at the SAME x as the panel's left edge (to be measured in the preview).
- FIX 2 — ONE-ROW TABS (SkillsSection.tsx): TAB_SHORT map + tracking-[0.12em] px-3.5, aria-label keeps the long category name; counts (13 / 14 / 11 / 6 / 6) and active-tab styling kept.
- FIX 3 — FIXED INFO PANEL (SkillsSection.tsx): it was NOT installed (only the legend line was below the grid). Added: a fixed info panel directly below the slot grid, inside the inventory panel, above the legend — icon, skill name, category · tier name, "Core skill" badge when core. Default = the first skill of the active category (never empty); updates on hover, keyboard focus, and click/tap; resets to the category's first skill on tab switch. The selected slot keeps the gold glow so grid and panel agree. The FLOATING TOOLTIP is REMOVED entirely (useGridCols hook deleted with it) — nothing covers slots on hover anymore.
- Kept from round 16/17: 132px square slots (aspect-square w-[132px], repeat(auto-fill, 132px), gap-2.5, justify-start), mobile minmax(88px, 1fr), real icons (official logos Python/PyTorch/TensorFlow/OpenCV, lucide for concepts), tier mapping (Gold = Flagship: Python, PyTorch, YOLOv11-seg, SAM 2, SAM 3; Purple = Core; Blue = Tool; Green = Concept), legend wording, ornamental divider + gold-bordered parchment panel + corner brackets, slim section header, no-scroll fit at both heights. App.tsx, BrandLogos.tsx, Navbar, GameMenu, pages.ts, portfolioData.ts untouched. Experience and Projects will get max-w-[1070px] in their own rounds (site-wide consistency).
- FIT (to verify in preview): title x == panel x; all 5 tabs on ONE row inside the 1070px panel; info panel visible below the grid, updates on hover, NO floating tooltip; panel width 1070px (report the remaining right gap honestly); no vertical scrollbar at 1920x907 and 1920x1080, including the 14-skill ML tab.

## Experience quest log: user's own component installed as-is (round 20, 4 Dec 2026)
- USER built the Experience quest-log component himself and uploaded his file (workspace/user/files/ExperienceSection.tsx, 210 lines). It was INSTALLED AS-IS into src/components/ExperienceSection.tsx (verified byte-identical with diff — no code edits), replacing the old 86-line timeline version. Do NOT rewrite his component.
- His design: quest log (HUD 2 style) — left vertical tablist of the 3 roles (role + institution + period, Briefcase icon, gold 3px left bar on the active role, roving tabindex with ArrowUp/Down/Left/Right navigation), right detail panel (role, institution, Active/Completed pill, period + location, Contributions bullets, Toolkit chips), gold "✦ QUEST LOG ✦" divider, `.hud-frame` panel, `.hud-divider`, `page-enter` 0.3s animation on role change, `motion-reduce` disables it. Header + panel share one `w-full max-w-[1026px]` wrapper (same column as Skills, site-wide consistency). Default active role = experiences[0] (ATR/BPN, "2026 – Present" → Active pill); AI-MCoE and Tirta Musi show Completed. Status pill logic: `/present/i.test(period)`.
- CSS check: all classes his component uses already exist in src/index.css — `.font-display` (line 66), `.hud-frame` (line 168, incl. ::before/::after corner ornaments), `.hud-divider` (line 197), `@keyframes page-enter` (line 301). No CSS work was needed.
- TIRTA MUSI DATA FIX (approved by the user with "ya", 4 Dec 2026): exp-2 bullets 1–2 in src/data/portfolioData.ts rewritten to the correct customer/reconnection/new-connections forecasting scope (bullet 3 unchanged, no other data touched):
  - Bullet 1: "Forecasted monthly customer count, permanent reconnections, and new connections for a municipal water utility from 12 months of operational data (Jan–Dec 2024)."
  - Bullet 2: "Compared ARIMA(1,1,1) and Holt-Winters on held-out data: ARIMA best for customer count (MAE 5.59) and reconnections (MAE 1.71); Holt-Winters best for new connections (MAE 8.91)."
  - Bullet 3 (unchanged): "Assisted internal IT teams with network troubleshooting, hardware maintenance, and workstation system integrity checks."
- FIT (to verify in preview): quest-log layout (list left, detail right, gold line on active role); default ATR/BPN Active, AI-MCoE Completed; Tirta Musi detail shows the corrected bullets; header + panel in the max-w-[1026px] column left-aligned like Skills; no vertical scrollbar at 1920x907 and 1920x1080 (report scrollHeight vs innerHeight honestly — if it overflows, say so with the amount, do not redesign unasked); all 3 roles present; brass compass, transparent header, no seam; mobile stacks to one column, no horizontal overflow.

## PageShell: one shared wrapper for ALL pages (round 21, 4 Dec 2026)
- USER (on the round-20 preview): the empty right side exists because content was capped at max-w-[1026px] left-aligned while the content area on a 1920 screen is ±1500px wide — ±570px empty on the right. His solution: ONE shared wrapper for all pages. He built PageShell.tsx himself and a new ExperienceSection that already uses it. Both files were uploaded (workspace/user/files/PageShell.tsx, workspace/user/files/ExperienceSection-03f38265.tsx); syntax passes esbuild but they had not run in this project yet.
- PageShell (installed AS-IS, verified byte-identical with diff — no edits): outer `<div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">`, inner `<div className="mx-auto w-full max-w-[1280px]">{children}</div>`. Outer px-24 at xl + centred 1280px inner means the leftover space splits evenly left/right in the content area (content area starts at x=224, the lg:pl-56 wrapper): at 1920px the column runs x≈432 → x≈1712, ~208px empty on each side.
- ExperienceSection (installed AS-IS from ExperienceSection-03f38265.tsx, verified byte-identical with diff — no edits): replaces the round-20 version. Same quest log, plus the detail is now TWO columns on wide screens: Contributions left, Toolkit in a 230px right rail (`xl:grid-cols-[minmax(0,1fr)_230px]`, `xl:border-l xl:border-white/10 xl:pl-6`), so the extra width is filled with content, not stretched. Section vertical padding (pt-24 md:pt-28 pb-16 md:pb-32) is his, unchanged — the round-20 padding question (overflow +64 to +122px at 907px from bottom padding) is SUPERSEDED by this migration; re-measured in this round, not redesigned unasked.
- MIGRATION (wrapper only — no content or layout redesign): each page's old wrapper is replaced with `<PageShell>`; max-w-[1026px] and the `px-5 sm:px-10 lg:px-16 xl:px-24` padding are removed from each page (they now live in PageShell). Section vertical padding (pt/pb on `<section>`) kept. Files changed: SkillsSection.tsx, ProjectsSection.tsx, AboutSection.tsx, EducationSection.tsx, ContactSection.tsx (+ new PageShell.tsx, replaced ExperienceSection.tsx).
- NESTED-WRAPPER RULE — SkillsSection and EducationSection render BOTH standalone (routes #/skills, #/education) AND embedded as tabs inside AboutSection. PageShell appears ONLY in their standalone branch: each file has a small module-level shell helper (SkillsShell / EducationShell) that renders `<PageShell>` standalone and a plain `w-full` div when embedded — AboutSection's PageShell provides the wrapper, so there is no double PageShell and no double padding. The old max-w-[1026px] wrapper is gone in BOTH branches of SkillsSection, so the embedded Skills tab also gets 8 columns, matching standalone. Verify in the preview that the About tabs' content (Profile / Skills / Education) all starts at the same left edge.
- Skills grid: NO change — `repeat(auto-fill, 132px)` automatically becomes 8 columns at 1280px inner width (8×132 + 7×10 gap = 1126px + panel padding), as the user said. Tabs still one row (short labels, round 18), info panel still below the grid, tiers/icons unchanged.
- Contact: the old outer div carried `text-center`; PageShell has none, so Contact wraps its content in an inner `<div className="text-center">` inside PageShell — the centred header stays centred. Footer (flex justify-between) now spans the 1280px column instead of the full content width.
- NOT touched: Hero.tsx / Home, App.tsx, GameMenu.tsx / compass, Navbar.tsx, pages.ts, portfolioData.ts (the round-20 Tirta Musi bullet fix stays as-is), BrandLogos.tsx. No page's content was redesigned — wrapper migration only. The Skills round-19 push and the Experience padding question from round 20 are both SUPERSEDED by this migration — they are not pushed separately.
- FIT (to verify in preview): every page's content in a 1280px max-w column CENTRED in the content area (report measured left/right edges per page — empty space must split evenly, not pile up on the right); no double padding/nesting in the About Skills tab (left edge matches Profile and Education tabs); Skills grid 8 columns per row at 1280px, tabs one row, info panel visible; Experience detail two columns on desktop (Contributions left, Toolkit 230px right rail with left border); scroll measurements at 1920×907 for Experience and Skills (report scrollHeight vs innerHeight honestly); all content present on every page; brass compass, transparent header, no seam; mobile Experience stacks to one column, no horizontal overflow.

## PageShell refined: no mx-auto, max-w-[1360px], left-aligned (round 22, 4 Dec 2026)
- USER (on the round-21 preview): he edited PageShell himself and uploaded the new file (workspace/user/files/PageShell-7d40ce1c.tsx). The ONLY change vs round 21: the inner div lost `mx-auto` and widened to `max-w-[1360px]`:
  `<div className="w-full max-w-[1360px]">{children}</div>`
  His expected geometry at 1920px: content starts at x=320 again (near the compass, as Skills was), ends at ±1680, remaining empty space on the right only ±240px (was ±570px before PageShell). The panel is slightly wider, so Skills gets 9 slot columns and the Experience detail is a bit roomier.
- FIX (PageShell.tsx only, installed AS-IS, verified byte-identical with diff — no edits): the round-21 migration stays exactly as-is; only PageShell's inner div changes. No other file touched — not SkillsSection, ExperienceSection, About, Education, Projects, Contact, App.tsx, Navbar, GameMenu, pages.ts, portfolioData.ts, BrandLogos.tsx.
- FIT (verified in preview, measured): content left edge x=320, right edge x=1680, width exactly 1360px on every page; remaining empty space on the right 1920−1680 = 240px, as the user predicted. Skills grid is 9 columns per row at 1360px (13 slots = 9+4), tabs still one row, info panel visible ("Python — Core skill — AI & Computer Vision · Flagship"). Experience detail still two columns (Contributions left, Toolkit 230px right rail with left border), roomier than round 21. Scroll at 1920x907: Skills 907=907 (no scroll, both heights); About Profile 907=907; Projects scrolls (scrollH 1410) as before — never a one-screen page; Experience ATR/BPN 926 (+19px, unchanged from round 21 — the residual comes from the section's own bottom padding pb-32 in the user's file, not from cut-off content; the panel ends fully visible at ~y=775). All content present (3 roles, 13/13 skills, 8/8 project cards, 3 About pillars); brass compass, transparent header, no seam; shellCount=1 on every page (no double nesting).
- The round-21 push approval is SUPERSEDED by this refinement — the round-21 set is not pushed separately.

## Round 23: six fixes from the live site (4 Dec 2026)
- CONTEXT: the user deployed 6b33588c and sent 7 live screenshots (workspace/user/media_library/image/Screenshot_2026-12-04_142*.png + the game-UI reference strip image-7aa791ed.png). Six fixes, in order. Game-theme direction stands: Skills = Inventory, Experience = HUD 2 quest log (both already done — the style reference for the new pages: left-aligned header with ✦ divider + small label + title + description, then a hud-frame panel titled "✦ XXX ✦", all in PageShell left-aligned max-w-[1360px]).
- ITEM 1 — SEAM / BLACK BOXES (all pages): only ONE global background is allowed (.parchment-bg + the fixed sphere/atmosphere layers). Removed every section-level background: About bg-[#191410]/80, Projects bg-[#1c1712]/80, Education bg-[#16120c]/80, Contact bg-[#191410]/80 (Skills and Experience had none). Removed the no-op bg-transparent fixed overlay div from App.tsx (its round-16 comment stays as history). Component panels/cards (hud-frame, slots, boxes) KEEP their backgrounds. Navbar mobile bar and GameMenu buttons keep theirs (components, not page wrappers). VERIFIED by pixel measurement (PIL on the preview PNGs): across the x≈224 sidebar boundary the luminance step is ~0.2 below the compass (was the pasted-block edge); the only big steps at y=120/300 are the compass disc edge itself (by design); the panel-free right margin (x 1720–1900) is flat top-to-bottom (luminance 12–18, max 20px step ~3) on every page — the old About block ends (x≈277, y≈571/811) and the Contact footer block are gone.
- ITEM 2 — ABOUT → CHARACTER SELECT: the Profile/Skills/Education tabs are REMOVED entirely (they duplicated the standalone #/skills and #/education pages). About = profile only. Layout: LEFT portrait card (/images/syafaat_photo.jpg, same studio portrait as Hero, 4:5, edge-fade); RIGHT a "✦ CHARACTER ✦" stat panel (semantic <dl>, label left / value right: Role "AI & Computer Vision | Computer Systems Graduate" from hero.role, Fokus "AI, Computer Vision & Data" from hero.tags, Kampus "Universitas Sriwijaya (UNSRI)" from edu-1 issuer, GPA "3.81" from edu-1 detail, Status "Open for opportunities" from the site's Contact copy) + a "✦ LORE ✦" parchment panel with about.paragraph verbatim; below, the 3 focus slots (AI & Computer Vision, Data & Machine Learning, Systems & Software — titles/descriptions/icons unchanged). Same left-aligned header + PageShell. AboutSection no longer imports or renders SkillsSection or EducationSection. Consequence: the `embedded` prop/branch was removed from SkillsSection (standalone-only, always PageShell) and from EducationSection (standalone-only) — pages.ts routes #/skills and #/education are untouched and still render their standalone sections.
- ITEM 3 — SKILLS ×0.9 (real sizes, never CSS zoom): slots 132px → 120px (measured exactly 120×120 in preview), grid `repeat(auto-fill, minmax(120px, 1fr))` desktop / minmax(80px, 1fr) mobile (3 columns), tabs/padding/fonts/info panel all ×0.9 (tabs min-h 44→40, panel px-4→3.5, title text-3xl/4xl→27px/32px, etc.). At 1360px the grid computes 10 columns per row (13 skills = 10+3). Tabs still one row, info panel visible ("Python — Core skill — AI & Computer Vision · Flagship"). Fits 907=907 and 1080=1080, no scroll.
- ITEM 4 — PROJECTS → WORLD MAP + ENHANCEMENT (full rewrite, data-driven): old centred header + tilted/staggered cards + 8 hand-written detail panels are GONE. Left-aligned header like the other pages. STAGE 1: all 8 projects from portfolioData.featuredProjects rendered by .map() as map-style cards (number, badge, title, subtitle, one type icon: cv_pipeline→Crosshair, time_series→ChartLine, iot_embedded→Cpu, web_app→AppWindow, ml_classification→Brain, networking→Network), gold hover glow, no tilt/offset. Thesis (id "project-01", LEGENDARY_ID constant — not array position or title) gets a gold legendary frame (border-2 #D4AF6A, gold-tinted bg, "★ Legendary" badge). STAGE 2: clicking a card replaces the list inside the same hud-frame panel ("✦ ENHANCEMENT ✦"): Back button, title + badge + subtitle, three big slots Problem / Approach / Result (verbatim from the data fields), Technologies as small icon slots (generic Wrench icon, real technology names), keyMetrics as a compact stat row, "Visit Web App" link when project.link exists (DigiTanah, Tirta Musi, TaskToDo). Back returns to the list and returns focus to the card; focus moves into the detail on open. ROUND 23 verification fix: the detail used to call scrollIntoView, which slid the header description under the FIXED transparent navbar (text overlapped the brand) — it now does window.scrollTo({top: 0}) on open, since the detail is a new screen. List scrolls (scrollH 1168 at 907) and detail scrolls (1183) — by design, not one-screen pages.
- ITEM 5 — EXPERIENCE, NO SCROLL: sizes tightened (section pt/pb, header, panel p-4, quest buttons p-2.5, bullets 13px, chips smaller) — no content changed or truncated. VERIFIED: scrollHeight == innerHeight at 1920×900 AND 1920×1080 for ALL 3 roles (ATR/BPN, AI-MCoE, Tirta Musi). Two-column detail + 230px Toolkit rail kept. ROUND 23 verification fix: the first no-scroll pass cut section padding to pt-4, which put the divider + "Experience" label UNDER the fixed navbar (~72px), overlapping the brand — restored to pt-[88px] md:pt-[96px] like the other pages; the page still fits 900px (section ~667px < 828px page-view floor), divider now at y=96.
- ITEM 6 — CONTACT → SELECT FACTION: the centred generic card is GONE. 3 big faction cards (grid lg:grid-cols-3, stacked on mobile): Email (emblem + syafaatbaturaja@gmail.com + "Send a message directly to my inbox.", Copy email button + gold Mail button), LinkedIn (in/syafaat-muhammad, link to linkedin.com/in/syafaat-muhammad), GitHub (Syafaat03, link to github.com/Syafaat03) — each with icon emblem, gold hover/focus glow. Email card is a <div> with a copy <button> + separate Mail link (not a nested button — invalid HTML). Download CV is now the MAIN full-width gold button below the cards (same onOpenResume prop). Footer is ONE line (copyright + "Back to Top ↑"), no own dark block, no border-t. Left-aligned header. ROUND 23 verification fix: the old pb-32 bottom padding pushed the page 20px past 907px (scrollH 927) — now pt-[88px] md:pt-[96px] pb-6 like About/Skills; 907=907 and 1080=1080.
- FILES CHANGED (working copy, local only — NOT pushed): src/components/AboutSection.tsx (rewrite), src/components/SkillsSection.tsx (×0.9 + embedded removed), src/components/ProjectsSection.tsx (rewrite), src/components/ExperienceSection.tsx (tighten + pt fix), src/components/ContactSection.tsx (rewrite + pb fix), src/components/EducationSection.tsx (section bg + embedded branch removed), src/App.tsx (bg-transparent overlay div removed). NOT touched: pages.ts, portfolioData.ts (no data changes), PageShell.tsx, GameMenu.tsx / compass, Navbar.tsx, Hero.tsx, BrandLogos.tsx, index.css.
- BUILD + PREVIEW (verified): npx tsc --noEmit exit 0; npm run build exit 0 (temp copy, node_modules reused from the round-13 temp copy). Previews in ~/workspace/preview-r23-*.png (About/Skills/Projects list + thesis detail/Experience/Contact at 907/900/1080, About + Contact mobile 390×844). Brass compass on every shot; header transparent; mobile stacks to one column with no horizontal overflow (scrollW == innerW == 390).
- FIT (to verify in preview): (1) no pasted dark block / no brightness step at the sidebar boundary / footer has no own dark block, on EVERY page; (2) About has no tabs, portrait + stat panel + lore + 3 focus slots; (3) Skills slots measure 120px, 10 columns/row; (4) Projects list is map cards with no tilt + left header, thesis has the legendary gold frame, detail shows Problem/Approach/Result + Technologies + Back; (5) Experience scrollHeight == innerHeight at 900 and 1080 for all 3 roles; (6) Contact shows 3 faction cards + Download CV as the main button + one-line footer.
