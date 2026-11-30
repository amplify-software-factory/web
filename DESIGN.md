---

name: Sampleco
description: A calm working tool. One brand blue on warm paper, with a true-black dark mode.
colors:
brand: "#2563c9"
brand-strong: "#1e4fa3"
brand-soft: "#e9eef8"
brand-foreground: "#ffffff"
background: "#f3f2ef"
sidebar: "#f8f7f4"
sidebar-hover: "#eeece7"
card: "#fdfcfa"
elevated: "#fffefc"
secondary: "#efede8"
muted: "#f6f5f1"
foreground: "#2b2a27"
secondary-foreground: "#2b2a27"
muted-foreground: "#6b6862"
border: "#e7e4dd"
border-strong: "#d6d2c9"
positive: "#2f8a57"
positive-soft: "#eaf3ec"
warning: "#a86f12"
warning-soft: "#f8f0e1"
negative: "#c2453b"
negative-soft: "#f8ebe8"
info: "#2563c9"
info-soft: "#e9eef8"
dark-background: "#000000"
dark-sidebar: "#1c1c1e"
dark-sidebar-hover: "#2c2c2e"
dark-card: "#1c1c1e"
dark-elevated: "#2c2c2e"
dark-secondary: "#2c2c2e"
dark-muted: "#1c1c1e"
dark-foreground: "#f5f5f7"
dark-secondary-foreground: "#e5e5ea"
dark-muted-foreground: "#98989d"
dark-brand: "#0a84ff"
dark-brand-strong: "#6db4ff"
dark-brand-soft: "#0d2540"
dark-border: "#2c2c2e"
dark-border-strong: "#3a3a3c"
dark-positive: "#30d158"
dark-positive-soft: "#0e2a17"
dark-warning: "#ffd60a"
dark-warning-soft: "#2a2408"
dark-negative: "#ff453a"
dark-negative-soft: "#2a1210"
dark-info: "#0a84ff"
dark-info-soft: "#0d2540"
typography:
display:
fontFamily: "Inter Tight Variable, Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "clamp(1.875rem, 1.5rem + 1.2vw, 2.25rem)"
fontWeight: 600
lineHeight: 1.1
letterSpacing: "-0.02em"
title:
fontFamily: "Inter Tight Variable, Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "clamp(1.5rem, 1.25rem + 0.8vw, 1.875rem)"
fontWeight: 600
lineHeight: 1.15
letterSpacing: "-0.02em"
heading:
fontFamily: "Inter Tight Variable, Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "1.25rem"
fontWeight: 600
lineHeight: 1.3
letterSpacing: "-0.02em"
subheading:
fontFamily: "Inter Tight Variable, Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "1.125rem"
fontWeight: 600
lineHeight: 1.35
letterSpacing: "-0.02em"
card-title:
fontFamily: "Inter Tight Variable, Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.9375rem"
fontWeight: 600
lineHeight: 1.35
letterSpacing: "-0.02em"
body:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.875rem"
fontWeight: 400
lineHeight: 1.55
body-md:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.9375rem"
fontWeight: 400
lineHeight: 1.5
body-sm:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.8125rem"
fontWeight: 400
lineHeight: 1.5
label:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.8125rem"
fontWeight: 500
lineHeight: 1.4
caption:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.75rem"
fontWeight: 400
lineHeight: 1.4
caption-sm:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.6875rem"
fontWeight: 400
badge:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.625rem"
fontWeight: 600
overline:
fontFamily: "Inter Variable, Noto Sans SC Variable, system-ui, sans-serif"
fontSize: "0.75rem"
fontWeight: 600
lineHeight: 1.4
letterSpacing: "0.025em"
mono:
fontFamily: "JetBrains Mono Variable, Noto Sans SC Variable, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
fontSize: "0.8125rem"
fontWeight: 500
lineHeight: 1.4
rounded:
sm: "0.25rem"
md: "0.375rem"
lg: "0.675rem"
control: "0.75rem"
xl: "0.885rem"
2xl: "1rem"
card: "1.25rem"
3xl: "1.5rem"
pill: "9999px"
spacing:
unit: "0.25rem"
page-max: "1480px"
gutter-phone: "0.75rem"
gutter: "1.25rem"
card-padding: "1.25rem"
control-sm: "2rem"
control-md: "2.5rem"
touch-target: "2.75rem"
tab-bar-height: "4rem"
motion:
micro: "150ms"
enter: "250ms"
sheet: "350ms"
ease-standard: "cubic-bezier(0.4, 0, 0.2, 1)"
ease-emphasized: "cubic-bezier(0.22, 1, 0.36, 1)"
components:
button-primary:
backgroundColor: "{colors.brand}"
textColor: "{colors.brand-foreground}"
typography: "{typography.label}"
rounded: "{rounded.pill}"
height: "{spacing.control-md}"
button-outline:
backgroundColor: "{colors.card}"
textColor: "{colors.foreground}"
typography: "{typography.label}"
rounded: "{rounded.pill}"
height: "{spacing.control-md}"
button-danger:
backgroundColor: "{colors.negative}"
textColor: "#ffffff"
typography: "{typography.label}"
rounded: "{rounded.pill}"
height: "{spacing.control-md}"
card:
backgroundColor: "{colors.card}"
textColor: "{colors.foreground}"
rounded: "{rounded.card}"
padding: "{spacing.card-padding}"
panel:
backgroundColor: "{colors.secondary}"
rounded: "{rounded.xl}"
input:
backgroundColor: "{colors.card}"
textColor: "{colors.foreground}"
typography: "{typography.body}"
rounded: "{rounded.control}"
height: "{spacing.control-md}"
chip-selected:
backgroundColor: "{colors.foreground}"
textColor: "{colors.background}"
rounded: "{rounded.pill}"
toast:
backgroundColor: "{colors.foreground}"
textColor: "{colors.background}"
rounded: "{rounded.pill}"
sidebar-item-active:
backgroundColor: "{colors.brand-soft}"
textColor: "{colors.brand-strong}"
typography: "{typography.body}"
rounded: "{rounded.lg}"
---

# Design System: Sampleco

## Overview

The interface is a working tool for people who use it all day, so it stays quiet: warm paper surfaces, one brand
blue for the action that matters on a screen, dense text that is never crowded. Replace this paragraph with what
your product's interface is for.

**Where the values come from.** `src/styles/tokens.css` is the one place token values are declared. The front
matter above repeats them for design tools; when the two differ, `tokens.css` is right and this file is updated.

## Quick reference

- Colours, type, radius and motion: tokens in `src/styles/tokens.css`, used through Tailwind classes.
- Components: `src/components/ui/`, shown together on `/ui-demo`.
- Light theme by default; the header toggle switches to dark (`.dark` on `<html>`).

## Colors

Surfaces are warm neutrals; text is near-black on light and off-white on dark. One brand colour marks primary
actions and the current page. `positive`, `warning`, `negative` and `info` are for status only.

### Roles and rules

- Use a token's role (`bg-card`, `text-muted-foreground`), never a raw colour. `designTokens.test.ts` fails on hex or
  `rgba(` literals in components.
- Never carry meaning by colour alone: pair it with text or an icon.

## Typography

Inter for text, Inter Tight for headings, JetBrains Mono for numbers and code, Noto Sans SC for Chinese.

### Hierarchy

`display`, `title`, `heading`, `subheading`, `card-title`, `body`, `label`, `caption`, `badge`, `overline` and
`mono`, each a `text-*` class with its own line height and weight.

### Rules

- One `title` per page, in the page header.
- Numbers that line up use `font-mono tabular-nums`.

## Layout

The app shell is a left sidebar on desktop and a bottom tab bar on phones. Page content sits in one column with the
`gutter` spacing; settings pages add their own left list.

## Elevation and depth

Cards sit on the page with a border and a soft shadow (`shadow-card`). Modals and sheets add a backdrop. Nothing
else floats.

## Shapes

Radii come from the `rounded` tokens: `control` for inputs, `card` for cards, `pill` for buttons and chips.

## Motion

Short and functional: `micro` for hovers, `enter` for content appearing, `sheet` for drawers. Every animation stops
under `prefers-reduced-motion`.

## Focus

Every interactive element shows the `focus-ring` utility on keyboard focus. Never remove it.

## Components

The UI components in `src/components/ui/` are the system: Button, Card, Input, Select, Switch, DropdownSelect,
RadioGroup, Modal, Drawer, Toast, Skeleton and the rest. Build screens from them; add a variant to a component rather
than restyling it in a page.

### Segmented control and tabs

One row of options where exactly one is on; the selected one takes the card surface.

### Chips and toggle pills

Pill-shaped choices that turn on and off; a selected chip inverts to foreground on background.

### Icon tile

A small rounded square holding one icon, used to lead a card or a step heading.

## Do's and Don'ts

### Do:

- Use the tokens and the UI components.
- Give touch targets at least 44 px on phones.

### Don't:

- Add a second accent colour.
- Use raw colours or arbitrary sizes in components.

## Open decisions

Replace with the design questions your product has not settled.
