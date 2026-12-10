---
name: Bichri
description: Arabic-first marketplace where you know the seller before you buy
colors:
  signal-green: "#25ffab"
  mint-wash: "#b1ffe1"
  daraa-blue: "#5574ff"
  night-indigo: "#313c6b"
  ink-navy: "#101a2c"
  clay-red: "#b25565"
  paper-white: "#ffffff"
  soft-grey: "#f1f1f1"
  line-grey: "#d9d9d9"
  muted-text: "#6b7280"
typography:
  display:
    fontFamily: "'Thmanyah Serif Display', serif"
    fontSize: "3rem"
    fontWeight: 700
    letterSpacing: "0"
  headline:
    fontFamily: "'Thmanyah Serif Display', serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.4
  product-title:
    fontFamily: "'Thmanyah Serif Text', serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.3
  title:
    fontFamily: "'Thmanyah Sans', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  price:
    fontFamily: "'Thmanyah Sans', sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "46px"
  body:
    fontFamily: "'Thmanyah Sans', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'Thmanyah Sans', sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  control: "8px"
  action: "12px"
  card: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-accent:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "46px"
  button-accent-hover:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.signal-green}"
  button-order:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.action}"
    padding: "8px 12px"
    height: "50px"
    width: "100%"
  button-order-hover:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.signal-green}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.action}"
    padding: "8px 12px"
  button-danger:
    backgroundColor: "{colors.clay-red}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.action}"
    padding: "8px 12px"
  button-register:
    backgroundColor: "{colors.daraa-blue}"
    textColor: "{colors.paper-white}"
    height: "42px"
  search-bar:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "4px"
    height: "42px"
  chip-positive:
    backgroundColor: "{colors.mint-wash}"
    textColor: "{colors.night-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  chip-neutral:
    backgroundColor: "{colors.soft-grey}"
    textColor: "{colors.ink-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  product-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "12px"
  content-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.card}"
    padding: "24px"
  seller-link:
    backgroundColor: "{colors.soft-grey}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.action}"
    padding: "12px 14px"
---

# Design System: Bichri

## Overview

**Creative North Star: "The Bright Corner Shop"**

Bichri looks like a neighborhood shop with its lights on. A solid band of bright green opens and closes every page, like a painted shopfront. Between the two bands the room is calm: white cards, thin grey lines and dark navy text, so the items and the people selling them hold the attention.

The personality comes from three things used with confidence: the green itself, the heavy Arabic serif headlines, and the illustrated man in a daraa who greets people at the entrance and at the closing call to sell. They set the tone on the home page. On working pages such as search, product, publish and profile, they step back and familiar marketplace patterns take over.

**Key Characteristics:**
- Solid green header and footer around a quiet white or light grey page
- Navy text and navy dark surfaces instead of black
- Arabic serif for headlines, Arabic sans for everything people operate
- White cards with a thin grey outline and soft corners
- Round shapes for status, people and icons
- Right-to-left first

## Colors

One loud green, supported by navy and indigo, on a neutral white and grey base.

### Primary
- **Signal Green** (#25ffab): the header and footer bands, main action buttons, the circle behind a liked heart, slider fill and the marker behind the brand name.
- **Mint Wash** (#b1ffe1): the quiet form of the green. Positive chips, result counts, icon circles and selected options.

### Secondary
- **Daraa Blue** (#5574ff): the register button, focus rings, input focus borders and links in the login and register forms.

### Tertiary
- **Night Indigo** (#313c6b): supporting text on mint, icons, rating stars, "see all" links, default avatar background, selected thumbnail border and the trust card.

### Neutral
- **Ink Navy** (#101a2c): all main text, the search button, the closing section and the hover state of green buttons.
- **Muted Text** (#6b7280): secondary text such as dates, usernames and placeholders. Used as a literal value; it has no CSS variable.
- **Line Grey** (#d9d9d9): card outlines, dividers and inactive tracks.
- **Soft Grey** (#f1f1f1): the product page background, neutral chips and inset blocks.
- **Paper White** (#ffffff): cards, controls and most page backgrounds.
- **Clay Red** (#b25565): errors, sold or unavailable status, logout and delete.

### Named Rules

**The Ink on Green Rule.** Text and icons on Signal Green are always Ink Navy (13.2:1). White on green is unreadable (1.3:1).

**The Green Is a Surface Rule.** Signal Green fills shapes; it does not carry information alone on white, where it reaches only 1.3:1. Rating stars are therefore Night Indigo, and a liked heart is Ink Navy on a green circle.

**The Swap Rule.** A green button turns Ink Navy with Signal Green text on hover. This is the signature interaction of the main buttons.

## Typography

**Display Font:** Thmanyah Serif Display (with serif)
**Title Font:** Thmanyah Serif Text (with serif), for product page titles
**Body Font:** Thmanyah Sans (with sans-serif)

**Character:** One family in three voices. The serif is sharp and calligraphic, and gives Bichri its Arabic editorial accent. The sans is plain and clear for prices, controls and reading.

### Hierarchy
- **Display** (700, 3rem): the main home page and account page headings.
- **Headline** (700, 32px, 1.4; 26px below 992px): the closing section heading.
- **Product title** (500, 1.5rem to 2rem, 1.3): the item name on its own page. Product cards use Serif Display at 13px.
- **Title** (700, 1.25rem): section and dialog headings, in the sans. The product list heading grows to 1.75rem.
- **Price** (700, 36px): the price on the product page. Cards use 16px with the currency at 10px.
- **Body** (400, 16px, 1.7): descriptions. The hero text is limited to 60ch.
- **Label** (600, 12px to 14px): chips, links, hints and footer links.

Only these weights are loaded: Sans 400 and 700, Serif Display 700, Serif Text 500. A request for 600 displays as 700, and 200, 300 or 500 in the sans display as 400. More weights exist in `public/fonts/` but have no `@font-face`.

## Layout

- **Page frame:** full-width green header (68px minimum, sticky), page content, full-width green footer.
- **Content width:** 1320px on the product page, 1400px on the product list.
- **Product page:** three columns from 1280px (photos up to 460px, details, 340px price card) with a 20px gap. One column below that. The price card stays in view on wide screens only.
- **Category row:** a horizontal scroller showing 4.5 tiles on phones, then 6, 8 and 10 at 768px, 992px and 1400px.
- **Spacing:** mostly 8px, 12px, 16px and 24px. Cards use 24px inside, or 16px on phones.
- **Breakpoints:** Bootstrap's 576px, 768px and 992px, plus 1280px for the product page.
- **Direction:** use logical properties (`inset-inline-end`, `margin-inline-start`, `text-align: start`) so layouts also work left-to-right for French.

## Elevation & Depth

Mostly flat. Cards sit on the page with a 1px Line Grey outline. Shadows are tinted with Ink Navy, never pure black, and mean one of three things: the surface stays above the scroll, it responds to the pointer, or it floats over the page.

### Shadow Vocabulary
- **Header** (`0 2px 12px rgba(16, 26, 44, 0.12)`): separates the sticky header.
- **Price card** (`0 8px 24px rgba(16, 26, 44, 0.08)`): lifts the buying decision on the product page.
- **Card hover** (`0 8px 20px rgb(16 26 44 / 12%)`): product cards, with a 3px rise.
- **Menu** (`0 12px 32px rgba(16, 26, 44, 0.18)`): the user menu and select lists.
- **Dialog** (`0 12px 48px rgba(16, 26, 44, 0.25)`): login, register and confirmation, over a blurred navy backdrop.

### Named Rules

**The Outline First Rule.** A resting card is defined by its thin outline, not by a shadow.

## Shapes

- **Controls** (8px): standard buttons, inputs, product cards and menu rows.
- **Actions and inset blocks** (12px): product page buttons, the seller link, the safety note, photos and menus.
- **Cards** (16px): product page panels, seller and profile cards, category tiles and dialogs.
- **Pills** (999px): search, chips, counts, pagination and the user button.
- **Circles** (50%): people, icon badges and round controls.

Borders are 1px Line Grey. The code writes the same radii in both px and rem, and a few one-off values (0.4rem, 0.6rem, 0.85rem) sit outside this scale.

## Components

### Buttons
Solid, friendly and direct.
- **Main** (`.btn-accent`): green with navy text, 46px high, 8px corners. Swaps to navy with green text on hover.
- **Order** (`.order-button`): the same colors, full width, 50px high, 12px corners, 17px bold.
- **Secondary:** white with a grey outline that turns indigo on hover.
- **Danger:** Clay Red with white text. A plain underlined red link leads to it, so deleting always takes two steps.
- **Register:** Daraa Blue with white text, only in the header.
- **Focus:** 2px Daraa Blue outline with 2px to 4px offset. Category tiles and pagination use 3px Night Indigo.
- **Disabled:** reduced opacity (0.45 to 0.7) and a "not allowed" cursor.

### Chips
Small pills that state one fact. Mint for available or positive, grey for neutral facts such as city, and pale red for unavailable. An icon or dot sits beside the text.

### Cards
- **Product card:** white, 8px corners, 12px padding, photo at 202:228, then title, price and like button. Rises 3px on hover when the device has a pointer and motion is allowed.
- **Content card:** white, grey outline, 16px corners, 24px padding.

### Inputs
42px to 44px high, white, grey outline. Focus changes the border to Daraa Blue with a soft blue ring (`0 0 0 0.2rem rgba(85, 116, 255, 0.15)`). Errors use a Clay Red border with the message underneath.

### Navigation
- **Header:** logo, one wide white search pill with a navy button inside, then publish and account actions. On phones the search moves to its own row and account actions become icons.
- **Category path:** a white pill with an indigo icon circle above the product.
- **Footer:** grouped links at 12px on green.

### Seller link
The signature component of the product page: avatar, name, stars, written rating and an arrow, in a soft grey block that opens the seller's public page. It turns white with an indigo outline on hover.

### Empty and loading states
Illustration, short title, one sentence and a clear next action. The category row shows grey shimmer placeholders while loading; most other pages show a line of text.

## Do's and Don'ts

### Do:
- **Do** put Ink Navy (#101a2c) text on Signal Green (#25ffab).
- **Do** use the color variables in `src/styles.css` before adding a new value.
- **Do** keep the written rating beside the stars.
- **Do** use the serif for headlines and item names, and the sans for prices, controls and reading text.
- **Do** use logical CSS properties so French can be added later.
- **Do** turn off movement under `prefers-reduced-motion`, as the hero, categories and product cards already do.
- **Do** keep the illustrated character in his existing style and daraa.

### Don't:
- **Don't** place white text on Signal Green, or green text on white.
- **Don't** use pure black for text or shadows; use Ink Navy.
- **Don't** add a shadow to a resting card that already has an outline, except the price card.
- **Don't** set font weights that are not loaded.
- **Don't** use Clay Red for anything except errors, unavailable status, logout or deletion.
