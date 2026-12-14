---
title: Changer d'hébergeur d'e-mail sans perdre une seule adresse
description: L'ordre des opérations pour déménager vos boîtes mail : l'inventaire, la copie des messages, le basculement des enregistrements MX, et la semaine où les deux systèmes doivent rester vivants.
date: 2026-12-14
lang: fr
image: /img/blog/migrate.jpg
---

Changer d'hébergeur pour le site est simple : on copie des fichiers. Changer d'hébergeur pour le courrier fait plus peur, parce qu'on imagine des messages perdus et des clients sans réponse. En suivant l'ordre, la coupure se compte en minutes.

## 1. Faites l'inventaire avant de toucher à quoi que ce soit

Listez toutes les adresses en service, pas seulement celles que vous utilisez. Il y a souvent une adresse de facturation, une adresse de contact sur un ancien site, une adresse d'alias qui redirige vers une autre. Notez pour chacune :

- si c'est une boîte ou un simple transfert ;
- qui la lit ;
- si elle reçoit des messages importants (banque, fournisseurs, clients).

Un alias oublié, et c'est le message d'un client qui part dans le vide sans que personne ne s'en aperçoive.

## 2. Créez les boîtes sur le nouvel hébergement

Créez les boîtes et les alias sur le nouveau compte, avec les mêmes noms. Ne changez pas encore les enregistrements DNS : le courrier continue d'arriver chez l'ancien hébergeur pendant cette étape.

Prévoyez la place : la somme de vos boîtes doit tenir dans le quota du nouveau plan. Notre offre StarterPlus inclut 500 comptes e-mail, largement assez pour une petite entreprise, mais vérifiez la taille totale si vous archivez des années de messages.

## 3. Copiez les messages

Trois méthodes, de la plus simple à la plus technique :

1. **Depuis le client de messagerie.** Si vous lisez votre courrier dans un logiciel (Outlook, Thunderbird, Apple Mail), connectez-le au nouveau compte et glissez les anciens dossiers dedans. C'est long, mais fiable et sans outil externe.
2. **Depuis l'outil de l'hébergeur.** Certains panneaux proposent une migration IMAP directe : vous donnez l'ancien serveur et les identifiants, et l'outil copie les boîtes.
3. **Avec un outil de synchronisation IMAP.** Pour plusieurs boîtes et beaucoup de messages, un utilitaire de synchronisation fait la copie en conservant les dossiers et les dates.

Quelle que soit la méthode, copiez d'abord, vérifiez ensuite : ouvrez trois messages au hasard, un ancien et un récent, et regardez que les pièces jointes sont là.

## 4. Basculez les enregistrements MX

C'est le seul moment où quelque chose change pour l'extérieur. Remplacez les enregistrements MX chez le gestionnaire DNS par ceux du nouvel hébergeur, et supprimez les anciens : garder deux jeux de MX envoie la moitié du courrier au mauvais endroit.

La propagation prend de quelques minutes à quelques heures. Pendant ce temps, des messages peuvent encore arriver chez l'ancien hébergeur : c'est normal, et c'est pour cela que l'étape suivante existe.

## 5. Gardez l'ancien compte vivant une semaine

Ne résiliez rien tout de suite. Laissez l'ancien compte actif au moins sept jours, et relevez-y les derniers messages arrivés pour les copier dans le nouveau. C'est aussi le moment de vérifier que le SPF et le DKIM du nouveau serveur sont en place, sinon vos messages partiront en indésirables.

## 6. Testez dans les deux sens

Envoyez depuis chaque adresse vers une boîte externe, et répondez. Vérifiez l'arrivée, l'affichage du nom de l'entreprise et l'absence de message d'erreur. Faites le test depuis un téléphone en données mobiles : c'est souvent là que les anciens réglages traînent.

## 7. Mettez à jour ce qui pointe encore vers l'ancien serveur

Le site, le formulaire de contact, les logiciels de facturation, les applications qui envoient des notifications, et les appareils (téléphone, tablette, ordinateur) qui se connectent en IMAP. Un ancien mot de passe laissé dans un téléphone provoque des erreurs de connexion des semaines plus tard.

## Ce qu'il faut retenir

Créez d'abord, copiez ensuite, basculez en dernier, et gardez l'ancien système une semaine. Le courrier n'aime pas les changements simultanés.

Si vous préférez être accompagné, écrivez-nous : notre offre StarterPlus inclut 500 comptes e-mail sur 5 domaines hébergés, à 3,92 $/mois facturés 47,00 $ par an, avec une garantie satisfait ou remboursé de 30 jours. Les plans et la commande sont sur [souini.online](https://souini.online/).
