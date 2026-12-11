---
title: Moving a website to new hosting without downtime
description: A short, practical order of operations for moving a site: copy the files, copy the database, test on the new server, then switch DNS and wait for propagation.
date: 2026-12-09
lang: en
image: /img/blog/move.jpg
---

A move goes wrong when DNS is switched before the new server is ready. Do it in this order and the site stays up.

## 1. Copy the files first

Upload the site to the new account while the old one is still serving. Keep the folder structure exactly as it was. If the site uses a CMS, copy the whole installation, not only the theme.

## 2. Copy the database

Export the database from the old panel and import it on the new one. Then edit the configuration file so the site points at the new database name and user. If the domain name is written inside the database, update those rows too.

## 3. Test before you switch

Open the new server through its temporary address or your hosts file. Check the home page, a deep page, the contact form, and one login. Fix what breaks now, not after the switch.

## 4. Lower the DNS TTL, then switch

Set the TTL on your DNS records to a few minutes a day before the move. When you switch the A record, propagation is quick. Keep the old account alive for a week: mail, redirects and forgotten subdomains often surface late.

## 5. Watch mail and SSL

If mail moves too, create the mailboxes before the DNS change and send a test message in both directions. Issue the SSL certificate on the new server as soon as the domain points at it.
