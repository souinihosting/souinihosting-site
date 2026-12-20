---
title: The 404 page, the redirect, and the link that rots
description: Dead links cost you customers quietly. How to find them, what to redirect and what to let die, and the one habit that keeps a site's links healthy.
date: 2026-12-20
lang: en
image: /img/blog/404.jpg
---

A dead link does not announce itself. Nobody emails to say the page they clicked went nowhere; they close the tab and try a competitor. Over a year, a site with a few dozen dead links loses visitors it never knew it had, and the search engine notices too.

## How links rot

Pages get renamed when the site is reorganised. A product is discontinued and its page is deleted. A blog post moves to a new permalink when a category is added. An external site that linked to you changes its own URLs. None of this is a mistake on its own; the mistake is not leaving a redirect behind.

## What a redirect should do

A redirect tells the browser: this page is now here. The important word is permanent: a 301 tells search engines to move the ranking to the new address, and it keeps the value of links pointing at the old one. A 302 is temporary and passes nothing useful for a moved page.

So the rule is simple: one old address, one new address, 301. Not a redirect chain of four hops, and not a redirect to the home page when a specific page exists.

## When redirecting to the home page is wrong

Redirecting everything to the home page is the lazy fix, and it teaches search engines that your old pages all lead to one place. If a product is gone and there is a close replacement, redirect to the replacement. If there is nothing close, let the page return a 404 with a useful page: a search box, the main categories, and a link home.

A clean 404 is better than a wrong redirect. The visitor understands "this is gone" and stays on the site. A redirect to the home page makes them wonder whether they typed the address wrong.

## How to find your dead links

Start inside: run a crawler over your own site, or use the report your host or search console provides for pages returning 404. That list is the fastest win, because you control both ends of those links.

Then check what other sites link to. Search for your domain in quotes, and look at the pages that mention it. A link from an old article to a page you deleted is a real visitor walking into a wall.

Then read your own navigation and footer once a quarter. Menus outlive the pages they point at, and a broken item in the main menu is the most expensive kind.

## The habit that prevents most of it

Before deleting or renaming a page, ask one question: does anything link to it? If the answer is yes, add the redirect in the same sitting, not later. Redirects added months later are added by someone who has already forgotten the old address.

Keep a small text file with the old address and its new one each time you move a page. Six lines a year is all it takes to keep the map.

## What to check after a migration

After moving to new hosting, open ten old links you know about: a product, a blog post, a PDF, an image. If all ten land, the migration is clean. If two land on the home page, the redirects were done by rule rather than by page, and the ranking will drift.

Our hosting gives you the panel, the DNS records and the redirect tools to set this up yourself, on StarterPlus at $3.92/mo with a 30-day money-back guarantee. Plans and orders are on [souini.online](https://souini.online/).

Related: [Moving a website to new hosting without downtime](/blog/move-a-website-without-downtime/).
