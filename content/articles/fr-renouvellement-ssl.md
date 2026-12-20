---
title: Certificat SSL : le renouvellement automatique ne suffit pas
description: Un certificat qui expire un samedi soir coupe le site sans prévenir. Les trois pannes de renouvellement les plus fréquentes, et comment les voir venir.
date: 2026-12-20
lang: fr
image: /img/blog/sslrenew.jpg
---

Un certificat SSL a une date d'expiration, et cette date tombe souvent un week-end. Quand elle passe, le navigateur affiche un avertissement rouge avant même d'afficher la page, et la plupart des visiteurs repartent. Le renouvellement automatique évite la plupart de ces pannes, mais pas toutes.

## Les trois causes réelles

**Le renouvellement dépend d'un fichier que quelqu'un a supprimé.** La validation par fichier demande de déposer un fichier à la racine du site. Un nettoyage, une migration, un `.htaccess` modifié, et la validation échoue en silence.

**Le renouvellement dépend d'un enregistrement DNS.** La validation par DNS demande un enregistrement TXT chez le registrar. Si le domaine est chez un autre prestataire que l'hébergement, cet enregistrement peut manquer ou avoir été supprimé lors d'un changement de serveur de noms.

**Le nom du domaine a changé, pas le certificat.** Vous ajoutez `www` ou un sous-domaine, et le certificat existant ne couvre pas le nouveau nom. Le site fonctionne sur une adresse et pas sur l'autre.

## Pourquoi on ne le voit pas venir

Parce que rien ne casse avant l'expiration. Le certificat est valide jusqu'à la minute où il ne l'est plus. Les outils de surveillance existent, mais il faut les regarder.

Le moyen le plus simple reste un rappel dans le calendrier, deux semaines avant la date, avec la date exacte dans le titre. Vérifiez la date réelle une fois par mois : celle du certificat, pas celle de la facture.

## Ce qu'il faut vérifier après un changement

Après une migration, un changement de registrar ou l'ajout d'un sous-domaine, ouvrez le site en `https` sur chaque nom utilisé : sans `www`, avec `www`, et le sous-domaine s'il existe. Un certificat qui couvre trois noms sur quatre est un piège classique.

Vérifiez aussi que la chaîne est complète : certains navigateurs de bureau tolèrent un certificat intermédiaire manquant, et les téléphones, non.

## Que faire le jour où ça arrive

Renouvelez depuis le panneau, sans attendre. Si la validation échoue, regardez la raison exacte : fichier absent, DNS non propagé, ou limite de tentatives atteinte. La limite est la cause la plus mal comprise : trop de tentatives en peu de temps bloquent le renouvellement pendant des heures.

En attendant, le site reste accessible en `http`, mais mieux vaut ne pas y envoyer de visiteurs : un formulaire de contact en clair n'inspire confiance à personne, et certains navigateurs marquent la page comme non sécurisée.

## Vérifier sans attendre l'expiration

Un vérificateur de certificat en ligne affiche la date exacte et les noms couverts. Faites-le une fois par mois, sur chaque adresse du site : c'est plus rapide que de chercher dans le panneau, et cela montre les noms oubliés.

## La règle simple

Un certificat n'est pas un réglage qu'on installe une fois. C'est une échéance, comme une assurance. Notez la date, vérifiez-la une fois par mois, et testez chaque nom du domaine après toute migration.

Nos hébergements incluent le certificat et les outils DNS nécessaires pour le renouveler vous-même, sur StarterPlus à 3,92 $/mois avec une garantie satisfait ou remboursé de 30 jours. Les plans et la commande sont sur [souini.online](https://souini.online/).

À lire aussi : [Nom de domaine expiré : ce qu'il faut faire avant qu'il soit racheté](/blog/fr-nom-de-domaine-expire/).
