---
title: What to do when your website goes down
description: A calm order of operations for the first ten minutes of an outage: check from outside, read the error, look at what changed, and give your host the evidence it needs.
date: 2026-12-12
lang: en
image: /img/blog/down.jpg
---

The site is down and the phone is ringing. Most people start by opening a support ticket with no information, then wait. Ten minutes of methodical checking usually finds the cause, and it always makes the ticket faster to solve.

## First: check it is really down

Open the site on your phone with mobile data on, not on the same wifi as your computer. If it loads there, the problem is local: your router, your DNS cache or your office network, not the server.

If it fails from two different networks, it is real. Then read the exact message the browser gives you, because it names the layer that broke:

- **"Server not found" or "DNS_PROBE_FINISHED_NXDOMAIN"** means the name is not resolving. Either DNS records were changed, or the domain expired.
- **"502" or "503"** means the name resolves but the server behind it is not answering. That is a hosting or application problem.
- **"403"** means the server answered and refused you. Usually a security rule, a blocked IP or a broken file permission.
- **A certificate warning** means HTTPS broke. The certificate expired, or the domain now points somewhere that has no certificate for it.

## Check what changed

Outages follow changes far more often than they appear out of nowhere. Ask, in this order:

1. Did anyone update a plugin, a theme or the core of the CMS in the last day? A failed update is the most common cause of a white page or a 500 error.
2. Did anyone touch DNS? A single edited record can take the site or the mail down.
3. Did the domain or the certificate expire? Both send no warning to visitors, and both look like the site vanished. Renewal dates belong in a calendar, not in memory.
4. Did the account hit a limit? Disk full, database quota, or a traffic spike on a small plan.

## Use the host's status page before you write

Most hosts publish a status page, and many post incidents there before support answers individual tickets. If the whole data center is affected, the answer already exists and you can tell your customers something true instead of guessing.

## Write a ticket that gets solved

Support engineers triage by information. Send all of this in the first message:

- the exact URL you tested and the time, with your timezone;
- the exact error text, and whether it happens on every page or only one;
- whether it happens on mobile data as well as wifi;
- what changed in the last 24 hours, even if you think it is unrelated;
- what you already tried.

That is a five-minute ticket to solve. "My site is down, please check" is a day of back and forth.

## While it is down

If the outage will take hours, put a short message on a page you control elsewhere, or use your social profile, so customers know the order they placed is not lost. Do not rebuild the site in a panic: the files are usually still there, and reinstalling over a broken install destroys the evidence that would have fixed it.

## What prevents the next one

- **Uptime monitoring.** A free monitor that checks every five minutes tells you before a customer does.
- **Backups you have tested.** A copy on the same server is not a backup.
- **A renewal calendar** for the domain and the certificate, with two reminders.
- **Staging before updates.** Change a plugin on a copy first, not on the live site.
- **A plan with a real uptime commitment.** Our StarterPlus plan carries 99.9% server uptime, 5 hosted domains and 500 mail accounts, at $3.92/mo billed yearly at $47.00, with a 30-day money-back guarantee.

## The short version

Check from outside, read the error, ask what changed, then write a ticket with evidence. Most outages are a change, an expiry or a full disk, and all three are preventable.

If you want a second pair of eyes on an outage, write to us. Plans, prices and orders are on [souini.online](https://souini.online/).
