# Field

An input on a single line, like a form in a manual. An error thickens the line in `red` and says how to fix it.

```html
<div style="display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))"><div class="sm-field"><label for="a">name your machine</label><input id="a" placeholder="something short"><p>shown on the display</p></div><div class="sm-field"><label for="b">colour</label><select id="b"><option>white</option><option>orange</option></select><p></p></div><div class="sm-field sm-field--error"><label for="d">tempo</label><input id="d" value="900" aria-invalid="true" aria-describedby="de"><p id="de">too fast. try 40 to 220.</p></div></div>
```
