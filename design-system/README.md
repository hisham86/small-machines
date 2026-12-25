# small machines

A design system for tools that do one thing. It has two halves: a quiet **web** side with thin lowercase type and hairline grids, and a playful **machine** side with enamel panels, coloured knobs and keys that click.

It is fan-inspired by Teenage Engineering, and through them Braun and Swiss graphic design. The name, parts, drawings, wording and code are its own. It is not affiliated with or endorsed by Teenage Engineering.

## Principles

1. **One machine, one idea.** If it needs a settings page, split it.
2. **Colour is wiring.** The blue knob moves the blue thing. Colour never decorates.
3. **Leave it empty.** Half the page is space. Quiet makes the one orange part loud.
4. **Simple shapes.** Circles, squares, straight lines, a strict grid.
5. **Serious about being silly.** The engineering is exact and the sentence beside it is dry.

## Voice

- lowercase everywhere, including headings and buttons.
- Product codes are the only capitals, joined by an en dash: `SM–07`.
- Short sentences. State a fact, then stop. “fits in a pocket. lasts all week.”
- No exclamation marks, no superlatives, no “introducing”.
- Errors help: “too fast. try 40 to 220.”
- Metric units with a space: 112 g, 96 mm.

## Look

**Themes.** Set `data-theme` on the root. `white` is warm paper with grey enamel. `black` is for product stories and night use. `orange` is the loud one: everything sits on orange, and the accent turns black. Use it for a single page or launch, not a daily tool.

**Colour.** `accent` orange means record, buy or active. Blue, green and yellow are parameters one, two and three, in that order. `red` is stop or too much. The values sit near industrial RAL paint colours, chosen by eye for screens. They are not certified matches, so use a real RAL fan for anything physical.

**Type.** `Hanken Grotesk` at 200 and 300 for the voice, 400 to 500 for small labels. `DM Mono` for codes and values. `Doto` for dot-matrix numbers on displays, at 40px and up.

**Grid.** Web pages divide space with 1px lines, never cards. Machines snap to 4px. The speaker grid is 12px.

**Depth.** Flat. The only depth is the hard edge under a key, which disappears when pressed. No blur, gradients or gloss.

**Drawings.** Products appear as thin line drawings, front or side view. Draw your own object.

**Motion.** Knobs, keys and faders move because someone moved them. Nothing moves by itself, except a playhead.

## Which half to use

| Use web for | Use machine for |
|---|---|
| Shops, manuals, articles, forms | Players, timers, calculators, trackers, controls |
| Reading and choosing | Doing something with your hands |

Do not put knobs on a form. A knob is right when the exact number matters less than the feel.

## Using it

1. Load the tokens, then `components/bundle.css`.
2. Put `class="sm"` on the page wrapper and `data-theme="white"` on the root.
3. For live knobs, faders, keys and steps, load `components/bundle.js` and call `SmallMachines.init(document)`.
4. Use tokens for any new part. Never paste hex values.

| Group | Components |
|---|---|
| web | Header, Type, ProductGrid, NumberedSection, Button, Field, Tick, SpecTable, List, Selector, Notice, Dialog |
| machine | MachineBody, Knob, Fader, Keys, StepGrid, Display, LevelMeter, Speaker, SlideSwitch, Lamp, Ports, Tag |
| examples | ExampleMachine, ExamplePage |

Start from **ExampleMachine** or **ExamplePage**.

## Keep it fan-safe

- Do not add the Teenage Engineering name, logo, product names or product drawings.
- Do not copy the layout of a real device, key for key.
- Do not call anything built with this official or affiliated.

## Credits

All code here was written new. Two projects were studied for the range of parts and the traits of the style: [teenage-engineering-ui-ux-skill](https://github.com/dot-Justin/teenage-engineering-ui-ux-skill) and [fader-ui](https://github.com/romainbourdain/fader-ui) (MIT). The fonts are under the SIL Open Font License 1.1.
