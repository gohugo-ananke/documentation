---
title: Callout
description: "Reference for the callout shortcode, which shows a note, tip, or warning in a highlighted box, and for Markdown alerts."
date: 2026-12-26T08:00:00+07:00
weight: 50
since: "2.28.0"
---

{{< since >}}

The `callout` shortcode shows a note, tip, important point, warning, or danger in a highlighted box. It uses only HTML and CSS, without JavaScript. You can also write a callout as a [Markdown alert](#markdown-alerts).

## Syntax

```go-html-template
{{</* callout */>}}Text{{</* /callout */>}}
{{</* callout "warning" "Optional title" */>}}Text{{</* /callout */>}}
{{</* callout type="warning" title="Optional title" */>}}Text{{</* /callout */>}}
```

Use positional or named arguments; Hugo stops the build if one call mixes both. The text between the tags can contain Markdown.

## Arguments

| Argument | Position | Required | Type | Default | Description |
| --- | --- | --- | --- | --- | --- |
| `type` | `0` | No | String | `note` | `note`, `tip`, `important`, `warning`, `caution`, or `danger`. |
| `title` | `1` | No | String | The translated name of the type | Title of the box. It is plain text, without Markdown. |

## Types

| Type | Use it for |
| --- | --- |
| `note` | Information that helps the reader, but is not necessary for the task |
| `tip` | A better or faster way to do something |
| `important` | Information that the reader needs to succeed |
| `warning` | A problem that can occur if the reader does not take care |
| `caution` | A risk or a bad result of an action. It looks like `danger`. |
| `danger` | A risk of damage, for example lost data |

## Examples

The smallest callout is a note with the default title:

```go-html-template
{{</* callout */>}}The shop is closed on public holidays.{{</* /callout */>}}
```

A warning with its own title, two paragraphs, and a list:

```go-html-template
{{</* callout type="warning" title="Before you delete your account" */>}}
You cannot get your data back after this step.

Download these items first:

* your invoices
* your **photos**
{{</* /callout */>}}
```

## Markdown alerts

The theme also shows Markdown alerts as callouts. This is the same syntax as on GitHub, so the text looks good in both places:

```markdown
> [!WARNING]
> You cannot get your data back after this step.
```

* **Types:** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION`, as on GitHub, and `DANGER`. Any other type, for example `[!INFO]`, looks like a note and shows its own name.
* **Title:** add it after the type, for example `> [!WARNING] Before you start`. The title can contain Markdown. GitHub does not support titles and shows such an alert as a normal quote.
* **Fold signs:** the signs `+` and `-` after the type have no effect. A callout is always open.

Other quotes do not change. Before Ananke v2.28.0, the theme showed alerts as quotes with the text `[!WARNING]`.

If your site has its own `layouts/_markup/render-blockquote.html`, Hugo uses your template and not the one from the theme. To use the callouts of the theme, remove your template.

## Shortcodes in a callout

You can use other shortcodes in a callout. Hugo removes the HTML of a nested shortcode unless your site allows HTML in Markdown:

```toml
# config/_default/hugo.toml

[markup.goldmark.renderer]
unsafe = true
```

Use this setting only if you trust all authors of your content.

## Change the colours

Each type has one accent colour for the border and the light background. The text keeps the colour of the page. To change an accent colour, add this to your [custom CSS](/customisation/custom-css/):

```css
/* assets/ananke/css/custom.css */
.ananke-callout-tip {
  --ananke-callout-accent: teal;
}
```

The classes are `ananke-callout` for all callouts, and `ananke-callout-<type>` for one type.

## Translation strings

| Key | Default English value |
| --- | --- |
| `calloutNote` | `Note` |
| `calloutTip` | `Tip` |
| `calloutImportant` | `Important` |
| `calloutWarning` | `Warning` |
| `calloutCaution` | `Caution` |
| `calloutDanger` | `Danger` |

To change a name, override the string in your project's `i18n/<language>.toml`. See [Overriding theme interface strings](/configuration/multilingual/#overriding-theme-interface-strings).

## Build messages

| Message | Cause |
| --- | --- |
| `Unknown callout type "<type>"; using note` | The type is not in the list above. The build continues and shows a note. |

## Accessibility

* The box has the role `note` and a label for screen readers. With your own title, the label also contains the type, for example "Warning: Before you delete your account".
* Each type has its own icon and name, so colour is not the only sign.
* With your own title, sighted readers see the type only through the icon and the colour. Write a title that makes the risk clear.

## Related pages

* [Shortcodes](/content/shortcodes/): all shortcodes in the theme.
* [Custom CSS](/customisation/custom-css/): how to add your own styles.
