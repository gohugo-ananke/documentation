---
title: Add a cookie consent dialogue
description: "Ask visitors for consent with a self-hosted tool, and keep Google Analytics off until they agree."
date: 2026-12-26T08:00:00+07:00
weight: 200
---

Ananke does not include a cookie consent dialogue. Use this guide to add one with [CookieConsent](https://cookieconsent.orestbida.com/), an open-source tool (MIT licence) that you host on your own site. You add it with [hooks](/customisation/hooks-and-filters/introduction/), so you do not change the theme.

> [!NOTE]
> This guide explains the technical steps. It is not legal advice, and a dialogue alone does not make a site compliant. Check which rules apply to you and your visitors.

## Check if you need a dialogue

Ananke itself sets no cookies. In many regions, you need consent only when you add something that stores data on the visitor's device or tracks the visitor, for example:

* analytics, such as [Google Analytics](/configuration/analytics/)
* [comments](/customisation/comments/) from Disqus or Commento
* embedded videos, maps, or social media posts
* advertising

If you use none of these, you possibly need no dialogue. For the rules in the European Union, start with the [Your Europe guide to cookies on websites](https://europa.eu/youreurope/business/dealing-with-customers/data-protection/online-privacy/index_en.htm).

> [!IMPORTANT]
> A dialogue does not stop any script on its own. You must also change each script so that it waits for consent. Steps 4 and 6 show how.

## 1. Add the files to your site

Download these two files and save them in `static/cookieconsent/` in your site:

* [cookieconsent.css](https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.3.1/dist/cookieconsent.css)
* [cookieconsent.esm.js](https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3.3.1/dist/cookieconsent.esm.js)

This guide uses version 3.3.1. When you host the files yourself, the dialogue does not send a request to another server before the visitor agrees.

## 2. Configure the dialogue

Create this file next to the two downloaded files. Change the texts so that they describe your site.

```js
// static/cookieconsent/config.js
import * as CookieConsent from "./cookieconsent.esm.js";

CookieConsent.run({
  categories: {
    necessary: {
      enabled: true,
      readOnly: true,
    },
    analytics: {
      autoClear: {
        // Delete the Google Analytics cookies when a visitor withdraws consent.
        cookies: [{ name: /^_ga/ }],
        reloadPage: true,
      },
    },
  },
  language: {
    default: "en",
    translations: {
      en: {
        consentModal: {
          title: "Cookies on this site",
          description:
            "With your consent, we use analytics cookies to understand how visitors use this site.",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          showPreferencesBtn: "Manage preferences",
        },
        preferencesModal: {
          title: "Cookie preferences",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          savePreferencesBtn: "Save preferences",
          closeIconLabel: "Close",
          sections: [
            {
              title: "Necessary cookies",
              description: "This cookie stores your choice. You cannot turn it off.",
              linkedCategory: "necessary",
            },
            {
              title: "Analytics cookies",
              description:
                "These cookies help us to understand how visitors use this site.",
              linkedCategory: "analytics",
            },
          ],
        },
      },
    },
  },
});
```

The `analytics` category is off until the visitor turns it on. The `reloadPage` setting reloads the page when a visitor withdraws consent, because a script that already runs does not stop on its own.

If your site has more than one language, add a translation for each language and set `autoDetect: "document"` below `default`. The dialogue then uses the language of the page. See the [CookieConsent language guide](https://cookieconsent.orestbida.com/advanced/language-configuration.html).

## 3. Load the dialogue with hooks

Create these two partials in your site. If you already have one of these files, add the lines to it.

```go-html-template
{{/* layouts/_partials/hooks/head-end.html */}}
<link rel="stylesheet" href="{{ "cookieconsent/cookieconsent.css" | relURL }}">
```

```go-html-template
{{/* layouts/_partials/hooks/body-end.html */}}
<script type="module" src="{{ "cookieconsent/config.js" | relURL }}"></script>
```

The dialogue now opens on every page until the visitor makes a choice.

## 4. Make Google Analytics wait for consent

If you set an ID in `services.googleAnalytics`, the theme adds Hugo's Google Analytics script to the page head. This script starts immediately, also when the dialogue is open.

Keep the ID in your configuration, and replace the script with your own partial:

```go-html-template
{{/* layouts/_partials/google_analytics.html */}}
{{- with site.Config.Services.GoogleAnalytics.ID }}
<script type="text/plain" data-category="analytics" async src="https://www.googletagmanager.com/gtag/js?id={{ . }}"></script>
<script type="text/plain" data-category="analytics">
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", "{{ . }}");
</script>
{{- end }}
```

The browser does not run a script with the type `text/plain`. CookieConsent starts it when the visitor accepts the category in `data-category`.

This partial replaces Hugo's own template, so Hugo's `privacy.googleAnalytics` settings, such as `respectDoNotTrack`, no longer have an effect. As before, the theme adds the script only in production builds.

## 5. Let visitors change their choice

Add a button to the footer that opens the preferences again. The `footer-content` hook is available from Ananke v2.27.0.

```go-html-template
{{/* layouts/_partials/hooks/footer-content.html */}}
<button type="button" data-cc="show-preferencesModal">Cookie preferences</button>
```

On an older version, use the `footer-before` hook.

## 6. Make other scripts wait for consent

Use the same two attributes for every other script that needs consent: `type="text/plain"` and `data-category`. For example, this partial replaces the theme's built-in Commento script:

```go-html-template
{{/* layouts/_partials/commento.html */}}
<div id="commento"></div>
<script type="text/plain" data-category="comments" defer src="{{ site.Params.commentoPath | default "https://cdn.commento.io/js/commento.js" }}"></script>
```

Then add the new category to `categories` in `config.js`, and add a section with the same `linkedCategory` to `sections`:

```js
comments: {},
```

If a visitor withdraws consent for this category, the script stops only after the next page load.

For Disqus, create your own `layouts/_partials/disqus.html` in the same way. See [Overriding partials](/customisation/overriding-partials/).

Embedded videos and maps are frames, not scripts, so these attributes do not stop them. See the [CookieConsent guide for frames](https://cookieconsent.orestbida.com/advanced/iframemanager-setup.html). For the embedded shortcodes in Hugo, also read the [Hugo privacy configuration](https://gohugo.io/configuration/privacy/).

## Check the result

Test a production build, because the theme does not add Google Analytics in development:

```bash
hugo server --environment production
```

1. Open the site in a private browser window, and open the network panel of the developer tools.
2. Reload the page. The dialogue opens, and there is no request to `googletagmanager.com`.
3. Select **Reject all** and reload the page. There is still no request.
4. Use the button in the footer to accept the analytics cookies. The request to `googletagmanager.com` appears.
5. Use the button again to turn the analytics cookies off. The page reloads without the request, and the cookies that start with `_ga` are gone.

CookieConsent does not open the dialogue for bots and automated browsers. If you use a browser test tool, set `hideFromBots: false` in `config.js` for the test.

Remember to describe the cookies and services in your privacy policy. You can [link to it from the footer](/customisation/footer/).
