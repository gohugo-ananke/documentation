---
title: Hosting and deployment
description: "Publish an Ananke site: the settings that every provider needs, and one guide for each provider."
date: 2026-12-22T08:00:00+07:00
weight: 150
---

An Ananke site is a normal Hugo site, so each provider that can build a Hugo site can publish it. The Hugo project maintains a tested guide for each provider, with the complete build files. The guides here do not repeat those files. They tell you which official guide to use, and what an Ananke site needs in addition.

## Select a provider

| Provider | Ananke guide | Official Hugo guide |
| --- | --- | --- |
| GitHub Pages | [Deploy to GitHub Pages](/hosting/github-pages/) | [Hugo: GitHub Pages](https://gohugo.io/host-and-deploy/deploy-to-github-pages/) |
| Netlify | [Deploy to Netlify](/hosting/netlify/) | [Hugo: Netlify](https://gohugo.io/host-and-deploy/deploy-to-netlify/) |
| Cloudflare | [Deploy to Cloudflare](/hosting/cloudflare/) | [Hugo: Cloudflare](https://gohugo.io/host-and-deploy/deploy-to-cloudflare/) |
| AWS Amplify | Not available | [Hugo: AWS Amplify](https://gohugo.io/host-and-deploy/deploy-to-aws-amplify/) |
| Azure Static Web Apps | Not available | [Hugo: Azure Static Web Apps](https://gohugo.io/host-and-deploy/deploy-to-azure-static-web-apps/) |
| Codeberg Pages | Not available | [Hugo: Codeberg Pages](https://gohugo.io/host-and-deploy/deploy-to-codeberg-pages/) |
| Firebase | Not available | [Hugo: Firebase](https://gohugo.io/host-and-deploy/deploy-to-firebase/) |
| GitLab Pages | Not available | [Hugo: GitLab Pages](https://gohugo.io/host-and-deploy/deploy-to-gitlab-pages/) |
| Render | Not available | [Hugo: Render](https://gohugo.io/host-and-deploy/deploy-to-render/) |
| Vercel | Not available | [Hugo: Vercel](https://gohugo.io/host-and-deploy/deploy-to-vercel/) |

For a provider without an Ananke guide, follow the official guide and use the settings on this page.

## Requirements for every provider

* **Hugo v0.160.0 or later, standard edition.** This is the minimum for Ananke v2.25.0. We recommend the version in the official guide. You do not need the extended edition or Dart Sass, unless your own styles use Sass. See [Hugo version compatibility](/get-started/compatibility/).
* **Go**, only if you installed Ananke [as a Hugo Module](/get-started/hugo-module/). Hugo uses it to download the theme.
* **The submodule files**, only if you installed Ananke [as a Git submodule](/get-started/git-submodule/). The provider must fetch them before the build.

## Prepare your site

1. Set the address of your published site. Include the path, if there is one, and the slash at the end:

   ```toml
   # config/_default/hugo.toml

   baseURL = "https://www.example.com/"
   ```

2. Put the image cache in Hugo's cache directory. The provider can then keep the processed images, and the next build is faster. Ananke creates several sizes of each header image that is in `assets/` or in a page bundle, so this has an effect on most sites with images:

   ```toml
   # config/_default/caches.toml

   [images]
   dir = ":cacheDir/images"
   ```

   In a single `hugo.toml`, name the table `[caches.images]`.

3. Make sure that Git contains the theme version:

   * **Hugo Module:** commit `go.mod` and `go.sum`.
   * **Git submodule:** commit `.gitmodules` and `themes/ananke`. The address in `.gitmodules` must start with `https://`, so that the provider can read it without a key.

4. Add `public/` to `.gitignore`. The provider builds this folder.
5. Build the site on your computer, and correct all errors before you continue:

   ```bash
   hugo build --gc --minify
   ```

## Check the published site

Do these checks after the first deployment, with each provider:

* The homepage has the Ananke styles. If it has only plain text, the path in `baseURL` is not correct.
* An address that does not exist, for example `/missing/`, shows the page "This is not the page you were looking for".
* The source of the homepage contains `<meta name="robots" content="index, follow">`. If it contains `noindex`, the build does not use the production environment. See [robots.txt and environments](/configuration/robots/).

## Common problems with every provider

* **`binary with name "go" not found in PATH`:** the site uses a Hugo Module, but the build has no Go.
* **`template for shortcode "form-contact" not found`, or pages without a layout:** the folder `themes/ananke` is empty. The provider did not fetch the submodule.
* **The build works on your computer, but not at the provider:** compare the Hugo versions. Use the same version in both places.
* **The site shows an old theme version:** the provider uses the version in your repository. [Update Ananke](/get-started/update-ananke/), and commit the change.

## How the guides are tested

Each guide has a "Test status" section that says what was tested. On 22 December 2026, the two starter sites were built with Ananke v2.25.0 and Hugo v0.172.4: [template-git-submod](https://github.com/gohugo-ananke/template-git-submod) on a computer with Linux, and [template-hugo-mod](https://github.com/gohugo-ananke/template-hugo-mod) in GitHub Actions. This shows that both installation methods build, but it does not test a provider.
