# PetConnect

# Hanba Marwa G5A , Hammouda Soumaya G5A , JLassi Amel G5B ,JLassi Meryem G5B

## 1. Présentation du projet

**PetConnect** est un site web fictif de présentation et d'adoption d'animaux. Il a pour objectif de mettre en relation des animaux à la recherche d'une famille avec des personnes souhaitant accueillir un compagnon.

Le site permet de découvrir des animaux, de consulter les informations les concernant et d'accéder à un formulaire de demande d'adoption. Il présente également des pages consacrées au projet, au contact et à la création d'un compte.

> PetConnect est un projet pédagogique front-end. Il ne dispose pas d'un serveur ni d'une base de données : les formulaires ne transmettent donc pas réellement les informations.

## 2. Fonctionnalités principales

- Présentation du projet et accès aux différentes pages depuis le menu de navigation.
- Affichage de trois animaux sur la page d'accueil.
- Affichage de la liste complète des six animaux sur la page **Animals**.
- Présentation des informations de chaque animal : nom, type, âge, sexe et ville.
- Ouverture d'une fenêtre de demande d'adoption depuis le bouton **Adopt**.
- Pages **About Us**, **Contact Us** et **Sign Up**.
- Mise en page responsive adaptée aux écrans d'ordinateur, de tablette et de téléphone.

## 3. Technologies et outils utilisés

| Technologie / outil    | Utilisation                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| HTML5                  | Structure et contenu des pages web.                                                                 |
| CSS3                   | Mise en forme, couleurs, disposition, fenêtre modale et adaptation aux différentes tailles d'écran. |
| JavaScript             | Stockage des données des animaux dans un tableau et génération dynamique des cartes d'animaux.      |
| Lucide Icons           | Affichage des icônes du site.                                                                       |
| Google Fonts (Manrope) | Typographie du site.                                                                                |
| Unsplash               | Images illustratives des animaux et image de fond.                                                  |
| Visual Studio Code     | Édition du code source (environnement conseillé).                                                   |

## 4. Structure du projet

```text
PetConnect/
├── index.html       # Page d'accueil
├── animals.html     # Liste de tous les animaux
├── about.html       # Présentation et mission du projet
├── contact.html     # Coordonnées et formulaire de contact
├── signup.html      # Formulaire de création de compte
├── style.css        # Styles communs et responsive design
├── script.js        # Données et affichage dynamique des animaux
└── README.md        # Présentation et guide d'exécution
```

### Rôle des fichiers

- **index.html** : contient la section d'accueil, une sélection d'animaux, une présentation rapide de PetConnect et un accès au contact.
- **animals.html** : affiche les six animaux enregistrés dans le tableau JavaScript.
- **about.html** : explique la présentation, la mission et l'intérêt de l'adoption.
- **contact.html** : présente les coordonnées de contact et un formulaire de message.
- **signup.html** : contient le formulaire de création de compte.
- **style.css** : regroupe les styles utilisés par les différentes pages, notamment les cartes, les formulaires, la fenêtre modale et les règles responsive.
- **script.js** : contient le tableau `animals` et crée les cartes des animaux dans l'élément `animals-container`.

## 5. Consignes d'installation et d'exécution

Aucune installation de dépendance ou commande `npm` n'est nécessaire.

1. Télécharger puis extraire le dossier **PetConnect**.
2. Ouvrir le dossier dans Visual Studio Code ou un autre éditeur.
3. Vérifier que les fichiers HTML, `style.css` et `script.js` se trouvent dans le même dossier.
4. Ouvrir le fichier **index.html** dans un navigateur (Google Chrome, Firefox, Edge, etc.).

**Option conseillée :** avec Visual Studio Code, installer l'extension **Live Server**, faire un clic droit sur `index.html`, puis choisir **Open with Live Server**.

Une connexion Internet est nécessaire pour charger les icônes Lucide, la police Google Fonts et les images distantes utilisées dans le projet.

## 6. Fonctionnement de l'affichage des animaux

Les informations des animaux sont définies dans le tableau `animals` du fichier `script.js`. Chaque animal possède un identifiant, un nom, un type, un âge, un sexe, une ville et une adresse d'image.

Le script recherche l'élément HTML ayant l'identifiant `animals-container` :

- sur `index.html`, il affiche uniquement les trois premiers animaux ;
- sur `animals.html`, il affiche les six animaux.

Les cartes sont créées dynamiquement avec JavaScript. Le bouton **Adopt** ouvre la fenêtre de demande d'adoption.

## 7. Remarques et limites

- Le projet est une démonstration front-end : aucune authentification réelle n'est mise en place.
- Les formulaires de contact, d'inscription et d'adoption sont des interfaces HTML ; aucune API ne traite ou n'enregistre leurs données.
- Les animaux sont définis directement dans `script.js` et ne proviennent pas d'une base de données.
- Les images et certaines ressources sont chargées depuis Internet ; elles peuvent ne pas apparaître sans connexion.
- La fenêtre de demande d'adoption utilise le mécanisme CSS `:target`, sans JavaScript dédié à son ouverture.

## 8. Auteur

Projet pédagogique **PetConnect**.
