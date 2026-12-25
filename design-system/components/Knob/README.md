# Knob

A rotary control on a native range input, so keys and screen readers work. The four colours are four parameters, in this order: blue, green, yellow, plain. Show the matching colour on the display. Drag sideways to turn. `SmallMachines.init()` keeps the pointer and number in step.

```html
<div class="sm-machine" style=""><div class="sm-row" style="gap:20px"><label class="sm-knob" style="--v:62;--tone:var(--blue);--mark:var(--pointer)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="62" data-unit=""><span>pitch</span><output>62</output></label><label class="sm-knob" style="--v:35;--tone:var(--green);--mark:var(--pointer)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="35" data-unit=""><span>length</span><output>35</output></label><label class="sm-knob" style="--v:80;--tone:var(--yellow);--mark:var(--on-key)"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="80" data-unit=""><span>shape</span><output>80</output></label><label class="sm-knob" style="--v:50"><span class="sm-knob__dial"></span><span class="sm-knob__cap"></span><input type="range" min="0" max="100" value="50" data-unit=""><span>mix</span><output>50</output></label></div></div>
```
