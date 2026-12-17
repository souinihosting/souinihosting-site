---
title: A phishing email aimed at your hosting account: how to tell in ten seconds
description: Hosting logins are worth stealing, so the emails that target them look like the real thing. Four checks that settle it before you click.
date: 2026-12-17
lang: en
image: /img/blog/phish.jpg
---

If your site earns anything, your hosting login is worth stealing. It holds the files, the database, the mail and the domain settings. So the emails that go after it are written carefully: the logo is right, the footer is right, and the sentence that asks you to sign in sounds like something your host would actually send.

## What these emails want

Almost always the same thing: your panel password, or your mailbox password. With the panel, an attacker can add a redirect, plant a card-skimming script on your checkout, or open a sending account and mail from your domain. With the mailbox, they can reset everything else, because the mailbox is the recovery address for the rest.

The message usually carries a deadline: your account will be suspended, a payment failed, storage is full, an invoice is overdue. Urgency is the tool, not a detail.

## Four checks that settle it in ten seconds

**One: which address is it from?** Look at the full address, not the display name. A message from a billing department does not come from a free mailbox, and it does not come from a lookalike domain with an extra letter.

**Two: where does the link really go?** Hover, or long-press on a phone, and read the destination. The visible text says one thing and the address says another: that alone is enough to stop.

**Three: does it ask for a password?** A host that already has your password does not need you to type it in from an email link. Neither does a payment processor. This check alone catches most of them.

**Four: could you have expected it?** You know when you ordered a plan, when a card expires, when you asked for a change. A suspension notice for an account you paid last week is not expected.

## The one that gets past careful people

A message that quotes a real invoice number, or that arrives right after you actually changed a plan, is the one that works. Careful people are caught by timing, not by logos. If a message matches something you did this week, close it and open the panel anyway. Two clicks, and the question is settled from the source instead of from the email.

## What to do instead of clicking

Open the panel by typing the address you already use, and look there. If the notice is real, it will be in the panel or in your invoice list. If it is not, delete the message.

If you already clicked and typed your password, change it from the panel, change the mailbox password too, and check the account for anything you did not add: extra mail accounts, forwarders, cron jobs, unfamiliar files in the web root. Do it in that order, and start with the mailbox, because that is what resets the rest.

## The two settings that make this less painful

Turn on two-factor authentication for the panel and for the mailbox if your host offers it. Then a stolen password is not enough on its own.

And keep the domain and hosting renewals in a calendar you actually look at. Most real suspension warnings are avoided by paying before the email arrives, and a warning you expected is a warning you can ignore calmly.

Related: [Reading a server error log without panic](/blog/en-reading-a-server-error-log/).
