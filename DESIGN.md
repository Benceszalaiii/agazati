---
name: Jedlik Info Ágazati
description: A quiet study interface for Hungarian IT notes, exercises, and tools.
colors:
  primary: "#2d57a4"
  on-primary: "#ffffff"
  canvas: "oklch(1 0 0)"
  surface: "oklch(0.9784 0.0011 197.1387)"
  ink: "oklch(0.1884 0.0128 248.5103)"
  muted: "oklch(0.45 0.008 248)"
  border: "oklch(0.9317 0.0118 231.6594)"
  wash: "#eaf0fb"
  panel: "#122549"
  panel-muted: "#c4d4f0"
  panel-line: "#607cae"
  quiz-accent: "#b7d0ff"
  primary-dark: "#8aaff4"
  on-primary-dark: "#122140"
  canvas-dark: "oklch(0 0 0)"
  surface-dark: "oklch(0.2097 0.008 274.5332)"
  ink-dark: "oklch(0.9328 0.0025 228.7857)"
  muted-dark: "oklch(0.65 0.0078 247.9662)"
  border-dark: "oklch(0.2674 0.0047 248.0045)"
  wash-dark: "#253751"
  panel-dark: "#172c53"
  panel-line-dark: "#758fb8"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.35vw, 5.25rem)"
    fontWeight: 680
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.7vw, 3.3rem)"
    fontWeight: 680
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 2.7vw, 2.125rem)"
    fontWeight: 670
    lineHeight: 1.15
    letterSpacing: "-0.028em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    lineHeight: 1.65
  action:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.925rem"
    fontWeight: 630
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
rounded:
  control: "0.625rem"
  panel: "0.875rem"
spacing:
  half: "0.5rem"
  unit: "1rem"
  gutter: "clamp(1.25rem, 3.8vw, 3.25rem)"
  study-width: "77rem"
  reading-width: "48rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0 1.05rem"
    height: "3rem"
  button-secondary:
    textColor: "{colors.primary}"
    typography: "{typography.action}"
    height: "3rem"
  subnet-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "0.55rem"
    padding: "0 0.75rem"
    height: "3rem"
  search-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "0.5rem"
  navbar:
    backgroundColor: "{colors.surface}"
    height: "68px"
  topic-icon:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    size: "2.65rem"
  study-quiz:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.35rem, 3.15vw, 2.45rem)"
  subnet-calculator:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  exercise-answer:
    backgroundColor: "{colors.surface}"
    rounded: "0.65rem"
---

# Design System — Jedlik Info Ágazati

## Overview

**Creative North Star: "Jedlik Info Study Guide"**

Ágazati carries the established lowercase ji mark and Geist typography into a quiet, compact reading interface. White and black page surfaces with fine dividers give Hungarian lesson headings, practice prompts, and navigation a clear hierarchy.

A navy panel gives the practice test its own field. Labeled controls, short descriptions, and native answer disclosures keep the material easy to scan and use.

**Key Characteristics:**

- Authentic ji mark beside the Jedlik Info wordmark, with a matching variant for each theme.
- White and black reading surfaces with crest blue for actions and focus.
- Geist text and Geist Mono for code and network values.
- Flat, ruled lists and compact, labeled controls.

## Colors

### Primary

**Crest Blue** comes from the ji mark and marks actions, selected navigation, icons, and keyboard focus. Dark mode raises its lightness and pairs it with dark button text. Pale blue wash backs topic icons, topic hover states, and selected text.

### Neutral

The study site uses the white canvas, black canvas, and low-chroma surface and border tones from the Jedlik Info timetable. The header, footer, calculator, and answer disclosures use the raised surface tone. Secondary text uses the same neutral hue family, with enough lightness to stay legible on dark surfaces.

The practice test stays navy in both themes. Light blue highlights the action, the selected choice, and the correct answer after submission. Text labels identify correct and incorrect choices.

**The Blue for Actions Rule.** Apply the current theme's crest blue to actions, active navigation, and focus. Keep reading text in ink and supporting descriptions in the secondary neutral.

## Typography

Use the self-hosted **Geist** variable face for display, reading, and controls and **Geist Mono** for technical notation. See `@src/app/layout.tsx` for the local font wiring.

- **Display.** Tight proportional lettering (680 weight, 2.75–5.25rem) for the homepage introduction.
- **Headline.** Compact lesson and practice titles (680 weight, 2.1–3.3rem). The reading layout balances long headings.
- **Title.** Section headings on study surfaces (670 weight, 1.55–2.125rem).
- **Body and controls.** Introduction copy uses open leading (1.65). Lesson introductions use slightly more leading (1.72). Action text is compact (0.925rem, 630 weight) in sentence case.

**The Monospace for Values Rule.** Set code, IPv4 addresses, prefix input, and calculator values in Geist Mono. Set questions, explanations, and field labels in Geist.

## Layout

Align the home, header, and footer to the shared study width (77rem) and fluid gutters. Keep the lesson and practice prose within the reading width (48rem) inside Nextra's wider docs frame (88rem). Breadcrumbs share the reading measure.

The homepage introduction uses a single column. At 49rem and below, the three-column topic index becomes a list with horizontal rules. At 37rem and below, the calculator action spans the two fields. At 28rem and below, the header tightens the brand and navigation gaps. At 23rem and below, each calculator result stacks its value below its label.

## Elevation & Depth

Study surfaces sit flat. The canvas, raised surface tone, and technical panel provide tonal separation. A one-pixel border or divider marks a change of section.

**The Ruled Lists Rule.** Use shared dividing lines for topic choices, practice links, tool links, and calculation results. Hover can wash a topic cell or turn the actionable text blue.

## Shapes

Use softly rounded controls and icon tiles (0.625rem) and larger panel corners (0.875rem). Topic and tool lists use straight shared rules. Use Tabler outline icons to identify subjects and indicate navigation.

## Components

### Buttons and fields

Primary actions use a solid theme-blue fill with a leading label and trailing arrow. Hover mixes 13% ink into the action color. The secondary action uses unfilled blue text and underlines on hover. Calculator fields use a canvas fill, a thin border, an explicit label, and mono input. Search shares the field colors with sans text. Custom links, buttons, fields, and disclosure summaries use a 2px focus outline with a 3px offset.

### Navigation

The opaque, 68px header pairs the authentic theme-specific ji mark with Jedlik Info and a lightly divided Ágazati label. Nextra supplies desktop navigation, search, a theme switch, and a compact mobile menu. Active top-level links use blue and a heavier weight. The footer repeats the mark and wordmark beside the unofficial project identification.

### Topic links

Use a tinted square icon, topic name, short description, and directional arrow. The home index lays out equal columns on wide screens. Practice routes use icon, stacked text, and arrow rows.

### Practice test and answers

A navy panel groups the question and its four native radio choices. A student submits one choice to see feedback and can continue to the next question. The last question leads to a score and the option to restart. Separate worked exercises use bordered answer disclosures with a chevron that rotates over 160ms with ease-out and changes immediately under reduced-motion preferences.

### Subnet calculator

A bordered surface contains the labeled form and a result list separated by a rule. Result labels use muted Geist. The mono values align to the end and can wrap. The smallest layout places them below their labels.

## Do's and Don'ts

- **Do** use the supplied ji artwork for the current theme.
- **Do** use shared rules to group related choices and results.
- **Do** wait for the student to submit a quiz choice before showing the answer.
