---
title: Second
description: Second post.
date: '2023-4-16'
categories:
  - release
published: true
---

## Svelte

Media inside the **static** folder is served from the site's root, so a post references it relatively (`../../icon.png` from `/blog/<slug>/`), or a component through `url()` from `#lib/kit/paths.js`: a root-absolute `/icon.png` leaves the site when it is served under a path, such as an IPFS gateway's `/ipfs/<cid>/`.

![Svelte](../../icon.png)
