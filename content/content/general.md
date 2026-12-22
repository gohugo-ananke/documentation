---
title: Authors and read more links
description: "Show the author of a page, and find the settings for read more links and reading time."
date: 2026-01-16T08:00:00.000+0700
weight: 200
---

## Author

Add an author to a page by setting the `author` key in its front matter. The author is shown below the title on single pages and on image summary cards.

```yaml
---
title: My First Post
author: Jane Doe
---
```

To set a default author for the whole site, add `author` to your site parameters. Page front matter overrides the site default.

```toml
# config/_default/params.toml

author = "Jane Doe"
```

You can credit more than one author by providing a list. The names are joined with commas.

```yaml
---
title: A Collaborative Post
author:
  - Jane Doe
  - John Smith
---
```

Author names are rendered as Markdown, so you can link to a profile:

```yaml
author: "[Jane Doe](https://example.com/jane)"
```

The translated word "By" stands before the names. To change it, set `by` in your site's `i18n/<language>.toml` file.

> [!WARNING]
> Before Ananke v2.25.0, image summary cards showed the fixed English word "By" and did not render Markdown or lists, and single pages did not show the word.

A publication date is added with Hugo's standard `date` front matter key. See [Show or hide dates on pages](/configuration/general/#show-or-hide-dates-on-pages) for controlling whether dates appear, and [Localize date format](/configuration/general/#localize-date-format) for changing the format.

## Read more link

To change the text of the "read more" link on summary cards, for all pages, one language, one section, or one page, see [The read more link](/content/summaries-and-reading-time/#the-read-more-link).

## Reading time and word count

To show the reading time and word count on single pages, see [Summaries and reading time](/content/summaries-and-reading-time/#reading-time-and-word-count).
