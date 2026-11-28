# Playbook — publication automatique des actualités

La routine Claude doit lire et appliquer **[guide-publication-claude.md](./guide-publication-claude.md)** en entier avant chaque publication. Ce guide remplace les anciennes obligations de tableau, FAQ, citation « Focus » et lien pilier systématiques ; il conserve la vérification des faits, le contrôle qualité et le circuit de publication existant.

1. Consulter scripts/news.config.mjs, scripts/faits-verifies.md et scripts/news-ledger.json comme indiqué dans le guide.
2. Lancer node scripts/news-gate.mjs. Si SKIP, s'arrêter. Sur GO, ne publier que si un sujet utile, inédit et vérifié existe.
3. Suivre le guide : sources directes, rédaction adaptée à l'intention, photo par scripts/assign-photo.mjs, contrôle par scripts/news-check.mjs, enregistrement avec scripts/news-record.mjs, build et publication selon le fonctionnement autorisé existant.
4. Vérifier le déploiement et ne jamais présenter comme publiées les étapes non constatées.

La fréquence externe doit être examinée séparément : l'utilisateur indique deux publications par semaine, tandis que le contrôle local utilise actuellement une cible aléatoire de 1 à 3. Ne pas modifier le planificateur sans vérifier son fonctionnement.
