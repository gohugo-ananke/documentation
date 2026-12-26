---
title: Homepage
description: "Control the homepage text and the list of recent posts below it."
date: 2026-06-06T08:00:00.000+0700
weight: 200
---

The homepage is built from two parts: the body copy you write in your homepage
content file, and an optional list of recent posts that Ananke adds below it.

## The homepage content file

The text at the top of the homepage comes from `content/_index.md`. Whatever you
write in the body of that file is rendered as the homepage introduction:

```markdown
+++
title = "Welcome"
featured_image = "/images/home.jpg"
+++

This is the homepage introduction. Write anything you like here — it is
rendered as the top of the homepage.
```

If `content/_index.md` does not exist, the homepage shows only the recent posts
(if enabled) and no introduction text.

## Recent posts

By default Ananke lists recent posts below the homepage introduction. Toggle
this with `show_recent_posts` under the `ananke` namespace:

```toml
# config/_default/params.toml

[ananke]
show_recent_posts = true
```

Set it to `false` to hide the list entirely (see
[A homepage without blog posts](#a-homepage-without-blog-posts)).

## How many posts appear

The number of recent posts shown is controlled by `recent_posts_number`, which
defaults to `3`:

```toml
# config/_default/params.toml

recent_posts_number = 3
```

After the first `recent_posts_number` posts (shown as summary cards), the
homepage adds a "More" list with links to the next few posts, so visitors can
reach older content without a full archive page.

{{< since "2.25.0" >}}

Below the "More" list, the homepage links to the list page of each [main section](#which-section-recent-posts-come-from) that has posts, for example "All Posts". The link text uses the title of the section, which you can set in its `_index.md`. To change the word "All", set `allTitle` in your site's `i18n/<language>.toml` file:

```toml
[allTitle]
other = "Browse all {{.Title }}"
```

The "More" list and these links show only when the site has more posts than `recent_posts_number`.

> [!NOTE]
> `show_recent_posts` lives under the `[ananke]` table, while
> `recent_posts_number` is directly under the site parameters, outside that table. This is intentional —
> copy each example to the file and table that it shows.

## Which section recent posts come from

Recent posts are drawn from your site's main sections. If you do not set them, Hugo uses the section with the most pages, which is not always your blog. To select the section, for example `posts` or `blog`, set `mainSections`:

```toml
# config/_default/params.toml

mainSections = ["posts"]
```

Posts are in Hugo's default order: by `weight` first, then by date with the newest first, then by title. A post with a `weight` in its front matter therefore comes before newer posts without one. To use a different order, see [Order of the posts](#order-of-the-posts).

## Order of the posts

{{< since "2.28.0" >}}

Set `order_by` to select the field that sorts the recent posts, and `order_direction` to select the direction. This example shows the oldest posts first:

```toml
# config/_default/params.toml

[ananke.home]
order_by = "date"
order_direction = "asc"
```

| `order_by` | Sorts by | Direction when `order_direction` is empty |
| --- | --- | --- |
| `weight` (default) | Hugo's default order: `weight`, then the newest date, then the title | `asc` |
| `date` | Date of the post, without its `weight` | `desc`, the newest first |
| `publishdate` | Publication date | `desc`, the newest first |
| `lastmod` | Date of the last change | `desc`, the newest first |
| `title` | Title | `asc`, from A to Z |

The order applies to the summary cards and to the "More" list. If you use more than one main section, Ananke sorts the posts of all these sections together. An invalid value gives a warning in the build output, and Ananke uses the default.

You can also set both options in the front matter of the homepage, for example to use a different order for one language. Front matter has priority over the site configuration:

```toml
# content/_index.md, between the +++ lines

[params.ananke.home]
order_by = "title"
```

These options change only the homepage. Section pages, such as `/posts/`, keep Hugo's default order.

## A homepage without blog posts

For a static site or a simple landing page with no post list, disable recent
posts and write your content in `content/_index.md`:

```toml
# config/_default/params.toml

[ananke]
show_recent_posts = false
```

```markdown
+++
title = "My Studio"
featured_image = "/images/studio.jpg"
+++

We design and build things. Get in touch to start a project.
```

The homepage then shows just your introduction and hero image.

## Content alignment

The homepage introduction can be aligned left, centre, or right with
`ananke.home.content_alignment` (the default is `center`):

```toml
# config/_default/params.toml

[ananke.home]
content_alignment = "left"
```

## The homepage hero image

The large image at the top of the homepage is the homepage's `featured_image`,
set in the front matter of `content/_index.md` as shown above. The lookup rules,
static vs page-bundle paths, and the colour fallback when no image is set are
all described in [Page headers](/customisation/hero-section/).
