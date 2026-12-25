# small machines components

## Header

The top line of a page: your mark, navigation and a version or language. Each link has its own plain shape, set with `--shape` or `--round`. Only the current section uses `accent`.

```html
<header class="sm-header"><strong style="font-weight:500">your mark</strong><nav class="sm-nav" aria-label="main"><a href="#" aria-current="page" style="--glyph:var(--accent);--round:50%">machines</a><a href="#" style="--shape:polygon(50% 0,100% 100%,0 100%)">sounds</a><a href="#" style="--shape:polygon(0 0,100% 0,100% 40%,40% 40%,40% 100%,0 100%)">manuals</a><a href="#" style="--shape:polygon(0 50%,50% 0,100% 50%,50% 100%)">bag (0)</a></nav><span class="sm-code">V.1.0</span></header>
```

## Type

Thin, large, lowercase. The display size appears once per page. Never set text below 20px lighter than 300, or below 15px lighter than 400.

```html
<p class="sm-display">make noise</p><p class="sm-title" style="margin-top:32px">two knobs, one idea</p><p style="max-width:440px;margin-top:12px">it fits in a pocket and lasts all week. turn it on, turn it up, leave the manual in the box.</p><p class="sm-code" style="margin-top:16px">SM–07 / 128 BPM</p>
```

## ProductGrid

Products in cells divided by hairlines, with no cards, shadows or gaps. Each cell has a line drawing, a code, a price and one dry sentence. Draw the real object in thin lines. The objects shown are invented.

```html
<div class="sm-grid"><a class="sm-product" href="#"><figure><svg viewBox="0 0 200 200" aria-hidden="true"><rect x="30" y="62" width="140" height="76" rx="6"/><circle cx="66" cy="100" r="24"/><path d="M66 100V76"/><circle cx="118" cy="86" r="10"/><circle cx="146" cy="86" r="10"/><path d="M108 112h48v14h-48z"/><path d="M170 78h12M170 90h12" stroke-dasharray="2 3"/></svg></figure><footer><span class="sm-code">SM–07</span><span>€129</span><p>pace machine. counts steps, plays along</p></footer></a><a class="sm-product" href="#"><figure><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="66"/><circle cx="100" cy="100" r="8"/><circle cx="122.0" cy="100.0" r="3"/><circle cx="115.6" cy="115.6" r="3"/><circle cx="100.0" cy="122.0" r="3"/><circle cx="84.4" cy="115.6" r="3"/><circle cx="78.0" cy="100.0" r="3"/><circle cx="84.4" cy="84.4" r="3"/><circle cx="100.0" cy="78.0" r="3"/><circle cx="115.6" cy="84.4" r="3"/><circle cx="136.0" cy="100.0" r="3"/><circle cx="132.4" cy="115.6" r="3"/><circle cx="122.4" cy="128.1" r="3"/><circle cx="108.0" cy="135.1" r="3"/><circle cx="92.0" cy="135.1" r="3"/><circle cx="77.6" cy="128.1" r="3"/><circle cx="67.6" cy="115.6" r="3"/><circle cx="64.0" cy="100.0" r="3"/><circle cx="67.6" cy="84.4" r="3"/><circle cx="77.6" cy="71.9" r="3"/><circle cx="92.0" cy="64.9" r="3"/><circle cx="108.0" cy="64.9" r="3"/><circle cx="122.4" cy="71.9" r="3"/><circle cx="132.4" cy="84.4" r="3"/><circle cx="150.0" cy="100.0" r="3"/><circle cx="147.6" cy="115.5" r="3"/><circle cx="140.5" cy="129.4" r="3"/><circle cx="129.4" cy="140.5" r="3"/><circle cx="115.5" cy="147.6" r="3"/><circle cx="100.0" cy="150.0" r="3"/><circle cx="84.5" cy="147.6" r="3"/><circle cx="70.6" cy="140.5" r="3"/><circle cx="59.5" cy="129.4" r="3"/><circle cx="52.4" cy="115.5" r="3"/><circle cx="50.0" cy="100.0" r="3"/><circle cx="52.4" cy="84.5" r="3"/><circle cx="59.5" cy="70.6" r="3"/><circle cx="70.6" cy="59.5" r="3"/><circle cx="84.5" cy="52.4" r="3"/><circle cx="100.0" cy="50.0" r="3"/><circle cx="115.5" cy="52.4" r="3"/><circle cx="129.4" cy="59.5" r="3"/><circle cx="140.5" cy="70.6" r="3"/><circle cx="147.6" cy="84.5" r="3"/></svg></figure><footer><span class="sm-code">SM–12</span><span>€89</span><p>round speaker. one hole for every hour</p></footer></a><a class="sm-product" href="#"><figure><svg viewBox="0 0 200 200" aria-hidden="true"><path d="M58 40h84l16 28v92H42V68z"/><path d="M42 68h116"/><rect x="56" y="84" width="24" height="18" rx="3"/><rect x="86" y="84" width="24" height="18" rx="3"/><rect x="116" y="84" width="24" height="18" rx="3"/><rect x="56" y="108" width="24" height="18" rx="3"/><rect x="86" y="108" width="24" height="18" rx="3"/><rect x="116" y="108" width="24" height="18" rx="3"/><rect x="56" y="132" width="24" height="18" rx="3"/><rect x="86" y="132" width="24" height="18" rx="3"/><rect x="116" y="132" width="24" height="18" rx="3"/><path d="M100 40V22h30"/></svg></figure><footer><span class="sm-code">SM–31</span><span>€59</span><p>pocket ledger. nine keys, no apps</p></footer></a></div>
```

## NumberedSection

A manual-style section with a huge pale number behind the heading. Number only things that have an order.

```html
<section class="sm-section"><span class="sm-section__number" aria-hidden="true">2</span><h2 class="sm-title">turn things</h2><p style="max-width:460px;margin-top:12px">every knob does one job. blue is pitch, green is length, yellow is shape, red is stop.</p></section>
```

## Button

A flat rectangle with thin text. One `accent` button per view, and `--line` for the rest. Write what happens, in lowercase.

```html
<div class="sm-row"><a class="sm-button" href="#">add to bag <span>→</span></a><button class="sm-button sm-button--line">read the manual</button><button class="sm-button" disabled>sold out</button></div>
```

## Field

An input on a single line, like a form in a manual. An error thickens the line in `red` and says how to fix it.

```html
<div style="display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))"><div class="sm-field"><label for="a">name your machine</label><input id="a" placeholder="something short"><p>shown on the display</p></div><div class="sm-field"><label for="b">colour</label><select id="b"><option>white</option><option>orange</option></select><p></p></div><div class="sm-field sm-field--error"><label for="d">tempo</label><input id="d" value="900" aria-invalid="true" aria-describedby="de"><p id="de">too fast. try 40 to 220.</p></div></div>
```

## Tick

Checkbox and radio on native inputs. Use SlideSwitch when the change applies at once.

```html
<label class="sm-tick"><input type="checkbox" checked> include the strap</label><label class="sm-tick"><input type="radio" name="r" checked> collect</label><label class="sm-tick"><input type="radio" name="r"> deliver</label>
```

## SpecTable

Facts in two columns, ruled by hairlines. Metric units, a space before the unit.

```html
<dl class="sm-spec"><dt>size</dt><dd>96 × 64 × 16 mm</dd><dt>weight</dt><dd>112 g</dd><dt>battery</dt><dd>40 hours</dd><dt>body</dt><dd>powder-coated aluminium</dd></dl>
```

## List

Ordered steps, tracks or files. The code column keeps its width so text lines up.

```html
<ul class="sm-list"><li><span class="sm-code">01</span><span>plug it in</span><span class="sm-soft sm-small">10 s</span></li><li><span class="sm-code">02</span><span>hold record</span><span class="sm-soft sm-small">2 s</span></li><li><span class="sm-code">03</span><span>say something</span><span class="sm-soft sm-small">as long as you like</span></li></ul>
```

## Selector

Two to five choices, one active. The active one inverts.

```html
<div class="sm-select" role="group" aria-label="view"><button aria-pressed="true">front</button><button aria-pressed="false">back</button><button aria-pressed="false">inside</button></div>
```

## Notice

A short message on an inverted strip, with a lamp and one action. Keep it to one sentence.

```html
<div style="display:grid;gap:8px"><div class="sm-notice" role="status"><span>saved to tape 3</span><button>undo</button></div><div class="sm-notice" role="alert" style="--tone:var(--lamp-hot)"><span>battery at 5%. plug in now.</span><button>ok</button></div></div>
```

## Dialog

A plain box for a decision that cannot be undone. Open it with `showModal()`. State the cost, then two verbs.

```html
<dialog open class="sm-dialog" style="position:static;margin:0"><h2 class="sm-title">erase tape 3?</h2><p style="margin:12px 0 24px">four minutes of sound. no copy exists.</p><div class="sm-row"><button class="sm-button">erase</button><button class="sm-button sm-button--line">keep it</button></div></dialog>
```

## MachineBody

The flat enamel body that holds controls. Name on the left, code on the right. One machine per idea. Never nest them, and never put web components inside.

```html
<div class="sm-machine" style=""><div class="sm-machine__plate"><span>pace machine</span><span class="sm-code">SM–07</span></div><p class="sm-small">controls go here, on a strict grid.</p></div>
```

## Knob

A rotary control on a native range input, so keys and screen readers work. The four colours are four parameters, in this order: blue, green, yellow, plain. Show the matching colour on the display. Drag sideways to turn. `SmallMachines.init()` keeps the pointer and number in step.

```html
<div class="sm-machine" style=""><div class="sm-row" style="gap:20px"><label class="sm-knob" style="--v:62;--tone:var(--blue);--mark:var(--pointer)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="62" data-unit=""><span>pitch</span><output>62</output></label><label class="sm-knob" style="--v:35;--tone:var(--green);--mark:var(--pointer)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="35" data-unit=""><span>length</span><output>35</output></label><label class="sm-knob" style="--v:80;--tone:var(--yellow);--mark:var(--on-key)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="80" data-unit=""><span>shape</span><output>80</output></label><label class="sm-knob" style="--v:50"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="50" data-unit=""><span>mix</span><output>50</output></label></div></div>
```

## Fader

A straight control for level, balance or time. Use a fader when the eye should compare values, and a knob when space is short.

```html
<div class="sm-machine" style=""><div style="display:grid;gap:18px;max-width:420px"><label class="sm-fader" style="--v:72"><span class="sm-fader__top"><span>volume</span><output>72</output></span><span class="sm-fader__track"><span class="sm-fader__cap"></span></span><input type="range" min="0" max="100" value="72" data-unit=""></label><label class="sm-fader" style="--v:50;--tone:var(--accent)"><span class="sm-fader__top"><span>pan</span><output>50</output></span><span class="sm-fader__track"><span class="sm-fader__cap"></span></span><input type="range" min="0" max="100" value="50" data-unit=""></label></div></div>
```

## Keys

Push keys that travel down when pressed. A pressed key shows a lamp as well as moving. `--dark` changes mode, `--accent` records or commits. One accent key per machine.

```html
<div class="sm-machine" style=""><div class="sm-keys" style="max-width:360px"><button class="sm-key">1</button><button class="sm-key">2</button><button class="sm-key">3</button><button class="sm-key sm-key--dark">shift</button><button class="sm-key">4</button><button class="sm-key" aria-pressed="true">5</button><button class="sm-key">6</button><button class="sm-key sm-key--dark">mode</button><button class="sm-key sm-key--accent sm-key--wide" aria-pressed="false">record</button><button class="sm-key sm-key--wide" aria-pressed="true">play</button></div></div>
```

## StepGrid

Sixteen steps per row, for rhythms, habits, days or shifts. Every fourth step is darker to help counting. The outlined step is the present one. The row scrolls sideways on phones.

```html
<div class="sm-machine" style=""><div class="sm-steps"><div class="sm-steps__row" style="--tone:var(--accent)"><span>kick</span><button aria-pressed="true" aria-label="kick step 1"></button><button aria-pressed="false" aria-label="kick step 2"></button><button aria-pressed="false" aria-label="kick step 3"></button><button aria-pressed="false" aria-label="kick step 4"></button><button aria-pressed="true" aria-label="kick step 5"></button><button aria-pressed="false" aria-label="kick step 6" class=is-now></button><button aria-pressed="false" aria-label="kick step 7"></button><button aria-pressed="false" aria-label="kick step 8"></button><button aria-pressed="true" aria-label="kick step 9"></button><button aria-pressed="false" aria-label="kick step 10"></button><button aria-pressed="false" aria-label="kick step 11"></button><button aria-pressed="false" aria-label="kick step 12"></button><button aria-pressed="true" aria-label="kick step 13"></button><button aria-pressed="false" aria-label="kick step 14"></button><button aria-pressed="false" aria-label="kick step 15"></button><button aria-pressed="false" aria-label="kick step 16"></button></div><div class="sm-steps__row" style="--tone:var(--blue)"><span>snap</span><button aria-pressed="false" aria-label="snap step 1"></button><button aria-pressed="false" aria-label="snap step 2"></button><button aria-pressed="false" aria-label="snap step 3"></button><button aria-pressed="false" aria-label="snap step 4"></button><button aria-pressed="true" aria-label="snap step 5"></button><button aria-pressed="false" aria-label="snap step 6" class=is-now></button><button aria-pressed="false" aria-label="snap step 7"></button><button aria-pressed="false" aria-label="snap step 8"></button><button aria-pressed="false" aria-label="snap step 9"></button><button aria-pressed="false" aria-label="snap step 10"></button><button aria-pressed="false" aria-label="snap step 11"></button><button aria-pressed="false" aria-label="snap step 12"></button><button aria-pressed="true" aria-label="snap step 13"></button><button aria-pressed="false" aria-label="snap step 14"></button><button aria-pressed="false" aria-label="snap step 15"></button><button aria-pressed="false" aria-label="snap step 16"></button></div><div class="sm-steps__row" style="--tone:var(--yellow)"><span>hat</span><button aria-pressed="false" aria-label="hat step 1"></button><button aria-pressed="false" aria-label="hat step 2"></button><button aria-pressed="true" aria-label="hat step 3"></button><button aria-pressed="false" aria-label="hat step 4"></button><button aria-pressed="false" aria-label="hat step 5"></button><button aria-pressed="false" aria-label="hat step 6" class=is-now></button><button aria-pressed="true" aria-label="hat step 7"></button><button aria-pressed="false" aria-label="hat step 8"></button><button aria-pressed="false" aria-label="hat step 9"></button><button aria-pressed="false" aria-label="hat step 10"></button><button aria-pressed="true" aria-label="hat step 11"></button><button aria-pressed="false" aria-label="hat step 12"></button><button aria-pressed="false" aria-label="hat step 13"></button><button aria-pressed="false" aria-label="hat step 14"></button><button aria-pressed="true" aria-label="hat step 15"></button><button aria-pressed="true" aria-label="hat step 16"></button></div></div></div>
```

## Display

A small glass display: one big dot-matrix number, one picture, one line of values. Give each value the colour of its knob with `data-part`. Keep it dark in every theme.

```html
<div class="sm-machine" style="max-width:360px"><div class="sm-screen"><div class="sm-screen__top"><span>tape 3</span><span>00:42</span></div><strong>128</strong><svg viewBox="0 0 300 80" role="img" aria-label="two waves"><path d="…" style="stroke:var(--screen-ink)"/><path d="…" style="stroke:var(--screen-hot)"/></svg><div class="sm-screen__top"><span data-part="1">pitch 62</span><span data-part="2">length 35</span><span data-part="3">shape 80</span></div></div></div>
```

## LevelMeter

Sixteen lamps for level, progress or load. Green is fine, yellow is high, red is too much. Print the number beside it when it matters.

```html
<div class="sm-machine" style=""><div style="display:grid;gap:8px;max-width:420px"><div class="sm-level" role="meter" aria-label="level" aria-valuemin="0" aria-valuemax="16" aria-valuenow="9"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i></div><div class="sm-level" role="meter" aria-label="level" aria-valuemin="0" aria-valuemax="16" aria-valuenow="15"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="hot"></i><i class="hot"></i><i class="hot"></i><i class="clip"></i><i class=""></i></div></div></div>
```

## Speaker

The signature pattern: round holes on a strict 12px grid. Use it once per machine to fill quiet space. It is decoration, so add `aria-hidden="true"`.

```html
<div class="sm-machine" style=""><div style="display:grid;grid-template-columns:120px 1fr;gap:20px;align-items:center"><div class="sm-speaker sm-speaker--round"></div><div class="sm-speaker"></div></div></div>
```

## SlideSwitch

A ribbed slider for on and off. The slot turns `accent` when on, and the slider moves.

```html
<div class="sm-machine" style=""><div style="max-width:260px"><label class="sm-switch">power<input type="checkbox" role="switch" checked></label><label class="sm-switch">loop<input type="checkbox" role="switch"></label></div></div>
```

## Lamp

A status light that always has a word beside it.

```html
<div class="sm-machine" style=""><div class="sm-row"><span class="sm-lamp">ready</span><span class="sm-lamp" style="--tone:var(--yellow)">charging</span><span class="sm-lamp" style="--tone:var(--red)">clipping</span><span class="sm-lamp sm-lamp--off">off</span></div></div>
```

## Ports

Round jacks for connections between things: accounts, devices, data sources. A lit centre means connected; say so in text for screen readers.

```html
<div class="sm-machine" style=""><ul class="sm-ports"><li class="is-on"><i></i>in</li><li><i></i>out</li><li><i style="--tone:var(--yellow)"></i>sync</li><li><i style="--tone:var(--blue)"></i>power</li></ul></div>
```

## Tag

A printed label for a code, batch or version. Codes are the only uppercase text, joined by an en dash.

```html
<div class="sm-machine" style=""><div class="sm-row"><span class="sm-tag">SM–07</span><span class="sm-tag">batch 4</span><span class="sm-tag sm-tag--fill">new</span></div></div>
```
