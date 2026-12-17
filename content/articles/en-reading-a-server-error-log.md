---
title: Reading a server error log without drowning in it
description: The log is the only honest witness to what the server did at three in the morning. How to read it without drowning in ten thousand lines.
date: 2026-12-17
lang: en
image: /img/blog/logs.jpg
---

An error log is the only honest witness to what your site did at three in the morning. The problem is volume: a single broken plugin can write ten thousand lines before you finish your coffee, and the one line that matters is buried in the middle.

Here is the order we use, the one that gets to the cause fastest.

## Start at the end, not the beginning

The newest lines describe the state the site is in now. Scroll to the bottom, read the last fifty lines, and look for the first error after a block of normal entries. That is usually the moment something started.

## Group by file, not by time

A thousand lines are almost never a thousand problems. Copy the file paths out of the errors and count them:

`awk '{print $1}' error_log | sort | uniq -c | sort -rn | head`

One path at the top means one culprit. If the paths are spread across twenty plugins, the cause is more likely the PHP version or a missing extension than the plugins themselves.

## Separate the three kinds of line

- **Fatal errors** stop the request. These are the ones that produce a white page and a support ticket.
- **Warnings** produce odd behaviour: a page that half loads, an upload that silently fails.
- **Deprecation notices** do not break anything yet. They are the list of what will break at the next PHP upgrade.

Read the deprecations even when the site is fine. They are the cheapest warning you will ever get.

## Check what changed before the log started

The first error has a timestamp. Ask what happened in the hour before it: an update, a plugin install, a DNS change, a disk that filled up. In practice the log confirms a change you already suspect; it rarely invents a cause out of nothing.

This is why a written note of every change is worth more than a better log viewer. Two lines in a notebook — what changed, when, who did it — turn an hour of guessing into a minute of checking.

## Two habits that keep the log readable

**Rotate it.** A log that never rotates becomes a file nobody opens, and it can fill a small disk on its own. Most panels will rotate and compress it for you if you turn it on.

**Never leave debug output on in production.** Debug mode writes every notice, including the ones from code that works, and the noise is what makes people stop reading.

## When to ask for help

If the log repeats the same fatal error after a restore, if it fills faster than you can read it, or if the errors point at a file you did not install, stop and open a ticket with the last fifty lines attached. That is a five-minute ticket to solve, and it is the difference between a fixed site and a day lost.

The log is not a punishment for a mistake. It is a record of what the server tried and could not do, written by the server itself, in order, with file names and line numbers. Very few other tools in hosting are that precise.

Related reading: [Your PHP version changed without you](https://dev.to/souinihosting/your-php-version-changed-without-you-what-breaks-and-how-to-check-5d6h). The same article is on dev.to: [Reading a server error log](https://dev.to/souinihosting/reading-a-server-error-log-without-drowning-in-it-jo4).
