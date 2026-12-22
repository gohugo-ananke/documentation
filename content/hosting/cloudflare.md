---
title: Deploy to Cloudflare
description: "Publish an Ananke site on Cloudflare, with a Hugo Module or a Git submodule."
date: 2026-12-22T08:00:00+07:00
weight: 30
---

This guide publishes an Ananke site from a Git repository to a Cloudflare Worker with static assets. Cloudflare builds the site after each push.

## At a glance

| Item | Value |
| --- | --- |
| Official guide | [Hugo: Cloudflare](https://gohugo.io/host-and-deploy/deploy-to-cloudflare/) |
| Minimum Hugo version | v0.160.0, standard edition |
| Build files | `wrangler.jsonc` and `build.sh` |
| Hugo Module | Works with the official build script |
| Git submodule | Works with the official build script |
| Site address | `https://<project>.<account>.workers.dev/`, or your own domain |

## Before you start

1. Do the steps in [Prepare your site](/hosting/#prepare-your-site).
2. Push the site to a repository on GitHub or GitLab.
3. Create a Cloudflare account.

## Steps

1. Open the [official guide](https://gohugo.io/host-and-deploy/deploy-to-cloudflare/), and create `wrangler.jsonc` in the root of your project. Set `name` to the name of your project.
2. Create `build.sh` with the script from the official guide.
3. Make sure that `HUGO_VERSION` in the script is v0.160.0 or later. Remove the Dart Sass lines, unless your own styles use Sass. Ananke does not need them.
4. Make sure that `baseURL` in your site configuration is the address of the published site. The script does not set it for you.
5. Commit both files, and push them.
6. Connect the repository in the Cloudflare dashboard, as shown in the official guide. Add the variable `SKIP_DEPENDENCY_INSTALL` with the value `true`, because the script installs all tools.

## Hugo Module

The script installs Go when the project contains `go.mod`. You do not need more settings.

## Git submodule

The script runs `git submodule update --init --recursive` when the project contains `.gitmodules`. You do not need more settings.

## Build cache

Cloudflare's build cache is off by default. To use it, your project needs `package.json` and `package-lock.json`, and you must turn on the cache in the settings of the Worker. The section "Build cache" of the official guide has the steps. The image cache from [Prepare your site](/hosting/#prepare-your-site) is also necessary.

## Check the result

Do the checks in [Check the published site](/hosting/#check-the-published-site). The setting `not_found_handling` in `wrangler.jsonc` must have the value `404-page`, so that Cloudflare shows Ananke's page for missing addresses.

## Common problems

* **Some links, or the canonical address of a page, go to another domain:** `baseURL` still has an example address. Set it, commit the change, and push it.
* **`Permission denied` for `build.sh`:** keep `chmod a+x build.sh` in the build command of `wrangler.jsonc`.

For other errors, see [Common problems with every provider](/hosting/#common-problems-with-every-provider).

## Test status

**Not tested** on Cloudflare. The guide uses the official Hugo guide. Both installation methods were tested as described in [How the guides are tested](/hosting/#how-the-guides-are-tested).

## Related pages

* [Cloudflare: custom domains for Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
* [Cloudflare: static assets](https://developers.cloudflare.com/workers/static-assets/).
