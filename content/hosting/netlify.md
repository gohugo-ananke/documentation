---
title: Deploy to Netlify
description: "Publish an Ananke site on Netlify, with a Hugo Module or a Git submodule."
date: 2026-12-22T08:00:00+07:00
weight: 20
---

This guide publishes an Ananke site from a Git repository to Netlify. Netlify builds the site after each push.

## At a glance

| Item | Value |
| --- | --- |
| Official guide | [Hugo: Netlify](https://gohugo.io/host-and-deploy/deploy-to-netlify/) |
| Minimum Hugo version | v0.160.0, standard edition |
| Build file | `netlify.toml` |
| Hugo Module | Set `GO_VERSION` |
| Git submodule | Use an `https://` address |
| Site address | `https://<project>.netlify.app/`, or your own domain |

## Before you start

1. Do the steps in [Prepare your site](/hosting/#prepare-your-site).
2. Push the site to a repository on GitHub, GitLab, or Bitbucket.
3. Create a Netlify account.

## Steps

1. Open the [official guide](https://gohugo.io/host-and-deploy/deploy-to-netlify/), and create `netlify.toml` in the root of your project. Use the first example, without Dart Sass, unless your own styles use Sass.
2. Make sure that `HUGO_VERSION` in this file is v0.160.0 or later.
3. Set a different Hugo environment for previews, so that search engines do not index them. Copy the settings from [Deploy previews](/configuration/robots/#deploy-previews).
4. Commit the file, and push it.
5. Import the repository in the Netlify dashboard, as shown in the official guide. Keep the default values, because Netlify reads `netlify.toml`.

## Hugo Module

Keep `GO_VERSION` in `netlify.toml`. It selects the Go version that downloads the theme.

## Git submodule

Netlify fetches public submodules with an `https://` address. An address that starts with `git@` needs a [deploy key](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/). If your repository contains the theme files, but no `.gitmodules` file, add the theme again [as a submodule](/get-started/git-submodule/).

## Build cache

The official guide has no separate cache step for Netlify. Set the image cache from [Prepare your site](/hosting/#prepare-your-site), as the official guide also does.

## Check the result

Do the checks in [Check the published site](/hosting/#check-the-published-site). Then open a deploy preview. The source of its homepage must contain `noindex, nofollow`.

## Common problems

* **The build uses an old Hugo version:** `HUGO_VERSION` is missing in `netlify.toml`. A value in this file takes priority over a value in the Netlify dashboard.
* **Links in a preview go to the live site:** the build command in the official guide uses `${URL}`, which is the address of the live site. For previews, use `${DEPLOY_PRIME_URL}` in the command of the `[context.deploy-preview]` table.

For other errors, see [Common problems with every provider](/hosting/#common-problems-with-every-provider).

## Test status

**Not tested** on Netlify. The guide uses the official Hugo guide and the Netlify documentation. Both installation methods were tested as described in [How the guides are tested](/hosting/#how-the-guides-are-tested).

## Related pages

* [robots.txt and environments](/configuration/robots/).
* [Netlify: custom domains](https://docs.netlify.com/domains-https/custom-domains/).
