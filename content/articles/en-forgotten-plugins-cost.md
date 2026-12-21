---
title: The quiet cost of a plugin you forgot you installed
description: Every plugin you added for one problem stays in the page load, the database and the update queue. How to find the ones that are costing you and remove them safely.
date: 2026-12-21
lang: en
image: /img/blog/plugins.jpg
---

Every site collects plugins the way a kitchen drawer collects batteries: one per problem, installed in a hurry, never removed. Each one was a good idea at the time. Together they are the most common reason a small site becomes slow, fragile and hard to update.

## What a plugin costs while it does nothing

A plugin you no longer use still loads its code on requests. It still adds files to the backup, tables to the database, and rows to the update queue. It still can break with a new PHP version, and when it does, it takes the site down without you connecting the two events.

Three plugins that each add 200 milliseconds are 600 milliseconds before the page has drawn anything. On a phone, that is the difference between a page that feels instant and one that feels slow.

## How to find the ones worth removing

Open the plugin list and read the last-updated date on each one. A plugin untouched for two years is a risk, not an asset.

Then ask a harder question about each: what would break if I removed it? If you cannot answer in one sentence, the plugin is either unused or doing something you do not understand. Both are reasons to test removal on a staging copy.

Then look at what loads on a real page. Your browser's network panel shows every script and stylesheet by name. Plugins that load on every page but matter on one are candidates for a plugin that loads only where it is needed, or for no plugin at all.

## What usually goes first

Slider plugins, where the theme already has one. Social share buttons, which add five scripts to save one click. Related-post widgets, which duplicate what search and navigation already do. Contact-form plugins on a site that needs one form. Page builders installed for a single landing page that is no longer used.

Each of these is replaceable by a few lines in the theme or by a built-in feature, and each removal is a measurable gain.

## Removing safely

Take a backup first, and take it as a file you can restore, not just as a promise that backups exist. Then remove on a staging copy, click the pages that matter, and only then remove on the live site.

Remove one at a time, and check the site after each. Removing five at once tells you that something broke, not what.

Leave the plugin's settings until the site has run clean for a week. If nothing breaks, delete the tables it left behind, or ask your host to do it.

## The habit that keeps the list short

Before installing anything, write one line in a notes file: the date, the problem, and what you installed. When the problem is solved, remove the plugin and cross the line out. Twelve lines a year is a small file, and it is the only record you will have of why half your plugins exist.

One more rule: prefer a setting your theme or host already offers over a new plugin. Fewer moving parts is not a slogan here, it is the reason some sites run for years without an incident.

Our hosting gives you the panel, the staging copy and the database tools to do this yourself, on StarterPlus at $3.92/mo with a 30-day money-back guarantee. Plans and orders are on [souini.online](https://souini.online/).

Related: [What a staging copy buys you, and what it does not](/blog/en-what-a-staging-copy-buys-you/).
