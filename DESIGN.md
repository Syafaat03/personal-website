# DESIGN.md: Syafaat Portfolio

Design direction: a personal portfolio for a fresh-graduate AI / computer-vision
job seeker, in the user-chosen Canva editorial pastel style.
Design Read: a personal portfolio for a fresh graduate seeking AI / data roles,
in a Canva editorial pastel style, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Palette (R-29: 2 core pastels + 1 accent, neutrals free)
- Peach `#FDEBD7` is the primary section background, because it is the warmest
  pastel and matches the hero gradient, so the page reads as one warm page.
- Sky `#DCEAF7` is the second section background, because a cool pastel is
  needed to separate the forecasting / technical sections from the warm ones.
- Orange `#F08A2E` (text `#7C2D12` / `#92400E` where contrast requires it) is
  the single accent, because one accent keeps the page calm and every orange
  element (metric, link, motif) reads as "the important thing".
- Ink `#111111` on white is the text colour, because near-black on white is
  the highest-contrast, most readable pairing available.
- Leaf `#E9F1BE` appears only as a hover highlight, because a highlight must
  differ from section backgrounds or it is invisible. Lavender is retired.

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

## GameMenu (user request, 3 Dec 2026)
- Desktop navigation is a large HALF-GEAR WHEEL on the left, because
  the user said the rectangular left panel killed the game feel: the
  gear is the menu's background, its centre sits on the left screen
  edge so only its right half shows, and the menu buttons are
  attached to its teeth/rim.
- The wheel rotates to bring the clicked item to the centre/active
  position (gold ring + black fill), because a gear that turns when a
  menu is pressed is the game interaction the user asked for; items
  are 14 degrees apart on the wheel so the farthest item stays
  visible at the screen edge, and icons stay upright while the wheel
  turns (counter-rotated), because a tilted icon would be unreadable.
- Buttons are icon-only on the wheel and the active page's name is
  shown in a small plaque at the top-left, because labels beside the
  buttons would overlap the page content.
- Hidden below the lg breakpoint, because at phone/tablet widths the
  wheel would overlap the full-width content.
- Motion pause and prefers-reduced-motion make the page swap instant
  with no gear spin, because motion that cannot be stopped is
  unfinished (R-39).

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
