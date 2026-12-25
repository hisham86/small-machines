# Display

A small glass display: one big dot-matrix number, one picture, one line of values. Give each value the colour of its knob with `data-part`. Keep it dark in every theme.

```html
<div class="sm-machine" style="max-width:360px"><div class="sm-screen"><div class="sm-screen__top"><span>tape 3</span><span>00:42</span></div><strong>128</strong><svg viewBox="0 0 300 80" role="img" aria-label="two waves"><path d="…" style="stroke:var(--screen-ink)"/><path d="…" style="stroke:var(--screen-hot)"/></svg><div class="sm-screen__top"><span data-part="1">pitch 62</span><span data-part="2">length 35</span><span data-part="3">shape 80</span></div></div></div>
```
