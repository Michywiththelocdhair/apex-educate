# Apex Educate style guide

Use this guide whenever you build or change a public page. It has three parts: the shared basics every page uses, a library of section patterns, and a plan that gives each page its own layout. The members' area isn't covered.

## 1. Shared basics

**Feel.** Bold and warm, not bland: deep navy and solid sea-glass blocks, large PT Serif Caption headings with one italic accent phrase, and colour photos of Rachel and the people she works with. Updated December 2026 to match the "Home: bolder direction" board on the design canvas, and the book site and app.

**Colours** (CSS variables in `globals.css`)

| Name | Hex | Use |
|---|---|---|
| White | #ffffff | Default page background |
| Mist | #eef4f7 | Alternate sections, cards |
| Sea-glass | #a8cadc | Signature: top bar, statement blocks, closing call, buttons on dark, italic accents on dark |
| Sea ink | #3f6f8a | Italic accent words and labels on light backgrounds |
| Navy | #1c3445 | Quote band, dark bands |
| Deep navy | #0f2233 | Heroes on dark (`ax-hero-ink`), resources band (`ax-ink`), footer, solid buttons |
| Body text | #44535e | Paragraphs |

Orange is no longer used on the site. It stays in the logo mark only.

**Type**
- **PT Serif Caption** (regular, 400) for headings, big numbers and card titles, the same as becausesomeonebelieved.co.uk and the companion app.
- Put one phrase of each main heading in `<em>`. It becomes PT Serif Caption italic in sea ink (sea-glass on dark, white on sea-glass).
- **Hanken Grotesk** for body text, buttons (600) and labels.
- Labels (`ax-label`) are small capitals with letter spacing and a short rule in front.
- Body text lines stay under about 75 characters wide.

**Shapes**
- Photos: 24px corners. Hero and feature photos can sit on a sea-glass or mist block (`ax-framed`).
- Cards: 20 to 22px. Resource cards have a thick coloured top edge (`ax-res-card`).
- Buttons and chips: fully round pills.
- Shadows only on the book cover and the floating chip on the home hero.

**Buttons and links**
- One solid button per section (`ax-btn`, deep navy), with at most one ghost button beside it (`ax-btn--ghost`). On dark backgrounds use `ax-btn--sea`.
- Text links (`ax-link`) are bold with a thick sea-glass underline.
- **↗** marks external links only. Internal links have no arrow.

**Labels.** Use a label only when it tells the reader something the heading doesn't, such as "Case study" or "For schools".

**Shared sections**
- Quote band (`Testimonials`): navy with a large sea-glass quote mark. Pass `image` to get the half-photo version.
- Closing call (`ClosingCall`): a large sea-glass panel with a big serif heading. The title can include an `<em>` phrase.
- Statement block (`ax-sea` + `ax-mega` or `ax-statement`): very large serif text on sea-glass.

**Section rhythm**
- Neighbouring sections alternate between white and mist.
- Each page has at most one navy band and at most one sea-glass quote band.

## 2. Section patterns

Every section on a page is one of these. The code name is the main CSS class or component to use.

| # | Pattern | What it's for | Code |
|---|---|---|---|
| H1 | Split hero | Text on the left, rounded photo on the right | `ax-split` |
| H2 | Full-bleed photo hero | When a photo of the moment is the point (stage, classroom) | Speaking |
| H3 | Type hero | A big statement with no photo, for story and utility pages | `ax-h1` alone |
| H4 | Product hero | Title, price line and buy button, with a cover or preview image | Toolkits |
| S1 | Statement band | One idea set large in light type | Organisations |
| S2 | Offer rows | A list of programmes or services, each row with an arrow | `OfferRow` |
| S3 | Photo tiles | Three choices, each with a photo | `ax-paths` |
| S4 | Numbers band | Real figures, or placeholders clearly marked in `stats.ts` | `ax-stats` |
| S5 | Quote band | Sea-glass, rotating quotes, the loud moment | `Testimonials` |
| S6 | Steps | Only for a real sequence of 3 to 5 steps | `ax-steps` |
| S7 | Journey line | A sequence of 5 or more stages along a line | `cs-timeline` |
| S8 | Calendar grid | Month-by-month content | EquiLead |
| S9 | Price plans | Side-by-side plans, with one highlighted | `ax-plans` |
| S10 | FAQ | Questions people ask before they buy | `ax-faq` |
| S11 | Sticky list | A heading that stays put while a list scrolls past | Speaking topics |
| S12 | Video panel | Video on navy | TEDx |
| S13 | Gallery | Photo grid with a lightbox | About |
| S14 | Form card | A form on a mist card | `ax-form` |
| S15 | Closing call | Centred heading and buttons | `ClosingCall` |
| S16 | Closing strip | A one-line call to action with a button, for product pages | `ax-strip` |
| S17 | Inside the box | What you get, as a list of contents | Toolkits |
| S18 | Ring stats | Percentages as rings | Case study |

## 3. Page plan

Each page gets one hero type and one **signature** section that no other page uses. Quote bands and navy bands are used only where they help the page.

| Page | Hero | Signature | Other sections, in order |
|---|---|---|---|
| Home | H1 | S3 "Where would you like to start?" | Logos, statement + S4, S5, book, Rachel, free resources, S10, S15 |
| Schools | H1 | Funding accordion | Why us, S2, navy Vale numbers, toolkit tiles, S5, free downloads, S15 |
| Organisations | H1 | S1 statement band | S2, S6, S5, team package, S15 |
| Speaking | H2 | S11 topics | Logos, S12, formats, S5, S14 |
| About | H3 + portrait | Career timeline and Betty facts strip | Betty (navy), three Cs, S12, S13, book, S15 |
| The book | H4 (cover) | "What you'll take from it" as numbered chapters | App panel, team package, launch event, S16 |
| Resources | H3 | Library index: one row per resource type | Downloads, podcast, writing, toolkits, newsletter |
| Checklist | H4 (preview) | The 11 statements shown as a preview | Form, next steps |
| Podcast | H2 (episode player) | Episode list | Scenario form (S14), newsletter |
| Blog | H3 | Featured article, then a plain list | Newsletter |
| Contact | H3 | Three ways to reach us, side by side | Form |
| Case studies | H3 | Case study cards with numbers | S15 |
| Vale case study | Navy photo hero | S18 rings and S7 journey | Brief, quotes, school, episode, S15 |
| Action Research | H1 | S7 five-stage journey | Cohort options (S9), case study link, application, S16 |
| EquiLead | H3 | S8 eleven-month calendar | Peer support, who it's for, S14 |
| Leadership development | H1 | Three Cs, set as large words | Challenges you bring, format, S5, S15 |
| Learn, Challenge, Apply | H4 | Course outline: three linked sections | S9, S10, S16 |
| Inclusive Classroom Toolkit | H4 | S17 four stages, each with its contents | S9, S16 |
| Handling Racist Incidents | H4 | "Who it helps" by role (pupils, staff, parents) | S9, team option, S10, S16 |
| Betty Campbell's Pathway | Archive photo hero | Betty's life on a short timeline | Benefits, pupil voice, S9, S10, S16 |

### Repetition check
- No two pages share the same hero and first section.
- Quote bands appear on only five pages: Home, Schools, Organisations, Speaking and Leadership development.
- Product pages share S9 and S10 so buying feels familiar, but each has its own signature section.
