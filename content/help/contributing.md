---
title: Contributing to the documentation
description: "The writing rules for pages in this documentation."
date: 2026-06-06T08:00:00.000+0700
weight: 200
aliases:
  - /contributing/
  - /contributing/documentation-style/
---

These rules keep Ananke's documentation beginner-friendly and consistent. Follow
them when adding or editing pages.

## Principles

* **Use simple language.** Write for someone new to Hugo. Avoid jargon, or
  explain it the first time.
* **Do not assume Hugo knowledge.** Do not rely on the reader knowing Hugo's
  template lookup order, configuration merging, or section rules — link to the
  relevant explanation instead.
* **Avoid undocumented magic values.** If a value matters (a class name, a slug,
  a path), say where it comes from and what valid values look like.

## Document types

Each page serves one reader need. Choose the type before you write:

* A **tutorial** teaches a new reader by a guided exercise with a visible result. See [Tutorials](/tutorials/).
* A **how-to guide** gives the steps for one task on the reader's own site. See [How-to guides](/how-to/).
* A **reference** page lists exact facts: names, types, defaults, scope, and supported releases. Short examples are allowed. See [Reference](/reference/).
* An **explanation** describes how parts fit together and why. It links to tasks and reference material instead of repeating them. See [Explanation](/explanation/).

Give each fact one owner page and link to it from other pages. If a page serves two reader needs, split it, keep the old address for the main part, and keep important fragment links working. The [contributing guide](https://github.com/gohugo-ananke/documentation/blob/main/CONTRIBUTING.md#page-skeleton) gives a structure for each type.

## Where to put a new page

The folder shows the topic of a page, and the entry pages show its document type. Select the folder first:

| The page is about | Folder |
| --- | --- |
| Installation, updates, and supported Hugo versions | `content/get-started/` |
| Settings in the site configuration | `content/configuration/` |
| Writing pages: front matter, images, and taxonomies | `content/content/` |
| One shortcode | `content/content/shortcodes/` |
| Design, CSS, partials, and templates | `content/customisation/` |
| Hooks | `content/customisation/hooks-and-filters/` |
| A complete example site, or a short recipe | `content/examples/` |
| A guided exercise for new readers | `content/tutorials/` |
| A concept or a design choice that involves several topics | `content/explanation/` |
| Building and publishing a site on one hosting provider | `content/hosting/` |
| Another task that involves several topics | `content/how-to/` |
| Problems, and work on Ananke itself | `content/help/` |

Then make the page easy to find:

1. Set `weight` to put the page in the correct position in its section.
2. Add a link to the entry page of its document type: [Tutorials](/tutorials/), [How-to guides](/how-to/), [Explanation](/explanation/), or [Reference](/reference/).
3. Add a link to the `_index.md` of the section, if that page has a list of topics.
4. Add the page to `config/_default/menus.toml` only if most readers need it. The [overview](/overview/) lists all pages automatically.

If you move a page, add its old address to `aliases` in the front matter.

## Sample content for tests

You do not need to write a test site for each feature. The theme repository has a small Hugo site for most features in [`tests/fixtures/`](https://github.com/gohugo-ananke/ananke/tree/development/tests/fixtures), for example `social-links` and `page-toc`. Use its content and configuration to check the behaviour that you describe. The file [`tests/catalog.yaml`](https://github.com/gohugo-ananke/ananke/blob/development/tests/catalog.yaml) connects each option and shortcode to its tests and its documentation page. If a feature has no fixture, add one in the theme repository, as described in its [test guide](https://github.com/gohugo-ananke/ananke/blob/development/tests/README.md).

## Examples

* **Prefer full examples over fragments.** A reader should be able to copy an
  example and have it work, not assemble it from pieces.
* **Always say where a file goes.** Start every code block that represents a
  file with a comment naming its path, for example
  `# config/_default/params.toml` or a `+++` front matter block.
* **Use TOML first.** TOML is the default example format. YAML and JSON are
  optional follow-up examples, not required.
* **State the expected result.** After an example, briefly describe what the
  reader should see once they apply it.

## Configuration paths

* Use `config/_default/params.toml` for theme options, and write them without `params`, for example `[ananke]`. A `[params]` table in this file has no effect. Use `[params]` only in examples for `hugo.toml`.
* Say whether an example is site configuration or page front matter.
* When installation method matters, say whether the example is for Hugo Modules
  or Git submodules.
* Use the current module path `github.com/gohugo-ananke/ananke/v2` in
  installation examples.

## Parameter names

* Use the table where the theme reads each option. Most options are in the `[ananke]` namespace, for example `ananke.show_recent_posts`. Some current options are flat `params` values, for example `recent_posts_number`. The [configuration reference](/configuration/reference/) shows the table for each option. Document a deprecated parameter only as a deprecation note, never as the recommended form.
* Verify a parameter against the theme before documenting it, rather than
  copying it from an older page.

## Defaults before overrides

* Explain a feature's **default** behaviour first, then how to override it.
* Make clear when a setting is optional and what happens if it is omitted.
* Keep guidance consistent across pages — if two pages mention the same setting,
  they should agree and, where useful, link to one canonical explanation.
