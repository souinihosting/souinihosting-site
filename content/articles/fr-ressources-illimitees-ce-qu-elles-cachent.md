---
title: « Ressources illimitées » : ce que l'offre ne dit pas
description: Un hébergement mutualisé annoncé illimité a toujours des limites écrites ailleurs. Lesquelles, où les lire, et comment savoir si votre site va les atteindre.
date: 2026-12-19
lang: fr
image: /img/blog/unlimited.jpg
---

Presque toutes les offres d'hébergement mutualisé annoncent « espace illimité » ou « trafic illimité ». Le mot est rarement un mensonge : il est vrai jusqu'au moment où il ne l'est plus. La différence entre un forfait honnête et un forfait piégeux n'est pas dans l'adjectif, elle est dans la page des conditions.

## Ce qui est réellement limité

Le disque est souvent illimité en pratique : un site vitrine ne pèsera jamais 200 Go. Ce qui est limité, c'est le nombre de fichiers (souvent quelques centaines de milliers), la taille maximale d'un fichier, et surtout la mémoire par processus et le nombre de processus simultanés.

La bande passante est illimitée jusqu'à un seuil de « usage raisonnable ». Ce seuil n'est jamais chiffré publiquement, et il existe.

## Les trois chiffres à chercher

**La mémoire par processus.** 256 Mo suffisent pour un site vitrine ; un site avec un gros thème et six extensions peut en demander 512. Quand la limite est atteinte, la page renvoie une erreur, pas un ralentissement.

**Les processus simultanés.** C'est ce qui décide du nombre de visiteurs que le compte supporte au même instant. Un chiffre bas explique les « le site tombe quand je partage un lien ».

**Les entrées/sorties.** Le nombre d'opérations disque par seconde. Un site qui lit beaucoup de fichiers ou une base mal indexée atteint cette limite avant la mémoire.

Si votre hébergeur ne publie pas ces trois chiffres, demandez-les. Une réponse claire est un bon signe ; une réponse vague est une réponse.

## Pourquoi « illimité » n'est pas faux

Un hébergeur mutualisé met plusieurs comptes sur la même machine. Sans garde-fou, un seul site mal écrit consommerait tout et ferait tomber les autres. Les limites existent pour cette raison, et c'est une bonne conception. Le problème n'est pas la limite, c'est de la découvrir après avoir payé.

## Comment savoir si vous allez les atteindre

Regardez votre site réel : combien de visiteurs simultanés au pic, combien de fichiers, combien pèse la base. Puis comparez au forfait.

Un site vitrine avec un formulaire de contact reste confortable partout. Un site qui vend, avec un panier et un catalogue de mille produits, atteindra la mémoire et les processus bien avant le disque.

## Le piège du prix d'appel

Beaucoup d'offres « illimitées » sont vendues à un prix qui ne tient que la première année, avec un renouvellement plus cher et des limites resserrées. Avant de comparer deux forfaits, regardez ce que vous paierez la deuxième année, et si les limites annoncées changent au renouvellement. C'est souvent là que se cache la vraie différence.

## Ce que nous écrivons sur notre page

Nous préférons annoncer des chiffres plutôt qu'un adjectif : 5 domaines hébergés, 500 comptes e-mail, une installation en un clic, et un panneau multilingue. Le forfait StarterPlus est à 3,92 $/mois avec une garantie satisfait ou remboursé de 30 jours, et les plans sont sur [souini.online](https://souini.online/).

À lire aussi : [Petit site, gros trafic : ce qui casse en premier](/blog/fr-petit-site-gros-trafic/).
