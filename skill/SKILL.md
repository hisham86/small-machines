---
name: small-machines
description: Style apps, pages, posters, slides and videos with small machines, a design system inspired by Teenage Engineering. Use when the user says small machines, Teenage Engineering or TE style, or asks for knobs, faders or a synth look.
---

# small machines

Thin lowercase type and hairline grids on the web side. Grey enamel, coloured knobs and clicking keys on the machine side. One orange accent.

## Steps

1. Read `references/brand.md` for the rules on voice, colour and the two halves.
2. Decide: is this for reading and choosing (web) or for doing (machine)? Copy `assets/starter-page.html` or `assets/starter-machine.html` and replace its content. Keep the CSS and JS inline so the page is one file.
3. Read `references/components.md` for the markup of each part. Use those classes before writing new CSS.
4. For slides, images or video, take colours, fonts and spacing from the top of `assets/small-machines.css`, use flat simple shapes, and use the 12px speaker holes as the pattern.

## Rules

- Write everything in lowercase except product codes, which are capitals with an en dash.
- One `accent` element per view, plus lit steps and switches.
- Blue, green, yellow are parameters one, two, three. The same colour marks the matching value on the display.
- Leave about half of a web page empty.
- No cards, blur, gradients or gloss. The only depth is the hard edge under a key.
- No text below 13px, and nothing lighter than 400 below 15px.
- Every knob and fader stays a native range input with a visible label and value.
- Keep it original: invent the machine's name, layout and drawing. Never add the Teenage Engineering name, logo, product names or a copy of a real device.
- Label sample data.

## Check before finishing

Works at 400px wide with no sideways page scroll; knobs work with arrow keys; one accent; no hard-coded colours.
