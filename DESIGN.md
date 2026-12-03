# DESIGN.md: Syafaat Portfolio

Design direction: a personal portfolio for a fresh-graduate AI / computer-vision
job seeker, in a dark cinematic game style (user-approved preview, 3 Dec 2026).
Design Read: a personal portfolio for a fresh graduate seeking AI / data roles,
in a dark cinematic game style, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

## Palette (R-29: 2 core darks + 1 accent, neutrals free)
- Deep navy-black `#070D1A` is the page background and `#101B31` / `#0D1526`
  are the panel backgrounds, because the approved game preview is dark
  and cinematic; sections alternate between the two darks for separation.
- Gold `#C9A227` (light `#F5D76E`) is the single accent, because one accent
  keeps the page calm and every gold element (gear, active ring, HUD chip)
  reads as "the important thing"; gold buttons use dark text, because
  light text on gold fails WCAG AA.
- Text `#EEF2F8` primary and `#C3CDDD` secondary on the dark panels, because
  both pairs pass WCAG AA at 4.5:1 (checked with the antislop-human checker).

## Typography (R-06)
- Fraunces (serif) for h1/h2 only, because a high-contrast editorial serif
  gives the page its Canva-template character and separates headings from body.
- Plus Jakarta Sans for body, nav and labels, because a clean geometric sans
  stays readable at small sizes next to large serif headings.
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

## Rendered game background artwork (Home only, 3 Dec 2026)
- The Home page uses rendered artwork as its background, because flat
  CSS is what made the dark theme feel plain: desktop
  `/images/game-bg-desktop.jpg` (huge 3D gold/black gear on the left,
  empty centre-right for the photo), mobile
  `/images/game-bg-mobile.jpg` (gold circuits, empty centre, arc near
  the bottom). Dark navy-black `#070D1A` sits behind both, so the page
  still looks right until the files are uploaded.
- The artwork files are binary and cannot be pushed by snapshot push
  (text only, like the photos before): the user uploads
  `game-bg-desktop.jpg` and `game-bg-mobile.jpg` himself to
  `public/images/` on GitHub, then redeploys. The artwork contains
  NO gear (regenerated without one, 3 Dec 2026): a JPG cannot move,
  and a static gear in the image would clash with the CSS gear. The
  JPG is only static scenery and lighting; the ONLY moving gear is
  the CSS/SVG half-gear wheel, which rotates in place behind the
  fixed menu buttons. On mobile the photo
  fills the lower 88dvh so the top strip of the artwork stays visible.

## HUD framing (game character-select, 3 Dec 2026)
- Thin gold HUD frames with corner brackets, a top HUD bar on Home
  ("CHARACTER SELECTION // CLASS: GRADUATE PROFILE", real class only,
  no fake date), gold divider lines, and a subtle circuit/grid texture
  on the dark page, because the reference images' HUD framing is what
  makes them read as a game screen rather than a dark website.
- Desktop Home has a CLASS PROFILE panel (GPA 3.81, PROJECTS 8,
  SPECIALTY "MACHINE LEARNING // DATA SYSTEMS", thesis IoU/Dice) and a
  gold name plate, because image 1 puts the character's class card
  beside him; the bottom action bar is [BACK] (previous page),
  [CONFIRM SELECTION] (opens Projects, his flagship work), and
  [SETTINGS] (toggles motion, a real action — a dead CUSTOMIZE button
  would be a dead control, R-26).
- Mobile Home has a GPA 3.81 plaque on the left and an AI Engineer
  plaque on the right, a name plate above the bottom arc, and a crown
  Home button in the centre of the arc, because image 2 does exactly
  that; the photo stays full-screen and draggable.
- The gear is a rendered 3D metallic gold/black image
  (`/images/gear-3d.jpg`, user-uploaded to `public/images/`, like the
  backgrounds) that rotates in place, because a flat CSS gear looked
  less impressive than a 3D one. The image is cropped circular so
  its dark navy-black background blends into the page and its square
  edges never show; if it is not uploaded yet, the SVG gear
  underneath stays visible, so the menu still works. The small
  spinning gear on the mobile bar uses the same image, with the Cog
  icon as its fallback.
- Deliberately left out: "Lv. 42", gem/coin counts, the fake date
  "2024.10.26", and "LOADING MODEL... 100%", because every one of
  them is a fabricated number or claim (R-17/R-36/R-38).

## Dark cinematic game theme (user-approved preview, 3 Dec 2026)
- The light pastel editorial theme is replaced by a dark cinematic game
  theme, because the user approved the dark preview and said the light
  version did not feel like a game: page `#070D1A`, panels `#101B31` /
  `#0D1526`, gold `#C9A227` / `#F5D76E` as the single accent, text
  `#EEF2F8` primary and `#C3CDDD` secondary. All pairs were re-checked
  with the antislop-human contrast checker and pass WCAG AA; gold
  buttons use dark `#111111` text, because light text on gold fails.
- The CV document inside ResumeModal stays a white paper sheet with
  black text, because a CV must read like a document, not a dark panel.
- HUD: a "GPA 3.81" gold chip sits in the desktop header, because the
  game preview's HUD is the quickest identity signal on every page;
  the Character Stats panel keeps factual stats only (no invented numbers).

## GameMenu: fixed buttons, rotating gear (user decision, 3 Dec 2026)
- The desktop gear now spins IN PLACE as a background when a menu is
  pressed (+180deg per navigation), while the menu buttons stay FIXED
  in their arc positions, because the user decided moving buttons are
  hard to chase and confusing to click; a spinning gear behind fixed
  buttons keeps the game feel with predictable navigation. The old
  bring-to-centre rotation and counter-rotation were removed.
- The active button keeps its gold ring + black fill and its label
  anchored to the button itself, because a label detached from its
  button was the bug fixed in the previous commit.
- Mobile bottom arc is unchanged (buttons were already fixed there);
  its small gear spins on every tap.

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
  for the gear to turn before the page moves; the small gear at the
  bar's top-right spins on every tap and scrolls to the top, so it has
  a real destination instead of being decoration.
- A mobile-only spacer below the contact section keeps the fixed bar
  from covering content, and the "Pause motion" button sits above the
  bar on mobile, because a fixed bar must not hide anything.
- No game content was added (no levels, gems, gacha, missions, or shop),
  because the reference's game systems are not this site's content.

## True page navigation (user request, 3 Dec 2026)
- Each menu click opens a NEW PAGE (Home, About, Projects, Skills,
  Experience, Education, Contact), because the user said scrolling down
  the same page felt boring and not like a game; only the selected page
  is rendered, with a fade/slide/scale transition after the gear spin.
- Hash routing (#/about, ...) with legacy #about mapping, because deep
  links, refresh, and the browser back button must land on the right page.
- The desktop menu is the half-gear wheel on the left (see GameMenu),
  because the user wanted the menu to be a real panel he uses, not a
  small floating arc; the top header's section links were removed for
  the same reason, and the content and header shift right by the
  wheel's visible half on lg screens.
- Menu buttons are bigger (56px desktop circles, 48px mobile, 64px Home),
  because the user asked for them to be bigger and easier to hit.
- Page changes focus the new page and scroll to top, because a new screen
  must announce itself to keyboard and screen-reader users.
- Pause motion / prefers-reduced-motion makes page swaps instant with no
  gear spin, because motion that cannot be stopped is unfinished (R-39).

## Desktop Home: character-select screen (user request, 3 Dec 2026)
- Desktop Home is a character-selection screen (Marvel roster
  reference): Syafaat's photo large on the right with a stats panel
  beside it and his name + degree as the character name plate,
  because the user wanted the desktop to use his character and stats
  like the mobile one; the gear wheel stays as the navigation and
  there is no portrait grid, because the gear is the menu he asked for.
- Stats are real counts and thesis metrics only (8 featured projects,
  3 experience roles, 10 credentials, 4 focus areas, lesion IoU
  0.4959, Dice 0.6630), because a stat that cannot be verified from
  his portfolio data is a fabricated claim (R-17/R-36); no GPA is
  shown, because its value is not in the records.

## Mobile Home: photo + name only (user request, 3 Dec 2026)
- The mobile first screen shows only the full-screen photo, his name
  + degree in a modest name plate below his feet, and two small
  factual chips beside him ("AI Engineer", "S.Kom · UNSRI"), because
  the user said the first screen felt too crowded and should read
  like a character-select name plate; bio, buttons, badge pill,
  "Open to opportunities", and social links were removed from that
  screen only (the content still lives on About/Contact, and
  Download CV stays in the top header).
- The photo stays draggable, because the user asked for a character
  that can be moved; the drag is off when motion is paused or
  reduced, because motion that cannot be stopped is unfinished (R-39).

## Desktop Home fits one screen, no scroll (user request, 3 Dec 2026)
- The desktop Home column is exactly 100dvh tall with overflow hidden and only pt-[84px] to clear the fixed navbar, because the old section padding (lg:pt-36 lg:pb-24) plus a min-h of calc(100dvh-72px) made the page ~168px taller than the viewport and cut the bottom action bar off below the fold; heading, photo (280px, 300px on xl), panel, gaps, and dividers were shrunk to fit the 1366x768 budget (~596px of content in 672px available).
