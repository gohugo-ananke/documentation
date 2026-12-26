---
title: Translation status
description: "Which languages the theme's interface texts support, how complete each language is, and who translated it."
date: 2026-12-26T00:00:00+07:00
weight: 150
---

This page shows the translations of Ananke's own interface texts, such as "read more" and the labels of the contact form. It does not cover the content of your site or this documentation.

## Languages

The data comes from the theme version that this site uses, and changes with each theme release.

{{< translation-status >}}

## What the status means

* 🟢 **Finished:** all texts are translated, and a person wrote or checked each one.
* 🟡 **Needs a check:** all texts are translated, but no person has checked some of them.
* 🔴 **Incomplete:** some translations are missing, or the English text changed after the translation.

The column "Origin" shows how the current translations were made: by a person, or by AI and other machine translation. The column "Checked" counts the texts that a person translated or confirmed. For some old translations, the origin is unknown. They count as not checked.

If a text has no translation, your site shows it in its default language. If the default language has no translation either, newer texts show in English, and older ones stay empty. To add or change a text on your own site, see [Overriding theme interface strings](/configuration/multilingual/#overriding-theme-interface-strings).

## Help with your language

You can add missing translations, check AI translations, or add a new language. The [translation section of the theme's contributing guide](https://github.com/gohugo-ananke/ananke/blob/development/CONTRIBUTING.md#translations) explains the steps. Each language has its own branch, for example `i18n/de-updates` for German.
