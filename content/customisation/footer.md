---
title: Footer
description: "Add links, a licence, credits, or your own markup to the site footer."
date: 2026-12-26T08:00:00.000+0700
weight: 460
since: "2.27.0"
---

{{< since >}}

The footer always shows the copyright and your [social follow links](/configuration/social-media-networks/). You can add a menu, a short text, and your own markup below them. All three are optional, and you do not need to override a partial.

## Change the copyright

The footer shows the copyright symbol, the site title, and the current year. To replace the site title, set `copyright`:

```toml
# config/_default/hugo.toml

copyright = "Jane Doe"
```

Do not add the symbol or the year, because Ananke adds both. The copyright is a link to the homepage, so do not put other links in it. Use the footer text for these.

## Add a menu

Define a menu with the name `footer`. Each entry needs a `name` and a target, as in the [main menu](/configuration/menus/#the-main-menu):

```toml
# config/_default/menus.toml

[[footer]]
name = "Imprint"
pageRef = "/imprint"
weight = 10

[[footer]]
name = "Privacy policy"
pageRef = "/privacy"
weight = 20
```

The footer shows only the top level of the menu, without submenus.

## Add a licence or credits

Set `ananke.footer.text` to a short Markdown text. It is empty by default:

```toml
# config/_default/params.toml

[ananke.footer]
text = "Content: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Made with [Hugo](https://gohugo.io/) and [Ananke](https://github.com/gohugo-ananke/ananke)."
```

To show a different text on one page, set it in the front matter of the page. For a section, use `cascade`:

```yaml
ananke:
  footer:
    text: "Photos: all rights reserved."
```

## Add your own markup

For content that Markdown cannot show, for example a badge or an image, use the `footer-content` hook. It runs at the end of the footer, on every page:

```go-html-template
{{/* layouts/_partials/hooks/footer-content.html */}}
<p class="ma0 pv2 ph3">
  <img src="{{ "images/badge.png" | relURL }}" width="88" height="31" alt="Member of the example web ring">
</p>
```

To add content before or after the complete footer, use the [`footer-before` and `footer-after` hooks](/customisation/hooks-and-filters/all/#layout-hooks).

## Common problems

* **The new elements do not appear:** check whether your site has its own `layouts/_partials/site-footer.html`. It replaces the footer of the theme, so remove it, or copy the changes from the theme.
* **A footer menu appears after an update:** before Ananke v2.27.0, the theme ignored a menu with the name `footer`. If you do not want to show it, remove or rename the menu.

To change the background, see [Colours](/customisation/colours/).
