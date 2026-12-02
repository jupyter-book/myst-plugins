# myst-plugins

This is (as yet) a non-official repository for MyST plugins.

## List of plugins
```{searchfilter} tr:not(:first-child)
```
|name|functionalities|type|requirements|status|maintainer(s)|Embed link|
|---|---|---|---|---|---|---|
| page-last-updated | A plugin that automatically slots in the latest update date per page | transform | requires to set fetch depth in deploy.yml `fetch-depth: 0` | tested | Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/page-last-updatedv1.1/page-last-updated.mjs) | 
| experiment-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/experiment-admonition.mjs) |
| intermezzo-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/intermezzo-admonition.mjs) |
| example-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/example-admonition.mjs) |
| ex-and-sol-pdf | A plugin that converts exercises and solutions to numbered exercises and solutions in both LaTeX and Typst pdf | transform | |stable |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/exercise-and-solution-pdf/exercise-admonition-pdf.mjs) |
| updated-date-frontmatter | A plugin which adds the date of the last update to the top of the page | | |stable |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/updated-date-frontmatter/update-date-frontmatter.mjs) |
| iframe | A plugin that replaces iframe elements with a qr code as figure and a caption with the link so that it is accessible in pdf format | transform | | in development |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/iframe-to-qr-pdf/iframe-to-qr-pdf.mjs) |
| picsum | A plugin that adds a directive to include random images from picsum.photos | directive | | stable | Angus Hollands | - |
| typst-conversion-support | A plugin that converts missing conversions from Latex to Typst | transform | | in development | Freek Pols | - |
| github-issue-table | Renders GitHub issues/PRs as tables from search queries or project URLs. Supports custom columns, multi-column sorting, styled labels, and project fields | directive | GITHUB_TOKEN | in development | @choldgraf | - |
| github-issue-link | Automatically decorates GitHub issue/PR links with titles and state badges | transform | GITHUB_TOKEN (optional) | in development | @choldgraf | - |
| github-handle-links | Converts `@username` mentions to GitHub profile links | transform | GITHUB_TOKEN (optional) | in development | @choldgraf | - |
| emoji-shortcodes | Converts emoji shortcodes (`:smile:`) to unicode emojis (😊) at build time | transform | | in development | Matt Fisher | - |
| searchfilter | Adds a search bar that filters page elements matching a CSS selector by text content | directive (anywidget) | | in development | @choldgraf | - |
| pyodide-editable | Adds editable Python cells that execute in the browser with Pyodide | directive | loads Pyodide, CodeMirror, and Python packages from CDN | in development | @chandraveshchaudhari | - |
| manim | Adds a `manim` admonition that allows you to create interactive animations with `manim-web` JS library | directive | loads `manim-web` package from CDN | in development | Yehor Korotenko ( @DobbiKov ) | - |
| hypothesis | Enables hypothesis in the entire project | transform | change esm in hypothesis.mjs | tested | Freek Pols | - |
| myst-annotate | Private, local highlighting (five colours, layered) and annotation (Markdown + math) of page text, with copy buttons and a sidebar for annotations, highlights and page notes; everything stays in the reader's browser | transform (anywidget) | Browser with the CSS Custom Highlight API | in development | Grady Dillon (@gradill22) | [Link](https://github.com/gradill22/myst-annotate/releases/download/v0.2.1/myst-annotate.mjs) |
| nowrap | Adds a `{nowrap}` role that keeps inline content (e.g. math next to punctuation) on one line | role | | in development | @choldgraf | - |
| [myst-slides](https://github.com/afeld/myst-slides) | Publishes reveal.js slides for notebooks with slide metadata and adds a "View as slides" link to each notebook's page | transform | nbconvert | in development | Aidan Feldman | - |

## Contribute
We welcome new plugins! To share your plugin, please fork this repository, add your plugin, update the gallery table below and include an example page to demonstrate its output (note that the toc is in the toc.yml file), then submit a pull request. Edits and improvements to existing plugins are also encouraged.

We distinguish three levels of plugin maturity:  
* in development: the plugin is still being developed and may have bugs or incomplete features. It may not be fully documented or tested. Use at your own risk.
* tested: the plugin has been tested - at least by two developers - and is functional, but may not be fully documented or may have some limitations. Use with caution.
* stable: the plugin is stable, well-documented, and has been tested by multiple users. It is ready for production use.

Once a plugin reaches the stable level, we will create a release for it - it then becomes available through an url. All other levels require a download from this git repository.

## Creating Releases

We use GitHub releases to share plugins in a way that others can reference and use.

To do so, use the `src/release.py` script.
It will print a `gh` command to generate a release for the plugin you specify.
See the docstring of that script for usage information.

**Note:** Release tags are named after the plugin (e.g., `github-issue-table`), not semantic versions. Future releases of the same plugin should update the existing release or use dated tags if versioning is needed.

## Gallery of plugins
|name|functionalities|type|requirements|status|maintainer(s)|Embed link|
|---|---|---|---|---|---|---|
| wizard | Creates a WYSIWYG editor using GitHub | - | .. | in development | TeachBooks & Luuk Fröling | link to included |
| page-last-updated | A plugin that automatically slots in the latest update date per page | transform | requires to set fetch depth in deploy.yml `fetch-depth: 0` | tested | Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/page-last-updatedv1.1/page-last-updated.mjs) | 
| experiment-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/experiment-admonition.mjs) |
| intermezzo-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/intermezzo-admonition.mjs) |
| example-admonition | A custom admonition with its transform for converting to pdf | directive & transform | requires custom css | stable | Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/Admonitions/example-admonition.mjs) |
| ex-and-sol-pdf | A plugin that converts exercises and solutions to numbered exercises and solutions in both LaTeX and Typst pdf | transform | |stable |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/exercise-and-solution-pdf/exercise-admonition-pdf.mjs) |
| updated-date-frontmatter | A plugin which adds the date of the last update to the top of the page | | |stable |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/updated-date-frontmatter/update-date-frontmatter.mjs) |
| iframe | A plugin that replaces iframe elements with a qr code as figure and a caption with the link so that it is accessible in pdf format | transform | | in development |Luuk Fröling & Freek Pols | [Link](https://github.com/jupyter-book/myst-plugins/releases/download/iframe-to-qr-pdf/iframe-to-qr-pdf.mjs) |
| picsum | A plugin that adds a directive to include random images from picsum.photos | directive | | stable | Angus Hollands | - |
| typst-conversion-support | A plugin that converts missing conversions from Latex to Typst | transform | | in development | Freek Pols | - |
| github-issue-table | Renders GitHub issues/PRs as tables from search queries or project URLs. Supports custom columns, multi-column sorting, styled labels, and project fields | directive | GITHUB_TOKEN | in development | @choldgraf | - |
| github-issue-link | Automatically decorates GitHub issue/PR links with titles and state badges | transform | GITHUB_TOKEN (optional) | in development | @choldgraf | - |
| github-handle-links | Converts `@username` mentions to GitHub profile links | transform | GITHUB_TOKEN (optional) | in development | @choldgraf | - |
| emoji-shortcodes | Converts emoji shortcodes (`:smile:`) to unicode emojis (😊) at build time | transform | | in development | Matt Fisher | - |
| myst-annotate | Private, local highlighting (five colours, layered) and annotation (Markdown + math) of page text, with copy buttons and a sidebar for annotations, highlights and page notes; everything stays in the reader's browser | transform (anywidget) | Browser with the CSS Custom Highlight API | in development | Grady Dillon (@gradill22) | [Link](https://github.com/gradill22/myst-annotate/releases/download/v0.2.1/myst-annotate.mjs) |
