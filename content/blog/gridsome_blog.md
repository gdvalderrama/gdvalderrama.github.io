---
title: Making a blog
date: 2021-12-07T13:20:00Z
description: We're making a blog with Gridsome! Looking at how to use local files as a data source.
summary: "This is really just a test, there are plenty of good resources on how to create a blog using Gridsome."
# The old VitePress address of this post
aliases: [/blog/gridsome_blog.html]
---

## Intro

This is really just a test, there are plenty of [good resources on how to create a blog using Gridsome](https://gridsome.org/starters/platform/markdown/).

## Setup

The quick version is to just use a starter project, but let's do an overview of some things anyway.

Start a new Gridsome project by using `gridsome create my-gridsome-blog`.

You'll be needing a page to show a list of your blog posts, here we'll query our blog posts.
Then a template to show each post individually, here we'll query specific individual posts.

To be able to query your blog posts from a local source, you'll need to use the [source plugin](https://gridsome.org/docs/fetching-data/#markdown). I've setup this blog to use markdown, you can choose a different configuration though.

## Update, December 2026

This site no longer uses Gridsome. It moved to VitePress in March 2026, and to [Hugo](https://gohugo.io/) in December 2026.
