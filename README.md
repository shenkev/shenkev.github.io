# Kevin Shen's academic website

A minimal academic website built with Jekyll for GitHub Pages. Text is written in Markdown; shared HTML layouts and CSS handle presentation. JavaScript reconstructs the email address, renders LaTeX equations with MathJax, and opens external website links in new tabs. Internal navigation stays in the current tab; this also applies automatically to new Markdown links.

## Edit content

| File | Content |
| --- | --- |
| `_sections/about.md` | Biography |
| `_sections/news.md` | News and updates |
| `_sections/education.md` | Degrees and institutions |
| `_sections/research.md` | Research section |
| `_sections/publications.md` | Publications |
| `_sections/personal-life.md` | Personal life |
| `projects/project-1.md` (and 2, 3) | Individual project pages |
| `_data/profile.yml` | Name, header name, role, affiliation, photo |

Keep the YAML metadata between the `---` lines at the top of each file. Write paragraphs, lists, headings, and links below it using normal Markdown. Homepage section titles come from `title` in that metadata.

```markdown
A paragraph with **emphasis** and [a link](https://example.com).

- First item
- Second item

## A subsection

![Figure description](/resources/figure.png)
```

`index.md` selects the homepage layout and section order. `_layouts/` and `_includes/` contain the shared HTML structure. `styles.css` controls the appearance. Profile links are in `_includes/profile.html`; email reconstruction is in `contact.js`.

## Add a project

Copy an existing project Markdown file. Update its `title`, `order`, and unique `permalink` in the metadata. The Projects dropdown automatically lists all pages using `layout: project`, sorted by `order`. Existing project URLs remain `/projects/project-1.html`, etc.

## Preview locally

Install Ruby and Bundler, then run from this directory:

```sh
bundle install --path vendor/bundle
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Visit http://127.0.0.1:4000. Markdown edits rebuild automatically; restart the server after editing `_config.yml`.

To build without starting a server:

```sh
bundle exec jekyll build
```

Generated HTML is written to `_site/` (ignored by Git). Do not edit generated files. Opening source files directly or serving the repository with Python will not render Jekyll templates. To use a plain HTTP server after building, run `python3 -m http.server 8000 --directory _site`.

## Publish on GitHub Pages

Commit and push the source files. In **Settings → Pages**, choose **Deploy from a branch**, select your publishing branch, and choose **/ (root)**. GitHub Pages builds Jekyll automatically. Do not add a `.nojekyll` file or commit `_site/`.

The site uses Jekyll 3.10 and standard Liquid/Kramdown features, without custom plugins. See [GitHub's Jekyll setup documentation](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/creating-a-github-pages-site-with-jekyll).

## LaTeX equations

MathJax renders equations on every page (JavaScript and an internet connection are needed to load it from the CDN). Use Kramdown's double-dollar delimiters for both inline and displayed math. Single-dollar delimiters are not enabled.

Inline, within a paragraph:

```markdown
The value is $$V(s) = \max_a Q(s,a)$$ under the optimal policy.
```

Displayed, with blank lines around the block:

```markdown
$$
Q(s,a) = r(s,a) + \gamma \sum_{s'} P(s' \mid s,a)V(s')
$$
```

For multiple lines:

```markdown
$$
\begin{aligned}
V(s) &= \max_a Q(s,a) \\
\pi^*(s) &= \arg\max_a Q(s,a)
\end{aligned}
$$
```

Write these directly in `_sections/*.md` or project Markdown files, without code fences. Use `\mid` or `\vert` instead of a literal pipe in inline equations to avoid Markdown table parsing. This supports LaTeX math notation, not full LaTeX documents or arbitrary packages. See [Kramdown math syntax](https://kramdown.gettalong.org/syntax.html#math-blocks) and [MathJax](https://docs.mathjax.org/en/v4.0/web/start.html).

## Figure size and alignment

Each project figure has an attribute line immediately beneath it (no blank line). This sets the width and alignment of the enclosing paragraph, preserving the clickable full-size image:

```markdown
[![Figure description](https://example.com/figure.svg)](https://example.com/figure.svg)
{: .figure-center style="width: 80%;"}
```

Change `figure-center` to `figure-left` or `figure-right`. Set `width` to a percentage of the content column, such as `60%`, or a fixed size such as `480px`. All figures are capped at the available width on small screens. These alignments position the figure without wrapping text around it. At `100%` width, all three alignments look the same; choose a smaller width to see the alignment.
