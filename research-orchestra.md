# orchestra.ai design notes (24 Dec 2026)

Reference the user asked to follow for the whole Tasky site: https://orchestra.ai/

## Palette (measured)
- Ink (page dark, hero, final CTA card): #12191d
- Teal (circles, use-case cards, footer): #27576c
- Accent (primary button, highlighted circle): #19a9eb  -> Tasky keeps its own blue #168BFF in this role
- Cream (light page background): #fffdfa
- Card grey: #ccd3dd (solid) and rgba(204,211,221,0.6) for softer cards
- Light text on dark at 75% opacity for subheads; cream text on teal

## Type
- Timeless Grotesk, everything weight 400. Headings are NOT bold.
- h1 64px / 1.0 / -0.03em. Section h2 56px / 1.0 / -0.03em, smaller h2 48px.
- Subheads 20px / 28px at 75% opacity. Body 16px.
- Big display numbers (83%) in teal, ~200px.

## Components
- Nav: floating pill, 56px tall, radius full, padding 8 8 8 24, ~884px wide, centred. Transparent on dark hero (white text), light cream pill with hairline when over light sections. Right side: white pill "Log in" (40px) + blue pill "Talk to Orchestra" (40px, black text, 0 16px padding).
- Primary CTA pattern: blue pill + separate 40px circle with arrow, 4px apart.
- Tag pills: cream, 48px tall, 20px text, padding 12 16 ("01", "Gateway", "Cedar", "Case study").
- Cards: radius 24px, padding 28px, grey #ccd3dd/0.6; teal cards with cream text and white pill button + arrow circle.
- Dashed hairline connectors with small dots and arrow heads between heading and cards (rgba teal, 1px dashed).
- Accordion rows: number pill + name pill left, description centre, "+" circle right; open row shows bullet list (hairline dividers) left and illustration on grey panel right.
- Case-study row: tag pills, giant teal number + caption left, 10x10 dot grid middle (filled teal vs light), quote + attribution + teal "Learn more" pill right.
- Final CTA: ink rounded-24 card inside the cream page, centred h2 + button pair, teal semicircles rising along its bottom edge with one small cream circle.
- Footer: teal, 3 link columns, hairline, copyright row, giant cream wordmark cut off at the bottom.

## Motion
- Hero is pinned (455svh): frame 1 headline + buttons + "Scroll to explore" pill with big teal semicircles at the bottom; frame 2 the circles become a row, one turns accent blue, h2 "Every team is adding AI." with body; frame 3 "Spend on AI keeps growing." with big $ glyphs; then the dark hero shrinks into a rounded card and the cream page shows beneath; "How Orchestra works" fades in.
- Everything else: quiet fade/translate reveals, accordion expand, arrow buttons.
