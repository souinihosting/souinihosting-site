---
title: Your PHP version changed without you: what breaks and how to check
description: Hosts move PHP branches on their own. Here is what breaks when they do, and the five-minute check that catches it before your visitors do.
date: 2026-12-16
lang: en
image: /img/blog/php.jpg
---

Most sites change PHP version without anyone deciding to. The host retires an old branch, a panel update switches the default, or a one-click image ships with a newer build than the last one. Nothing announces it. You find out when a page goes white, or when a form stops sending, or when an image library quietly stops resizing.

## Why it breaks things that worked yesterday

PHP removes and deprecates as it moves. Code that relied on a removed function keeps loading until the line runs, so the failure looks random: the home page is fine, one plugin settings screen is not. Deprecations do not stop a page, they fill the error log, and a later version turns them into errors.

The three things that break, in the order we see them:

- Plugin and theme code written for an older branch. Usually a fatal error in the log naming the file and the line.
- Extensions missing on the new branch. Image processing, XML, international text: the site loads, but uploads fail or accented characters turn into question marks.
- Configuration differences. Upload limits, memory limits and timeouts often come from a different profile, so a backup plugin that worked starts timing out.

## How to check before it happens

First, find the current version. In a terminal, `php -v`. In the control panel, the PHP selector for the site shows it. Inside WordPress, the Site Health screen reports it. Write the number down somewhere you will look again.

Second, read the error log for a week before any change. Deprecation notices there are the warning you get for free, and they usually name the exact file that will fail next.

Third, do not switch on the live site. Clone it to a staging copy, switch that one, then click through the pages that matter: home, a product, the checkout, a form, the admin. A staging copy on the same account costs nothing and it is the only honest test.

Fourth, keep a way back. Note the version before you change it. Rolling back a PHP branch is a two-minute fix if you know the number, and a long afternoon if you do not.

## What to do when it has already happened

Turn on error display for your own IP only, or read the log instead. The fatal error names the file and line. If it is a plugin, disable that plugin from the file system by renaming its folder, then load the admin. If it is theme code, switch to a default theme the same way.

Then roll the PHP branch back to the version you noted, fix the code on a staging copy, and only switch forward again when the staging copy runs clean for a day.

## The habit that saves the most time

Treat the PHP version as part of the site, not part of the server. Write it next to the domain, with the date it last changed, and check it whenever the site behaves differently than the day before. Most "the site broke by itself" stories end with a version number that moved.

One more thing worth doing: pin the version in the panel if the panel allows it. A default that follows the newest release will move again, and the next move will arrive at the same moment as some other change you cannot explain.

The same article is published on dev.to: [Your PHP version changed without you](https://dev.to/souinihosting/your-php-version-changed-without-you-what-breaks-and-how-to-check-5d6h).
