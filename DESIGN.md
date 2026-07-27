---
name: Bakso Jamil
description: Tahu Legendaris — warung tahu-bakso di Mojoagung, Jombang
colors:
  primary: "#c73a2b"
  primary-dark: "#9a2317"
  neutral-ink: "#221a16"
  neutral-muted: "#7a6b62"
  neutral-paper: "#f5f0e8"
  neutral-paper-2: "#faf6f0"
  neutral-plywood: "#ede5d8"
  accent-gold: "#d9972b"
  accent-wood: "#7c4a2b"
  accent-green: "#3d6838"
  border-line: "rgba(34, 26, 22, .15)"
typography:
  display:
    fontFamily: "Bangers, Impact, sans-serif"
    fontSize: "clamp(96px, 15vw, 200px)"
    fontWeight: 400
    lineHeight: .88
    letterSpacing: "-.02em"
  headline:
    fontFamily: "Bangers, Impact, sans-serif"
    fontSize: "clamp(48px, 6vw, 84px)"
    fontWeight: 400
    lineHeight: .98
    letterSpacing: "-.01em"
  title:
    fontFamily: "Bangers, Impact, sans-serif"
    fontSize: "clamp(30px, 4vw, 50px)"
    fontWeight: 400
    lineHeight: .98
    letterSpacing: ".01em"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: ".1em"
rounded:
  sticker: "4px"
  frame-sm: "12px"
  frame-md: "16px"
  frame-lg: "22px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "24px"
  xl: "40px"
  section: "clamp(70px, 9vw, 110px)"
components:
  button-sticker:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-paper}"
    typography: "display"
    rounded: "{rounded.sticker}"
    padding: "13px 26px"
  button-sticker-light:
    backgroundColor: "{colors.neutral-paper-2}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.sticker}"
    padding: "13px 26px"
  card-default:
    backgroundColor: "{colors.neutral-paper-2}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.frame-lg}"
  card-dark:
    backgroundColor: "{colors.neutral-plywood}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.frame-lg}"
---

# Design System: Bakso Jamil

## Overview

**Creative North Star: "The Quiet Legend"** — realized through the language of hand-painted warung signage and sticker art.

This is the visual world of a warung that never needed to advertise. The sign outside says "TAHU" in imperfect red letters. Someone slapped a sticker with the price on the glass. The plywood board has been repainted so many times the edges have their own history. Everything feels applied by hand, not designed in software — because the people of Mojoagung recognize authenticity instantly, and they're the only audience that matters.

The system is built on three material truths: **plywood** (warm layered neutrals), **sticker red** (bold unapologetic accent), and **hand-lettering** (Bangers as the painted sign, system sans as the everyday voice).

**Key Characteristics:**
- Every element could be a real object: a sticker, a painted sign, a photo taped to a board.
- Rotations are intentional but slight — like things applied by hand.
- Rough, irregular borders suggest painted edges, not CSS perfection.
- Flat warmth — no gradients, no glass effects.
- Imperfection is the feature: irregular radii, slight rotations, sticker shadows.

## Colors

Warm, grounded, like a warung at golden hour.

### Primary
- **Sticker Red** (#c73a2b): The red of warung signage and price stickers. Used for the hero TAHU lettering, primary buttons, accent labels. Always applied as a solid block — never as a gradient or tint.
- **Sticker Dark** (#9a2317): Deeper red for hover states on red elements.

### Neutral
- **Ink** (#221a16): Dark brown-black for all text and outlines. Warm enough to feel written, not printed.
- **Sea Salt** (#7a6b62): Secondary text, subtle descriptions. Warm grey.
- **Plywood** (#f5f0e8): The primary page background. Warm, paper-like, the base everything sits on.
- **Paper Light** (#faf6f0): Card and surface background. Slightly lighter than Plywood.
- **Plywood Dark** (#ede5d8): Used for quote cards, sticker wall background, and tonal variety.

### Accent
- **Gold** (#d9972b): Warm golden accent — inner frame lines, star markers, subtle paint-layer reveals. Never used as a primary UI color.
- **Wood** (#7c4a2b): Deep brown for warmth in selected contexts.
- **Green** (#3d6838): Service indicators (halal, available). Functional, not decorative.

### Named Rules
**The Sticker Rule.** Background + thick white border + thin ink border + slight rotation + offset shadow. A component that follows this recipe reads as a real sticker.

## Typography

**Display Font:** Bangers, Impact, sans-serif
**Body Font:** system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif

**Character:** Bangers brings the energy of hand-painted warung lettering — bold, slightly irregular, unmistakably human. It's the font of "TAHU" painted on plywood, of stiker harga on the glass case, of the hand-lettered "BUKA" sign. Body text stays in system sans for readability and honesty — warungs don't use fancy body fonts.

### Hierarchy
- **Display** (400, clamp(96px, 15vw, 200px), .88): Only for the hero "TAHU". Massive, owns the viewport. Rotated -2deg by default.
- **Headline** (400, clamp(48px, 6vw, 84px), .98): Section headings. Bangers, large, slight letter-spacing compression. Slight -0.5deg rotation.
- **Title** (400, clamp(30px, 4vw, 50px), .98): Card titles and component headings. Bangers, within content.
- **Body** (400, 16px, 1.6): Paragraphs. System sans, warm and readable. Max width 65–75ch.
- **Label** (700, 11px, 1.1): Small captions, metadata. System sans, uppercase, tracked .1em.

### Blockquote (Bangers style)
Quote marks use Bangers at 66px. Blockquote text uses system sans at 800 weight, clamp(26px, 3.2vw, 40px). The serif warmth of the old system is replaced by the bold directness of hand-painted simplicity.

### Named Rules
**The One-Face Rule.** Bangers owns display, headline, and title — never body, never blockquote text, never labels.

## Layout

Vertical scroll, single page. Max container width 1120px. Sections stack with clamp(70px, 9vw, 110px) vertical padding.

Two-column grids at desktop collapse to single at 960px. The hero is a balanced two-column split: left the TAHU lettering + action, right the framed photo.

The sticker wall breaks the layout rhythm — full-width, darker background, dense with items. It's the visual counterpart to the old marquee: a wall of stickers instead of auto-scrolling text.

## Elevation & Depth

Depth comes from layering, not shadows. The system uses two shadow tokens sparingly:

- **Soft shadow** (`6px 6px 0 rgba(0,0,0,.08)`): Applied to rough frames, cards, and containers. Subtle, warm offset.
- **Sticker shadow** (`3px 4px 0 rgba(0,0,0,.12)`): Applied to sticker buttons and badge elements. Simulates the thickness of a physical sticker.

No gradient overlays on surfaces. No glass or blur. Depth is flat and honest — like a sticker on a window.

### Named Rules
**The Flat-By-Default Rule.** An element rests flat or sticks out slightly. No hover elevation, no floating cards. Buttons shift on press (translate into their shadow) — the interaction is physical, not visual depth.

## Shapes

The system refuses uniform radii. Every corner is slightly different to suggest hand-made irregularity.

- **Sticker/sharp** (4px): Buttons, small badges, sticky notes, label markers. The default for interactive elements.
- **Frame small** (12px): Photo inner corners, small containers.
- **Frame medium** (16px): Cards, quote cards, general containers.
- **Frame large** (18px–24px): Rough frames, hero photo borders, section wraps. Applied as irregular pairs (e.g., `18px 22px 16px 24px`) for a hand-drawn feel.
- **Pill** (999px): Never used — no pill-shaped elements in the Papan Nama & Stiker world.

Borders: 2–3px solid Ink. The default is 3px for the "painted" feel. Primary elements (stickers) add a 3px white inner border (simulating sticker paper) before the ink border.

### Named Rules
**The Irregular Corner Rule.** No two opposite corners match. A border-radius of `18px 22px 16px 24px` reads as hand-painted; an identical radius on all four corners reads as software.

## Components

### Sticker Button

The signature interactive element. It looks like a physical sticker slapped onto the surface.

- **Shape:** Sharp corner (4px border-radius).
- **Appearance:** 3px white border (sticker paper), 2px ink border (the printed edge), red or light background.
- **Typography:** Bangers, 22px, letter-spacing .04em.
- **Rotation:** -1.2deg by default. Creates the "slapped on" feel.
- **Shadow:** 4px offset, subtle dark. Simulates sticker thickness.
- **Hover:** Rotation reduces to -.6deg, button shifts -2px up-left.
- **Active:** Translates into its shadow (physical press).
- **Light variant:** Paper Light background, Ink text, +.8deg rotation. Hovers to Plywood Dark.

### Rough Frame

A container for photos. Simulates a painted wooden frame.

- **Shape:** Irregular corners (e.g., `18px 22px 16px 24px`).
- **Border:** 3px solid Ink.
- **Padding:** 10px inner padding showing Paper Light (like mat board).
- **Inner detail:** A 2px Gold border at 6px inset, 50% opacity — suggests old paint showing through.
- **Shadow:** Soft shadow.

### Sticker Item

A decorative label in the sticker wall, representing menu items.

- **Shape:** 3px border-radius (sharp sticker).
- **Border:** 3px solid Ink.
- **Background:** Alternates red (odd) and Paper Light (even).
- **Typography:** Bangers, 20px. Red items get Paper Light text.
- **Rotation:** Alternates -1.5deg and +1.8deg.
- **Shadow:** Sticker shadow.

### Quote Card (Plywood)

A container for testimonial content.

- **Shape:** Irregular corners (e.g., `20px 16px 22px 18px`).
- **Border:** 3px solid Ink.
- **Background:** Plywood Dark.
- **Shadow:** Soft shadow.
- **Quote mark:** Bangers, 66px, Sticker Red, 50% opacity.

### Detail Card with Overlay

Photo card with text overlay.

- **Shape:** Irregular corners (e.g., `18px 22px 16px 24px`).
- **Border:** 3px solid Ink.
- **Shadow:** Soft shadow.
- **Overlay:** Gradient from transparent 38% to dark (rgba(28, 11, 6, .7)) at bottom.
- **Label badge:** Sticker-like mini badge — Sticker Red background, 2px Ink border, rotated -1deg, Bangers font.
- **Hover:** Photo scales 1.04x.

### Navigation Link

- **Style:** Simple text link with growing underline (left to right).
- **Weight:** 700. Size: 14px.
- **Underline:** 3px Sticker Red, rounded.

### FAQ Accordion

- **Toggle:** `+` icon inside a sticker-style button (4px border-radius, 2px Ink border, Paper Light background).
- **Open state:** `+` rotates 45deg.
- **Body:** Sea Salt color, 15px.

## Do's and Don'ts

### Do:
- **Do** use slight rotation on applied elements (stickers, badges, stamps). They were applied by hand.
- **Do** keep radii irregular. Two matching opposite corners is a bug.
- **Do** keep every surface warm — even whites must be paper-warm, not cool.
- **Do** make Tahu the visual hero. Section headings and hero lettering must center tahu.
- **Do** use the sticker button pattern for all primary actions.

### Don't:
- **Don't** use Impact or serif fonts. Bangers is the only display face.
- **Don't** use pill-shaped (border-radius: 999px) anything — stickers have sharp corners.
- **Don't** use gradients on backgrounds or UI elements. Flat color only.
- **Don't** add hard box-shadows or large soft shadows. Keep shadows small and sticker-like.
- **Don't** use cold colors (blue, cool grey). The world is warm.
- **Don't** add blur, glass, or backdrop-filter effects. The world is honest and flat.
- **Don't** auto-scroll content. The sticker wall is static — let people read at their pace.
