---
title: Petit site, gros trafic : ce qui casse en premier
description: Un article qui marche ou une story partagée et le site tombe. Ce n'est presque jamais le processeur : voici l'ordre réel des ruptures, et les trois chiffres à mesurer avant de payer plus.
date: 2026-12-16
lang: fr
image: /img/blog/traffic.jpg
---

Un article qui marche, une story partagée, une mention quelque part : le trafic arrive d'un coup et le site tombe. Ce n'est presque jamais le processeur qui lâche en premier. Dans l'ordre, voici ce qui casse.

## 1. Les connexions à la base de données

Chaque visite qui affiche une page ouvre une connexion. Le serveur en autorise un nombre fini. Quand la limite est atteinte, les pages suivantes attendent, puis renvoient une erreur. C'est la première marche de l'escalier, et c'est celle qu'on ne voit pas venir parce que le serveur n'est pas encore fatigué.

## 2. Les requêtes non indexées

La page tenait à trois visiteurs simultanés. À trois cents, une requête qui parcourt une table entière prend cent fois plus de temps, et le serveur passe son temps à la refaire. Souvent le site n'a pas besoin de plus de puissance, mais d'un index.

## 3. Les fichiers statiques servis par l'application

Images, polices, feuilles de style : si tout passe par PHP, chaque image coûte une connexion et un peu de mémoire. Un cache en amont, ou le serveur web qui sert directement ces fichiers, libère la moitié des ressources sans changer de forfait.

## 4. Le cache qui expire au mauvais moment

Un cache de trois minutes sur une page très demandée produit une ruée toutes les trois minutes. Un cache plus long, ou une expiration étalée, suffit souvent à lisser le pic.

## 5. Les tâches de fond au pire moment

Sauvegarde, envoi de newsletter, import : lancés pendant le pic, ils prennent les ressources dont les visiteurs ont besoin. Déplacez-les la nuit, et vérifiez qu'ils ne se chevauchent pas avec la publication d'un article.

## Ce qu'il faut mesurer avant de payer plus

Notez trois chiffres pendant un pic : le temps de réponse du serveur, le nombre de connexions actives à la base, et le nombre de visiteurs simultanés au moment où ça casse. Ces trois chiffres disent si vous avez besoin de plus de mémoire, d'un index, ou d'un cache. Sans eux, on paie un serveur plus gros pour un problème qui n'était pas là.

## Le piège du forfait suivant

Quand le site tombe, le réflexe est de passer au forfait au-dessus. C'est parfois la bonne réponse. Mais si la cause est une requête non indexée ou une image servie par PHP, le forfait suivant tombera au même endroit, un peu plus tard. Le changement de forfait se justifie quand la mémoire manque vraiment, quand le nombre de processus simultanés est atteint en permanence, et quand les trois chiffres restent mauvais après avoir corrigé le cache et les index.

Un dernier point : la page qui reçoit le pic n'a pas besoin d'être générée pour chaque visiteur. Une page statique, ou une page mise en cache dix minutes, absorbe une story partagée sans que rien ne bouge. Et une page mise en cache se mesure : vous verrez tout de suite si le pic revient ou s'il s'est déplacé.

La même article est publiée sur Substack : [Petit site, gros trafic](https://souinihosting.substack.com/p/petit-site-gros-trafic-ce-qui-casse).
