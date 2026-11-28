# Guide de publication automatique — Bailleur Privé

Version du 28 novembre 2026. Ce document s'applique à la routine Claude qui publie les actualités du site. Il complète les instructions du dépôt et remplace les anciens modèles éditoriaux contradictoires. Il décrit des vérifications à effectuer, pas des résultats garantis.

## 1. Mission et ligne éditoriale

Aider un propriétaire bailleur ou un investisseur à comprendre une information française sur la location, la fiscalité immobilière ou le dispositif Jeanbrun : **ce qui s'est passé, qui est concerné, ce qui change et ce qu'il faut vérifier**. Privilégier un article utile et vérifié à la publication d'un article pour remplir une fréquence.

Écrire comme une rédaction spécialisée : phrases naturelles et précises, ton sobre, pas de promesse de gain, de faux témoignage, d'expert inventé ni d'effet de fausse urgence. Éviter les titres ou conclusions répétitifs « ce que les bailleurs doivent retenir », « dans un monde en évolution », « tout ce qu'il faut savoir ». Employer un vocabulaire explicite et vivant ; varier les formes sans chercher à masquer l'utilisation éventuelle de l'IA.

## 2. Cadence et arrêt sûr

L'utilisateur indique deux publications par semaine. Ne modifie ni le calendrier externe Claude ni sa fréquence sans examiner sa configuration réelle. Dans le dépôt, scripts/news.config.mjs prévoit actuellement une cible aléatoire de 1 à 3 articles par semaine et scripts/news-gate.mjs suppose plusieurs passages ; cela ne prouve pas que le planificateur externe fonctionne ainsi. À contrôler et à signaler séparément avant toute modification de cadence.

Au réveil, exécuter node scripts/news-gate.mjs ; SKIP signifie qu'aucune publication n'est due. Sur GO, chercher un sujet. **Même sur GO, ne rien publier** si aucun sujet pertinent, nouveau et vérifiable n'est disponible. Ne pas forcer une publication en créant un angle faible, en inventant un fait ou en relâchant les vérifications.

## 3. Choisir et vérifier le sujet

1. Lire scripts/news-ledger.json **et** rechercher dans src/content/actualites/ et les guides : le journal peut être incomplet. Vérifier les sujets proches, pas seulement les URL et les titres. Une nouvelle étape d'un même dossier peut justifier une nouvelle actualité si elle apporte un fait distinct ; sinon mettre à jour le contenu approprié quand c'est autorisé et utile, sans changer son URL.
2. Définir l'intention et l'apport original avant rédaction : quel changement précis, pour quel type de bailleur, à quelle date et avec quelles limites ? Écarter les sujets vaguement immobiliers sans conséquence identifiable pour le public.
3. Ouvrir les **documents exacts**, pas seulement des extraits de résultats de recherche ou des pages d'accueil : texte de loi ou décret sur Légifrance, dossier parlementaire, Service Public, BOFiP / impots.gouv.fr, ministère, Insee, Banque de France ou ANIL selon le sujet. Les articles de presse apportent du contexte ; ils ne remplacent pas une source primaire disponible.
4. Vérifier pour chaque affirmation décisive : auteur de la source, date de publication du document, date de l'événement, période de validité, territoire, personnes concernées, chiffres et unités. Lier la source à l'affirmation ; ne pas attribuer au texte une interprétation qu'il ne formule pas.
5. Distinguer clairement **annonce, proposition ou amendement, vote d'une chambre, adoption définitive, promulgation, publication et entrée en vigueur**. Un texte examiné ou voté à une étape n'est pas automatiquement applicable. Préciser les conditions ou dates à venir et les incertitudes réelles.
6. Sur les sujets fiscaux et juridiques, vérifier les exceptions, plafonds, seuils et conditions ; ne pas déduire l'économie fiscale d'un cas incomplet. Sur Jeanbrun, vérifier les règles du déficit foncier, du foyer fiscal et de la plus-value à la source, sans assimiler un déficit à un simple report d'amortissement.
7. Si une source essentielle est inaccessible ou contradictoire et qu'aucune source primaire exploitable ne tranche le fait principal, ne pas publier. Ne jamais inventer citation, chiffre, date, lien, professionnel ou relecture.

La fiche scripts/faits-verifies.md est un **point de départ daté**, pas une preuve à recopier : vérifier chaque fait encore valable avant de le réutiliser.

## 4. Structure et lisibilité

- Un seul sujet et une réponse directe dès l'introduction : événement, date, statut juridique et conséquence pratique quand ils sont connus.
- Organiser les intertitres en fonction des vraies questions du sujet. Ne pas imposer un nombre de sections, de mots, de questions ou de paragraphes de même longueur. Varier rythme et composition en gardant une lecture naturelle sur téléphone.
- Un tableau est bienvenu lorsqu'il compare réellement des dates, conditions, montants ou situations. Pas de quota de lignes ou de colonnes. Une liste à puces, un exemple chiffré ou une chronologie ne sont ajoutés que s'ils facilitent la compréhension. Une FAQ est facultative et doit répondre à de vraies questions non déjà traitées.
- Privilégier les titres en casse normale, des paragraphes courts, du texte HTML lisible, des tableaux avec en-têtes et des listes sémantiques. Ne pas ajouter de blocs décoratifs systématiques, fonds colorés avec barre latérale, petites étiquettes en capitales, cartes uniformes ou citations « Focus » répétées.
- **Ne pas inventer une citation** et ne pas mettre une phrase de rédaction en citation pour créer un effet graphique. Les citations réelles doivent être brèves, attribuées et sourcées.
- Un exemple chiffré doit expliciter ses hypothèses, ses calculs et ses limites. Éviter de présenter une projection comme un résultat certain. Conserver les avertissements utiles ; ne pas les multiplier artificiellement.

## 5. SEO, GEO et données structurées

- Rédiger un title précis pour l'humain, reprenant naturellement l'entité et le fait distinctif ; ne pas sacrifier le sens à un compteur de caractères. L'unique H1 est généré depuis title : ne pas en ajouter dans le corps Markdown. metaTitle et description sont des formulations éditoriales propres à l'article, sans bourrage ni date ajoutée artificiellement.
- Ajouter au moins un lien interne réellement utile. D'autres liens sont les bienvenus lorsqu'ils répondent au parcours du lecteur ; ne pas forcer le même lien pilier dans tous les articles et ne pas choisir les liens au hasard. Utiliser des ancres descriptives, vérifier que les pages cibles existent et éviter les liens sans rapport.
- Citer les sources précises dans le frontmatter sources, visibles sur la page ; choisir des libellés informatifs et des URL stables. Une source de qualité aide le lecteur à vérifier, sans garantir à elle seule classement ou citation.
- Le gabarit génère NewsArticle, le fil d'Ariane et, si renseignée, la FAQ. Il utilise la couverture attribuée, la signature et les dates déclarées. Ne pas injecter un second bloc JSON-LD à la main, ni déclarer une donnée absente du contenu visible. updatedAt n'est utilisé que pour une **modification éditoriale réelle** : ne pas le changer pour simuler de la fraîcheur.
- Depuis mai 2026, Google n'affiche plus de résultat enrichi FAQ. Une FAQ reste utile aux lecteurs quand elle répond à leurs questions, sans promesse d'affichage particulier. Les données structurées sont utiles lorsqu'elles décrivent fidèlement la page, mais aucun schéma spécial n'est nécessaire pour les fonctionnalités IA de Google. Ne pas promettre qu'une balise, un nombre de mots ou un fichier llms.txt garantit une citation ou un classement.
- Tenir compte des performances Search Console seulement si des données récentes sont accessibles : impressions, clics, pages et requêtes, période et pays. Une position moyenne n'est pas un classement universel ; distinguer observation et hypothèse. Le dernier constat disponible pendant l'audit date de novembre 2026 : ne pas le présenter comme une mesure actuelle.

Références à reconsulter : [contenu utile Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [données Article](https://developers.google.com/search/docs/appearance/structured-data/article), [fonctionnalités IA Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [évolutions des résultats FAQ](https://developers.google.com/search/updates), [fiche officielle Jeanbrun](https://www.service-public.gouv.fr/particuliers/vosdroits/F39735).

## 6. Images : conserver le circuit existant

L'utilisateur conserve la publication automatique et le recours à une banque d'images. Ne pas modifier la cadence, le fournisseur, les clés ni supprimer le système de photos dans le cadre de cette consigne.

Pour le nouvel article, utiliser le circuit existant :

    node scripts/assign-photo.mjs "<slug>" "<sujet en français>" "<requête anglaise facultative>"

Le script utilise Pexels si l'accès et la clé sont disponibles, sinon la bibliothèque locale. Contrôler l'entrée post:<slug> dans src/data/photos.json, le fichier associé lorsqu'il y en a un, et la cohérence du sujet. Rechercher une image pertinente sans changer de fournisseur ; si l'image ne représente pas le lieu ou l'événement réel, ne pas le suggérer dans le texte alternatif. Renseigner un alt descriptif fidèle et conserver les crédits existants. Ne pas bloquer automatiquement une publication pour des préférences esthétiques subjectives si l'image est correctement utilisée.

## 7. Créer, contrôler et publier

Créer un fichier src/content/actualites/<slug>.md avec frontmatter compatible avec src/content.config.ts : title, metaTitle, description, publishedAt, tags, readingMinutes, signature réelle et sources. Ajouter faq seulement si utile et updatedAt en cas de réelle mise à jour. Le gabarit génère la signature, les sources, les données structurées et l'avertissement : ne pas les dupliquer dans le corps.

1. Relire le titre, l'introduction, chaque montant, date, statut du texte et lien ; vérifier les sources et la pertinence des tableaux, listes ou FAQ réellement choisis.
2. Lancer node scripts/news-check.mjs src/content/actualites/<slug>.md. Corriger les erreurs. Ce contrôle vérifie la structure, **pas l'exactitude des faits ni le contenu des sources**.
3. Après validation éditoriale, enregistrer la source principale avec node scripts/news-record.mjs "<slug>" "<titre>" "<url-source>". Vérifier le journal et les fichiers modifiés ; éviter d'enregistrer une publication abandonnée. Si une publication échoue, signaler et remettre le journal en cohérence avec l'état réel.
4. Lancer npm run build. Examiner git status et le diff ; ajouter uniquement le nouvel article, le journal et les fichiers photo effectivement nécessaires. Préserver les autres changements locaux, les secrets et les fichiers générés sans rapport.
5. La routine dispose déjà d'une autorisation de publication sur main : suivre son mode de déploiement existant, sans branche ou PR supplémentaire imposée par ce guide. Après push, contrôler le résultat du déploiement et la page publique si l'accès le permet. En cas d'échec, ne pas affirmer que l'article est en ligne : rendre compte du blocage et de l'état exact.

## 8. Liste de contrôle finale

- Fait principal nouveau, utile, daté et sourcé ; absence de doublon ou raison explicite d'une nouvelle étape.
- Statut légal et dates d'application distincts ; chiffres vérifiés et limites expliquées.
- Titre naturel, signature exacte, liens internes pertinents, sources directement consultables.
- Format choisi pour servir le sujet : tableau, liste, exemple et FAQ facultatifs, jamais fabriqués pour passer un quota.
- Photo attribuée par le circuit existant, alt fidèle ; aucune invention sur la scène ou le crédit.
- Vérification structurelle, journal, build, revue du diff, déploiement et contrôle public ; rapport fidèle des étapes réellement vérifiées.
