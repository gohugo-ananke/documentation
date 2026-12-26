---
title: RSS feeds for tags and authors
description: "Offer an RSS feed for one tag, for one author, or for the posts of one author with one tag."
date: 2026-12-26T08:00:00.000+0700
weight: 650
---

An RSS (Really Simple Syndication) feed lets readers and other websites follow your new posts. Hugo creates a feed for the complete site, for each section, and for each taxonomy term. This page shows how to find these feeds, and how to add feeds for authors and for a tag and an author together.

## Feed for one tag

You do not need to configure anything. Add the feed file name, `index.xml`, to the address of the tag page:

| Feed | Address |
| --- | --- |
| All pages | `/index.xml` |
| The section `posts` | `/posts/index.xml` |
| The tag `hugo` | `/tags/hugo/index.xml` |

Ananke links the feed in the `head` of each of these pages, so a feed reader also finds it from the address of the page.

## Feed for one author

Make `author` a taxonomy. Hugo then creates a page and a feed for each author. A `[taxonomies]` table replaces Hugo's defaults, so keep `tag` and `category` if you use them:

```toml
# config/_default/hugo.toml

[taxonomies]
tag = "tags"
category = "categories"
author = "author"
```

The value on the right is `author`, not `authors`, because Ananke reads the `author` key for the [author below the title](/content/general/#author). One key then sets both, for example in `content/posts/my-post.md`:

```toml
+++
title = "My post"
date = 2026-01-15
tags = ["hugo"]
author = ["Jane Doe"]
+++
```

The feed of this author is at `/author/jane-doe/index.xml`, and `/author/` lists all authors.

* Write each name the same way in all posts. A different spelling creates a second author.
* Use plain names. A name with a Markdown link becomes a term with an address that is hard to read.
* The default author in `params.author` does not create a feed. Hugo uses only the front matter of a page, including values from `cascade`.

## Feed for one author and one tag

Use this if another website shows only some of your posts, for example the posts of one author about one topic. First, [make `author` a taxonomy](#feed-for-one-author).

1. Create `layouts/combined-feed/rss.xml` in your site. You need this template only once, for all combined feeds:

   ```go-html-template
   {{- $pages := site.RegularPages -}}
   {{- range $taxonomy, $term := .Params.feed -}}
     {{- with site.GetPage (printf "/%s/%s" $taxonomy (urlize $term)) -}}
       {{- $pages = $pages | intersect .Pages -}}
     {{- else -}}
       {{- errorf "%s: the taxonomy %q has no term %q" $.Path $taxonomy $term -}}
     {{- end -}}
   {{- end -}}
   {{- "<?xml version=\"1.0\" encoding=\"utf-8\"?>" | safeHTML }}
   <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
     <channel>
       <title>{{ .Title }}</title>
       <link>{{ site.Home.Permalink }}</link>
       <description>{{ .Description | default .Title }}</description>
       <language>{{ site.Language.Locale }}</language>
       {{- with .OutputFormats.Get "rss" }}
       <atom:link href="{{ .Permalink }}" rel="self" type="application/rss+xml" />
       {{- end }}
       {{- range $pages.ByDate.Reverse }}
       <item>
         <title>{{ .Title }}</title>
         <link>{{ .Permalink }}</link>
         <guid>{{ .Permalink }}</guid>
         <pubDate>{{ .Date.Format "Mon, 02 Jan 2006 15:04:05 -0700" }}</pubDate>
         <description>{{ .Summary | transform.XMLEscape | safeHTML }}</description>
       </item>
       {{- end }}
     </channel>
   </rss>
   ```

2. Create one content file for each feed, for example `content/jane-doe-hugo/_index.md`. The `[feed]` table names the terms that a post must have:

   ```toml
   +++
   title = "Posts about Hugo by Jane Doe"
   type = "combined-feed"
   outputs = ["rss"]

   [feed]
   tags = "hugo"
   author = "Jane Doe"

   [sitemap]
   disable = true
   +++
   ```

The folder name sets the address, so this feed is at `/jane-doe-hugo/index.xml`. It contains only posts that have the tag `hugo` and the author Jane Doe. With `outputs = ["rss"]`, Hugo creates the feed without a web page.

You can use each taxonomy of your site in `[feed]`, for example `categories`.

## Check the feeds

Run `hugo`, and open the `index.xml` files in the `public` folder. After you publish the site, check the address of the feed with the [W3C Feed Validation Service](https://validator.w3.org/feed/).

Common problems:

* **The author feed does not exist:** check that the post sets `author` in its own front matter, and that `[taxonomies]` contains `author = "author"`.
* **The tag pages disappeared:** your `[taxonomies]` table does not contain `tag = "tags"`.
* **The build stops with "has no term":** no published post uses the term in `[feed]`. Check the spelling.

To change the content of Hugo's own feeds, see [RSS templates](https://gohugo.io/templates/rss/) in the Hugo documentation.
