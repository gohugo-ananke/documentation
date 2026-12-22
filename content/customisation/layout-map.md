---
title: Layout map
description: "Find the template file that renders each type of page, and see how Hugo selects it."
date: 2026-06-06T08:00:00.000+0700
weight: 700
aliases:
  - /contributing/layout-map/
---

This page maps Ananke's templates to the pages they render. It is aimed at
contributors and advanced users who want to find the right file quickly.

## Which template renders which page

This table applies to Ananke v2.25.0, without templates in your own project:

| Page | Hugo page kind | Template | Example URL |
| --- | --- | --- | --- |
| Homepage | `home` | `layouts/home.html` | `/` |
| Section list | `section` | `layouts/list.html` | `/posts/` |
| Section list with the type `post` | `section` | `layouts/post/list.html` | `/post/` |
| All terms of a taxonomy | `taxonomy` | `layouts/taxonomy.html` | `/tags/` |
| All pages with one term | `term` | `layouts/list.html` | `/tags/hugo/` |
| Single page or post | `page` | `layouts/single.html` | `/about/`, `/posts/my-post/` |
| Single page with the type `page` | `page` | `layouts/page/single.html` | `/page/imprint/` |
| Not found | `404` | `layouts/404.html` | any missing URL |

The type of a page is the name of its top-level section, unless its front matter sets `type`. A page in `content/page/` therefore uses `page/single.html`. A page directly in `content/`, such as `content/about.md`, uses `single.html`.

## Find the template for one page

Answer these questions in order, and stop at the first match:

1. **Does the front matter set `layout`?** With `layout = "project"`, Hugo uses `layouts/project.html` from your project. Ananke has no templates for this key. If no template has that name, continue with the next question.
2. **Is it the homepage, `content/_index.md`?** Hugo uses `home.html`.
3. **Is it the overview of a taxonomy, such as `/tags/`?** Hugo uses `taxonomy.html`.
4. **Is it a section, or the page of one term, such as `/tags/hugo/`?** Hugo uses `list.html`. For a section with the type `post`, it uses `post/list.html`.
5. **Is it any other content page?** Hugo uses `single.html`. For a page with the type `page`, it uses `page/single.html`.

A template in your own project can change each answer. A file at the same path replaces the theme file. A more specific file, such as `layouts/section.html` or `layouts/posts/single.html`, takes precedence for the pages that it matches. See [Hugo's template lookup order](https://gohugo.io/templates/lookup-order/) for all rules.

To select another template for one page, set `layout` or `type` in its front matter:

```toml
+++
title = "My project"
layout = "project"
+++
```

This page needs `layouts/project.html` in your project. With `type = "page"` instead, the page uses the theme's simpler `page/single.html`, which has no date, share links, or taxonomy links.

## Summary cards

The template of a list also selects the template of its cards:

| List | Card template |
| --- | --- |
| Recent posts on the homepage | `layouts/summary-with-image.html` |
| Section list, and pages with one term | `layouts/summary.html`, or `layouts/summary-with-image.html` when [`ananke.pages.show_list_images`](/configuration/reference/#dates-section-titles-and-list-cards) is `true` |
| All terms of a taxonomy | `layouts/summary.html` |

For pages with the type `post`, `layouts/post/summary.html` replaces `layouts/summary.html`.

## Show the templates of your own site

Hugo can list the templates that a build uses. Run this command in your project:

```bash
hugo --templateMetrics
```

The last column of the output shows the template names. A template from your project has the same name as the theme file that it replaces.

## The base template

`layouts/baseof.html` is the shell every page is built on. It defines the
`<head>` (title, meta description, robots meta, canonical link, Open Graph /
Twitter / schema metadata, styles, and scripts) and wraps the page in blocks —
`title`, `header`, `main`, `footer`, and `head` — that the other templates fill
in.

## Important partials

Partials live in `layouts/_partials/`:

* `site-header.html` — the hero/header on the homepage and list pages.
* `page-header.html` — the header on single pages.
* `site-navigation.html` — the main menu with its submenus, logo, and follow links.
* `navigation/menu.html` — reusable main-menu renderer with per-call mode selection.
* `site-footer.html` — the footer.
* `social/follow.html` and `social/share.html` — social follow and share links.
* `categories.html` and `tags.html` — taxonomy links on single pages.
* `hook.html` — renders [layout hooks](/customisation/hooks-and-filters/) at defined points.
* `site-style.html` and `site-scripts.html` — the CSS and JS pipelines.

## Shortcodes

Shortcodes live in `layouts/_shortcodes/`:

* `form-contact.html` — the [contact form](/content/shortcodes/contact-form/).
* `page-index.html` — lists all regular pages of the site, grouped by top-level section.

See the [Shortcodes reference](/content/shortcodes/) for usage.

Header partial overrides are deprecated. For supported header extension points and migration, see [Header layout and hooks](/customisation/header/).

## Overriding any of these

You can replace any template or partial from your own project without editing
the theme. See [Overriding partials](/customisation/overriding-partials/) for
the safe pattern and Hugo's
[template lookup order](https://gohugo.io/templates/lookup-order/) for the rules
Hugo follows.
