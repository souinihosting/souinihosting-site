---
title: Espace disque plein : où passent réellement vos gigas
description: Le site pèse 200 Mo et le compte affiche 4 Go. Les coupables habituels, dans l'ordre, et la commande qui donne la réponse en une minute.
date: 2026-12-17
lang: fr
image: /img/blog/disk.jpg
---

Le message arrive un jour : votre compte approche de sa limite de disque. Vous ouvrez le gestionnaire de fichiers, le site pèse 200 Mo, et le compte affiche 4 Go. L'écart n'est pas une erreur de calcul. Voici où passent les gigas, dans l'ordre où on les trouve.

## 1. Les sauvegardes

C'est presque toujours la première réponse. Une sauvegarde quotidienne conservée trente jours, sur un site de 200 Mo, fait 6 Go à elle seule. Les copies peuvent être stockées dans le compte, dans un dossier que personne ne regarde.

Regardez la politique de rétention avant d'accuser le site. Trois sauvegardes suffisent dans la plupart des cas.

## 2. Les images non optimisées

Une photo prise au téléphone pèse 4 Mo. Trente photos d'articles, plus les miniatures, plus les versions redimensionnées que le thème a créées sans le dire : le dossier des images dépasse souvent celui du code.

## 3. Les fichiers de log

Les journaux d'erreurs et d'accès s'accumulent. Un site visité par des robots peut produire des centaines de mégaoctets de log par mois. La rotation est une case à cocher dans la plupart des panneaux, et elle est souvent décochée.

## 4. La corbeille et les versions précédentes

Les fichiers supprimés vont dans une corbeille qui garde parfois trente jours. Les versions précédentes de fichiers modifiés s'empilent de la même façon. Deux dossiers invisibles, souvent quelques centaines de mégaoctets.

## 5. La base de données

Les révisions d'articles, les transients, les tables de plugins désinstallés : une base de 30 Mo au départ peut atteindre 500 Mo après deux ans. Une table de révisions oubliée est un classique.

## La commande qui donne la réponse

En SSH, depuis la racine du compte : `du -sh * | sort -h | tail -20`. Les cinq lignes du bas sont vos coupables, du plus gros au plus petit. Sans SSH, le gestionnaire de fichiers affiche la taille des dossiers, mais il faut parfois ouvrir chaque dossier un par un.

## Vérifier sans SSH

Sans accès en ligne de commande, le panneau suffit souvent. Cherchez d'abord un bouton d'usage du disque : beaucoup de panneaux affichent la répartition entre fichiers, base de données, courrier et sauvegardes. C'est la vue la plus utile, et elle évite de chercher au hasard.

Ensuite, triez le gestionnaire de fichiers par taille et ouvrez les trois dossiers les plus gros. Ne supprimez rien avant d'avoir téléchargé ce que vous supprimez.

## Ce qu'il ne faut pas supprimer

Ne supprimez pas le dossier des journaux sans vérifier qu'il ne sert pas au panneau, et ne videz pas la base sans sauvegarde. La bonne séquence : télécharger une sauvegarde, vérifier qu'elle s'ouvre, puis nettoyer.

Et si le compte reste plein après nettoyage, le problème n'est pas le site : c'est le courrier. Cinquante boîtes mail avec 2 Go chacune dépassent n'importe quel forfait de fichiers, et la solution est une règle d'archivage, pas un forfait plus gros.

À lire aussi : [Petit site, gros trafic : ce qui casse en premier](/blog/fr-petit-site-gros-trafic/).
