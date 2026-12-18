---
title: What a staging copy buys you, and what it does not
description: A staging copy is the cheapest insurance against a broken update. Here is what it catches, what it misses, and how to run one without paying for a second plan.
date: 2026-12-18
lang: en
image: /img/blog/staging.jpg
---

A staging copy is a second copy of your site, on the same account, that nobody links to. You change it first, look at it, and only then change the real one. It is the cheapest insurance against the class of failure that costs the most: the update that breaks the site at the worst possible moment.

## What it catches

Updates that break the design. A theme or plugin update moves a button, hides a price, or collapses a menu. On a staging copy you see it in a minute, on the live site your customers see it first.

Version changes. Moving PHP or a database version on staging tells you whether the code survives it, before the change reaches the site people are using.

New plugins. Install on staging, click through the pages that matter, and decide. Half of the plugins people install get removed again, and removing them from staging costs nothing.

## What it does not catch

Real traffic. Staging has no visitors, no full carts, no cached pages built by real use. A page that loads in two seconds on staging with an empty database can behave differently with ten thousand products.

Payment and mail providers. Many providers refuse to send from a staging domain, and payment callbacks point at the live site. A checkout that works on staging is not proof that checkout works live.

Server-level differences. If staging sits on the same account, it shares memory, CPU and mail limits with the live site. It will not tell you that a new plugin doubles memory use past the plan's ceiling until the plugin meets real traffic.

## How to run one without a second plan

Create a subdomain, for example `test.yourdomain.com`, and copy the files and the database into it. Change the site address in the configuration to the subdomain, block search engines with a `noindex` header, and password-protect the folder if the site is not public yet.

Take a snapshot of the live site before you start changing anything on staging. The snapshot is the way back, and it is the part people skip.

## The ten-minute routine that pays for itself

Before an update: copy live to staging, update staging, click the home page, one product, the cart, a form and the admin login. If all six work, update live. If one fails, you have found the problem while nobody was looking.

After the update on live: load the same six pages once, in a private window, so no cache hides a mistake.

## When not to bother

On a site with one page and no plugins, the staging copy costs more attention than it saves. Take a backup instead, and accept a short outage if the update goes wrong.

Our hosting includes the panel, the database tools and the one-click installer you need to set a staging copy up yourself, on StarterPlus at $3.92/mo with a 30-day money-back guarantee. Plans and orders are on [souini.online](https://souini.online/).

Related: [Your PHP version changed without you](/blog/en-php-version-changed/).
