---
title: Deploy to {{ replace .File.ContentBaseName "-" " " | title }}
description: "Publish an Ananke site on PROVIDER, with a Hugo Module or a Git submodule."
date: {{ .Date }}
weight: 100
draft: true
---

<!--
  Keep all headings and their order: every hosting guide has the same structure.
  Do not copy build files from the official Hugo guide; link to it instead.
  Facts for all providers belong in content/hosting/_index.md.
  When the guide is complete, update the provider table in that file.
-->

This guide publishes an Ananke site from a Git repository to PROVIDER.

## At a glance

| Item | Value |
| --- | --- |
| Official guide | [Hugo: PROVIDER](https://gohugo.io/host-and-deploy/deploy-to-{{ .File.ContentBaseName }}/) |
| Minimum Hugo version | v0.160.0, standard edition |
| Build file | `FILE` |
| Hugo Module | WHAT IT NEEDS |
| Git submodule | WHAT IT NEEDS |
| Site address | `ADDRESS`, or your own domain |

## Before you start

1. Do the steps in [Prepare your site](/hosting/#prepare-your-site).

## Steps

1. Open the official guide, and create the build file.
2. Make sure that the Hugo version in this file is v0.160.0 or later.

## Hugo Module

## Git submodule

## Build cache

## Check the result

Do the checks in [Check the published site](/hosting/#check-the-published-site).

## Common problems

For other errors, see [Common problems with every provider](/hosting/#common-problems-with-every-provider).

## Test status

**Not tested** on PROVIDER. Both installation methods were tested as described in [How the guides are tested](/hosting/#how-the-guides-are-tested).

## Related pages
