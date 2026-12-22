---
title: Table of contents
description: "Show a table of contents on a page, set its heading levels, and include headings from shortcodes."
date: 2026-12-22T08:00:00+07:00
weight: 550
---

Ananke can show Hugo's table of contents next to the content of a single page. It is off by default.

## Show it on one page

Set `toc` in the front matter of the page:

```toml
+++
title = "A long article"
toc = true
+++
```

The page shows a box with links to its headings. On wide screens, the box is beside the text.

## Show it on all pages

Use `cascade` in the site configuration:

```toml
# config/_default/hugo.toml

[[cascade]]
[cascade.params]
toc = true
[cascade.target]
kind = "page"
```

To hide the table of contents on one page of such a site, set `toc = false` in its front matter. For one section only, set the [cascade](https://gohugo.io/content-management/front-matter/#cascade) in the section's `_index.md`.

## Set the heading levels

By default, Hugo lists headings of level 2 and level 3. This example adds level 4 for the whole site:

```toml
# config/_default/markup.toml

[tableOfContents]
startLevel = 2
endLevel = 4
ordered = false
```

| Key | Type | Default | Effect |
| --- | --- | --- | --- |
| `startLevel` | Integer | `2` | The highest heading level in the list. |
| `endLevel` | Integer | `3` | The lowest heading level in the list. |
| `ordered` | Boolean | `false` | `true` makes a numbered list. |

## Include headings from shortcodes

The table of contents contains only the headings that Hugo finds while it converts the Markdown of the page. The notation of the shortcode call decides if its headings are part of that Markdown:

| Call | Shortcode output | In the table of contents |
| --- | --- | --- |
| `{{%/* chapter */%}}` | A Markdown heading, such as `## Chapter` | Yes |
| `{{%/* chapter */%}}` | An HTML heading, such as `<h2>Chapter</h2>` | No |
| `{{</* chapter */>}}` | Any heading | No |

Thus, for a heading that must be in the list, write Markdown in the shortcode template and call the shortcode with percent signs. This example uses the title from the call:

```go-html-template
{{/* layouts/_shortcodes/chapter.html */}}
## {{ .Get "title" }}
```

```markdown
{{%/* chapter title="Installation" */%}}
```

The table of contents then contains a link to "Installation". See [Hugo's shortcode documentation](https://gohugo.io/templates/shortcode/) for the difference between the two notations.

## Common problems

* **The box is empty:** the page has no headings of the listed levels.
* **The box does not show on a page with the type `page`:** use Ananke v2.25.0 or later.
