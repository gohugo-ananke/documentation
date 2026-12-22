---
title: Deploy to GitHub Pages
description: "Publish an Ananke site on GitHub Pages, with a Hugo Module or a Git submodule."
date: 2026-12-22T08:00:00+07:00
weight: 10
---

This guide publishes an Ananke site from a GitHub repository to GitHub Pages. A GitHub Actions workflow builds the site after each push.

## At a glance

| Item | Value |
| --- | --- |
| Official guide | [Hugo: GitHub Pages](https://gohugo.io/host-and-deploy/deploy-to-github-pages/) |
| Minimum Hugo version | v0.160.0, standard edition |
| Build file | `.github/workflows/hugo.yaml` |
| Hugo Module | Works with the official workflow |
| Git submodule | Works with the official workflow |
| Site address | `https://<user>.github.io/<repository>/`, or your own domain |

## Before you start

1. Do the steps in [Prepare your site](/hosting/#prepare-your-site).
2. Push the site to a GitHub repository.
3. Find the address of your site. A repository with the name `<user>.github.io` publishes at the root of the domain. All other repositories publish below a path with the repository name.

## Steps

1. Open the [official guide](https://gohugo.io/host-and-deploy/deploy-to-github-pages/), and select **GitHub Actions** as the source in the Pages settings of your repository.
2. Create `.github/workflows/hugo.yaml` with the workflow from the official guide.
3. Make sure that `HUGO_VERSION` in the workflow is v0.160.0 or later. Remove the Dart Sass lines, unless your own styles use Sass. Ananke does not need them.
4. If your main branch does not have the name `main`, change the branch name in the workflow.
5. Commit the file, push it, and wait until the workflow in the **Actions** tab is green. The deploy step shows the address of the site.

## Hugo Module

The workflow installs Go when the repository contains `go.mod`. You do not need more settings.

## Git submodule

The checkout step of the workflow has the setting `submodules: recursive`, which fetches `themes/ananke`. Keep this line if you change the workflow.

## Build cache

The workflow restores and saves Hugo's cache directory. With the image cache from [Prepare your site](/hosting/#prepare-your-site), it also keeps the processed images.

## Check the result

Do the checks in [Check the published site](/hosting/#check-the-published-site). If the site is below a path, also open a menu link and a link in the text of a page. Both addresses must contain the repository name.

## Common problems

These problems occur only when the site is below a path, such as `/my-site/`:

* **A link in the text goes to the wrong address:** a Markdown link such as `[About](/about/)` does not contain the path. Turn on Hugo's link resolver:

  ```toml
  # config/_default/markup.toml

  [goldmark.renderHooks.link]
  useEmbedded = "fallback"
  ```

* **An image in the text does not show:** an image such as `![Map](/images/map.jpg)` from `static/` does not contain the path either, and the link resolver does not change it. Put the image next to the page in a [page bundle](/content/images/#page-bundle-images), and use its file name.
* **A menu link goes to the wrong address:** use `pageRef` instead of `url` in the menu entry. See [Menus](/configuration/menus/).

For other errors, see [Common problems with every provider](/hosting/#common-problems-with-every-provider).

## Test status

This documentation is an Ananke site with a Hugo Module, and it is published on GitHub Pages with a [workflow of its own](https://github.com/gohugo-ananke/documentation/blob/main/.github/workflows/deploy-prod.yaml). The links and images below a path were tested with a local build of the submodule starter site. The official workflow itself was **not tested** with the starter sites.

## Related pages

* [Set up robots.txt and sitemaps on GitHub Pages](/how-to/github-deploy-specifics/), for several sites on one domain.
* [GitHub: custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
