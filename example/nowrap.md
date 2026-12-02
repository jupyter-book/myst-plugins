# No-wrap role

Browsers can break a line between inline math and the punctuation next to it, leaving a lone `(` at the end of a line (e.g.,: [myst-theme#1016](https://github.com/jupyter-book/myst-theme/issues/1016)).
The `{nowrap}` role keeps its content on one line.

```{myst:demo}
This could be wrapped across lines ($E^2 = (mc^2)^2 + (pc)^2$).

But this will not {nowrap}`($E^2 = (mc^2)^2 + (pc)^2$).`
```

## Use it

Add the plugin to your `myst.yml` and this role will now work as above:

```yaml
project:
  plugins:
    - https://raw.githubusercontent.com/jupyter-book/myst-plugins/main/plugins/nowrap/nowrap.mjs
```
