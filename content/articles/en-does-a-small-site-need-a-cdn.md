---
title: Does a small site need a CDN? The honest answer
description: A CDN helps some small sites a lot and costs others money for nothing. Three signals that say yes, three that say no, and what to measure first.
date: 2026-12-19
lang: en
image: /img/blog/cdn.jpg
---

Every second article about site speed ends with the same advice: put a CDN in front of it. For a site with a thousand visitors a month, that advice is often wrong, and it costs money every month to be wrong. Here is how to tell.

## What a CDN actually does

It copies your static files (images, stylesheets, scripts) to servers in many cities, and serves each visitor from the nearest one. The visitor's browser fetches from a machine a few hundred kilometres away instead of a few thousand.

That shortens the time to the first byte for those files, and it takes load off your own server. What it does not do is make slow code fast, fix a slow database query, or improve a page whose problem is a 4 MB image nobody resized.

## Three signals that say yes

**Your visitors are far away from your server.** If the server is in Europe and most of your readers are in Asia or the Americas, a CDN is the single cheapest speed fix available.

**Your traffic is spiky.** A story, a newsletter, a launch: a CDN absorbs a burst without your plan noticing.

**Your images are heavy and you cannot optimise them all.** A CDN with image resizing can serve a 60 KB thumbnail where you uploaded 2 MB.

## Three signals that say no

**Your visitors are in the same region as the server.** A host in Paris serving French customers already answers in 30 milliseconds. A CDN adds a hop and a bill.

**Your pages are dynamic and uncacheable.** If every page is built per visitor, a CDN caches almost nothing of value.

**Your real problem is elsewhere.** A page that takes four seconds because of an unindexed query will still take four seconds behind a CDN.

## What to measure before you decide

Open your site with the browser's network panel and note two numbers: how long the HTML takes to arrive, and how large the page is in total. If the HTML is fast and the page is heavy, a CDN helps. If the HTML itself is slow, fix the server first.

Then test from where your visitors actually are, not from your own desk. A free speed test from a city on the other side of the world tells you what a stranger experiences.

## The middle path

Most small sites do not need a CDN on day one. They need three things that cost nothing: compressed images, a cache in front of the database, and a server close to the audience.

When the site grows past the point where the server is busy serving the same image a thousand times a day, that is the moment a CDN starts paying for itself. Not before.

Our plans put your site in one of five data centres (Chicago, Coventry, Pori, Sofia, Sydney), so you can pick the one nearest your visitors before paying for a CDN, on StarterPlus at $3.92/mo with a 30-day money-back guarantee. Plans and orders are on [souini.online](https://souini.online/).

Related: [What a staging copy buys you, and what it does not](/blog/en-what-a-staging-copy-buys-you/).
