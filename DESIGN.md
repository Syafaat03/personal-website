# DESIGN.md: Syafaat Portfolio

Design direction: a personal portfolio for a fresh-graduate AI / computer-vision
job seeker, in a ROYAL CLASSIC style — Narnia / medieval archive (user-approved
pivot, 3 Dec 2026, supersedes the dark sci-fi game direction).
Design Read: a personal portfolio for a fresh graduate seeking AI / data roles,
in a Royal Classic archive style, dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.

## Palette (R-29: 2 core darks + 1 accent, neutrals free)
- Warm dark parchment `#0D0A07` is the page background and `#1C1712` /
  `#16120C` are the panel backgrounds, because the Royal Classic archive
  is warm dark slate/parchment, not cold navy; sections stay translucent
  over the parchment texture for separation.
- Antique gold `#C5A059` (muted bronze `#B8934A` for primary buttons) is
  the single accent, because one muted accent keeps the page calm and
  every gold element (compass, active ring, archive frames) reads as
  "the important thing"; gold buttons use dark text, because light text
  on gold fails WCAG AA.
- Text `#EEF2F8` primary and `#C3CDDD` secondary on the dark panels, because
  both pairs pass WCAG AA at 4.5:1 (checked with the antislop-human checker).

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
