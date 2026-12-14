---
title: Why your contact form emails land in spam
description: The form works, the thank-you page shows, and the message never arrives. What sending domain, SPF, DKIM and DMARC actually do, and how to test your own mail in ten minutes.
date: 2026-12-14
lang: en
image: /img/blog/spam.jpg
---

A contact form that silently drops messages is worse than no form at all: the visitor thinks they wrote to you, and you never see the order. Nine times out of ten the message was sent, then filed as spam at the other end, because the mail did not prove it came from your domain.

## What the receiving server checks

When your site sends mail, the receiving provider asks three questions: did this really come from the domain it claims, was the message altered on the way, and does the domain owner stand behind it. Three DNS records answer those questions.

- **SPF** lists the servers allowed to send mail for your domain. If the server that sent the form is not on the list, the message looks forged.
- **DKIM** adds a cryptographic signature to each message. If the signature is missing or does not match, the message looks tampered with.
- **DMARC** tells the receiver what to do when the first two fail, and where to send reports.

A message from a domain with none of these is not automatically spam, but it starts the conversation with no credibility, and small providers have no history to fall back on.

## The usual mistakes

**Sending as a domain you do not control.** A form configured to send "from" a free mailbox, or from an address on a domain with no records, fails the checks by design. Send from an address on your own domain.

**A mismatch between the from address and the envelope sender.** The address the visitor sees and the address the server uses must belong to the same domain, or SPF passes for one and fails for the other.

**A form that sends from the visitor's address.** Tempting, because you can hit reply. But a message claiming to come from gmail.com, sent by your server, fails SPF. Use your own address as the sender and set the visitor's address as Reply-To instead.

**No reverse DNS on a shared IP.** Some providers reject mail from an IP with no matching name. A dedicated IP, as on a VPS or a dedicated server, makes this controllable.

## How to test your own form in ten minutes

1. Send a test through the form to a Gmail address, an Outlook address and one address on another provider. Providers differ, and one of them will be stricter.
2. Open the received message, choose "show original" or "view source", and look for `spf=pass`, `dkim=pass` and `dmarc=pass` in the headers. Whichever says fail is your problem.
3. If SPF fails, add the sending server to the record, and keep a single SPF record per domain. Two SPF records is the same as none.
4. If DKIM fails, enable signing in the control panel, then copy the DNS record it generates. Signing must be switched on in both places.
5. If everything passes and the message is still in spam, the content or the sending reputation is the cause: too many links, an image-only message, or an IP that has been abused before.

## What to do while you fix it

Tell the form to store every submission in the database or send a copy to a second address you control. A message in a folder is recoverable; a message that was filtered at the other end is not.

Our hosting plans include mail on your own domain with the DNS records needed for SPF and DKIM, on StarterPlus at $3.92/mo billed yearly at $47.00, with a 30-day money-back guarantee. Plans and orders are on [souini.online](https://souini.online/).
