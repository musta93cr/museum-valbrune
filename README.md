# Muséum de Valbrune : site vitrine

Projet de formation : intégration HTML5 / Bootstrap d'un site vitrine à partir de maquettes.

## Auteur·rice

- Nom et prénom : thioune Moustapha
- Formation (DWWM / CDA) : 2026/2027
- Dates du projet : 10/11/2026

## Palier atteints

- [x] Palier 1 :  14/11/2026
- [x] Palier 2 : 20/11/2026
- [x] Palier 3 : 27/11/2026
- [x] Palier 1(p2) : 16/12/2026


## Dépôt GitHub

- Adresse du dépôt : https://github.com/musta93cr/museum-valbrune
- Version de Bootstrap utilisée (relevée sur getbootstrap.com le jour du lancement) :version 5.3.8
-Version HTML5:structure des pages.
CSS3: personnalisation graphique et mise en page.
-Git et Github:gestion des versions et suivi de prjet.

## Tags du vendredi

| Tag | Date | État du projet à cette date |
| semaine-1 | 14/11/2026 | Palier 1 terminé structure commune(header et footer);inégrations pages principales(index contact et  infos-pratiques) et premières mise en forme Css et Bootstrap.

| semaine-2 | 20/11/2026 | Palier 2 terminé intégration des pages du Muséum de Valbrune(expositions,le muséum et mentions-légales);mise en place du responsive avec Bootstrap 5;vérification de la conformité Html et Css avec les validateurs W3C;contrôle de l'accessibilité avec WAVE;tetst d'affichage sur différentes tailles écrans;dépôt et suivi sur github.

| semaine-3 (option) 27/11/2026|Palier 3 terminé 
installation de Bootstrap 5.3.8 et Sass avec npm;
personnalisation des couleurs et des polices avec Sass;
compilation vers assets/css/bootstrap-custom.css;
remplacement du CDN Bootstrap CSS par le CSS local;
création du .gitignore pour exclure node_modules/;
vérification du fonctionnement CSS et JavaScript;
déploiement vérifié sur GitHub Pages;
Site en ligne : https://musta93cr.github.io/museum-valbrune/


| p2-semaine-1 | 16/12/2026 | Palier 1 du projet 2 terminé : organisation du JavaScript en modules (F6) ; mise en place de Tailwind CSS v4 avec conservation de Bootstrap (F7 normalement dans le palier 2) ; configuration de la compilation CSS avec npm ; intégration du fichier CSS compilé dans les pages HTML ;

|p2-semaine-2 | 20/12/2026 | Palier 2 : personnalisation et compilation du CSS avec Tailwind, génération dynamique des expositions depuis un fichier JSON, mise en place des filtres et des fiches détaillées, remplacement de composants Bootstrap par Tailwind CSS et HTML natif. |

## Lancer le projet
Deux possibilités:1-cliquer sur Code puis "Download Zip"
2-cloner le projet en ouvrant un terminal puis cloner l'adresse: https://github.com/musta93cr/museum-valbrune.git
Ouvrir le dossier museum-valbrune dans Visual Studio Code,
installer l'extension Live Server(pour voir les modifications en direct s'il y en a);
faire un clic droit sur index.html et cliquer sur "Open with live server"

## Travail réalisé

## Jour 1 Analyse et préparation du projet
- prise de connaissance du cahier des charges et des wireframes pour comprendre les attentes du projet ;
- repérage des différentes pages à réaliser et des fonctionnalités demandées ;
- préparation de l'environnement de travail ;
- récupération du projet de référence fourni par Diginamic à l'aide de Git ;
- copie du kit de démarrage dans un nouveau dossier pour créer mon propre projet ;
- création d'un dépôt Git indépendant ;
- création et configuration de mon dépôt personnel sur GitHub ;
- premier enregistrement des fichiers avec un commit, puis envoi du projet sur GitHub.


## Jour2 Création de la page index.html, qui servira de base pour construire les autres pages du site.

- mise en place d'une indentation de 2 espaces pour organiser et faciliter la lecture du code ;
- ajout de Bootstrap 5.3.8 : intégration de la feuille de style dans le `<head>` et du fichier JavaScript juste avant la fermeture de `</body>` ;
- création d'une barre de navigation responsive avec un menu burger pour les petits écrans ;
- mise en place des différents liens de navigation entre les pages ;
- création du footer avec trois colonnes pour organiser les informations, les horaires et les liens utiles, ainsi qu'une ligne pour le copyright.

## Jour 3 et 4: création de la page "museum.html"

- intégration de la structure principale de la page ;
- création des différentes sections de présentation du Muséum ;
- intégration des images et des éléments graphiques ;
- mise en place de la présentation de la direction et organisation des contenus ;
- ajustements de la mise en page avec Bootstrap et Flexbox.

## Jour 5:création page "infos-pratiques.html" et "contact.html"

page infos pratiques :
- intégration de la structure principale de la page ;
- intégration et organisation des différentes sections de contenu ;
- mise en place des composants Bootstrap pour la navigation et la FAQ.

page contact :
- intégration de la structure principale de la page ;
- création et mise en forme du formulaire de contact ;
- intégration des coordonnées et des réseaux sociaux.

## Jour 6: application de la charte graphique et harmonisation

- reprise du header sur les différentes pages pour harmoniser la navigation ;
- modification du positionnement du bouton billetterie ;
- travail sur les arrondis des boutons et des éléments graphiques ;
- ajustement des états de survol et de focus ;
- amélioration de l'espacement des éléments du formulaire ;
- harmonisation des pictogrammes et des réseaux sociaux ;
- ajout d'une bordure au badge présent sur la page d'accueil ;
- ajustement de l'alignement entre les textes et les pictogrammes.

## Jour 7: page Le Muséum

- travail sur le contenu textuel et visuel de la page ;
- intégration des repères chronologiques ;
- mise en forme de la citation ;
- ajustement de la disposition des textes et des images ;
- travail sur les alignements et les espacements.


## Jour 8 – Page Expositions

- création des cartes horizontales ;
- intégration des badges ;
- mise en place de l'encart consacré aux groupes ;
- travail sur la disposition des images et des textes ;
- ajustement de la mise en page responsive.

## Jour 9

- vérification du code HTML de l'ensemble des pages avec le validateur W3C ;
- vérification de la feuille de style CSS avec le validateur CSS du W3C ;
- contrôle de l'accessibilité avec l'outil WAVE Evaluation Tool : textes alternatifs des images, liens d'évitement, structure des titres et navigation au clavier ;
- vérification des dimensions et du poids des images utilisées sur le site ;
- tests du responsive design sur différentes résolutions : 375 px, 768 px et 1280 px ;
- correction des erreurs détectées lors des vérifications.

## Jour 10: Page Agenda

- création de la page `agenda.html` ;
- mise en place de trois accordéons Bootstrap pour afficher et masquer le contenu ;
- configuration des identifiants et des attributs nécessaires au fonctionnement des accordéons ;
- utilisation de Flexbox et des classes Bootstrap pour organiser le contenu sur plusieurs colonnes ;
- adaptation de l'affichage responsive pour empiler le contenu sur petit écran.

## Jour 10(palier 3) 

- personnalisation de Bootstrap avec Sass ;
- installation de Bootstrap 5.3.8 et de Sass avec npm ;
- création du fichier `scss/custom.scss` ;
- personnalisation des couleurs et des polices Bootstrap ;
- compilation vers `assets/css/bootstrap-custom.css` ;
- remplacement du CDN Bootstrap par le fichier CSS local ;
- création du fichier `.gitignore` pour exclure le dossier `node_modules/` ;
- vérification de la mise en ligne du site sur GitHub Pages ;
- ajout du lien vers le site déployé.

## Lien de mise en ligne (palier 3)
https://musta93cr.github.io/museum-valbrune/

## Questions posées au client et réponses obtenues

19/11/2026:quel est  le message de lancement dans la page accueil?  
réponse :nocturne gratuite pour le premier jeudi de chaque mois.

19/11/2026 :pour le tarif famille,quell est la conditon et le prix  ?
réponse:le tarif est de 20€ pour un groupe  deux adultes et 3 jeunes agés de 12 à 17 ans.

19/11/2026:quelle  signature mettre après le mot de la direction? 
réponse:"la direction du Muséum de Valbrune" 

## Difficultés rencontrées et solutions trouvées

## Jour 2:structure commune et intégration Bootstrap

## difficultés
Organisation de la grille Bootstrap : comprendre l'imbrication des container, row et col, ainsi que la répartition des colonnes selon les points de rupture.   

## solutions
 utilisation de grilles imbriquées et adaptation des colonnes avec les classes responsive.


## Jour 3-4:Page le Muséum

## difficultés

Organisation des contenus, alignement des images et des textes, gestion des espaces entre les différentes sections.
 
## solutions:

Utilisation de grilles Bootstrap et de propriétés Flexbox pour gérer les alignements et la disposition des éléments.

## Jour 5: pages infos-prariques et contact

## difficultés
- compréhension du fonctionnement des composants Bootstrap, notamment l'accordéon, ainsi que de la mise en forme du formulaire pour organiser ses champs sur plusieurs colonnes et adapter son affichage selon la taille de l'écran ;
- adaptation responsive : ajustement de l'affichage des images, des tableaux et des différentes sections sur mobile et tablette.

## solutions

- utilisation des classes Bootstrap pour les formulaires et des attributs nécessaires au fonctionnement de l'accordéon ;
- utilisation des classes responsive Bootstrap et ajustements CSS.

## Jour6:application de la charte et harmonisation

## difficultés
- difficulté à positionner correctement le bouton billetterie après son intégration dans le `<ul>` de la navigation, en raison du `justify-content-between` appliqué au conteneur ;
- difficulté à retrouver les mêmes valeurs d'arrondis que celles de la maquette.

## solutions
- déplacement du bouton billetterie dans un conteneur indépendant de celui contenant le logo et la navigation ;
- consultation de la documentation Bootstrap pour retrouver les classes d'arrondis adaptées.

## Jour7: page Le Muséum

## difficultés
Gestion de l'alignement des éléments et adaptation de leur disposition selon les dimensions disponibles.

## solutions
utilisation de Flexbox et des classes Bootstrap pour gérer les alignements et la répartition des éléments.

## Jour 8 : page Expositions

## difficultés
trouver les bonnes proportions des images et organiser les éléments dans les cartes.

## solutions
utilisation des classes de grille et des outils Flexbox et de Bootstrap pour organiser les contenus et adapter leur affichage.

## Jour 10 : page Agenda

## difficultés
- compréhension du fonctionnement de l'accordéon, notamment l'organisation du contenu en colonnes pour adapter son affichage en responsive ;
- compréhension de la répartition des éléments dans une `div` avec `d-flex` ;
- compréhension de la relation entre les identifiants, les boutons et les panneaux de l'accordéon.

## solutions

- utilisation des attributs `data-bs-target` et `aria-controls` pour relier les boutons aux panneaux ;
- utilisation de Flexbox et des propriétés `flex-grow`, `flex-shrink` et `flex-basis` pour répartir les colonnes.

## Projet 2 – JavaScript

### Travaux réalisés

#### Jour 1 – Organisation du projet et préparation JavaScript

##### F1 – Bandeau d'information mémorisé

- mise en place du comportement de fermeture du bandeau d'information au clic sur le bouton;
- utilisation de `sessionStorage` pour mémoriser la fermeture du bandeau pendant la session du navigateur;
- vérification que le bandeau reste masqué après actualisation de la page et navigation entre les pages;
- vérification que le bandeau réapparaît lors d'une nouvelle session;
- intégration de la fonctionnalité dans le fichier ;principal `main.js` à l'aide d'un module JavaScript;
- prise de connaissance des consignes du Projet 2 et des fonctionnalités JavaScript à réaliser;
- repérage de la structure existante du projet et des pages concernées;
- organisation des fichiers JavaScript dans le dossier `assets/js/`.
- préparation d'un fichier principal `main.js` pour centraliser le lancement des fonctionnalités JavaScript;
- mise en place de l'utilisation des modules JavaScript avec `type="module"` dans les pages HTML;
- préparation de la séparation du code en plusieurs fichiers selon les fonctionnalités.

#### Jour 2 – Fonctionnalités JavaScript


##### F2 – Indicateur d'ouverture du Muséum

- Création de la fonction `etatOuverture(date, horaires)` dans `assets/js/ouverture.js` pour déterminer l'état d'ouverture à partir d'une date et des horaires fournis depuis le fichier horaires.json;
- utilisation de l'objet JavaScript `Date` pour récupérer le jour, l'heure et les minutes;
- gestion des différents cas : Muséum ouvert, fermé, avant l'ouverture, après la fermeture et après la dernière entrée;
- prise en compte des jours de fermeture hebdomadaire et des fermetures annuelles;
- calcul de l'heure de dernière entrée, fixée à 45 minutes avant la fermeture;
- gestion de la prochaine réouverture, y compris lorsque le lendemain est un jour de fermeture;
- intégration de l'indicateur sur la page `infos-pratiques.html`, au-dessus du tableau des horaires;
- Chargement des horaires depuis le fichier JSON avec `fetch()` et `async/await`;
- actualisation automatique de l'indicateur toutes les minutes avec `setInterval()`;
- ajout de `aria-live="polite"` sur la zone d'affichage pour signaler les changements aux lecteurs d'écran;
- réalisation et validation de neuf tests couvrant les différents états d'ouverture et de fermeture;

#### Jour 3 – Fonctionnalités JavaScript

##### F3 – Validation du formulaire de contact

- mise en place de la validation des champs du formulaire de contact ;
- vérification des champs obligatoires et du format de l'adresse e-mail ;
- utilisation de la fonction `valider()` partagée depuis `validation.js` ;
- affichage de messages d'erreur adaptés aux champs invalides ;
- ajout de l'attribut `aria-invalid` pour signaler les erreurs ;
- mise en place du focus sur le premier champ invalide ;
- affichage d'un message de confirmation lorsque le formulaire est valide.

##### F4 – Compteur de caractères

- mise en place d'un compteur dynamique pour le champ message ;
- actualisation du nombre de caractères saisis à chaque événement `input` ;
- affichage du nombre de caractères utilisés sur la limite autorisée ;
- changement de présentation lorsque 50 caractères ou moins restent disponibles ;
- ajout de `aria-live="polite"` pour signaler les changements aux lecteurs d'écran. 


#### Jour 4 – Fonctionnalités JavaScript

##### F5 – Validation de la lettre d'information

- récupération des éléments du formulaire d'inscription à la lettre d'information ;
- utilisation de la fonction `valider()` importée depuis `validation.js` ;
- vérification de la validité de l'adresse e-mail lors de la soumission ;
- affichage d'un message d'erreur lorsque l'adresse e-mail est invalide ;
- affichage d'un message de confirmation lorsque l'inscription est valide ;
- ajout et suppression des classes et attributs nécessaires pour signaler l'état du champ ;
- réinitialisation du champ e-mail après une inscription valide.


#### Jour 1 – Organisation du projet et préparation JavaScript

##### F6 – Organisation du code JavaScript

- Création du fichier `main.js` pour centraliser les imports des différents modules JavaScript ;
- découpage du code en plusieurs fichiers selon les fonctionnalités ;
- organisation des modules dans le dossier `assets/js/`;
- ajout de `type="module"` dans les pages HTML pour permettre l'utilisation des modules JavaScript ;
- mise en place des vérifications de présence des éléments HTML nécessaires dans chaque module ;
- vérification du bon fonctionnement des modules sur les différentes pages du site.

#### Jour 5 – Intégration de Tailwind CSS v4

##### F7 – Intégration de Tailwind CSS v4

- Installation de Tailwind CSS v4 et de son outil CLI ;
- création du fichier source `src/css/main.css` ;
- configuration du thème avec les couleurs, les polices et les points de rupture du projet ;
- mise en place du préfixe `tw:` pour éviter les conflits avec Bootstrap etutilisation du modificateur `!` pour appliquer une priorité aux classes Tailwind CSS lorsque nécessaire et gérer les conflits de styles avec Bootstrap ;
- ajout des commandes npm pour compiler et surveiller les modifications du CSS ;
- génération du fichier CSS compilé dans `assets/css/main.css` ;
- intégration du fichier CSS compilé dans les pages HTML ;
- vérification de la compilation et de la coexistence avec Bootstrap.

#### Jour 6 – Affichage dynamique des expositions

##### F8 – Affichage dynamique des expositions

- Récupération des données depuis `assets/data/expositions.json` avec `fetch()` et `async/await` ;
- affichage d'un message pendant le chargement des données ;
- séparation des expositions permanentes et temporaires avec `filter()` ;
- création dynamique des cartes d'exposition avec `createElement()` et `appendChild()` ;
- affichage des titres et des images à partir des données JSON ;
- utilisation de `textContent` pour afficher les titres et ajout des textes alternatifs aux images avec `alt` ;
- tri des expositions temporaires selon leur date de fin, de la plus proche à la plus éloignée ;
- gestion des erreurs de chargement avec `try/catch` ;
- vérification de l'affichage des cinq expositions et du fonctionnement du tri ;
- vérification de l'affichage du message d'erreur en cas d'échec du chargement.

#### Jour 7 – Filtre des expositions

##### F9 – Filtre des expositions

- création de trois boutons de filtrage : toutes, permanentes et temporaires ;
- affichage des expositions selon le filtre sélectionné ;
- ajout d'un compteur indiquant le nombre d'expositions affichées ;
- gestion de l'état des boutons avec `aria-pressed` ;
- ajout d'un style visuel pour identifier le bouton actif ;
- vérification de l'utilisation des filtres au clavier.

#### Jour 8 – Fiche détaillée en fenêtre modale

##### F10 – Fiche détaillée en fenêtre modale

- création d'une fenêtre modale native avec l'élément HTML `dialog` ;
- ajout d'un bouton « En savoir plus » sur chaque carte d'exposition ;
- récupération des informations de l'exposition sélectionnée depuis les données JSON ;
- création dynamique du contenu de la fiche avec `createElement()` et `appendChild()` ;
- utilisation de `showModal()` pour ouvrir la fenêtre et de `close()` pour la fermer ;
- ajout d'un bouton « Fermer la fiche » ;
- prise en charge de la fermeture avec la touche Échap ;
- gestion du retour du focus sur le bouton ayant ouvert la fiche.

#### jour 9 – remplacement des composants Bootstrap

##### F11 – remplacement du menu mobile et de l'accordéon de l'agenda

- remplacement du menu mobile Bootstrap par un menu réalisé avec Tailwind CSS ;
- mise en place de l'ouverture et de la fermeture du menu au clic sur le bouton hamburger ;
- mise à jour de l'attribut `aria-expanded` selon l'état du menu ;
- ajout de la fermeture du menu avec la touche Échap ;
- déplacement du code JavaScript du menu dans un fichier séparé `menu.js`, importé dans `main.js` ;
- remplacement des trois accordéons Bootstrap de la page `agenda.html` par les éléments HTML natifs `<details>` et `<summary>` ;
- ouverture du premier mois par défaut grâce à l'attribut `open` ;
- mise en forme des accordéons avec Tailwind CSS ;
- adaptation de l'affichage des événements aux différentes tailles d'écran ;
- conservation de Bootstrap pour les autres composants du site.

#### F12-Agenda dynamique(Agenda.js)
- récupération des événements depuis un fichier JSON avec `fetch` ;
- masquage des événements passés ;
- regroupement des événements par mois et par année ;
- génération dynamique des accordéons et des cartes événements ;
- création des filtres par public ;
- conservation du dernier filtre sélectionné avec `sessionStorage`.


### Questions posées au client et réponses obtenues:

 Quels messages d'erreur doivent être affichés dans le formulaire de contact ?

Réponse : « Les messages d'erreur du formulaire suivent la charte éditoriale du Muséum, évidemment. »

Messages retenus :
- « Ce champ est obligatoire. »
- « Saisissez une adresse e-mail valide, par exemple nom@domaine.fr »
- « Votre message dépasse la longueur autorisée. »
- « Merci d'accepter l'utilisation de vos données pour envoyer le formulaire. »

 Quelle est la longueur maximale autorisée pour le message du formulaire ?
 « La longueur maximale du message est celle convenue avec le service informatique. »

 Comment afficher les expositions temporaires?
 «par odre croissant selon leur date de fin,on affiche d'abord celui dont la date de fin d'exposition vient avant».
 
 Comment appliquer une méthose se rappelant du choix du visiteur?
 « C'est la page qui doit se souvenir du choix du visiteur. La question devrait être technique, pas porter sur les données : il faut utiliser `sessionStorage`. »
 

### Difficultés rencontrées et solutions trouvées:
#### F1 – Bandeau d'information

Difficultés rencontrées :

- comprendre comment mémoriser la fermeture du bandeau pendant la session du navigateur ;
- comprendre comment utiliser `sessionStorage` pour conserver cette information lors du changement de page ou de l'actualisation.

Solutions trouvées :

- utilisation de `sessionStorage.setItem()` pour enregistrer la fermeture du bandeau ;
- utilisation de `sessionStorage.getItem()` au chargement de la page pour vérifier si le bandeau avait déjà été fermé.

#### F2 – Indicateur d'ouverture du Muséum

Difficultés rencontrées :

- comprendre le fonctionnement de l'objet `Date`, notamment la méthode `getDay()` pour récupérer le jour de la semaine ;
- organiser les conditions `if/else` pour gérer les différents états d'ouverture et de fermeture ;
- comprendre comment exploiter les données du fichier JSON, notamment les tableaux et les objets contenant les horaires ;
- calculer les heures de dernière entrée et déterminer la prochaine réouverture, en tenant compte des jours de fermeture et des fermetures annuelles ;
- comprendre le fonctionnement de `fetch()`, `async/await` et `setInterval()` pour charger les horaires et actualiser l'affichage.

Solutions trouvées :

- approfondissement de l'objet `Date` et de la méthode `getDay()` à travers des exercices et des explications ;
- décomposition de la fonction `etatOuverture()` en plusieurs conditions pour traiter progressivement chaque situation ;
- utilisation de conversions en minutes pour faciliter les comparaisons entre l'heure actuelle, l'heure d'ouverture et l'heure de fermeture ;
- réalisation de neuf tests avec différentes dates et heures pour vérifier les résultats de la fonction ;
- utilisation de `fetch()` avec `async/await` pour récupérer les horaires du fichier JSON ;
- utilisation de `setInterval()` pour actualiser l'indicateur toutes les minutes.

#### F3 et F4 : Formulaire de contact et compteur de caractères

Difficultés rencontrées :

- comprendre le fonctionnement de `checkValidity()` pour vérifier la validité des champs du formulaire ;
- comprendre comment utiliser une fonction commune `valider()` et l'importer depuis un autre module JavaScript ;
- organiser les différentes conditions de validation pour afficher le bon message d'erreur selon le champ concerné ;
- gérer le focus sur le premier champ invalide ;
- mettre en place la gestion de la limite de caractères du message et actualiser le compteur pendant la saisie.

Solutions trouvées :

- utilisation de `checkValidity()` pour vérifier les contraintes HTML des champs ;
- création et réutilisation de la fonction `valider()` dans `validation.js` ;
- utilisation de conditions `if/else` pour traiter les différents cas de validation ;
- utilisation de `focus()` pour placer le curseur sur le premier champ invalide ;
- utilisation de l'événement `input` et de la propriété `value.length` pour actualiser le compteur ;
- ajout des attributs ARIA et des classes CSS nécessaires pour améliorer l'accessibilité et signaler les erreurs.

#### F5 : Validation de la lettre d'information

## difficultés

- comprendre comment réutiliser la fonction `valider()` déjà créée pour le formulaire de contact ;
- gérer la soumission du formulaire avec l'événement `submit` et empêcher son envoi automatique ;
- éviter les erreurs lorsque le module JavaScript est chargé sur une page qui ne contient pas le formulaire de la lettre d'information.

## solutions

- importation de la fonction `valider()` depuis `validation.js` ;
- utilisation de `event.preventDefault()` pour contrôler la soumission du formulaire ;
- utilisation de conditions `if/else` pour afficher le message correspondant à la validité de l'adresse e-mail ;
- vérification de l'existence du formulaire avant d'ajouter un écouteur d'événement ;
- utilisation des attributs ARIA et des classes CSS pour signaler les erreurs et informer l'utilisateur du résultat.

##### F6 – Organisation du code JavaScript

## difficultés

- Comprendre l'organisation des modules JavaScript et le rôle du fichier principal `main.js` ;
- gérer les imports des modules alors que certaines pages ne contiennent pas les éléments HTML utilisés par ces modules.

## solutions

- Centralisation des imports dans `main.js` ;
- ajout de conditions pour vérifier la présence des éléments HTML nécessaires avant l'exécution du code de chaque module ;
- tests sur différentes pages pour vérifier que les modules ne provoquent pas d'erreurs.

##### F7 – Intégration de Tailwind CSS v4

## difficultés 

- Comprendre le fonctionnement de Tailwind CSS v4 et de son outil de compilation CLI ;
- configurer les fichiers source et de destination pour la compilation ;
- éviter les conflits entre les classes de Tailwind CSS et celles de Bootstrap déjà présentes dans le projet.

## solutions

- Consultation de la documentation officielle de Tailwind CSS v4 ;
- mise en place des commandes npm pour faciliter la compilation et la surveillance des modifications ;
- utilisation du préfixe `tw:` pour distinguer les classes Tailwind CSS de celles de Bootstrap ;
- vérification du fonctionnement de la compilation et de l'intégration dans les pages.

##### F8 – Affichage dynamique des expositions

## difficultés

- Comprendre la récupération des données JSON avec `fetch()` et `async/await` ;
- parcourir les données récupérées pour séparer les expositions permanentes et temporaires ;
- créer les cartes dynamiquement à partir des données JSON ;
- comprendre le tri des expositions temporaires à partir de leurs dates de fin ;
- gérer les erreurs lorsque le fichier JSON ne peut pas être chargé.

## solutions

- Utilisation de `async/await` pour attendre la récupération des données ;
- utilisation de `filter()` pour séparer les deux catégories d'expositions ;
- utilisation de `createElement()` et `appendChild()` pour construire les cartes ;
- utilisation de `sort()` et de `new Date()` pour classer les expositions temporaires selon leur date de fin ;
- mise en place de `try/catch`, avec vérification de `response.ok`, pour gérer les erreurs de chargement.

##### F9 – Filtre des expositions

## difficultés

- gestion de l'état actif des trois boutons ;
- synchronisation de l'état visuel et de l'attribut `aria-pressed` ;
- conservation de la couleur du bouton actif au survol.

## solutions

- ajout et retrait de la classe `btnexpo-actif` selon le bouton sélectionné ;
- mise à jour des attributs `aria-pressed` à chaque clic ;
- utilisation de `hover:bg-ocre` dans la classe `.btnexpo-actif`.

##### F10 – Fiche détaillée en fenêtre modale

## difficultés

- comprendre le fonctionnement de l'élément natif `dialog` et des méthodes `showModal()` et `close()` ;
- afficher les informations correspondant à l'exposition sélectionnée dans une fenêtre modale commune ;
- gérer le retour du focus sur le bouton ayant ouvert la fiche après sa fermeture.

## solutions

- utilisation de `showModal()` et `close()` pour contrôler l'ouverture et la fermeture de la fenêtre ;
- utilisation des données de l'exposition sélectionnée pour construire dynamiquement le contenu de la fiche ;
- utilisation de `focus()` pour replacer le focus sur le bouton d'ouverture après la fermeture.

## difficultés
- reproduire le fonctionnement du menu mobile sans utiliser le composant Bootstrap ;
- comprendre comment afficher et masquer le menu avec JavaScript ;
- maintenir à jour l'attribut `aria-expanded` lors de l'ouverture et de la fermeture du menu ;
- gérer la fermeture du menu avec la touche Échap ;
- remplacer le fonctionnement des accordéons Bootstrap par des éléments HTML natifs ;
- adapter la disposition des événements et gérer les espacements sur les différentes tailles d'écran.

## solutions
- utilisation de `addEventListener()` pour écouter les clics et les événements clavier ;
- utilisation de `classList.toggle()` pour afficher ou masquer le menu ;
- utilisation de `setAttribute()` et `classList.contains()` pour mettre à jour l'état de  l'attribut `aria-expanded` ;
- utilisation de `<details>` et `<summary>` pour gérer les accordéons sans JavaScript ;
- utilisation des classes Tailwind CSS et de Flexbox pour adapter la mise en page et les espacements.

## F11 remplacement du menu mobile et des accordéons par Bootstrap par Tailwindcss et Html natif

- compréhension du fonctionnement de `classList.toggle()` pour afficher et masquer le menu mobile ;
- synchronisation de l'attribut `aria-expanded` avec l'état d'ouverture et de fermeture du menu ;
- mise en place de la fermeture du menu avec la touche Échap ;
- compréhension du fonctionnement des éléments HTML `<details>` et `<summary>` pour remplacer les accordéons Bootstrap ;
- adaptation de la disposition des événements avec Flexbox et Tailwind CSS ;
- gestion des espacements et de l'alignement des éléments selon la taille de l'écran.

## solutions
- utilisation de `classList.toggle()` pour afficher ou masquer le menu au clic ;
- utilisation de `setAttribute()` et `classList.contains()` pour mettre à jour l'état du menu dans `aria-expanded` ;
- utilisation de `addEventListener()` pour détecter l'appui sur la touche Échap et fermer le menu ;
- utilisation des éléments natifs `<details>` et `<summary>` pour gérer l'ouverture et la fermeture des mois sans JavaScript ;
- utilisation des classes Tailwind CSS et de Flexbox pour organiser les événements ;
- ajustement des espacements et des alignements pour améliorer l'affichage responsive.

#### F12-Agenda dynamique(Agenda.js)

## difficultés
- manipulation et comparaison des dates ;
- regroupement des événements par mois et par année ;
- manipulation des objets contenant des tableaux ;
- gestion des filtres et mémorisation du choix du visiteur.

## solutions 
- utilisation de `Date` et `Intl.DateTimeFormat` ;
- regroupement des événements dans un objet avec `push()` ;
- utilisation de `filter()` pour filtrer les événements ;
- utilisation de `sessionStorage` pour mémoriser le dernier filtre sélectionné.


## Sources consultées

Cahier des charges et wireframes fournis par Diginamic.

Documentation officielle Bootstrap 5.3 : https://getbootstrap.com/docs/5.3/

Documentation MDN sur HTML : https://developer.mozilla.org/fr/docs/Web/HTML

Documentation officielle Git : https://git-scm.com/docs

Documentation GitHub : https://docs.github.com/fr

• JavaScript (MDN, en français) : https://developer.mozilla.org/fr/docs/Web/JavaScript

## Déclaration d'usage d'outils d'IA

Deux assistants d'intelligence artificielle ont été utilisés pendant le projet :

ChatGPT : utilisé pour obtenir des explications sur HTML, Bootstrap et Git, comprendre certaines fonctionnalités, identifier des erreurs et progresser dans la réalisation du projet.

Nani (assistant IA de Diginamic) : utilisé comme outil complémentaire pour obtenir de l'aide et des explications dans le cadre de la formation.