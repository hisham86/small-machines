# Header

The top line of a page: your mark, navigation and a version or language. Each link has its own plain shape, set with `--shape` or `--round`. Only the current section uses `accent`.

```html
<header class="sm-header"><strong style="font-weight:500">your mark</strong><nav class="sm-nav" aria-label="main"><a href="#" aria-current="page" style="--glyph:var(--accent);--round:50%">machines</a><a href="#" style="--shape:polygon(50% 0,100% 100%,0 100%)">sounds</a><a href="#" style="--shape:polygon(0 0,100% 0,100% 40%,40% 40%,40% 100%,0 100%)">manuals</a><a href="#" style="--shape:polygon(0 50%,50% 0,100% 50%,50% 100%)">bag (0)</a></nav><span class="sm-code">V.1.0</span></header>
```
