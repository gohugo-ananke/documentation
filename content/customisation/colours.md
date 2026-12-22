---
title: Colours
description: "Change the colours of the site with Tachyons classes."
date: 2026-01-16T08:00:00.000+0700
weight: 100
---

Ananke styles colours and typography with [Tachyons](https://tachyons.io/)
utility classes. You choose a class name (for example `bg-blue` or `near-black`)
and the theme applies it. This page lists the class-based settings.

## How the theme uses classes

Each setting below takes a Tachyons class as its value. Background colours use
the `bg-` prefix (for example `bg-navy`); text colours use the colour name
directly (for example `near-white`). Browse the available values in the
[Tachyons skins reference](https://tachyons.io/docs/themes/skins/).

## Background colour

`background_color_class` sets the colour used for the header when there is no
featured image, and for the footer. The default is `bg-black`:

```toml
# config/_default/params.toml

[params]
background_color_class = "bg-blue"
```

See [Page headers → fallback](/customisation/hero-section/#choose-the-fallback-colour).

## Header text colour

{{< since "2.25.0" >}}

`header_text_color` sets the colour of the title and the description in the header. Use it when the default light text is hard to read on your `background_color_class`:

```toml
# config/_default/params.toml

[params]
background_color_class = "bg-light-red"
header_text_color = "near-black"
```

The site value applies only to headers without an image. Header images have a dark overlay, so they keep the light default text. To change the text on an image, set `header_text_color` in the front matter of the page, or in a cascade for a section:

```toml
# content/posts/_index.md
+++
title = "Posts"
[params]
featured_image = "/images/posts.jpg"
header_text_color = "gold"
+++
```

This setting does not change the navigation or the footer. For navigation links, see the [navigation options](/configuration/reference/#header-and-navigation).

## Body and font classes

`body_classes` sets the classes on the `<body>` element — typically a typeface
and a page background. The default is a near-white background with the Avenir
typeface:

```toml
# config/_default/params.toml

[params]
body_classes = "avenir bg-near-white"
```

This produces `<body class="avenir bg-near-white">`. Pick a typeface from the
[Tachyons font-family list](https://github.com/tachyons-css/tachyons/blob/v4.7.0/src/_font-family.css)
and a background from the
[skins list](https://github.com/tachyons-css/tachyons/blob/v4.7.0/src/_skins.css#L96).

## Content text colour

`text_color` sets the colour of the main content text. Set it globally or per
page (front matter wins over the site value). The default is `mid-gray`:

```toml
# config/_default/params.toml

[params]
text_color = "near-black"
```

The value must be a valid Tachyons colour class.

## Post content typeface

`body_classes` does not change the font used inside post content. Use
`post_content_classes` for that (default `serif`):

```toml
# config/_default/params.toml

[params]
post_content_classes = "lato"
```

## Header and hero classes

The hero/header has its own class settings — `featured_image_class`,
`cover_dimming_class`, and `header_section_class`. These are documented with
examples in [Page headers](/customisation/hero-section/).

## Content link colours

Links inside content use Tachyons `dark-blue` (`#00449E`) by default and `navy` (`#001B44`) on hover and keyboard focus. These colours provide contrast on the default white and near-white surfaces. Summary cards use `mid-gray` (`#555555`) for their text, dates, and section labels.

These defaults do not guarantee contrast on custom backgrounds. If you override the content link colours with custom CSS, check normal, hover, and focus states.

## Accessibility and contrast

> [!WARNING]
> Always check colour contrast. Light text on a light background (or dark on
> dark) fails accessibility guidelines and is hard to read. When you change
> `background_color_class`, `body_classes`, or `text_color`, verify the
> combination meets at least
> [WCAG AA contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
> (4.5:1 for body text).

Safe starting points keep strong contrast, for example dark text on a light
background (`text_color = "near-black"` with `body_classes = "... bg-near-white"`)
or light text on a dark header (`background_color_class = "bg-black"`).
