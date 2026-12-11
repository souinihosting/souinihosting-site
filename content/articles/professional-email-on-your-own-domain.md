---
title: A business email address on your own domain: what it takes
description: Why sales@yourcompany reads differently from a free mailbox, how mail on a domain actually works, and the steps to set it up without losing messages.
date: 2026-12-11
lang: en
image: /img/blog/email.jpg
---

A customer who writes to a free mailbox is talking to a person. A customer who writes to an address on your domain is talking to a business. That difference is worth more than most small companies expect, and setting it up is simpler than it sounds.

## Why the address matters

The address on your invoices, your site and your Google listing is the first thing a serious buyer checks. An address that ends in your own domain says the company owns its name and plans to keep it. A free address says the company is still testing an idea.

There is a practical side too. When you change providers, an address on your own domain moves with you. A free address tied to a provider does not: you lose it, and every old message sent to it bounces.

## What you need before you start

Two things, in this order:

- **A domain name.** This is the part after the @. If you do not have one yet, register it before you print anything.
- **A hosting account with mailboxes.** Mail is part of the hosting plan, not a separate purchase. Our StarterPlus plan includes 500 e-mail accounts on the domains you host, so there is room for a sales address, a support address and one per employee.

## How mail on a domain works

Mail does not live in the domain. The domain only tells the internet where to deliver. That instruction is a DNS record of type MX, and it points at the mail server that holds the boxes.

Three pieces have to agree:

- **The MX record** tells the world which server receives mail for your domain.
- **The mailbox** exists on that server, with a password you control.
- **The sending side** is configured so that your own messages are recognised as legitimate rather than as spam.

When those three line up, you can read mail in webmail, in a desktop client, or on a phone, and it is the same mailbox in all three places.

## Step by step

1. Create the mailbox in the control panel. Choose a name people will expect: sales, contact, info, or first name.
2. Set a strong password and store it somewhere you will find it again. Losing the mailbox password is the most common reason a small company loses access to its own mail.
3. Add the MX record the panel shows you, at the company that manages your DNS. If your domain and hosting are in the same account, this is usually already done.
4. Send a test message to the new address from an outside mailbox, and reply from it. Check both directions before you publish the address.
5. Add the address to your site, your invoices and your social profiles.

## Mistakes that cost real money

**Forwarding is not a mailbox.** A forwarder that copies mail to a free inbox works until it does not: forwarded mail is often filed as spam, and you cannot reply as the company address.

**No backup of the mail.** A mailbox on a hosting account is storage like any other. Export the important threads, or keep a local copy in a mail client, so a mistake in the panel does not erase years of orders.

**One address for everything.** Use separate addresses for sales, support and billing. It keeps the inbox readable and it lets you hand one of them to a colleague without giving away the rest.

**Ignoring the spam side.** If your own messages land in customers' spam folders, the usual cause is a sending setup that does not match the domain. Ask your host which records they require and add them.

## When a shared plan is not enough

Shared hosting handles a handful of mailboxes well. If you send thousands of messages a month, run an application that sends its own mail, or need a dedicated IP for reputation, a VPS or a dedicated server is the next step. Our VPS plans start at $14.50/mo and dedicated servers at $76.00/mo, and both include a dedicated IP.

## Doing it in the right order

Register the domain, open the hosting account, create the mailboxes, point the MX record, then test. Do it in that order and the address works the first time.

If you want help choosing between the shared plan and a server, write to us. Prices, the full plan list and orders are on [souini.online](https://souini.online/).
