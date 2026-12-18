---
title: Sauvegardes : ce qu'il faut tester avant d'en avoir besoin
description: Une sauvegarde non testée est une croyance, pas une protection. La restauration d'essai, ce qu'elle vérifie, et comment la faire sans casser le site en production.
date: 2026-12-18
lang: fr
image: /img/blog/restore.jpg
---

Presque tout le monde a des sauvegardes. Peu de gens en ont une dont ils connaissent le contenu. La différence se voit le jour où le site tombe : celui qui a restauré une fois pour essayer restaure en dix minutes, celui qui n'a jamais essayé découvre le problème en même temps que la panne.

## Ce qu'une sauvegarde contient vraiment

Trois choses, et il faut vérifier les trois : les fichiers du site, la base de données, et la configuration (adresse du site, accès à la base, réglages du serveur). Une sauvegarde de fichiers sans base de données restaure un site vide. Une base sans les fichiers restaure un site qui ne s'affiche pas.

Demandez aussi où la copie est stockée. Une copie sur le même disque que le site ne protège pas d'une panne matérielle, et souvent pas d'une suppression accidentelle de tout le compte.

## La restauration d'essai, en cinq étapes

**Un :** téléchargez la dernière sauvegarde et vérifiez qu'elle s'ouvre. Une archive corrompue est le cas le plus fréquent, et le plus facile à découvrir à l'avance.

**Deux :** restaurez-la dans un sous-domaine, pas sur le site en production. `test.votredomaine.com` suffit.

**Trois :** ouvrez la page d'accueil, une page interne, le formulaire de contact et l'administration. Si les quatre s'affichent, la sauvegarde est utilisable.

**Quatre :** vérifiez la date des contenus. Une sauvegarde de la semaine dernière restaure la semaine dernière, et c'est une information dont vous avez besoin avant de décider, pas après.

**Cinq :** notez combien de temps l'opération a pris. C'est votre temps d'indisponibilité réel le jour où vous en aurez besoin pour de vrai.

## Ce que le test ne couvre pas

Le courrier. Les boîtes e-mail ont souvent leur propre sauvegarde, ou n'en ont pas. Vérifiez séparément qu'un message supprimé par erreur peut être retrouvé.

Les fichiers hors du dossier du site. Certificats, règles de redirection, tâches planifiées : ces réglages vivent dans le panneau, et une restauration de fichiers ne les ramène pas.

Le temps réel de reconstruction. Une restauration d'essai se fait sans pression ; une restauration un vendredi soir, avec un client qui attend, prend plus longtemps.

## Combien de temps garder

Trois sauvegardes récentes suffisent pour une erreur de la semaine. Une copie par mois, gardée un an, sert à un autre usage : retrouver un texte, une image ou une commande supprimée par erreur il y a longtemps. Deux besoins différents, deux politiques différentes.

## La règle des trois copies

Une copie sur le compte, une copie ailleurs (téléchargée ou sur un stockage séparé), et une copie qui date de plus de quelques jours. Trois copies, dont une hors du serveur, couvrent la plupart des scénarios réels : erreur humaine, mise à jour ratée, panne de la machine.

Et une date dans le calendrier : un test de restauration tous les trois mois. Sans date, le test n'a pas lieu.

Nos hébergements incluent le panneau et les outils de sauvegarde nécessaires pour faire ce test vous-même, sur StarterPlus à 3,92 $/mois avec une garantie satisfait ou remboursé de 30 jours. Les plans et la commande sont sur [souini.online](https://souini.online/).

À lire aussi : [Espace disque plein : où passent réellement vos gigas](/blog/fr-ou-passe-votre-espace-disque/).
