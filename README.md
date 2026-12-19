# Personal site

Personal site and blog, built with [Hugo](https://gohugo.io/) and the
[PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme.

Live at [guiomar.xyz](https://guiomar.xyz/).

## Development

```bash
# first time: get the theme
git submodule update --init

# dev server with live reload
hugo server

# include drafts
hugo server -D
```

## Writing a post

Add a Markdown file to `content/blog/` with this frontmatter:

```yaml
---
title: My post
date: 2026-12-12T10:00:00Z
description: One line summary.
draft: true   # remove to publish
---
```

## Deployment

GitHub Actions builds and deploys the site to GitHub Pages on every push to
`master`. The Hugo version for CI is in `.hugo-version`. A weekly workflow
fails when a newer Hugo release is out, as a reminder to update that file.
