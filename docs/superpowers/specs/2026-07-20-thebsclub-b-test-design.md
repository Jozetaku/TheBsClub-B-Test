# The B's Club B Test Visual Prototype — Design Specification

Date: 2026-07-20  
Status: Approved design direction; awaiting written-spec approval

## Objective

Create a separate, public GitHub Pages visual prototype for The B's Club that explores a 2026-inspired Full Dopamine web direction without changing or depending on the live `thebsclub.ch` website.

The prototype's primary job is to make the café feel colourful, memorable, and worth visiting. `Get Directions` remains the most prominent action. The prototype is for design evaluation only and does not include analytics, advertising tags, conversion tracking, a CMS, ordering, or a production-domain migration.

## Confirmed Decisions

- Repository name: `TheBsClub-B-Test`
- Repository visibility: public
- Preview hosting: GitHub Pages
- Search policy: `noindex, nofollow`
- Scope: one complete responsive homepage
- Visual direction: A1 — Full Dopamine
- Technical approach: static HTML, CSS, and vanilla JavaScript
- Tracking: none
- Live website impact: none

## Audience and Design Intent

The prototype should appeal to The B's Club's priority audiences in Interlaken:

- young travellers and young adults;
- women and Asian visitors who respond strongly to colourful drink photography;
- local teenagers and social groups;
- families looking for a friendly café stop;
- international visitors who need quick, clear English information.

The experience should feel playful and social-first without becoming childish, confusing, or difficult to navigate. Trend elements support the drinks and visit decision rather than becoming the product themselves.

## Content Strategy

The homepage is evergreen and brand-first. It does not use the temporary `BS12` promotion as the hero message.

The primary featured products are:

1. Brown Sugar Milk Tea
2. Yummy Strawberry
3. Matcha Latte

Only products confirmed as currently available may be presented as menu favourites. The prototype must not claim that waffles, brunch, breakfast, or other unavailable foods are sold.

The confirmed store information is:

- Address: Jungfraustrasse 46, 3800 Interlaken
- Hours: open daily, 11:00–19:00
- Phone: 076 226 27 22
- Official website: `thebsclub.ch`

All customer-facing prototype copy is in English.

## Homepage Architecture

### 1. Sticky Navigation

The header contains the existing The B's Club logo, short links to Drinks, Our Story, and Visit, plus a high-contrast `Get Directions` pill. Navigation remains conventional even though the page styling is experimental.

On mobile, navigation collapses into a simple menu control and a persistent bottom `Get Directions` action remains visible.

### 2. Brand-First Hero

The hero uses the approved direction:

- eyebrow: `The colourful stop in Interlaken`
- headline: `Sip the good mood.`
- supporting copy covering bubble tea, matcha, coffee, and the central Interlaken location;
- primary CTA: `Get Directions`;
- secondary CTA: `Explore Drinks`;
- Brown Sugar Milk Tea as the primary product image.

The background moves through yellow, coral, and pink. A purple geometric form and a layered product card create depth without WebGL.

### 3. Trust Strip

A compact dark strip separates the hero from the menu. It communicates:

- loved by locals and travellers;
- open daily 11:00–19:00;
- located in Interlaken.

No numerical review rating is shown unless it is separately verified before implementation.

### 4. Popular Drinks

The mint-coloured menu chapter is titled `Pick your colour. Find your favourite.` It presents the three confirmed drinks as large, tactile cards with clear product names and categories.

Desktop uses a layered three-card composition. Mobile stacks the cards vertically so the product images and names remain easy to scan.

### 5. Café Feeling

A purple visual chapter positions the café as a bright pause between Interlaken activities. It supports travellers, families, local young people, and casual social visits without making unverified claims about facilities or services.

### 6. Visit Section

The final yellow chapter contains the address, hours, phone number, a stylised map panel, and another strong `Get Directions` CTA.

The footer clearly labels the site as a B Test visual prototype and links to the official `thebsclub.ch` website.

## Visual System

The Full Dopamine direction uses distinct colour chapters:

- yellow for warmth and energy;
- coral and pink for the brand hero;
- mint for popular drinks;
- purple for the café feeling;
- deep ink for contrast and navigation.

Colour changes are deliberate section markers, not random decoration. Text and controls must meet accessible contrast targets. The existing logo remains recognisable and is not redrawn.

Typography uses a bold contemporary sans-serif for navigation, labels, and the hero. Display type may be oversized and tightly spaced, but body copy remains conventionally sized and readable.

Depth is created with overlapping photographs, borders, shadows, asymmetric radii, controlled rotation, and geometric forms. No 3D model, canvas, or WebGL runtime is used.

## Interaction and Motion

- The header remains sticky.
- A horizontal colour-coded category rail supports Bubble Tea, Fruit, and Matcha exploration, matching the three confirmed featured drinks.
- The hero product layers use subtle pointer parallax on pointer-capable devices.
- Sections reveal with short colour wipes and text transitions as they enter the viewport.
- Product cards use restrained tilt and scale feedback on hover.
- Touch devices receive tap feedback without hover-dependent content.
- The mobile `Get Directions` action remains fixed near the bottom edge while respecting safe-area insets.
- Animations use CSS transforms and opacity wherever possible.
- `prefers-reduced-motion: reduce` disables parallax, wipes, smooth scrolling, tilt, and non-essential transitions.
- Core content and links remain usable when JavaScript is unavailable.

Motion must remain secondary to reading and navigation. There is no autoplay video, device-orientation permission, scroll hijacking, cursor replacement, or mandatory animation sequence.

## Technical Architecture

The repository uses a small static structure:

```text
TheBsClub-B-Test/
├── .github/workflows/deploy-pages.yml
├── docs/superpowers/
├── images/
├── tests/
├── .gitignore
├── .nojekyll
├── README.md
├── index.html
├── styles.css
└── script.js
```

Responsibilities are separated as follows:

- `index.html`: semantic content, metadata, navigation, CTAs, and image references;
- `styles.css`: colour tokens, responsive layout, depth treatments, and motion states;
- `script.js`: progressive enhancement for menu state, category selection, reveal observers, and pointer parallax;
- `tests/`: content and layout-contract assertions;
- GitHub Actions: deployment of the static site to GitHub Pages.

No frontend framework, package runtime, API, database, form submission, cookie, local storage, analytics script, or third-party tracking pixel is required.

## Assets

Only the approved assets needed for the prototype are copied into the new repository. The initial product set uses the current Brown Sugar Milk Tea, Yummy Strawberry, Matcha Latte, logo, and one Interlaken/café atmosphere image.

Every image must have meaningful alt text unless it is purely decorative. Image dimensions are declared to reduce layout shift. Large images should be resized or converted to an efficient web format before publishing.

## Public Preview Safety

- The page includes `<meta name="robots" content="noindex, nofollow">`.
- The README and footer identify it as an experimental B Test visual prototype rather than the official live website.
- GitHub Pages uses the repository preview URL only.
- No custom domain or DNS change is made.
- No link from the live website is added.
- The live `TheBsClub` repository is not modified.

## Error and Fallback Behaviour

- If JavaScript fails, all content, product sections, store details, and destination links remain visible and usable.
- If an image fails, alt text preserves the product meaning and the layout retains a coloured fallback surface.
- If motion APIs are unavailable, the page renders in its static end state.
- External links open safely with appropriate `rel` attributes when a new tab is used.
- The GitHub Pages workflow must fail visibly when deployment cannot complete; no partial production-domain fallback is attempted.

## Responsive Behaviour

The prototype is designed and verified at:

- mobile: 390 × 844;
- tablet: 820 × 1180;
- desktop: 1280 × 900.

Acceptance requirements:

- no horizontal overflow;
- no clipped product names or CTA labels;
- hero product photography remains legible and does not cover the headline;
- cards stack in a logical reading order on mobile;
- fixed mobile actions do not cover page content or the footer;
- safe-area insets are respected;
- tap targets are at least 44 × 44 CSS pixels;
- the page remains understandable at 200% zoom;
- reduced-motion mode removes non-essential movement.

## Testing

Automated checks cover:

- confirmed address, hours, phone, and official website;
- primary and secondary CTA order;
- absence of analytics, tag-manager, advertising, and tracking code;
- presence of `noindex, nofollow`;
- absence of unavailable-product claims;
- semantic landmark and heading structure;
- required alt text and image dimensions;
- reduced-motion CSS;
- GitHub Pages deployment configuration.

Browser verification covers the three approved viewport sizes and checks:

- visual hierarchy;
- horizontal overflow;
- navigation and mobile menu behaviour;
- category rail behaviour;
- CTA destinations;
- image framing;
- focus visibility and keyboard navigation;
- JavaScript-disabled fallback;
- reduced-motion behaviour.

## Success Criteria

The prototype is complete when:

1. the Full Dopamine direction is represented consistently across a complete homepage;
2. the three confirmed drinks and store details are accurate;
3. `Get Directions` is the clearest action on desktop and mobile;
4. the page remains fast, readable, keyboard-accessible, and functional without JavaScript;
5. no tracking or unavailable-product claim is present;
6. responsive and automated checks pass;
7. GitHub Pages publishes the preview without affecting `thebsclub.ch`.

## Explicit Non-Goals

- replacing or redesigning the live website;
- running a real traffic split or statistical A/B test;
- installing GA4 or advertising pixels;
- online ordering, booking, login, payments, or customer data collection;
- WebGL or 3D model rendering;
- a CMS or menu-management system;
- custom-domain deployment;
- using the temporary `BS12` promotion as the central concept.
