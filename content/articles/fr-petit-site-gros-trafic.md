---
title: Petit site, gros trafic : ce qui casse en premier
description: Un article qui marche ou une story partagee et le site tombe. Ce n'est presque jamais le processeur : voici l'ordre reel des ruptures, et les trois chiffres a mesurer avant de payer plus.
date: 2026-12-16
lang: fr
---

Un article qui marche, une story partagee, une mention quelque part : le trafic arrive d'un coup et le site tombe. Ce n'est presque jamais le processeur qui lache en premier. Dans l'ordre, voici ce qui casse.

## 1. Les connexions a la base de donnees

Chaque visite qui affiche une page ouvre une connexion. Le serveur en autorise un nombre fini. Quand la limite est atteinte, les pages suivantes attendent, puis renvoient une erreur. C'est la premiere marche de l'escalier.

## 2. Les requetes non indexees

La page tenait a trois visiteurs simultanes. A trois cents, une requete qui parcourt une table entiere prend cent fois plus de temps, et le serveur passe son temps a la refaire. Souvent le site n'a pas besoin de plus de puissance, mais d'un index.

## 3. Les fichiers statiques servis par l'application

Images, polices, feuilles de style : si tout passe par PHP, chaque image coute une connexion et un peu de memoire. Un cache en amont, ou le serveur web qui sert directement ces fichiers, libere la moitie des ressources.

## 4. Le cache qui expire au mauvais moment

Un cache de trois minutes sur une page tres demandee produit une ruee toutes les trois minutes. Un cache plus long, ou une expiration etalee, suffit souvent a lisser le pic.

## 5. Les taches de fond au pire moment

Sauvegarde, envoi de newsletter, import : lances pendant le pic, ils prennent les ressources dont les visiteurs ont besoin. Deplacez-les la nuit.

## Ce qu'il faut mesurer avant de payer plus

Notez trois chiffres pendant un pic : le temps de reponse du serveur, le nombre de connexions actives a la base, et le nombre de visiteurs simultanes au moment ou ca casse. Ces trois chiffres disent si vous avez besoin de plus de memoire, d'un index, ou d'un cache. Sans eux, on paie un serveur plus gros pour un probleme qui n'etait pas la.

La meme article est publiee sur Substack : [Petit site, gros trafic](https://souinihosting.substack.com/p/petit-site-gros-trafic-ce-qui-casse).
