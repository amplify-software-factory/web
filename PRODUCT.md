# Product

<!-- impeccable:product-schema 1 -->

Scope: the **web client** only. Replace each section with your product's facts. Design truth is
[`DESIGN.md`](DESIGN.md).

## Platform

web

## Users

Replace with who uses the product and what they come to do.

## Product Purpose

Replace with one paragraph: what the product does and for whom.

## Positioning

Replace with what makes the product different, in two or three sentences.

## Operating Context

- A static Astro site on Amplify Hosting; interactive parts are React islands, with no server rendering.
- Signed-in screens read and write through the backend in `../backend` (Amplify Gen 2).

## Capabilities and Constraints

- **Locales:** English and 简体中文, chosen by each user. Keep room for longer translations and the CJK font.
- Light and dark themes, light by default; the header toggle switches them (DESIGN.md: Colors).

## Brand Commitments

- The product name is set once, in `src/config/project-config.ts`.

## Evidence on Hand

Replace with what is real: customers, usage, quotes. Never invent testimonials, customers or usage figures.

## Product Principles

Replace with the two or three rules your product decisions follow.

## Accessibility & Inclusion

- Target **WCAG 2.2 AA**: touch targets of at least 44 px on phones, never colour alone, respect
  `prefers-reduced-motion` and OS font scaling, semantic HTML first.
- Automated checks do not confirm conformance on their own; test with a screen reader and the keyboard.
