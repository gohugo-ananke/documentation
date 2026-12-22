---
title: Business site
description: "A complete configuration for a small company site with services, an about page, and a contact form."
date: 2026-12-22T08:00:00+07:00
weight: 310
---

A site for a small company: a homepage with an introduction, a list of services with one page each, an about page, and a contact form. It has no blog. If you need only a few standalone pages, use the smaller [No-blog static site](/examples/no-blog-static-site/).

## File tree

```text
example-site/
├── config/
│   └── _default/
│       ├── hugo.toml
│       ├── module.toml
│       ├── menus.toml
│       └── params.toml
├── content/
│   ├── _index.md
│   ├── about.md
│   ├── contact.md
│   └── services/
│       ├── _index.md
│       ├── consulting.md
│       └── web-design.md
└── static/
    └── images/
        └── office.jpg
```

## Configuration

```toml
# config/_default/hugo.toml

baseURL = "https://example.com/"
locale = "en-gb"
title = "Example Company"
enableRobotsTXT = true
disableKinds = ["taxonomy", "term"]
```

`disableKinds` turns off the empty tag and category pages, because this site does not use them.

```toml
# config/_default/module.toml

[[imports]]
path = "github.com/gohugo-ananke/ananke/v2"
```

```toml
# config/_default/menus.toml

[[main]]
name = "Services"
pageRef = "/services/"
weight = 10

[[main]]
name = "About"
pageRef = "/about/"
weight = 20

[[main]]
name = "Contact"
pageRef = "/contact/"
weight = 30
```

```toml
# config/_default/params.toml

description = "Consulting and web design for small companies."
background_color_class = "bg-dark-blue"

[ananke]
show_recent_posts = false

[ananke.pages]
show_date = false
show_section_title = false

[ananke.social.follow]
networks = ["linkedin"]

[ananke.social.linkedin]
username = "example-company"
```

`show_date = false` hides the dates, and `show_section_title = false` removes the word "Services" from each card in the list. Ananke does not include the LinkedIn icon, so the link shows the text "LinkedIn". To add the icon, see [Add a LinkedIn icon](/examples/linkedin-icon/).

## Sample content

The homepage, `content/_index.md`:

```markdown
+++
title = "Example Company"
description = "Consulting and web design for small companies."
featured_image = "/images/office.jpg"
+++

We help small companies to plan, build, and improve their websites. See [our services](/services/) or [contact us](/contact/).
```

The service list, `content/services/_index.md`:

```markdown
+++
title = "Services"
description = "What we can do for you."
+++

Each project starts with a free first meeting.
```

One service, `content/services/consulting.md`:

```markdown
+++
title = "Consulting"
description = "A clear plan for your website."
weight = 10
+++

We review your current website and give you a list of improvements, sorted by effect and cost.
```

A second service, `content/services/web-design.md`:

```markdown
+++
title = "Web design"
description = "A fast and accessible website."
weight = 20
+++

We design and build your website, and we show you how to change its content.
```

The about page, `content/about.md`:

```markdown
+++
title = "About"
description = "The people behind Example Company."
+++

We are a team of three and have worked together since 2015.
```

The contact page, `content/contact.md`:

```markdown
+++
title = "Contact"
description = "We answer in one working day."
+++

Tell us about your project.

{{</* form-contact action="https://formspree.io/f/your-form-id" */>}}
```

Replace the `action` address with the address from your form service. See [Contact form](/content/shortcodes/contact-form/).

## What it looks like

The homepage shows the photo behind the title, and the introduction below it. It has no list of posts. `/services/` shows one card for each service, in the order of their `weight`. Pages without a photo have a dark blue header, and the footer has the same colour.

## Common adjustments

* Replace the site title in the header with your logo: set [`site_logo`](/configuration/general/#logo).
* Add an image to each service card: set `featured_image` in each service, and `show_list_images = true` under `[ananke.pages]`. See [Images](/content/images/).
* Put the services in a submenu: see [Menus](/configuration/menus/).
* Add a blog later: create `content/posts/`, set `show_recent_posts = true`, and set `mainSections = ["posts"]`. See [Homepage](/configuration/homepage/#which-section-recent-posts-come-from).
