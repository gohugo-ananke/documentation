---
title: Portfolio site
description: "A complete configuration for a portfolio with image cards, one page for each project, and project tags."
date: 2026-12-22T08:00:00+07:00
weight: 320
---

A portfolio for a designer, photographer, or developer: the homepage shows the newest projects with an image, each project has its own page and images, and tags group the projects.

## File tree

```text
example-site/
├── config/
│   └── _default/
│       ├── hugo.toml
│       ├── module.toml
│       ├── menus.toml
│       └── params.toml
└── content/
    ├── _index.md
    ├── about.md
    └── projects/
        ├── _index.md
        ├── city-map/
        │   ├── index.md
        │   ├── cover.jpg
        │   └── detail.jpg
        └── tea-packaging/
            ├── index.md
            └── cover.jpg
```

Each project is a [page bundle](/content/images/#page-bundle-images): a folder with the page and its images.

## Configuration

```toml
# config/_default/hugo.toml

baseURL = "https://example.com/"
locale = "en-gb"
title = "Jane Doe"
enableRobotsTXT = true

[taxonomies]
tag = "tags"
```

```toml
# config/_default/module.toml

[[imports]]
path = "github.com/gohugo-ananke/ananke/v2"
```

```toml
# config/_default/menus.toml

[[main]]
name = "Projects"
pageRef = "/projects/"
weight = 10

[[main]]
name = "About"
pageRef = "/about/"
weight = 20
```

```toml
# config/_default/params.toml

mainSections = ["projects"]
recent_posts_number = 6
read_more_copy = "View project"

[ananke]
show_recent_posts = true

[ananke.pages]
show_date = false
show_list_images = true
```

`mainSections` makes the homepage list projects instead of blog posts. `show_list_images` adds the image of each project to the cards on `/projects/`; the homepage cards always show it.

## Sample content

The homepage, `content/_index.md`:

```markdown
+++
title = "Jane Doe"
description = "Illustration and packaging design."
+++

I draw maps and design packaging for small brands.
```

The project list, `content/projects/_index.md`:

```markdown
+++
title = "Projects"
description = "Selected work."
+++
```

One project, `content/projects/city-map/index.md`:

```markdown
+++
title = "City map"
date = 2026-05-10T10:00:00+07:00
description = "An illustrated map for visitors."
featured_image = "cover.jpg"
tags = ["illustration", "maps"]
+++

The map shows forty places in the old town.

![Detail of the map with the river and two bridges.](detail.jpg)
```

A second project, `content/projects/tea-packaging/index.md`:

```markdown
+++
title = "Tea packaging"
date = 2026-03-02T10:00:00+07:00
description = "Boxes for five types of tea."
featured_image = "cover.jpg"
tags = ["packaging"]
+++

Each box uses one colour and one plant.
```

The about page, `content/about.md`:

```markdown
+++
title = "About"
+++

I work from Bangkok for clients in Asia and Europe.
```

## What it looks like

The homepage shows the introduction and up to six projects, the newest first, each with its cover image and a "View project" link. Each project page uses its cover as the header image and shows its tags below the text. `/tags/packaging/` lists all projects with that tag.

The `date` of a project sets its position in the list, but the site does not show it.

## Common adjustments

* Set your own order: add `weight` to the front matter of each project. Projects with a low `weight` come first.
* Make the header image lighter or darker: see [Page headers](/customisation/hero-section/).
* Hide the project title in the header image: set `omit_header_text = true` in the front matter of the project.
* Add links to your social profiles: see [Social media networks](/configuration/social-media-networks/).
