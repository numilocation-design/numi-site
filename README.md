# numi-site

Site de nümi : location de vêtements de bébé (0-24 mois), Grand Montréal.
Site statique simple (HTML + CSS + un peu de JavaScript), sans outil de construction : facile à modifier dans Cursor.

## Pages
| Fichier | Contenu |
|---|---|
| `index.html` | Page principale : accueil plein écran, principe, prix, comment ça marche, formulaire de réservation |
| `faq.html` | Questions fréquentes |
| `confidentialite.html` | Avis de confidentialité (**brouillon**, texte final en attente d'approbation) |
| `mentions-legales.html` | Mentions légales (**brouillon**, éléments entre crochets à compléter) |
| `assets/style.css` | Toute la mise en page et les couleurs de la marque |
| `assets/formulaire.js` | Envoi du formulaire vers Google Forms (désactivé tant que l'adresse n'est pas remplie) |

## Voir le site sur son ordinateur
Ouvrir `index.html` dans un navigateur (double-clic). Rien à installer.

## Règles à respecter
- **Aucun outil de statistiques ni de suivi** (Google Analytics, pixel Meta, etc.) : mesure de l'EFVP, D-163.
- **Aucune police ni aucun script chargés depuis un autre site** : la page utilise les polices du système.
- Les textes viennent de `croissance/site-web_textes_brouillon.md` (approuvés le 26 nov. et le 1er déc. 2026). Tout nouveau texte doit être approuvé avant la mise en ligne.
- Aucune info personnelle du fondateur sur le site (D-014). Contact : numi.location@gmail.com.

## Avant la mise en ligne (seulement avec l'accord du fondateur)
1. Avis de confidentialité approuvé et copié dans `confidentialite.html`.
2. Décision sur la case à cocher de A6 (déjà prête en commentaire dans `index.html`).
3. Formulaire Google Forms publié, puis son adresse et ses identifiants copiés dans `assets/formulaire.js`.
4. Mentions légales complétées.
5. Nouveaux textes à faire approuver : messages après l'envoi du formulaire (`assets/formulaire.js`) et page des mentions légales.
6. Retirer la ligne `<meta name="robots" content="noindex, nofollow">` de chaque page.
7. Choisir l'hébergeur (ex. Vercel ou Netlify, offre gratuite), puis relier numilocation.ca chez GoDaddy.
