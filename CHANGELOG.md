# Changelog / Journal des modifications

## [1.4.1] - 2026-12-30

### English

- News: Quayline 1.17.2 (security fix for Linux).
- Quayline page in English: the link to the full security model now leads to its
  English version.

### Français

- Actualités : Quayline 1.17.2 (correctif de sécurité pour Linux).
- Page Quayline en anglais : le lien vers le modèle de sécurité complet mène désormais
  à sa version anglaise.

## [1.4.0] - 2026-12-27

### English

- News: a page listing notable new features, security fixes and announcements
  (`/en/news/`), the three latest on the home page under “What’s new”, and an RSS feed
  per language. First entries: Quayline 1.15.0, 1.16.0, 1.17.0 and 1.17.1.
- Navigation: “News” link in the header and footer. On phones, the logo leads home and
  the four other links stay on one line.

### Français

- Actualités : une page des nouvelles fonctions, correctifs de sécurité et annonces
  (`/fr/news/`), les trois dernières sur l'accueil sous « Quoi de neuf ? », et un flux
  RSS par langue. Premières entrées : Quayline 1.15.0, 1.16.0, 1.17.0 et 1.17.1.
- Navigation : lien « Actualités » dans l'en-tête et le pied de page. Sur téléphone, le
  logo ramène à l'accueil et les quatre autres liens tiennent sur une ligne.

## [1.3.1] - 2026-12-22

### English

- Quayline screenshots: the captions of the lock screen and the unlock methods name
  the OpenID Connect identity provider in general, Pocket ID being the one shown.

### Français

- Captures de Quayline : les légendes de l'écran de verrouillage et des moyens de
  déverrouillage parlent du fournisseur d'identité OpenID Connect en général, Pocket ID
  étant celui qui est montré.

## [1.3.0] - 2026-12-22

### English

- Quayline page brought up to date with version 1.17.0: post-quantum SSH (feature card,
  security point and “Post-quantum” badge), screenshots of the 1.17.0 interface, with a
  new one of post-quantum key generation, and refreshed preview images.

### Français

- Page Quayline mise à jour de la version 1.17.0 : SSH post-quantique (carte de
  fonctionnalité, point de sécurité et badge « Post-quantique »), captures de
  l'interface 1.17.0, dont une nouvelle sur la génération d'une clé post-quantique, et
  images d'aperçu renouvelées.

## [1.2.5] - 2026-10-25

### English

- Downloads: a file that is still being attached to a new release (for example the
  Windows installer, built last) no longer shows as “Coming soon”: its button leads to
  the release page. “Coming soon” is kept for files never published yet.

### Français

- Téléchargements : un fichier encore en cours d'ajout à une nouvelle release (par
  exemple l'installateur Windows, compilé en dernier) n'est plus affiché « Bientôt
  disponible » : son bouton mène à la page de la release. « Bientôt disponible » reste
  réservé aux fichiers jamais publiés.

## [1.2.4] - 2026-10-25

### English

- Quayline page brought up to date with versions 1.12.1 to 1.14.0: Windows is no longer
  a preview (the installation tab lists the two differences that remain while the
  installer is unsigned), OSC 52 copy, sort by column in SFTP, creating an identity from
  the new host form, clipboard history and second launch.

### Français

- Page Quayline mise à jour des versions 1.12.1 à 1.14.0 : Windows n'est plus une
  préversion (l'onglet d'installation indique les deux différences qui restent tant que
  l'installateur n'est pas signé), copie OSC 52, tri par colonne dans le SFTP, création
  d'une identité depuis le formulaire d'un nouvel hôte, historique du presse-papiers et
  second lancement.

## [1.2.3] - 2026-10-24

### English

- One `apple-app-site-association` file per application, on its own subdomain:
  `quayline.memepas.dev` only declares Quayline, and its root leads to the Quayline page.
  The memepas.dev file is kept until Quayline no longer uses it.

### Français

- Un fichier `apple-app-site-association` par application, sur son propre sous-domaine :
  `quayline.memepas.dev` ne déclare que Quayline, et sa racine mène à la page Quayline. Le
  fichier de memepas.dev est conservé jusqu'à ce que Quayline ne l'utilise plus.

## [1.2.2] - 2026-10-24

### English

- Short address `memepas.dev/quayline`, redirected to the Quayline page in the browser's
  language; `quayline.memepas.dev` leads there too, and also serves the
  `apple-app-site-association` file used by Quayline.

### Français

- Adresse courte `memepas.dev/quayline`, redirigée vers la page Quayline dans la langue du
  navigateur ; `quayline.memepas.dev` y mène aussi, et sert également le fichier
  `apple-app-site-association` utilisé par Quayline.

## [1.2.1] - 2026-10-24

### English

- `/.well-known/apple-app-site-association` file: associates memepas.dev with Quayline
  (`webcredentials`), for its security keys. The Apple Team ID is supplied at
  deployment time, not stored in the code.

### Français

- Fichier `/.well-known/apple-app-site-association` : associe memepas.dev à Quayline
  (`webcredentials`), pour ses clés de sécurité. Le Team ID Apple est fourni au
  déploiement, il n'est pas dans le code.

## [1.2.0] - 2026-10-21

### English

- Quayline 1.12: new screenshots (deep blue dark theme, local terminal, terminal
  settings); the carousel now has ten of them.
- Debian and Ubuntu package (`.deb`) in the download card, the downloads page and a new
  installation tab; as long as the latest release does not include it, it is shown as
  “Coming soon”.
- Linux download card: COPR is recommended for Fedora, and other distributions are
  pointed to the `.deb` package or the Flatpak.

### Français

- Quayline 1.12 : nouvelles captures d'écran (thème sombre bleu nuit, terminal local,
  réglages du terminal) ; le carrousel en compte désormais dix.
- Paquet Debian et Ubuntu (`.deb`) dans la carte de téléchargement, la page des
  téléchargements et un nouvel onglet d'installation ; tant que la dernière version ne
  le contient pas, il est affiché « Bientôt disponible ».
- Carte de téléchargement pour Linux : COPR est recommandé pour Fedora, les autres
  distributions sont orientées vers le paquet `.deb` ou le Flatpak.

## [1.1.4] - 2026-10-20

### English

- Quayline page: the local terminal (Quayline 1.11) is now described, with its keyboard
  shortcut and its absence from the Flatpak; the Windows installation notes that it is
  off by default.

### Français

- Page Quayline : le terminal local (Quayline 1.11) est désormais présenté, avec son
  raccourci et son absence du Flatpak ; l'installation sous Windows précise qu'il est
  désactivé par défaut.

## [1.1.3] - 2026-10-19

### English

- The site is rebuilt every three hours instead of once a night, so new application
  releases appear sooner.

### Français

- Le site est reconstruit toutes les trois heures au lieu d'une fois par nuit : les
  nouvelles versions des applications y apparaissent plus vite.

## [1.1.2] - 2026-10-17

### English

- Link preview images updated to the 1.1 design: pictograms, and the deep blue dark theme
  for the Quayline page.

### Français

- Images d'aperçu des liens mises à jour selon la version 1.1 : pictos, et thème sombre
  bleu nuit pour la page Quayline.

## [1.1.1] - 2026-10-17

### English

- The download card shows the right version for the visitor's system from the first
  display, and the downloads filter no longer pushes the page down: no more layout shift
  while loading.
- Text and heading fonts are preloaded, so the page no longer moves when they replace
  the fallback font.
- Scrollable command blocks can be scrolled with the keyboard.

### Français

- La carte de téléchargement affiche dès le premier affichage la variante adaptée au
  système du visiteur, et le filtre des téléchargements ne décale plus la page : plus de
  saut de mise en page au chargement.
- Les polices du texte et des titres sont préchargées : la page ne bouge plus quand elles
  remplacent la police de secours.
- Les blocs de commandes qui défilent sont accessibles au clavier.

## [1.1.0] - 2026-10-17

### English

- Pictograms throughout the site, in four soft tints: principles, catalogue, features,
  security, installation, downloads and legal information.
- New deep blue dark theme, easier to read.

### Français

- Pictos sur l'ensemble du site, en quatre teintes douces : principes, catalogue,
  fonctionnalités, sécurité, installation, téléchargements et informations légales.
- Nouveau thème sombre bleu nuit, plus lisible.

## [1.0.2] - 2026-10-17

### English

- Navigation: on the home page, the active link follows the section being viewed
  (Home, Apps, About); links no longer shift when the active one changes.

### Français

- Navigation : sur l'accueil, le lien actif suit la section affichée (Accueil,
  Applications, À propos) ; les liens ne se décalent plus quand le lien actif change.

## [1.0.1] - 2026-10-17

### English

- Site source code published under the MIT License; names, logos, icons,
  screenshots and preview images are excluded.
- Accessibility barriers are now reported by email.
- Privacy policy: mention of the script monitoring performed by Cloudflare.

### Français

- Code source du site publié sous licence MIT ; noms, logos, icônes, captures d'écran
  et images d'aperçu en sont exclus.
- Les obstacles d'accessibilité se signalent désormais par e-mail.
- Politique de confidentialité : mention de la surveillance des scripts effectuée par
  Cloudflare.

## [1.0.0] - 2026-10-16

### English

- First version of the site, in French and English: home page, Quayline page,
  downloads and legal information.
- Language chosen from the browser's preferences on the home address, without cookies.
- Quayline page: download suited to the visitor's system, screenshots, features,
  security model and step-by-step installation.
- Latest application versions read from GitHub when the site is built.
- Light and dark themes, works without JavaScript, no external resources, strict
  content security policy.
- Structured data and preview images for search engines and link sharing.

### Français

- Première version du site, en français et en anglais : accueil, page Quayline,
  téléchargements et informations légales.
- Langue choisie d'après les préférences du navigateur sur l'adresse d'accueil, sans
  cookie.
- Page Quayline : téléchargement adapté au système du visiteur, captures d'écran,
  fonctionnalités, modèle de sécurité et installation pas à pas.
- Dernières versions des applications lues sur GitHub à la construction du site.
- Thèmes clair et sombre, fonctionnement sans JavaScript, aucune ressource externe,
  politique de sécurité du contenu stricte.
- Données structurées et images d'aperçu pour les moteurs de recherche et le partage de
  liens.
