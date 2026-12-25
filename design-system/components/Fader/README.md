# Fader

A straight control for level, balance or time. Use a fader when the eye should compare values, and a knob when space is short.

```html
<div class="sm-machine" style=""><div style="display:grid;gap:18px;max-width:420px"><label class="sm-fader" style="--v:72"><span class="sm-fader__top"><span>volume</span><output>72</output></span><span class="sm-fader__track"><span class="sm-fader__cap"></span></span><input type="range" min="0" max="100" value="72" data-unit=""></label><label class="sm-fader" style="--v:50;--tone:var(--accent)"><span class="sm-fader__top"><span>pan</span><output>50</output></span><span class="sm-fader__track"><span class="sm-fader__cap"></span></span><input type="range" min="0" max="100" value="50" data-unit=""></label></div></div>
```
